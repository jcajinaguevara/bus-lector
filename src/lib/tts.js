// Voz con la API de Gemini (TTS) + caché en PostgreSQL.
import { config } from './config.js';
import { query } from './db.js';
import { audioKey } from '../../public/shared/syllables.js';

const BASE = 'https://generativelanguage.googleapis.com/v1beta';

const STYLE_BY_KIND = {
  syl: 'Di solo esta sílaba tal como suena dentro de una palabra en español. No la deletrees, no digas letras sueltas y no agregues nada más.',
  word: 'Di solo esta palabra o frase, despacio y clara, sin agregar nada.',
  sentence: 'Lee esta oración como en un cuento para niños, despacio y con alegría.',
  prompt: 'Habla con cariño, como un niño que anima a su amigo.',
};

export const cacheKey = (text) => `${config.gemini.voice}|${audioKey(text)}`;

/** Agrega la cabecera RIFF/WAV a PCM 16 bits mono. */
export function pcmToWav(pcm, sampleRate = 24000) {
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcm.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(1, 22); // mono
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]);
}

// Busca el primer bloque de audio en la respuesta, sea cual sea la forma exacta.
function findAudio(node) {
  if (!node || typeof node !== 'object') return null;
  if (node.inlineData?.data) return { data: node.inlineData.data, mime: node.inlineData.mimeType || '' };
  if (node.type === 'audio' && typeof node.data === 'string') return { data: node.data, mime: node.mime_type || node.mimeType || '' };
  for (const v of Object.values(node)) {
    const found = findAudio(v);
    if (found) return found;
  }
  return null;
}

async function callGemini(text, kind) {
  const { apiKey, model, voice, style, sampleRate } = config.gemini;
  const fullStyle = `${style}. ${STYLE_BY_KIND[kind] || ''}`.trim();
  const useInteractions = (process.env.GEMINI_TTS_API || 'interactions') === 'interactions';

  const url = useInteractions ? `${BASE}/interactions` : `${BASE}/models/${model}:generateContent`;
  const body = useInteractions
    ? {
      model,
      input: [{
        type: 'user_input',
        content: [{ type: 'text', text, annotations: [{ type: 'speech_metadata', style: fullStyle }] }],
      }],
      response_format: { type: 'audio', mime_type: 'audio/wav', sample_rate: sampleRate },
      generation_config: { speech_config: [{ voice }] },
    }
    : {
      contents: [{ parts: [{ text: `${fullStyle}\n\n${text}` }] }],
      generationConfig: {
        responseModalities: ['AUDIO'],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } },
      },
    };

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) {
    const err = new Error(`Gemini TTS ${res.status}: ${(await res.text()).slice(0, 300)}`);
    err.status = res.status;
    throw err;
  }
  const json = await res.json();
  const audio = findAudio(json);
  if (!audio) throw new Error('Gemini TTS: la respuesta no trae audio');
  let buf = Buffer.from(audio.data, 'base64');
  // Si llega PCM sin cabecera, se envuelve en WAV
  if (buf.subarray(0, 4).toString() !== 'RIFF') {
    const rate = Number((audio.mime.match(/rate=(\d+)/) || [])[1]) || sampleRate;
    buf = pcmToWav(buf, rate);
  }
  return buf;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Llama a Gemini con reintentos (429/5xx) y guarda en caché. */
export async function generateAndStore(text, kind = 'word', { retries = 4 } = {}) {
  if (!config.gemini.apiKey) throw new Error('Falta GEMINI_API_KEY');
  let lastErr;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const wav = await callGemini(text, kind);
      await query(
        `INSERT INTO audio_cache (key, text, kind, mime, data) VALUES ($1,$2,$3,'audio/wav',$4)
         ON CONFLICT (key) DO UPDATE SET data=EXCLUDED.data, created_at=now()`,
        [cacheKey(text), text, kind, wav],
      );
      return wav;
    } catch (e) {
      lastErr = e;
      const retriable = !e.status || e.status === 429 || e.status >= 500;
      if (!retriable || attempt === retries) break;
      await sleep(Math.min(30000, 1500 * 2 ** attempt));
    }
  }
  throw lastErr;
}

const inFlight = new Map();

/** Devuelve el WAV desde caché; si no está y se permite, lo genera una sola vez. */
export async function getAudio(text, kind, { allowGenerate }) {
  const key = cacheKey(text);
  const r = await query('SELECT data, mime FROM audio_cache WHERE key = $1', [key]);
  if (r.rows[0]) return { data: r.rows[0].data, mime: r.rows[0].mime };
  if (!allowGenerate || !config.gemini.apiKey) return null;
  if (!inFlight.has(key)) {
    inFlight.set(key, generateAndStore(text, kind, { retries: 1 }).finally(() => inFlight.delete(key)));
  }
  const data = await inFlight.get(key);
  return { data, mime: 'audio/wav' };
}

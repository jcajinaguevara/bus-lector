// Motor de voz: audio de Gemini cacheado en el servidor + caché local
// decodificada (Web Audio) para que al tocar suene al instante.
// Si el audio tarda o falla, usa la voz del navegador (speechSynthesis).
import { audioKey } from '/shared/syllables.js';

const FALLBACK_AFTER_MS = 900;   // si no llegó el audio en este tiempo, habla el navegador
const MAX_PARALLEL = 4;

let ctx = null;
const buffers = new Map();   // key → AudioBuffer
const pending = new Map();   // key → Promise<AudioBuffer|null>
const missing = new Set();   // keys que el servidor no tiene (404/503)
let current = null;          // fuente sonando ahora
let queue = [];
let active = 0;

function getCtx() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) ctx = new AC();
  }
  return ctx;
}

// iOS/Android exigen un toque para activar el audio
export function unlockAudio() {
  const c = getCtx();
  if (c && c.state === 'suspended') c.resume();
  if ('speechSynthesis' in window) speechSynthesis.getVoices();
}
window.addEventListener('pointerdown', unlockAudio, { passive: true });

function runQueue() {
  while (active < MAX_PARALLEL && queue.length) {
    const job = queue.shift();
    active++;
    job().finally(() => { active--; runQueue(); });
  }
}

function load(text, { priority = false } = {}) {
  const key = audioKey(text);
  if (!key || missing.has(key)) return Promise.resolve(null);
  if (buffers.has(key)) return Promise.resolve(buffers.get(key));
  if (pending.has(key)) return pending.get(key);
  const p = new Promise((resolve) => {
    const job = async () => {
      try {
        const res = await fetch(`/api/audio?t=${encodeURIComponent(text)}`, { credentials: 'same-origin' });
        if (!res.ok) { missing.add(key); return resolve(null); }
        const arr = await res.arrayBuffer();
        const c = getCtx();
        if (!c) return resolve(null);
        const buf = await c.decodeAudioData(arr);
        buffers.set(key, buf);
        resolve(buf);
      } catch {
        resolve(null);
      } finally {
        pending.delete(key);
      }
    };
    if (priority) queue.unshift(job); else queue.push(job);
    runQueue();
  });
  pending.set(key, p);
  return p;
}

/** Precarga una lista de textos (sílabas de la pantalla, oraciones…). */
export function preload(texts) {
  [...new Set(texts)].forEach((t) => load(t));
}

export function stop() {
  try { current?.stop(); } catch { /* ya paró */ }
  current = null;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

function playBuffer(buf) {
  const c = getCtx();
  stop();
  const src = c.createBufferSource();
  src.buffer = buf;
  src.connect(c.destination);
  return new Promise((resolve) => {
    src.onended = resolve;
    src.start();
    current = src;
  });
}

let esVoice;
function pickVoice() {
  if (esVoice !== undefined) return esVoice;
  const voices = speechSynthesis.getVoices();
  const pref = ['es-CR', 'es-MX', 'es-US', 'es-419', 'es-CO', 'es-ES'];
  esVoice = null;
  for (const lang of pref) {
    const v = voices.find((x) => x.lang?.replace('_', '-') === lang);
    if (v) { esVoice = v; break; }
  }
  if (!esVoice) esVoice = voices.find((x) => x.lang?.startsWith('es')) || null;
  if (!voices.length) esVoice = undefined; // aún no cargan; reintentar luego
  return esVoice;
}

function speakFallback(text, kind) {
  if (!('speechSynthesis' in window)) return Promise.resolve();
  stop();
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'es-MX';
    const v = pickVoice();
    if (v) u.voice = v;
    u.rate = kind === 'syl' ? 0.7 : 0.85;
    u.pitch = 1.35; // un poco más aguda, más infantil
    u.onend = resolve;
    u.onerror = resolve;
    speechSynthesis.speak(u);
  });
}

/**
 * Pronuncia un texto. Devuelve una promesa que termina cuando acaba de sonar.
 * kind: 'syl' | 'word' | 'sentence' | 'prompt' (solo afecta a la voz de respaldo)
 */
export async function say(text, kind = 'word') {
  unlockAudio();
  const key = audioKey(text);
  const ready = buffers.get(key);
  if (ready) return playBuffer(ready);
  const loading = load(text, { priority: true });
  const timeout = new Promise((r) => setTimeout(() => r('timeout'), FALLBACK_AFTER_MS));
  const first = await Promise.race([loading, timeout]);
  if (first && first !== 'timeout') return playBuffer(first);
  // El audio sigue bajando en segundo plano para la próxima vez
  return speakFallback(text, kind);
}

export const sayRandom = (list) => say(list[Math.floor(Math.random() * list.length)], 'prompt');

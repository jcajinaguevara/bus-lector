import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { requireParent } from '../lib/auth.js';
import { getAudio } from '../lib/tts.js';
import { CATALOG } from '../lib/audio-catalog.js';
import { config } from '../lib/config.js';
import { audioKey } from '../../public/shared/syllables.js';

const r = Router();
const limiter = rateLimit({ windowMs: 60 * 1000, limit: 400, standardHeaders: 'draft-8', legacyHeaders: false });

// GET /api/audio/status → para que el cliente sepa si hay voz de Gemini
r.get('/status', (_req, res) => {
  res.json({ gemini: Boolean(config.gemini.apiKey), voice: config.gemini.voice, catalog: CATALOG.size });
});

// GET /api/audio?t=texto → WAV desde la caché (o generado al vuelo, si está en el catálogo)
r.get('/', requireParent, limiter, async (req, res, next) => {
  try {
    const text = String(req.query.t || '').slice(0, 300);
    const key = audioKey(text);
    const entry = CATALOG.get(key);
    if (!key) return res.status(400).end();
    const audio = await getAudio(entry?.text || text, entry?.kind || 'word', {
      allowGenerate: Boolean(entry) && config.generateOnDemand,
    });
    if (!audio) return res.status(404).json({ error: 'Audio no disponible' });
    res.set('Content-Type', audio.mime);
    res.set('Cache-Control', 'private, max-age=2592000');
    res.send(audio.data);
  } catch (e) {
    // Si Gemini falla, el cliente usa la voz del navegador
    console.error('[audio]', e.message);
    if (!res.headersSent) res.status(503).json({ error: 'Voz no disponible ahora' });
    else next(e);
  }
});

export default r;

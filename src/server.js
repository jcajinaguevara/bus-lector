import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import { config } from './lib/config.js';
import { pool } from './lib/db.js';
import { loadParent, cleanupSessions } from './lib/auth.js';
import authRoutes from './routes/auth.js';
import childRoutes from './routes/children.js';
import audioRoutes from './routes/audio.js';
import { migrate } from '../scripts/migrate.js';
import { seed } from '../scripts/seed.js';
import { pregenerate } from '../scripts/pregen-audio.js';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = express();

app.set('trust proxy', 1); // Render está detrás de un proxy
app.disable('x-powered-by');
app.use(helmet({
  contentSecurityPolicy: {
    useDefaults: true,
    directives: {
      'default-src': ["'self'"],
      'script-src': ["'self'"],
      'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      'font-src': ["'self'", 'https://fonts.gstatic.com'],
      'img-src': ["'self'", 'data:', 'blob:'],
      'media-src': ["'self'", 'blob:'],
      'connect-src': ["'self'"],
    },
  },
}));
app.use(compression());
app.use(express.json({ limit: '64kb' }));
app.use(cookieParser());

// Protección CSRF simple: las peticiones que cambian datos deben venir de
// nuestro propio JS (cabecera personalizada) y la cookie es SameSite=Lax.
app.use('/api', (req, res, next) => {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
  if (req.get('X-Requested-With') !== 'bus-lector') return res.status(403).json({ error: 'Petición no permitida.' });
  next();
});

app.get('/healthz', async (_req, res) => {
  try { await pool.query('SELECT 1'); res.json({ ok: true }); } catch { res.status(503).json({ ok: false }); }
});

app.use('/api', loadParent);
app.use('/api/auth', authRoutes);
app.use('/api/children', childRoutes);
app.use('/api/audio', audioRoutes);
app.use('/api', (_req, res) => res.status(404).json({ error: 'No encontrado' }));

app.use(express.static(path.join(root, 'public'), {
  extensions: ['html'],
  setHeaders(res, file) {
    if (/\.(js|css)$/.test(file)) res.set('Cache-Control', 'no-cache');
  },
}));
app.get('*', (_req, res) => res.sendFile(path.join(root, 'public', 'index.html')));

// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  const status = err.status || (err.type === 'entity.parse.failed' ? 400 : 500);
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status >= 500 ? 'Algo salió mal. Intenta de nuevo.' : err.message });
});

async function start() {
  // Migrar y sembrar en cada arranque es seguro (idempotente)
  if (process.env.AUTO_MIGRATE !== 'false') {
    await migrate();
    await seed();
  }
  app.listen(config.port, () => console.log(`Bus Lector escuchando en http://localhost:${config.port}`));
  setInterval(() => cleanupSessions().catch(() => {}), 6 * 3600 * 1000).unref();
  if (config.pregenOnStart) {
    // En segundo plano: no bloquea el arranque
    pregenerate({ concurrency: 2 }).catch((e) => console.error('[audio] pregen falló:', e.message));
  }
}

start().catch((e) => {
  console.error('No se pudo iniciar:', e);
  process.exit(1);
});

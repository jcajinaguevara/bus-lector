import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { query } from './db.js';
import { config } from './config.js';

export const COOKIE = 'bl_session';
const sha256 = (s) => crypto.createHash('sha256').update(s).digest('hex');

export const hashSecret = (s) => bcrypt.hash(s, 11);
export const checkSecret = (s, hash) => bcrypt.compare(String(s), hash);

export async function createSession(res, parentId) {
  const token = crypto.randomBytes(32).toString('base64url');
  const expires = new Date(Date.now() + config.sessionDays * 864e5);
  await query('INSERT INTO sessions (token_hash, parent_id, expires_at) VALUES ($1,$2,$3)',
    [sha256(token), parentId, expires]);
  res.cookie(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: config.isProd,
    expires,
    path: '/',
  });
}

export async function destroySession(req, res) {
  const token = req.cookies?.[COOKIE];
  if (token) await query('DELETE FROM sessions WHERE token_hash = $1', [sha256(token)]);
  res.clearCookie(COOKIE, { path: '/' });
}

/** Middleware: carga req.parent si la cookie es válida. */
export async function loadParent(req, _res, next) {
  try {
    const token = req.cookies?.[COOKIE];
    if (token) {
      const r = await query(
        `SELECT p.id, p.email, p.name FROM sessions s JOIN parents p ON p.id = s.parent_id
         WHERE s.token_hash = $1 AND s.expires_at > now()`, [sha256(token)]);
      if (r.rows[0]) req.parent = r.rows[0];
    }
    next();
  } catch (e) { next(e); }
}

export function requireParent(req, res, next) {
  if (!req.parent) return res.status(401).json({ error: 'Inicia sesión para continuar.' });
  next();
}

/** Middleware: verifica que :childId pertenezca al padre de la sesión. */
export async function requireChild(req, res, next) {
  try {
    const id = Number(req.params.childId);
    if (!Number.isInteger(id)) return res.status(400).json({ error: 'Perfil inválido.' });
    const r = await query('SELECT * FROM children WHERE id = $1 AND parent_id = $2', [id, req.parent.id]);
    if (!r.rows[0]) return res.status(404).json({ error: 'Perfil no encontrado.' });
    req.child = r.rows[0];
    next();
  } catch (e) { next(e); }
}

/** Comprueba el PIN parental enviado en el cuerpo (pin). */
export async function verifyPin(parentId, pin) {
  if (!/^\d{4}$/.test(String(pin || ''))) return false;
  const r = await query('SELECT pin_hash FROM parents WHERE id = $1', [parentId]);
  return r.rows[0] ? checkSecret(pin, r.rows[0].pin_hash) : false;
}

export async function cleanupSessions() {
  await query('DELETE FROM sessions WHERE expires_at < now()');
}

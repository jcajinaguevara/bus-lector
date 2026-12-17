import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { query } from '../lib/db.js';
import * as v from '../lib/validate.js';
import {
  hashSecret, checkSecret, createSession, destroySession, requireParent, verifyPin,
} from '../lib/auth.js';

const r = Router();
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: 'draft-8', legacyHeaders: false,
  message: { error: 'Demasiados intentos. Espera unos minutos.' } });
const pinLimiter = rateLimit({ windowMs: 10 * 60 * 1000, limit: 15, standardHeaders: 'draft-8', legacyHeaders: false,
  message: { error: 'Demasiados intentos de PIN. Espera unos minutos.' } });

r.post('/register', authLimiter, wrap(async (req, res) => {
  const email = v.email(req.body.email);
  const name = v.name(req.body.name, 'Tu nombre');
  const password = v.password(req.body.password);
  const pin = v.pin(req.body.pin);
  const exists = await query('SELECT 1 FROM parents WHERE lower(email) = $1', [email]);
  if (exists.rowCount) throw new v.HttpError(409, 'Ya existe una cuenta con ese correo.');
  const row = (await query(
    'INSERT INTO parents (email, name, password_hash, pin_hash) VALUES ($1,$2,$3,$4) RETURNING id, email, name',
    [email, name, await hashSecret(password), await hashSecret(pin)])).rows[0];
  await createSession(res, row.id);
  res.status(201).json({ parent: row });
}));

r.post('/login', authLimiter, wrap(async (req, res) => {
  const email = String(req.body.email || '').trim().toLowerCase();
  const password = String(req.body.password || '');
  const row = (await query('SELECT id, email, name, password_hash FROM parents WHERE lower(email) = $1', [email])).rows[0];
  // Se compara siempre para no revelar si el correo existe por el tiempo de respuesta
  const ok = await checkSecret(password, row?.password_hash || '$2a$11$invalidinvalidinvalidinvalidinvalidinvalidinvalidinv');
  if (!row || !ok) throw new v.HttpError(401, 'Correo o contraseña incorrectos.');
  await createSession(res, row.id);
  res.json({ parent: { id: row.id, email: row.email, name: row.name } });
}));

r.post('/logout', wrap(async (req, res) => {
  await destroySession(req, res);
  res.json({ ok: true });
}));

r.get('/me', (req, res) => {
  res.json({ parent: req.parent || null });
});

r.post('/verify-pin', requireParent, pinLimiter, wrap(async (req, res) => {
  const ok = await verifyPin(req.parent.id, req.body.pin);
  if (!ok) throw new v.HttpError(403, 'PIN incorrecto.');
  res.json({ ok: true });
}));

r.put('/pin', requireParent, authLimiter, wrap(async (req, res) => {
  const row = (await query('SELECT password_hash FROM parents WHERE id=$1', [req.parent.id])).rows[0];
  if (!(await checkSecret(String(req.body.password || ''), row.password_hash))) {
    throw new v.HttpError(403, 'Contraseña incorrecta.');
  }
  const pin = v.pin(req.body.newPin);
  await query('UPDATE parents SET pin_hash=$1 WHERE id=$2', [await hashSecret(pin), req.parent.id]);
  res.json({ ok: true });
}));

r.put('/password', requireParent, authLimiter, wrap(async (req, res) => {
  const row = (await query('SELECT password_hash FROM parents WHERE id=$1', [req.parent.id])).rows[0];
  if (!(await checkSecret(String(req.body.password || ''), row.password_hash))) {
    throw new v.HttpError(403, 'Contraseña actual incorrecta.');
  }
  const pw = v.password(req.body.newPassword);
  await query('UPDATE parents SET password_hash=$1 WHERE id=$2', [await hashSecret(pw), req.parent.id]);
  // Cierra las demás sesiones
  await query('DELETE FROM sessions WHERE parent_id=$1', [req.parent.id]);
  await createSession(res, req.parent.id);
  res.json({ ok: true });
}));

export default r;

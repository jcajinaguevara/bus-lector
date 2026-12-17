// Validaciones pequeñas y explícitas (sin dependencias).
export class HttpError extends Error {
  constructor(status, message) { super(message); this.status = status; }
}
export const bad = (msg) => new HttpError(400, msg);

export function email(v) {
  const s = String(v || '').trim().toLowerCase();
  if (s.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)) throw bad('Escribe un correo válido.');
  return s;
}
export function password(v) {
  const s = String(v || '');
  if (s.length < 8 || s.length > 200) throw bad('La contraseña debe tener al menos 8 caracteres.');
  return s;
}
export function pin(v) {
  const s = String(v || '');
  if (!/^\d{4}$/.test(s)) throw bad('El PIN debe tener 4 números.');
  return s;
}
export function name(v, label = 'El nombre') {
  const s = String(v || '').trim().replace(/\s+/g, ' ');
  if (s.length < 1 || s.length > 40) throw bad(`${label} debe tener entre 1 y 40 letras.`);
  return s;
}
export function age(v) {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  if (!Number.isInteger(n) || n < 3 || n > 12) throw bad('La edad debe estar entre 3 y 12 años.');
  return n;
}
export function oneOf(v, list, label) {
  if (!list.includes(v)) throw bad(`${label} no es válido.`);
  return v;
}

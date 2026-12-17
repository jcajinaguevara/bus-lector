// Cliente de la API (misma web, cookie de sesión httpOnly)
async function request(method, url, body) {
  const res = await fetch(url, {
    method,
    credentials: 'same-origin',
    headers: body !== undefined
      ? { 'Content-Type': 'application/json', 'X-Requested-With': 'bus-lector' }
      : { 'X-Requested-With': 'bus-lector' },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  let data = null;
  try { data = await res.json(); } catch { /* sin cuerpo */ }
  if (!res.ok) {
    const err = new Error(data?.error || 'No se pudo completar. Revisa la conexión e intenta de nuevo.');
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  get: (u) => request('GET', u),
  post: (u, b = {}) => request('POST', u, b),
  patch: (u, b = {}) => request('PATCH', u, b),
  put: (u, b = {}) => request('PUT', u, b),
  del: (u, b = {}) => request('DELETE', u, b),
};

export const kidUrl = (id, rest = '') => `/api/children/${id}${rest}`;

// Enrutador y estado de la app
import { api } from './api.js';
import { stop } from './audio.js';
import { askPin, esc, avatarSVG } from './ui.js';
import { authView } from './views/auth.js';
import { parentHome, childReport } from './views/parent.js';
import { trackView } from './views/track.js';
import { stageView } from './views/stage.js';
import { reviewView } from './views/review.js';
import { storiesView, readerView } from './views/stories.js';
import { profileView } from './views/profile.js';

export const state = {
  parent: null,
  child: null,       // perfil activo en modo niño
  medals: 0,
};

const app = document.getElementById('app');
const LS_CHILD = 'bl_child';
const SS_UNLOCK = 'bl_parent_unlocked';

export const go = (hash) => { if (location.hash !== hash) location.hash = hash; else render(); };

export function setParentUnlocked(v) {
  if (v) sessionStorage.setItem(SS_UNLOCK, '1'); else sessionStorage.removeItem(SS_UNLOCK);
}
const parentUnlocked = () => sessionStorage.getItem(SS_UNLOCK) === '1';

export async function enterChildMode(child) {
  state.child = child;
  localStorage.setItem(LS_CHILD, String(child.id));
  setParentUnlocked(false);
  go('#/nino/pista');
}

export async function exitToParents() {
  const pin = await askPin('Zona de mamá y papá', async (p) => {
    await api.post('/api/auth/verify-pin', { pin: p });
    return true;
  });
  if (!pin) return false;
  setParentUnlocked(true);
  go('#/padres');
  return true;
}

async function ensureChild() {
  if (state.child) return state.child;
  const id = Number(localStorage.getItem(LS_CHILD));
  if (!id) return null;
  try {
    state.child = (await api.get(`/api/children/${id}`)).child;
  } catch {
    localStorage.removeItem(LS_CHILD);
    state.child = null;
  }
  return state.child;
}

/** Barra superior + navegación inferior para el modo niño. */
export function childShell(active, inner) {
  const c = state.child;
  const tabs = [
    ['pista', '🚌', 'Pista'], ['cuentos', '📚', 'Cuentos'], ['repaso', '🔁', 'Repaso'], ['yo', '⭐', 'Yo'],
  ];
  return `
    <header class="topbar">
      <button class="who" data-nav="#/nino/yo" aria-label="Mi perfil">${avatarSVG(c.avatar, 56)}
        <span><b>${esc(c.name)}</b><small>¡A leer!</small></span></button>
      <span class="medal-count" aria-label="${state.medals} medallas">🏅 ${state.medals}</span>
      <button class="icon-btn" data-parents aria-label="Zona de mamá y papá">🔒</button>
    </header>
    <main class="screen">${inner}</main>
    <nav class="tabbar" aria-label="Secciones">${tabs.map(([k, i, t]) =>
      `<a href="#/nino/${k}" ${active === k ? 'aria-current="page"' : ''}><span aria-hidden="true">${i}</span>${t}</a>`).join('')}</nav>`;
}

export async function refreshMedalCount() {
  if (!state.child) return;
  try {
    const p = await api.get(`/api/children/${state.child.id}/path`);
    state.medals = p.medals;
    const el = document.querySelector('.medal-count');
    if (el) { el.innerHTML = `🏅 ${p.medals}`; el.setAttribute('aria-label', `${p.medals} medallas`); }
  } catch { /* no es crítico */ }
}

let cleanup = null;

async function render() {
  stop();
  document.querySelectorAll('.overlay').forEach((o) => o.remove());
  if (cleanup) { try { cleanup(); } catch { /* */ } cleanup = null; }
  const hash = location.hash || '#/';
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);

  if (!state.parent) {
    try { state.parent = (await api.get('/api/auth/me')).parent; } catch { state.parent = null; }
  }
  if (!state.parent) {
    if (parts[0] !== 'registro') parts[0] = 'login';
    app.innerHTML = '';
    cleanup = await authView(app, parts[0] === 'registro' ? 'register' : 'login');
    return;
  }

  const [section, a, b] = parts;
  window.scrollTo(0, 0);

  if (section === 'nino') {
    const child = await ensureChild();
    if (!child) return go('#/padres');
    // #/nino/<sub>/<p1>/<p2>
    const sub = a || 'pista';
    const p1 = b; const p2 = parts[3];
    const views = {
      pista: () => trackView(app),
      escuela: () => stageView(app, Number(p1), p2 || 'fichas'),
      repaso: () => reviewView(app),
      cuentos: () => storiesView(app),
      cuento: () => readerView(app, p1),
      yo: () => profileView(app),
    };
    cleanup = await (views[sub] || views.pista)();
    bindShell();
    return;
  }

  // Zona de padres: si se venía del modo niño, pide el PIN
  if (!parentUnlocked() && state.child) {
    const ok = await exitToParents();
    if (!ok) return go('#/nino/pista');
    return;
  }
  setParentUnlocked(true);
  if (section === 'padres' && a === 'hijo') cleanup = await childReport(app, Number(b));
  else cleanup = await parentHome(app);
}

function bindShell() {
  app.querySelectorAll('[data-nav]').forEach((el) => el.addEventListener('click', () => go(el.dataset.nav)));
  app.querySelector('[data-parents]')?.addEventListener('click', exitToParents);
}

export function onLoggedIn(parent) {
  state.parent = parent;
  state.child = null;
  localStorage.removeItem(LS_CHILD);
  setParentUnlocked(true);
  go('#/padres');
}

export async function logout() {
  await api.post('/api/auth/logout');
  state.parent = null; state.child = null;
  localStorage.removeItem(LS_CHILD);
  setParentUnlocked(false);
  go('#/login');
}

window.addEventListener('hashchange', render);
render();

// Utilidades de interfaz: escape, sílabas coloreadas, modales, PIN, toasts.
import { tokenize } from '/shared/syllables.js';
import { renderFigure, AVATARS } from '/shared/art.js';
import { say } from './audio.js';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

export const PRAISE = ['¡Muy bien!', '¡Excelente!', '¡Súper!', '¡Lo lograste!'];
export const TRY_AGAIN = 'Casi, intenta otra vez.';

/**
 * Pinta un texto con sus sílabas separadas y coloreadas. Cada sílaba es un
 * botón: al tocarla se pronuncia. Las sílabas que terminan en consonante
 * (man-za-na) se pintan en verde y la consonante final va en una cajita.
 */
export function syllableHTML(text, { tappable = true, startColor = 0 } = {}) {
  let n = startColor;
  const toks = tokenize(text);
  return toks.map((t, idx) => {
    if (t.type === 'sep') {
      // La puntuación pegada a la palabra anterior no debe saltar sola de línea
      const m = t.text.match(/^([^\s]*)(.*)$/s);
      if (idx > 0 && m[1]) return `${m[2] ? `<span class="sep">${esc(m[2])}</span>` : ''}`;
      return `<span class="sep">${esc(t.text)}</span>`;
    }
    const next = toks[idx + 1];
    const glued = next?.type === 'sep' ? (next.text.match(/^[^\s]+/) || [''])[0] : '';
    const syls = t.syllables.map((s) => {
      const color = n++ % 2 ? 'b' : 'a';
      let inner = esc(s.text);
      if (s.closed) {
        const m = s.text.match(/^(.*?)([^aeiouáéíóúüAEIOUÁÉÍÓÚÜ]+)$/);
        if (m) inner = `${esc(m[1])}<span class="coda">${esc(m[2])}</span>`;
      }
      const cls = `syl ${s.closed ? 'closed' : color}`;
      const label = s.closed ? `sílaba ${s.text}, termina en consonante` : `sílaba ${s.text}`;
      return tappable
        ? `<button type="button" class="${cls}" data-say="${esc(s.text)}" data-kind="syl" aria-label="${esc(label)}">${inner}</button>`
        : `<span class="${cls}">${inner}</span>`;
    }).join('');
    return `<span class="word">${syls}${glued ? `<span class="punct">${esc(glued)}</span>` : ''}</span>`;
  }).join('');
}

export function avatarSVG(key, size = 56) {
  const a = AVATARS.find((x) => x.k === key) || AVATARS[0];
  return renderFigure(a.k, { size, bg: a.bg, title: a.name });
}

/** Delegación global: cualquier elemento con data-say habla al tocarlo. */
export function bindSpeech(root, onSyllable) {
  root.addEventListener('click', (e) => {
    const el = e.target.closest('[data-say]');
    if (!el || !root.contains(el)) return;
    const kind = el.dataset.kind || 'word';
    el.classList.add('playing');
    say(el.dataset.say, kind).finally(() => el.classList.remove('playing'));
    if (kind === 'syl' && onSyllable) onSyllable(el.dataset.say);
  });
}

export function toast(msg, ms = 2600) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.setAttribute('role', 'status');
  t.textContent = msg;
  document.body.append(t);
  setTimeout(() => t.remove(), ms);
}

export function modal(html, { onMount, dismissable = true } = {}) {
  return new Promise((resolve) => {
    const ov = document.createElement('div');
    ov.className = 'overlay';
    ov.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
    const close = (val) => { ov.remove(); document.removeEventListener('keydown', onKey); resolve(val); };
    const onKey = (e) => { if (e.key === 'Escape' && dismissable) close(null); };
    document.addEventListener('keydown', onKey);
    if (dismissable) ov.addEventListener('click', (e) => { if (e.target === ov) close(null); });
    ov.addEventListener('click', (e) => {
      const b = e.target.closest('[data-close]');
      if (b) close(b.dataset.close);
    });
    document.body.append(ov);
    onMount?.(ov.firstElementChild, close);
    ov.querySelector('button, input')?.focus();
  });
}

export const confirmBox = (title, text, yes = 'Sí', no = 'Cancelar') => modal(`
  <h2>${esc(title)}</h2><p>${esc(text)}</p>
  <div class="actions"><button class="btn green" data-close="yes">${esc(yes)}</button>
  <button class="btn ghost" data-close="no">${esc(no)}</button></div>`).then((v) => v === 'yes');

/**
 * Pide el PIN parental con un teclado grande. `check(pin)` debe resolver
 * true/false (o lanzar con mensaje). Devuelve el PIN aceptado o null.
 */
export function askPin(title = 'PIN de mamá o papá', check) {
  return modal(`
    <h2>🔒 ${esc(title)}</h2>
    <p style="color:var(--muted);font-size:1rem">Escribe los 4 números.</p>
    <div class="pin-dots" aria-hidden="true">${'<i></i>'.repeat(4)}</div>
    <p class="pin-msg" role="alert" style="color:var(--lapa);min-height:1.4em;font-size:1rem"></p>
    <div class="pinpad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => `<button type="button" data-n="${n}">${n}</button>`).join('')}
      <button type="button" data-close="" aria-label="Cancelar">✕</button><button type="button" data-n="0">0</button>
      <button type="button" data-del aria-label="Borrar">⌫</button></div>`, {
    onMount(box, close) {
      let pin = '';
      const dots = $$('.pin-dots i', box);
      const msg = $('.pin-msg', box);
      const paint = () => dots.forEach((d, i) => d.classList.toggle('on', i < pin.length));
      box.addEventListener('click', async (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        if (b.hasAttribute('data-del')) pin = pin.slice(0, -1);
        else if (b.dataset.n !== undefined && pin.length < 4) pin += b.dataset.n;
        paint();
        if (pin.length === 4) {
          try {
            const ok = check ? await check(pin) : true;
            if (ok) return close(pin);
            msg.textContent = 'PIN incorrecto.';
          } catch (err) { msg.textContent = err.message; }
          pin = ''; setTimeout(paint, 250);
        }
      });
    },
  }).then((v) => (v && /^\d{4}$/.test(v) ? v : null));
}

export function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const box = document.createElement('div');
  box.className = 'confetti';
  const colors = ['#ffc727', '#e8443a', '#2bb673', '#1f5fd1', '#f15bb5'];
  box.innerHTML = Array.from({ length: 60 }, (_, i) =>
    `<i style="left:${Math.random() * 100}%;background:${colors[i % 5]};animation-delay:${Math.random() * .6}s"></i>`).join('');
  document.body.append(box);
  setTimeout(() => box.remove(), 2600);
}

/** Muestra las medallas nuevas una por una. */
export async function celebrateMedals(medals = []) {
  for (const m of medals) {
    confetti();
    say('¡Ganaste una medalla!', 'prompt');
    await modal(`<div class="celebrate"><div class="big-medal" aria-hidden="true">${esc(m.icon)}</div>
      <h2>¡Nueva medalla!</h2><p style="font-size:1.4rem">${esc(m.title)}</p>
      <div class="actions"><button class="btn green" data-close="ok">¡Genial!</button></div></div>`);
  }
}

export const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

// La pista: carretera con escuelas y el bus que avanza
import { api, kidUrl } from '../api.js';
import { esc } from '../ui.js';
import { renderFigure } from '/shared/art.js';
import { state, childShell, go } from '../app.js';

const KIND_LABEL = {
  directas: 'ma · pe · lo', inversas: 'al · es · on', discriminacion: '¿se o es?',
  mixtas: 'man · sol · mar', trabadas: 'pla · tre · flo', repaso: 'repaso',
};

export async function trackView(root) {
  root.innerHTML = childShell('pista', '<div class="loading">Preparando la pista…</div>');
  const path = await api.get(kidUrl(state.child.id, '/path'));
  state.medals = path.medals;
  state.child = { ...state.child, ...path.child };

  let html = '';
  let lastPhase = null;
  path.stages.forEach((s, i) => {
    if (s.phase.slug !== lastPhase) {
      lastPhase = s.phase.slug;
      html += `<div class="phase-banner" style="background:${esc(s.phase.color)}">${esc(s.phase.title)}<small>${esc(s.phase.subtitle)}</small></div>`;
    }
    const side = i % 2 ? 'right' : 'left';
    const pct = Math.round((s.mastered / s.total) * 100);
    const status = s.status === 'done' ? 'terminada' : s.status === 'current' ? 'aquí vas' : 'cerrada';
    html += `
      <button class="station ${side} ${s.status}" data-stage="${s.id}" data-sort="${s.sort}"
        ${s.status === 'locked' ? 'aria-disabled="true"' : ''} aria-label="${esc(s.title)}, ${status}">
        <span class="school">${renderFigure('school', { size: 64 })}</span>
        <span style="flex:1;min-width:0"><b>${esc(s.title)}</b>
          <small>${s.status === 'locked' ? '🔒 ' : ''}${s.kind === 'repaso' || s.kind === 'discriminacion' ? KIND_LABEL[s.kind] : esc(s.sample.join(' · '))}</small>
          ${s.status !== 'locked' ? `<span class="mini-bar"><i style="width:${s.done ? 100 : pct}%"></i></span>` : ''}</span>
      </button>`;
  });

  const content = `
    <div class="track-head">
      <h1>${path.finished ? '¡Llegaste a la meta!' : '¿A qué escuela vamos?'}</h1>
      <p>${path.finished ? 'Puedes repasar cualquier escuela.' : 'Toca la escuela con el bus para seguir aprendiendo.'}</p>
    </div>
    <div class="track">
      <svg class="road" aria-hidden="true"></svg>
      ${html}
      <div class="the-bus" aria-hidden="true">${renderFigure('bus', { size: 92 }).replace('width="92" height="92"', '')}</div>
    </div>
    ${path.finished ? '<p class="finish">🏁 ¡Meta! Eres un gran lector.</p>' : ''}`;
  root.innerHTML = childShell('pista', content);

  root.querySelectorAll('.station').forEach((b) => b.addEventListener('click', () => {
    if (b.classList.contains('locked')) return;
    go(`#/nino/escuela/${b.dataset.stage}`);
  }));

  const track = root.querySelector('.track');
  const road = root.querySelector('svg.road');
  const bus = root.querySelector('.the-bus');
  const stations = [...root.querySelectorAll('.station')];

  function center(el) {
    const t = track.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return { x: r.left - t.left + r.width / 2, y: r.top - t.top + r.height / 2, left: r.left - t.left, right: r.right - t.left, top: r.top - t.top };
  }

  function drawRoad() {
    const pts = stations.map(center);
    if (!pts.length) return;
    const w = track.clientWidth;
    let d = `M ${pts[0].x} ${pts[0].y - 60}`;
    d += ` L ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i - 1]; const b = pts[i];
      const my = (a.y + b.y) / 2;
      d += ` C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${b.y}`;
    }
    const last = pts[pts.length - 1];
    d += ` L ${last.x} ${last.y + 60}`;
    road.setAttribute('viewBox', `0 0 ${w} ${track.clientHeight}`);
    road.innerHTML = `
      <path d="${d}" fill="none" stroke="#8a94a3" stroke-width="58" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="#5b6676" stroke-width="50" stroke-linecap="round"/>
      <path d="${d}" fill="none" stroke="#fff" stroke-width="4" stroke-dasharray="18 16" stroke-linecap="round"/>`;
  }

  function placeBus(sort, animate) {
    const target = stations.find((s) => Number(s.dataset.sort) === sort) || stations[stations.length - 1];
    if (!target) return;
    const c = center(target);
    const onLeft = target.classList.contains('left');
    // El bus se estaciona al lado de la escuela, sobre la carretera
    const x = onLeft ? c.right + 6 : c.left - 98;
    const y = c.y - 31;
    if (!animate) bus.style.transition = 'none';
    bus.style.left = `${Math.max(0, Math.min(track.clientWidth - 92, x))}px`;
    bus.style.top = `${y}px`;
    bus.style.transform = onLeft ? 'scaleX(-1)' : 'none';
    if (!animate) { void bus.offsetWidth; bus.style.transition = ''; }
  }

  // Animación: el bus viaja desde la última escuela vista hasta la actual
  const key = `bl_bus_${state.child.id}`;
  const seen = Number(localStorage.getItem(key) || path.currentSort);
  const target = Math.min(path.currentSort, path.stages.length);
  const layout = () => { drawRoad(); placeBus(target, false); };

  await document.fonts?.ready;
  drawRoad();
  if (seen < target) {
    placeBus(seen, false);
    stations.find((s) => Number(s.dataset.sort) === seen)?.scrollIntoView({ block: 'center' });
    setTimeout(() => {
      placeBus(target, true);
      stations.find((s) => Number(s.dataset.sort) === target)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }, 500);
  } else {
    placeBus(target, false);
    if (target > 2) stations.find((s) => Number(s.dataset.sort) === target)?.scrollIntoView({ block: 'center' });
  }
  localStorage.setItem(key, String(target));

  const onResize = () => layout();
  window.addEventListener('resize', onResize);
  return () => window.removeEventListener('resize', onResize);
}

// Repaso: fichas de las escuelas abiertas, primero las que más cuestan
import { api, kidUrl } from '../api.js';
import { esc, celebrateMedals, syllableHTML, bindSpeech } from '../ui.js';
import { preload } from '../audio.js';
import { state, childShell, go, refreshMedalCount } from '../app.js';
import { runGame } from './game.js';

export async function reviewView(root) {
  root.innerHTML = childShell('repaso', '<div class="loading">Buscando fichas para repasar…</div>');
  const { items } = await api.get(kidUrl(state.child.id, '/review'));
  preload(items);
  root.innerHTML = childShell('repaso', `
    <h1>Repaso</h1>
    <p>Estas fichas te ayudan a recordar. Puedes repasar las veces que quieras.</p>
    <div class="cards" style="margin-bottom:20px">${items.map((s, i) => `
      <button class="card" data-say="${esc(s)}" data-kind="syl" aria-label="Ficha ${esc(s)}">
        <span class="reading">${syllableHTML(s, { tappable: false, startColor: i })}</span></button>`).join('')}</div>
    <button class="btn green block" data-start>¡Empezar el repaso!</button>
    <section class="game-host" style="margin-top:10px"></section>`);
  bindSpeech(root.querySelector('.screen'));

  root.querySelector('[data-start]').addEventListener('click', () => {
    const screen = root.querySelector('.screen');
    screen.innerHTML = '<h1>Repaso</h1><section class="game-host"></section>';
    const host = screen.querySelector('.game-host');
    runGame(host, {
      targets: items, pool: items,
      onFinish: async (results) => {
        host.innerHTML = '<div class="loading">Guardando…</div>';
        const out = await api.post(kidUrl(state.child.id, '/review'), { results });
        host.innerHTML = `<div class="result"><h2>¡Repaso listo!</h2>
          <p class="score">${out.correct}/${out.total}</p>
          <div style="display:grid;gap:14px;margin-top:20px">
            <button class="btn green block" data-more>Repasar otra vez</button>
            <button class="btn ghost block" data-track>Volver a la pista</button></div></div>`;
        host.querySelector('[data-more]').addEventListener('click', () => go('#/nino/repaso'));
        host.querySelector('[data-track]').addEventListener('click', () => go('#/nino/pista'));
        await celebrateMedals(out.newMedals);
        refreshMedalCount();
      },
    });
  });
}

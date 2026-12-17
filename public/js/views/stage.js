// Una escuela: fichas, juego y palabras
import { api, kidUrl } from '../api.js';
import { say, preload } from '../audio.js';
import { esc, syllableHTML, bindSpeech, celebrateMedals, confetti, toast } from '../ui.js';
import { state, childShell, go, refreshMedalCount } from '../app.js';
import { runGame, pickTargets } from './game.js';

const SE_ES_HINT = `
  <div class="hint">
    <p style="margin:0 0 6px"><b>Pista:</b> mira qué letra va primero.</p>
    <p class="reading" style="font-size:1.8rem;margin:0">${syllableHTML('se', { tappable: true })} → primero la <b>s</b>
      &nbsp;·&nbsp; ${syllableHTML('es', { tappable: true })} → primero la <b>e</b></p>
  </div>`;

export async function stageView(root, stageId, tab) {
  root.innerHTML = childShell('pista', '<div class="loading">Abriendo la escuela…</div>');
  let data;
  try {
    data = await api.get(kidUrl(state.child.id, `/stages/${stageId}`));
  } catch (e) {
    toast(e.message);
    return go('#/nino/pista');
  }
  const st = data.stage;
  const mastered = st.cards.filter((c) => c.correct >= st.mastery).length;
  const pct = Math.round((mastered / st.cards.length) * 100);

  const tabs = [['fichas', 'Fichas'], ['juego', 'Jugar'], ['palabras', 'Palabras']];
  root.innerHTML = childShell('pista', `
    <div class="back-row">
      <button class="icon-btn" data-back aria-label="Volver a la pista">←</button>
      <h1>${esc(st.title)}</h1>
    </div>
    <div class="mastery" aria-label="${mastered} de ${st.cards.length} fichas dominadas">
      <div class="bar"><i style="width:${st.done ? 100 : pct}%"></i></div>
      <b>${st.done ? '✓' : `${mastered}/${st.cards.length}`}</b>
    </div>
    <div class="seg" role="tablist">${tabs.map(([k, t]) =>
      `<button role="tab" data-tab="${k}" aria-selected="${tab === k}">${t}</button>`).join('')}</div>
    <section class="tab-body"></section>`);

  root.querySelector('[data-back]').addEventListener('click', () => go('#/nino/pista'));
  root.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () =>
    go(`#/nino/escuela/${stageId}/${b.dataset.tab}`)));
  const body = root.querySelector('.tab-body');
  const logListen = (syl) => api.post(kidUrl(state.child.id, '/listens'), { syllable: syl }).catch(() => {});
  bindSpeech(body, logListen);

  if (tab === 'fichas') renderCards(body, st, stageId);
  else if (tab === 'palabras') renderWords(body, st);
  else renderGame(body, st, stageId);
}

function stars(c, mastery) {
  const n = Math.min(c.correct, mastery);
  return `<span style="color:var(--bus-dark)">${'★'.repeat(n)}</span><span style="color:#d8d0bf">${'★'.repeat(mastery - n)}</span>`;
}

function renderCards(body, st, stageId) {
  preload(st.cards.map((c) => c.syllable));
  body.innerHTML = `
    ${st.kind === 'discriminacion' ? SE_ES_HINT : ''}
    <p class="hint">Toca cada ficha para escucharla. Cuando estés listo, ¡a jugar! Cada ficha necesita ${st.mastery} estrellas.</p>
    <div class="cards">${st.cards.map((c, i) => `
      <button class="card" data-i="${i}" aria-label="Ficha ${esc(c.syllable)}">
        <span class="reading">${syllableHTML(c.syllable, { tappable: false, startColor: i })}</span>
        <span class="stars" aria-label="${Math.min(c.correct, st.mastery)} de ${st.mastery} estrellas">${stars(c, st.mastery)}</span>
      </button>`).join('')}</div>
    <p style="margin-top:22px"><button class="btn block" data-one>Ver una por una</button></p>
    <p><button class="btn green block" data-play>¡A jugar!</button></p>`;
  body.querySelectorAll('.card').forEach((b) => b.addEventListener('click', () => {
    const c = st.cards[Number(b.dataset.i)];
    say(c.syllable, 'syl');
    api.post(kidUrl(state.child.id, '/listens'), { syllable: c.syllable }).catch(() => {});
  }));
  body.querySelector('[data-play]').addEventListener('click', () => go(`#/nino/escuela/${stageId}/juego`));
  body.querySelector('[data-one]').addEventListener('click', () => oneByOne(body, st, stageId));
}

function oneByOne(body, st, stageId) {
  let i = 0;
  const paint = () => {
    const c = st.cards[i];
    body.innerHTML = `
      <button class="big-card" data-big aria-label="Escuchar ${esc(c.syllable)}">
        <span class="reading">${syllableHTML(c.syllable, { tappable: false, startColor: i })}</span></button>
      <div class="row">
        <button class="icon-btn" data-prev aria-label="Anterior" ${i === 0 ? 'disabled style="opacity:.4"' : ''}>◀</button>
        <button class="icon-btn speak" data-big aria-label="Escuchar">🔊</button>
        <button class="icon-btn" data-next aria-label="Siguiente" ${i === st.cards.length - 1 ? 'disabled style="opacity:.4"' : ''}>▶</button>
      </div>
      <p style="text-align:center;color:var(--muted);margin-top:12px">${i + 1} de ${st.cards.length}</p>
      <p><button class="btn ghost block" data-grid>Ver todas</button></p>`;
    body.querySelectorAll('[data-big]').forEach((b) => b.addEventListener('click', () => {
      say(c.syllable, 'syl');
      api.post(kidUrl(state.child.id, '/listens'), { syllable: c.syllable }).catch(() => {});
    }));
    body.querySelector('[data-prev]').addEventListener('click', () => { if (i > 0) { i--; paint(); } });
    body.querySelector('[data-next]').addEventListener('click', () => { if (i < st.cards.length - 1) { i++; paint(); } });
    body.querySelector('[data-grid]').addEventListener('click', () => renderCards(body, st, stageId));
    say(c.syllable, 'syl');
  };
  paint();
}

function renderWords(body, st) {
  preload(st.words);
  body.innerHTML = `
    <p class="hint">Toca cada sílaba para escucharla. Luego lee la palabra completa y toca 🔊 para comprobar.</p>
    <div class="legend"><span><span class="syl a">ma</span><span class="syl b">sa</span> sílabas</span>
      <span><span class="syl closed">so<span class="coda">l</span></span> termina en consonante</span></div>
    <div class="words">${st.words.map((w) => `
      <div class="word-row"><span class="reading">${syllableHTML(w)}</span>
        <button class="icon-btn speak" data-say="${esc(w)}" data-kind="${w.includes(' ') ? 'sentence' : 'word'}" aria-label="Escuchar ${esc(w)}">🔊</button></div>`).join('')}
    </div>`;
}

function renderGame(body, st, stageId) {
  const targets = pickTargets(st.cards, st.kind === 'discriminacion' ? 12 : 10, st.mastery);
  const pool = st.cards.map((c) => c.syllable);
  const pairs = st.kind === 'discriminacion' ? st.pairs : [];
  body.innerHTML = '<div class="game-host"></div>';
  runGame(body.querySelector('.game-host'), {
    targets, pool, pairs,
    onFinish: async (results) => {
      body.innerHTML = '<div class="loading">Guardando…</div>';
      let out;
      try {
        out = await api.post(kidUrl(state.child.id, `/stages/${stageId}/rounds`), { results });
      } catch (e) {
        body.innerHTML = `<div class="result"><p>${esc(e.message)}</p>
          <button class="btn block" data-retry>Intentar de nuevo</button></div>`;
        body.querySelector('[data-retry]').addEventListener('click', () => renderGame(body, st, stageId));
        return;
      }
      const good = out.score >= out.passScore;
      let msg;
      if (out.justCompleted) msg = '¡Terminaste la escuela! El bus avanza a la siguiente.';
      else if (out.mastered < out.totalCards) msg = `Llevas ${out.mastered} de ${out.totalCards} fichas con todas sus estrellas. ¡Sigue jugando!`;
      else msg = `Necesitas ${out.passScore} o más en una ronda para terminar la escuela.`;
      body.innerHTML = `
        <div class="result">
          <h2>${out.justCompleted ? '🏫 ¡Escuela terminada!' : good ? '¡Muy bien!' : '¡Buen intento!'}</h2>
          <p class="score">${out.correct}/${out.total}</p>
          <p>${esc(msg)}</p>
          <div style="display:grid;gap:14px;margin-top:20px">
            ${out.justCompleted ? '<button class="btn green block" data-track>Ver el bus avanzar 🚌</button>' : ''}
            <button class="btn ${out.justCompleted ? 'ghost' : 'green'} block" data-again>Otra ronda</button>
            <button class="btn ghost block" data-cards>Ver fichas</button>
          </div>
        </div>`;
      if (out.justCompleted) { confetti(); say('¡Terminaste la escuela!', 'prompt'); } else if (good) say('¡Excelente!', 'prompt');
      body.querySelector('[data-again]').addEventListener('click', () => go(`#/nino/escuela/${stageId}/juego`));
      body.querySelector('[data-cards]').addEventListener('click', () => go(`#/nino/escuela/${stageId}/fichas`));
      body.querySelector('[data-track]')?.addEventListener('click', () => go('#/nino/pista'));
      await celebrateMedals(out.newMedals);
      refreshMedalCount();
    },
  });
}


// Biblioteca de cuentos, lector silabeado y preguntas de comprensión
import { api, kidUrl } from '../api.js';
import { say, preload, stop } from '../audio.js';
import { esc, syllableHTML, bindSpeech, celebrateMedals, confetti, toast } from '../ui.js';
import { renderScene } from '/shared/art.js';
import { tokenize } from '/shared/syllables.js';
import { state, childShell, go, refreshMedalCount } from '../app.js';

const LEVELS = [[0, 'Todos'], [1, 'Nivel 1 · directas'], [2, 'Nivel 2 · inversas'], [3, 'Nivel 3 · trabadas']];
let levelFilter = 0;

export async function storiesView(root) {
  root.innerHTML = childShell('cuentos', '<div class="loading">Abriendo la biblioteca…</div>');
  const { stories } = await api.get(kidUrl(state.child.id, '/stories'));
  const paint = () => {
    const list = stories.filter((s) => !levelFilter || s.level === levelFilter);
    const read = stories.filter((s) => s.completed).length;
    root.innerHTML = childShell('cuentos', `
      <h1>Cuentos</h1>
      <p>Llevas <b>${read}</b> de ${stories.length} cuentos leídos.</p>
      <div class="levels" role="group" aria-label="Filtrar por nivel">${LEVELS.map(([n, t]) =>
        `<button data-level="${n}" aria-pressed="${levelFilter === n}">${t}</button>`).join('')}</div>
      <div class="story-grid">${list.map((s) => `
        <button class="story-card ${s.unlocked ? '' : 'locked'}" data-slug="${esc(s.slug)}" ${s.unlocked ? '' : 'aria-disabled="true"'}
          aria-label="${esc(s.title)}${s.unlocked ? '' : ', cerrado'}${s.completed ? ', leído' : ''}">
          ${renderScene(s.scene, { title: s.alt })}
          ${s.completed ? `<span class="badge">✓ ${'★'.repeat(s.bestScore)}</span>` : ''}
          ${s.unlocked ? '' : '<span class="badge">🔒</span>'}
          <span class="meta"><b>${esc(s.title)}</b>
            <small>${s.unlocked ? `Nivel ${s.level}${s.timesRead ? ` · leído ${s.timesRead} ${s.timesRead === 1 ? 'vez' : 'veces'}` : ''}`
    : `Se abre en ${esc(s.unlocksAt || 'la pista')}`}</small></span>
        </button>`).join('')}</div>`);
    root.querySelectorAll('[data-level]').forEach((b) => b.addEventListener('click', () => { levelFilter = Number(b.dataset.level); paint(); }));
    root.querySelectorAll('.story-card').forEach((b) => b.addEventListener('click', () => {
      if (b.classList.contains('locked')) { toast('Este cuento se abre cuando el bus llegue más lejos.'); return; }
      go(`#/nino/cuento/${b.dataset.slug}`);
    }));
  };
  paint();
}

export async function readerView(root, slug) {
  root.innerHTML = childShell('cuentos', '<div class="loading">Abriendo el cuento…</div>');
  let story;
  try {
    ({ story } = await api.get(kidUrl(state.child.id, `/stories/${encodeURIComponent(slug)}`)));
  } catch (e) { toast(e.message); return go('#/nino/cuentos'); }

  // Precarga: sílabas primero (lo que más se toca), luego oraciones
  const syls = story.sentences.flatMap((s) => tokenize(s).filter((t) => t.type === 'word').flatMap((t) => t.syllables.map((x) => x.text)));
  preload(syls);
  preload([...story.sentences, story.title, ...story.questions.map((q) => q.prompt)]);

  let color = 0;
  const sentencesHTML = story.sentences.map((s, i) => {
    const html = syllableHTML(s, { startColor: color });
    color += tokenize(s).filter((t) => t.type === 'word').reduce((n, t) => n + t.syllables.length, 0);
    return `<div class="sentence"><span class="reading">${html}</span>
      <button class="icon-btn speak" data-read="${i}" aria-label="Escuchar la oración ${i + 1}">🔊</button></div>`;
  }).join('');

  root.innerHTML = childShell('cuentos', `
    <div class="reader">
      <div class="back-row"><button class="icon-btn" data-back aria-label="Volver a los cuentos">←</button>
        <h1>${esc(story.title)}</h1>
        <button class="icon-btn speak" data-say="${esc(story.title)}" data-kind="sentence" aria-label="Escuchar el título">🔊</button></div>
      ${renderScene(story.scene, { title: story.alt, className: 'scene' })}
      <p class="sr-only">${esc(story.alt)}</p>
      <div class="legend"><span>Toca una sílaba para escucharla.</span>
        <span><span class="syl closed">ma<span class="coda">n</span></span> = termina en consonante</span></div>
      <div class="sentences">${sentencesHTML}</div>
      <div style="display:grid;gap:14px">
        <button class="btn block" data-all>🔊 Escuchar todo el cuento</button>
        <button class="btn green block" data-done>Terminé de leer → preguntas</button>
      </div>
    </div>`);

  const screen = root.querySelector('.screen');
  bindSpeech(screen);
  screen.querySelector('[data-back]').addEventListener('click', () => go('#/nino/cuentos'));
  screen.querySelectorAll('[data-read]').forEach((b) => b.addEventListener('click', () => {
    const row = b.closest('.sentence');
    row.style.background = '#fff4cc';
    say(story.sentences[Number(b.dataset.read)], 'sentence').finally(() => { row.style.background = ''; });
  }));
  let reading = false;
  screen.querySelector('[data-all]').addEventListener('click', async (e) => {
    if (reading) { reading = false; stop(); e.target.textContent = '🔊 Escuchar todo el cuento'; return; }
    reading = true;
    e.target.textContent = '⏹ Parar';
    const rows = [...screen.querySelectorAll('.sentence')];
    for (let i = 0; i < story.sentences.length && reading; i++) {
      rows[i].style.background = '#fff4cc';
      rows[i].scrollIntoView({ block: 'center', behavior: 'smooth' });
      await say(story.sentences[i], 'sentence');
      rows[i].style.background = '';
    }
    reading = false;
    e.target.textContent = '🔊 Escuchar todo el cuento';
  });
  screen.querySelector('[data-done]').addEventListener('click', () => { reading = false; stop(); quiz(screen, story); });
  return () => { reading = false; };
}

function quiz(screen, story) {
  const answers = [];
  let i = 0;
  say('Ahora, unas preguntas sobre el cuento.', 'prompt');

  const paint = () => {
    const q = story.questions[i];
    screen.innerHTML = `
      <div class="back-row"><h2>Pregunta ${i + 1} de ${story.questions.length}</h2></div>
      <p class="adult-note">👩‍👦 Un adulto lee la pregunta en voz alta (o toca 🔊). El niño toca su respuesta.</p>
      <div class="sentence" style="margin-bottom:18px"><span class="reading" style="font-size:1.9rem">${esc(q.prompt)}</span>
        <button class="icon-btn speak" data-q aria-label="Escuchar la pregunta">🔊</button></div>
      <div class="q-opts">${q.options.map((o, k) => `
        <button class="q-opt" data-k="${k}"><span class="emoji" aria-hidden="true">${esc(o.e)}</span><span>${esc(o.t)}</span>
        <span class="icon-btn speak" data-say-opt="${k}" role="button" aria-label="Escuchar: ${esc(o.t)}" style="margin-left:auto;width:48px;height:48px;font-size:1.2rem">🔊</span></button>`).join('')}</div>`;
    screen.querySelector('[data-q]').addEventListener('click', () => say(q.prompt, 'prompt'));
    screen.querySelectorAll('.q-opt').forEach((b) => b.addEventListener('click', (e) => {
      const sayOpt = e.target.closest('[data-say-opt]');
      if (sayOpt) { e.stopPropagation(); say(q.options[Number(sayOpt.dataset.sayOpt)].t, 'word'); return; }
      answers.push({ questionId: q.id, chosen: Number(b.dataset.k) });
      screen.querySelectorAll('.q-opt').forEach((x) => { x.disabled = true; });
      b.style.borderColor = 'var(--bus-dark)';
      setTimeout(() => { i++; if (i < story.questions.length) paint(); else finish(); }, 450);
    }));
    setTimeout(() => say(q.prompt, 'prompt'), 300);
  };

  const finish = async () => {
    screen.innerHTML = '<div class="loading">Revisando respuestas…</div>';
    let out;
    try {
      out = await api.post(kidUrl(state.child.id, `/stories/${story.slug}/complete`), { answers });
    } catch (e) {
      screen.innerHTML = `<div class="result"><p>${esc(e.message)}</p><button class="btn block" data-again>Intentar de nuevo</button></div>`;
      screen.querySelector('[data-again]').addEventListener('click', () => quiz(screen, story));
      return;
    }
    const perfect = out.score === out.total;
    screen.innerHTML = `
      <div class="result">
        <h2>${perfect ? '¡Todas correctas!' : '¡Leíste todo el cuento!'}</h2>
        <p class="score">${'★'.repeat(out.score)}${'☆'.repeat(out.total - out.score)}</p>
        <div class="q-opts" style="text-align:left;margin:16px auto">
          ${story.questions.map((q, k) => {
            const g = out.graded[k];
            return `<div class="q-opt ${g.correct ? 'right' : 'wrong'}" style="cursor:default;font-size:1.15rem">
              <span class="emoji">${esc(q.options[g.correctIndex].e)}</span>
              <span><b>${esc(q.prompt)}</b><br>${esc(q.options[g.correctIndex].t)}${g.correct ? ' ✓' : ` (marcó: ${esc(q.options[g.chosen].t)})`}</span></div>`;
          }).join('')}
        </div>
        <div style="display:grid;gap:14px">
          <button class="btn green block" data-more>Leer otro cuento</button>
          <button class="btn ghost block" data-again>Leer este otra vez</button>
        </div>
      </div>`;
    if (perfect) confetti();
    say(perfect ? '¡Excelente!' : '¡Leíste todo el cuento!', 'prompt');
    screen.querySelector('[data-more]').addEventListener('click', () => go('#/nino/cuentos'));
    screen.querySelector('[data-again]').addEventListener('click', () => go(`#/nino/cuento/${story.slug}`));
    await celebrateMedals(out.newMedals);
    refreshMedalCount();
  };
  paint();
}

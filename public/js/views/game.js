// Juego "Escucha y toca": suena una sílaba y el niño toca la correcta.
// Se usa en cada escuela y en el repaso. Cuenta el acierto al primer intento.
import { say, preload } from '../audio.js';
import { syllableHTML, esc, shuffle, PRAISE, TRY_AGAIN } from '../ui.js';

const VOWELS = /[aeiouáéíóú]/g;
const skeleton = (s) => s.replace(VOWELS, '_');
const vowelsOf = (s) => (s.match(VOWELS) || []).join('');

/** Elige distractores parecidos: misma consonante o misma vocal primero. */
function distractors(target, pool, n, pairs) {
  const pair = pairs?.find((p) => p.includes(target));
  if (pair) return pair.filter((x) => x !== target);
  const others = pool.filter((x) => x !== target);
  const similar = shuffle(others.filter((x) => skeleton(x) === skeleton(target) || vowelsOf(x) === vowelsOf(target)));
  const rest = shuffle(others.filter((x) => !similar.includes(x)));
  return [...similar, ...rest].slice(0, n);
}

/**
 * @param {HTMLElement} host
 * @param {{targets:string[], pool:string[], pairs?:string[][], onFinish:(results)=>void, title?:string}} opts
 */
export function runGame(host, { targets, pool, pairs = [], onFinish }) {
  const results = [];
  let i = 0;
  let locked = false;
  preload([...new Set([...targets, ...pool])]);
  preload(['Escucha y toca la sílaba.', TRY_AGAIN, ...PRAISE]);

  function paint() {
    const target = targets[i];
    const nOpts = pool.length >= 4 ? 3 : pool.length - 1;
    const opts = shuffle([target, ...distractors(target, pool, nOpts, pairs)]);
    const dots = targets.map((_, k) => {
      if (k < results.length) return `<i class="${results[k].correct ? 'ok' : 'no'}"></i>`;
      return `<i class="${k === i ? 'now' : ''}"></i>`;
    }).join('');
    host.innerHTML = `
      <div class="game">
        <div class="dots" aria-label="Pregunta ${i + 1} de ${targets.length}">${dots}</div>
        <p class="prompt">Escucha y toca la sílaba</p>
        <button class="icon-btn speak listen-big" data-listen aria-label="Escuchar otra vez">🔊</button>
        <div class="options" style="${opts.length === 2 ? 'grid-template-columns:1fr 1fr' : ''}">
          ${opts.map((o) => `<button class="option" data-opt="${esc(o)}" aria-label="${esc(o)}">
            <span class="reading">${syllableHTML(o, { tappable: false })}</span></button>`).join('')}
        </div>
      </div>`;
    let firstTry = true;
    locked = false;
    const play = () => say(target, 'syl');
    host.querySelector('[data-listen]').addEventListener('click', play);
    host.querySelectorAll('[data-opt]').forEach((b) => b.addEventListener('click', async () => {
      if (locked || b.classList.contains('wrong')) return;
      if (b.dataset.opt === target) {
        locked = true;
        b.classList.add('right');
        host.querySelectorAll('[data-opt]').forEach((x) => { if (x !== b) x.classList.add('dim'); });
        results.push({ syllable: target, correct: firstTry });
        await say(PRAISE[Math.floor(Math.random() * PRAISE.length)], 'prompt');
        i++;
        if (i < targets.length) paint(); else onFinish(results);
      } else {
        firstTry = false;
        b.classList.add('wrong');
        await say(TRY_AGAIN, 'prompt');
        play();
      }
    }));
    setTimeout(play, 350);
  }
  paint();
}

/** Ordena las fichas: primero las menos dominadas. */
export function pickTargets(cards, max = 10, mastery = 3) {
  const sorted = shuffle(cards).sort((a, b) => Math.min(a.correct, mastery) - Math.min(b.correct, mastery));
  return sorted.slice(0, Math.min(max, cards.length)).map((c) => c.syllable);
}

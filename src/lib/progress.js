// Reglas de avance, repaso y medallas.
import { query, tx } from './db.js';
import { MEDALS } from '../content/stages.js';
import { audioKey } from '../../public/shared/syllables.js';

export const PASS_SCORE = 80; // % mínimo en una ronda del juego

const norm = (s) => audioKey(s);

export async function loadStages() {
  const r = await query(
    `SELECT s.*, p.slug AS phase_slug, p.title AS phase_title, p.subtitle AS phase_subtitle,
            p.color AS phase_color, p.sort AS phase_sort
       FROM stages s JOIN phases p ON p.id = s.phase_id ORDER BY s.sort`);
  return r.rows;
}

/** Estado de la pista para un niño: escuelas con estado y dominio de fichas. */
export async function childPath(childId) {
  const stages = await loadStages();
  const prog = new Map((await query('SELECT * FROM child_stages WHERE child_id=$1', [childId]))
    .rows.map((r) => [r.stage_id, r]));
  const cards = new Map((await query('SELECT syllable, correct, attempts FROM card_progress WHERE child_id=$1', [childId]))
    .rows.map((r) => [r.syllable, r]));

  let current = null;
  const out = stages.map((s) => {
    const p = prog.get(s.id);
    const mastered = s.syllables.filter((x) => (cards.get(norm(x))?.correct || 0) >= s.mastery).length;
    const done = Boolean(p?.completed_at);
    if (!done && current === null) current = s.sort;
    return {
      id: s.id, slug: s.slug, title: s.title, kind: s.kind, sort: s.sort,
      phase: { slug: s.phase_slug, title: s.phase_title, subtitle: s.phase_subtitle, color: s.phase_color, sort: s.phase_sort },
      total: s.syllables.length, mastered, sample: s.syllables.slice(0, 3),
      bestScore: p?.best_score || 0, rounds: p?.rounds || 0,
      done,
    };
  });
  const currentSort = current ?? (stages.length + 1); // todo terminado
  for (const s of out) s.status = s.done ? 'done' : (s.sort === currentSort ? 'current' : 'locked');
  return { stages: out, currentSort, finished: current === null };
}

export async function stageDetail(childId, stageId) {
  const r = await query('SELECT * FROM stages WHERE id=$1', [stageId]);
  const s = r.rows[0];
  if (!s) return null;
  const keys = s.syllables.map(norm);
  const cards = new Map((await query(
    'SELECT syllable, correct, attempts, listens FROM card_progress WHERE child_id=$1 AND syllable = ANY($2)',
    [childId, keys])).rows.map((x) => [x.syllable, x]));
  const p = (await query('SELECT * FROM child_stages WHERE child_id=$1 AND stage_id=$2', [childId, stageId])).rows[0];
  return {
    id: s.id, slug: s.slug, title: s.title, kind: s.kind, sort: s.sort, mastery: s.mastery,
    words: s.words, pairs: s.pairs, passScore: PASS_SCORE,
    cards: s.syllables.map((syl) => {
      const c = cards.get(norm(syl));
      return { syllable: syl, correct: c?.correct || 0, attempts: c?.attempts || 0, listens: c?.listens || 0 };
    }),
    bestScore: p?.best_score || 0, rounds: p?.rounds || 0, done: Boolean(p?.completed_at),
  };
}

async function award(c, childId, code) {
  if (!MEDALS[code]) return null;
  const r = await c.query(
    'INSERT INTO medals (child_id, code) VALUES ($1,$2) ON CONFLICT DO NOTHING RETURNING code', [childId, code]);
  return r.rows[0] ? { code, ...MEDALS[code] } : null;
}

async function applyResults(c, childId, results) {
  for (const it of results) {
    await c.query(
      `INSERT INTO card_progress (child_id, syllable, correct, attempts, last_seen)
       VALUES ($1,$2,$3,1,now())
       ON CONFLICT (child_id, syllable) DO UPDATE SET
         correct = card_progress.correct + EXCLUDED.correct,
         attempts = card_progress.attempts + 1, last_seen = now()`,
      [childId, norm(it.syllable), it.correct ? 1 : 0]);
  }
}

function cleanResults(results, allowed) {
  if (!Array.isArray(results) || results.length === 0 || results.length > 60) return null;
  const set = new Set(allowed.map(norm));
  const out = [];
  for (const r of results) {
    const syl = String(r?.syllable || '');
    if (!set.has(norm(syl))) return null;
    out.push({ syllable: syl, correct: Boolean(r.correct) });
  }
  return out;
}

/** Guarda una ronda del juego de una escuela y decide si se completó. */
export async function recordStageRound(childId, stageId, rawResults) {
  const s = (await query('SELECT * FROM stages WHERE id=$1', [stageId])).rows[0];
  if (!s) return { error: 'Escuela no encontrada.' };
  const path = await childPath(childId);
  const st = path.stages.find((x) => x.id === s.id);
  if (st.status === 'locked') return { error: 'Esta escuela todavía no está abierta.' };

  const results = cleanResults(rawResults, s.syllables);
  if (!results) return { error: 'Resultados inválidos.' };
  const correct = results.filter((r) => r.correct).length;
  const score = Math.round((correct / results.length) * 100);

  return tx(async (c) => {
    const newMedals = [];
    await applyResults(c, childId, results);
    await c.query('INSERT INTO practice_sessions (child_id, stage_id, kind, correct, total) VALUES ($1,$2,$3,$4,$5)',
      [childId, s.id, s.kind === 'discriminacion' ? 'discriminacion' : 'juego', correct, results.length]);
    await c.query(
      `INSERT INTO child_stages (child_id, stage_id, best_score, rounds) VALUES ($1,$2,$3,1)
       ON CONFLICT (child_id, stage_id) DO UPDATE SET
         best_score = GREATEST(child_stages.best_score, EXCLUDED.best_score), rounds = child_stages.rounds + 1`,
      [childId, s.id, score]);
    const m = await award(c, childId, 'first_card');
    if (m) newMedals.push(m);

    // ¿Completa la escuela? Todas las fichas dominadas + una ronda ≥ 80 %
    const cs = (await c.query('SELECT * FROM child_stages WHERE child_id=$1 AND stage_id=$2', [childId, s.id])).rows[0];
    const cards = new Map((await c.query(
      'SELECT syllable, correct FROM card_progress WHERE child_id=$1 AND syllable = ANY($2)',
      [childId, s.syllables.map(norm)])).rows.map((r) => [r.syllable, r.correct]));
    const mastered = s.syllables.filter((x) => (cards.get(norm(x)) || 0) >= s.mastery).length;
    let justCompleted = false;
    if (!cs.completed_at && mastered === s.syllables.length && cs.best_score >= PASS_SCORE) {
      await c.query('UPDATE child_stages SET completed_at = now() WHERE child_id=$1 AND stage_id=$2', [childId, s.id]);
      justCompleted = true;
      for (const code of [`stage_${s.slug}`, s.slug === 'se-es' ? 'se_es' : null]) {
        if (!code) continue;
        const mm = await award(c, childId, code);
        if (mm) newMedals.push(mm);
      }
      // ¿Terminó toda la fase?
      const left = await c.query(
        `SELECT count(*)::int AS n FROM stages st
           LEFT JOIN child_stages cs ON cs.stage_id = st.id AND cs.child_id = $1
          WHERE st.phase_id = $2 AND cs.completed_at IS NULL`, [childId, s.phase_id]);
      if (left.rows[0].n === 0) {
        const ph = (await c.query('SELECT slug FROM phases WHERE id=$1', [s.phase_id])).rows[0];
        const mm = await award(c, childId, `phase_${ph.slug}`);
        if (mm) newMedals.push(mm);
      }
    }
    return {
      score, correct, total: results.length, passScore: PASS_SCORE,
      mastered, totalCards: s.syllables.length, justCompleted, newMedals,
    };
  });
}

export async function recordListen(childId, syllable) {
  await query(
    `INSERT INTO card_progress (child_id, syllable, listens) VALUES ($1,$2,1)
     ON CONFLICT (child_id, syllable) DO UPDATE SET listens = card_progress.listens + 1, last_seen = now()`,
    [childId, norm(syllable)]);
}

/** Fichas para repasar: de escuelas abiertas, las menos dominadas y más antiguas. */
export async function reviewItems(childId, size = 8) {
  const path = await childPath(childId);
  const open = path.stages.filter((s) => s.status !== 'locked').map((s) => s.id);
  const stages = (await query('SELECT syllables FROM stages WHERE id = ANY($1)', [open])).rows;
  const pool = [...new Set(stages.flatMap((s) => s.syllables))];
  const cards = new Map((await query('SELECT * FROM card_progress WHERE child_id=$1', [childId]))
    .rows.map((r) => [r.syllable, r]));
  const scored = pool.map((syl) => {
    const c = cards.get(norm(syl));
    const ratio = c && c.attempts ? c.correct / c.attempts : 0;
    const age = c ? (Date.now() - new Date(c.last_seen).getTime()) / 864e5 : 99;
    return { syllable: syl, weight: (1 - ratio) * 3 + Math.min(age, 14) / 7 + Math.random() * 0.6 };
  });
  scored.sort((a, b) => b.weight - a.weight);
  return { items: scored.slice(0, size).map((x) => x.syllable), pool };
}

export async function recordReview(childId, rawResults) {
  const { pool } = await reviewItems(childId, 1);
  const results = cleanResults(rawResults, pool);
  if (!results) return { error: 'Resultados inválidos.' };
  const correct = results.filter((r) => r.correct).length;
  return tx(async (c) => {
    const newMedals = [];
    await applyResults(c, childId, results);
    await c.query('INSERT INTO practice_sessions (child_id, kind, correct, total) VALUES ($1,\'repaso\',$2,$3)',
      [childId, correct, results.length]);
    const n = (await c.query("SELECT count(*)::int AS n FROM practice_sessions WHERE child_id=$1 AND kind='repaso'", [childId])).rows[0].n;
    if (n >= 10) { const m = await award(c, childId, 'review_10'); if (m) newMedals.push(m); }
    return { score: Math.round((correct / results.length) * 100), correct, total: results.length, newMedals };
  });
}

/** Guarda las respuestas de un cuento, lo marca como leído y da medallas. */
export async function completeStory(childId, story, questions, answers) {
  const byId = new Map(questions.map((q) => [q.id, q]));
  if (!Array.isArray(answers) || answers.length !== questions.length) return { error: 'Faltan respuestas.' };
  const graded = [];
  for (const a of answers) {
    const q = byId.get(Number(a?.questionId));
    const chosen = Number(a?.chosen);
    if (!q || !Number.isInteger(chosen) || chosen < 0 || chosen >= q.options.length) return { error: 'Respuesta inválida.' };
    graded.push({ questionId: q.id, chosen, correct: chosen === q.correct_index, correctIndex: q.correct_index });
  }
  const score = graded.filter((g) => g.correct).length;
  return tx(async (c) => {
    const newMedals = [];
    for (const g of graded) {
      await c.query('INSERT INTO story_answers (child_id, question_id, chosen_index, is_correct) VALUES ($1,$2,$3,$4)',
        [childId, g.questionId, g.chosen, g.correct]);
    }
    await c.query(
      `INSERT INTO story_progress (child_id, story_id, times_read, best_score, completed_at) VALUES ($1,$2,1,$3,now())
       ON CONFLICT (child_id, story_id) DO UPDATE SET times_read = story_progress.times_read + 1,
         best_score = GREATEST(story_progress.best_score, EXCLUDED.best_score),
         completed_at = COALESCE(story_progress.completed_at, now())`,
      [childId, story.id, score]);
    const n = (await c.query('SELECT count(*)::int AS n FROM story_progress WHERE child_id=$1 AND completed_at IS NOT NULL', [childId])).rows[0].n;
    const codes = ['first_story'];
    if (n >= 5) codes.push('stories_5');
    if (n >= 10) codes.push('stories_10');
    if (n >= 20) codes.push('stories_20');
    if (n >= 30) codes.push('stories_30');
    if (score === questions.length) codes.push('perfect_quiz');
    for (const code of codes) { const m = await award(c, childId, code); if (m) newMedals.push(m); }
    return { score, total: questions.length, graded, newMedals, storiesRead: n };
  });
}

export async function childMedals(childId) {
  const earned = new Map((await query('SELECT code, earned_at FROM medals WHERE child_id=$1', [childId]))
    .rows.map((r) => [r.code, r.earned_at]));
  return Object.entries(MEDALS).map(([code, m]) => ({ code, ...m, earnedAt: earned.get(code) || null }));
}

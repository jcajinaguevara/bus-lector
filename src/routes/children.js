import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { query, tx } from '../lib/db.js';
import * as v from '../lib/validate.js';
import { requireParent, requireChild, verifyPin } from '../lib/auth.js';
import {
  childPath, stageDetail, recordStageRound, recordListen, reviewItems, recordReview,
  completeStory, childMedals,
} from '../lib/progress.js';
import { AVATARS } from '../../public/shared/art.js';

const r = Router();
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);
const AVATAR_KEYS = AVATARS.map((a) => a.k);
const pinLimiter = rateLimit({ windowMs: 10 * 60 * 1000, limit: 15, standardHeaders: 'draft-8', legacyHeaders: false,
  message: { error: 'Demasiados intentos de PIN. Espera unos minutos.' } });

const publicChild = (c) => ({
  id: c.id, name: c.name, age: c.age, avatar: c.avatar, unlockAllStories: c.unlock_all_stories,
});

async function requirePin(req) {
  if (!(await verifyPin(req.parent.id, req.body?.pin))) throw new v.HttpError(403, 'PIN incorrecto.');
}

r.use(requireParent);

// ───────── Perfiles ─────────
r.get('/', wrap(async (req, res) => {
  const rows = (await query(
    `SELECT c.*,
       (SELECT count(*)::int FROM medals m WHERE m.child_id = c.id) AS medals,
       (SELECT count(*)::int FROM story_progress sp WHERE sp.child_id = c.id AND sp.completed_at IS NOT NULL) AS stories,
       (SELECT count(*)::int FROM child_stages cs WHERE cs.child_id = c.id AND cs.completed_at IS NOT NULL) AS stages_done
     FROM children c WHERE c.parent_id = $1 ORDER BY c.created_at`, [req.parent.id])).rows;
  res.json({ children: rows.map((c) => ({ ...publicChild(c), medals: c.medals, stories: c.stories, stagesDone: c.stages_done })) });
}));

r.post('/', wrap(async (req, res) => {
  const count = (await query('SELECT count(*)::int AS n FROM children WHERE parent_id=$1', [req.parent.id])).rows[0].n;
  if (count >= 10) throw v.bad('Máximo 10 perfiles por cuenta.');
  const name = v.name(req.body.name);
  const age = v.age(req.body.age);
  const avatar = v.oneOf(req.body.avatar || 'cat', AVATAR_KEYS, 'El avatar');
  const row = (await query('INSERT INTO children (parent_id, name, age, avatar) VALUES ($1,$2,$3,$4) RETURNING *',
    [req.parent.id, name, age, avatar])).rows[0];
  res.status(201).json({ child: publicChild(row) });
}));

r.get('/:childId', requireChild, (req, res) => res.json({ child: publicChild(req.child) }));

// El niño puede cambiar avatar, nombre y edad (la interfaz pide confirmación).
// Abrir todos los cuentos requiere PIN.
r.patch('/:childId', requireChild, pinLimiter, wrap(async (req, res) => {
  const b = req.body || {};
  const c = req.child;
  const name = b.name !== undefined ? v.name(b.name) : c.name;
  const age = b.age !== undefined ? v.age(b.age) : c.age;
  const avatar = b.avatar !== undefined ? v.oneOf(b.avatar, AVATAR_KEYS, 'El avatar') : c.avatar;
  let unlock = c.unlock_all_stories;
  if (b.unlockAllStories !== undefined && Boolean(b.unlockAllStories) !== unlock) {
    await requirePin(req);
    unlock = Boolean(b.unlockAllStories);
  }
  const row = (await query(
    'UPDATE children SET name=$1, age=$2, avatar=$3, unlock_all_stories=$4 WHERE id=$5 RETURNING *',
    [name, age, avatar, unlock, c.id])).rows[0];
  res.json({ child: publicChild(row) });
}));

r.delete('/:childId', requireChild, pinLimiter, wrap(async (req, res) => {
  await requirePin(req);
  await query('DELETE FROM children WHERE id=$1', [req.child.id]);
  res.json({ ok: true });
}));

r.post('/:childId/reset', requireChild, pinLimiter, wrap(async (req, res) => {
  await requirePin(req);
  await tx(async (c) => {
    for (const t of ['child_stages', 'card_progress', 'practice_sessions', 'story_progress', 'story_answers', 'medals']) {
      await c.query(`DELETE FROM ${t} WHERE child_id=$1`, [req.child.id]);
    }
  });
  res.json({ ok: true });
}));

// ───────── Pista y escuelas ─────────
r.get('/:childId/path', requireChild, wrap(async (req, res) => {
  const path = await childPath(req.child.id);
  const medals = (await query('SELECT count(*)::int AS n FROM medals WHERE child_id=$1', [req.child.id])).rows[0].n;
  res.json({ ...path, medals, child: publicChild(req.child) });
}));

r.get('/:childId/stages/:stageId', requireChild, wrap(async (req, res) => {
  const path = await childPath(req.child.id);
  const st = path.stages.find((s) => s.id === Number(req.params.stageId));
  if (!st) throw new v.HttpError(404, 'Escuela no encontrada.');
  if (st.status === 'locked') throw new v.HttpError(403, 'Esta escuela todavía no está abierta.');
  res.json({ stage: await stageDetail(req.child.id, st.id), status: st.status });
}));

r.post('/:childId/stages/:stageId/rounds', requireChild, wrap(async (req, res) => {
  const out = await recordStageRound(req.child.id, Number(req.params.stageId), req.body.results);
  if (out.error) throw v.bad(out.error);
  res.json(out);
}));

r.post('/:childId/listens', requireChild, wrap(async (req, res) => {
  const syl = String(req.body.syllable || '').slice(0, 12);
  if (syl) await recordListen(req.child.id, syl);
  res.json({ ok: true });
}));

r.get('/:childId/review', requireChild, wrap(async (req, res) => {
  const { items } = await reviewItems(req.child.id, 8);
  res.json({ items });
}));

r.post('/:childId/review', requireChild, wrap(async (req, res) => {
  const out = await recordReview(req.child.id, req.body.results);
  if (out.error) throw v.bad(out.error);
  res.json(out);
}));

// ───────── Cuentos ─────────
async function storyAccess(child) {
  const path = await childPath(child.id);
  return (s) => child.unlock_all_stories || s.min_stage <= path.currentSort;
}

r.get('/:childId/stories', requireChild, wrap(async (req, res) => {
  const can = await storyAccess(req.child);
  const rows = (await query(
    `SELECT s.id, s.slug, s.title, s.level, s.min_stage, s.scene, s.alt,
            sp.times_read, sp.best_score, sp.completed_at
       FROM stories s LEFT JOIN story_progress sp ON sp.story_id = s.id AND sp.child_id = $1
      ORDER BY s.sort`, [req.child.id])).rows;
  const stageTitles = new Map((await query('SELECT sort, title FROM stages')).rows.map((s) => [s.sort, s.title]));
  res.json({
    stories: rows.map((s) => ({
      id: s.id, slug: s.slug, title: s.title, level: s.level, scene: s.scene, alt: s.alt,
      unlocked: can(s), unlocksAt: stageTitles.get(s.min_stage) || null,
      timesRead: s.times_read || 0, bestScore: s.best_score || 0, completed: Boolean(s.completed_at),
    })),
  });
}));

async function loadStory(slug) {
  const s = (await query('SELECT * FROM stories WHERE slug=$1', [String(slug)])).rows[0];
  if (!s) return null;
  const qs = (await query('SELECT * FROM story_questions WHERE story_id=$1 ORDER BY sort', [s.id])).rows;
  return { s, qs };
}

r.get('/:childId/stories/:slug', requireChild, wrap(async (req, res) => {
  const found = await loadStory(req.params.slug);
  if (!found) throw new v.HttpError(404, 'Cuento no encontrado.');
  const can = await storyAccess(req.child);
  if (!can(found.s)) throw new v.HttpError(403, 'Este cuento se abre más adelante.');
  const { s, qs } = found;
  res.json({
    story: {
      id: s.id, slug: s.slug, title: s.title, level: s.level, sentences: s.sentences, scene: s.scene, alt: s.alt,
      // La respuesta correcta no se envía: la califica el servidor
      questions: qs.map((q) => ({ id: q.id, prompt: q.prompt, options: q.options })),
    },
  });
}));

r.post('/:childId/stories/:slug/complete', requireChild, wrap(async (req, res) => {
  const found = await loadStory(req.params.slug);
  if (!found) throw new v.HttpError(404, 'Cuento no encontrado.');
  const can = await storyAccess(req.child);
  if (!can(found.s)) throw new v.HttpError(403, 'Este cuento se abre más adelante.');
  const out = await completeStory(req.child.id, found.s, found.qs, req.body.answers);
  if (out.error) throw v.bad(out.error);
  res.json(out);
}));

// ───────── Medallas y resumen para el adulto ─────────
r.get('/:childId/medals', requireChild, wrap(async (req, res) => {
  res.json({ medals: await childMedals(req.child.id) });
}));

r.get('/:childId/report', requireChild, wrap(async (req, res) => {
  const id = req.child.id;
  const [sessions, weak, answers] = await Promise.all([
    query(`SELECT kind, correct, total, created_at FROM practice_sessions WHERE child_id=$1
           ORDER BY created_at DESC LIMIT 15`, [id]),
    query(`SELECT syllable, correct, attempts FROM card_progress WHERE child_id=$1 AND attempts >= 2
           ORDER BY (correct::float / GREATEST(attempts,1)) ASC, attempts DESC LIMIT 10`, [id]),
    query(`SELECT count(*)::int AS total, count(*) FILTER (WHERE is_correct)::int AS ok
             FROM story_answers WHERE child_id=$1`, [id]),
  ]);
  res.json({
    recentSessions: sessions.rows,
    weakCards: weak.rows,
    comprehension: answers.rows[0],
  });
}));

export default r;

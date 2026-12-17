// Carga (o actualiza) fases, escuelas y los 30 cuentos. Se puede correr
// cuantas veces se quiera: usa UPSERT por slug y no toca el progreso.
import { pool, tx } from '../src/lib/db.js';
import { PHASES, STAGES } from '../src/content/stages.js';
import { STORIES } from '../src/content/stories.js';

export async function seed() {
  await tx(async (c) => {
    const phaseIds = {};
    for (const p of PHASES) {
      const r = await c.query(
        `INSERT INTO phases (slug, title, subtitle, color, sort) VALUES ($1,$2,$3,$4,$5)
         ON CONFLICT (slug) DO UPDATE SET title=EXCLUDED.title, subtitle=EXCLUDED.subtitle,
           color=EXCLUDED.color, sort=EXCLUDED.sort
         RETURNING id`,
        [p.slug, p.title, p.subtitle, p.color, p.sort],
      );
      phaseIds[p.slug] = r.rows[0].id;
    }

    // Se libera el orden antes de reasignarlo para no chocar con UNIQUE(sort)
    await c.query('UPDATE stages SET sort = -id');
    for (const s of STAGES) {
      await c.query(
        `INSERT INTO stages (phase_id, slug, title, kind, sort, syllables, words, pairs, mastery)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
         ON CONFLICT (slug) DO UPDATE SET phase_id=EXCLUDED.phase_id, title=EXCLUDED.title,
           kind=EXCLUDED.kind, sort=EXCLUDED.sort, syllables=EXCLUDED.syllables,
           words=EXCLUDED.words, pairs=EXCLUDED.pairs, mastery=EXCLUDED.mastery`,
        [phaseIds[s.phase], s.slug, s.title, s.kind, s.sort, s.syllables, s.words,
          JSON.stringify(s.pairs || []), s.mastery],
      );
    }

    for (const [i, s] of STORIES.entries()) {
      const r = await c.query(
        `INSERT INTO stories (slug, title, level, min_stage, sort, sentences, scene, alt)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
         ON CONFLICT (slug) DO UPDATE SET title=EXCLUDED.title, level=EXCLUDED.level,
           min_stage=EXCLUDED.min_stage, sort=EXCLUDED.sort, sentences=EXCLUDED.sentences,
           scene=EXCLUDED.scene, alt=EXCLUDED.alt
         RETURNING id`,
        [s.slug, s.title, s.level, s.minStage, i + 1, JSON.stringify(s.sentences),
          JSON.stringify(s.scene), s.alt],
      );
      const storyId = r.rows[0].id;
      for (const [k, q] of s.questions.entries()) {
        await c.query(
          `INSERT INTO story_questions (story_id, sort, prompt, options, correct_index)
           VALUES ($1,$2,$3,$4,$5)
           ON CONFLICT (story_id, sort) DO UPDATE SET prompt=EXCLUDED.prompt,
             options=EXCLUDED.options, correct_index=EXCLUDED.correct_index`,
          [storyId, k + 1, q.q, JSON.stringify(q.o), q.a],
        );
      }
    }
  });
  console.log(`[seed] ${PHASES.length} fases, ${STAGES.length} escuelas, ${STORIES.length} cuentos`);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  seed().then(() => pool.end()).catch((e) => { console.error(e); process.exit(1); });
}

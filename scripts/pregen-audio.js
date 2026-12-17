// Genera con Gemini todos los audios que aún no están en la caché.
//   npm run audio:pregen            → genera lo que falta
//   npm run audio:pregen -- --force → regenera todo (por ejemplo, al cambiar de voz)
//   npm run audio:list              → solo muestra cuántos faltan
import { pool, query } from '../src/lib/db.js';
import { config } from '../src/lib/config.js';
import { CATALOG } from '../src/lib/audio-catalog.js';
import { cacheKey, generateAndStore } from '../src/lib/tts.js';

export async function pregenerate({ force = false, concurrency = 3, log = console.log } = {}) {
  const have = new Set((await query('SELECT key FROM audio_cache')).rows.map((r) => r.key));
  const todo = [...CATALOG.values()].filter((it) => force || !have.has(cacheKey(it.text)));
  log(`[audio] catálogo: ${CATALOG.size} · en caché: ${have.size} · por generar: ${todo.length}`);
  if (!todo.length) return { done: 0, failed: 0 };
  if (!config.gemini.apiKey) {
    log('[audio] Falta GEMINI_API_KEY: no se puede generar. La app usará la voz del navegador.');
    return { done: 0, failed: todo.length };
  }
  // Primero sílabas (lo que más se toca), luego palabras, frases y preguntas
  const order = { syl: 0, word: 1, sentence: 2, prompt: 3 };
  todo.sort((a, b) => order[a.kind] - order[b.kind]);

  let i = 0; let done = 0; let failed = 0;
  async function worker() {
    while (i < todo.length) {
      const it = todo[i++];
      try {
        await generateAndStore(it.text, it.kind);
        done++;
        if (done % 25 === 0) log(`[audio] ${done}/${todo.length}`);
      } catch (e) {
        failed++;
        log(`[audio] error con "${it.text}": ${e.message}`);
      }
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
  log(`[audio] listo: ${done} generados, ${failed} con error`);
  return { done, failed };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const run = async () => {
    if (args.includes('--list')) {
      const have = new Set((await query('SELECT key FROM audio_cache')).rows.map((r) => r.key));
      const missing = [...CATALOG.values()].filter((it) => !have.has(cacheKey(it.text)));
      console.log(`Catálogo: ${CATALOG.size} · faltan: ${missing.length}`);
      missing.slice(0, 40).forEach((m) => console.log(`  ${m.kind}\t${m.text}`));
      return;
    }
    await pregenerate({ force: args.includes('--force') });
  };
  run().then(() => pool.end()).catch((e) => { console.error(e); process.exit(1); });
}

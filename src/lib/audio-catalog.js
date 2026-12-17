// Todos los textos que la app puede pronunciar. Sirve para pregenerar los
// audios y como lista blanca: el servidor solo genera al vuelo lo que esté aquí.
import { STAGES } from '../content/stages.js';
import { STORIES } from '../content/stories.js';
import { tokenize, audioKey } from '../../public/shared/syllables.js';
import { AVATARS } from '../../public/shared/art.js';

// Frases de la interfaz (deben coincidir con public/js/phrases.js)
export const UI_PHRASES = [
  '¡Muy bien!', '¡Excelente!', '¡Lo lograste!', '¡Súper!', 'Casi, intenta otra vez.',
  'Escucha y toca la sílaba.', '¿Cuál dice?', '¡Ganaste una medalla!',
  '¡Terminaste la escuela!', 'Toca cada sílaba para escucharla.',
  'Ahora, unas preguntas sobre el cuento.', '¡Leíste todo el cuento!',
];

export function buildCatalog() {
  const map = new Map(); // key → {text, kind}
  const add = (text, kind) => {
    const k = audioKey(text);
    if (!k) return;
    if (!map.has(k)) map.set(k, { text: text.trim(), kind });
  };
  const addSyllablesOf = (text) => {
    for (const t of tokenize(text)) {
      if (t.type !== 'word') continue;
      if (t.syllables.length > 1) add(t.text, 'word');
      for (const s of t.syllables) add(s.text, 'syl');
    }
  };

  for (const s of STAGES) {
    s.syllables.forEach((x) => add(x, 'syl'));
    for (const w of s.words) {
      add(w, w.includes(' ') ? 'sentence' : 'word');
      addSyllablesOf(w);
    }
  }
  for (const st of STORIES) {
    add(st.title, 'sentence');
    for (const sen of st.sentences) {
      add(sen, 'sentence');
      addSyllablesOf(sen);
    }
    for (const q of st.questions) {
      add(q.q, 'prompt');
      q.o.forEach((o) => add(o.t, 'word'));
    }
  }
  UI_PHRASES.forEach((p) => add(p, 'prompt'));
  AVATARS.forEach((a) => add(a.name, 'word'));
  return map;
}

export const CATALOG = buildCatalog();

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { syllabify, endsInConsonant, tokenize } from '../public/shared/syllables.js';
import { STORIES } from '../src/content/stories.js';
import { STAGES } from '../src/content/stages.js';
import { FIGURES, BACKGROUNDS } from '../public/shared/art.js';

const cases = {
  manzana: 'man-za-na', mamá: 'ma-má', bonita: 'bo-ni-ta', perro: 'pe-rro', chocolate: 'cho-co-la-te',
  queso: 'que-so', guitarra: 'gui-ta-rra', león: 'le-ón', día: 'dí-a', ciudad: 'ciu-dad',
  instante: 'ins-tan-te', transporte: 'trans-por-te', plato: 'pla-to', abrazo: 'a-bra-zo',
  huevo: 'hue-vo', estrella: 'es-tre-lla', árbol: 'ár-bol', cuaderno: 'cua-der-no', hoy: 'hoy',
  reyes: 're-yes', pingüino: 'pin-güi-no', helado: 'he-la-do', Ana: 'A-na',
};

test('silabeo de palabras frecuentes', () => {
  for (const [w, exp] of Object.entries(cases)) assert.equal(syllabify(w).join('-'), exp, w);
});

test('detecta sílabas que terminan en consonante', () => {
  assert.equal(endsInConsonant('man'), true);
  assert.equal(endsInConsonant('es'), true);
  assert.equal(endsInConsonant('se'), false);
  assert.equal(endsInConsonant('hoy'), false);
  assert.equal(endsInConsonant('y'), false);
});

test('tokenize separa palabras y signos', () => {
  const t = tokenize('¡Pepe ama el lago!');
  assert.deepEqual(t.filter((x) => x.type === 'word').map((x) => x.text), ['Pepe', 'ama', 'el', 'lago']);
});

test('contenido: 30 cuentos completos y escenas válidas', () => {
  assert.equal(STORIES.length, 30);
  const slugs = new Set();
  for (const s of STORIES) {
    assert.ok(!slugs.has(s.slug), `slug repetido ${s.slug}`);
    slugs.add(s.slug);
    assert.ok(s.sentences.length >= 3, s.slug);
    assert.ok(s.alt.length > 20, s.slug);
    assert.equal(s.questions.length, 3, s.slug);
    for (const q of s.questions) assert.ok(q.a >= 0 && q.a < q.o.length, `${s.slug}: ${q.q}`);
    assert.ok(BACKGROUNDS.includes(s.scene.bg), `${s.slug}: fondo ${s.scene.bg}`);
    for (const it of s.scene.items) assert.ok(FIGURES.includes(it.k), `${s.slug}: figura ${it.k}`);
    assert.ok(s.minStage >= 1 && s.minStage <= STAGES.length, s.slug);
  }
});

test('escuelas de discriminación incluyen sus pares', () => {
  for (const s of STAGES.filter((x) => x.pairs)) {
    for (const p of s.pairs) for (const x of p) assert.ok(s.syllables.includes(x), `${s.slug}: ${x}`);
  }
});

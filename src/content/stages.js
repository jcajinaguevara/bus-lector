// Ruta de aprendizaje: fases → escuelas (etapas).
// Cada escuela tiene fichas (sílabas), palabras para leer y, en las de
// discriminación, pares de sílabas que se suelen confundir.
//
// Criterio de completitud por escuela (ver src/lib/progress.js):
//  - cada ficha acertada al menos `mastery` veces en el juego "Escucha y toca"
//  - y al menos una ronda del juego con 80 % de aciertos o más.

const v = (c) => ['a', 'e', 'i', 'o', 'u'].map((x) => c + x);

export const PHASES = [
  { slug: 'directas', title: 'Sílabas directas', subtitle: 'consonante + vocal: ma, pa, la', sort: 1, color: '#FF8A3D' },
  { slug: 'inversas', title: 'Sílabas inversas', subtitle: 'vocal + consonante: al, es, on', sort: 2, color: '#3DA5FF' },
  { slug: 'trabadas', title: 'Sílabas trabadas', subtitle: 'dos consonantes juntas: pla, tra', sort: 3, color: '#9B5DE5' },
];

export const STAGES = [
  // ───────── Fase 1: directas ─────────
  {
    slug: 'm-p', phase: 'directas', title: 'Escuela M y P', kind: 'directas',
    syllables: [...v('m'), ...v('p')],
    words: ['mamá', 'papá', 'mapa', 'puma', 'mimo', 'pipa', 'Pepe', 'ama', 'mamá me mima'],
  },
  {
    slug: 'l-s', phase: 'directas', title: 'Escuela L y S', kind: 'directas',
    syllables: [...v('l'), ...v('s')],
    words: ['mesa', 'sopa', 'masa', 'lupa', 'pelo', 'pala', 'sala', 'Lola', 'mula', 'piso', 'oso', 'ala'],
  },
  {
    slug: 't-n', phase: 'directas', title: 'Escuela T y N', kind: 'directas',
    syllables: [...v('t'), ...v('n')],
    words: ['pato', 'nube', 'mano', 'tapa', 'nena', 'luna', 'pino', 'tela', 'moto', 'tomate', 'nota', 'pelota'],
  },
  {
    slug: 'd-r', phase: 'directas', title: 'Escuela D y R', kind: 'directas',
    syllables: [...v('d'), 'ra', 're', 'ri', 'ro', 'ru'],
    words: ['dado', 'dedo', 'rosa', 'rana', 'moneda', 'ratón', 'pera', 'loro', 'toro', 'nido', 'radio', 'madera'],
  },
  {
    slug: 'c-b', phase: 'directas', title: 'Escuela C, Q y B', kind: 'directas',
    syllables: ['ca', 'co', 'cu', 'que', 'qui', ...v('b')],
    words: ['casa', 'boca', 'queso', 'cuna', 'bota', 'cama', 'bebé', 'paquete', 'cubo', 'saco', 'bonita', 'banco'],
  },
  {
    slug: 'v-f', phase: 'directas', title: 'Escuela V, F y J', kind: 'directas',
    syllables: [...v('v'), ...v('f'), ...v('j')],
    words: ['vaca', 'foca', 'jugo', 'uva', 'café', 'ajo', 'fideo', 'viento', 'jefe', 'nave', 'foto', 'oveja'],
  },
  {
    slug: 'g-ch', phase: 'directas', title: 'Escuela G, Ch y Ll', kind: 'directas',
    syllables: ['ga', 'go', 'gu', 'gue', 'gui', ...v('ch'), ...v('ll')],
    words: ['gato', 'lago', 'leche', 'noche', 'pollo', 'llave', 'guitarra', 'gusano', 'chocolate', 'silla', 'mochila', 'calle'],
  },
  {
    slug: 'n-y-z', phase: 'directas', title: 'Escuela Ñ, Y, Z y H', kind: 'directas',
    syllables: ['ña', 'ñe', 'ño', 'ya', 'yo', 'za', 'zo', 'zu', 'ce', 'ci', 'ha', 'he', 'hi', 'ho', 'hu'],
    words: ['niño', 'piña', 'año', 'yoyo', 'mayo', 'zapato', 'taza', 'cine', 'helado', 'hoja', 'huevo', 'cielo'],
  },
  {
    slug: 'repaso-directas', phase: 'directas', title: 'Escuela del Repaso', kind: 'repaso',
    syllables: ['ma', 'pe', 'li', 'so', 'tu', 'na', 'de', 'ro', 'ca', 'bi', 'fo', 'gu', 'che', 'llo', 'ñe', 'za', 'que', 'je'],
    words: ['mi mamá me ama', 'amo a papá', 'mi casa es bonita', 'el gato come', 'la luna sale', 'Pepe toma sopa'],
  },

  // ───────── Fase 2: inversas ─────────
  {
    slug: 'al-an', phase: 'inversas', title: 'Escuela AL y AN', kind: 'inversas',
    syllables: ['al', 'el', 'il', 'ol', 'ul', 'an', 'en', 'in', 'on', 'un'],
    words: ['alto', 'olla', 'enano', 'imán', 'onda', 'uno', 'ancla', 'algo', 'enojo', 'antes', 'en la mesa', 'un sol'],
  },
  {
    slug: 'as-ar', phase: 'inversas', title: 'Escuela AS y AR', kind: 'inversas',
    syllables: ['as', 'es', 'is', 'os', 'us', 'ar', 'er', 'ir', 'or', 'ur'],
    words: ['árbol', 'isla', 'oso', 'escoba', 'arco', 'ostra', 'orca', 'urna', 'esto', 'armario', 'es mío', 'los osos'],
  },
  {
    slug: 'se-es', phase: 'inversas', title: 'Escuela SE o ES', kind: 'discriminacion',
    syllables: ['se', 'es', 'sa', 'as', 'la', 'al', 'ma', 'am', 'no', 'on', 'ni', 'in', 'sol', 'los'],
    pairs: [['se', 'es'], ['sa', 'as'], ['la', 'al'], ['ma', 'am'], ['no', 'on'], ['ni', 'in'], ['sol', 'los']],
    words: ['se fue', 'es mío', 'se cae', 'es de mamá', 'sapo', 'asa', 'lado', 'algo', 'nota', 'once'],
  },
  {
    slug: 'mixtas', phase: 'inversas', title: 'Escuela de Sílabas Cerradas', kind: 'mixtas',
    syllables: ['man', 'sol', 'mar', 'pan', 'tos', 'col', 'sal', 'con', 'por', 'mes', 'dos', 'tren'],
    words: ['manzana', 'soldado', 'martes', 'pantalón', 'canción', 'tortuga', 'camión', 'ratón', 'jardín', 'lápiz'],
  },
  {
    slug: 'repaso-inversas', phase: 'inversas', title: 'Escuela del Repaso 2', kind: 'repaso',
    syllables: ['es', 'se', 'al', 'la', 'en', 'ne', 'or', 'ro', 'is', 'si', 'un', 'nu', 'man', 'sol'],
    words: ['el sol sale', 'se fue en el bus', 'es un árbol alto', 'Ana come manzana'],
  },

  // ───────── Fase 3: trabadas ─────────
  {
    slug: 'pl-bl', phase: 'trabadas', title: 'Escuela PL, BL y CL', kind: 'trabadas',
    syllables: ['pla', 'ple', 'pli', 'plo', 'plu', 'bla', 'ble', 'bli', 'blo', 'blu', 'cla', 'cle', 'cli', 'clo', 'clu'],
    words: ['plato', 'playa', 'pluma', 'blusa', 'tabla', 'blanco', 'clavo', 'clase', 'bicicleta', 'mueble', 'pueblo', 'chicle'],
  },
  {
    slug: 'fl-gl', phase: 'trabadas', title: 'Escuela FL y GL', kind: 'trabadas',
    syllables: ['fla', 'fle', 'fli', 'flo', 'flu', 'gla', 'gle', 'gli', 'glo', 'glu'],
    words: ['flor', 'flaco', 'flecha', 'flauta', 'globo', 'regla', 'iglú', 'iglesia', 'inglés', 'chifla'],
  },
  {
    slug: 'pr-br', phase: 'trabadas', title: 'Escuela PR, BR y TR', kind: 'trabadas',
    syllables: ['pra', 'pre', 'pri', 'pro', 'pru', 'bra', 'bre', 'bri', 'bro', 'bru', 'tra', 'tre', 'tri', 'tro', 'tru'],
    words: ['primo', 'premio', 'brazo', 'libro', 'cabra', 'tren', 'trigo', 'trompo', 'otro', 'sombrero', 'trapo', 'bruja'],
  },
  {
    slug: 'cr-gr', phase: 'trabadas', title: 'Escuela CR, GR, DR y FR', kind: 'trabadas',
    syllables: ['cra', 'cre', 'cri', 'cro', 'cru', 'gra', 'gre', 'gri', 'gro', 'gru', 'dra', 'dre', 'dri', 'dro', 'fra', 'fre', 'fri', 'fro', 'fru'],
    words: ['crema', 'cruz', 'grillo', 'grande', 'tigre', 'piedra', 'madre', 'fresa', 'fruta', 'frío', 'cocodrilo', 'negro'],
  },
  {
    slug: 'repaso-final', phase: 'trabadas', title: 'Gran Escuela Final', kind: 'repaso',
    syllables: ['pla', 'bra', 'tre', 'cla', 'fri', 'glo', 'dra', 'gru', 'es', 'se', 'man', 'sol', 'flo', 'cro'],
    words: ['el tren es grande', 'la flor es blanca', 'mi primo tiene un globo', 'la cabra come trigo'],
  },
].map((s, i) => ({ ...s, sort: i + 1, mastery: s.mastery ?? 3 }));

// Medallas que se pueden ganar (código → datos de presentación)
export const MEDALS = {
  first_card: { title: '¡Primera ficha!', icon: '⭐' },
  first_story: { title: 'Primer cuento leído', icon: '📖' },
  stories_5: { title: '5 cuentos', icon: '📚' },
  stories_10: { title: '10 cuentos', icon: '🏅' },
  stories_20: { title: '20 cuentos', icon: '🏆' },
  stories_30: { title: '¡Los 30 cuentos!', icon: '👑' },
  perfect_quiz: { title: 'Preguntas perfectas', icon: '🎯' },
  phase_directas: { title: 'Fase directas completa', icon: '🚌' },
  phase_inversas: { title: 'Fase inversas completa', icon: '🚀' },
  phase_trabadas: { title: 'Fase trabadas completa', icon: '🌈' },
  se_es: { title: 'Ya no confundo SE y ES', icon: '🔍' },
  review_10: { title: '10 repasos', icon: '🔁' },
};
for (const s of STAGES) {
  MEDALS[`stage_${s.slug}`] = { title: `Terminé ${s.title}`, icon: '🏫' };
}

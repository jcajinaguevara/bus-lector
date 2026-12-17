// Silabeo del español para lectura inicial.
// Módulo compartido: lo usa el navegador (cuentos y fichas) y el servidor
// (para saber qué audios pregenerar). No tiene dependencias.

const STRONG = 'aeoáéóíú'; // í y ú acentuadas rompen diptongo (hiato)
const WEAK = 'iuüy';
const VOWELS = 'aeiouáéíóúü';

// Grupos consonánticos que no se separan (van juntos al inicio de sílaba)
const CLUSTERS = new Set([
  'pr', 'br', 'tr', 'dr', 'cr', 'gr', 'fr', 'kr',
  'pl', 'bl', 'cl', 'gl', 'fl', 'kl',
]);

function isVowelAt(word, i) {
  const ch = word[i];
  if (VOWELS.includes(ch)) return true;
  if (ch === 'y') {
    // "y" es vocal al final de palabra tras vocal (hoy, muy, rey) o sola ("y")
    const prev = word[i - 1];
    const next = word[i + 1];
    if (word.length === 1) return true;
    if (next === undefined && prev && VOWELS.includes(prev)) return true;
  }
  return false;
}

// Divide la palabra en unidades: consonantes (incluye dígrafos) y vocales.
function units(word) {
  const out = [];
  let i = 0;
  while (i < word.length) {
    const two = word.slice(i, i + 2);
    const after = word[i + 2];
    if (two === 'ch' || two === 'll' || two === 'rr') {
      out.push({ t: two, v: false }); i += 2; continue;
    }
    // "qu" y "gu" + e/i: la u no suena, forman una sola consonante
    if ((two === 'qu' || two === 'gu') && after && 'eiéí'.includes(after)) {
      out.push({ t: two, v: false }); i += 2; continue;
    }
    out.push({ t: word[i], v: isVowelAt(word, i) });
    i += 1;
  }
  return out;
}

function isStrong(ch) { return STRONG.includes(ch); }

// ¿Dos vocales seguidas van en la misma sílaba?
function sameNucleus(a, b) {
  const aStrong = isStrong(a);
  const bStrong = isStrong(b);
  if (aStrong && bStrong) return false; // hiato: le-ón, ma-íz
  if ('íú'.includes(a) || 'íú'.includes(b)) return false; // dí-a, ba-úl
  return true; // diptongo: ai, ei, ua, ui, iu...
}

/**
 * Separa una palabra en sílabas, conservando mayúsculas y tildes.
 * @param {string} rawWord
 * @returns {string[]}
 */
export function syllabify(rawWord) {
  if (!rawWord) return [];
  const lower = rawWord.toLowerCase();
  if (!/[a-záéíóúüñ]/.test(lower)) return [rawWord];
  const u = units(lower);

  // Agrupar en núcleos vocálicos
  const groups = []; // {cons: [...], nuc: '...'}
  let pendingCons = [];
  for (let k = 0; k < u.length; k++) {
    const cur = u[k];
    if (!cur.v) { pendingCons.push(cur.t); continue; }
    const last = groups[groups.length - 1];
    if (last && pendingCons.length === 0 && sameNucleus(last.nuc.slice(-1), cur.t)) {
      last.nuc += cur.t;
    } else if (last && pendingCons.length === 1 && pendingCons[0] === 'h'
      && sameNucleus(last.nuc.slice(-1), cur.t) && WEAK.includes(cur.t)) {
      // ahu-ma-do: la h muda entre vocales no rompe el diptongo
      last.nuc += 'h' + cur.t; pendingCons = [];
    } else {
      groups.push({ cons: pendingCons, nuc: cur.t });
      pendingCons = [];
    }
  }
  const tail = pendingCons;
  if (groups.length === 0) return [rawWord];

  // Repartir consonantes entre núcleos
  const syl = groups.map((g) => ({ onset: '', nuc: g.nuc, coda: '' }));
  syl[0].onset = groups[0].cons.join('');
  for (let k = 1; k < groups.length; k++) {
    const c = groups[k].cons;
    let toPrev = [];
    let toNext = [];
    if (c.length === 0) { /* vocal-vocal */ }
    else if (c.length === 1) { toNext = c; }
    else if (c.length === 2) {
      if (CLUSTERS.has(c.join(''))) toNext = c;
      else { toPrev = [c[0]]; toNext = [c[1]]; }
    } else if (c.length === 3) {
      if (CLUSTERS.has(c[1] + c[2])) { toPrev = [c[0]]; toNext = [c[1], c[2]]; }
      else { toPrev = [c[0], c[1]]; toNext = [c[2]]; }
    } else {
      toPrev = c.slice(0, 2); toNext = c.slice(2);
    }
    syl[k - 1].coda += toPrev.join('');
    syl[k].onset = toNext.join('');
  }
  syl[syl.length - 1].coda += tail.join('');

  // Reconstruir respetando las mayúsculas originales
  const parts = [];
  let pos = 0;
  for (const s of syl) {
    const len = (s.onset + s.nuc + s.coda).length;
    parts.push(rawWord.slice(pos, pos + len));
    pos += len;
  }
  return parts;
}

/**
 * Una sílaba "cerrada" termina en consonante (man-za-na, sol, es).
 * La "y" final de diptongo (hoy, muy) no cuenta como consonante.
 */
export function endsInConsonant(syllable) {
  const s = syllable.toLowerCase();
  const last = s[s.length - 1];
  if (!last || !/[a-zñ]/.test(last)) return false;
  if (VOWELS.includes(last)) return false;
  if (s === 'y') return false;
  if (last === 'y' && s.length > 1 && VOWELS.includes(s[s.length - 2])) return false;
  return true;
}

/**
 * Parte un texto en palabras y signos, y cada palabra en sílabas.
 * Devuelve tokens: {type:'word', text, syllables:[{text, closed}]} | {type:'sep', text}
 */
export function tokenize(text) {
  const tokens = [];
  const re = /([A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)|([^A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+)/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    if (m[1]) {
      const syls = syllabify(m[1]).map((s) => ({ text: s, closed: endsInConsonant(s) }));
      tokens.push({ type: 'word', text: m[1], syllables: syls });
    } else {
      tokens.push({ type: 'sep', text: m[2] });
    }
  }
  return tokens;
}

/** Normaliza un texto para usarlo como clave de audio. */
export function audioKey(text) {
  return text.toLowerCase().normalize('NFC').replace(/[¡!¿?.,;:«»"“”()]/g, '').replace(/\s+/g, ' ').trim();
}

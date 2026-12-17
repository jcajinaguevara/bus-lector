// 30 cuentos originales para primer grado.
// level 1: sílabas directas · level 2: inversas y cerradas · level 3: trabadas
// minStage: número de escuela (orden en la pista) a la que debe haber llegado
// el niño para que el cuento se abra (el adulto puede abrirlos todos).
// Cada pregunta: q (la lee el adulto), o (opciones con emoji), a (índice correcto).

export const STORIES = [
  // ───────────── Nivel 1 ─────────────
  {
    slug: 'mi-mama', title: 'Mi mamá', level: 1, minStage: 1,
    sentences: ['Mi mamá me ama.', 'Mi mamá me mima.', 'Yo amo a mi mamá.', 'Mamá me da un beso.'],
    scene: { bg: 'room', items: [{ k: 'mom', x: 170, y: 130, s: 1.1 }, { k: 'kid', x: 240, y: 150, s: 0.9 }, { k: 'heart', x: 205, y: 50, s: 1 }, { k: 'lamp', x: 340, y: 150 }] },
    alt: 'Una mamá sonriente junto a su hijo, con un corazón rojo encima de ellos.',
    questions: [
      { q: '¿Quién me ama?', o: [{ t: 'Mi mamá', e: '👩' }, { t: 'El gato', e: '🐱' }, { t: 'El sol', e: '☀️' }], a: 0 },
      { q: '¿Qué me da mamá?', o: [{ t: 'Una pelota', e: '⚽' }, { t: 'Un beso', e: '😘' }, { t: 'Una sopa', e: '🍲' }], a: 1 },
      { q: '¿Cómo se siente el niño?', o: [{ t: 'Triste', e: '😢' }, { t: 'Enojado', e: '😠' }, { t: 'Feliz', e: '😊' }], a: 2 },
    ],
  },
  {
    slug: 'el-pato-pepe', title: 'El pato Pepe', level: 1, minStage: 1,
    sentences: ['Pepe es un pato.', 'Pepe pisa el lodo.', 'Pepe se mete al lago.', '¡Pepe ama el lago!'],
    scene: { bg: 'sea', items: [{ k: 'duck', x: 200, y: 150, s: 1.2 }, { k: 'sun', x: 330, y: 55, s: 0.8 }, { k: 'cloud', x: 90, y: 50 }] },
    alt: 'Un pato amarillo nadando feliz en el agua, con el sol y una nube en el cielo.',
    questions: [
      { q: '¿Qué animal es Pepe?', o: [{ t: 'Un perro', e: '🐶' }, { t: 'Un pato', e: '🦆' }, { t: 'Un oso', e: '🐻' }], a: 1 },
      { q: '¿Dónde se mete Pepe?', o: [{ t: 'En el lago', e: '🌊' }, { t: 'En la cama', e: '🛏️' }, { t: 'En la casa', e: '🏠' }], a: 0 },
      { q: '¿Le gusta el lago a Pepe?', o: [{ t: 'Sí, lo ama', e: '💛' }, { t: 'No, le da miedo', e: '😨' }], a: 0 },
    ],
  },
  {
    slug: 'la-mesa-de-papa', title: 'La mesa de papá', level: 1, minStage: 1,
    sentences: ['Papá pone la mesa.', 'Papá pone el pan.', 'Mimí sopla la sopa.', 'La sopa es de papa.'],
    scene: { bg: 'kitchen', items: [{ k: 'dad', x: 90, y: 140 }, { k: 'table', x: 240, y: 170 }, { k: 'soup', x: 210, y: 145, s: 0.6 }, { k: 'bread', x: 275, y: 150, s: 0.6 }, { k: 'girl', x: 340, y: 150, s: 0.9 }] },
    alt: 'Un papá junto a una mesa con un plato de sopa caliente y pan; una niña espera para comer.',
    questions: [
      { q: '¿Quién pone la mesa?', o: [{ t: 'Papá', e: '👨' }, { t: 'El abuelo', e: '👴' }, { t: 'El gato', e: '🐱' }], a: 0 },
      { q: '¿Qué sopla Mimí?', o: [{ t: 'Un globo', e: '🎈' }, { t: 'La sopa', e: '🍲' }, { t: 'Una vela', e: '🕯️' }], a: 1 },
      { q: '¿De qué es la sopa?', o: [{ t: 'De papa', e: '🥔' }, { t: 'De pollo', e: '🍗' }, { t: 'De fresa', e: '🍓' }], a: 0 },
    ],
  },
  {
    slug: 'la-luna', title: 'La luna', level: 1, minStage: 1,
    sentences: ['La luna sale.', 'La luna mira a Lalo.', 'Lalo mira la luna.', 'Lalo se duerme.'],
    scene: { bg: 'night', items: [{ k: 'moon', x: 300, y: 70 }, { k: 'star', x: 120, y: 50, s: 0.8 }, { k: 'star', x: 200, y: 90, s: 0.6 }, { k: 'house', x: 140, y: 160 }, { k: 'kid', x: 250, y: 165, s: 0.8, c: ['#00bbf9'] }] },
    alt: 'De noche, una luna amarilla y estrellas brillan sobre una casa; un niño mira el cielo.',
    questions: [
      { q: '¿Qué sale en el cielo?', o: [{ t: 'La luna', e: '🌙' }, { t: 'El arcoíris', e: '🌈' }, { t: 'Un avión', e: '✈️' }], a: 0 },
      { q: '¿Quién mira la luna?', o: [{ t: 'Lalo', e: '👦' }, { t: 'Pepe el pato', e: '🦆' }, { t: 'Mamá', e: '👩' }], a: 0 },
      { q: '¿Qué hace Lalo al final?', o: [{ t: 'Come', e: '🍽️' }, { t: 'Corre', e: '🏃' }, { t: 'Se duerme', e: '😴' }], a: 2 },
    ],
  },
  {
    slug: 'el-gato-tito', title: 'El gato Tito', level: 1, minStage: 3,
    sentences: ['Tito es un gato.', 'Tito toma leche.', 'Tito se sube a la mesa.', '¡Tito, no! Mamá se ríe.'],
    scene: { bg: 'kitchen', items: [{ k: 'table', x: 200, y: 170 }, { k: 'cat', x: 200, y: 108, s: 0.85 }, { k: 'cup', x: 270, y: 140, s: 0.7, c: ['#fff'] }, { k: 'mom', x: 80, y: 140, s: 0.95 }] },
    alt: 'Un gato naranja subido sobre la mesa de la cocina junto a una taza; la mamá lo mira riendo.',
    questions: [
      { q: '¿Cómo se llama el gato?', o: [{ t: 'Tito', e: '🐱' }, { t: 'Pepe', e: '🦆' }, { t: 'Lola', e: '🐰' }], a: 0 },
      { q: '¿Qué toma Tito?', o: [{ t: 'Jugo', e: '🧃' }, { t: 'Leche', e: '🥛' }, { t: 'Sopa', e: '🍲' }], a: 1 },
      { q: '¿Dónde se sube Tito?', o: [{ t: 'Al árbol', e: '🌳' }, { t: 'A la cama', e: '🛏️' }, { t: 'A la mesa', e: '🪑' }], a: 2 },
    ],
  },
  {
    slug: 'la-rana-rita', title: 'La rana Rita', level: 1, minStage: 4,
    sentences: ['Rita es una rana.', 'Rita salta y salta.', 'Rita mira una mosca.', 'Rita se ríe en el lodo.'],
    scene: { bg: 'garden', items: [{ k: 'frog', x: 190, y: 150, s: 1.1 }, { k: 'flower', x: 70, y: 150 }, { k: 'flower', x: 330, y: 150, c: ['#9b5de5'] }, { k: 'sun', x: 330, y: 50, s: 0.6 }] },
    alt: 'Una rana verde sonriente en un jardín con flores roja y morada.',
    questions: [
      { q: '¿Qué animal es Rita?', o: [{ t: 'Una rana', e: '🐸' }, { t: 'Una vaca', e: '🐮' }, { t: 'Un pez', e: '🐟' }], a: 0 },
      { q: '¿Qué hace Rita?', o: [{ t: 'Nada', e: '🏊' }, { t: 'Salta', e: '🦘' }, { t: 'Vuela', e: '🕊️' }], a: 1 },
      { q: '¿Qué mira Rita?', o: [{ t: 'Una mosca', e: '🪰' }, { t: 'Un tren', e: '🚂' }, { t: 'Una luna', e: '🌙' }], a: 0 },
    ],
  },
  {
    slug: 'mi-casa', title: 'Mi casa es bonita', level: 1, minStage: 4,
    sentences: ['Mi casa es bonita.', 'Mi casa tiene una puerta.', 'En mi casa vive Dino.', 'Dino es mi perro.'],
    scene: { bg: 'day', items: [{ k: 'house', x: 170, y: 140, s: 1.2 }, { k: 'dog', x: 300, y: 160, s: 0.8 }, { k: 'tree', x: 50, y: 140 }, { k: 'sun', x: 340, y: 50, s: 0.7 }] },
    alt: 'Una casa rosada con techo rojo, un árbol y un perro café sonriendo en el patio.',
    questions: [
      { q: '¿Cómo es la casa?', o: [{ t: 'Fea', e: '😖' }, { t: 'Bonita', e: '🏡' }, { t: 'Rota', e: '🏚️' }], a: 1 },
      { q: '¿Quién es Dino?', o: [{ t: 'Un perro', e: '🐶' }, { t: 'Un niño', e: '👦' }, { t: 'Un pato', e: '🦆' }], a: 0 },
      { q: '¿Dónde vive Dino?', o: [{ t: 'En el mar', e: '🌊' }, { t: 'En la escuela', e: '🏫' }, { t: 'En mi casa', e: '🏠' }], a: 2 },
    ],
  },
  {
    slug: 'el-cumple-de-bebe', title: 'El cumple de Beba', level: 1, minStage: 5,
    sentences: ['Hoy es el cumple de Beba.', 'Beba tiene un pastel.', 'Papá toca la guitarra.', 'Beba sopla y pide un deseo.'],
    scene: { bg: 'room', items: [{ k: 'table', x: 200, y: 175 }, { k: 'cake', x: 200, y: 145, s: 0.9 }, { k: 'girl', x: 300, y: 150 }, { k: 'dad', x: 90, y: 140, s: 0.9 }, { k: 'balloon', x: 360, y: 60, s: 0.8 }, { k: 'balloon', x: 40, y: 60, s: 0.7, c: ['#06d6a0'] }] },
    alt: 'Fiesta de cumpleaños: un pastel con velas en la mesa, una niña feliz, su papá y globos de colores.',
    questions: [
      { q: '¿Qué se celebra?', o: [{ t: 'Un cumpleaños', e: '🎂' }, { t: 'Navidad', e: '🎄' }, { t: 'Una boda', e: '💒' }], a: 0 },
      { q: '¿Qué toca papá?', o: [{ t: 'El tambor', e: '🥁' }, { t: 'La guitarra', e: '🎸' }, { t: 'La puerta', e: '🚪' }], a: 1 },
      { q: '¿Qué hace Beba al soplar?', o: [{ t: 'Llora', e: '😭' }, { t: 'Se va', e: '🚶' }, { t: 'Pide un deseo', e: '✨' }], a: 2 },
    ],
  },
  {
    slug: 'la-vaca-fina', title: 'La vaca Fina', level: 1, minStage: 6,
    sentences: ['Fina es una vaca.', 'Fina vive en la finca.', 'Fina come pasto.', 'Fina nos da leche.'],
    scene: { bg: 'farm', items: [{ k: 'cow', x: 210, y: 155, s: 1.2 }, { k: 'sun', x: 60, y: 55, s: 0.7 }, { k: 'tree', x: 345, y: 140, s: 0.9 }] },
    alt: 'Una vaca blanca con manchas negras en una finca con cerca de madera, sol y un árbol.',
    questions: [
      { q: '¿Dónde vive Fina?', o: [{ t: 'En la finca', e: '🏡' }, { t: 'En el mar', e: '🌊' }, { t: 'En la luna', e: '🌙' }], a: 0 },
      { q: '¿Qué come Fina?', o: [{ t: 'Pasto', e: '🌿' }, { t: 'Pastel', e: '🎂' }, { t: 'Pescado', e: '🐟' }], a: 0 },
      { q: '¿Qué nos da Fina?', o: [{ t: 'Huevos', e: '🥚' }, { t: 'Leche', e: '🥛' }, { t: 'Miel', e: '🍯' }], a: 1 },
    ],
  },
  {
    slug: 'el-nino-y-la-pina', title: 'El niño y la piña', level: 1, minStage: 8,
    sentences: ['Toño tiene una piña.', 'La piña es de su abuela.', 'Toño y su abuela comen piña.', '¡Qué rica es la piña!'],
    scene: { bg: 'kitchen', items: [{ k: 'grandma', x: 110, y: 140 }, { k: 'kid', x: 280, y: 150, c: ['#06d6a0'] }, { k: 'table', x: 200, y: 180, s: 0.8 }, { k: 'pineapple', x: 200, y: 140, s: 0.8 }] },
    alt: 'Una abuela con anteojos y su nieto en la cocina, felices junto a una mesa con una piña.',
    questions: [
      { q: '¿Qué tiene Toño?', o: [{ t: 'Una piña', e: '🍍' }, { t: 'Un perro', e: '🐶' }, { t: 'Un yoyo', e: '🪀' }], a: 0 },
      { q: '¿Con quién come Toño?', o: [{ t: 'Con su abuela', e: '👵' }, { t: 'Con un gato', e: '🐱' }, { t: 'Solo', e: '🙍' }], a: 0 },
      { q: '¿Cómo es la piña?', o: [{ t: 'Fea', e: '🤢' }, { t: 'Rica', e: '😋' }, { t: 'Fría como hielo', e: '🧊' }], a: 1 },
    ],
  },

  // ───────────── Nivel 2 ─────────────
  {
    slug: 'el-sol-y-la-nube', title: 'El sol y la nube', level: 2, minStage: 10,
    sentences: ['El sol sale en la mañana.', 'Una nube tapa el sol.', 'El sol se pone triste.', 'La nube se va y el sol sonríe.'],
    scene: { bg: 'day', items: [{ k: 'sun', x: 220, y: 80, s: 1.2 }, { k: 'cloud', x: 120, y: 70, s: 1.1 }, { k: 'tree', x: 330, y: 150 }, { k: 'flower', x: 60, y: 160, s: 0.8 }] },
    alt: 'Un sol sonriente en el cielo azul con una nube blanca a su lado, sobre un campo verde.',
    questions: [
      { q: '¿Qué tapa al sol?', o: [{ t: 'Una nube', e: '☁️' }, { t: 'Un árbol', e: '🌳' }, { t: 'Un globo', e: '🎈' }], a: 0 },
      { q: '¿Cómo se siente el sol tapado?', o: [{ t: 'Feliz', e: '😃' }, { t: 'Triste', e: '😔' }, { t: 'Con hambre', e: '🤤' }], a: 1 },
      { q: '¿Qué pasa al final?', o: [{ t: 'Llueve mucho', e: '🌧️' }, { t: 'La nube se va', e: '🌤️' }, { t: 'Es de noche', e: '🌙' }], a: 1 },
    ],
  },
  {
    slug: 'se-fue-el-globo', title: 'Se fue el globo', level: 2, minStage: 12,
    sentences: ['Ana tiene un globo rojo.', 'El viento sopla fuerte.', '¡El globo se fue!', 'Es un globo en el cielo.', 'Ana dice adiós.'],
    scene: { bg: 'park', items: [{ k: 'girl', x: 130, y: 150 }, { k: 'balloon', x: 280, y: 70 }, { k: 'cloud', x: 330, y: 40, s: 0.7 }, { k: 'tree', x: 40, y: 140 }] },
    alt: 'Una niña en el parque mira cómo su globo rojo se va volando hacia el cielo.',
    questions: [
      { q: '¿De qué color es el globo?', o: [{ t: 'Rojo', e: '🔴' }, { t: 'Verde', e: '🟢' }, { t: 'Azul', e: '🔵' }], a: 0 },
      { q: '¿Qué se llevó el globo?', o: [{ t: 'Un perro', e: '🐕' }, { t: 'El viento', e: '🌬️' }, { t: 'Papá', e: '👨' }], a: 1 },
      { q: '¿Qué dice Ana?', o: [{ t: '¡Hola!', e: '👋' }, { t: '¡Adiós!', e: '🙋' }, { t: '¡Gracias!', e: '🙏' }], a: 1 },
    ],
  },
  {
    slug: 'el-oso-goloso', title: 'El oso goloso', level: 2, minStage: 10,
    sentences: ['Omar es un oso.', 'Omar busca miel en el árbol.', 'Las abejas dicen: ¡es nuestra!', 'Omar pide perdón y comparte.'],
    scene: { bg: 'garden', items: [{ k: 'tree', x: 300, y: 140, s: 1.1 }, { k: 'bear', x: 150, y: 150, s: 1.1 }, { k: 'bee', x: 250, y: 60, s: 0.8 }, { k: 'bee', x: 330, y: 90, s: 0.7 }] },
    alt: 'Un oso café junto a un árbol grande, con dos abejas volando cerca.',
    questions: [
      { q: '¿Qué busca Omar?', o: [{ t: 'Miel', e: '🍯' }, { t: 'Peces', e: '🐟' }, { t: 'Una pelota', e: '⚽' }], a: 0 },
      { q: '¿Dónde está la miel?', o: [{ t: 'En el río', e: '🏞️' }, { t: 'En el árbol', e: '🌳' }, { t: 'En la casa', e: '🏠' }], a: 1 },
      { q: '¿Qué hace Omar al final?', o: [{ t: 'Pide perdón', e: '🙏' }, { t: 'Se enoja', e: '😠' }, { t: 'Se duerme', e: '😴' }], a: 0 },
    ],
  },
  {
    slug: 'la-tortuga-lenta', title: 'La tortuga Elsa', level: 2, minStage: 12,
    sentences: ['Elsa es una tortuga.', 'Elsa anda despacio.', 'El conejo corre y corre.', 'Elsa no para y llega al final.', '¡Elsa es la campeona!'],
    scene: { bg: 'park', items: [{ k: 'turtle', x: 230, y: 175, s: 0.9 }, { k: 'rabbit', x: 90, y: 160, s: 0.75 }, { k: 'tree', x: 345, y: 140, s: 0.9 }, { k: 'star', x: 280, y: 90 }] },
    alt: 'Una tortuga verde avanza por el camino del parque mientras un conejo blanco la mira; arriba brilla una estrella.',
    questions: [
      { q: '¿Cómo anda Elsa?', o: [{ t: 'Rápido', e: '⚡' }, { t: 'Despacio', e: '🐢' }, { t: 'Volando', e: '🦅' }], a: 1 },
      { q: '¿Quién corre y corre?', o: [{ t: 'El conejo', e: '🐰' }, { t: 'El pez', e: '🐟' }, { t: 'La vaca', e: '🐮' }], a: 0 },
      { q: '¿Quién gana?', o: [{ t: 'El conejo', e: '🐰' }, { t: 'Nadie', e: '🤷' }, { t: 'Elsa', e: '🏆' }], a: 2 },
    ],
  },
  {
    slug: 'el-raton-y-el-queso', title: 'El ratón y el queso', level: 2, minStage: 12,
    sentences: ['Un ratón sale de su hoyo.', 'El ratón ve un queso.', 'El gato duerme en la silla.', 'El ratón toma el queso y se va en silencio.'],
    scene: { bg: 'kitchen', items: [{ k: 'mouse', x: 140, y: 165, s: 0.9 }, { k: 'cat', x: 300, y: 150, s: 0.8 }, { k: 'cheese', x: 215, y: 180, s: 0.8 }] },
    alt: 'Un ratoncito gris mira un trozo de queso en la cocina; al otro lado está un gato naranja.',
    questions: [
      { q: '¿Qué ve el ratón?', o: [{ t: 'Un queso', e: '🧀' }, { t: 'Un pan', e: '🍞' }, { t: 'Una manzana', e: '🍎' }], a: 0 },
      { q: '¿Qué hace el gato?', o: [{ t: 'Corre', e: '🏃' }, { t: 'Duerme', e: '😴' }, { t: 'Come', e: '🍽️' }], a: 1 },
      { q: '¿Cómo se va el ratón?', o: [{ t: 'Gritando', e: '📢' }, { t: 'En silencio', e: '🤫' }, { t: 'Bailando', e: '💃' }], a: 1 },
    ],
  },
  {
    slug: 'el-arbol-de-mangos', title: 'El árbol de Martín', level: 2, minStage: 13,
    sentences: ['Martín tiene un árbol.', 'El árbol da manzanas.', 'Martín las comparte con sus amigos.', 'Un pájaro canta en el árbol.'],
    scene: { bg: 'day', items: [{ k: 'fruittree', x: 200, y: 140, s: 1.3 }, { k: 'kid', x: 90, y: 150, c: ['#ffbe0b'] }, { k: 'girl', x: 320, y: 150, s: 0.9 }, { k: 'bird', x: 230, y: 70, s: 0.5 }] },
    alt: 'Un árbol lleno de manzanas rojas; dos niños sonríen debajo y un pájaro azul está en una rama.',
    questions: [
      { q: '¿Qué da el árbol?', o: [{ t: 'Manzanas', e: '🍎' }, { t: 'Bananos', e: '🍌' }, { t: 'Juguetes', e: '🧸' }], a: 0 },
      { q: '¿Con quién comparte Martín?', o: [{ t: 'Con sus amigos', e: '🧒' }, { t: 'Con nadie', e: '🙅' }, { t: 'Con un león', e: '🦁' }], a: 0 },
      { q: '¿Qué hace el pájaro?', o: [{ t: 'Duerme', e: '😴' }, { t: 'Come pan', e: '🍞' }, { t: 'Canta', e: '🎶' }], a: 2 },
    ],
  },
  {
    slug: 'la-lluvia', title: 'Un día de lluvia', level: 2, minStage: 13,
    sentences: ['Hoy cae lluvia.', 'Isabel usa su sombrilla.', 'Isabel salta en los charcos.', 'Al final sale el arcoíris.'],
    scene: { bg: 'rain', items: [{ k: 'rainbow', x: 200, y: 160, s: 1.2 }, { k: 'girl', x: 200, y: 150 }, { k: 'umbrella', x: 205, y: 90, s: 0.9 }, { k: 'raincloud', x: 80, y: 50, s: 0.8 }] },
    alt: 'Una niña con sombrilla rosada bajo la lluvia, con un arcoíris de colores detrás.',
    questions: [
      { q: '¿Qué cae hoy?', o: [{ t: 'Nieve', e: '❄️' }, { t: 'Lluvia', e: '🌧️' }, { t: 'Hojas', e: '🍂' }], a: 1 },
      { q: '¿Qué usa Isabel?', o: [{ t: 'Una sombrilla', e: '☂️' }, { t: 'Un sombrero de sol', e: '👒' }, { t: 'Patines', e: '🛼' }], a: 0 },
      { q: '¿Qué sale al final?', o: [{ t: 'La luna', e: '🌙' }, { t: 'Un tren', e: '🚂' }, { t: 'El arcoíris', e: '🌈' }], a: 2 },
    ],
  },
  {
    slug: 'el-pez-dorado', title: 'El pez Coral', level: 2, minStage: 14,
    sentences: ['Coral es un pez.', 'Coral nada en el mar azul.', 'Coral juega con su amigo el pulpo.', 'En la noche, Coral duerme en una concha.'],
    scene: { bg: 'underwater', items: [{ k: 'fish', x: 180, y: 110, s: 1.2 }, { k: 'fish', x: 310, y: 70, s: 0.6, c: ['#ffd60a'] }, { k: 'shell', x: 90, y: 220, s: 1.1 }, { k: 'rock', x: 330, y: 220 }] },
    alt: 'Bajo el mar, un pez naranja nada junto a un pez amarillo; en la arena hay una concha y una roca.',
    questions: [
      { q: '¿Dónde nada Coral?', o: [{ t: 'En el mar', e: '🌊' }, { t: 'En una taza', e: '☕' }, { t: 'En la calle', e: '🛣️' }], a: 0 },
      { q: '¿Quién es su amigo?', o: [{ t: 'El pulpo', e: '🐙' }, { t: 'El gato', e: '🐱' }, { t: 'El oso', e: '🐻' }], a: 0 },
      { q: '¿Dónde duerme Coral?', o: [{ t: 'En una cama', e: '🛏️' }, { t: 'En una concha', e: '🐚' }, { t: 'En un árbol', e: '🌳' }], a: 1 },
    ],
  },
  {
    slug: 'es-o-se', title: '¿Es o se?', level: 2, minStage: 12,
    sentences: ['Este es mi perro Simón.', 'Simón se esconde en el sofá.', 'Simón es muy listo.', 'Simón se ríe cuando lo encuentro.'],
    scene: { bg: 'room', items: [{ k: 'dog', x: 220, y: 150, s: 1 }, { k: 'kid', x: 100, y: 150, c: ['#ef476f'] }, { k: 'window', x: 330, y: 90, s: 0.8 }] },
    alt: 'Un niño encuentra a su perro café en la sala de la casa; el perro sonríe.',
    questions: [
      { q: '¿Cómo se llama el perro?', o: [{ t: 'Simón', e: '🐶' }, { t: 'Tito', e: '🐱' }, { t: 'Omar', e: '🐻' }], a: 0 },
      { q: '¿Dónde se esconde Simón?', o: [{ t: 'En el sofá', e: '🛋️' }, { t: 'En el mar', e: '🌊' }, { t: 'En la escuela', e: '🏫' }], a: 0 },
      { q: '¿Cómo es Simón?', o: [{ t: 'Muy listo', e: '🧠' }, { t: 'Muy grande', e: '🦣' }, { t: 'Muy malo', e: '😈' }], a: 0 },
    ],
  },
  {
    slug: 'la-escuela-de-elena', title: 'Elena va a la escuela', level: 2, minStage: 14,
    sentences: ['Elena sube al bus.', 'El bus la lleva a la escuela.', 'En la escuela, Elena lee un cuento.', 'La maestra dice: ¡muy bien, Elena!'],
    scene: { bg: 'school', items: [{ k: 'school', x: 280, y: 145, s: 1 }, { k: 'bus', x: 110, y: 190, s: 0.9 }, { k: 'sun', x: 60, y: 50, s: 0.6 }] },
    alt: 'Un bus escolar amarillo frente a una escuela con techo rosado y bandera.',
    questions: [
      { q: '¿En qué viaja Elena?', o: [{ t: 'En bus', e: '🚌' }, { t: 'En barco', e: '⛵' }, { t: 'En avión', e: '✈️' }], a: 0 },
      { q: '¿Qué hace Elena en la escuela?', o: [{ t: 'Lee un cuento', e: '📖' }, { t: 'Duerme', e: '😴' }, { t: 'Nada', e: '🏊' }], a: 0 },
      { q: '¿Qué dice la maestra?', o: [{ t: '¡Muy bien!', e: '👏' }, { t: '¡Silencio!', e: '🤫' }, { t: '¡Adiós!', e: '👋' }], a: 0 },
    ],
  },

  // ───────────── Nivel 3 ─────────────
  {
    slug: 'el-tren-de-trini', title: 'El tren de Trini', level: 3, minStage: 15,
    sentences: ['Trini tiene un tren.', 'El tren es grande y verde.', 'El tren cruza el puente.', 'Trini grita: ¡chu, chu, tren!'],
    scene: { bg: 'day', items: [{ k: 'train', x: 220, y: 170, s: 1.2 }, { k: 'girl', x: 70, y: 150, c: ['#ffbe0b'] }, { k: 'cloud', x: 300, y: 50, s: 0.8 }] },
    alt: 'Un tren verde con vagón rojo avanza por el campo; una niña lo saluda.',
    questions: [
      { q: '¿Qué tiene Trini?', o: [{ t: 'Un tren', e: '🚂' }, { t: 'Un barco', e: '⛵' }, { t: 'Una flor', e: '🌸' }], a: 0 },
      { q: '¿De qué color es el tren?', o: [{ t: 'Verde', e: '🟢' }, { t: 'Negro', e: '⚫' }, { t: 'Morado', e: '🟣' }], a: 0 },
      { q: '¿Qué cruza el tren?', o: [{ t: 'Un puente', e: '🌉' }, { t: 'Una casa', e: '🏠' }, { t: 'El mar', e: '🌊' }], a: 0 },
    ],
  },
  {
    slug: 'la-flor-blanca', title: 'La flor blanca', level: 3, minStage: 15,
    sentences: ['En el jardín crece una flor blanca.', 'Pablo la riega con agua.', 'Una mariposa la visita.', 'La flor es la más bonita del jardín.'],
    scene: { bg: 'garden', items: [{ k: 'flower', x: 200, y: 140, s: 1.4, c: ['#ffffff'] }, { k: 'kid', x: 90, y: 150, c: ['#118ab2'] }, { k: 'butterfly', x: 290, y: 70, s: 0.8 }, { k: 'bush', x: 340, y: 175 }] },
    alt: 'Una flor blanca grande en el jardín; un niño la cuida y una mariposa rosada vuela cerca.',
    questions: [
      { q: '¿De qué color es la flor?', o: [{ t: 'Blanca', e: '🤍' }, { t: 'Roja', e: '❤️' }, { t: 'Negra', e: '🖤' }], a: 0 },
      { q: '¿Con qué la riega Pablo?', o: [{ t: 'Con agua', e: '💧' }, { t: 'Con leche', e: '🥛' }, { t: 'Con jugo', e: '🧃' }], a: 0 },
      { q: '¿Quién visita la flor?', o: [{ t: 'Una mariposa', e: '🦋' }, { t: 'Un tren', e: '🚂' }, { t: 'Una vaca', e: '🐮' }], a: 0 },
    ],
  },
  {
    slug: 'el-libro-de-bruno', title: 'El libro de Bruno', level: 3, minStage: 16,
    sentences: ['Bruno abre un libro.', 'En el libro hay un dragón.', 'El dragón es amable y sonríe.', 'Bruno lee con su abuela antes de dormir.'],
    scene: { bg: 'room', items: [{ k: 'bed', x: 250, y: 170 }, { k: 'grandma', x: 90, y: 140 }, { k: 'kid', x: 250, y: 120, s: 0.8, c: ['#06d6a0'] }, { k: 'book', x: 170, y: 100, s: 0.8 }, { k: 'lamp', x: 360, y: 150, s: 0.8 }] },
    alt: 'Un niño en su cama y su abuela a su lado leen juntos un libro abierto antes de dormir.',
    questions: [
      { q: '¿Qué abre Bruno?', o: [{ t: 'Un libro', e: '📖' }, { t: 'Una caja', e: '📦' }, { t: 'La puerta', e: '🚪' }], a: 0 },
      { q: '¿Cómo es el dragón?', o: [{ t: 'Amable', e: '😊' }, { t: 'Malo', e: '😈' }, { t: 'Triste', e: '😢' }], a: 0 },
      { q: '¿Con quién lee Bruno?', o: [{ t: 'Con su abuela', e: '👵' }, { t: 'Con su perro', e: '🐶' }, { t: 'Solo', e: '🙍' }], a: 0 },
    ],
  },
  {
    slug: 'la-playa', title: 'Un día en la playa', level: 3, minStage: 16,
    sentences: ['La familia va a la playa.', 'Gabriela juega con la arena.', 'Papá nada en el mar.', 'Gabriela encuentra una concha preciosa.'],
    scene: { bg: 'sea', items: [{ k: 'girl', x: 120, y: 175, s: 0.9 }, { k: 'bucket', x: 190, y: 215, s: 0.8 }, { k: 'shell', x: 250, y: 220, s: 0.8 }, { k: 'boat', x: 320, y: 120, s: 0.7 }, { k: 'sun', x: 60, y: 50, s: 0.7 }] },
    alt: 'Una niña juega en la arena de la playa con un balde; hay una concha, un velero en el mar y un sol brillante.',
    questions: [
      { q: '¿A dónde va la familia?', o: [{ t: 'A la playa', e: '🏖️' }, { t: 'Al cine', e: '🎬' }, { t: 'A la escuela', e: '🏫' }], a: 0 },
      { q: '¿Qué hace papá?', o: [{ t: 'Nada en el mar', e: '🏊' }, { t: 'Cocina', e: '🍳' }, { t: 'Duerme', e: '😴' }], a: 0 },
      { q: '¿Qué encuentra Gabriela?', o: [{ t: 'Una concha', e: '🐚' }, { t: 'Un zapato', e: '👟' }, { t: 'Un libro', e: '📖' }], a: 0 },
    ],
  },
  {
    slug: 'el-grillo-cantor', title: 'El grillo cantor', level: 3, minStage: 17,
    sentences: ['En la noche canta un grillo.', 'El grillo toca su música: cri, cri.', 'La rana escucha y aplaude.', 'El búho dice: ¡qué bonito canta el grillo!'],
    scene: { bg: 'night', items: [{ k: 'moon', x: 330, y: 60, s: 0.8 }, { k: 'owl', x: 90, y: 140, s: 0.9 }, { k: 'frog', x: 250, y: 175, s: 0.8 }, { k: 'bush', x: 180, y: 195 }, { k: 'cricket', x: 175, y: 160, s: 0.9 }] },
    alt: 'De noche, un grillo canta sobre un arbusto; un búho y una rana verde lo escuchan bajo la luna.',
    questions: [
      { q: '¿Cuándo canta el grillo?', o: [{ t: 'En la noche', e: '🌙' }, { t: 'En la mañana', e: '🌅' }, { t: 'Nunca', e: '🚫' }], a: 0 },
      { q: '¿Quién aplaude?', o: [{ t: 'La rana', e: '🐸' }, { t: 'El tren', e: '🚂' }, { t: 'La luna', e: '🌙' }], a: 0 },
      { q: '¿Qué dice el búho?', o: [{ t: '¡Qué bonito canta!', e: '🎶' }, { t: '¡Silencio!', e: '🤫' }, { t: '¡Tengo frío!', e: '🥶' }], a: 0 },
    ],
  },
  {
    slug: 'la-cabra-y-el-trigo', title: 'La cabra Clara', level: 3, minStage: 17,
    sentences: ['Clara es una cabra blanca.', 'Clara come trigo en la granja.', 'Un día, Clara trepa una piedra grande.', 'Desde arriba, Clara mira todo el pueblo.'],
    scene: { bg: 'farm', items: [{ k: 'rock', x: 230, y: 175, s: 2 }, { k: 'goat', x: 240, y: 110, s: 0.9 }, { k: 'house', x: 70, y: 160, s: 0.6 }, { k: 'sun', x: 340, y: 50, s: 0.6 }] },
    alt: 'Una cabra blanca subida sobre una piedra grande en la granja, con una casita al fondo.',
    questions: [
      { q: '¿De qué color es Clara?', o: [{ t: 'Blanca', e: '⚪' }, { t: 'Negra', e: '⚫' }, { t: 'Azul', e: '🔵' }], a: 0 },
      { q: '¿Qué come Clara?', o: [{ t: 'Trigo', e: '🌾' }, { t: 'Helado', e: '🍦' }, { t: 'Pescado', e: '🐟' }], a: 0 },
      { q: '¿Qué trepa Clara?', o: [{ t: 'Una piedra', e: '🪨' }, { t: 'Un árbol', e: '🌳' }, { t: 'Una escalera', e: '🪜' }], a: 0 },
    ],
  },
  {
    slug: 'la-fresa-de-francisco', title: 'Las fresas de Francisco', level: 3, minStage: 18,
    sentences: ['Francisco planta fresas.', 'Las fresas crecen con sol y agua.', 'Las fresas son rojas y frescas.', 'Francisco prepara un postre para su madre.'],
    scene: { bg: 'garden', items: [{ k: 'kid', x: 110, y: 150, c: ['#ef476f'] }, { k: 'sprout', x: 200, y: 170 }, { k: 'sprout', x: 250, y: 172 }, { k: 'sprout', x: 300, y: 170 }, { k: 'sun', x: 330, y: 50, s: 0.7 }, { k: 'pot', x: 360, y: 175, s: 0.7 }] },
    alt: 'Un niño cuida plantitas que crecen en fila en el jardín, bajo el sol.',
    questions: [
      { q: '¿Qué planta Francisco?', o: [{ t: 'Fresas', e: '🍓' }, { t: 'Papas', e: '🥔' }, { t: 'Árboles', e: '🌳' }], a: 0 },
      { q: '¿Qué necesitan las fresas?', o: [{ t: 'Sol y agua', e: '☀️' }, { t: 'Juguetes', e: '🧸' }, { t: 'Zapatos', e: '👟' }], a: 0 },
      { q: '¿Para quién es el postre?', o: [{ t: 'Para su madre', e: '👩' }, { t: 'Para el perro', e: '🐶' }, { t: 'Para el tren', e: '🚂' }], a: 0 },
    ],
  },
  {
    slug: 'el-cocodrilo-dormilon', title: 'El cocodrilo Cristóbal', level: 3, minStage: 18,
    sentences: ['Cristóbal es un cocodrilo.', 'Cristóbal duerme en el río todo el día.', 'Los pájaros lo despiertan con su canto.', 'Cristóbal bosteza y les dice: ¡buenos días!'],
    scene: { bg: 'sea', items: [{ k: 'croc', x: 200, y: 170, s: 1.2 }, { k: 'bird', x: 120, y: 70, s: 0.6 }, { k: 'bird', x: 300, y: 60, s: 0.5, c: ['#ffd60a'], flip: true }, { k: 'sun', x: 350, y: 40, s: 0.5 }] },
    alt: 'Un cocodrilo verde descansa en la orilla mientras dos pájaros de colores vuelan sobre él.',
    questions: [
      { q: '¿Qué animal es Cristóbal?', o: [{ t: 'Un cocodrilo', e: '🐊' }, { t: 'Un gato', e: '🐱' }, { t: 'Un pato', e: '🦆' }], a: 0 },
      { q: '¿Quién lo despierta?', o: [{ t: 'Los pájaros', e: '🐦' }, { t: 'Un tren', e: '🚂' }, { t: 'La lluvia', e: '🌧️' }], a: 0 },
      { q: '¿Qué les dice Cristóbal?', o: [{ t: '¡Buenos días!', e: '🌞' }, { t: '¡Buenas noches!', e: '🌙' }, { t: '¡Váyanse!', e: '😤' }], a: 0 },
    ],
  },
  {
    slug: 'el-gran-premio', title: 'El gran premio', level: 3, minStage: 19,
    sentences: ['Hoy hay una carrera en la escuela.', 'Priscila corre con su amigo Andrés.', 'Andrés se cae y Priscila lo ayuda.', 'La maestra les da un premio a los dos.'],
    scene: { bg: 'school', items: [{ k: 'girl', x: 140, y: 150, c: ['#9b5de5'] }, { k: 'kid', x: 240, y: 150, c: ['#fb5607'] }, { k: 'star', x: 190, y: 60, s: 1.4 }, { k: 'school', x: 350, y: 140, s: 0.6 }] },
    alt: 'Dos niños juntos y felices en la escuela, con una gran estrella dorada sobre ellos.',
    questions: [
      { q: '¿Qué hay en la escuela?', o: [{ t: 'Una carrera', e: '🏃' }, { t: 'Una fiesta de agua', e: '💦' }, { t: 'Un cine', e: '🎬' }], a: 0 },
      { q: '¿Qué hace Priscila cuando Andrés se cae?', o: [{ t: 'Lo ayuda', e: '🤝' }, { t: 'Se ríe', e: '😂' }, { t: 'Se va', e: '🏃' }], a: 0 },
      { q: '¿Quién gana el premio?', o: [{ t: 'Los dos', e: '🏅' }, { t: 'Nadie', e: '🙅' }, { t: 'La maestra', e: '👩‍🏫' }], a: 0 },
    ],
  },
  {
    slug: 'el-viaje-del-bus', title: 'El viaje del bus', level: 3, minStage: 19,
    sentences: ['El bus amarillo sale temprano.', 'Recoge a Brenda, a Tomás y a Gloria.', 'Pasa por el pueblo y por el puente.', 'Llega a la escuela y todos gritan: ¡llegamos!'],
    scene: { bg: 'school', items: [{ k: 'bus', x: 160, y: 185, s: 1.2 }, { k: 'school', x: 320, y: 140, s: 0.8 }, { k: 'tree', x: 40, y: 140, s: 0.8 }, { k: 'sun', x: 60, y: 40, s: 0.5 }] },
    alt: 'El bus escolar amarillo llega por la calle a la escuela, con árboles y sol.',
    questions: [
      { q: '¿De qué color es el bus?', o: [{ t: 'Amarillo', e: '🟡' }, { t: 'Rojo', e: '🔴' }, { t: 'Verde', e: '🟢' }], a: 0 },
      { q: '¿Por dónde pasa el bus?', o: [{ t: 'Por el puente', e: '🌉' }, { t: 'Por el mar', e: '🌊' }, { t: 'Por la luna', e: '🌙' }], a: 0 },
      { q: '¿Qué gritan todos al llegar?', o: [{ t: '¡Llegamos!', e: '🎉' }, { t: '¡Ayuda!', e: '🆘' }, { t: '¡Adiós!', e: '👋' }], a: 0 },
    ],
  },
];

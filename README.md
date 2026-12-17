# 🚌 Bus Lector

Aplicación web para aprender a leer sílaba por sílaba, pensada para primer grado
en Costa Rica y diseñada primero para **tablets y teléfonos**. Un bus recorre una
pista de escuelas: sílabas directas → inversas → «¿se o es?» → sílabas cerradas →
trabadas, con repasos en cada fase y 30 cuentos originales con preguntas de
comprensión.

**Stack:** Node.js 20+ (Express) · PostgreSQL · HTML/CSS/JS sin framework ·
voz con la API de Gemini (TTS) cacheada en la base de datos.

---

## Qué incluye

| Parte | Detalle |
|---|---|
| Ruta pedagógica | 3 fases y 19 escuelas (`src/content/stages.js`). Cada escuela tiene fichas, palabras y el juego «Escucha y toca». |
| Regla de avance | Una escuela se termina cuando **cada ficha tiene 3 aciertos** (estrellas) **y** hubo una ronda con **80 % o más**. Se puede repasar cualquier escuela abierta sin límite. |
| Discriminación | Escuela «SE o ES» con pares que se confunden (se/es, sa/as, la/al, ma/am, no/on, ni/in, sol/los): el juego solo ofrece la pareja. |
| Repaso | Elige primero las fichas con menos aciertos y las que hace más tiempo no se ven. |
| Sílabas coloreadas | `public/shared/syllables.js` silabea cualquier texto en español (diptongos, hiatos, *ch/ll/rr/qu/gu*, grupos *pl/br/tr…*). Las sílabas alternan azul/rojo; las que **terminan en consonante** (*man*-za-na) van en verde con la consonante final en una cajita punteada. |
| Voz | Tocar una sílaba la pronuncia. Audio de Gemini guardado en PostgreSQL, precargado y decodificado en el navegador para que suene al instante. Si tarda más de 0,9 s o falla, habla la voz del navegador. |
| 30 cuentos | `src/content/stories.js`: 3 niveles, ilustración SVG original con texto alternativo y 3 preguntas cada uno. Se abren según el avance (el adulto puede abrirlos todos con el PIN). |
| Perfil | Avatar (12 animales), nombre, edad y pared de medallas. |
| Padres | Registro con correo, contraseña y **PIN de 4 números**. Cada padre ve solo sus perfiles. El PIN se pide para salir del modo niño, abrir todos los cuentos, reiniciar o borrar. Reporte de avance y sílabas que más cuestan. |

## Estructura

```
src/
  server.js            Express, seguridad, arranque (migra + carga contenido)
  content/             fases, escuelas, medallas y los 30 cuentos
  lib/                 db, auth, progreso/medallas, TTS Gemini, catálogo de audio
  routes/              /api/auth, /api/children, /api/audio
public/
  index.html, css/, js/  aplicación (SPA con rutas #/...)
  shared/              silabeo e ilustraciones SVG (los usa también el servidor)
migrations/            esquema SQL
scripts/               migrate, seed, pregen-audio
test/                  pruebas (silabeo y contenido)
render.yaml            Blueprint de Render (web + PostgreSQL)
```

## Correr en tu computadora

Necesitas Node 20+ y PostgreSQL.

```bash
npm install
cp .env.example .env          # edita DATABASE_URL (y GEMINI_API_KEY si la tienes)
createdb buslector            # o crea la base como prefieras
npm run setup                 # crea tablas y carga escuelas + 30 cuentos
npm run dev                   # http://localhost:3000
npm test
```

Al arrancar, el servidor también migra y carga el contenido (es seguro repetirlo).

### Voz de Gemini

1. Crea una clave en <https://aistudio.google.com/apikey> y ponla en `GEMINI_API_KEY`.
2. Genera todos los audios una vez (≈1 100: sílabas, palabras, oraciones y preguntas):
   ```bash
   npm run audio:list      # cuántos faltan
   npm run audio:pregen    # genera lo que falta (reintenta si hay límite de uso)
   ```
3. Si cambias de voz (`GEMINI_TTS_VOICE`), ejecuta `npm run audio:pregen -- --force`.

Gemini no tiene una voz de niño como tal: se usa la voz **Leda** (juvenil) con
la instrucción de hablar como un niño alegre, claro y despacio. Puedes probar
`Zephyr` o `Autonoe`. Sin clave, la app funciona con la voz del navegador.
Solo se genera audio para textos del contenido (lista blanca), así nadie puede
gastar tu cuota con textos arbitrarios.

## Despliegue en Render

El archivo `render.yaml` crea un **servicio web** y una **base PostgreSQL** y los conecta.

1. Sube este proyecto a un repositorio de GitHub.
2. En Render: **New → Blueprint** → elige el repositorio.
3. Render te pedirá `GEMINI_API_KEY` (la pegas tú; no se guarda en GitHub).
4. Al terminar, abre la URL `https://bus-lector-xxxx.onrender.com` y crea tu cuenta.

Con `AUDIO_PREGEN_ON_START=true` el servidor genera los audios que falten en
segundo plano. También puedes correrlo desde **Shell** del servicio: `npm run audio:pregen`.

**Planes:** `render.yaml` usa `free` para probar. Ojo: el servicio gratuito se
duerme tras 15 min sin visitas (tarda ~1 min en despertar) y **la base gratuita
caduca a los 30 días**. Para uso real cambia `plan: starter` en el servicio y un
plan de pago en la base.

### Lo que requiere tu intervención

- Crear el repositorio en GitHub (o autorizar que se suba).
- Conectar GitHub con Render y aprobar el Blueprint.
- Pegar tu `GEMINI_API_KEY` en Render (y elegir planes si no quieres los gratuitos).

## Seguridad

Contraseñas y PIN con bcrypt · sesión en cookie `httpOnly` + `SameSite=Lax` +
`Secure` en producción · token de sesión guardado solo como hash · cabecera
anti-CSRF en peticiones que cambian datos · límites de intentos en login y PIN ·
consultas parametrizadas · cada consulta de perfil verifica que pertenece al
padre de la sesión · CSP con Helmet · las respuestas correctas de los cuentos
se califican en el servidor.

## Agregar o cambiar contenido

- Escuelas: edita `src/content/stages.js`.
- Cuentos: edita `src/content/stories.js` (las figuras disponibles están en `public/shared/art.js`).
- Luego `npm run seed` (o reinicia el servidor) y `npm run audio:pregen`.

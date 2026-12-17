-- Bus Lector · esquema inicial

-- ───────── Cuentas de padres ─────────
CREATE TABLE parents (
  id            BIGSERIAL PRIMARY KEY,
  email         TEXT NOT NULL,
  name          TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  pin_hash      TEXT NOT NULL,            -- PIN parental de 4 dígitos (bcrypt)
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX parents_email_uq ON parents (lower(email));

CREATE TABLE sessions (
  token_hash  TEXT PRIMARY KEY,            -- sha256 del token de la cookie
  parent_id   BIGINT NOT NULL REFERENCES parents(id) ON DELETE CASCADE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at  TIMESTAMPTZ NOT NULL
);
CREATE INDEX sessions_parent_idx ON sessions(parent_id);
CREATE INDEX sessions_expires_idx ON sessions(expires_at);

-- ───────── Niños ─────────
CREATE TABLE children (
  id                 BIGSERIAL PRIMARY KEY,
  parent_id          BIGINT NOT NULL REFERENCES parents(id) ON DELETE CASCADE,
  name               TEXT NOT NULL,
  age                SMALLINT CHECK (age BETWEEN 3 AND 12),
  avatar             TEXT NOT NULL DEFAULT 'cat',
  unlock_all_stories BOOLEAN NOT NULL DEFAULT false,
  created_at         TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX children_parent_idx ON children(parent_id);

-- ───────── Contenido (lo llena el seed) ─────────
CREATE TABLE phases (
  id       SERIAL PRIMARY KEY,
  slug     TEXT NOT NULL UNIQUE,
  title    TEXT NOT NULL,
  subtitle TEXT NOT NULL DEFAULT '',
  color    TEXT NOT NULL DEFAULT '#ff8a3d',
  sort     INT NOT NULL
);

CREATE TABLE stages (                      -- "escuelas" de la pista
  id        SERIAL PRIMARY KEY,
  phase_id  INT NOT NULL REFERENCES phases(id) ON DELETE CASCADE,
  slug      TEXT NOT NULL UNIQUE,
  title     TEXT NOT NULL,
  kind      TEXT NOT NULL CHECK (kind IN ('directas','inversas','discriminacion','mixtas','trabadas','repaso')),
  sort      INT NOT NULL UNIQUE,
  syllables TEXT[] NOT NULL,
  words     TEXT[] NOT NULL DEFAULT '{}',
  pairs     JSONB NOT NULL DEFAULT '[]',   -- pares que se confunden: [["se","es"],...]
  mastery   SMALLINT NOT NULL DEFAULT 3    -- aciertos necesarios por ficha
);

CREATE TABLE stories (
  id          SERIAL PRIMARY KEY,
  slug        TEXT NOT NULL UNIQUE,
  title       TEXT NOT NULL,
  level       SMALLINT NOT NULL,
  min_stage   INT NOT NULL DEFAULT 1,      -- orden de escuela que abre el cuento
  sort        INT NOT NULL,
  sentences   JSONB NOT NULL,              -- ["Mi mamá me ama.", ...]
  scene       JSONB NOT NULL,              -- definición de la ilustración SVG
  alt         TEXT NOT NULL
);

CREATE TABLE story_questions (
  id            SERIAL PRIMARY KEY,
  story_id      INT NOT NULL REFERENCES stories(id) ON DELETE CASCADE,
  sort          SMALLINT NOT NULL,
  prompt        TEXT NOT NULL,
  options       JSONB NOT NULL,            -- [{"t":"Mi mamá","e":"👩"},...]
  correct_index SMALLINT NOT NULL,
  UNIQUE (story_id, sort)
);

-- ───────── Progreso ─────────
CREATE TABLE child_stages (
  child_id     BIGINT NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  stage_id     INT NOT NULL REFERENCES stages(id) ON DELETE CASCADE,
  best_score   SMALLINT NOT NULL DEFAULT 0,  -- % de la mejor ronda
  rounds       INT NOT NULL DEFAULT 0,
  completed_at TIMESTAMPTZ,
  PRIMARY KEY (child_id, stage_id)
);

CREATE TABLE card_progress (               -- repaso de fichas (sílabas)
  child_id   BIGINT NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  syllable   TEXT NOT NULL,
  correct    INT NOT NULL DEFAULT 0,
  attempts   INT NOT NULL DEFAULT 0,
  listens    INT NOT NULL DEFAULT 0,
  last_seen  TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (child_id, syllable)
);

CREATE TABLE practice_sessions (
  id         BIGSERIAL PRIMARY KEY,
  child_id   BIGINT NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  stage_id   INT REFERENCES stages(id) ON DELETE SET NULL,
  kind       TEXT NOT NULL,                -- juego | repaso | discriminacion
  correct    INT NOT NULL DEFAULT 0,
  total      INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX practice_child_idx ON practice_sessions(child_id, created_at DESC);

CREATE TABLE story_progress (
  child_id     BIGINT NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  story_id     INT NOT NULL REFERENCES stories(id) ON DELETE CASCADE,
  times_read   INT NOT NULL DEFAULT 0,
  best_score   SMALLINT NOT NULL DEFAULT 0, -- aciertos en preguntas (0..3)
  completed_at TIMESTAMPTZ,
  PRIMARY KEY (child_id, story_id)
);

CREATE TABLE story_answers (
  id           BIGSERIAL PRIMARY KEY,
  child_id     BIGINT NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  question_id  INT NOT NULL REFERENCES story_questions(id) ON DELETE CASCADE,
  chosen_index SMALLINT NOT NULL,
  is_correct   BOOLEAN NOT NULL,
  answered_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX story_answers_child_idx ON story_answers(child_id);

CREATE TABLE medals (
  child_id  BIGINT NOT NULL REFERENCES children(id) ON DELETE CASCADE,
  code      TEXT NOT NULL,
  earned_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (child_id, code)
);

-- ───────── Caché de audio (voz Gemini) ─────────
CREATE TABLE audio_cache (
  key        TEXT PRIMARY KEY,               -- voz|texto normalizado
  text       TEXT NOT NULL,
  kind       TEXT NOT NULL,                  -- syl | word | sentence | prompt
  mime       TEXT NOT NULL DEFAULT 'audio/wav',
  data       BYTEA NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

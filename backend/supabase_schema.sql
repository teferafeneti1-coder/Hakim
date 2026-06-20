-- ═══════════════════════════════════════════════════
-- HAKIM BET AI — Supabase PostgreSQL Schema
-- Run this in Supabase → SQL Editor → New Query
-- ═══════════════════════════════════════════════════

-- ── 1. USERS ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  email         TEXT NOT NULL UNIQUE,
  password      TEXT NOT NULL,
  phone         TEXT,
  role          TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user','admin','midwife')),
  skin_type     TEXT CHECK (skin_type IN ('oily','dry','combination','normal','sensitive')),
  is_pregnant   BOOLEAN DEFAULT FALSE,
  location_lat  NUMERIC,
  location_lng  NUMERIC,
  region        TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW(),
  updated_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ── 2. PREGNANCIES ───────────────────────────────────
CREATE TABLE IF NOT EXISTS pregnancies (
  id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id               UUID REFERENCES users(id) ON DELETE CASCADE,
  last_menstrual_period DATE,
  due_date              DATE,
  tracking_type         TEXT DEFAULT 'pregnancy',
  is_active             BOOLEAN DEFAULT TRUE,
  notes                 TEXT,
  created_at            TIMESTAMPTZ DEFAULT NOW()
);

-- ── 3. PREGNANCY CHECKUPS ────────────────────────────
CREATE TABLE IF NOT EXISTS pregnancy_checkups (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  pregnancy_id  UUID REFERENCES pregnancies(id) ON DELETE CASCADE,
  date          DATE,
  type          TEXT,
  provider      TEXT,
  notes         TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ── 4. CYCLES ────────────────────────────────────────
CREATE TABLE IF NOT EXISTS cycles (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID REFERENCES users(id) ON DELETE CASCADE,
  start_date    DATE NOT NULL,
  cycle_length  INTEGER DEFAULT 28,
  period_duration INTEGER DEFAULT 5,
  notes         TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ── 5. CYCLE SYMPTOM LOGS ────────────────────────────
CREATE TABLE IF NOT EXISTS cycle_logs (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  cycle_id      UUID REFERENCES cycles(id) ON DELETE CASCADE,
  log_date      DATE NOT NULL,
  flow          TEXT CHECK (flow IN ('none','light','medium','heavy')),
  symptoms      TEXT[],
  mood          TEXT,
  notes         TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ── 6. EMERGENCY REQUESTS ────────────────────────────
CREATE TABLE IF NOT EXISTS emergency_requests (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID REFERENCES users(id) ON DELETE SET NULL,
  type          TEXT DEFAULT 'pregnancy',
  status        TEXT DEFAULT 'pending' CHECK (status IN ('pending','dispatched','resolved','cancelled')),
  lat           NUMERIC,
  lng           NUMERIC,
  address       TEXT,
  description   TEXT,
  is_premium    BOOLEAN DEFAULT FALSE,
  resolved_at   TIMESTAMPTZ,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ── 7. EMERGENCY CONTACTS ────────────────────────────
CREATE TABLE IF NOT EXISTS emergency_contacts (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID REFERENCES users(id) ON DELETE CASCADE,
  name          TEXT NOT NULL,
  phone         TEXT NOT NULL,
  relation      TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ── 8. SPA BOOKINGS ──────────────────────────────────
CREATE TABLE IF NOT EXISTS spa_bookings (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID REFERENCES users(id) ON DELETE SET NULL,
  package_id    TEXT NOT NULL,
  package_name  TEXT,
  checkin_date  DATE NOT NULL,
  checkin_time  TEXT DEFAULT '10:00',
  status        TEXT DEFAULT 'confirmed' CHECK (status IN ('confirmed','cancelled','completed')),
  notes         TEXT,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ── 9. AI CHAT HISTORY ───────────────────────────────
CREATE TABLE IF NOT EXISTS ai_chats (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id       UUID REFERENCES users(id) ON DELETE CASCADE,
  module        TEXT NOT NULL,
  role          TEXT NOT NULL CHECK (role IN ('user','ai')),
  message       TEXT NOT NULL,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

-- ── Auto-update updated_at on users ──────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ── Indexes for performance ───────────────────────────
CREATE INDEX IF NOT EXISTS idx_users_email          ON users(email);
CREATE INDEX IF NOT EXISTS idx_pregnancies_user     ON pregnancies(user_id);
CREATE INDEX IF NOT EXISTS idx_cycles_user          ON cycles(user_id);
CREATE INDEX IF NOT EXISTS idx_emergency_user       ON emergency_requests(user_id);
CREATE INDEX IF NOT EXISTS idx_spa_user             ON spa_bookings(user_id);
CREATE INDEX IF NOT EXISTS idx_ai_chats_user        ON ai_chats(user_id);

-- ═══════════════════════════════════════════════════
-- DONE — 9 tables created
-- ═══════════════════════════════════════════════════

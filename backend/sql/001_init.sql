CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS membership_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name VARCHAR(120) NOT NULL,
  age SMALLINT NOT NULL CHECK (age BETWEEN 45 AND 120),
  residence VARCHAR(160) NOT NULL,
  phone VARCHAR(32) NOT NULL,
  bank_name VARCHAR(120) NOT NULL,
  nationality VARCHAR(80) NOT NULL,
  notes VARCHAR(500) NOT NULL DEFAULT '',
  consent BOOLEAN NOT NULL CHECK (consent = TRUE),
  status VARCHAR(20) NOT NULL DEFAULT 'NEW' CHECK (status IN ('NEW', 'CONTACTED', 'ACCEPTED', 'CLOSED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_membership_requests_created_at
  ON membership_requests (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_membership_requests_status_created_at
  ON membership_requests (status, created_at DESC);

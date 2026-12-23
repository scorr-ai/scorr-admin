-- Login activity & Support requests tables
-- Run this in Supabase SQL Editor

-- ── login_events ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.login_events (
  id         uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id    uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  email      text NOT NULL,
  provider   text NOT NULL DEFAULT 'email',
  created_at timestamptz DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS login_events_created_at_idx
  ON public.login_events (created_at DESC);

ALTER TABLE public.login_events ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can insert own login events"
  ON public.login_events FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can read own login events"
  ON public.login_events FOR SELECT
  USING (auth.uid() = user_id);

-- ── support_requests ─────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.support_requests (
  id          uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id     uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  email       text NOT NULL,
  subject     text NOT NULL,
  message     text NOT NULL,
  status      text NOT NULL DEFAULT 'open'
              CHECK (status IN ('open', 'in_progress', 'resolved')),
  admin_notes text,
  created_at  timestamptz DEFAULT now() NOT NULL,
  updated_at  timestamptz DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS support_requests_status_created_idx
  ON public.support_requests (status, created_at DESC);

ALTER TABLE public.support_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit support requests"
  ON public.support_requests FOR INSERT
  WITH CHECK (user_id IS NULL OR auth.uid() = user_id);

CREATE POLICY "Users can read own support requests"
  ON public.support_requests FOR SELECT
  USING (auth.uid() = user_id);

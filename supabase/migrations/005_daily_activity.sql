-- Minimal daily activity tracking for streaks and daily missions
-- Run this in Supabase SQL Editor

CREATE TABLE IF NOT EXISTS public.daily_activity (
  id                 uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id            uuid REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  activity_date      date NOT NULL DEFAULT current_date,
  missions_completed int NOT NULL DEFAULT 0,
  xp_earned          int NOT NULL DEFAULT 0,
  updated_at         timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, activity_date)
);

CREATE INDEX IF NOT EXISTS daily_activity_user_date_idx
  ON public.daily_activity (user_id, activity_date DESC);

ALTER TABLE public.daily_activity ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own daily activity"
  ON public.daily_activity FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own daily activity"
  ON public.daily_activity FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own daily activity"
  ON public.daily_activity FOR UPDATE
  USING (auth.uid() = user_id);

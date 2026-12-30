-- Add pre-written hint ladder and student-friendly mistake diagnosis to problems
-- Run this in Supabase SQL Editor

ALTER TABLE public.problems
  ADD COLUMN IF NOT EXISTS hints jsonb NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS mistake_type text;

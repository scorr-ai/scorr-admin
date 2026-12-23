# Scorr Admin & Content

Central repository for Scorr curriculum content, Supabase migrations, and the internal Admin Dashboard.

## Structure
- `supabase/migrations/` — Ordered SQL migrations (`001_bootstrap.sql` → `004_login_and_support.sql`)
- `content/<track>/<subject>/<unit>/<lesson>/` — Structured curriculum (`lesson.md`, `problems.json`, `past-exams.json`, `flashcards.json`)
- `scripts/sync-content.mjs` — Idempotent sync script (`npm run sync`)
- `src/` — Next.js Admin Dashboard (Login Activity, Support Requests, Content Browser)

## Local Setup
1. Copy `.env.local.example` to `.env.local` and fill in `SUPABASE_SERVICE_ROLE_KEY` and `ADMIN_EMAILS`.
2. Run `npm install && npm run dev` (runs on `http://localhost:3001`).

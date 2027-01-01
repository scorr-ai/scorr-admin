# Unit & Subject Creation Rules (`scorr-admin` + `scorr-web`)

Follow these rules whenever creating a **new AP Subject** or a **new Unit / Lesson** so it seeds cleanly into Supabase, obeys RLS/column security, and works end-to-end in `scorr-web`'s simulation-first, Learn & Try flow.

---

## 1. Directory & File Structure (`scorr-admin/content/`)

```
content/<track>/<subject-slug>/
├── subject.json
└── unit-<NN>-<unit-slug>/
    ├── unit.json
    └── <NN>-<lesson-slug>/
        ├── lesson.json
        ├── lesson.md        # Full Deep Dive article (source of truth — sync overwrites DB concept_note)
        ├── problems.json    # Quick checks + Unit Test + Cram pool
        └── past-exams.json  # Boss FRQ + Unit Test FRQ + Cram FRQ
```

- Zero-pad numbers (`unit-03-work-energy`, `01-work`, `02-kinetic-energy`, ...).
- Keep `subject.json` (`total_units`, future `ap_exam_date`) and `unit.json` (`total_lessons`) accurate before syncing.

---

## 2. Adding a New Subject & Launch Gate

1. **Launch Gate (`≥1 lesson = live`)**:
   - In `scorr-web`, any `subjects` row with ≥1 unit and ≥1 lesson immediately becomes **live** on `/dashboard` and `/subjects/[subjectSlug]` — enabling Predicted AP Score, Today's Mission, Unit Test, and Cram.
   - **Never insert a `subjects` row** until the first unit meets the minimum content pools (§8) and passes Flow QA (§9).
2. **Silent Fallback for New Subjects**:
   - A new subject will **silently receive NO Learn & Try bites, NO checkpoint questions, NO CED standards line, and NO simulations** until explicit `subjectSlug` branches are added in `scorr-web`.
   - Prefix all new IDs with the subject slug (e.g. `chem-3a-num`, `cp-chem-3a-trap`, `chem-enthalpy-diagram`) so keys never collide across subjects.
3. **Database & Exam Date**:
   - Set `subjects.ap_exam_date` (`YYYY-MM-DD`) in `subject.json` and add the confirmed date to `scorr-web/src/lib/config/exam.ts` (`FALLBACK_EXAM_DATES`). Never guess dates.

---

## 3. `unit.json` & `lesson.json` Schemas

**`unit.json`**:
```json
{
  "order_num": 3,
  "title": "Unit 3: Work, Energy & Power",
  "description": "One-sentence student-friendly summary of the unit.",
  "total_lessons": 5
}
```

**`lesson.json`** (all fields **explicit** — `sync-content.mjs` rejects missing `estimated_minutes` or `xp_reward`):
```json
{
  "order_num": 1,
  "title": "Work & Kinetic Energy",
  "ap_topic": "3.1",
  "sim_type": null,
  "estimated_minutes": 7,
  "xp_reward": 25
}
```

- **AP Topic Codes**: Prefer College Board CED numbering (e.g. `3.1`–`3.4`). If DB rows use lettered codes (`3.A`–`3.D`), register bidirectional aliases in `scorr-web/src/lib/lesson/learn-and-try.ts` (`TOPIC_ALIASES`, scoped by `subjectSlug`).
- **Session Length**: `scorr-web`'s mission UI is built around a **~7-minute** active session; full detailed notes live in **Go deeper** (`lesson.md`).

---

## 4. `problems.json` Rules (Quick Checks, Unit Test & Cram)

- **Minimum 5–10 original MCQs per lesson** (and **≥15 MCQs across the unit** so Unit Test **Test-out (`≥80%`)** is enabled).
- **Originality**: Do not copy Khan Academy, College Board, or third-party wording, numbers, or examples.
- Every item **must** explicitly include:
  - `question` (clear, unambiguous, units and `g = 10 m/s²` or `9.8 m/s²` stated when needed)
  - `options` (exactly **4** distinct choices)
  - `correct_index` (`0`–`3`) — **server-only**
  - `explanation` (step-by-step why the answer is right — **server-only**)
  - `difficulty` (`1 | 2 | 3`)
  - `concept` (short tag)
  - `hints`: 2-step pre-written hint ladder `["Nudge...", "Setup..."]` — **server-only** (served on demand via `/api/check-answer`)
  - `mistake_type`: student-friendly diagnosis — **server-only**

---

## 5. `past-exams.json` Rules (Boss FRQ & Unit Test FRQ)

- **Minimum 1–2 FRQs per lesson** (`difficulty`: `"easy" | "medium" | "hard"`).
- **Provenance rule** (`exam_type` is **required** — `sync-content.mjs` never defaults it):
  - For original Scorr-written FRQs, set `"exam_type": "Scorr Practice FRQ"` and `"question_ref": "Practice FRQ 1, Part (a)-(b)"` (never label original FRQs as official College Board exams or `"Official Scoring Rubric"`).
- Every item includes `year`, `exam_type`, `question_ref`, `points`, `difficulty`, `question_text`, `diagram_url` (`null` if none), and `rubric` (`[{ "criterion": "...", "points": <number> }]` summing to `points` — **server-only**).

---

## 6. Interactive Flow Wiring in `scorr-web`

For every new lesson/unit:
1. **SVG Diagrams** (`lesson-diagrams.tsx`): Add original SVG diagrams and register subject-prefixed `DiagramKey`s.
2. **Learn & Try Bites** (`learn-and-try.ts` + server-only `numeric-checks.ts`): Add `AP_STANDARDS_BY_TOPIC[topic]` (scoped by `subjectSlug`), 2 `LearnTryBite` entries (diagram + ≤120-word summary + step-by-step `workedExample` + numeric `tryIt`), and server-only `NUMERIC_ANSWER_KEYS` (subject-prefixed IDs).
3. **Simulation & Scenarios** (`simulation-tab.tsx` + `scenarios.ts`): Implement interactive sim emitting `onSimStateChange`, register `SimScenario[]` (targets must NOT be pre-hit on mount), or set `sim_type: null` for honest "Simulation coming soon" fallback.
4. **Confidence Checkpoint** (`checkpoint-prompts.ts` + server-only `checkpoint-keys.ts`): Add 2–3 mixed questions (`numeric`, `trap`, `graph`) per topic so the checkpoint is never empty.
5. **Deep Dive** (`lesson.md`): Follow [CONCEPT_NOTE_FORMAT.md](./CONCEPT_NOTE_FORMAT.md). Note that `lesson.md` is the source of truth — `sync-content.mjs` overwrites DB `concept_note` edits.

---

## 7. SQL Migrations & Security Rules (`scorr-admin/supabase/`)

- **Single SQL home**: All migrations live in `scorr-admin/supabase/migrations/` (`012_...`, etc.) alongside `scorr-admin/supabase/verify_security.sql`. Keep each unit's schema/content seed in one consolidated, idempotent migration file with a verification `SELECT` count query at the bottom.
- **String & dollar-quoting**:
  - Use `DO $do$` … `END $do$;` for procedural blocks (never `DO $$`).
  - **Never use `$md$` (or nested dollar-quotes)** for `concept_note` Markdown — LaTeX tokens like `$m$`, `$v$`, or `$$` inside Markdown trip Supabase's SQL Editor parser (`unterminated dollar-quoted string`). Always use **standard single-quoted SQL strings (`'...'`)** with apostrophes escaped as `''`.
- **Column & RLS security**:
  - Revoke table-level `SELECT` from `PUBLIC, anon, authenticated` on `problems` and `past_exam_questions`, and grant `SELECT` only on safe columns to `authenticated` (`correct_index`, `explanation`, `hints`, `mistake_type`, and `rubric` stay server-only).
  - Revoke `EXECUTE` on `scorr_*` RPCs from `PUBLIC, anon, authenticated`.
  - Never run `sync-content.mjs --force` on any database with student data (forbidden by script guard).

---

## 8. Validation Gate (Before Sync / Seed)

Run and verify before syncing or committing any new unit:
- **JSON schema**: Every `problems.json` item has `options.length === 4`, `correct_index` in `0..3`, non-empty `explanation`, `concept`, `hints` (2 items), `mistake_type`, and `difficulty` in `1..3`.
- **Rubric sum**: Every `past-exams.json` FRQ's `rubric` points sum exactly to `points`, and `exam_type` is explicitly set.
- **Uniqueness & counts**: No duplicate questions or `(year, question_ref)` pairs within a lesson; `subject.json` `total_units` matches unit folders; `unit.json` `total_lessons` matches lesson folders.
- **Human correctness & originality**: Manually verify every numeric answer key, tolerance, unit, direction, and FRQ rubric; confirm 0 copied text/numbers/diagrams from external sources.

---

## 9. Flow QA (Before Marking Unit Live)

- **Step budget**: Every lesson flow is **≤12 steps** with no empty or heading-only bites.
- **Simulation targets**: No scenario target is pre-hit on mount; **↺ Reset** restores defaults and clears target-hit state; **I don't know yet** works on Predict, Try-It, Quick Checks, and Checkpoint.
- **XP & Checkpoint honesty**: Bites-only or revealed-all completions grant `0` XP and do not mark `completed`; Checkpoint renders 2–3 mixed questions (`numeric` + `trap` + `graph`) and persists mistakes to Mistake Notebook.
- **Unit Test & Cram**: Unit has **≥15 MCQs** across lessons so Test-out (`≥80%`) is eligible; Cram day queue rotates across lessons.
- **Responsive screenshots**: Verify at desktop (`1440px`+) and mobile (`390px`) with `≥44px` tap targets and zero horizontal scroll.

---

## 10. Seed Safety & Post-Migration Verification

- **Idempotent seeds**: Always use `CREATE UNIQUE INDEX IF NOT EXISTS` before `ON CONFLICT ... DO UPDATE`, and insert missing problems with `WHERE NOT EXISTS` (never `DELETE` rows referenced by `cram_problem_uses`).
- **Verification queries**: After running any migration or seed SQL, run [verify_security.sql](../supabase/verify_security.sql) and verify:
  - `rowsecurity = true` on all `public` tables
  - Zero `PUBLIC` / `anon` / `authenticated` table-level `SELECT` on `problems` or `past_exam_questions`
  - Zero `PUBLIC` / `anon` / `authenticated` `EXECUTE` on `scorr_*` RPCs
- **Rollback note**: Keep a rollback snippet (`DELETE FROM public.lessons WHERE ...` only on unlaunched/zero-progress lessons; never drop tables or delete lessons with student `progress`).
- **Launch gate**: Only after §8, §9, and `verify_security.sql` pass should a new subject or unit be announced live.

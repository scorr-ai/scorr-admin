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
        ├── lesson.md        # Full Deep Dive article (diagrams + worked examples)
        ├── problems.json    # Quick checks + Unit Test + Cram pool
        └── past-exams.json  # Boss FRQ + Unit Test FRQ + Cram FRQ
```

- Zero-pad numbers (`unit-03-work-energy`, `01-work`, `02-kinetic-energy`, ...).
- Keep `subject.json` (`total_units`) and `unit.json` (`total_lessons`) accurate.

---

## 2. Adding a New Subject

1. **Database (`subjects` table)**:
   - Insert a row with `slug` (e.g. `ap-chemistry`), `title` (e.g. `AP Chemistry`), `description`, `ap_exam_date` (`YYYY-MM-DD`), and `total_units`.
   - `scorr-web` discovers live subjects **dynamically** on `/dashboard` and `/subjects/[subjectSlug]` — any subject with at least 1 unit + 1 lesson becomes live automatically (no hardcoded subject list needed).
2. **Exam Date Config**:
   - Set `subjects.ap_exam_date` in Supabase and optionally add the confirmed fallback in `scorr-web/src/lib/config/exam.ts` (`FALLBACK_EXAM_DATES`). Never guess dates.
3. **Subject Scoping in `scorr-web`**:
   - Topic-to-simulation (`resolveSimType`), Learn & Try (`getLearnTryBitesForLesson`), and Checkpoint (`getCheckpointQuestionsForLesson`) are scoped by `subjectSlug`. Add a dedicated subject branch when building interactive content for a new subject so physics simulations/diagrams never leak into other subjects.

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

**`lesson.json`**:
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

- **AP Topic Codes**: Prefer College Board CED numbering (e.g. `3.1`–`3.4`). If DB rows use lettered codes (`3.A`–`3.D`), register bidirectional aliases in `scorr-web/src/lib/lesson/learn-and-try.ts` (`TOPIC_ALIASES`).
- **Session Length**: `scorr-web`'s mission UI is built around a **~7-minute** active session (full detailed notes live in **Go deeper**).

---

## 4. `problems.json` Rules (Quick Checks, Unit Test & Cram)

- **Minimum 5–10 original MCQs per lesson** (balanced across `difficulty`: `1` Easy, `2` Medium, `3` Hard). Unit Tests require enough questions across the unit to enable **Test-out (`≥80%`)**.
- **Do not copy** Khan Academy, College Board, or third-party wording, numbers, or examples.
- Every item **must** include:
  - `question` (clear, unambiguous, units and `g = 10 m/s²` or `9.8 m/s²` stated when needed)
  - `options` (4 distinct choices)
  - `correct_index` (`0`–`3`) — **server-only** (never sent in initial client payloads)
  - `explanation` (concise step-by-step why the answer is right — **server-only**)
  - `difficulty` (`1 | 2 | 3`)
  - `concept` (short tag)
  - `hints`: 2-step pre-written hint ladder `["Nudge...", "Setup..."]` — **server-only** (fetched on demand via `/api/check-answer`)
  - `mistake_type`: student-friendly diagnosis saved to Mistake Notebook when wrong — **server-only**

---

## 5. `past-exams.json` Rules (Boss FRQ & Unit Test FRQ)

- **Minimum 1–2 FRQs per lesson** (`difficulty`: `"easy" | "medium" | "hard"`).
- **Provenance rule**:
  - For original Scorr-written FRQs, set `"exam_type": "Scorr Practice FRQ"` and `"question_ref": "Practice FRQ 1, Part (a)-(b)"` (never label original FRQs as official College Board AP exams or `"Official Scoring Rubric"`).
- Every item includes `year`, `exam_type`, `question_ref`, `points`, `difficulty`, `question_text`, `diagram_url` (`null` if none), and `rubric` (`[{ "criterion": "...", "points": <number> }]` summing to `points` — **server-only**).

---

## 6. Interactive Flow Wiring in `scorr-web`

For every new lesson/unit to get the full Khan-level + simulation-first experience:
1. **SVG Diagrams** (`scorr-web/src/components/lesson/lesson-diagrams.tsx`): Add original SVG diagrams for each core concept and register their `DiagramKey`.
2. **Learn & Try Bites** (`scorr-web/src/lib/lesson/learn-and-try.ts` + server-only `numeric-checks.ts`):
   - Add `AP_STANDARDS_BY_TOPIC[topic]` and 2 `LearnTryBite` entries (diagram + ≤120-word summary + step-by-step `workedExample` + numeric `tryIt` with server-only key in `NUMERIC_ANSWER_KEYS`).
3. **Simulation & Scenarios** (`simulation-tab.tsx` + `scenarios.ts`):
   - Implement interactive sim emitting `onSimStateChange` state, register `SimScenario[]` with `predictQuestion`, `instruction`, `targetDescription`, `checkSuccess` (must NOT be satisfied on mount), and `takeaway`.
   - If a simulation is not built yet, leave `sim_type: null` (renders honest "Simulation coming soon" fallback without blocking completion).
4. **Confidence Checkpoint** (`checkpoint-prompts.ts` + server-only `checkpoint-keys.ts`):
   - Add 2–3 mixed questions (`numeric`, `trap`, `graph`) per topic so the end-of-lesson checkpoint never renders empty.
5. **Deep Dive** (`lesson.md`):
   - Follow [CONCEPT_NOTE_FORMAT.md](./CONCEPT_NOTE_FORMAT.md). `DeepDiveModal` automatically renders the lesson's `LearnTryBite` diagrams + worked examples alongside `lesson.md`.

---

## 7. SQL Migrations & Security Rules (`scorr-admin/supabase/`)

- **Single SQL home**: All Supabase migrations live in `scorr-admin/supabase/migrations/` (numbered `012_...`, `013_...`, etc.) alongside `scorr-admin/supabase/verify_security.sql`.
- **Dollar-quoting**: When a `DO` block embeds Markdown containing `$$` LaTeX math, use `DO $do$` … `END $do$;` for the outer block and `$md$` … `$md$` for the Markdown string.
- **Idempotent seeding**:
  - Use `CREATE UNIQUE INDEX IF NOT EXISTS ...` before `ON CONFLICT`.
  - Never `DELETE` from `problems` when reseeding — use `INSERT ... SELECT ... WHERE NOT EXISTS (...)` so `cram_problem_uses` foreign keys stay intact.
- **Column & RLS security**:
  - Never grant `SELECT` on `problems.correct_index`, `problems.explanation`, `problems.hints`, `problems.mistake_type`, or `past_exam_questions.rubric` to `anon` or `authenticated`.
  - Re-run `verify_security.sql` after any schema migration.

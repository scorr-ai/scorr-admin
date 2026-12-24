# Unit Creation Rules (`scorr-admin/content/`)

Follow these rules whenever creating a new AP Unit (e.g., Units 3–7 of AP Physics 1 or any new subject) so it syncs cleanly to Supabase and renders richly in `scorr-web`.

---

## 1. Directory & File Structure

```
content/<track>/<subject-slug>/
├── subject.json
└── unit-<NN>-<unit-slug>/
    ├── unit.json
    └── <NN>-<lesson-slug>/
        ├── lesson.json
        ├── lesson.md
        ├── problems.json
        └── past-exams.json
```

- Zero-pad numbers (`unit-03-work-energy`, `01-work`, `02-kinetic-energy`, ...).
- Keep `subject.json` `total_units` up to date.

---

## 2. `unit.json` Schema

```json
{
  "order_num": 3,
  "title": "Unit 3: Work, Energy & Power",
  "description": "One-sentence student-friendly summary of the unit.",
  "total_lessons": 5
}
```

---

## 3. `lesson.json` Schema

```json
{
  "order_num": 1,
  "title": "Lesson Title",
  "ap_topic": "3.A",
  "sim_type": null,
  "estimated_minutes": 15,
  "xp_reward": 20
}
```

- Supported `sim_type` values in `scorr-web`:
  - Unit 1: `"numberline"`, `"velocity-graph"`, `"acceleration-graph"`, `"projectile"`
  - Unit 2: `"center-of-mass"`, `"incline-fbd"`, `"third-law-push"`, `"atwood-machine"`, `"circular-motion"`
  - Any new unit must implement interactive simulations in `scorr-web/src/components/lesson/simulation-tab.tsx`, register the `sim_type` in `scorr-admin/src/components/content/lesson-editor.tsx` (`SIM_OPTIONS`), and set `sim_type` in each `lesson.json`.

---

## 3b. Dashboard Visibility

- `scorr-web/src/app/dashboard/page.tsx` reads all units dynamically via `getCourseStructure('ap-physics-1', user.id)`, so any unit synced to Supabase appears automatically on `/dashboard` (no manual dashboard edits needed).

---

## 4. `lesson.md` Concept Note Rules

Follow [CONCEPT_NOTE_FORMAT.md](./CONCEPT_NOTE_FORMAT.md):
1. Title, AP Unit/Topic subtitle, 1–2 sentence hook, and `By the end of this lesson you will be able to:` bullets.
2. Core concept sections (`## ...`) with tables, bold key terms, and KaTeX math (`$...$` / `$$...$$`).
3. **Diagrams**: Every unit should have custom SVG diagrams in `scorr-web/src/components/lesson/lesson-diagrams.tsx` wired via `getDiagramForSection(headingText)`, with `lesson.md` headings matching those triggers.
4. `## Worked Example` (step-by-step with units & direction).
5. `## Real-World Analogy` (relatable everyday example for high school students).
6. `## AP Exam Traps` (`### Trap 1`, `### Trap 2`, `### Trap 3`).
7. `## Key Formulas` summary.
8. `## Self-Check Before Practice` (3 questions + `> **Answers:**`).

---

## 5. `problems.json` Rules (Practice Questions)

- **Minimum 10 MCQs per lesson** (balanced across `difficulty`: `1` Easy, `2` Medium, `3` Hard).
- Every item must include:
  - `question` (clear, unambiguous, with units and `g = 10 m/s²` or `9.8 m/s²` stated when needed)
  - `options` (4 distinct choices)
  - `correct_index` (`0`–`3`)
  - `explanation` (concise step-by-step why the answer is right)
  - `difficulty` (`1 | 2 | 3`)
  - `concept` (short tag for weakness tracking)

---

## 6. `past-exams.json` Rules (Past Exam FRQs)

- **Minimum 2 AP-style FRQs per lesson** (varied `difficulty`: `"easy"`, `"medium"`, `"hard"`).
- Every item must include:
  - `year`, `exam_type`, `question_ref`, `points`, `difficulty`, `question_text`, `diagram_url` (`null` if none)
  - `rubric`: array of `{ "criterion": "...", "points": <number> }` whose points sum to `points`.

---

## 7. Sync & Workflow

1. Author or generate the unit files under `content/`.
2. Run `npm run sync` (non-destructive: preserves existing UI edits to problems/FRQs).
3. Use `scorr-admin` (`/content`) for quick edits or additions.
4. Run `npm run export` anytime you want UI edits saved back into `content/` before committing to Git.

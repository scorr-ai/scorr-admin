# Concept Note Authoring Rule & Format (`lesson.md`)

Every `lesson.md` in `content/` is written for **high school AP students** — clear, conversational, visual, and exam-focused.

## Required Section Order

1. **Header & Learning Objectives**
   - `# <Lesson Title>`
   - `**AP Physics 1 — Unit <N>: <Unit Name> | College Board Topic <X.Y>**`
   - 1–2 sentence intuitive hook explaining *why* this matters.
   - `By the end of this lesson you will be able to:` (3–4 bullet points).
2. **Core Concept Sections (`## ...`)**
   - Break ideas into short, scannable chunks with bold key terms, bullet lists, and comparison tables.
   - Use KaTeX math (`$...$` inline, `$$...$$` display).
   - Use heading names that trigger visual SVG diagrams in `scorr-web/src/components/lesson/lesson-diagrams.tsx` (see list below).
3. **`## Worked Example` (1–2 step-by-step examples)**
   - State the **Problem**, **Setup / Coordinate Choice**, numbered steps, and a final bolded answer with units and direction.
4. **`## Real-World Analogy`**
   - Connect the physics to an everyday experience high schoolers recognize (skateboards, elevators, sports, cars, tug-of-war).
5. **`## AP Exam Traps`**
   - `### Trap 1: ...`, `### Trap 2: ...`, `### Trap 3: ...`
   - Highlight the exact wording or conceptual mistake that loses points on AP FRQs and how to avoid it.
6. **`## Key Formulas` (or Summary Table)**
   - Quick-reference box of the essential equations and conditions.
7. **`## Self-Check Before Practice`**
   - 3 short questions students should answer before clicking the Practice tab, followed by:
     `> **Answers:**`

## Diagram Triggers (`lesson-diagrams.tsx`)

Matching `##` or `###` headings automatically render an inline SVG diagram in `scorr-web`:

| Unit | Heading Keyword / Pattern | Diagram Rendered |
|---|---|---|
| Unit 1 | `Position (x)` | Number line with origin & +/- positions |
| Unit 1 | `Distance vs Displacement` | Curved path vs straight displacement arrow |
| Unit 1 | `Velocity` + `Graph` / `Position` + `Graph` | Position-time slope diagram |
| Unit 1 | `Speeding` + `Slowing` | Velocity & acceleration sign cases |
| Unit 1 | `Setting Up` + `Projectile` | Parabolic trajectory with $v_{0x}, v_{0y}, g$ |
| Unit 2 | `Defining a System` | System boundary (internal vs external forces) |
| Unit 2 | `Center of Mass` | Mass-weighted balance point $x_{\text{cm}}$ |
| Unit 2 | `Inclined Planes` | Ramp FBD with $F_N, mg, mg\sin\theta, mg\cos\theta$ |
| Unit 2 | `Classic AP Trap` (in Newton's 3rd Law) | Action-reaction pair vs non-pair on a book |
| Unit 2 | `Atwood Machine` | Pulley with $m_1, m_2, T, mg, a$ |
| Unit 2 | `Friction` | Static ($f_s \le \mu_s F_N$) vs Kinetic ($f_k = \mu_k F_N$) graph |
| Unit 2 | `Uniform Circular Motion` | Tangent $\vec{v}$ and inward $\vec{a}_c, \sum \vec{F}$ |

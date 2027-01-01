-- Migration 012: AP Physics 1 — Unit 3: Work, Energy, and Power (Topics 3.1–3.4)
-- Idempotent seed script: safe to run multiple times in Supabase SQL Editor.

CREATE UNIQUE INDEX IF NOT EXISTS units_subject_id_order_num_idx
  ON public.units (subject_id, order_num);

CREATE UNIQUE INDEX IF NOT EXISTS lessons_unit_id_order_num_idx
  ON public.lessons (unit_id, order_num);

DO $do$
DECLARE
  v_subject_id uuid;
  v_unit_id uuid;
  v_l1 uuid;
  v_l2 uuid;
  v_l3 uuid;
  v_l4 uuid;
BEGIN
  SELECT id INTO v_subject_id
  FROM public.subjects
  WHERE slug = 'ap-physics-1'
  LIMIT 1;

  IF v_subject_id IS NULL THEN
    RAISE EXCEPTION 'Subject ap-physics-1 not found';
  END IF;

  INSERT INTO public.units (subject_id, title, description, order_num, total_lessons)
  VALUES (
    v_subject_id,
    'Unit 3: Work, Energy, and Power',
    'Connects force and motion through kinetic energy, work, potential energy, conservation of mechanical energy, and power.',
    3,
    4
  )
  ON CONFLICT (subject_id, order_num) DO UPDATE
  SET title = EXCLUDED.title,
      description = EXCLUDED.description,
      total_lessons = GREATEST(COALESCE(public.units.total_lessons, 0), 4)
  RETURNING id INTO v_unit_id;

  UPDATE public.subjects
  SET total_units = GREATEST(COALESCE(total_units, 0), 3)
  WHERE id = v_subject_id;

  -- ── Lesson 1: Translational Kinetic Energy (3.1) ─────────────────────────────
  INSERT INTO public.lessons (unit_id, title, ap_topic, concept_note, sim_type, estimated_minutes, xp_reward, order_num)
  VALUES (
    v_unit_id,
    'Translational Kinetic Energy',
    '3.1',
    $md$# Translational Kinetic Energy
**AP Physics 1 — Unit 3: Work, Energy, and Power | College Board Topic 3.1**

Energy gives you a scalar shortcut when forces vary or paths curve. Any object with mass $m$ moving at speed $v$ carries translational kinetic energy.

By the end of this lesson you will be able to:
- Calculate translational kinetic energy using $K = \frac{1}{2} m v^2$
- Explain why kinetic energy is a non-negative scalar ($K \ge 0$) regardless of velocity direction
- Predict how changing mass or speed scales kinetic energy ($K \propto m$ and $K \propto v^2$)

---

## Translational Kinetic Energy ($K$)

$$K = \frac{1}{2} m v^2$$

- **Scalar, never negative**: Reversing velocity from $+6\ \text{m/s}$ to $-6\ \text{m/s}$ leaves $K$ unchanged.
- **Quadratic speed scaling**: Doubling speed multiplies $K$ by $2^2 = 4$.$md$,
    'kinetic-energy',
    7,
    25,
    1
  )
  ON CONFLICT (unit_id, order_num) DO UPDATE
  SET title = EXCLUDED.title, ap_topic = EXCLUDED.ap_topic, concept_note = EXCLUDED.concept_note,
      sim_type = EXCLUDED.sim_type, estimated_minutes = EXCLUDED.estimated_minutes, xp_reward = EXCLUDED.xp_reward
  RETURNING id INTO v_l1;

  -- ── Lesson 2: Work (3.2) ─────────────────────────────────────────────────────
  INSERT INTO public.lessons (unit_id, title, ap_topic, concept_note, sim_type, estimated_minutes, xp_reward, order_num)
  VALUES (
    v_unit_id,
    'Work',
    '3.2',
    $md$# Work
**AP Physics 1 — Unit 3: Work, Energy, and Power | College Board Topic 3.2**

Work is the mechanical transfer of energy to or from a system by a force acting over a displacement. Only the force component **parallel** to the displacement does work.

$$W = F d \cos\theta \qquad W_{\text{net}} = \Delta K = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2$$

- **Zero work ($\theta = 90^\circ$ or $d = 0$)**: Normal force on flat ground and centripetal force in circular motion do zero work.
- **Area under $F$–$x$ graph**: Work equals the area under the force-vs-position curve.$md$,
    'work-force-angle',
    7,
    25,
    2
  )
  ON CONFLICT (unit_id, order_num) DO UPDATE
  SET title = EXCLUDED.title, ap_topic = EXCLUDED.ap_topic, concept_note = EXCLUDED.concept_note,
      sim_type = EXCLUDED.sim_type, estimated_minutes = EXCLUDED.estimated_minutes, xp_reward = EXCLUDED.xp_reward
  RETURNING id INTO v_l2;

  -- ── Lesson 3: Potential Energy (3.3) ─────────────────────────────────────────
  INSERT INTO public.lessons (unit_id, title, ap_topic, concept_note, sim_type, estimated_minutes, xp_reward, order_num)
  VALUES (
    v_unit_id,
    'Potential Energy',
    '3.3',
    $md$# Potential Energy
**AP Physics 1 — Unit 3: Work, Energy, and Power | College Board Topic 3.3**

Potential energy is **stored energy of configuration** inside a multi-object system (block + Earth, or block + spring).

$$\Delta U_g = m g \Delta y \qquad U_s = \frac{1}{2} k x^2$$

- Only **systems** store potential energy; a single isolated object cannot have $U_g$.
- Because $x$ is squared in $U_s = \frac{1}{2}kx^2$, both compression ($x < 0$) and stretching ($x > 0$) store positive energy.$md$,
    'potential-energy',
    7,
    25,
    3
  )
  ON CONFLICT (unit_id, order_num) DO UPDATE
  SET title = EXCLUDED.title, ap_topic = EXCLUDED.ap_topic, concept_note = EXCLUDED.concept_note,
      sim_type = EXCLUDED.sim_type, estimated_minutes = EXCLUDED.estimated_minutes, xp_reward = EXCLUDED.xp_reward
  RETURNING id INTO v_l3;

  -- ── Lesson 4: Conservation of Energy & Power (3.4) ───────────────────────────
  INSERT INTO public.lessons (unit_id, title, ap_topic, concept_note, sim_type, estimated_minutes, xp_reward, order_num)
  VALUES (
    v_unit_id,
    'Conservation of Energy & Power',
    '3.4',
    $md$# Conservation of Energy & Power
**AP Physics 1 — Unit 3: Work, Energy, and Power | College Board Topic 3.4–3.5**

When no external or non-conservative work acts, mechanical energy $E = K + U$ stays constant ($mgh = \frac{1}{2}mv^2 \implies v = \sqrt{2gh}$). When friction acts, $E_i + W_f = E_f$.

$$P_{\text{avg}} = \frac{W}{\Delta t} \qquad P_{\text{inst}} = F v \cos\theta$$$md$,
    'energy-conservation',
    7,
    30,
    4
  )
  ON CONFLICT (unit_id, order_num) DO UPDATE
  SET title = EXCLUDED.title, ap_topic = EXCLUDED.ap_topic, concept_note = EXCLUDED.concept_note,
      sim_type = EXCLUDED.sim_type, estimated_minutes = EXCLUDED.estimated_minutes, xp_reward = EXCLUDED.xp_reward
  RETURNING id INTO v_l4;

  -- ── Seed 20 MCQs (5 per lesson, non-destructive WHERE NOT EXISTS) ────────────
  WITH seed_problems (lesson_id, question, options, correct_index, explanation, difficulty, concept, hints, mistake_type) AS (
    VALUES
      (v_l1, 'A 6.0 kg bowling ball rolls down a lane at 4.0 m/s. What is its translational kinetic energy?', '["12 J", "24 J", "48 J", "96 J"]'::jsonb, 2, 'K = ½mv² = 0.5 × 6.0 × 4.0² = 3.0 × 16 = 48 J.', 1, 'kinetic energy formula', '["Use K = ½mv².", "Square the speed first: 4.0² = 16, then multiply by ½(6.0) = 3.0."]'::jsonb, 'Forgot to square v or forgot the ½ factor in K = ½mv²'),
      (v_l1, 'A 2.0 kg cart moves at −5.0 m/s (west). What is its kinetic energy?', '["−25 J", "−10 J", "+10 J", "+25 J"]'::jsonb, 3, 'Kinetic energy is a scalar and depends on speed squared: K = ½(2.0)(−5.0)² = +25 J.', 1, 'kinetic energy scalar', '["Is kinetic energy a vector or a scalar?", "Squaring a negative number gives a positive result: (−5.0)² = +25."]'::jsonb, 'Assigned negative sign to kinetic energy for negative velocity'),
      (v_l1, 'Car A and Car B have the same mass, but Car B moves at 3 times Car A''s speed. How does Car B''s kinetic energy K_B compare to K_A?', '["K_B = 3 K_A", "K_B = 6 K_A", "K_B = 9 K_A", "K_B = K_A / 3"]'::jsonb, 2, 'Since K ∝ v², tripling speed multiplies kinetic energy by 3² = 9.', 2, 'kinetic energy v^2 scaling', '["Write the ratio K_B / K_A = (v_B / v_A)².", "Substitute v_B = 3 v_A and square the factor of 3."]'::jsonb, 'Linear speed scaling: thought 3× speed gives 3× kinetic energy'),
      (v_l1, 'Object X has mass m and speed 2v. Object Y has mass 4m and speed v. How do their kinetic energies compare?', '["K_X = K_Y", "K_X = 2 K_Y", "K_Y = 2 K_X", "K_Y = 4 K_X"]'::jsonb, 0, 'K_X = ½m(2v)² = 2mv². K_Y = ½(4m)v² = 2mv². Both have the exact same kinetic energy.', 2, 'mass vs speed in K', '["Compute K_X = ½m(2v)² and K_Y = ½(4m)v².", "Compare the coefficients in front of mv²."]'::jsonb, 'Forgot to square the 2 in (2v)² when comparing masses and speeds'),
      (v_l1, 'A cyclist triples her speed from 3 m/s to 9 m/s. If her braking force is constant, by what factor does her minimum stopping distance increase?', '["3×", "6×", "9×", "27×"]'::jsonb, 2, 'Stopping work Fd equals initial kinetic energy ½mv². Tripling speed increases K by 3² = 9, so stopping distance increases by 9×.', 3, 'kinetic energy and stopping distance', '["Stopping distance is proportional to initial kinetic energy when braking force is constant.", "How does K change when v increases by a factor of 3?"]'::jsonb, 'Assumed stopping distance scales linearly with speed instead of v²'),

      (v_l2, 'A worker pulls a crate 6.0 m across a floor with a 30 N rope angled at 60° above the horizontal. How much work does the rope do on the crate?', '["90 J", "156 J", "180 J", "360 J"]'::jsonb, 0, 'W = F d cos θ = 30 × 6.0 × cos 60° = 180 × 0.5 = 90 J.', 1, 'work at an angle', '["Use W = F d cos θ with θ = 60°.", "Remember cos 60° = 0.5."]'::jsonb, 'Multiplied F × d without cos θ'),
      (v_l2, 'A satellite moves in a circular orbit at constant speed around Earth. How much work does Earth''s gravitational force do on the satellite during one quarter-orbit?', '["Positive work", "Negative work", "Zero work", "Depends on the satellite''s mass"]'::jsonb, 2, 'In a circular orbit, gravity points radially inward while instantaneous displacement is tangent to the circle (θ = 90°), so W = F d cos 90° = 0 J.', 2, 'zero work perpendicular force', '["What is the angle between inward gravity and the tangent velocity/displacement?", "Evaluate cos 90° in W = F d cos θ."]'::jsonb, 'Thought any nonzero force on a moving object must do work'),
      (v_l2, 'A 4.0 kg box slides 5.0 m east across a rough floor while kinetic friction exerts a 12 N force west. What is the work done by friction?', '["+60 J", "+20 J", "−20 J", "−60 J"]'::jsonb, 3, 'Friction points opposite to displacement (θ = 180°), so W_f = (12)(5.0) cos 180° = −60 J.', 1, 'negative work by friction', '["Friction points west while displacement is east, so θ = 180°.", "cos 180° = −1."]'::jsonb, 'Dropped the negative sign for opposing force (θ = 180°)'),
      (v_l2, 'Net work of +75 J is done on a 6.0 kg cart that starts from rest. What is the cart''s final speed?', '["3.5 m/s", "5.0 m/s", "12.5 m/s", "25 m/s"]'::jsonb, 1, 'By the Work-Energy Theorem, W_net = ΔK = ½mv_f² − 0 → 75 = ½(6.0)v_f² = 3.0 v_f² → v_f² = 25 → v_f = 5.0 m/s.', 2, 'work-energy theorem', '["Set W_net = ½mv_f² − ½mv_i² with v_i = 0.", "Solve 75 = 3.0 v_f², then take the square root."]'::jsonb, 'Forgot square root when solving for speed from W_net = ΔK'),
      (v_l2, 'A force F(x) pushes a block from x = 0 to x = 4.0 m, increasing linearly from 0 N to 10 N. How much work does the force do?', '["10 J", "20 J", "40 J", "80 J"]'::jsonb, 1, 'Work is the area under the F–x graph. A triangle with base 4.0 m and height 10 N has area ½(4.0)(10) = 20 J.', 2, 'area under F-x graph', '["Work equals the area under the Force vs. Position graph.", "A linearly increasing force from 0 to 10 N forms a triangle: Area = ½ × base × height."]'::jsonb, 'Used rectangle area F_max × d instead of triangle area ½ F_max × d'),

      (v_l3, 'A 3.0 kg textbook is lifted from a desk at y = 0.8 m to a shelf at y = 2.8 m (g = 10 m/s²). What is the change in gravitational potential energy ΔU_g of the book-Earth system?', '["+24 J", "+60 J", "+84 J", "−60 J"]'::jsonb, 1, 'ΔU_g = m g Δy = 3.0 × 10 × (2.8 − 0.8) = 30 × 2.0 = +60 J.', 1, 'gravitational potential energy', '["Use ΔU_g = m g (y_f − y_i).", "Δy = 2.8 − 0.8 = 2.0 m."]'::jsonb, 'Used final height 2.8 m instead of Δy = 2.0 m'),
      (v_l3, 'An ideal spring with spring constant k = 500 N/m is compressed by 0.20 m from its relaxed length. How much elastic potential energy is stored in the spring?', '["−10 J", "10 J", "50 J", "100 J"]'::jsonb, 1, 'U_s = ½ k x² = 0.5 × 500 × (−0.20)² = 250 × 0.04 = +10 J.', 1, 'elastic potential energy', '["Use U_s = ½ k x².", "Compressing gives x = −0.20 m, and (−0.20)² = +0.04."]'::jsonb, 'Forgot to square x or made U_s negative for compression'),
      (v_l3, 'If the stretch of an ideal spring is doubled from x to 2x, by what factor does the stored elastic potential energy change?', '["2×", "4×", "8×", "16×"]'::jsonb, 1, 'Since U_s = ½kx² is proportional to x², doubling x increases U_s by 2² = 4×.', 2, 'spring energy x^2 scaling', '["Compare ½k(2x)² to ½kx².", "2² = 4."]'::jsonb, 'Assumed spring energy scales linearly with x'),
      (v_l3, 'A student defines their system as ONLY a falling ball (excluding Earth). How should the student account for Earth''s gravitational pull?', '["As gravitational potential energy U_g inside the system", "As external work done by gravity on the ball", "As elastic potential energy", "Gravity cancels out and does zero work"]'::jsonb, 1, 'Potential energy requires at least two interacting objects in the system. Without Earth in the system, gravity is an external force that does work on the ball.', 2, 'system choice and potential energy', '["Can a single-object system store gravitational potential energy?", "Forces from outside the system do external work rather than changing U."]'::jsonb, 'Included U_g in a single-object system that excluded Earth'),
      (v_l3, 'A spring stores 8.0 J when stretched by 0.10 m. How much energy does it store when stretched by 0.30 m?', '["24 J", "36 J", "72 J", "96 J"]'::jsonb, 2, 'Tripling stretch (0.10 m → 0.30 m) multiplies U_s by 3² = 9, giving 8.0 × 9 = 72 J.', 2, 'elastic energy ratio', '["The stretch tripled from 0.10 m to 0.30 m.", "Multiply 8.0 J by 3² = 9."]'::jsonb, 'Multiplied spring energy by 3 instead of 3² = 9'),

      (v_l4, 'A 2.0 kg ball is dropped from rest from a height of 5.0 m (g = 10 m/s², ignore air resistance). What is its speed just before hitting the ground?', '["5.0 m/s", "10 m/s", "20 m/s", "50 m/s"]'::jsonb, 1, 'By conservation of mechanical energy, mgh = ½mv² → v = √(2gh) = √(2 × 10 × 5.0) = √100 = 10 m/s.', 1, 'conservation of mechanical energy', '["Set initial gravitational potential energy mgh equal to final kinetic energy ½mv².", "Mass cancels: v = √(2gh)."]'::jsonb, 'Forgot square root in v = sqrt(2gh)'),
      (v_l4, 'Block A (mass m) and Block B (mass 3m) are released from rest at the top of identical frictionless curved ramps of height h. How do their speeds at the bottom compare?', '["v_B = 3 v_A", "v_B = √3 v_A", "v_A = v_B", "v_A = 3 v_B"]'::jsonb, 2, 'In mgh = ½mv², mass cancels out, giving v = √(2gh) for both blocks regardless of mass.', 2, 'mass independence in energy conservation', '["Write mgh = ½mv² for each block.", "Does mass m remain in the equation for v?"]'::jsonb, 'Thought heavier objects reach greater speed on a frictionless ramp'),
      (v_l4, 'A 4.0 kg sled starts from rest at height 5.0 m (g = 10 m/s²) and reaches the bottom with 120 J of kinetic energy. How much mechanical energy was dissipated by friction?', '["80 J", "120 J", "200 J", "320 J"]'::jsonb, 0, 'Initial mechanical energy is U_i = mgh = 4.0 × 10 × 5.0 = 200 J. Final is 120 J, so 200 − 120 = 80 J was dissipated by friction.', 2, 'energy dissipation by friction', '["Compute initial potential energy U_i = mgh.", "Subtract final kinetic energy K_f from U_i."]'::jsonb, 'Confused remaining kinetic energy with energy lost to friction'),
      (v_l4, 'A motor lifts a 50 kg crate vertically by 6.0 m at constant speed in 10 s (g = 10 m/s²). What average power does the motor deliver?', '["30 W", "300 W", "3,000 W", "30,000 W"]'::jsonb, 1, 'Work done = mgh = 50 × 10 × 6.0 = 3,000 J. Average power P = W / Δt = 3,000 / 10 = 300 W.', 1, 'average power', '["First find work W = mgh = ΔU_g.", "Divide work by time Δt = 10 s."]'::jsonb, 'Reported work (3,000 J) instead of dividing by time for power'),
      (v_l4, 'A car cruises at a constant 20 m/s on a level highway while overcoming 600 N of drag. What power must the engine deliver to the wheels?', '["30 W", "620 W", "12,000 W", "24,000 W"]'::jsonb, 2, 'At constant velocity, forward force equals drag (F = 600 N), so instantaneous power P = Fv = 600 × 20 = 12,000 W.', 2, 'instantaneous power P = Fv', '["At constant velocity, driving force equals drag force (600 N).", "Use P = F v."]'::jsonb, 'Divided F by v instead of using P = Fv')
  )
  INSERT INTO public.problems (lesson_id, question, options, correct_index, explanation, difficulty, concept, hints, mistake_type)
  SELECT s.lesson_id, s.question, s.options, s.correct_index, s.explanation, s.difficulty, s.concept, s.hints, s.mistake_type
  FROM seed_problems s
  WHERE NOT EXISTS (
    SELECT 1 FROM public.problems p WHERE p.lesson_id = s.lesson_id AND p.question = s.question
  );

  -- ── Seed 4 Scorr Practice FRQs (1 per lesson, WHERE NOT EXISTS) ─────────────
  WITH seed_frqs (lesson_id, year, exam_type, question_ref, points, difficulty, question_text, rubric) AS (
    VALUES
      (
        v_l1, 2026, 'Scorr Practice FRQ', 'Practice FRQ 1, Part (a)-(b)', 4, 'medium',
        'Two carts roll on a straight horizontal track. Cart A (mass m) moves east at speed 2v, while Cart B (mass 2m) moves west at speed v.
(a) Express the kinetic energy of Cart A and Cart B in terms of m and v, and state which cart has greater kinetic energy.
(b) Cart B reverses direction and travels east at speed v. Explain whether its kinetic energy changes.',
        '[{"criterion":"Calculates K_A = 1/2 m (2v)^2 = 2 m v^2","points":1},{"criterion":"Calculates K_B = 1/2 (2m) v^2 = m v^2 and identifies K_A > K_B","points":1},{"criterion":"States kinetic energy does NOT change when direction reverses","points":1},{"criterion":"Justifies using scalar nature of K and v^2 >= 0","points":1}]'::jsonb
      ),
      (
        v_l2, 2026, 'Scorr Practice FRQ', 'Practice FRQ 1, Part (a)-(b)', 4, 'medium',
        'A 5.0 kg block initially at rest on a horizontal floor is pulled 4.0 m east by a 25 N tension force directed at 37° above the horizontal (cos 37° = 0.80). A constant kinetic friction force of 8.0 N opposes the motion.
(a) Calculate the work done on the block by the tension force and by kinetic friction.
(b) Using the Work-Energy Theorem, calculate the final speed of the block after moving 4.0 m.',
        '[{"criterion":"Calculates W_T = 25 * 4.0 * 0.80 = +80 J","points":1},{"criterion":"Calculates W_f = -8.0 * 4.0 = -32 J","points":1},{"criterion":"Computes W_net = 80 - 32 = +48 J and sets W_net = 1/2 m v_f^2","points":1},{"criterion":"Solves for v_f = sqrt(96 / 5.0) = 4.4 m/s","points":1}]'::jsonb
      ),
      (
        v_l3, 2026, 'Scorr Practice FRQ', 'Practice FRQ 1, Part (a)-(b)', 4, 'medium',
        'A 1.5 kg block is pressed against a horizontal ideal spring (k = 600 N/m), compressing it by 0.20 m from equilibrium.
(a) Calculate the elastic potential energy stored in the block-spring system.
(b) A student claims that if the spring is instead stretched by 0.20 m, the stored potential energy would have the opposite sign. Is the student correct? Justify your answer.',
        '[{"criterion":"Applies U_s = 1/2 k x^2 with k = 600 N/m and x = 0.20 m","points":1},{"criterion":"Calculates U_s = 0.5 * 600 * 0.04 = 12 J","points":1},{"criterion":"States the student is NOT correct","points":1},{"criterion":"Justifies using x^2 >= 0 so both compression (-x) and stretch (+x) store +12 J","points":1}]'::jsonb
      ),
      (
        v_l4, 2026, 'Scorr Practice FRQ', 'Practice FRQ 1, Part (a)-(b)', 4, 'medium',
        'A 2.0 kg block is released from rest at the top of a rough ramp of vertical height h = 4.0 m (g = 10 m/s²). At the bottom of the ramp, the block''s speed is 6.0 m/s.
(a) Calculate the initial mechanical energy of the block-Earth system and the final kinetic energy at the bottom.
(b) Calculate the work done by friction on the block as it slides down the ramp.',
        '[{"criterion":"Calculates U_i = mgh = 2.0 * 10 * 4.0 = 80 J","points":1},{"criterion":"Calculates K_f = 1/2 m v^2 = 0.5 * 2.0 * 36 = 36 J","points":1},{"criterion":"Applies E_i + W_f = E_f (or W_f = K_f - U_i)","points":1},{"criterion":"Determines W_f = 36 - 80 = -44 J (with negative sign)","points":1}]'::jsonb
      )
  )
  INSERT INTO public.past_exam_questions (lesson_id, year, exam_type, question_ref, points, difficulty, question_text, rubric)
  SELECT f.lesson_id, f.year, f.exam_type, f.question_ref, f.points, f.difficulty, f.question_text, f.rubric
  FROM seed_frqs f
  WHERE NOT EXISTS (
    SELECT 1 FROM public.past_exam_questions q WHERE q.lesson_id = f.lesson_id
  );
END $do$;

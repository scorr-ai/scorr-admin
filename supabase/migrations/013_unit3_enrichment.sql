-- Migration 013: Enrich AP Physics 1 Unit 3 (3.1–3.4) to 10 MCQs + 2 FRQs per lesson + expanded Deep Dive notes
-- Non-destructive inserts only (WHERE NOT EXISTS); no new grants; column lockdown intact.

CREATE UNIQUE INDEX IF NOT EXISTS units_subject_id_order_num_idx
  ON public.units (subject_id, order_num);

CREATE UNIQUE INDEX IF NOT EXISTS lessons_unit_id_order_num_idx
  ON public.lessons (unit_id, order_num);

DO $do$
DECLARE
  v_unit_id uuid;
  v_l1 uuid;
  v_l2 uuid;
  v_l3 uuid;
  v_l4 uuid;
BEGIN
  SELECT u.id INTO v_unit_id
  FROM public.units u
  JOIN public.subjects s ON s.id = u.subject_id
  WHERE s.slug = 'ap-physics-1' AND u.order_num = 3
  LIMIT 1;

  IF v_unit_id IS NULL THEN
    RAISE EXCEPTION 'Unit 3 for ap-physics-1 not found — run 012_unit3_work_energy_power.sql first.';
  END IF;

  SELECT id INTO v_l1 FROM public.lessons WHERE unit_id = v_unit_id AND order_num = 1;
  SELECT id INTO v_l2 FROM public.lessons WHERE unit_id = v_unit_id AND order_num = 2;
  SELECT id INTO v_l3 FROM public.lessons WHERE unit_id = v_unit_id AND order_num = 3;
  SELECT id INTO v_l4 FROM public.lessons WHERE unit_id = v_unit_id AND order_num = 4;

  -- ── Update Deep Dive concept_note for 3.1–3.4 ──────────────────────────────
  UPDATE public.lessons SET concept_note = $md$# Translational Kinetic Energy
**AP Physics 1 — Unit 3: Work, Energy, and Power | College Board Topic 3.1**

When forces change direction or magnitude along a curved path, tracking acceleration with Newton's Second Law at every instant becomes messy. Energy gives us a **scalar shortcut** that compares the start and end of a trip without worrying about every detail in between. Any object with mass $m$ moving at speed $v$ carries **translational kinetic energy**—the energy of moving from one place to another.

By the end of this lesson you will be able to:
- Calculate translational kinetic energy using $K = \frac{1}{2} m v^2$
- Explain why kinetic energy is a non-negative scalar ($K \ge 0$) regardless of velocity direction
- Predict how changing mass or speed scales kinetic energy ($K \propto m$ and $K \propto v^2$)
- Compute changes in kinetic energy $\Delta K = \frac{1}{2}m(v_f^2 - v_i^2)$ without falling for the $(\Delta v)^2$ trap

---

## Translational Kinetic Energy ($K$)

$$K = \frac{1}{2} m v^2$$

- **$m$** is mass in kilograms ($\text{kg}$) and **$v$** is **speed** in meters per second ($\text{m/s}$).
- **SI Unit**: $1\ \text{Joule (J)} = 1\ \text{kg}\cdot\text{m}^2/\text{s}^2$.
- **Scalar, never negative**: Because $m > 0$ and $v^2 \ge 0$ for any real velocity (even $v = -8\ \text{m/s}$), translational kinetic energy is **always zero or positive**. Reversing direction leaves $K$ completely unchanged!
- **Linear in mass, quadratic in speed**: Doubling mass ($2m$) doubles $K$; doubling speed ($2v$) multiplies $K$ by $4$; tripling speed ($3v$) multiplies $K$ by $9$.

---

## Worked Example 1: Direction & Speed Scaling

**Problem:** A $4.0\ \text{kg}$ skateboarder glides west at $v_i = -5.0\ \text{m/s}$, then turns around and speeds up to $v_f = +10.0\ \text{m/s}$ east. Find $K_i$, $K_f$, and $\Delta K$.

**Solution:**
1. $K_i = \frac{1}{2}(4.0)(-5.0)^2 = \mathbf{50\ \text{J}}$ (positive despite negative velocity).
2. $K_f = \frac{1}{2}(4.0)(10.0)^2 = \mathbf{200\ \text{J}}$ ($2\times$ speed $\rightarrow 4\times$ kinetic energy).
3. $\Delta K = 200 - 50 = \mathbf{+150\ \text{J}}$.

---

## Worked Example 2: Comparing Two Moving Objects

**Problem:** A $1.0\ \text{kg}$ drone flies at $12\ \text{m/s}$, and a $4.0\ \text{kg}$ parcel cart rolls at $6.0\ \text{m/s}$. Compare their kinetic energies.

**Solution:**
1. $K_{\text{drone}} = \frac{1}{2}(1.0)(12)^2 = \mathbf{72\ \text{J}}$.
2. $K_{\text{cart}} = \frac{1}{2}(4.0)(6.0)^2 = \mathbf{72\ \text{J}}$ (equal!).

---

## AP Exam Traps
- **Trap 1**: Never write negative kinetic energy for negative velocity.
- **Trap 2**: Compute $\Delta K = \frac{1}{2}m(v_f^2 - v_i^2)$, never $\frac{1}{2}m(v_f - v_i)^2$.$md$ WHERE id = v_l1;

  UPDATE public.lessons SET concept_note = $md$# Work
**AP Physics 1 — Unit 3: Work, Energy, and Power | College Board Topic 3.2**

In physics, **work** is the mechanical transfer of energy into or out of a system by a force acting over a displacement. Only the force component **parallel** to the displacement does work.

$$W = F_\parallel d = F d \cos\theta \qquad W_{\text{net}} = \Delta K = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2$$

- **Positive ($0^\circ \le \theta < 90^\circ$)**: adds kinetic energy.
- **Zero ($\theta = 90^\circ$ or $d = 0$)**: normal force on flat ground and centripetal force in a circle do zero work.
- **Negative ($90^\circ < \theta \le 180^\circ$)**: friction removes kinetic energy.
- **Varying force**: work equals the **area under the $F$–$x$ graph**.

---

## Worked Example 1: Force at an Angle & Normal Force

**Problem:** A $20\ \text{N}$ rope pulls a sled $5.0\ \text{m}$ horizontally at $\theta = 60^\circ$. Find $W_{\text{rope}}$ and $W_N$.

**Solution:**
1. $W_{\text{rope}} = (20)(5.0)\cos 60^\circ = \mathbf{+50\ \text{J}}$.
2. $W_N = F_N (5.0)\cos 90^\circ = \mathbf{0\ \text{J}}$.

---

## Worked Example 2: Work-Energy Theorem & $F$–$x$ Graph

**Problem:** A $4.0\ \text{kg}$ cart starts from rest and is pushed by $F(x)$ increasing linearly from $0$ to $16\ \text{N}$ over $4.0\ \text{m}$. Find work and final speed.

**Solution:**
1. Area under $F$–$x$ triangle: $W_{\text{net}} = \frac{1}{2}(4.0)(16) = \mathbf{+32\ \text{J}}$.
2. $32 = \frac{1}{2}(4.0)v_f^2 \implies v_f = \mathbf{4.0\ \text{m/s}}$.$md$ WHERE id = v_l2;

  UPDATE public.lessons SET concept_note = $md$# Potential Energy
**AP Physics 1 — Unit 3: Work, Energy, and Power | College Board Topic 3.3**

Potential energy is **stored energy of configuration** inside a multi-object system (block + Earth, or block + spring). A single isolated object cannot store potential energy.

$$\Delta U_g = m g \Delta y = m g (y_f - y_i) \qquad U_s = \frac{1}{2} k x^2$$

- Changing where $y = 0$ is placed never changes $\Delta U_g$.
- Compression ($x < 0$) and stretch ($x > 0$) both store positive spring energy $U_s \ge 0$.

---

## Worked Example 1: System Choice & $\Delta U_g$

**Problem:** A $2.0\ \text{kg}$ backpack is lifted from $0.50\ \text{m}$ to $2.0\ \text{m}$ ($g = 10\ \text{m/s}^2$). Find $\Delta U_g$ for (a) backpack+Earth, (b) backpack-only.

**Solution:**
1. Backpack+Earth: $\Delta U_g = (2.0)(10)(1.5) = \mathbf{+30\ \text{J}}$.
2. Backpack-only: no $U_g$ in system; gravity does external work $W_g = -30\ \text{J}$.

---

## Worked Example 2: Stretching a Spring Further

**Problem:** A spring ($k = 400\ \text{N/m}$) is stretched from $x_i = 0.10\ \text{m}$ to $x_f = 0.30\ \text{m}$. Find $\Delta U_s$.

**Solution:**
1. $U_i = \frac{1}{2}(400)(0.10)^2 = 2.0\ \text{J}$, $U_f = \frac{1}{2}(400)(0.30)^2 = 18.0\ \text{J}$.
2. $\Delta U_s = 18.0 - 2.0 = \mathbf{+16.0\ \text{J}}$.$md$ WHERE id = v_l3;

  UPDATE public.lessons SET concept_note = $md$# Conservation of Energy & Power
**AP Physics 1 — Unit 3: Work, Energy, and Power | College Board Topic 3.4–3.5**

When no non-conservative external work acts, mechanical energy $E = K + U$ is conserved ($K_i + U_i = K_f + U_f$). When friction acts, $K_i + U_i + W_f = K_f + U_f$ with $W_f = -f_k d < 0$. Power measures the rate of energy transfer: $P_{\text{avg}} = W/\Delta t$, $P_{\text{inst}} = Fv\cos\theta$.

---

## Worked Example 1: Ramp With Friction

**Problem:** A $2.0\ \text{kg}$ sled starts from rest at $h = 5.0\ \text{m}$ ($g = 10\ \text{m/s}^2$). Find bottom speed if (a) frictionless, (b) friction does $-36\ \text{J}$.

**Solution:**
1. Frictionless: $v = \sqrt{2(10)(5.0)} = \mathbf{10\ \text{m/s}}$.
2. With friction: $100 - 36 = \frac{1}{2}(2.0)v_f^2 \implies v_f = \mathbf{8.0\ \text{m/s}}$.

---

## Worked Example 2: Spring Stop & Motor Power

**Problem:** A $2.0\ \text{kg}$ block at $6.0\ \text{m/s}$ compresses a spring ($k = 200\ \text{N/m}$) to rest. Find max compression $x$. Then a motor lifts it $5.0\ \text{m}$ in $2.5\ \text{s}$; find $P_{\text{avg}}$.

**Solution:**
1. $\frac{1}{2}(2.0)(36) = \frac{1}{2}(200)x^2 \implies x = \mathbf{0.60\ \text{m}}$.
2. $W = (2.0)(10)(5.0) = 100\ \text{J} \implies P_{\text{avg}} = 100 / 2.5 = \mathbf{40\ \text{W}}$.$md$ WHERE id = v_l4;

  -- ── Insert +5 MCQs per lesson (20 new MCQs, total 10/lesson, WHERE NOT EXISTS) ─
  WITH seed_problems (lesson_id, question, options, correct_index, explanation, difficulty, concept, hints, mistake_type) AS (
    VALUES
      (v_l1, 'A 1,200 kg car accelerates from 10 m/s to 20 m/s. What is the change in its kinetic energy ΔK?', '["60,000 J", "120,000 J", "180,000 J", "240,000 J"]'::jsonb, 2, 'K_i = ½(1200)(10)² = 60,000 J and K_f = ½(1200)(20)² = 240,000 J, so ΔK = 240,000 − 60,000 = 180,000 J.', 2, 'change in kinetic energy', '["Compute K_f − K_i, NOT ½m(v_f − v_i)².", "K_f = 240,000 J and K_i = 60,000 J."]'::jsonb, 'Computed ½m(Δv)² instead of ½m(v_f² − v_i²)'),
      (v_l1, 'Two pucks have equal kinetic energy K. Puck 1 has mass m and speed v₁. Puck 2 has mass 9m. What is Puck 2''s speed v₂ in terms of v₁?', '["v₁ / 9", "v₁ / 3", "3 v₁", "9 v₁"]'::jsonb, 1, 'Setting ½m v₁² = ½(9m) v₂² gives v₂² = v₁² / 9, so v₂ = v₁ / 3.', 3, 'equal kinetic energy speed ratio', '["Set ½m v₁² equal to ½(9m) v₂².", "Divide by 9, then take the square root."]'::jsonb, 'Forgot square root when solving for speed from mass ratio in K'),
      (v_l1, 'A 0.50 kg ball passes a window going upward at 8.0 m/s and later passes the same window going downward at 8.0 m/s. What is ΔK between these two instants?', '["−32 J", "−16 J", "0 J", "+32 J"]'::jsonb, 2, 'Both instants have the same speed (8.0 m/s), so K = ½(0.50)(8.0)² = 16 J at both times and ΔK = 0 J.', 2, 'kinetic energy direction independence', '["Kinetic energy depends only on speed, not direction.", "Compare K_i and K_f when |v_i| = |v_f|."]'::jsonb, 'Treated ΔK as a vector change like Δv'),
      (v_l1, 'A 3.0 kg block''s kinetic energy increases from 24 J to 96 J. By what factor did its speed increase?', '["2×", "3×", "4×", "16×"]'::jsonb, 0, 'K_f / K_i = 96 / 24 = 4. Since K ∝ v², speed increased by √4 = 2×.', 3, 'inverting v^2 scaling', '["Find the ratio K_f / K_i = 96 / 24.", "Take the square root of the kinetic energy ratio to find v_f / v_i."]'::jsonb, 'Confused kinetic energy factor (4×) with speed factor (√4 = 2×)'),
      (v_l1, 'A 2.0 kg toy car has 36 J of kinetic energy. What is its speed?', '["3.0 m/s", "6.0 m/s", "18 m/s", "36 m/s"]'::jsonb, 1, '36 = ½(2.0)v² = v², so v = √36 = 6.0 m/s.', 1, 'solving for speed from K', '["Substitute m = 2.0 kg and K = 36 J into K = ½mv².", "Take the square root of v²."]'::jsonb, 'Forgot to take square root when solving K = ½mv² for v'),

      (v_l2, 'A 10 kg crate is pushed 5.0 m up a frictionless 30° incline (g = 10 m/s², sin 30° = 0.50). How much work does gravity do on the crate?', '["−500 J", "−250 J", "+250 J", "+500 J"]'::jsonb, 1, 'Gravity''s component along the incline points down the ramp (opposite to upward displacement): W_g = −(mg sin 30°)d = −(100 × 0.50)(5.0) = −250 J.', 3, 'work by gravity on incline', '["Gravity pulls downward while the crate moves up the ramp, so W_g is negative.", "Only the component mg sin 30° contributes."]'::jsonb, 'Used mgd without sin θ or gave positive sign for upward motion'),
      (v_l2, 'A 3.0 kg block initially moving at 4.0 m/s experiences −18 J of net work. What is its final speed?', '["1.0 m/s", "2.0 m/s", "3.0 m/s", "6.0 m/s"]'::jsonb, 1, 'K_i = ½(3.0)(4.0)² = 24 J. With W_net = −18 J, K_f = 24 − 18 = 6.0 J. Then ½(3.0)v_f² = 6.0 → v_f² = 4.0 → v_f = 2.0 m/s.', 3, 'work-energy theorem with nonzero initial speed', '["Compute initial kinetic energy K_i = ½mv_i² first.", "Add W_net = −18 J to K_i to get K_f, then solve for v_f."]'::jsonb, 'Set −18 J equal to ½mv_f² instead of K_f − K_i'),
      (v_l2, 'A 40 N horizontal force pushes on a 10 kg crate for 8.0 s, but static friction keeps the crate completely stationary. How much work does the 40 N force do?', '["0 J", "40 J", "320 J", "400 J"]'::jsonb, 0, 'Because the crate does not move (d = 0 m), W = F d cos θ = 40 × 0 = 0 J.', 1, 'zero displacement zero work', '["Check the displacement d of the crate.", "Work requires force acting over a nonzero displacement."]'::jsonb, 'Multiplied force by time instead of displacement'),
      (v_l2, 'A horizontal force F(x) pushes a cart from x = 0 to x = 6.0 m. From 0 to 4.0 m, F = 10 N (constant). From 4.0 m to 6.0 m, F drops linearly from 10 N to 0 N. What is the total work done?', '["30 J", "40 J", "50 J", "60 J"]'::jsonb, 2, 'Area = rectangle (10 × 4.0 = 40 J) + triangle (½ × 2.0 × 10 = 10 J) = 50 J.', 2, 'piecewise F-x graph area', '["Split the area under the F–x graph into a rectangle (0 to 4 m) and a triangle (4 to 6 m).", "Add 40 J + 10 J."]'::jsonb, 'Forgot the ½ factor on the triangular section of the F–x graph'),
      (v_l2, 'A student carries a 5.0 kg backpack 20 m horizontally down a hallway at constant speed (g = 10 m/s²). How much work does the student''s upward support force do on the backpack?', '["0 J", "100 J", "500 J", "1,000 J"]'::jsonb, 0, 'The upward support force is perpendicular (90°) to the horizontal displacement, so W = F d cos 90° = 0 J.', 1, 'perpendicular support force work', '["What direction is the support force compared to the horizontal motion?", "Perpendicular forces (θ = 90°) do zero work."]'::jsonb, 'Used weight × horizontal distance for work'),

      (v_l3, 'A 2.0 kg ball falls from y = 10 m to y = 2.0 m (g = 10 m/s²). What is ΔU_g of the ball-Earth system?', '["−160 J", "−40 J", "+40 J", "+160 J"]'::jsonb, 0, 'ΔU_g = m g (y_f − y_i) = 2.0 × 10 × (2.0 − 10) = −160 J.', 2, 'negative change in U_g', '["When an object moves downward, y_f < y_i.", "Multiply 20 N by Δy = −8.0 m."]'::jsonb, 'Dropped the negative sign when height decreased'),
      (v_l3, 'An ideal spring (k = 400 N/m) is already stretched by 0.10 m, and is then stretched further to 0.30 m. How much additional elastic potential energy ΔU_s is stored?', '["8.0 J", "16 J", "18 J", "20 J"]'::jsonb, 1, 'U_i = ½(400)(0.10)² = 2.0 J and U_f = ½(400)(0.30)² = 18.0 J, so ΔU_s = 18.0 − 2.0 = 16 J.', 3, 'change in elastic potential energy', '["Compute U_f − U_i, NOT ½k(x_f − x_i)².", "U_f = 18 J and U_i = 2 J."]'::jsonb, 'Computed ½k(Δx)² instead of ½k(x_f² − x_i²)'),
      (v_l3, 'Spring A (constant k) is stretched by x, while Spring B (constant 2k) is stretched by x/2. How does Spring B''s stored energy U_B compare to U_A?', '["U_B = ¼ U_A", "U_B = ½ U_A", "U_B = U_A", "U_B = 2 U_A"]'::jsonb, 1, 'U_A = ½k x². U_B = ½(2k)(x/2)² = k(x²/4) = ¼ k x² = ½ U_A.', 3, 'comparing spring energy', '["Substitute 2k and x/2 into U_B = ½ k_B x_B².", "Note that (x/2)² = x²/4."]'::jsonb, 'Forgot to square the 1/2 factor in (x/2)²'),
      (v_l3, 'A 1.0 kg apple sits on a 1.0 m table (g = 10 m/s²) and falls 0.50 m onto a chair. Student 1 sets y = 0 at the floor; Student 2 sets y = 0 at the table. How do their values of ΔU_g compare?', '["Student 1 gets a larger magnitude ΔU_g", "Student 2 gets a larger magnitude ΔU_g", "Both get the exact same ΔU_g = −5.0 J", "Student 2 gets ΔU_g = 0 J"]'::jsonb, 2, 'Changing the y = 0 reference shifts U_i and U_f by the same constant, so ΔU_g = mgΔy = −5.0 J is identical for both students.', 2, 'reference height independence of ΔU_g', '["Only changes ΔU_g = mg(y_f − y_i) matter physically.", "Does shifting y = 0 change y_f − y_i?"]'::jsonb, 'Thought changing y = 0 changes ΔU_g'),
      (v_l3, 'An ideal spring stores 18 J when compressed by 0.30 m. What is its spring constant k?', '["120 N/m", "200 N/m", "400 N/m", "600 N/m"]'::jsonb, 2, '18 = ½ k (0.30)² = 0.045 k → k = 18 / 0.045 = 400 N/m.', 2, 'solving for spring constant k', '["Substitute U_s = 18 J and x = 0.30 m into U_s = ½ k x².", "0.30² = 0.09, and ½(0.09) = 0.045."]'::jsonb, 'Forgot ½ or forgot to square 0.30 m when solving for k'),

      (v_l4, 'A 2.0 kg block glides on a frictionless floor at 6.0 m/s and collides head-on with an ideal spring (k = 200 N/m). What is the maximum compression of the spring?', '["0.30 m", "0.60 m", "1.2 m", "3.6 m"]'::jsonb, 1, 'Initial kinetic energy K_i = ½(2.0)(6.0)² = 36 J converts to elastic energy U_s = ½(200)x² = 100 x². Thus x² = 0.36 → x = 0.60 m.', 3, 'kinetic to spring energy conversion', '["Set ½mv² = ½kx² at maximum compression (when v = 0).", "Solve 36 = 100 x², then take the square root."]'::jsonb, 'Forgot square root when solving ½mv² = ½kx² for x'),
      (v_l4, 'A 4.0 kg block starts from rest at height 5.0 m on a frictionless ramp (g = 10 m/s²), then slides across a rough horizontal floor (μ_k = 0.25) until it stops. How far does it slide on the rough floor?', '["10 m", "15 m", "20 m", "40 m"]'::jsonb, 2, 'Initial U_i = mgh = 200 J is dissipated by friction work f_k d = μ_k m g d = 0.25(4.0)(10)d = 10 d. Thus 10 d = 200 → d = 20 m.', 3, 'energy conservation with friction stopping distance', '["Set initial U_g = mgh equal to the magnitude of friction work μ_k m g d.", "Notice mass m cancels: h = μ_k d."]'::jsonb, 'Used normal force without μ_k or forgot to convert height to distance'),
      (v_l4, 'A 3.0 kg block is launched up a frictionless 30° ramp at 8.0 m/s (g = 10 m/s²). What maximum vertical height h does it reach?', '["1.6 m", "3.2 m", "6.4 m", "9.6 m"]'::jsonb, 1, 'By conservation of energy, ½mv² = mgh → h = v² / (2g) = 64 / 20 = 3.2 m (ramp angle cancels for vertical height).', 2, 'ramp launch max height', '["Set initial kinetic energy ½mv² equal to final potential energy mgh.", "Solve h = v² / (2g)."]'::jsonb, 'Multiplied vertical height by sin 30° unnecessarily'),
      (v_l4, 'A 1,000 kg elevator carries a 500 kg load upward at a constant speed of 2.0 m/s (g = 10 m/s²). What power does the motor deliver?', '["10,000 W", "20,000 W", "30,000 W", "60,000 W"]'::jsonb, 2, 'At constant speed, upward cable tension equals total weight: F = (1000 + 500)(10) = 15,000 N. Power P = Fv = 15,000 × 2.0 = 30,000 W.', 3, 'elevator lifting power', '["Find total mass (1,000 + 500 = 1,500 kg) and total weight mg.", "Use P = F v at constant velocity."]'::jsonb, 'Used only elevator mass or load mass instead of total mass'),
      (v_l4, 'A water pump raises 20 kg of water by 5.0 m every 4.0 s (g = 10 m/s²). What is its minimum average power output?', '["100 W", "250 W", "1,000 W", "4,000 W"]'::jsonb, 1, 'Work per 4.0 s cycle is mgh = 20 × 10 × 5.0 = 1,000 J. Average power P = 1,000 / 4.0 = 250 W.', 1, 'pump average power', '["Compute work W = mgh = 1,000 J.", "Divide by Δt = 4.0 s."]'::jsonb, 'Multiplied work by time instead of dividing')
  )
  INSERT INTO public.problems (lesson_id, question, options, correct_index, explanation, difficulty, concept, hints, mistake_type)
  SELECT s.lesson_id, s.question, s.options, s.correct_index, s.explanation, s.difficulty, s.concept, s.hints, s.mistake_type
  FROM seed_problems s
  WHERE NOT EXISTS (
    SELECT 1 FROM public.problems p WHERE p.lesson_id = s.lesson_id AND p.question = s.question
  );

  -- ── Insert +1 FRQ per lesson (total 2/lesson, WHERE NOT EXISTS) ─────────────
  WITH seed_frqs (lesson_id, year, exam_type, question_ref, points, difficulty, question_text, rubric) AS (
    VALUES
      (
        v_l1, 2026, 'Scorr Practice FRQ', 'Practice FRQ 2, Part (a)-(b)', 4, 'hard',
        'A 1,000 kg car accelerates from 10 m/s to 20 m/s on a level road.
(a) Calculate the change in kinetic energy ΔK of the car.
(b) A student estimates ΔK by computing ½ m (v_f - v_i)^2 = 50,000 J. Explain why the student''s method is incorrect.',
        '[{"criterion":"Calculates K_i = 1/2(1000)(10^2) = 50,000 J","points":1},{"criterion":"Calculates K_f = 1/2(1000)(20^2) = 200,000 J","points":1},{"criterion":"Finds ΔK = K_f - K_i = 150,000 J","points":1},{"criterion":"Explains ΔK = 1/2 m (v_f^2 - v_i^2) != 1/2 m (v_f - v_i)^2","points":1}]'::jsonb
      ),
      (
        v_l2, 2026, 'Scorr Practice FRQ', 'Practice FRQ 2, Part (a)-(b)', 4, 'hard',
        'A 2.0 kg cart starts from rest at x = 0 and is pushed along a frictionless track by a horizontal force F(x) that increases linearly from 0 N at x = 0 to 12 N at x = 4.0 m, then remains constant at 12 N from x = 4.0 m to x = 6.0 m.
(a) Calculate the total work done on the cart from x = 0 to x = 6.0 m.
(b) Determine the cart''s speed at x = 6.0 m.',
        '[{"criterion":"Calculates triangle area (0 to 4.0 m) = 1/2 * 4.0 * 12 = 24 J","points":1},{"criterion":"Calculates rectangle area (4.0 to 6.0 m) = 2.0 * 12 = 24 J and totals W = 48 J","points":1},{"criterion":"Sets W_net = 1/2 m v^2 with m = 2.0 kg","points":1},{"criterion":"Solves v = sqrt(48) = 6.9 m/s","points":1}]'::jsonb
      ),
      (
        v_l3, 2026, 'Scorr Practice FRQ', 'Practice FRQ 2, Part (a)-(b)', 4, 'hard',
        'A 2.0 kg ball is lifted from a table (height 1.0 m above the floor) to a shelf (height 3.5 m above the floor), with g = 10 m/s².
(a) Calculate the change in gravitational potential energy ΔU_g of the ball-Earth system.
(b) If the system is redefined as ONLY the ball (excluding Earth), explain why gravitational potential energy is no longer stored in the system and how gravity affects the ball''s energy.',
        '[{"criterion":"Computes Δy = 3.5 - 1.0 = 2.5 m","points":1},{"criterion":"Calculates ΔU_g = 2.0 * 10 * 2.5 = +50 J","points":1},{"criterion":"Explains potential energy requires at least two interacting objects (ball + Earth)","points":1},{"criterion":"States gravity becomes an external force doing external work on the ball","points":1}]'::jsonb
      ),
      (
        v_l4, 2026, 'Scorr Practice FRQ', 'Practice FRQ 2, Part (a)-(b)', 4, 'hard',
        'A 3.0 kg block slides on a frictionless horizontal track at 4.0 m/s and compresses an ideal spring (k = 300 N/m) until the block momentarily stops.
(a) Calculate the maximum compression of the spring.
(b) Next, a motor lifts the same 3.0 kg block vertically by 5.0 m at constant speed in 3.0 s (g = 10 m/s²). Calculate the average power delivered by the motor.',
        '[{"criterion":"Sets 1/2 m v^2 = 1/2 k x^2 with K_i = 0.5 * 3.0 * 16 = 24 J","points":1},{"criterion":"Solves x = sqrt(48 / 300) = 0.40 m","points":1},{"criterion":"Calculates work W = mgh = 3.0 * 10 * 5.0 = 150 J","points":1},{"criterion":"Calculates average power P = 150 / 3.0 = 50 W","points":1}]'::jsonb
      )
  )
  INSERT INTO public.past_exam_questions (lesson_id, year, exam_type, question_ref, points, difficulty, question_text, rubric)
  SELECT f.lesson_id, f.year, f.exam_type, f.question_ref, f.points, f.difficulty, f.question_text, f.rubric
  FROM seed_frqs f
  WHERE NOT EXISTS (
    SELECT 1 FROM public.past_exam_questions q
    WHERE q.lesson_id = f.lesson_id
      AND q.year = f.year
      AND q.question_ref = f.question_ref
  );
END $do$;

-- Verification counts for Unit 3 (expect 10 MCQs + 2 FRQs per lesson)
SELECT l.order_num,
       l.ap_topic,
       l.title,
       (SELECT count(*) FROM public.problems p WHERE p.lesson_id = l.id) AS mcq_count,
       (SELECT count(*) FROM public.past_exam_questions q WHERE q.lesson_id = l.id) AS frq_count
FROM public.lessons l
JOIN public.units u ON u.id = l.unit_id
JOIN public.subjects s ON s.id = u.subject_id
WHERE s.slug = 'ap-physics-1' AND u.order_num = 3
ORDER BY l.order_num;

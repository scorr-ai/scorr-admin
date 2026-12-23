# Forces & Free-Body Diagrams
**AP Physics 1 — Unit 2: Force & Translational Dynamics | College Board Topic 2.B**

A **free-body diagram (FBD)** is the single most important tool in AP Physics 1. Almost every dynamics free-response question awards points just for drawing one accurately.

By the end of this lesson you will be able to:
- Identify physical forces: gravity ($F_g$), normal ($F_N$), tension ($F_T$), friction ($F_f$), and spring ($F_s$)
- Draw clean, AP-compliant free-body diagrams
- Resolve angled forces into perpendicular components (including on inclined planes)
- Calculate normal force on flat floors, angled pulls, and ramps

---

## Common Forces in AP Physics 1

| Force | Symbol | Direction | Magnitude |
|---|---|---|---|
| Gravitational (Weight) | $F_g$ | Straight down toward Earth's center | $mg$ (near Earth's surface) |
| Normal Force | $F_N$ | Perpendicular (*normal*) to the surface, pushing away | Adjusts to prevent surface penetration |
| Tension | $F_T$ or $T$ | Along the rope/cable, pulling away from the object | Same throughout an ideal (massless) rope |
| Friction | $F_f$ | Parallel to the surface, opposing relative motion or tendency to slide | Static: $\le \mu_s F_N$, Kinetic: $\mu_k F_N$ |
| Spring Force | $F_s$ | Along the spring, restoring toward equilibrium | $k|\Delta x|$ |

---

## The 5 Rules for AP Free-Body Diagrams

1. Represent the object as a **dot** (or simple box).
2. Draw each force arrow **starting on the dot** and pointing in the direction the force acts.
3. **Never** draw velocity, acceleration, or $ma$ as a force arrow on the FBD.
4. **Never** draw components on the official graded FBD unless explicitly asked — draw the actual physical forces first, then resolve into components on a separate sketch.
5. Make arrow lengths roughly proportional to force magnitudes.

---

## Inclined Planes ($\theta$)

For a block on a ramp angled at $\theta$ above the horizontal, **tilt your coordinate axes** so $+x$ is along the ramp and $+y$ is perpendicular to the ramp:
- $F_{g\parallel} = mg\sin\theta$ pulls the block **down the ramp**.
- $F_{g\perp} = mg\cos\theta$ presses the block **into the ramp**.
- Because the block does not accelerate into or off the ramp ($a_\perp = 0$):
  $$F_N = mg\cos\theta \quad (\text{when no other perpendicular forces act})$$

---

## Worked Example

**Problem:** A $10\ \text{kg}$ crate is pulled across a horizontal floor by a rope angled $37^\circ$ above the horizontal with tension $T = 50\ \text{N}$ ($\sin 37^\circ = 0.60$, $\cos 37^\circ = 0.80$, $g = 10\ \text{m/s}^2$). Find the horizontal pulling component and the normal force $F_N$.

- **Horizontal component:** $T_x = T\cos 37^\circ = 50(0.80) = \mathbf{40\ \text{N}}$
- **Vertical component:** $T_y = T\sin 37^\circ = 50(0.60) = 30\ \text{N}$ upward
- **Vertical equilibrium ($\sum F_y = 0$):**
  $$F_N + T_y - mg = 0 \implies F_N = 10(10) - 30 = \mathbf{70\ \text{N}}$$

---

## Real-World Analogy

Think about pulling a heavy rolling suitcase through an airport. When you pull the handle **angled upward**, you're doing two things at once: pulling the suitcase forward **and** lifting it slightly off the floor, which reduces the normal force between the wheels and the ground! That's why $F_N < mg$ whenever you pull upward at an angle.

---

## AP Exam Traps

### Trap 1: Assuming $F_N = mg$ everywhere
$F_N$ is **not** a formula — it's a constraint force! On a ramp $F_N = mg\cos\theta$; with an upward angled pull $F_N = mg - T\sin\theta$; in an accelerating elevator $F_N = m(g \pm a)$.

### Trap 2: Drawing "force of the throw" on a rising ball
Once a ball leaves your hand, your hand is no longer touching it. Only **gravity** acts on it (neglecting air resistance), even while it's still moving upward!

### Trap 3: Drawing components on a graded FBD
If the AP rubric asks for a free-body diagram of a block on a ramp, draw **$F_g$ straight down**, **$F_N$ perpendicular to the ramp**, and any friction/tension. Drawing $mg\sin\theta$ and $mg\cos\theta$ *instead of* $mg$ (or alongside $mg$ on the same FBD) can cost you points!

---

## Key Formulas

$$F_g = mg \qquad F_{g\parallel} = mg\sin\theta \qquad F_{g\perp} = mg\cos\theta$$

---

## Self-Check Before Practice

1. A $5.0\ \text{kg}$ block rests on a $30^\circ$ frictionless ramp ($g = 10\ \text{m/s}^2$). What is $F_{g\parallel}$?
2. Why is $F_N$ smaller than $mg$ when you pull a sled upward at an angle?
3. Should you ever draw a velocity arrow on a free-body diagram?

> **Answers:**
> 1. $F_{g\parallel} = mg\sin 30^\circ = 50(0.50) = 25\ \text{N}$ down the ramp
> 2. Because the upward vertical component of tension ($T\sin\theta$) helps support the sled's weight, so the ground doesn't have to push up as hard
> 3. **No** — FBDs show only physical forces acting on the object

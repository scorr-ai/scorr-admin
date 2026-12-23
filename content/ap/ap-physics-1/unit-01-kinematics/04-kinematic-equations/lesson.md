# The 4 Kinematic Equations
**AP Physics 1 — Unit 1: Kinematics | College Board Topic 1.D**
*Estimated time: 18 minutes | XP reward: 20*

By the end of this lesson you will be able to:
- State all 4 kinematic equations from memory
- Identify which equation to use based on known and unknown variables
- Solve single-step and multi-step kinematic problems
- Apply the equations to free fall problems

---

## The Big Rule — When These Equations Apply

**The 4 kinematic equations ONLY work when acceleration is constant.**

If a problem describes changing acceleration, these equations do not apply. For AP Physics 1, most kinematics problems involve constant acceleration (including free fall where $a = -9.8\ \text{m/s}^2$).

---

## The 4 Equations

Five variables appear in kinematic problems: $v_i$, $v_f$, $a$, $t$, $\Delta x$.

Each equation uses 4 of the 5 — and is **missing one**:

| Equation | Missing variable |
|---|---|
| $v_f = v_i + at$ | $\Delta x$ |
| $\Delta x = v_i t + \frac{1}{2}at^2$ | $v_f$ |
| $v_f^2 = v_i^2 + 2a\Delta x$ | $t$ |
| $\Delta x = \frac{1}{2}(v_i + v_f)t$ | $a$ |

---

## How to Pick the Right Equation — Every Time

1. **List** what you know (given values)
2. **Identify** what you are solving for
3. **Find** which variable is missing (not given, not asked for)
4. **Use** the equation that is also missing that variable

**Example:** You know $v_i$, $a$, $t$. You want $\Delta x$. Missing variable: $v_f$.
→ Use $\Delta x = v_i t + \frac{1}{2}at^2$ (no $v_f$ in this equation)

---

## Worked Example 1 — Basic Kinematics

**Problem:** A car starts from rest and accelerates at $3\ \text{m/s}^2$ for 6 s. How far does it travel?

$v_i = 0$, $a = 3\ \text{m/s}^2$, $t = 6\ \text{s}$. Missing: $v_f$.

$$\Delta x = v_i t + \frac{1}{2}at^2 = 0 + \frac{1}{2}(3)(36) = \textbf{54 m}$$

---

## Worked Example 2 — No Time Given

**Problem:** A ball at 8 m/s decelerates at $2\ \text{m/s}^2$. How far before stopping?

$v_i = 8$, $v_f = 0$, $a = -2\ \text{m/s}^2$. Missing: $t$.

$$v_f^2 = v_i^2 + 2a\Delta x \implies 0 = 64 - 4\Delta x \implies \Delta x = \textbf{16 m}$$

---

## Worked Example 3 — Free Fall

**Problem:** A ball is dropped from 45 m. How long to hit the ground? (Let down = positive)

$v_i = 0$, $a = 9.8\ \text{m/s}^2$, $\Delta x = 45\ \text{m}$. Missing: $v_f$.

$$45 = \frac{1}{2}(9.8)t^2 \implies t = \sqrt{\frac{45}{4.9}} \approx \textbf{3.03 s}$$

---

## Worked Example 4 — Two-Phase Problem

**Problem:** A car at 20 m/s accelerates at $4\ \text{m/s}^2$ for 3 s, then constant velocity for 5 s. Total displacement?

**Phase 1:** $\Delta x_1 = 20(3) + \frac{1}{2}(4)(9) = 78\ \text{m}$, $v_f = 20 + 4(3) = 32\ \text{m/s}$

**Phase 2:** $\Delta x_2 = 32 \times 5 = 160\ \text{m}$

$$\Delta x_{total} = 78 + 160 = \textbf{238 m}$$

---

## The Variable Table

Before every kinematic problem, fill in this table:

```
v_i  = ?
v_f  = ?
a    = ?
t    = ?
Δx   = ?
```

Three filled values → enough to solve. The **missing** entry tells you which equation to use.

---

## AP Exam Traps

### Trap 1: Forgetting sign convention
Always define which direction is positive. If up = positive, $g = -9.8\ \text{m/s}^2$. Be consistent throughout.

### Trap 2: $\Delta x = \frac{1}{2}(v_i + v_f)t$ needs both velocities
This equation requires knowing **both** $v_i$ and $v_f$. If you only know one, use a different equation.

### Trap 3: Multi-phase problems
Treat each phase separately. $v_f$ of Phase 1 = $v_i$ of Phase 2.

### Trap 4: Word clues
- "Starts from rest" or "dropped" → $v_i = 0$
- "Comes to rest" or "stops" → $v_f = 0$

### Trap 5: Units
Time: seconds. Velocity: m/s. Acceleration: m/s². Displacement: m. Convert km/h first.

---

## Self-Check Before Practice

1. A runner goes from 2 m/s to 8 m/s in 3 s. Which equation finds displacement? What is it?
2. What 4 steps do you follow to pick the right equation?
3. Object thrown downward at 5 m/s (up = positive). What is $v_i$? What is $a$?

> **Answers:**
> 1. $\Delta x = \frac{1}{2}(v_i + v_f)t = \frac{1}{2}(10)(3) = 15\ \text{m}$
> 2. List knowns → identify unknown → find missing variable → pick matching equation
> 3. $v_i = -5\ \text{m/s}$; $a = -9.8\ \text{m/s}^2$

---

## Connection to Other Lessons

- **Lesson 3:** These equations assume constant acceleration — established in the previous lesson
- **Lesson 5:** Projectile motion applies these equations separately to $x$ and $y$ directions
- **Unit 2:** Forces cause acceleration — $F = ma$ links directly to these equations

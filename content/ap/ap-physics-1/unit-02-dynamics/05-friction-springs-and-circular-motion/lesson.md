# Friction, Springs & Circular Motion
**AP Physics 1 — Unit 2: Force & Translational Dynamics | College Board Topic 2.E**

Real-world dynamics introduces three essential behaviors: **friction** between rough surfaces, **restoring forces** from springs, and **centripetal acceleration** when an object moves in a circle. All three plug directly into $\sum \vec{F} = m\vec{a}$.

By the end of this lesson you will be able to:
- Distinguish **static** ($f_s \le \mu_s F_N$) from **kinetic** ($f_k = \mu_k F_N$) friction and calculate both
- Apply Hooke's Law ($|\vec{F}_s| = k|\Delta x|$) for stretched or compressed springs
- Analyze uniform circular motion using $a_c = \frac{v^2}{r}$ and $\sum F_{\text{radial}} = \frac{mv^2}{r}$
- Solve flat-curve, vertical-circle, and incline-friction problems

---

## Friction ($f_s$ and $f_k$)

Friction always acts **parallel to the contact surface**, opposing either the *tendency* to slide (static) or the *actual* sliding motion (kinetic).

- **Static friction ($f_s$)**: Prevents surfaces from sliding past each other. It is a *self-adjusting* force that matches whatever push is applied, up to a ceiling:
  $$f_s \le \mu_s F_N \qquad f_{s,\max} = \mu_s F_N$$
- **Kinetic friction ($f_k$)**: Acts once sliding begins, with a nearly constant value:
  $$f_k = \mu_k F_N$$
- Typically $\mu_s > \mu_k$, which is why a heavy box lurches forward the moment it breaks free.
- **Key AP Rule:** Friction depends on $\mu$ and the **normal force $F_N$** — *not* on contact surface area!

---

## Ideal Springs (Hooke's Law)

$$|\vec{F}_s| = k|\Delta x|$$

- $k$ = spring constant ($\text{N/m}$), measuring stiffness
- $\Delta x$ = displacement from the spring's relaxed (equilibrium) length
- The spring force is a **restoring force** — it always points back toward the equilibrium position.
- Because $|\vec{F}_s|$ changes as $\Delta x$ changes, acceleration is **not constant** while a spring stretches or compresses.

---

## Uniform Circular Motion

An object moving at **constant speed $v$** in a circle of **radius $r$** is **accelerating** because the **direction** of $\vec{v}$ is continuously changing!

- **Centripetal acceleration**: Always points **radially inward** toward the center of the circle:
  $$a_c = \frac{v^2}{r}$$
- **Centripetal net force**:
  $$\sum F_{\text{radial}} = m a_c = \frac{mv^2}{r}$$

---

## Worked Example

**Problem:** (a) A $5.0\ \text{kg}$ crate rests on a floor ($\mu_s = 0.50$, $\mu_k = 0.30$, $g = 10\ \text{m/s}^2$). What is the friction force when pushed with $15\ \text{N}$ vs. $30\ \text{N}$? (b) A $1200\ \text{kg}$ car rounds a flat curve of radius $r = 40\ \text{m}$ at $v = 12\ \text{m/s}$. What minimum $\mu_s$ prevents skidding?

**(a) Static vs. Kinetic Friction:**
- $F_N = mg = 50\ \text{N}$, so $f_{s,\max} = 0.50(50) = 25\ \text{N}$.
- With **$15\ \text{N}$** push ($< 25\ \text{N}$): crate stays at rest, so $f_s = \mathbf{15\ \text{N}}$.
- With **$30\ \text{N}$** push ($> 25\ \text{N}$): crate slides! $f_k = 0.30(50) = \mathbf{15\ \text{N}}$, and $a = \frac{30 - 15}{5.0} = \mathbf{3.0\ \text{m/s}^2}$.

**(b) Flat Circular Curve:**
- Static friction provides the inward centripetal force: $\frac{mv^2}{r} \le \mu_s mg$
- Mass cancels: $\mu_s \ge \frac{v^2}{rg} = \frac{12^2}{(40)(10)} = \mathbf{0.36}$

---

## Real-World Analogy

Think about spinning a bucket of water in a circle or turning a car around a wet highway exit ramp. You might feel like something is pushing you *outward* — but nothing is! Your body just wants to go **straight** (inertia, Newton's First Law). The car door or tire friction has to push you **inward** to bend your path into a circle. That's why on icy roads (tiny $\mu_s$), a car skids **straight off the tangent** of the curve!

---

## AP Exam Traps

### Trap 1: Drawing "$F_c$" or "centrifugal force" on an FBD
Never draw a separate force labeled $F_c$! Centripetal force is the **net inward sum** of real physical forces (tension, gravity, normal force, or static friction).

### Trap 2: Using $f_{s,\max} = \mu_s F_N$ when the object isn't about to slip
If a $15\ \text{N}$ push isn't enough to budge a box with $f_{s,\max} = 25\ \text{N}$, the static friction is **$15\ \text{N}$**, not $25\ \text{N}$!

### Trap 3: Thinking constant speed means zero acceleration
In uniform circular motion, speed is constant, **velocity is NOT** (its direction changes continuously), so $a_c = \frac{v^2}{r} \ne 0$.

---

## Key Formulas

$$f_s \le \mu_s F_N \qquad f_k = \mu_k F_N \qquad |\vec{F}_s| = k|\Delta x| \qquad a_c = \frac{v^2}{r} \qquad \sum F_{\text{radial}} = \frac{mv^2}{r}$$

---

## Self-Check Before Practice

1. A $10\ \text{kg}$ box ($\mu_s = 0.40$, $g = 10\ \text{m/s}^2$) is pushed horizontally with $25\ \text{N}$. What is the friction force?
2. If you double the speed of a car on the same circular track, by what factor does the required centripetal force increase?
3. At the very top of a vertical loop, which direction does the centripetal acceleration point?

> **Answers:**
> 1. **25 N** (since $f_{s,\max} = 40\ \text{N} > 25\ \text{N}$, the box stays at rest and $f_s$ matches the push)
> 2. **4×** ($F_c = \frac{mv^2}{r} \propto v^2$)
> 3. **Downward** (toward the center of the loop)

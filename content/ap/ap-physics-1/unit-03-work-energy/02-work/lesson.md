# Work
**AP Physics 1 — Unit 3: Work, Energy, and Power | College Board Topic 3.2**

In everyday speech, "work" means effort. In physics, **work** has a strict definition: it is the mechanical transfer of energy into or out of a system by a force acting over a displacement. Pushing on a brick wall until your arms ache transfers zero mechanical energy to the wall because the wall doesn't move.

By the end of this lesson you will be able to:
- Calculate work done by a constant force using $W = F d \cos\theta$
- Determine when work is **positive**, **negative**, or **zero** ($\theta = 90^\circ$ or $d = 0$)
- Apply the **Work-Energy Theorem** ($W_{\text{net}} = \Delta K = K_f - K_i$)
- Find work done by a varying force from the **area under an $F$–$x$ graph**

---

## Work Done by a Constant Force

$$W = F_\parallel d = F d \cos\theta$$

- **$\theta$** is the angle between the **force vector $\vec{F}$** and the **displacement vector $\vec{d}$**.
- Only the force component **parallel to the displacement** ($F\cos\theta$) transfers energy.
- **Sign of Work**:
  - **Positive work ($0^\circ \le \theta < 90^\circ$)**: Force pushes along the motion $\rightarrow$ adds energy to the object.
  - **Zero work ($\theta = 90^\circ$ or $d = 0$)**: Force is perpendicular to motion (e.g., normal force on flat ground, or centripetal force in a circular orbit) $\rightarrow$ changes direction only, never speed!
  - **Negative work ($90^\circ < \theta \le 180^\circ$)**: Force opposes motion (e.g., kinetic friction or braking) $\rightarrow$ removes kinetic energy.

---

## The Work-Energy Theorem & $F$–$x$ Graphs

$$W_{\text{net}} = \Delta K = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2$$

When you add up the work done by **every** force acting on an object ($W_{\text{net}}$), that sum equals the exact change in the object's kinetic energy $\Delta K$:
- $W_{\text{net}} > 0 \implies$ object speeds up.
- $W_{\text{net}} = 0 \implies$ speed stays constant.
- $W_{\text{net}} < 0 \implies$ object slows down.

When a force changes with position $x$ (such as a stretching spring), you cannot just multiply $F \times d$. Instead, **work equals the area under the Force vs. Position ($F$–$x$) graph**!

---

## Worked Example 1: Force at an Angle & Normal Force

**Problem:** A $20\ \text{N}$ rope pulls a sled $5.0\ \text{m}$ horizontally at an angle of $\theta = 60^\circ$ above the floor. How much work does the rope do? What is the work done by the normal force?

**Solution:**
1. **Rope work**: Only the horizontal component $F\cos 60^\circ$ is parallel to the $5.0\ \text{m}$ displacement:
   $$W_{\text{rope}} = (20)(5.0)\cos 60^\circ = 100(0.5) = \mathbf{+50\ \text{J}}$$
2. **Normal force work**: The normal force points straight up ($\theta = 90^\circ$ from horizontal displacement):
   $$W_N = F_N (5.0)\cos 90^\circ = \mathbf{0\ \text{J}}$$

---

## Worked Example 2: Work-Energy Theorem & $F$–$x$ Graph

**Problem:** A $4.0\ \text{kg}$ cart starts from rest at $x = 0$ and is pushed along a frictionless track by a horizontal force $F(x)$ that increases linearly from $0\ \text{N}$ at $x = 0$ to $16\ \text{N}$ at $x = 4.0\ \text{m}$. Find the total work done and the cart's final speed.

**Solution:**
1. **Area under $F$–$x$ graph**: A linear ramp from $0$ to $16\ \text{N}$ over $4.0\ \text{m}$ forms a triangle:
   $$W_{\text{net}} = \frac{1}{2}(\text{base})(\text{height}) = \frac{1}{2}(4.0)(16) = \mathbf{+32\ \text{J}}$$
2. **Final speed via Work-Energy Theorem**:
   $$W_{\text{net}} = \frac{1}{2}mv_f^2 - 0 \implies 32 = \frac{1}{2}(4.0)v_f^2 = 2.0 v_f^2 \implies v_f = \sqrt{16} = \mathbf{4.0\ \text{m/s}}$$

---

## Real-World Analogy

Imagine pushing a grocery cart along an aisle. Pushing straight forward transfers all your effort into speeding up the cart ($W = Fd$). Pushing downward on the handle at a steep angle wastes part of your force into the floor ($W = Fd\cos\theta$). And if a friend pushes purely sideways on the cart perpendicular to the aisle ($\theta = 90^\circ$), they steer it without speeding it up or slowing it down ($W = 0$).

---

## AP Exam Traps

### Trap 1: Using $W = Fd$ without checking the angle $\theta$
If a rope pulls at $60^\circ$, multiplying $F \times d$ overestimates the work by $2\times$! Always include $\cos\theta$.

### Trap 2: Forgetting that perpendicular forces do zero work
Gravity on a flat floor, normal force on a ramp, and tension on a pendulum string all act at $90^\circ$ to the instantaneous displacement—so they each do **$0\ \text{J}$ of work**.

### Trap 3: Using rectangle area on a triangular $F$–$x$ graph
For a linearly increasing force (like a spring), the area is a triangle ($\frac{1}{2} F_{\max} d$), not a rectangle ($F_{\max} d$).

---

## Key Formulas

$$W = Fd\cos\theta \qquad W_{\text{net}} = \Delta K = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2 \qquad W = \text{Area under } F\text{–}x \text{ graph}$$

---

## Self-Check Before Practice

1. A $15\ \text{N}$ friction force opposes a box sliding $4.0\ \text{m}$ east. What is $W_f$?
2. A force increases linearly from $0$ to $20\ \text{N}$ over $3.0\ \text{m}$. How much work does it do?
3. Net work of $+50\ \text{J}$ acts on a $4.0\ \text{kg}$ block starting from rest. What is its final speed?

> **Answers:**
> 1. **−60 J** ($15 \times 4.0 \times \cos 180^\circ = -60\ \text{J}$)
> 2. **+30 J** ($\frac{1}{2} \times 3.0 \times 20 = 30\ \text{J}$)
> 3. **5.0 m/s** ($50 = \frac{1}{2}(4.0)v_f^2 \implies v_f = \sqrt{25} = 5.0\ \text{m/s}$)

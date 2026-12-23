# Systems & Center of Mass
**AP Physics 1 — Unit 2: Force & Translational Dynamics | College Board Topic 2.A**

Before drawing a single force arrow, you must answer one question: **what is inside my system?** Choosing the right system boundary turns multi-object AP problems from 10 lines of algebra into 2 lines.

By the end of this lesson you will be able to:
- Distinguish between **internal** and **external** forces for any chosen system
- Treat a system of objects as a single point mass located at its **center of mass**
- Calculate the 1D and 2D position of the center of mass using $x_{\text{cm}} = \frac{\sum m_i x_i}{\sum m_i}$
- Predict how the center of mass moves (or stays still) when internal forces act

---

## Defining a System

A **system** is any object or collection of objects you choose to group together for analysis. Everything outside that boundary is the **environment**.

- **Internal forces**: Forces exerted *between* objects inside the system (for example, tension in a rope connecting two blocks when both blocks and the rope are in the system). By Newton's Third Law, internal forces always occur in equal-and-opposite pairs **within** the system, so they **cancel out** and **never** change the motion of the system's center of mass.
- **External forces**: Forces exerted *on* objects in the system by objects *outside* the system (Earth's gravity, a hand pushing, normal force or friction from a table). Only the **net external force** accelerates the center of mass:

$$\vec{a}_{\text{cm}} = \frac{\sum \vec{F}_{\text{ext}}}{M_{\text{total}}}$$

---

## Center of Mass ($x_{\text{cm}}$)

The **center of mass** is the mass-weighted average position of a system.

**Formula (1D):**
$$x_{\text{cm}} = \frac{m_1 x_1 + m_2 x_2 + \cdots + m_n x_n}{m_1 + m_2 + \cdots + m_n} = \frac{\sum m_i x_i}{\sum m_i}$$

- Always lies **closer to the heavier object**.
- If two equal masses sit at $x_1$ and $x_2$, $x_{\text{cm}}$ is the exact midpoint $\frac{x_1 + x_2}{2}$.
- For a uniform, symmetric object (like a meterstick or sphere), the center of mass is at its **geometric center**.
- If $\sum \vec{F}_{\text{ext}} = 0$ and the system starts from rest, the **center of mass never moves**, even if parts of the system push off each other.

---

## Worked Example

**Problem:** A $2.0\ \text{kg}$ block sits at $x = 1.0\ \text{m}$ and a $6.0\ \text{kg}$ block sits at $x = 5.0\ \text{m}$. (a) Find the center of mass. (b) If a $60\ \text{kg}$ person stands at $x = 0$ on a $120\ \text{kg}$ uniform canoe ($4.0\ \text{m}$ long, center at $x = 2.0\ \text{m}$) on frictionless water and walks to the right end, how far does the canoe shift?

**(a) Center of mass:**
$$x_{\text{cm}} = \frac{(2.0)(1.0) + (6.0)(5.0)}{2.0 + 6.0} = \frac{2.0 + 30.0}{8.0} = \mathbf{4.0\ \text{m}}$$

**(b) Canoe shift:** Water is frictionless, so $\sum F_{\text{ext}, x} = 0$ and $x_{\text{cm}}$ stays fixed at:
$$x_{\text{cm}} = \frac{60(0) + 120(2.0)}{180} = 1.33\ \text{m}$$
When the canoe shifts left by $\Delta x$, the person is at $4.0 - \Delta x$ and the canoe center is at $2.0 - \Delta x$:
$$\frac{60(4.0 - \Delta x) + 120(2.0 - \Delta x)}{180} = 1.33 \implies \Delta x = \mathbf{1.33\ \text{m left}}$$

---

## Real-World Analogy

Imagine you and a friend sitting on two rolling office chairs on a smooth gym floor. If you **push off each other**, you both roll apart — yet the point halfway between you (weighted by mass) stays right where it started! Why? Because your push was an **internal force** inside the (you + friend) system. Only someone standing on the floor pushing one of you (**external force**) can move your shared center of mass.

---

## AP Exam Traps

### Trap 1: Including internal forces in $\sum F_{\text{ext}}$
If both blocks and the rope are inside your system, **do not** include tension in $\sum F_{\text{ext}}$. Tension cancels internally.

### Trap 2: Simple average instead of mass-weighted average
Students often average positions ($\frac{x_1 + x_2}{2}$) even when $m_1 \ne m_2$. Always weight each position by its mass!

### Trap 3: Thinking an explosion shifts the center of mass
When a firework explodes mid-air, the explosion is an internal force. Neglecting air resistance, the center of mass continues along the exact same parabolic path!

---

## Key Formulas

$$x_{\text{cm}} = \frac{\sum m_i x_i}{\sum m_i} \qquad \vec{a}_{\text{cm}} = \frac{\sum \vec{F}_{\text{ext}}}{M_{\text{total}}}$$

---

## Self-Check Before Practice

1. A $1.0\ \text{kg}$ mass is at $x = 0\ \text{m}$ and a $3.0\ \text{kg}$ mass is at $x = 8.0\ \text{m}$. Where is $x_{\text{cm}}$?
2. Two blocks connected by a rope are pulled by a hand. If your system is **only Block A**, is tension internal or external?
3. Two skaters push off each other from rest on frictionless ice. How far does their center of mass move?

> **Answers:**
> 1. $x_{\text{cm}} = \frac{1.0(0) + 3.0(8.0)}{4.0} = 6.0\ \text{m}$
> 2. **External** (because the rope is outside Block A's system boundary)
> 3. **0 m** (no net external horizontal force acts on the two-skater system)

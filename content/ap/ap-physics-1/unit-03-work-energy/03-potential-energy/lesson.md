# Potential Energy
**AP Physics 1 — Unit 3: Work, Energy, and Power | College Board Topic 3.3**

Potential energy is **stored energy of configuration** inside a system of interacting objects—such as a block + Earth, or a block + spring. A crucial AP Physics 1 rule is that **only systems** of two or more interacting objects can store potential energy; a single isolated object has kinetic energy, never potential energy.

By the end of this lesson you will be able to:
- Calculate changes in gravitational potential energy near Earth's surface using $\Delta U_g = m g \Delta y$
- Calculate elastic potential energy stored in an ideal spring using $U_s = \frac{1}{2} k x^2$
- Explain why system choice determines whether gravity or spring forces are internal ($U$) or external ($W_{\text{ext}}$)
- Compute changes in spring energy $\Delta U_s = \frac{1}{2}k(x_f^2 - x_i^2)$ between two stretched positions

---

## Gravitational Potential Energy ($\Delta U_g$)

For an **object–Earth system** near Earth's surface where $g$ is nearly constant:
$$\Delta U_g = m g \Delta y = m g (y_f - y_i)$$

- **Reference height ($y = 0$) is your choice**: You can set $y = 0$ at the floor, a tabletop, or the lowest point of a pendulum. Only **changes** $\Delta U_g$ affect motion, and $\Delta y = y_f - y_i$ is identical for every reference choice!
- Moving **upward** ($\Delta y > 0$) gives $\Delta U_g > 0$; moving **downward** ($\Delta y < 0$) gives $\Delta U_g < 0$.

---

## Elastic Potential Energy ($U_s$)

For a **block–spring system** with spring constant $k$ (in $\text{N/m}$) displaced by $x$ from its relaxed equilibrium length:
$$U_s = \frac{1}{2} k x^2$$

- **Always non-negative**: Because $x$ is squared, compressing a spring ($x = -0.20\ \text{m}$) stores the **exact same positive energy** as stretching it by $+0.20\ \text{m}$!
- **Quadratic scaling**: Doubling the stretch or compression ($2x$) multiplies stored energy by $2^2 = \mathbf{4\times}$.

---

## Worked Example 1: System Choice & $\Delta U_g$

**Problem:** A $2.0\ \text{kg}$ backpack is lifted from a bench at $y_i = 0.50\ \text{m}$ to a locker at $y_f = 2.0\ \text{m}$ ($g = 10\ \text{m/s}^2$). (a) Find $\Delta U_g$ for the backpack–Earth system. (b) If the system is instead chosen as *only* the backpack, what is $\Delta U_g$?

**Solution:**
1. **Backpack–Earth system**:
   $$\Delta U_g = m g (y_f - y_i) = (2.0)(10)(2.0 - 0.50) = 20(1.5) = \mathbf{+30\ \text{J}}$$
2. **Backpack-only system**: Because Earth is outside the system, **$\Delta U_g$ does not exist** in the system's energy bar chart; instead, gravity acts as an **external force** doing negative work $W_g = -30\ \text{J}$ on the backpack.

---

## Worked Example 2: Stretching a Spring Further

**Problem:** An ideal spring ($k = 400\ \text{N/m}$) is already stretched by $x_i = 0.10\ \text{m}$. How much *additional* energy $\Delta U_s$ is stored when it is stretched to $x_f = 0.30\ \text{m}$?

**Solution:**
1. **Initial energy**: $U_i = \frac{1}{2}(400)(0.10)^2 = 200(0.01) = 2.0\ \text{J}$.
2. **Final energy**: $U_f = \frac{1}{2}(400)(0.30)^2 = 200(0.09) = 18.0\ \text{J}$.
3. **Additional energy**:
   $$\Delta U_s = U_f - U_i = 18.0 - 2.0 = \mathbf{+16.0\ \text{J}}$$
   (Notice this is NOT $\frac{1}{2}k(\Delta x)^2 = 8.0\ \text{J}$—just like $\Delta K$, you must square before subtracting!)

---

## Real-World Analogy

Think of potential energy like a stretched rubber band or water pumped into a rooftop tank. A single drop of water floating in deep space has no gravitational potential energy on its own—it takes the *pair* (water + Earth) separated by height $\Delta y$ to store energy. And whether you pull a bowstring backward or push a pinball plunger inward, distorting the spring stores positive energy ready to launch.

---

## AP Exam Traps

### Trap 1: Assigning $U_g$ to a single-object system
Always check the problem's system definition! If Earth is excluded, gravity is an external force doing work, not $U_g$.

### Trap 2: Writing negative spring energy for compression ($x < 0$)
$U_s = \frac{1}{2}kx^2 \ge 0$ for both stretching and compressing.

### Trap 3: Computing $\Delta U_s$ as $\frac{1}{2}k(x_f - x_i)^2$
Always compute $\frac{1}{2}k(x_f^2 - x_i^2)$—stretching from $0.1\ \text{m}$ to $0.2\ \text{m}$ takes **3×** more energy than stretching from $0$ to $0.1\ \text{m}$ because the spring force is already stronger!

---

## Key Formulas

$$\Delta U_g = m g \Delta y \qquad U_s = \frac{1}{2} k x^2 \qquad \Delta U_s = \frac{1}{2}k(x_f^2 - x_i^2)$$

---

## Self-Check Before Practice

1. A $5.0\ \text{kg}$ rock drops $4.0\ \text{m}$ ($g = 10\ \text{m/s}^2$). What is $\Delta U_g$ of the rock–Earth system?
2. A spring ($k = 300\ \text{N/m}$) is compressed by $0.20\ \text{m}$. What is $U_s$?
3. If you triple the compression of a spring, by what factor does $U_s$ increase?

> **Answers:**
> 1. **−200 J** ($5.0 \times 10 \times (-4.0) = -200\ \text{J}$)
> 2. **+6.0 J** ($\frac{1}{2}(300)(-0.20)^2 = +6.0\ \text{J}$)
> 3. **9×** ($3^2 = 9$)

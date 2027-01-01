# Translational Kinetic Energy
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
- **Linear in mass, quadratic in speed**:
  - Doubling mass ($2m$) at the same speed doubles kinetic energy ($2K$).
  - Doubling speed ($2v$) at the same mass multiplies kinetic energy by $2^2 = \mathbf{4K}$.
  - Tripling speed ($3v$) multiplies kinetic energy by $3^2 = \mathbf{9K}$.

---

## Comparing Kinetic Energies & Stopping Distance

Why does highway speeding dramatically increase crash risk and braking distance? Because a car's brakes do negative work $W = -f_{\text{brake}} d$ to remove all of its kinetic energy. Setting $f_{\text{brake}} d = \frac{1}{2}mv^2$ shows that **stopping distance scales with $v^2$**, not $v$. Going $60\ \text{mph}$ instead of $30\ \text{mph}$ doesn't double your stopping distance—it **quadruples** it!

Similarly, when comparing two objects with the same kinetic energy ($K_1 = K_2$), the heavier object moves slower:
$$\frac{1}{2}m_1 v_1^2 = \frac{1}{2}m_2 v_2^2 \implies \frac{v_2}{v_1} = \sqrt{\frac{m_1}{m_2}}$$

---

## Worked Example 1: Direction & Speed Scaling

**Problem:** A $4.0\ \text{kg}$ skateboarder glides west at $v_i = -5.0\ \text{m/s}$, then turns around and speeds up to $v_f = +10.0\ \text{m/s}$ east. Find the initial kinetic energy $K_i$, the final kinetic energy $K_f$, and the change $\Delta K$.

**Solution:**
1. **Initial kinetic energy**:
   $$K_i = \frac{1}{2}(4.0)(-5.0)^2 = 2.0 \times 25 = \mathbf{50\ \text{J}}$$
   Notice that moving west (negative velocity) still gives positive kinetic energy.
2. **Final kinetic energy**:
   $$K_f = \frac{1}{2}(4.0)(10.0)^2 = 2.0 \times 100 = \mathbf{200\ \text{J}}$$
   Doubling the speed from $5.0\ \text{m/s}$ to $10.0\ \text{m/s}$ quadrupled $K$ from $50\ \text{J}$ to $200\ \text{J}$.
3. **Change in kinetic energy**:
   $$\Delta K = K_f - K_i = 200\ \text{J} - 50\ \text{J} = \mathbf{+150\ \text{J}}$$

---

## Worked Example 2: Comparing Two Moving Objects

**Problem:** A $1.0\ \text{kg}$ drone flies at $12\ \text{m/s}$, and a $4.0\ \text{kg}$ parcel cart rolls at $6.0\ \text{m/s}$. Which object has more kinetic energy, and what speed would the cart need to match the drone's kinetic energy?

**Solution:**
1. **Drone**: $K_{\text{drone}} = \frac{1}{2}(1.0)(12)^2 = 0.5 \times 144 = \mathbf{72\ \text{J}}$.
2. **Cart**: $K_{\text{cart}} = \frac{1}{2}(4.0)(6.0)^2 = 2.0 \times 36 = \mathbf{72\ \text{J}}$.
   They have the **exact same kinetic energy** ($4\times$ the mass at $\frac{1}{2}$ the speed gives $4 \times (\frac{1}{2})^2 = 1$).
3. Because they already match at $72\ \text{J}$, the cart's current speed of **$6.0\ \text{m/s}$** matches the drone's kinetic energy.

---

## Real-World Analogy

Think of kinetic energy like the size of a splash when you jump into a pool. Running twice as fast off the diving board doesn't just make a $2\times$ splash—it packs $4\times$ the impact energy! And it makes zero difference whether you jump off the north side or the south side of the board: the splash size (kinetic energy) is always positive.

---

## AP Exam Traps

### Trap 1: Writing negative kinetic energy for motion in the negative direction
Velocity and momentum are vectors and can be negative. **Kinetic energy is a scalar** and is never negative: $K \ge 0$ always.

### Trap 2: Computing $\Delta K$ as $\frac{1}{2}m(v_f - v_i)^2$
$\Delta K = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2 = \frac{1}{2}m(v_f^2 - v_i^2)$. Never subtract the speeds before squaring! For example, going from $10\ \text{m/s}$ to $20\ \text{m/s}$ gives $20^2 - 10^2 = 300$, NOT $(20 - 10)^2 = 100$.

### Trap 3: Thinking $2\times$ speed means $2\times$ stopping distance
Braking distance scales with $K \propto v^2$. Doubling speed requires **$4\times$** the stopping distance.

---

## Key Formulas

$$K = \frac{1}{2}mv^2 \qquad \Delta K = \frac{1}{2}m(v_f^2 - v_i^2) \qquad K_1 = K_2 \implies \frac{v_2}{v_1} = \sqrt{\frac{m_1}{m_2}}$$

---

## Self-Check Before Practice

1. A $2.0\ \text{kg}$ puck slides south at $-6.0\ \text{m/s}$. What is its kinetic energy?
2. If you triple an object's speed, by what factor does its kinetic energy increase?
3. A $1.0\ \text{kg}$ ball increases speed from $2.0\ \text{m/s}$ to $4.0\ \text{m/s}$. What is $\Delta K$?

> **Answers:**
> 1. **+36 J** ($K = \frac{1}{2}(2.0)(-6.0)^2 = 36\ \text{J}$, always positive)
> 2. **9×** ($3^2 = 9$)
> 3. **+6.0 J** ($\frac{1}{2}(1.0)(4.0^2 - 2.0^2) = 8.0 - 2.0 = 6.0\ \text{J}$)

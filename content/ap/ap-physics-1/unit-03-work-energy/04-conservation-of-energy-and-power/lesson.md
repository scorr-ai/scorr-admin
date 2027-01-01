# Conservation of Energy & Power
**AP Physics 1 — Unit 3: Work, Energy, and Power | College Board Topic 3.4–3.5**

Total energy in the universe is always conserved, but in mechanics we track **mechanical energy** $E = K + U$. When no non-conservative external forces (like friction or a motor) do work on a system, mechanical energy stays constant from start to finish. When friction acts, mechanical energy drops because some of it turns into thermal energy. **Power** measures how fast energy is transferred.

By the end of this lesson you will be able to:
- Solve conservation of mechanical energy problems ($K_i + U_i = K_f + U_f$) on ramps, pendulums, and springs
- Account for friction or external pushes using $K_i + U_i + W_{\text{ext}} = K_f + U_f$
- Interpret energy bar charts for open and closed systems
- Calculate average and instantaneous power using $P_{\text{avg}} = \frac{W}{\Delta t}$ and $P = F_\parallel v$

---

## Conservation of Mechanical Energy

For a closed system with no friction or external pushes ($W_{\text{ext}} = 0$):
$$K_i + U_{g,i} + U_{s,i} = K_f + U_{g,f} + U_{s,f}$$

- **Frictionless ramp**: Starting from rest at height $h$, $mgh = \frac{1}{2}mv^2 \implies v = \sqrt{2gh}$. Notice that **mass $m$ and ramp shape cancel completely**!
- **Block–spring collision**: A block of mass $m$ at speed $v$ compressing a horizontal spring stops when $\frac{1}{2}mv^2 = \frac{1}{2}kx^2$.

---

## Open Systems & Energy Dissipation ($W_{\text{nc}}$)

When kinetic friction or an external force acts:
$$K_i + U_i + W_{\text{ext}} = K_f + U_f$$

- Because kinetic friction opposes motion, $W_f = -f_k d < 0$, so $E_f < E_i$. On an energy bar chart, the "missing" mechanical energy becomes **thermal energy** ($E_{\text{th}} = f_k d$).

---

## Power ($P$)

Power is the **rate** at which work is done or energy is transferred (SI unit: Watt, $1\ \text{W} = 1\ \text{J/s}$):
$$P_{\text{avg}} = \frac{\Delta E}{\Delta t} = \frac{W}{\Delta t} \qquad P_{\text{inst}} = F v \cos\theta$$

---

## Worked Example 1: Ramp With Friction & Energy Bar Chart

**Problem:** A $2.0\ \text{kg}$ sled starts from rest at the top of a $5.0\ \text{m}$ high hill ($g = 10\ \text{m/s}^2$). (a) Find its speed at the bottom if the hill is frictionless. (b) If friction does $-36\ \text{J}$ of work on the way down, find the actual speed at the bottom.

**Solution:**
1. **Frictionless**: $U_i = K_f \implies v = \sqrt{2gh} = \sqrt{2(10)(5.0)} = \sqrt{100} = \mathbf{10\ \text{m/s}}$.
2. **With friction**: Initial energy $U_i = (2.0)(10)(5.0) = 100\ \text{J}$. Subtracting friction work gives:
   $$100 - 36 = \frac{1}{2}(2.0)v_f^2 \implies 64 = v_f^2 \implies v_f = \mathbf{8.0\ \text{m/s}}$$

---

## Worked Example 2: Spring Launch & Motor Power

**Problem:** A $2.0\ \text{kg}$ block on a frictionless track moving at $6.0\ \text{m/s}$ compresses a spring ($k = 200\ \text{N/m}$) to rest. (a) Find the maximum compression $x$. (b) Next, a motor lifts the $2.0\ \text{kg}$ block $5.0\ \text{m}$ upward at constant speed in $2.5\ \text{s}$ ($g = 10\ \text{m/s}^2$). Find the motor's average power.

**Solution:**
1. **Maximum spring compression**:
   $$\frac{1}{2}(2.0)(6.0)^2 = \frac{1}{2}(200)x^2 \implies 36 = 100 x^2 \implies x = \sqrt{0.36} = \mathbf{0.60\ \text{m}}$$
2. **Motor average power**:
   $$W = mgh = (2.0)(10)(5.0) = 100\ \text{J} \implies P_{\text{avg}} = \frac{100\ \text{J}}{2.5\ \text{s}} = \mathbf{40\ \text{W}}$$

---

## Real-World Analogy

Walking up a flight of stairs vs. sprinting up the same stairs requires the **exact same work** ($mgh$) against gravity. Sprinting feels much harder because your muscles must deliver that energy in a fraction of the time—meaning **much higher power** ($P = W/\Delta t$).

---

## AP Exam Traps

### Trap 1: Thinking a heavier block reaches the bottom of a frictionless ramp faster
Mass $m$ cancels in $mgh = \frac{1}{2}mv^2$, so a $1\ \text{kg}$ ball and a $50\ \text{kg}$ crate reach the exact same speed $\sqrt{2gh}$.

### Trap 2: Confusing Work with Power
Same mass lifted to the same height = same work. Shorter time = greater power!

### Trap 3: Forgetting that friction reduces mechanical energy ($E_f = E_i - f_k d$)
Never set $K_i + U_i = K_f + U_f$ when a rough surface or air drag is present—always include $W_f = -f_k d$.

---

## Key Formulas

$$K_i + U_i + W_{\text{ext}} = K_f + U_f \qquad v_{\text{ramp}} = \sqrt{2gh} \qquad P_{\text{avg}} = \frac{W}{\Delta t} \qquad P = Fv\cos\theta$$

---

## Self-Check Before Practice

1. A $4.0\ \text{kg}$ ball falls from rest from height $5.0\ \text{m}$ ($g = 10\ \text{m/s}^2$, no air drag). What is its speed at the bottom?
2. If $120\ \text{J}$ of work is done in $3.0\ \text{s}$, what is the average power?
3. A sled starts with $100\ \text{J}$ of potential energy and arrives at the bottom with $75\ \text{J}$ of kinetic energy. How much energy did friction dissipate?

> **Answers:**
> 1. **10 m/s** ($v = \sqrt{2(10)(5.0)} = 10\ \text{m/s}$)
> 2. **40 W** ($120 / 3.0 = 40\ \text{W}$)
> 3. **25 J** ($100 - 75 = 25\ \text{J}$)

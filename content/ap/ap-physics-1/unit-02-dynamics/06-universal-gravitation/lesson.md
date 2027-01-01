# Universal Gravitation & Orbits
**AP Physics 1 — Unit 2: Force & Translational Dynamics | College Board Topic 2.6**

Gravity is not just a constant $mg$ near Earth's surface. Every pair of masses in the universe pulls on each other with an attractive force that weakens rapidly with distance. That same force keeps satellites, moons, and planets in orbit.

By the end of this lesson you will be able to:
- Apply Newton's Law of Universal Gravitation ($F_g = \frac{G m_1 m_2}{r^2}$) using **center-to-center** distance $r$
- Calculate gravitational field strength $g = \frac{GM}{r^2}$ at any distance from a planet
- Analyze circular orbits by setting gravity equal to centripetal force ($\frac{GMm}{r^2} = \frac{mv^2}{r}$)

---

## Newton's Law of Universal Gravitation

Any two objects with masses $m_1$ and $m_2$, whose centers are separated by distance $r$, attract each other with equal and opposite gravitational forces:

$$F_g = \frac{G m_1 m_2}{r^2}$$

- $G = 6.67 \times 10^{-11}\ \text{N}\cdot\text{m}^2/\text{kg}^2$ is the universal gravitational constant.
- $r$ is measured **center-to-center**, never surface-to-surface! For a satellite at altitude $h$ above a planet of radius $R$, $r = R + h$.
- Because $F_g \propto \frac{1}{r^2}$ (an **inverse-square law**), doubling the center-to-center distance reduces the force to $\frac{1}{4}$ of its original value.

---

## Gravitational Field Strength ($g$)

The gravitational field strength $g$ at a distance $r$ from the center of a planet of mass $M$ is the gravitational force per unit mass acting on a test object:

$$g = \frac{F_g}{m} = \frac{GM}{r^2}$$

- Notice that $g$ depends only on the **source planet's mass $M$** and the **distance $r$** from its center — never on the falling object's mass $m$.
- Near Earth's surface ($r \approx R_E$), $g \approx 9.8\ \text{m/s}^2$. At $r = 2R_E$, $g$ drops by a factor of $2^2 = 4$, to $\approx 2.45\ \text{m/s}^2$.

---

## Circular Orbits

For a satellite of mass $m$ in a circular orbit of radius $r$ around a central body of mass $M$, gravity provides the entire inward centripetal force:

$$\frac{GMm}{r^2} = \frac{mv^2}{r} \implies v_{\text{orbit}} = \sqrt{\frac{GM}{r}}$$

- **Satellite mass cancels!** A $50\ \text{kg}$ probe and a $5000\ \text{kg}$ space station at the same orbital radius $r$ travel at the exact same orbital speed.
- Higher orbit (larger $r$) means **slower** orbital speed ($v \propto r^{-1/2}$) and a **longer** orbital period.

---

## Worked Example

**Problem:** A communications satellite orbits at an altitude $h = R_E$ above Earth's surface (so $r = 2R_E$). Given $g_0 = 9.8\ \text{m/s}^2$ at Earth's surface, find the gravitational field strength $g$ at the satellite's orbit.

**Solution:**
1. Find the center-to-center distance: $r = R_E + h = R_E + R_E = 2R_E$.
2. Use the inverse-square relation $g \propto \frac{1}{r^2}$:
   $$\frac{g}{g_0} = \left(\frac{R_E}{2R_E}\right)^2 = \frac{1}{4}$$
3. Multiply: $g = \frac{9.8}{4} = \mathbf{2.45\ \text{m/s}^2}$.

---

## AP Exam Traps

### Trap 1: Using altitude $h$ instead of $R + h$
On FRQs and MCQs, students often plug altitude $h$ directly into $r$. Always add the planet's radius $R$!

### Trap 2: Thinking astronauts in orbit experience "zero gravity"
At the International Space Station ($h \approx 400\ \text{km}$), $g$ is still about $8.7\ \text{m/s}^2$ ($\sim 89\%$ of surface gravity). Astronauts float because both they and the station are in continuous **free fall** around Earth.

### Trap 3: Thinking heavier satellites orbit faster or slower
Because $m$ cancels in $\frac{GMm}{r^2} = \frac{mv^2}{r}$, orbital speed $v = \sqrt{GM/r}$ is independent of the orbiting object's mass.

# Newton's First & Second Laws
**AP Physics 1 — Unit 2: Force & Translational Dynamics | College Board Topic 2.D**

Newton's First and Second Laws are the core engine of dynamics: they connect the **net external force** acting on an object to its **acceleration** — and tell you what happens when forces balance.

By the end of this lesson you will be able to:
- Apply Newton's First Law (equilibrium: $\sum \vec{F} = 0 \iff \vec{a} = 0$)
- Apply Newton's Second Law ($\vec{a} = \frac{\sum \vec{F}}{m}$) separately along perpendicular $x$ and $y$ axes
- Solve elevator ("apparent weight") problems
- Solve multi-object connected-block and Atwood machine problems

---

## Newton's First Law (Inertia)

An object maintains a **constant velocity** (including remaining at rest) unless acted upon by a **nonzero net external force**.

- **Equilibrium** means $\sum F_x = 0$ and $\sum F_y = 0$.
- Moving at **constant velocity** ($v \ne 0, a = 0$) is *also* equilibrium! You do **not** need a net force to keep an object moving at constant velocity.
- **Inertia** is an object's resistance to changes in velocity, measured by its **inertial mass ($m$)**.

---

## Newton's Second Law

$$\vec{a} = \frac{\sum \vec{F}}{m} \qquad \text{or} \qquad \sum \vec{F} = m\vec{a}$$

Always apply Newton's Second Law **component-by-component**:
$$\sum F_x = m a_x \qquad \sum F_y = m a_y$$

- Acceleration is **directly proportional** to net force ($a \propto F_{\text{net}}$) and **inversely proportional** to mass ($a \propto \frac{1}{m}$).
- $\vec{a}$ always points in the **same direction** as $\sum \vec{F}$ (not necessarily the direction of $\vec{v}$!).

---

## Worked Example 1: Elevator Apparent Weight

**Problem:** A $60\ \text{kg}$ student stands on a bathroom scale inside an elevator ($g = 10\ \text{m/s}^2$). What does the scale read when the elevator accelerates (a) upward at $2.0\ \text{m/s}^2$ and (b) downward at $2.0\ \text{m/s}^2$?

A bathroom scale reads the **normal force $F_N$** it exerts on the student.

- **(a) Accelerating upward** (upward positive):
  $$F_N - mg = ma \implies F_N = m(g + a) = 60(10 + 2.0) = \mathbf{720\ \text{N}}$$
- **(b) Accelerating downward** ($a_y = -2.0\ \text{m/s}^2$):
  $$F_N - mg = m(-a) \implies F_N = m(g - a) = 60(10 - 2.0) = \mathbf{480\ \text{N}}$$

---

## Worked Example 2: Atwood Machine

**Problem:** A $3.0\ \text{kg}$ block ($m_1$) and a $5.0\ \text{kg}$ block ($m_2$) hang from a light string over a frictionless pulley ($g = 10\ \text{m/s}^2$). Find the acceleration and tension.

1. **System approach** (both blocks together — tension is internal!):
   - Net driving force: $F_{\text{net}} = m_2 g - m_1 g = (5.0 - 3.0)(10) = 20\ \text{N}$
   - Total mass: $m_{\text{total}} = 3.0 + 5.0 = 8.0\ \text{kg}$
   - $a = \frac{20}{8.0} = \mathbf{2.5\ \text{m/s}^2}$
2. **Isolate the $3.0\ \text{kg}$ block** (accelerating upward):
   $$T - m_1 g = m_1 a \implies T = 3.0(10) + 3.0(2.5) = \mathbf{37.5\ \text{N}}$$

---

## Real-World Analogy

Think about riding an elevator in a tall building. The moment the elevator **starts** going up, your knees feel heavy — the floor is pushing up harder than your weight ($F_N > mg$) to accelerate you upward. Once it cruises at **constant speed** between floors, you feel completely normal ($F_N = mg$, equilibrium!). Then as it **slows down** near the top, you feel light for a second because your acceleration is downward ($F_N < mg$).

---

## AP Exam Traps

### Trap 1: Setting $T = m_{\text{hanging}} g$ in a modified Atwood machine
If the hanging block is accelerating downward, the net force on it must point downward: $m_{\text{hanging}} g - T = m_{\text{hanging}} a > 0$, so **$T < m_{\text{hanging}} g$**!

### Trap 2: Confusing direction of velocity with direction of acceleration
If an elevator is moving **upward** while **slowing down**, its acceleration is **downward** ($F_N < mg$). Always check whether the object is speeding up or slowing down!

### Trap 3: Dropping a mass from $m_{\text{total}}$
When using the system shortcut $a = \frac{F_{\text{net}}}{m_{\text{total}}}$, include **every** object that accelerates (both the table block and the hanging block).

---

## Key Formulas

$$\sum F_x = m a_x \qquad \sum F_y = m a_y \qquad a_{\text{Atwood}} = \frac{(m_2 - m_1)g}{m_1 + m_2}$$

---

## Self-Check Before Practice

1. A puck glides across frictionless ice at a constant $15\ \text{m/s}$. What is the net horizontal force on it?
2. An elevator moves downward and slows down to a stop. Is the scale reading greater than, equal to, or less than $mg$?
3. In a modified Atwood machine ($4.0\ \text{kg}$ on a frictionless table, $1.0\ \text{kg}$ hanging, $g = 10\ \text{m/s}^2$), what is the acceleration?

> **Answers:**
> 1. **0 N** (constant velocity means zero acceleration)
> 2. **Greater than $mg$** (moving downward and slowing down = upward acceleration, so $F_N > mg$)
> 3. $a = \frac{10\ \text{N}}{4.0 + 1.0\ \text{kg}} = 2.0\ \text{m/s}^2$

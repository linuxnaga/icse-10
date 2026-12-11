import type { Subject } from "../types";

export const physics: Subject = {
  id: "physics",
  name: "Physics",
  short: "PHY",
  group: "II",
  color: "#38BDF8",
  icon: "Atom",
  tagline: "Forces, energy & electrons",
  upcoming: [
    "Machines",
    "Refraction of Light at Plane Surfaces",
    "Refraction through a Lens",
    "Spectrum",
    "Sound",
    "Electrical Power & Household Circuits",
    "Electromagnetism",
    "Calorimetry",
    "Radioactivity",
  ],
  chapters: [
    // ───────────────────────── FORCE ─────────────────────────
    {
      id: "force",
      title: "Force",
      summary: "Moment of force, couple, equilibrium, centre of gravity & circular motion",
      badge: { id: "torque-titan", name: "Torque Titan", desc: "Defeated the Force boss", icon: "RotateCw" },
      concept: [
        {
          heading: "Turning effect — Moment of Force",
          points: [
            "Moment of force (torque) = Force × perpendicular distance of its line of action from the pivot.",
            "It is a vector. By convention anticlockwise moment is positive, clockwise is negative.",
            "Turning effect increases with (i) magnitude of force and (ii) perpendicular distance from pivot — that's why door handles are placed far from hinges.",
          ],
          formulas: ["τ = F × d", "SI: N m   |   CGS: dyne cm", "1 N m = 10⁷ dyne cm"],
          tip: "Always use the PERPENDICULAR distance. If the force passes through the pivot, moment = 0.",
        },
        {
          heading: "Couple",
          points: [
            "Two equal and opposite parallel forces NOT acting along the same line form a couple.",
            "A couple produces only rotation, never translation (net force = 0).",
            "Examples: turning a steering wheel, tap, key in a lock, winding a watch.",
          ],
          formulas: ["Moment of couple = F × couple arm (⊥ distance between the two forces)"],
        },
        {
          heading: "Equilibrium & Principle of Moments",
          points: [
            "Static equilibrium: body stays at rest (e.g., book on a table). Dynamic equilibrium: body moves with uniform velocity or rotates uniformly (e.g., raindrop at terminal velocity).",
            "Conditions: (1) resultant force = 0, (2) resultant moment about any point = 0.",
            "Principle of moments: sum of anticlockwise moments = sum of clockwise moments. Beam balance works on this.",
          ],
          formulas: ["Σ anticlockwise moments = Σ clockwise moments"],
          tip: "In metre-rule problems the rule's own weight acts at its centre of gravity (50 cm mark if uniform).",
        },
        {
          heading: "Centre of Gravity",
          points: [
            "Point through which the entire weight of a body acts, whatever its orientation.",
            "Uniform rod → mid-point; circular disc → centre; ring → centre (outside the material!); triangular lamina → centroid (meeting point of medians).",
            "C.G. of an irregular lamina is found by the plumb-line method.",
          ],
        },
        {
          heading: "Uniform Circular Motion",
          points: [
            "Speed is constant but direction changes continuously ⇒ velocity changes ⇒ motion is accelerated.",
            "Centripetal force acts towards the centre and keeps the body in the circle (e.g., tension in string, gravity for satellites).",
            "Centrifugal force is NOT a real force — it is a fictitious force observed in the rotating frame, acting away from the centre.",
          ],
        },
      ],
      flashcards: [
        { front: "SI unit of moment of force", back: "Newton metre (N m)" },
        { front: "1 N m = ? dyne cm", back: "10⁷ dyne cm" },
        { front: "What is a couple?", back: "Two equal, opposite, parallel forces not along the same line — produces rotation only." },
        { front: "Principle of moments", back: "In equilibrium, sum of anticlockwise moments = sum of clockwise moments." },
        { front: "C.G. of a uniform ring", back: "At its centre — a point outside the material of the ring." },
        { front: "Why is uniform circular motion accelerated?", back: "Direction of velocity changes at every point, even though speed is constant." },
        { front: "Is centrifugal force real?", back: "No — it is a fictitious force, felt only in a rotating frame of reference." },
        { front: "Two conditions for equilibrium", back: "Resultant force = 0 and resultant moment = 0." },
      ],
      quiz: [
        {
          id: "phy-f-q1", type: "Numerical", d: "easy",
          q: "A force of 10 N acts perpendicular to a spanner at a distance of 0.5 m from the nut. The moment of force is:",
          o: ["20 N m", "5 N m", "10.5 N m", "2 N m"], a: 1,
          e: ["τ = F × d", "τ = 10 N × 0.5 m", "τ = 5 N m"],
        },
        {
          id: "phy-f-q2", type: "MCQ", d: "easy",
          q: "Which of the following is an example of a couple?",
          o: ["Pushing a door at its handle", "Turning a car's steering wheel with both hands", "Lifting a bucket", "Kicking a football"], a: 1,
          e: ["A couple needs two equal, opposite, parallel forces not along the same line.", "Both hands on the steering wheel apply exactly such a pair.", "The others involve a single force (or a net force)."],
        },
        {
          id: "phy-f-q3", type: "Numerical", d: "medium",
          q: "A uniform metre rule is pivoted at its 50 cm mark. A 20 g mass hangs at the 10 cm mark. Where must a 40 g mass be hung to balance it?",
          o: ["70 cm mark", "80 cm mark", "60 cm mark", "90 cm mark"], a: 0,
          e: ["Rule's weight acts at the pivot, so its moment is 0.", "Anticlockwise moment = 20 g × (50 − 10) cm = 800 g cm.", "Clockwise: 40 g × d = 800 ⇒ d = 20 cm.", "Position = 50 + 20 = 70 cm mark."],
        },
        {
          id: "phy-f-q4", type: "Assertion-Reason", d: "medium",
          q: "Assertion (A): A body moving in a circle with constant speed is accelerated.\nReason (R): The direction of velocity of the body keeps changing.",
          o: ["Both A and R are true and R is the correct explanation of A", "Both A and R are true but R is not the correct explanation of A", "A is true but R is false", "A is false but R is true"], a: 0,
          e: ["Acceleration = rate of change of velocity (a vector).", "In circular motion the direction of velocity changes continuously ⇒ velocity changes.", "So A is true, and R is exactly why."],
        },
        {
          id: "phy-f-q5", type: "Competency", d: "medium",
          q: "Riya finds it hard to open a heavy door by pushing near the hinges, but easy when she pushes at the handle. Which change explains this?",
          o: ["Force decreases near the handle", "Perpendicular distance from the axis increases at the handle", "Friction at the hinge disappears", "The door's C.G. shifts"], a: 1,
          e: ["Turning effect τ = F × d.", "At the handle, d (from the hinge line) is maximum.", "So a smaller force gives the same moment."],
        },
        {
          id: "phy-f-q6", type: "MCQ", d: "easy",
          q: "The centre of gravity of a triangular lamina lies at the:",
          o: ["Orthocentre", "Incentre", "Point of intersection of its medians", "Mid-point of the base"], a: 2,
          e: ["For a uniform triangular lamina, weight is evenly distributed.", "The C.G. is the centroid — where the three medians meet."],
        },
      ],
      boss: [
        {
          id: "phy-f-b1", type: "Numerical", d: "hard",
          q: "A uniform metre rule balances horizontally on a knife edge at the 40 cm mark when a 20 g mass is suspended at the 10 cm mark. The mass of the rule is:",
          o: ["40 g", "60 g", "30 g", "80 g"], a: 1,
          e: ["Rule's weight M acts at its C.G. = 50 cm mark (10 cm right of pivot).", "Anticlockwise: 20 × (40 − 10) = 600 g cm.", "Clockwise: M × (50 − 40) = 10M.", "10M = 600 ⇒ M = 60 g."],
        },
        {
          id: "phy-f-b2", type: "Numerical", d: "medium",
          q: "Two forces of 5 N each act in opposite directions on a wheel, their lines of action 0.4 m apart. The moment of the couple is:",
          o: ["10 N m", "2 N m", "1.25 N m", "0.2 N m"], a: 1,
          e: ["Moment of couple = F × couple arm.", "= 5 N × 0.4 m = 2 N m."],
        },
        {
          id: "phy-f-b3", type: "Numerical", d: "easy",
          q: "Convert a moment of 2 N m into CGS units.",
          o: ["2 × 10⁵ dyne cm", "2 × 10⁷ dyne cm", "2 × 10² dyne cm", "2 × 10⁹ dyne cm"], a: 1,
          e: ["1 N = 10⁵ dyne and 1 m = 10² cm.", "1 N m = 10⁷ dyne cm.", "2 N m = 2 × 10⁷ dyne cm."],
        },
        {
          id: "phy-f-b4", type: "MCQ", d: "medium",
          q: "A raindrop falling with constant (terminal) velocity is in:",
          o: ["Static equilibrium", "Dynamic equilibrium", "Not in equilibrium", "Rotational equilibrium only"], a: 1,
          e: ["Weight is balanced by upward air resistance + buoyancy ⇒ net force = 0.", "It is moving, with uniform velocity ⇒ dynamic equilibrium."],
        },
        {
          id: "phy-f-b5", type: "Competency", d: "hard",
          q: "A stone tied to a string is whirled in a horizontal circle. The string suddenly breaks. The stone will move:",
          o: ["Radially outward", "Towards the centre", "Along the tangent at that point", "In a spiral"], a: 2,
          e: ["Once the string breaks, centripetal force (tension) vanishes.", "By inertia of direction, the stone continues along its velocity at that instant.", "Velocity in circular motion is tangential ⇒ it flies off along the tangent."],
        },
        {
          id: "phy-f-b6", type: "MCQ", d: "hard",
          q: "Which statement about the C.G. of a body is FALSE?",
          o: ["It may lie outside the material of the body", "Its position depends on the shape of the body", "It always lies at the geometric centre of the body", "The weight of the body acts through it"], a: 2,
          e: ["C.G. coincides with the geometric centre only for uniform, symmetric bodies.", "For irregular or non-uniform bodies it shifts towards the heavier part.", "So 'always at the geometric centre' is false."],
        },
      ],
    },

    // ───────────────────────── WORK, ENERGY & POWER ─────────────────────────
    {
      id: "work-energy-power",
      title: "Work, Energy & Power",
      summary: "Work, power, kinetic & potential energy, conservation of energy",
      badge: { id: "energy-ace", name: "Energy Ace", desc: "Defeated the Work–Energy–Power boss", icon: "Zap" },
      concept: [
        {
          heading: "Work",
          points: [
            "Work is done when a force produces displacement. It is a scalar.",
            "When θ = 90° (e.g., centripetal force, carrying a bag horizontally), work done is ZERO.",
            "Work done against gravity in lifting a body = mgh.",
          ],
          formulas: ["W = F s cos θ", "SI: joule (J)  |  CGS: erg", "1 J = 10⁷ erg"],
        },
        {
          heading: "Power",
          points: [
            "Power is the rate of doing work. It depends on time; work does not.",
            "Commercial unit of ENERGY is kilowatt hour (kWh) — not of power!",
          ],
          formulas: ["P = W / t = F × v", "1 HP = 746 W", "1 kWh = 3.6 × 10⁶ J", "1 eV = 1.6 × 10⁻¹⁹ J"],
          tip: "kWh is energy, HP is power — examiners love this trap.",
        },
        {
          heading: "Mechanical Energy",
          points: [
            "Kinetic energy: energy due to motion. Potential energy: energy due to position or configuration (e.g., compressed spring).",
            "If velocity is doubled, KE becomes 4 times. If momentum is doubled (same mass), KE also becomes 4 times.",
            "Work–energy theorem: work done by a force = change in kinetic energy.",
          ],
          formulas: ["KE = ½ m v²", "KE = p² / 2m", "PE = m g h"],
        },
        {
          heading: "Conservation of Mechanical Energy",
          points: [
            "Energy can neither be created nor destroyed; it only changes form.",
            "For a freely falling body (no air resistance): PE + KE = constant at every point.",
            "At the top: all PE. Just before ground: all KE. At half height: KE = PE.",
          ],
          formulas: ["v = √(2gh) on reaching ground"],
        },
        {
          heading: "Energy Conversions to remember",
          points: [
            "Hydroelectric plant: PE of water → KE → electrical energy.",
            "Electric bulb: electrical → light + heat. Microphone: sound → electrical. Loudspeaker: electrical → sound.",
            "Photosynthesis: light → chemical energy. Cell: chemical → electrical.",
          ],
        },
      ],
      flashcards: [
        { front: "1 J = ? erg", back: "10⁷ erg" },
        { front: "1 kWh = ? J", back: "3.6 × 10⁶ J (unit of ENERGY)" },
        { front: "1 HP = ? W", back: "746 W" },
        { front: "Work done by centripetal force", back: "Zero — force ⊥ displacement (θ = 90°)." },
        { front: "Relation between KE and momentum", back: "KE = p² / 2m" },
        { front: "Velocity doubled → KE?", back: "Becomes 4 times (KE ∝ v²)." },
        { front: "Work–energy theorem", back: "Work done on a body = change in its kinetic energy." },
        { front: "Energy change in a loudspeaker", back: "Electrical energy → sound energy" },
      ],
      quiz: [
        {
          id: "phy-w-q1", type: "Numerical", d: "easy",
          q: "A body of mass 2 kg moves with a velocity of 3 m/s. Its kinetic energy is:",
          o: ["6 J", "9 J", "18 J", "3 J"], a: 1,
          e: ["KE = ½ m v²", "= ½ × 2 × 3²", "= 9 J"],
        },
        {
          id: "phy-w-q2", type: "Numerical", d: "easy",
          q: "A 5 kg box is raised vertically by 4 m. Taking g = 10 m s⁻², the gain in potential energy is:",
          o: ["20 J", "200 J", "50 J", "2000 J"], a: 1,
          e: ["PE = m g h", "= 5 × 10 × 4", "= 200 J"],
        },
        {
          id: "phy-w-q3", type: "MCQ", d: "medium",
          q: "A satellite revolves around the Earth in a circular orbit. The work done by the gravitational force on it is:",
          o: ["Positive", "Negative", "Zero", "Infinite"], a: 2,
          e: ["Gravity acts towards the centre (centripetal).", "Displacement is along the tangent ⇒ θ = 90°.", "W = F s cos 90° = 0."],
        },
        {
          id: "phy-w-q4", type: "Numerical", d: "medium",
          q: "A pump lifts 500 kg of water to a tank 10 m high in 20 s (g = 10 m s⁻²). Its power is:",
          o: ["250 W", "2500 W", "25000 W", "5000 W"], a: 1,
          e: ["Work = m g h = 500 × 10 × 10 = 50 000 J.", "Power = W / t = 50 000 / 20.", "= 2500 W (2.5 kW)."],
        },
        {
          id: "phy-w-q5", type: "Assertion-Reason", d: "medium",
          q: "Assertion (A): kilowatt hour is the unit of power.\nReason (R): 1 kWh = 3.6 × 10⁶ J.",
          o: ["Both A and R are true and R explains A", "Both A and R are true but R does not explain A", "A is true but R is false", "A is false but R is true"], a: 3,
          e: ["kWh = kW × h = (power × time) ⇒ unit of ENERGY.", "So A is false.", "1 kWh = 1000 W × 3600 s = 3.6 × 10⁶ J ⇒ R is true."],
        },
        {
          id: "phy-w-q6", type: "Competency", d: "medium",
          q: "In a hydroelectric power station, the correct sequence of energy changes is:",
          o: ["KE → PE → Electrical", "PE → KE → Electrical", "Chemical → KE → Electrical", "Electrical → KE → PE"], a: 1,
          e: ["Water stored at height in a dam has potential energy.", "As it falls, PE converts to kinetic energy, rotating the turbine.", "The generator converts this into electrical energy."],
        },
      ],
      boss: [
        {
          id: "phy-w-b1", type: "Numerical", d: "hard",
          q: "A 1 kg ball is dropped from a height of 20 m. Its speed just before hitting the ground is (g = 10 m s⁻², ignore air resistance):",
          o: ["10 m/s", "20 m/s", "40 m/s", "200 m/s"], a: 1,
          e: ["Loss in PE = gain in KE: m g h = ½ m v².", "v = √(2gh) = √(2 × 10 × 20) = √400.", "v = 20 m/s (mass doesn't matter!)."],
        },
        {
          id: "phy-w-b2", type: "MCQ", d: "medium",
          q: "If the momentum of a body is doubled (mass constant), its kinetic energy becomes:",
          o: ["Doubled", "Halved", "Four times", "Unchanged"], a: 2,
          e: ["KE = p² / 2m.", "p → 2p ⇒ KE → (2p)² / 2m = 4 × KE."],
        },
        {
          id: "phy-w-b3", type: "Numerical", d: "medium",
          q: "A 100 W bulb glows for 5 hours a day. Energy consumed in one day is:",
          o: ["500 kWh", "0.5 kWh", "5 kWh", "0.05 kWh"], a: 1,
          e: ["Energy = Power × time.", "= 0.1 kW × 5 h.", "= 0.5 kWh."],
        },
        {
          id: "phy-w-b4", type: "Numerical", d: "hard",
          q: "A body of mass 2 kg falls freely from 10 m. At what height above the ground are its KE and PE equal?",
          o: ["2.5 m", "5 m", "7.5 m", "10 m"], a: 1,
          e: ["Total mechanical energy = m g H (constant).", "KE = PE ⇒ each = ½ m g H.", "m g h = ½ m g H ⇒ h = H/2 = 5 m."],
        },
        {
          id: "phy-w-b5", type: "MCQ", d: "easy",
          q: "A coolie carrying a load on his head walks on a level platform. Work done by him against gravity is:",
          o: ["Maximum", "Zero", "Negative", "Equal to mgh"], a: 1,
          e: ["Gravity (and his upward force) act vertically.", "Displacement is horizontal ⇒ θ = 90°.", "W = F s cos 90° = 0."],
        },
        {
          id: "phy-w-b6", type: "Numerical", d: "hard",
          q: "A force of 50 N moves a body by 4 m along a direction making 60° with the force. Work done is:",
          o: ["200 J", "100 J", "173 J", "50 J"], a: 1,
          e: ["W = F s cos θ.", "= 50 × 4 × cos 60° = 200 × 0.5.", "= 100 J."],
        },
      ],
    },

    // ───────────────────────── CURRENT ELECTRICITY ─────────────────────────
    {
      id: "current-electricity",
      title: "Current Electricity",
      summary: "Ohm's law, resistance, resistivity, series–parallel, e.m.f. & internal resistance",
      badge: { id: "ohm-overlord", name: "Ohm Overlord", desc: "Defeated the Current Electricity boss", icon: "BatteryCharging" },
      concept: [
        {
          heading: "Current, p.d. & Ohm's Law",
          points: [
            "Current is the rate of flow of charge. Potential difference is work done per unit charge.",
            "Ohm's law: at constant temperature and physical conditions, current through a conductor ∝ p.d. across it.",
            "Ohmic conductors give a straight-line V–I graph (e.g., metal wires). Non-ohmic: diode, LED, filament bulb, electrolytes.",
          ],
          formulas: ["I = Q / t", "V = W / Q", "V = I R"],
        },
        {
          heading: "Resistance & Resistivity",
          points: [
            "R depends on length (∝ l), area of cross-section (∝ 1/A), material and temperature.",
            "Resistivity (specific resistance) ρ depends only on material and temperature — NOT on dimensions.",
            "Resistance of metals increases with temperature; of semiconductors it decreases.",
            "Wire stretched to double length (volume constant): area halves ⇒ R becomes 4×.",
          ],
          formulas: ["R = ρ l / A", "Unit of ρ: ohm metre (Ω m)"],
        },
        {
          heading: "Combination of Resistors",
          points: [
            "Series: same current through each; total resistance is MORE than the largest.",
            "Parallel: same p.d. across each; total resistance is LESS than the smallest.",
            "Household appliances are connected in parallel.",
          ],
          formulas: ["Series: Rₛ = R₁ + R₂ + …", "Parallel: 1/Rₚ = 1/R₁ + 1/R₂ + …"],
        },
        {
          heading: "E.m.f., Terminal Voltage & Internal Resistance",
          points: [
            "e.m.f. (ε) = p.d. across the cell terminals when NO current is drawn.",
            "Terminal voltage (V) is less than e.m.f. when current flows, due to the cell's internal resistance r.",
          ],
          formulas: ["I = ε / (R + r)", "V = ε − I r = I R"],
        },
        {
          heading: "Electrical Energy & Power",
          points: [
            "Energy consumed is billed in kWh ('units').",
            "Rating '100 W, 220 V' lets you find the resistance and safe current of an appliance.",
          ],
          formulas: ["W = V I t = I² R t = V² t / R", "P = V I = I² R = V² / R"],
        },
      ],
      flashcards: [
        { front: "State Ohm's law", back: "At constant temperature, I ∝ V across a conductor (V = IR)." },
        { front: "SI unit of resistivity", back: "Ohm metre (Ω m)" },
        { front: "Resistivity depends on…", back: "Material and temperature only (not length or area)." },
        { front: "Wire stretched to 2× length — R?", back: "Becomes 4 times (l doubles, A halves)." },
        { front: "Two examples of non-ohmic devices", back: "Semiconductor diode, LED (also filament lamp, electrolytes)." },
        { front: "Terminal voltage formula", back: "V = ε − I r" },
        { front: "Why are home appliances in parallel?", back: "Each gets full mains voltage and can be switched independently." },
        { front: "Power in terms of V and R", back: "P = V² / R" },
      ],
      quiz: [
        {
          id: "phy-e-q1", type: "Numerical", d: "easy",
          q: "Resistors of 2 Ω and 3 Ω are connected in series to a 10 V battery (negligible internal resistance). Current in the circuit is:",
          o: ["5 A", "2 A", "0.5 A", "3.3 A"], a: 1,
          e: ["Series: Rₛ = 2 + 3 = 5 Ω.", "I = V / R = 10 / 5.", "I = 2 A."],
        },
        {
          id: "phy-e-q2", type: "Numerical", d: "easy",
          q: "Two 6 Ω resistors are connected in parallel. Their equivalent resistance is:",
          o: ["12 Ω", "6 Ω", "3 Ω", "1.5 Ω"], a: 2,
          e: ["1/Rₚ = 1/6 + 1/6 = 2/6.", "Rₚ = 3 Ω."],
        },
        {
          id: "phy-e-q3", type: "MCQ", d: "medium",
          q: "A wire is stretched to double its length. Its resistivity:",
          o: ["Doubles", "Becomes four times", "Halves", "Remains the same"], a: 3,
          e: ["Resistivity is a property of the material (and temperature).", "Changing dimensions changes R, not ρ."],
        },
        {
          id: "phy-e-q4", type: "Numerical", d: "medium",
          q: "A cell of e.m.f. 2 V and internal resistance 0.5 Ω is connected to a 3.5 Ω resistor. The terminal voltage is:",
          o: ["2 V", "1.75 V", "0.25 V", "1.5 V"], a: 1,
          e: ["I = ε / (R + r) = 2 / (3.5 + 0.5) = 0.5 A.", "V = I R = 0.5 × 3.5.", "V = 1.75 V."],
        },
        {
          id: "phy-e-q5", type: "Competency", d: "medium",
          q: "Arjun plots V against I for a filament bulb and gets a curve bending towards the V-axis. This shows the bulb:",
          o: ["Obeys Ohm's law", "Has resistance increasing with temperature", "Has resistance decreasing with current", "Is a superconductor"], a: 1,
          e: ["A curved V–I graph ⇒ non-ohmic.", "Slope V/I = R increases as current rises.", "The filament heats up and metals' resistance rises with temperature."],
        },
        {
          id: "phy-e-q6", type: "Assertion-Reason", d: "medium",
          q: "Assertion (A): The equivalent resistance of resistors in parallel is less than the smallest individual resistance.\nReason (R): In parallel, the current has more paths to flow.",
          o: ["Both A and R are true and R explains A", "Both A and R are true but R does not explain A", "A is true but R is false", "A is false but R is true"], a: 0,
          e: ["Adding parallel paths effectively increases the cross-sectional area for current.", "More area ⇒ less resistance ⇒ Rₚ < smallest R.", "So R correctly explains A."],
        },
      ],
      boss: [
        {
          id: "phy-e-b1", type: "Numerical", d: "hard",
          q: "A bulb is rated 100 W, 220 V. Its resistance when glowing is:",
          o: ["2.2 Ω", "484 Ω", "220 Ω", "48.4 Ω"], a: 1,
          e: ["P = V² / R ⇒ R = V² / P.", "R = 220² / 100 = 48 400 / 100.", "R = 484 Ω."],
        },
        {
          id: "phy-e-b2", type: "Numerical", d: "hard",
          q: "A wire of resistance 4 Ω is stretched uniformly to twice its length. Its new resistance is:",
          o: ["8 Ω", "2 Ω", "16 Ω", "4 Ω"], a: 2,
          e: ["Volume constant: l → 2l, A → A/2.", "R = ρ l / A ⇒ R' = ρ (2l) / (A/2) = 4R.", "R' = 16 Ω."],
        },
        {
          id: "phy-e-b3", type: "Numerical", d: "medium",
          q: "A 3 Ω and a 6 Ω resistor in parallel are connected in series with a 4 Ω resistor. Total resistance:",
          o: ["13 Ω", "6 Ω", "2 Ω", "9 Ω"], a: 1,
          e: ["Parallel: Rₚ = (3 × 6)/(3 + 6) = 2 Ω.", "Series with 4 Ω: 2 + 4.", "= 6 Ω."],
        },
        {
          id: "phy-e-b4", type: "Numerical", d: "medium",
          q: "A current of 0.5 A flows through a conductor for 2 minutes. Charge passed is:",
          o: ["1 C", "60 C", "120 C", "240 C"], a: 1,
          e: ["Q = I t.", "t = 2 min = 120 s.", "Q = 0.5 × 120 = 60 C."],
        },
        {
          id: "phy-e-b5", type: "MCQ", d: "easy",
          q: "The SI unit of potential difference is:",
          o: ["Ampere", "Ohm", "Volt", "Coulomb"], a: 2,
          e: ["V = W / Q ⇒ joule per coulomb.", "1 J C⁻¹ = 1 volt."],
        },
        {
          id: "phy-e-b6", type: "Competency", d: "hard",
          q: "When a cell is short-circuited, the current drawn is very large. This current is limited only by:",
          o: ["The e.m.f. of the cell", "The internal resistance of the cell", "The connecting wire's length", "The terminal voltage"], a: 1,
          e: ["Short circuit ⇒ external R ≈ 0.", "I = ε / (R + r) ≈ ε / r.", "So only internal resistance limits the current."],
        },
      ],
    },
  ],
};

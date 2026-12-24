import type { UnitModule } from "./types";
import { FirstLawLab, GasLawsLab, MaxwellLab } from "@/kelvin/components/labs/labs-unit2";

export const unit2: UnitModule = {
  unit: {
    id: "u2",
    num: 2,
    title: "Gases",
    blurb:
      "A gas is the simplest matter there is: particles that fly, collide and otherwise ignore each other. From that picture alone come the gas laws, the meaning of temperature, the spread of molecular speeds, and the first law of thermodynamics, which you will walk around a p–V diagram step by step.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "gas-laws",
      unitId: "u2",
      title: "The Gas Laws",
      subtitle:
        "Pressure as a hail of collisions, the laws of Boyle, Charles and Gay-Lussac, their union in p·V = n·R·T, and where real gases stop obeying it.",
      buildsOn: ["temperature"],
      seeAlso: [
        { course: "catalyst", slug: "gas-laws", label: { en: "Catalyst: Gases & the Ideal Gas Law", de: "Catalyst: Gase & das ideale Gasgesetz" } },
        { course: "nimbus", slug: "air-and-pressure", label: { en: "Nimbus: Air and Pressure", de: "Nimbus: Luft und Luftdruck" } },
      ],
      Theory: () => (
        <>
          <h2>Pressure is counted, not assumed</h2>
          <p>
            A gas presses on the walls of its container because its particles hit them. Each
            particle that bounces off a wall reverses part of its momentum, and the wall feels a
            tiny push. There are so many pushes per second that they blur into a steady force.
            <strong> Pressure</strong> is that force per area, measured in pascals (1 Pa = 1 N/m²;
            normal air pressure is 101,325 Pa, about 1 bar).
          </p>
          <p>
            Everything in this lesson follows from asking what changes the number and the violence
            of those hits. Catalyst introduces the gas law from the chemist’s side; here the lab
            measures the pressure from the impacts themselves, so that the law is a result, not an
            input.
          </p>

          <h2>Three experiments, three laws</h2>
          <ul>
            <li>
              <strong>Boyle’s law</strong> (Robert Boyle, 1662): at constant temperature, halve the
              volume and the pressure doubles. The same particles hit a smaller wall area more
              often. <em>p · V = constant</em>.
            </li>
            <li>
              <strong>Charles’s law</strong> (Jacques Charles, 1780s; published by Gay-Lussac in
              1802): at constant pressure, the volume grows in proportion to the absolute
              temperature. <em>V / T = constant</em>. A balloon taken from a warm room into the
              frost shrinks.
            </li>
            <li>
              <strong>Gay-Lussac’s law</strong> (also credited to Amontons): at constant volume, the
              pressure grows in proportion to the absolute temperature. <em>p / T = constant</em>.
              This is the gas thermometer of unit 0, and the reason a spray can must not go into a
              fire.
            </li>
          </ul>
          <p>
            All three need the temperature in <strong>kelvin</strong>. A gas warmed from 10 °C to
            20 °C has not doubled anything; it has gone from 283 K to 293 K, a rise of 3.5 %.
          </p>

          <h2>One law</h2>
          <div className="formula">
            p · V = n · R · T &nbsp;&nbsp; or &nbsp;&nbsp; p · V = N · k · T
            <span className="note">n in mol, R = 8.314 J/(mol·K); N is the number of particles, k = 1.381 × 10⁻²³ J/K</span>
          </div>
          <p>
            The two forms say the same thing, once counting particles by the mole
            (6.022 × 10²³ of them) and once singly. Notice what is missing: the kind of gas. A mole
            of helium and a mole of carbon dioxide at the same temperature and pressure fill the
            same volume, 22.4 litres at 0 °C and 1.013 bar. Heavy molecules hit harder, but they
            are slower, and the two effects cancel exactly (next lesson).
          </p>

          <h2>The ideal gas and its limits</h2>
          <p>
            The law assumes an <strong>ideal gas</strong>: particles that take up no room and feel
            no forces except in collisions. Air at room conditions comes within a fraction of a per
            cent of this, because the molecules fill only about a thousandth of the space. Squeeze
            or cool a gas enough and two things show:
          </p>
          <ul>
            <li>The particles’ own volume matters. There is less free room than the container suggests, and the pressure is higher than the law predicts.</li>
            <li>The particles attract each other at short range. This pulls them back from the walls and lowers the pressure, and at low enough temperature it makes the gas condense to a liquid.</li>
          </ul>
          <p>
            Johannes Diderik van der Waals put both corrections into an equation in 1873. In the
            lab you can switch the first one on by giving the particles a size. The second one
            returns in unit 5.
          </p>
          <div className="callout note">
            <span className="co-title">About the lab’s flat world</span>
            <p>
              The particles in the simulations of this unit move in a plane, not in space. The gas
              law keeps its form there (pressure times area equals N·k·T), and so does everything
              the lab is meant to show. Where a number differs between two and three dimensions,
              the text says so.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "A Cylinder of Bouncing Particles",
        intro: (
          <>
            <p>
              A cylinder with a piston. Nothing about pressure is put into the simulation: the
              program adds up the momentum the walls receive, averaged over a few seconds, and
              compares it with N·k·T / V. “Record this point” puts the measurement into the chart;
              the dashed curve is what the gas law predicts for the present settings.
            </p>
            <ul>
              <li>With points as particles, record the pressure at five different volumes. Do the points follow the curve? What does p·V / (N·k·T) read?</li>
              <li>Switch the chart to “p against T” and record points from 100 K to 900 K at a fixed volume. Where does the line through them point?</li>
              <li>Double the number of particles. What happens to the pressure?</li>
              <li>Now make the particles large discs and compress the gas. In which direction does the measured pressure leave the gas law, and why?</li>
            </ul>
          </>
        ),
        Component: GasLawsLab,
      },
      problems: [
        {
          prompt: "A syringe holds 2.0 L of air at 100 kPa. It is slowly pressed together to 0.5 L at constant temperature. What is the pressure in kPa?",
          answer: 400,
          unit: "kPa",
          hint: "Boyle: p₁ · V₁ = p₂ · V₂.",
          explain: "100 kPa · 2.0 L / 0.5 L = 400 kPa.",
        },
        {
          prompt: "A car tyre holds air at 250 kPa (absolute) at 20 °C. After a fast drive it is at 50 °C; its volume has not changed. What is the pressure in kPa?",
          answer: 275.6,
          unit: "kPa",
          tolerancePct: 1,
          hint: "Use kelvin: 293.15 K and 323.15 K. p / T is constant.",
          explain: "250 kPa · 323.15 / 293.15 ≈ 275.6 kPa.",
        },
        {
          prompt: "How many moles of gas are in a 10 L cylinder at 200 kPa and 300 K? (R = 8.314 J/(mol·K))",
          answer: 0.802,
          unit: "mol",
          hint: "n = p·V / (R·T), with p in Pa and V in m³ (10 L = 0.010 m³).",
          explain: "n = 200,000 · 0.010 / (8.314 · 300) = 2,000 / 2,494 ≈ 0.802 mol.",
        },
      ],
      quiz: [
        {
          q: "Where does the pressure of a gas on its container come from?",
          choices: [
            "From the weight of the gas resting on the bottom",
            "From the particles repelling each other at a distance, like equal charges",
            "From the momentum the particles hand to the walls when they bounce off",
            "From the heat that the gas contains",
          ],
          answer: 2,
          explain: "Each bounce changes a particle’s momentum, and the wall receives the opposite change. Summed over all hits per second and per area, that is pressure.",
        },
        {
          q: "A gas at constant temperature is compressed to a third of its volume. What happens to its pressure?",
          choices: ["It triples", "It falls to a third", "It rises ninefold", "It stays the same"],
          answer: 0,
          explain: "Boyle’s law: p · V is constant, so a third of the volume means three times the pressure.",
        },
        {
          q: "A sealed rigid container of gas is warmed from 27 °C to 327 °C. What happens to the pressure?",
          choices: ["It rises about twelvefold", "It doubles", "It rises by about 10 %", "It quadruples"],
          answer: 1,
          explain: "In kelvin the temperature goes from 300 K to 600 K, a factor of two, and so does the pressure at constant volume.",
        },
        {
          q: "One mole of helium and one mole of carbon dioxide are at the same temperature and pressure. Which takes up more volume?",
          choices: [
            "The carbon dioxide, because its molecules are larger",
            "The helium, because its atoms are faster",
            "It depends on the container",
            "Both take up the same volume",
          ],
          answer: 3,
          explain: "The ideal gas law contains no property of the gas. Equal numbers of particles at the same p and T fill equal volumes.",
        },
        {
          q: "In the lab, giving the particles a size makes the measured pressure higher than the gas law predicts. Why?",
          choices: [
            "Large particles are heavier and hit harder",
            "The particles have less free room, so they reach the walls more often",
            "Large particles are hotter than small ones",
            "The piston leaks when the particles are large, so the reading comes out wrong",
          ],
          answer: 1,
          explain: "The discs exclude each other from part of the volume. The effective free volume is smaller, and the collision rate with the walls goes up.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "kinetic-theory",
      unitId: "u2",
      title: "Kinetic Theory",
      subtitle:
        "Temperature as mean kinetic energy, the Maxwell–Boltzmann spread of speeds, equipartition, and why molecules that fly at the speed of a rifle bullet take minutes to carry a smell across a room.",
      buildsOn: ["gas-laws"],
      Theory: () => (
        <>
          <h2>From collisions to a formula</h2>
          <p>
            Take the picture of the last lesson seriously and do the sum. N particles of mass m in
            a box of volume V hit the walls; the faster they are, the more often they hit and the
            more momentum each hit delivers, so the pressure depends on the average of the speed
            squared:
          </p>
          <div className="formula">
            p · V = ⅓ · N · m · ⟨v²⟩
            <span className="note">⟨v²⟩ is the mean of the squared speeds; the ⅓ shares the motion among three directions</span>
          </div>
          <p>
            Set this beside the gas law p · V = N · k · T, which came from experiments, and the two
            agree only if
          </p>
          <div className="formula">
            ½ · m · ⟨v²⟩ = 3/2 · k · T
          </div>
          <p>
            This is the central result of kinetic theory. <strong>The mean kinetic energy of a gas
            particle is a fixed multiple of the absolute temperature, and depends on nothing
            else</strong>: not on the pressure, not on the kind of gas. Temperature is no longer
            just what a thermometer shows. It is energy per particle.
          </p>

          <h2>How fast is that?</h2>
          <p>
            Solving for the speed gives the root-mean-square speed, v = √(3kT/m). For nitrogen
            molecules in room air this is about 517 m/s; for helium atoms about 1,370 m/s; for
            hydrogen molecules about 1,900 m/s. At the same temperature every gas has the same mean
            kinetic energy, so lighter particles must be faster, by the square root of the mass
            ratio. This is the cancellation promised in the last lesson: a heavy molecule hits a
            wall harder but less often, and the pressure comes out the same.
          </p>
          <p>
            It also explains why the Earth has kept its nitrogen and oxygen but almost no hydrogen
            and helium: the light gases have a noticeable share of molecules fast enough to escape
            the planet’s gravity from the top of the atmosphere.
          </p>

          <h2>Not one speed but a spread</h2>
          <p>
            Collisions keep redistributing energy, so at any moment some particles are nearly at
            rest and a few are several times faster than average. James Clerk Maxwell worked out
            the resulting distribution in 1860, and Ludwig Boltzmann showed in the 1870s why any
            gas left to itself ends up there. The <strong>Maxwell–Boltzmann distribution</strong>
            rises from zero, peaks, and has a long tail towards high speeds. Raising the
            temperature shifts it to the right and flattens it; a heavier gas at the same
            temperature has it narrower and further left.
          </p>
          <p>
            The tail matters out of all proportion to its size. Evaporation, the rate of chemical
            reactions and the escape of gases from planets are all driven by the few particles far
            out in it, which is why modest changes of temperature can change those rates a lot.
          </p>
          <div className="callout note">
            <span className="co-title">Two dimensions in the lab</span>
            <p>
              The lab’s particles move in a plane. There the mean kinetic energy is k·T instead of
              3/2 k·T (two directions instead of three), and the curve rises in proportion to v
              rather than v² near zero. Its overall shape, the way it shifts with temperature and
              mass, and the way collisions produce it are the same.
            </p>
          </div>

          <h2>Equipartition</h2>
          <p>
            The energy is shared out evenly among all the independent ways a particle can carry
            it: each such <strong>degree of freedom</strong> gets ½ k·T on average. A single atom
            can only move in three directions: 3/2 k·T. A two-atom molecule such as N₂ can also
            tumble about two axes: 5/2 k·T. That is why a mole of air needs more heat per kelvin
            than a mole of helium, and it fixes the number γ you will meet in the next lesson. In a
            mixture, every kind of molecule gets the same share; the lab shows this for a light and
            a heavy species.
          </p>

          <h2>Fast molecules, slow smells</h2>
          <p>
            If air molecules move at 500 m/s, why does the smell of coffee take a minute to cross
            the kitchen? Because no molecule gets anywhere in a straight line. In room air a
            molecule travels only about 70 nanometres before it hits another, some seven billion
            times a second, and each collision sends it off in a new direction. The result is a
            random walk: after N steps a walker is on average only √N steps from the start.
            Spreading by this process is <strong>diffusion</strong>, and over distances of metres
            it is hopelessly slow. Real smells cross rooms on air currents: convection again.
          </p>
        </>
      ),
      lab: {
        title: "The Spread of Speeds",
        intro: (
          <>
            <p>
              140 discs collide in a box. The bars are the histogram of their speeds, built up over
              the last few seconds; the curves are the Maxwell–Boltzmann distribution for the
              chosen temperature (in its two-dimensional form). Blue is the light species, amber
              the one with four times the mass.
            </p>
            <ul>
              <li>Press “All with the same energy”. The histogram starts as a single spike for each species. How many collisions does it take until the bars fit the curve?</li>
              <li>With half and half: compare the two mean speeds. What is their ratio? Compare the two mean kinetic energies.</li>
              <li>Raise the temperature from 150 K to 600 K. By what factor does the mean speed grow?</li>
              <li>Roughly what share of the light particles is faster than twice the mean speed? Watch how often single discs get there.</li>
            </ul>
          </>
        ),
        Component: MaxwellLab,
      },
      quiz: [
        {
          q: "According to kinetic theory, the absolute temperature of a gas is a measure of …",
          choices: [
            "the mean kinetic energy of its particles",
            "the total energy of all its particles together",
            "the speed of its fastest particles",
            "the number of collisions per second",
          ],
          answer: 0,
          explain: "½ m⟨v²⟩ = 3/2 kT: energy per particle, independent of how many particles there are.",
        },
        {
          q: "Helium atoms have about one seventh of the mass of nitrogen molecules. At the same temperature, helium atoms are on average …",
          choices: [
            "seven times as fast",
            "just as fast",
            "about 2.6 times as fast",
            "slower, because they are lighter",
          ],
          answer: 2,
          explain: "Equal mean kinetic energy means speed goes with one over the square root of the mass: √7 ≈ 2.6.",
        },
        {
          q: "All particles of a gas are started with exactly the same speed. What happens to the distribution of speeds?",
          choices: [
            "It stays a single spike for ever, because the total energy is conserved",
            "All particles gradually slow down",
            "The particles split into one fast and one slow group",
            "Collisions spread it into the Maxwell–Boltzmann shape",
          ],
          answer: 3,
          explain: "Each collision shares energy unevenly between the partners. After a few collisions per particle the spread has its equilibrium shape; the total energy is unchanged.",
        },
        {
          q: "What does the equipartition theorem say?",
          choices: [
            "All particles of a gas have the same speed",
            "On average, every degree of freedom carries ½ k·T of energy",
            "All gases have exactly the same density at the same temperature",
            "Pressure is shared equally among the walls",
          ],
          answer: 1,
          explain: "Three directions of motion give 3/2 kT per atom; a molecule that can also rotate carries more.",
        },
        {
          q: "Air molecules move at about 500 m/s. Why does a smell still need a long time to diffuse across a room?",
          choices: [
            "Smell molecules are far heavier and slower than air molecules",
            "The molecules lose their energy on the way",
            "Constant collisions turn every path into a random walk",
            "The nose needs time to detect the molecules",
          ],
          answer: 2,
          explain: "With a free path of about 70 nm between collisions, progress goes only with the square root of the number of steps.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "first-law",
      unitId: "u2",
      title: "The First Law",
      subtitle:
        "Internal energy, the work p·ΔV, ΔU = Q − W with its sign convention, the four basic processes on a p–V diagram, and why a bicycle pump gets hot.",
      buildsOn: ["kinetic-theory", "heat-and-specific-heat"],
      seeAlso: [{ course: "vector", slug: "energy", label: { en: "Vector: Energy", de: "Vector: Energie" } }],
      Theory: () => (
        <>
          <h2>The store and the two doors</h2>
          <p>
            The <strong>internal energy</strong> U of a body is the total energy of its particles’
            random motion and of the forces between them. For an ideal gas only the motion counts,
            so U depends on the temperature and on nothing else: U = 3/2 · n·R·T for a gas of
            single atoms, 5/2 · n·R·T for air.
          </p>
          <p>
            There are exactly two ways to change this store. <strong>Heat</strong> Q crosses the
            boundary because of a temperature difference. <strong>Work</strong> W crosses it when a
            force moves something: a piston, a stirrer, an electric current. The
            <strong> first law of thermodynamics</strong> is the statement that nothing else
            happens: energy is conserved, and these are its only two doors.
          </p>
          <div className="formula">
            ΔU = Q − W
            <span className="note">Q: heat flowing INTO the gas. W: work done BY the gas on its surroundings.</span>
          </div>
          <div className="callout warn">
            <span className="co-title">One sign convention, kept throughout</span>
            <p>
              In this course Q is positive when heat enters the gas, and W is positive when the gas
              does work on its surroundings (it expands and pushes). Heat in raises U, work out
              lowers it. Many chemistry books count work done <em>on</em> the gas as positive and
              write ΔU = Q + W. Both are correct; they must only never be mixed.
            </p>
          </div>

          <h2>Work is the area under the curve</h2>
          <p>
            A gas at pressure p pushes a piston of area A with the force p·A. If the piston moves
            out by a small distance, the volume grows by ΔV and the gas does the work
          </p>
          <div className="formula">
            W = p · ΔV
            <span className="note">pascal × cubic metre = joule; 100 kPa × 1 L = 100 J</span>
          </div>
          <p>
            If the pressure changes on the way, add up the small steps. On a
            <strong> p–V diagram</strong>, with volume along the bottom and pressure up the side,
            that sum is the area under the path. Expansion (to the right) is work done by the gas;
            compression (to the left) is work done on it, and W is negative.
          </p>

          <h2>Four basic processes</h2>
          <table>
            <thead>
              <tr><th>Process</th><th>What is fixed</th><th>What the first law says</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Isochoric</strong></td><td>volume</td><td>No work. All heat goes into the store: Q = ΔU.</td></tr>
              <tr><td><strong>Isobaric</strong></td><td>pressure</td><td>W = p·ΔV. Heat pays for both the work and the warming.</td></tr>
              <tr><td><strong>Isothermal</strong></td><td>temperature</td><td>ΔU = 0. All heat taken in leaves as work: Q = W.</td></tr>
              <tr><td><strong>Adiabatic</strong></td><td>no heat exchanged</td><td>Q = 0. Work comes out of the store: ΔU = −W.</td></tr>
            </tbody>
          </table>
          <p>
            On the diagram an isochoric step is a vertical line, an isobaric step a horizontal one.
            An isothermal step follows a curve p ∝ 1/V. An adiabatic step is steeper, p ∝ 1/V
            <sup>γ</sup>, because the gas cools as it expands and the pressure falls for two reasons
            at once. The exponent γ is the ratio of the heat capacities at constant pressure and at
            constant volume: 5/3 for single atoms, 7/5 = 1.4 for air.
          </p>
          <div className="formula">
            adiabatic: &nbsp; p · V^γ = constant &nbsp;&nbsp; and &nbsp;&nbsp; T · V^(γ−1) = constant
          </div>

          <h2>The bicycle pump</h2>
          <p>
            Pump up a tyre quickly and the pump’s barrel gets hot. This is not friction. You do
            work on the air faster than heat can leak out, so the compression is nearly adiabatic
            and the work goes into internal energy: the air heats up. Compressing air from 1 bar to
            4 bar this way would take it from 20 °C to about 160 °C if no heat escaped at all. A
            diesel engine does the same thing on purpose: it squeezes air to about one eighteenth
            of its volume, which heats it past 600 °C, hot enough to ignite the fuel without a
            spark.
          </p>
          <p>
            The reverse cools: gas rushing out of a spray can or a tyre valve expands, does work on
            the surrounding air and comes out cold. Rising air in the atmosphere cools for the same
            reason, which is how clouds form (unit 6).
          </p>

          <h2>State and path</h2>
          <p>
            U depends only on the state of the gas: go from one point of the diagram to another by
            any route and ΔU is the same. Q and W do depend on the route. That is why “the heat in
            a gas” and “the work in a gas” are meaningless phrases, and it is what makes engines
            possible: around a closed loop ΔU is zero, but the work, the area enclosed, is not.
          </p>
        </>
      ),
      lab: {
        title: "Walking a Gas around the p–V Diagram",
        intro: (
          <>
            <p>
              0.04 mol of gas starts at 1 litre and 300 K (about 100 kPa). Choose a process and
              move the end point with the slider or by dragging it. The shaded area is the work of
              the step; the bars show Q, W and ΔU. “Keep this step” fixes it and starts the next
              one from there.
            </p>
            <ul>
              <li>Expand isothermally from 1 L to 2 L. How do Q and W compare, and what is ΔU?</li>
              <li>Reset and expand adiabatically to 2 L instead. Where does the work come from now? Read the final temperature.</li>
              <li>Compress adiabatically from 1 L to 0.4 L. How hot does the gas get? Compare one-atom gas and air.</li>
              <li>Build a closed loop: expand at constant pressure, cool at constant volume, compress at constant pressure, heat at constant volume back to the start. What are the three totals for the whole path?</li>
            </ul>
          </>
        ),
        Component: FirstLawLab,
      },
      problems: [
        {
          prompt: "A gas takes in 500 J of heat and does 200 J of work on a piston. By how much does its internal energy change (in J)?",
          answer: 300,
          unit: "J",
          hint: "ΔU = Q − W.",
          explain: "500 J − 200 J = +300 J.",
        },
        {
          prompt: "A gas expands at a constant pressure of 100 kPa from 1.0 L to 3.0 L. How much work does it do (in J)?",
          answer: 200,
          unit: "J",
          hint: "W = p · ΔV, with 100 kPa = 100,000 Pa and 2.0 L = 0.002 m³.",
          explain: "100,000 Pa · 0.002 m³ = 200 J.",
        },
        {
          prompt:
            "Air at 300 K is compressed adiabatically to 1/18 of its volume (γ = 1.4). What is its temperature afterwards, in K? Use T · V^(γ−1) = constant.",
          answer: 953,
          unit: "K",
          tolerancePct: 2,
          hint: "T₂ = T₁ · 18^0.4.",
          explain: "18^0.4 ≈ 3.18, so T₂ ≈ 300 K · 3.18 ≈ 953 K, about 680 °C.",
        },
      ],
      quiz: [
        {
          q: "With the convention ΔU = Q − W, a gas is compressed by a piston while it is thermally insulated. What are the signs?",
          choices: [
            "Q is positive, W is zero, ΔU is positive",
            "Q is zero, W is positive, ΔU is negative",
            "Q is negative, W is negative, ΔU is zero",
            "Q is zero, W is negative, ΔU is positive",
          ],
          answer: 3,
          explain: "Insulated: Q = 0. Compression is work done on the gas, so W (by the gas) is negative, and ΔU = −W is positive: the gas warms.",
        },
        {
          q: "On a p–V diagram, what is the work done by the gas during a step?",
          choices: [
            "The length of the path",
            "The area under the path",
            "The slope of the path at its end",
            "The pressure at the end point",
          ],
          answer: 1,
          explain: "W is the sum of p · ΔV along the path, which is the area between the path and the volume axis.",
        },
        {
          q: "An ideal gas expands isothermally and does 150 J of work. How much heat does it take in?",
          choices: ["150 J", "0 J", "75 J", "300 J"],
          answer: 0,
          explain: "At constant temperature the internal energy of an ideal gas does not change, so Q = W = 150 J.",
        },
        {
          q: "Why does a bicycle pump get hot during fast pumping?",
          choices: [
            "Mainly through friction of the piston seal",
            "Because the tyre’s rubber gives off heat",
            "The work of compression goes into the air’s internal energy before heat can leak out",
            "Because compressed air conducts heat better",
          ],
          answer: 2,
          explain: "A fast compression is nearly adiabatic: Q ≈ 0, so the work done on the gas raises its temperature.",
        },
        {
          q: "A gas is taken around a closed loop on the p–V diagram and returns to its starting state. Which statement is true?",
          choices: [
            "Q, W and ΔU are all zero",
            "ΔU is zero, and the net heat taken in equals the net work done",
            "The work is zero, but net heat has been taken in and stays stored in the gas",
            "ΔU equals the area enclosed by the loop",
          ],
          answer: 1,
          explain: "U depends only on the state, so ΔU = 0 around a loop. Then Q = W, and W is the area enclosed.",
        },
      ],
    },
  ],
};

import type { UnitModule } from "./types";
import { EntropyLedgerLab, GibbsLab, MicrostatesLab } from "@/kelvin/components/labs/labs-unit4";

export const unit4: UnitModule = {
  unit: {
    id: "u4",
    num: 4,
    track: "advanced",
    title: "Entropy",
    blurb:
      "The second law gets its number. Count the arrangements of particles in a box and watch which way a film can run; put heat flows into a ledger of ΔS = Q/T; and use free energy to decide which processes go by themselves.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "entropy-as-counting",
      unitId: "u4",
      title: "Entropy as Counting",
      subtitle:
        "Microstates and macrostates, Boltzmann’s S = k·ln W, why the second law is overwhelming probability rather than certainty, and what this entropy has to do with the one in information theory.",
      buildsOn: ["kinetic-theory", "carnot-and-the-second-law"],
      seeAlso: [{ course: "kernel", slug: "compression", label: { en: "Kernel: Compression", de: "Kernel: Kompression" } }],
      Theory: () => (
        <>
          <h2>A film that only runs one way</h2>
          <p>
            Film two billiard balls colliding and play the film backwards: nobody can tell. The
            laws of motion work equally well in both directions. Film a drop of ink spreading in
            water, or gas rushing into an empty bottle, and the reversed film looks absurd. Yet the
            ink and the gas are only particles obeying those same reversible laws. Where does the
            direction come from?
          </p>
          <p>Ludwig Boltzmann’s answer, from the 1870s, is that it comes from counting.</p>

          <h2>Microstates and macrostates</h2>
          <p>
            Take a box with N particles and an imaginary line down the middle. A
            <strong> microstate</strong> is the complete description: which particle is on which
            side (and, in full, every position and velocity). A <strong>macrostate</strong> is what
            you can see from outside: how many particles are on the left. Many microstates belong
            to the same macrostate. With four particles:
          </p>
          <table>
            <thead>
              <tr><th>On the left</th><th>4</th><th>3</th><th>2</th><th>1</th><th>0</th></tr>
            </thead>
            <tbody>
              <tr><td>Number of microstates W</td><td>1</td><td>4</td><td>6</td><td>4</td><td>1</td></tr>
            </tbody>
          </table>
          <p>
            There are 2⁴ = 16 microstates in all, and the even split has the most. With four
            particles “all on the left” still turns up one time in sixteen. But the numbers run
            away quickly. With 100 particles, splits between 40 and 60 on the left cover more than
            96 % of all microstates, and “all on the left” is one microstate in 2¹⁰⁰ ≈ 10³⁰. With
            the 10²² molecules in a breath of air, the chance is one in a number with about
            3 × 10²¹ digits.
          </p>
          <p>
            Now the direction of time is no mystery. The particles wander blindly from microstate
            to microstate. Almost all microstates look like “evenly spread”, so that is where the
            gas is almost always found. A gas that starts in one half spreads out, not because a
            law pushes it, but because there are overwhelmingly more ways of being spread out.
          </p>

          <h2>Boltzmann’s formula</h2>
          <div className="formula">
            S = k · ln W
            <span className="note">S: entropy in J/K; k = 1.381 × 10⁻²³ J/K; W: the number of microstates of the macrostate</span>
          </div>
          <p>
            <strong>Entropy</strong> is the logarithm of the number of ways. The logarithm makes
            entropies add where numbers of ways multiply: two systems together have W₁ · W₂
            arrangements and entropy S₁ + S₂. The formula is carved on Boltzmann’s gravestone in
            Vienna. In this language the second law reads: <strong>an isolated system moves towards
            the macrostate with the most microstates, and its entropy does not decrease</strong>.
          </p>
          <p>
            A gas that doubles its volume gives each particle twice as many places to be, so W
            grows by the factor 2ᴺ and the entropy by N·k·ln 2. For one mole that is
            R · ln 2 = 5.76 J/K, exactly what the next lesson gets from heat and temperature
            without mentioning particles at all.
          </p>

          <h2>Could it run backwards?</h2>
          <p>
            In principle, yes. Reverse every velocity exactly and the gas retraces its path into
            the corner; the lab lets you do it. Josef Loschmidt put this objection to Boltzmann in
            1876. The answer is that such states exist but are absurdly special: the slightest
            error in the velocities, and the gas spreads again instead. In the lab even the
            computer’s own rounding errors, a few parts in 10¹⁶, are enough to spoil the return
            after a few hundred collisions. The second law is statistical. It is not that
            decrease is forbidden; it is that for anything large enough to see, you would wait
            many ages of the universe to watch one.
          </p>

          <h2>The other entropy</h2>
          <p>
            In 1948 Claude Shannon needed a measure for the information in a message and arrived at
            H = −Σ p·log₂ p, which he also named entropy. Kernel Academy uses it to find how far a
            file can be compressed. The two are the same idea in different units. If all W
            microstates are equally likely, Shannon’s formula gives H = log₂ W: the number of
            yes–no questions you would need to pin down the microstate. Boltzmann’s entropy is
            that <em>missing information</em> multiplied by k · ln 2. A gas spread through the box
            has high entropy because knowing “it is evenly spread” tells you almost nothing about
            where each particle is.
          </p>
          <p>
            The link is physical, not just a pun. Rolf Landauer argued in 1961 that erasing one bit
            of information must give off at least k·T·ln 2 of heat, about 3 × 10⁻²¹ J at room
            temperature. That is the price that stops Maxwell’s demon, an imagined being that
            sorts fast from slow molecules, from beating the second law: sooner or later it must
            clear its memory.
          </p>
        </>
      ),
      lab: {
        title: "Left Half, Right Half",
        intro: (
          <>
            <p>
              All particles start in the left half of the box. The upper chart follows the number
              on the left; the lower one shows, for every possible split, what share of all 2ᴺ
              arrangements belongs to it. The run stops after 60 seconds.
            </p>
            <ul>
              <li>With 50 particles: how long until the split is near even? Does the gas ever return to “all left” by itself?</li>
              <li>Start again and press “Reverse all velocities” after three or four seconds. What does the gas do? What happens to ln W on the way back, and after?</li>
              <li>Start again and use the reversal with a small error instead. Half a degree is very little. Is it enough?</li>
              <li>Wait fifteen seconds or more before the exact reversal. It now fails as well. Nothing was changed on purpose; what spoiled it?</li>
              <li>With 10 particles, how large are the fluctuations around the even split? And with 200?</li>
            </ul>
          </>
        ),
        Component: MicrostatesLab,
      },
      problems: [
        {
          prompt: "Six particles are in a box. How many microstates have exactly three particles in the left half?",
          answer: 20,
          unit: "",
          hint: "The number of ways to choose 3 out of 6: 6·5·4 / (3·2·1).",
          explain: "C(6, 3) = 20, out of 2⁶ = 64 microstates in all.",
        },
        {
          prompt: "Ten particles move at random in a box. What is the probability, in per cent, of finding all ten in the left half at a given moment?",
          answer: 0.098,
          unit: "%",
          tolerancePct: 3,
          hint: "One microstate out of 2¹⁰.",
          explain: "1 / 1,024 ≈ 0.00098 = 0.098 %.",
        },
        {
          prompt: "One mole of an ideal gas expands into a vacuum until it fills twice its volume. By how much does its entropy rise, in J/K? (R = 8.314 J/(mol·K))",
          answer: 5.76,
          unit: "J/K",
          hint: "ΔS = N·k·ln 2 = n·R·ln 2.",
          explain: "8.314 · 0.693 = 5.76 J/K.",
        },
      ],
      quiz: [
        {
          q: "What is a macrostate?",
          choices: [
            "The exact position and the exact velocity of every single particle in the box",
            "A state of a very large system only",
            "What can be seen from outside, such as how many particles are in each half",
            "The state with the lowest energy",
          ],
          answer: 2,
          explain: "A macrostate is the coarse description. Many microstates, the complete descriptions, belong to each one.",
        },
        {
          q: "Why does a gas released in one corner spread through the whole box?",
          choices: [
            "Because far more microstates look evenly spread than look bunched up",
            "Because the particles repel each other",
            "Because a force pulls each particle towards the empty space until it is filled",
            "Because the particles lose energy as they spread",
          ],
          answer: 0,
          explain: "The particles move blindly. Nearly all the arrangements they can reach are spread-out ones.",
        },
        {
          q: "In S = k · ln W, what is W?",
          choices: [
            "The work done by the system on its surroundings in one step",
            "The number of microstates that belong to the macrostate",
            "The number of particles",
            "The volume of the container",
          ],
          answer: 1,
          explain: "Entropy is the logarithm of the number of ways the macrostate can be realised.",
        },
        {
          q: "In the lab, the exact reversal of all velocities fails if you wait too long. Why?",
          choices: [
            "The particles have lost energy to the walls by then",
            "The second law forbids reversal after a fixed time",
            "The particles collide less often as time passes",
            "Tiny rounding errors are multiplied by each collision until the return path is lost",
          ],
          answer: 3,
          explain: "States that lead back are extremely special. Any error, even in the sixteenth digit, grows with every collision and ends in an ordinary spread-out state.",
        },
        {
          q: "How are Boltzmann’s entropy and Shannon’s information entropy related?",
          choices: [
            "They share a name by coincidence only",
            "Shannon’s entropy measures energy and Boltzmann’s measures temperature, so they share only the name",
            "Thermodynamic entropy measures the information missing about the microstate, in other units",
            "They are opposites: one rises when the other falls",
          ],
          answer: 2,
          explain: "For W equally likely microstates the missing information is log₂ W bits, and S = k · ln 2 times that.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "entropy-and-heat",
      unitId: "u4",
      title: "Entropy and Heat",
      subtitle:
        "Clausius’s ΔS = Q/T, the entropy ledger of a heat flow, why every real process creates entropy, and how much work that costs.",
      buildsOn: ["entropy-as-counting"],
      Theory: () => (
        <>
          <h2>Entropy without atoms</h2>
          <p>
            Rudolf Clausius introduced entropy in 1865, years before Boltzmann’s counting and
            without any reference to particles. He had noticed that for a Carnot engine
            Q<sub>h</sub>/T<sub>h</sub> = Q<sub>c</sub>/T<sub>c</sub>: something that enters with
            the heat at the hot side leaves in equal amount at the cold side. He gave that
            something a name:
          </p>
          <div className="formula">
            ΔS = Q / T
            <span className="note">heat Q exchanged reversibly at absolute temperature T; unit J/K</span>
          </div>
          <p>
            When a body takes in heat Q at temperature T, its entropy rises by Q/T. When it gives
            off heat, its entropy falls. The same joule carries more entropy at a low temperature
            than at a high one. Entropy is a property of the state, like internal energy, so the
            change between two states can be worked out along any convenient reversible path.
            Melting 1 kg of ice at 273 K: ΔS = 334,000 J / 273 K = 1,223 J/K. If the temperature
            changes on the way, the small portions add up to a logarithm:
            ΔS = m·c·ln(T<sub>end</sub>/T<sub>start</sub>).
          </p>

          <h2>The ledger of a heat flow</h2>
          <p>
            Let 1,000 J of heat flow from a body at 400 K to a body at 250 K, both so large that
            their temperatures hardly change.
          </p>
          <ul>
            <li>The hot body loses 1,000/400 = 2.5 J/K.</li>
            <li>The cold body gains 1,000/250 = 4.0 J/K.</li>
            <li>Together: +1.5 J/K.</li>
          </ul>
          <p>
            Energy was conserved, and entropy was <strong>created</strong>. Run the flow the other
            way and the sum would be −1.5 J/K, which is exactly what Clausius’s statement of the
            second law forbids. So the law gets its compact form:
          </p>
          <div className="formula">
            ΔS_total ≥ 0
            <span className="note">for everything involved taken together; equal to zero only in the reversible limit</span>
          </div>
          <p>
            Entropy can fall in one place (the hot body, the inside of a fridge, a freezing pond)
            as long as it rises at least as much somewhere else.
          </p>

          <h2>Engines in the ledger</h2>
          <p>
            An engine takes in Q<sub>h</sub> at T<sub>h</sub> and must not let total entropy fall.
            The hot reservoir loses Q<sub>h</sub>/T<sub>h</sub>, so the cold one has to receive at
            least that much: Q<sub>c</sub>/T<sub>c</sub> ≥ Q<sub>h</sub>/T<sub>h</sub>. The rejected
            heat is the cheapest way to carry the entropy away, and it is unavoidable. Put into
            η = 1 − Q<sub>c</sub>/Q<sub>h</sub>, this is Carnot’s limit again. The whole of unit 3’s
            second half is one line of bookkeeping.
          </p>
          <p>
            On a T–S diagram, heat is area: Q = T·ΔS under each piece of the path. The Carnot cycle
            is a rectangle; its area is the work.
          </p>

          <h2>What created entropy costs</h2>
          <p>
            Whenever entropy is created, work that could have been obtained is gone for good. If
            the surroundings are at temperature T₀, the loss is
          </p>
          <div className="formula">
            W_lost = T₀ · S_created
          </div>
          <p>
            In the example above, with the cold body at 250 K as the surroundings, 1.5 J/K means
            375 J lost: precisely the work a Carnot engine would have delivered from those 1,000 J
            (1 − 250/400 = 37.5 %). Letting heat flow straight across a temperature difference is
            wasting a waterfall. That is the real case against heating a house by burning gas at
            1,500 °C to make water of 50 °C, and for heat pumps and combined heat and power. The
            lab compares the two routes for a pair of blocks.
          </p>

          <h2>Both pictures agree</h2>
          <p>
            Clausius’s entropy from heat and Boltzmann’s entropy from counting are the same
            quantity. The free expansion of the last lesson, n·R·ln 2 from counting, comes out
            identically from Q/T along a reversible isothermal expansion between the same two
            states: there the gas takes in Q = n·R·T·ln 2. Heat raises entropy because it gives
            the particles more energy to share out, and so more ways to share it; at low
            temperature, where few ways are open, the same heat adds proportionally more.
          </p>
        </>
      ),
      lab: {
        title: "The Entropy Ledger",
        intro: (
          <>
            <p>
              A hot block (heat capacity 1,000 J/K) is brought to a common temperature with a cold
              block or with the surroundings. Either the two simply touch, or an ideal engine sits
              between them and takes work out of the flow. The bars show each side’s entropy
              change and the sum.
            </p>
            <ul>
              <li>Direct contact, 400 K and 250 K, equal blocks. Which bar is longer, the loss of the hot block or the gain of the cold one? Is the sum ever negative on the way?</li>
              <li>Switch to the ideal engine. What is the sum now? Why is the final temperature lower than with direct contact?</li>
              <li>Compare the work the engine delivers with the “work lost” readout of the direct route. With the surroundings as the cold side the two agree exactly; with two blocks only roughly, because the cold block warms up on the way.</li>
              <li>Make the starting temperatures nearly equal. What happens to the entropy created?</li>
            </ul>
          </>
        ),
        Component: EntropyLedgerLab,
      },
      problems: [
        {
          prompt: "By how much does the entropy of 1 kg of ice rise when it melts at 273 K? (Latent heat of fusion 334 kJ/kg; answer in J/K.)",
          answer: 1223,
          unit: "J/K",
          tolerancePct: 1,
          hint: "ΔS = Q / T.",
          explain: "334,000 J / 273 K ≈ 1,223 J/K.",
        },
        {
          prompt: "600 J of heat flow from a large body at 300 K to a large body at 200 K. How much entropy is created, in J/K?",
          answer: 1,
          unit: "J/K",
          hint: "−600/300 + 600/200.",
          explain: "−2 J/K + 3 J/K = +1 J/K.",
        },
        {
          prompt: "A process creates 2 J/K of entropy in surroundings at 300 K. How much work that could have been obtained is lost, in J?",
          answer: 600,
          unit: "J",
          hint: "W_lost = T₀ · S_created.",
          explain: "300 K · 2 J/K = 600 J.",
        },
      ],
      quiz: [
        {
          q: "A body takes in 500 J of heat at a constant 250 K. By how much does its entropy change?",
          choices: ["+0.5 J/K", "+2 J/K", "−2 J/K", "+125,000 J/K"],
          answer: 1,
          explain: "ΔS = Q/T = 500 J / 250 K = 2 J/K.",
        },
        {
          q: "Heat flows from a hot body to a cold one. What happens to the entropies?",
          choices: [
            "Both rise",
            "The hot body’s falls and the cold body’s rises by the same amount",
            "Both stay the same, because energy is conserved",
            "The hot body’s falls, the cold body’s rises by more",
          ],
          answer: 3,
          explain: "The same heat divided by the lower temperature gives the larger entropy change, so the sum is positive.",
        },
        {
          q: "Water freezing in a pond loses entropy. Why does this not violate the second law?",
          choices: [
            "The heat given off raises the entropy of the colder air by more",
            "The second law does not apply to water",
            "Ice has more entropy than liquid water",
            "Freezing is a reversible process at any temperature, so entropy does not count",
          ],
          answer: 0,
          explain: "The law concerns the total. The latent heat goes to surroundings below 0 °C, where it adds more entropy than the water lost.",
        },
        {
          q: "Why must every heat engine reject heat to a cold reservoir?",
          choices: [
            "Because of friction in its bearings",
            "Because fuels always burn incompletely",
            "Because the entropy taken in with the heat has to be passed on somewhere",
            "Because energy would otherwise not be conserved over one complete cycle of the engine",
          ],
          answer: 2,
          explain: "Work carries no entropy. The entropy Q_h/T_h must leave with heat at the cold side, at least Q_c = T_c · Q_h/T_h.",
        },
        {
          q: "On a temperature–entropy diagram, what does the area enclosed by a cycle represent?",
          choices: [
            "The entropy created per cycle",
            "The net work of the cycle",
            "The efficiency",
            "The temperature difference of the reservoirs",
          ],
          answer: 1,
          explain: "Heat is T·ΔS, the area under a path; heat in minus heat out, the enclosed area, is the work.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "free-energy",
      unitId: "u4",
      title: "Free Energy",
      subtitle:
        "Enthalpy, Gibbs’s ΔG = ΔH − T·ΔS, and the tug of war between energy and entropy that decides which reactions and phase changes run by themselves.",
      buildsOn: ["entropy-and-heat"],
      seeAlso: [
        { course: "catalyst", slug: "energy", label: { en: "Catalyst: Exothermic & Endothermic", de: "Catalyst: Exotherm & endotherm" } },
        { course: "catalyst", slug: "equilibrium", label: { en: "Catalyst: Equilibrium & Le Chatelier", de: "Catalyst: Gleichgewicht & Le Chatelier" } },
      ],
      Theory: () => (
        <>
          <h2>A question the energy cannot answer</h2>
          <p>
            Which processes go by themselves? “Those that release energy” is a tempting answer and
            a wrong one. Ice melts on the table while taking heat in. Salt dissolving in water can
            make the glass colder. The second law gives the real criterion: total entropy must
            rise. But the total includes the surroundings, and nobody wants to keep books on the
            whole laboratory. Free energy is the device that moves the whole calculation into the
            system itself.
          </p>

          <h2>Enthalpy</h2>
          <p>
            Most processes on a lab bench or in a living cell run at constant pressure, open to the
            atmosphere. The heat taken in under those conditions is the change of
            <strong> enthalpy</strong>, H = U + p·V. ΔH is negative for an exothermic process (heat
            is given off) and positive for an endothermic one. The latent heats of unit 0 are
            enthalpy changes; Catalyst uses ΔH for the heat of reactions.
          </p>

          <h2>Gibbs’s combination</h2>
          <p>
            Let a process happen at constant temperature T and constant pressure, with ΔH and ΔS
            for the system. The surroundings receive the heat −ΔH, so their entropy changes by
            −ΔH/T. The second law demands
          </p>
          <div className="formula">
            ΔS_total = ΔS − ΔH / T ≥ 0
          </div>
          <p>Multiply by −T, and the condition reads</p>
          <div className="formula">
            ΔG = ΔH − T · ΔS ≤ 0
            <span className="note">G = H − T·S is the Gibbs free energy; everything on the right refers to the system alone</span>
          </div>
          <p>
            Josiah Willard Gibbs published this in the 1870s. <strong>A process at constant
            temperature and pressure runs by itself exactly when ΔG is negative.</strong> At
            ΔG = 0 the two directions balance: equilibrium. And ΔG has a second meaning: −ΔG is
            the largest amount of useful work (electrical work, for instance) that the process can
            deliver. That is what a battery or a fuel cell taps.
          </p>

          <h2>The tug of war</h2>
          <p>
            Two tendencies compete: to lower the enthalpy (give off heat, which raises the entropy
            of the surroundings) and to raise the system’s own entropy. Temperature sets the
            exchange rate between them.
          </p>
          <table>
            <thead>
              <tr><th>ΔH</th><th>ΔS</th><th>Runs by itself …</th><th>Example</th></tr>
            </thead>
            <tbody>
              <tr><td>−</td><td>+</td><td>at every temperature</td><td>burning wood</td></tr>
              <tr><td>+</td><td>−</td><td>at no temperature</td><td>making ozone from oxygen</td></tr>
              <tr><td>+</td><td>+</td><td>above T = ΔH/ΔS</td><td>melting, boiling, splitting limestone</td></tr>
              <tr><td>−</td><td>−</td><td>below T = ΔH/ΔS</td><td>freezing, forming ammonia</td></tr>
            </tbody>
          </table>
          <p>
            Melting ice: ΔH = +6.01 kJ/mol, ΔS = +22.0 J/(mol·K). The two balance at
            6,010/22.0 = 273 K. Above that the entropy term wins and ice melts; below it the
            enthalpy term wins and water freezes. The melting point is nothing but the temperature
            at which ΔG changes sign. For boiling water, 40,700/109 = 373 K. Phase changes are the
            tug of war made visible.
          </p>

          <h2>What ΔG does not say</h2>
          <ul>
            <li>
              <strong>Nothing about speed.</strong> A mixture of hydrogen and oxygen has a hugely
              negative ΔG for forming water and can sit unchanged for years until a spark arrives.
              Diamond is unstable relative to graphite at room conditions. Rates are a separate
              subject (activation energy, catalysts).
            </li>
            <li>
              <strong>“By itself” is not “completely”.</strong> As a reaction proceeds, the
              concentrations change and so does ΔG, until it reaches zero at equilibrium with some
              of everything present. The numbers in the lab are standard values, for all
              substances at standard pressure.
            </li>
            <li>
              <strong>ΔH and ΔS are treated as constant here.</strong> Over a few hundred kelvin
              that is a fair approximation; over thousands it is not.
            </li>
          </ul>
        </>
      ),
      lab: {
        title: "Energy against Entropy",
        intro: (
          <>
            <p>
              ΔG = ΔH − T·ΔS is a straight line against temperature: it starts at ΔH and its slope
              is −ΔS. Below the zero line the process runs by itself. The examples use rounded
              standard values and treat ΔH and ΔS as independent of temperature.
            </p>
            <ul>
              <li>“Ice melts”: at what temperature does the line cross zero? Do the same for boiling water.</li>
              <li>“Ammonia forms” gives off heat. Why does it stop running by itself at high temperature? Where is the limit?</li>
              <li>“Limestone splits” is the first step of making cement. How hot must the kiln be at least?</li>
              <li>Set ΔH positive and ΔS negative. Is there any temperature that helps? Look at the last readout.</li>
            </ul>
          </>
        ),
        Component: GibbsLab,
      },
      problems: [
        {
          prompt: "For a process, ΔH = +44 kJ/mol and ΔS = +118 J/(mol·K). What is ΔG at 298 K, in kJ/mol?",
          answer: 8.8,
          unit: "kJ/mol",
          tolerancePct: 2,
          hint: "Convert ΔS to kJ: 0.118 kJ/(mol·K). ΔG = ΔH − T·ΔS.",
          explain: "44 − 298 · 0.118 = 44 − 35.2 = +8.8 kJ/mol: it does not run by itself at standard conditions.",
        },
        {
          prompt: "A reaction has ΔH = +178 kJ/mol and ΔS = +161 J/(mol·K). Above what temperature (in K) does it run by itself?",
          answer: 1106,
          unit: "K",
          tolerancePct: 1,
          hint: "ΔG = 0 at T = ΔH / ΔS, with both in the same energy unit.",
          explain: "178,000 / 161 ≈ 1,106 K, about 830 °C.",
        },
        {
          prompt: "Forming ammonia: ΔH = −92 kJ/mol, ΔS = −199 J/(mol·K). What is ΔG at 298 K, in kJ/mol?",
          answer: -32.7,
          unit: "kJ/mol",
          tolerancePct: 2,
          hint: "−92 − 298 · (−0.199).",
          explain: "−92 + 59.3 = −32.7 kJ/mol: it runs by itself at room temperature (though far too slowly without a catalyst).",
        },
      ],
      quiz: [
        {
          q: "At constant temperature and pressure, a process runs by itself when …",
          choices: ["ΔH is negative", "ΔS of the system is positive", "ΔG is positive", "ΔG is negative"],
          answer: 3,
          explain: "ΔG < 0 is the second law (total entropy rises) written with quantities of the system alone.",
        },
        {
          q: "A process is endothermic (ΔH > 0) and raises the system’s entropy (ΔS > 0). When does it run by itself?",
          choices: [
            "Only at high enough temperature",
            "Only at sufficiently low temperature",
            "At every temperature",
            "At no temperature",
          ],
          answer: 0,
          explain: "The term −T·ΔS grows with temperature and outweighs the positive ΔH above T = ΔH/ΔS. Melting and boiling are of this kind.",
        },
        {
          q: "What is special about the melting point of ice in terms of free energy?",
          choices: [
            "ΔH of melting is zero there",
            "ΔG of melting is zero there: ice and water are in equilibrium",
            "The entropy of ice and the entropy of water are exactly equal there",
            "ΔG has its largest value there",
          ],
          answer: 1,
          explain: "At 273 K, ΔH = T·ΔS. Above, melting has ΔG < 0; below, freezing has.",
        },
        {
          q: "Hydrogen and oxygen can be mixed at room temperature without reacting, although ΔG for forming water is strongly negative. Why?",
          choices: [
            "Because ΔG only applies above 100 °C",
            "Because the mixture is already at equilibrium at room temperature",
            "Because ΔG says whether a process can run, not how fast",
            "Because the reaction is endothermic",
          ],
          answer: 2,
          explain: "The reaction needs activation energy to start. Thermodynamics gives the direction; kinetics gives the rate.",
        },
        {
          q: "Where does the term ΔH/T in the derivation of ΔG come from?",
          choices: [
            "From the work of the atmosphere",
            "From the kinetic energy of the molecules",
            "From the heat capacity of the system",
            "From the entropy change of the surroundings, which receive the heat −ΔH",
          ],
          answer: 3,
          explain: "The surroundings gain entropy −ΔH/T. Adding the system’s ΔS and demanding a positive total gives ΔG ≤ 0.",
        },
      ],
    },
  ],
};

import type { UnitModule } from "./types";
import { CalorimeterLab, EquilibriumLab, GasThermometerLab, HeatingCurveLab } from "@/kelvin/components/labs/labs-unit0";

export const unit0: UnitModule = {
  unit: {
    id: "u0",
    num: 0,
    title: "Temperature and Heat",
    blurb:
      "Two words that everyday speech mixes up and physics keeps strictly apart. Find out what a thermometer really reports, why a bathtub of lukewarm water holds more thermal energy than a glowing nail, and where the energy goes while ice melts and the thermometer refuses to move.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "temperature",
      unitId: "u0",
      title: "Temperature: What a Thermometer Measures",
      subtitle:
        "Thermal equilibrium and the zeroth law, the Celsius, Fahrenheit and Kelvin scales, and how a straight line through a few gas pressures points at absolute zero.",
      seeAlso: [{ course: "vector", slug: "heat", label: { en: "Vector: Temperature & Heat", de: "Vector: Temperatur & Wärme" } }],
      Theory: () => (
        <>
          <h2>A thermometer measures itself</h2>
          <p>
            A thermometer never reports the temperature of the soup. It reports its own temperature,
            and you wait until the two agree. That waiting is the whole trick. Two things in contact
            exchange energy until nothing changes any more; they are then in
            <strong> thermal equilibrium</strong>, and whatever they now have in common is what we call
            <strong> temperature</strong>.
          </p>
          <p>
            For this to work as a measurement, one more fact is needed. If the thermometer agrees
            with the soup, and later with the tea, then soup and tea would also be in equilibrium with
            each other if you brought them together. This sounds too obvious to need saying, but it is
            an experimental fact about the world and it carries the whole idea of a thermometer. It
            was written down as a law only in the 1930s, after the first and second laws already had
            their numbers, and so it became the <strong>zeroth law of thermodynamics</strong>.
          </p>
          <div className="formula">
            soup ~ thermometer and tea ~ thermometer ⟹ soup ~ tea
            <span className="note">“~” means: in thermal equilibrium with</span>
          </div>

          <h2>What is being shared</h2>
          <p>
            Matter is made of particles that never stand still. In a gas they fly freely and collide;
            in a solid they tremble around fixed places. Temperature is a measure of the
            <strong> average kinetic energy</strong> of this random motion. When a hot body touches a
            cold one, fast particles hit slow ones and, collision by collision, hand energy over. On
            average the fast ones lose and the slow ones gain, until the average energies match. No
            rule forces this; it is simply what overwhelmingly many random collisions add up to.
          </p>
          <p>
            The first lab below does exactly this with a few hundred discs. Nothing tells the boxes
            to reach the same temperature. They do it by bumping.
          </p>

          <h2>Three scales</h2>
          <p>
            A scale needs fixed points and a step size. <strong>Celsius</strong> puts 0 at the
            freezing point of water and 100 at its boiling point (at normal air pressure).
            <strong> Fahrenheit</strong> puts those two points at 32 and 212, so one Fahrenheit degree
            is 5/9 of a Celsius degree. The <strong>Kelvin</strong> scale uses the Celsius step but
            starts counting at the lowest temperature there is.
          </p>
          <div className="formula">
            T(K) = t(°C) + 273.15 &nbsp;&nbsp;&nbsp; t(°F) = t(°C) · 9/5 + 32
            <span className="note">a temperature difference of 1 K equals a difference of 1 °C</span>
          </div>
          <p>
            Kelvin is the scale physics calculates with, because only there do ratios mean something:
            a gas at 600 K has twice the particle energy of the same gas at 300 K, while 20 °C is not
            “twice as warm” as 10 °C in any sense. Note the spelling: 300 K, without a degree sign.
          </p>

          <h2>Finding absolute zero with a straight line</h2>
          <p>
            Lock a fixed amount of gas in a rigid bulb and warm it: the pressure rises. Plot pressure
            against temperature in °C for a few baths and the points fall on a straight line. Extend
            that line to the left, far beyond anything you measured, and it reaches zero pressure at
            about −273 °C, whatever the gas and however much of it you used. Guillaume Amontons
            noticed around 1700 that such a line implies a lowest possible temperature; in 1848
            William Thomson, later Lord Kelvin, built his absolute scale on it.
          </p>
          <p>
            Zero pressure would mean the particles no longer hit the walls. Real gases turn liquid
            long before that, so the line is an extrapolation, but the point it aims at is real:
            <strong> absolute zero</strong>, 0 K or −273.15 °C. Laboratories have cooled matter to
            within a billionth of a kelvin of it. Reaching it exactly is impossible, which is one way
            of stating the third law (unit 6).
          </p>
          <div className="callout note">
            <span className="co-title">Cold is not a thing</span>
            <p>
              There is no “coldness” that flows into your hand from an ice cube. Energy leaves your
              hand, and your nerves report the loss. Physics only ever needs one quantity here, and
              it flows from the higher temperature to the lower.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Two Boxes, One Temperature",
        intro: (
          <>
            <p>
              Two boxes of discs, a hot one on the left and a cold one on the right. Each disc is
              coloured by its speed. With the thin wall the discs stay on their own side but can bump
              each other across it; with the insulating wall they cannot. The temperatures are worked
              out from the particles’ kinetic energies and nothing else.
            </p>
            <ul>
              <li>Watch the first twenty seconds. Which box loses, which gains, and when does the exchange stop?</li>
              <li>Put 180 particles on the left. Is the common temperature still halfway between the two starting values? Compare with the readout.</li>
              <li>Switch to the insulating wall in the middle of the exchange. What do the two curves do?</li>
              <li>The curves keep wobbling after they meet. Why would a real cup of tea not show this? (Count the particles.)</li>
            </ul>
          </>
        ),
        Component: EquilibriumLab,
      },
      extraLab: {
        title: "The Gas Thermometer",
        intro: (
          <>
            <p>
              A rigid box with 150 gas particles is set into a bath. “Measure the pressure” runs the
              gas for a minute of model time and adds up the pushes on the walls. Two measurements
              are already in the chart.
            </p>
            <ul>
              <li>Add measurements at 20 °C and 60 °C. Do they fall on the line through the first two?</li>
              <li>Where does the line reach zero pressure? Measure the same bath several times: how much does that point move?</li>
              <li>Clear the chart and use only the room and the hot bath. Why is the extrapolation now less certain?</li>
            </ul>
          </>
        ),
        Component: GasThermometerLab,
      },
      problems: [
        {
          prompt: "A fever thermometer shows 38.5 °C. What is that in kelvin?",
          answer: 311.65,
          unit: "K",
          tolerancePct: 0.1,
          hint: "Add 273.15.",
          explain: "38.5 + 273.15 = 311.65 K.",
        },
        {
          prompt: "A recipe from the USA asks for an oven at 350 °F. What is that in °C?",
          answer: 176.7,
          unit: "°C",
          tolerancePct: 1,
          hint: "Subtract 32 first, then multiply by 5/9.",
          explain: "(350 − 32) · 5/9 = 318 · 5/9 ≈ 176.7 °C.",
        },
        {
          prompt:
            "A sealed rigid bulb of gas shows 100 kPa at 0 °C and 136.6 kPa at 100 °C. At what temperature in °C does the straight line through these two points reach zero pressure?",
          answer: -273.2,
          unit: "°C",
          tolerancePct: 1,
          hint: "The pressure rises by 36.6 kPa per 100 K. How many kelvin below 0 °C does it take to lose 100 kPa?",
          explain: "Slope 0.366 kPa/K; 100 kPa / 0.366 kPa/K ≈ 273.2 K below 0 °C, so about −273.2 °C.",
        },
      ],
      quiz: [
        {
          q: "What does a thermometer in a cup of tea actually measure?",
          choices: [
            "The heat stored in the tea",
            "Its own temperature, which has become equal to the tea’s",
            "The speed of the fastest molecules",
            "The energy that the tea gives off to the room in each second, in watts",
          ],
          answer: 1,
          explain: "A thermometer reads itself. The reading is useful because it has come into thermal equilibrium with the tea.",
        },
        {
          q: "What does the zeroth law of thermodynamics say?",
          choices: [
            "Energy can be neither created nor destroyed",
            "Heat never flows from cold to hot by itself",
            "Absolute zero cannot be reached",
            "Two bodies that are each in equilibrium with a third are in equilibrium with each other",
          ],
          answer: 3,
          explain: "That is what makes temperature a property a thermometer can compare. The other three are the first, second and third law.",
        },
        {
          q: "A gas is heated from 300 K to 600 K. What happens to the average kinetic energy of its particles?",
          choices: ["It doubles", "It rises by a factor of about 1.4", "It rises by 300 joules", "It quadruples"],
          answer: 0,
          explain: "On the Kelvin scale temperature is proportional to the mean kinetic energy, so twice the kelvins is twice the energy.",
        },
        {
          q: "In the two-box lab the left box holds 180 particles at 600 K and the right one 120 particles at 200 K. Where does the common temperature end up?",
          choices: ["At 400 K, halfway", "At 600 K", "At 440 K, nearer the larger group", "At 360 K, nearer the smaller group"],
          answer: 2,
          explain: "Energy is shared per particle: (180 · 600 + 120 · 200) / 300 = 440 K. The larger group pulls the result its way.",
        },
        {
          q: "Why is the zero of the gas thermometer’s line called an extrapolation?",
          choices: [
            "Because the line is only a guess and has no data",
            "Because the line is continued far beyond the measured range",
            "Because pressure cannot be measured below 0 °C",
            "Because each gas gives a very different zero point when it is measured",
          ],
          answer: 1,
          explain: "The measurements lie between 0 and 100 °C; the zero lies 273 K further out. Different dilute gases agree on it, which is what makes it meaningful.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "heat-and-specific-heat",
      unitId: "u0",
      title: "Heat and Specific Heat",
      subtitle:
        "Heat as energy in transit, Q = m·c·ΔT, why water is slow to warm, how to predict a mixing temperature, and how Joule turned falling weights into warm water.",
      buildsOn: ["temperature"],
      seeAlso: [
        { course: "vector", slug: "heat", label: { en: "Vector: Temperature & Heat", de: "Vector: Temperatur & Wärme" } },
        { course: "nimbus", slug: "sunlight-and-heat", label: { en: "Nimbus: Sunlight and Heat", de: "Nimbus: Sonnenlicht und Wärme" } },
      ],
      Theory: () => (
        <>
          <h2>Heat is a transfer, not a content</h2>
          <p>
            In physics <strong>heat</strong> is the name for energy on the move because of a
            temperature difference. A body does not “contain heat” any more than a lake contains
            rain. What it contains is <strong>internal energy</strong>: the kinetic and potential
            energy of all its particles. Heat is one of the two ways to change that store; the other
            is work, which is the subject of unit 2. The symbol for heat is Q, and its unit is the
            joule, like every other energy.
          </p>
          <p>
            The difference to temperature shows as soon as sizes differ. A glowing nail at 800 °C
            dropped into a bathtub barely warms the water; the lukewarm bath could melt far more ice
            than the nail. High temperature means energetic particles. A large internal energy needs
            many of them.
          </p>

          <h2>The exchange rate: specific heat capacity</h2>
          <p>
            How much energy does it take to warm something? It grows with the mass, with the
            temperature rise, and with a property of the material:
          </p>
          <div className="formula">
            Q = m · c · ΔT
            <span className="note">Q in joules, m in kg, ΔT in K (or °C), c in J/(kg·K)</span>
          </div>
          <p>
            The <strong>specific heat capacity</strong> c says how many joules one kilogram needs
            for one kelvin. The differences between materials are large:
          </p>
          <table>
            <thead>
              <tr><th>Material</th><th>c in J/(kg·K)</th></tr>
            </thead>
            <tbody>
              <tr><td>Water (liquid)</td><td>4,180</td></tr>
              <tr><td>Ice</td><td>2,100</td></tr>
              <tr><td>Air (at constant pressure)</td><td>1,005</td></tr>
              <tr><td>Aluminium</td><td>900</td></tr>
              <tr><td>Iron</td><td>450</td></tr>
              <tr><td>Copper</td><td>385</td></tr>
              <tr><td>Lead</td><td>130</td></tr>
            </tbody>
          </table>
          <p>
            Water stands out. A kilogram of water takes about nine times as much energy per kelvin as
            a kilogram of iron. This is why a pot of water takes so long to boil while the empty pan
            scorches, why hot-water bottles work, and why the sea keeps coasts mild: it soaks up the
            summer and gives it back slowly. The product m · c of a whole object is called its
            <strong> heat capacity</strong>, in J/K.
          </p>

          <h2>Mixing: what one side loses, the other gains</h2>
          <p>
            Bring two bodies together in an insulated container and no energy gets lost: the heat
            given off by the warm one equals the heat taken up by the cool one. Writing that down
            gives the final temperature:
          </p>
          <div className="formula">
            m₁·c₁·(T₁ − T_f) = m₂·c₂·(T_f − T₂) &nbsp;⟹&nbsp; T_f = (m₁c₁T₁ + m₂c₂T₂) / (m₁c₁ + m₂c₂)
            <span className="note">a weighted mean: each body counts with its heat capacity m·c</span>
          </div>
          <p>
            Two equal amounts of water meet in the middle. A block of iron in the same mass of water
            does not: the water has nine times the heat capacity, so the result lies close to the
            water’s starting temperature. A container that measures heat this way is a
            <strong> calorimeter</strong>. Real ones are never perfect, because the vessel takes a
            share and the room takes another, and working out those shares is the core capstone.
          </p>

          <h2>Joule’s paddle wheel</h2>
          <p>
            Until the 1840s many scientists pictured heat as a weightless fluid, “caloric”, that
            flowed from hot to cold and was conserved. Doubts had been raised: in 1798 Count Rumford
            noticed that boring cannon barrels produced heat without end, which a conserved fluid
            should not. The decisive measurements were James Prescott Joule’s. He let falling weights
            drive a paddle wheel in an insulated tub of water and measured the tiny warming with a
            very fine thermometer. The same amount of mechanical work always produced the same
            amount of heating: about 4.2 joules for each gram of water and kelvin.
          </p>
          <p>
            Heat is therefore not a substance but a form of energy transfer, and the old unit of
            heat, the calorie, is just 4.186 joules. Food labels still use the kilocalorie
            (1 kcal = 4.186 kJ), which is why they print two numbers.
          </p>
          <div className="callout warn">
            <span className="co-title">Hot water scalds</span>
            <p>
              Water at 60 °C causes a serious burn within seconds, and steam is worse (next lesson).
              Any experiment with hot water in this course is done with care, on a stable surface,
              and by children only together with an adult.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Calorimeter",
        intro: (
          <>
            <p>
              A hot object is about to go into cool water in an ideal, lossless beaker. Set the
              prediction slider to where you think the temperature will settle, then drop the object
              in. The readouts show how close you were and how much heat changed sides.
            </p>
            <ul>
              <li>200 g of iron at 100 °C into 300 g of water at 20 °C: guess first. Most people guess far too high. Why?</li>
              <li>Replace the iron by the same mass of aluminium, then of lead. Which warms the water most?</li>
              <li>Choose “Hot water” as the object with the same mass as the water. Where does the mixture end up now?</li>
              <li>Find a mass of lead that warms 300 g of water as much as 200 g of iron does.</li>
            </ul>
          </>
        ),
        Component: CalorimeterLab,
      },
      problems: [
        {
          prompt: "How much heat is needed to warm 1.5 kg of water from 15 °C to 100 °C? Use c = 4,180 J/(kg·K) and answer in kJ.",
          answer: 532.95,
          unit: "kJ",
          hint: "Q = m · c · ΔT with ΔT = 85 K.",
          explain: "Q = 1.5 kg · 4,180 J/(kg·K) · 85 K = 532,950 J ≈ 533 kJ.",
        },
        {
          prompt: "200 g of water at 80 °C are mixed with 300 g of water at 20 °C in an ideal calorimeter. What is the final temperature in °C?",
          answer: 44,
          unit: "°C",
          hint: "Same material, so c cancels: a mean weighted by the masses.",
          explain: "T_f = (200 · 80 + 300 · 20) / 500 = 22,000 / 500 = 44 °C.",
        },
        {
          prompt:
            "A 250 g block of metal at 100 °C is put into 400 g of water at 20 °C. The mixture settles at 24.6 °C. What is the specific heat capacity of the metal in J/(kg·K)? (Water: 4,180 J/(kg·K), ideal calorimeter.)",
          answer: 408,
          unit: "J/(kg·K)",
          tolerancePct: 3,
          hint: "Heat taken up by the water = heat given off by the metal. Solve for c of the metal.",
          explain: "Water gains 0.4 · 4,180 · 4.6 = 7,691 J. The metal loses 0.25 · c · 75.4, so c = 7,691 / 18.85 ≈ 408 J/(kg·K), close to copper.",
        },
      ],
      quiz: [
        {
          q: "Which statement uses the word “heat” the way physics does?",
          choices: [
            "The oven contains a lot of heat",
            "Heat is another word for a high temperature",
            "Heat rises because it is lighter than cold",
            "Heat flowed from the oven into the dough",
          ],
          answer: 3,
          explain: "Heat is energy being transferred because of a temperature difference. What a body contains is internal energy.",
        },
        {
          q: "Equal masses of water and iron each receive 1,000 J of heat. Which warms more?",
          choices: [
            "The iron, about nine times as much as the water",
            "The water, because it stores energy better than any metal",
            "Both by the same amount",
            "The iron, about twice as much as the water",
          ],
          answer: 0,
          explain: "ΔT = Q / (m · c). Iron’s c is about a ninth of water’s, so its temperature rise is about nine times larger.",
        },
        {
          q: "1 kg of water at 60 °C is mixed with 2 kg of water at 30 °C, without losses. What is the final temperature?",
          choices: ["45 °C", "50 °C", "40 °C", "35 °C"],
          answer: 2,
          explain: "(1 · 60 + 2 · 30) / 3 = 40 °C. The larger amount pulls the result towards its own temperature.",
        },
        {
          q: "What did Joule’s paddle-wheel experiment show?",
          choices: [
            "That water cannot be heated by stirring",
            "That a fixed amount of mechanical work always produces the same amount of heating",
            "That heat is a weightless fluid called caloric, which flows out of a body when it is rubbed",
            "That falling weights lose mass as they fall",
          ],
          answer: 1,
          explain: "Work and heat are two ways of transferring the same quantity, energy, at a fixed exchange rate.",
        },
        {
          q: "Why do coastal regions have milder winters and cooler summers than regions far inland?",
          choices: [
            "Sea water is salty, and salt absorbs heat",
            "The sea’s large heat capacity stores summer energy and releases it slowly",
            "Sea air is always more humid, and humid air holds the cold out like a blanket",
            "The sea reflects most of the sunlight in summer",
          ],
          answer: 1,
          explain: "Water needs a lot of energy per kelvin and there is a great deal of it, so the sea changes temperature slowly and buffers the land beside it.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "phase-changes",
      unitId: "u0",
      title: "Phase Changes and Latent Heat",
      subtitle:
        "Why the thermometer stands still while ice melts and water boils, how much energy the plateaus swallow, why evaporation cools, and how pressure moves the boiling point.",
      buildsOn: ["heat-and-specific-heat"],
      seeAlso: [{ course: "catalyst", slug: "states", label: { en: "Catalyst: Solid, Liquid, Gas", de: "Catalyst: Fest, flüssig, gasförmig" } }],
      Theory: () => (
        <>
          <h2>Heating without warming</h2>
          <p>
            Put a pot of ice from the freezer on a steady flame and watch a thermometer. The
            temperature climbs to 0 °C and then stops. The flame keeps delivering energy, but for
            minutes the reading does not move, until the last crystal is gone. Then it climbs again,
            stops a second time at 100 °C, and stays there until the pot is dry.
          </p>
          <p>
            During these plateaus the energy does not make the particles faster. It goes into
            pulling them apart against the forces that hold them together: first out of the fixed
            places of the crystal, later out of the liquid altogether. This is potential energy, and
            a thermometer, which responds to kinetic energy, cannot see it. Hence the old name
            <strong> latent heat</strong>, “hidden” heat.
          </p>
          <div className="formula">
            Q = m · L
            <span className="note">L in J/kg: L_f for melting (fusion), L_v for boiling (vaporisation)</span>
          </div>

          <h2>The numbers for water</h2>
          <table>
            <thead>
              <tr><th>Step for 1 kg of water</th><th>Energy</th></tr>
            </thead>
            <tbody>
              <tr><td>Warm ice from −20 °C to 0 °C</td><td>42 kJ</td></tr>
              <tr><td>Melt the ice at 0 °C</td><td>334 kJ</td></tr>
              <tr><td>Warm the water from 0 °C to 100 °C</td><td>418 kJ</td></tr>
              <tr><td>Boil it away at 100 °C</td><td>2,256 kJ</td></tr>
            </tbody>
          </table>
          <p>
            Melting takes as much energy as warming the same water by 80 K. Boiling takes more than
            five times the energy that brought the water from freezing to the boil. This is why a
            kettle that boils in three minutes would need more than a quarter of an hour to boil
            dry, and why ice cubes cool a drink so much better than the same mass of cold water.
          </p>
          <p>
            The process runs backwards with the same numbers. Steam that condenses on skin hands
            over 2,256 kJ per kilogram before it even starts to cool as water, which is why a steam
            burn is so much worse than one from boiling water. Freezing water releases 334 kJ/kg;
            fruit growers spray blossoms with water on frosty nights so that the freezing water
            keeps the buds at 0 °C.
          </p>

          <h2>Evaporation cools</h2>
          <p>
            A liquid does not need to boil to lose molecules. At any temperature the fastest ones
            near the surface escape. Those are exactly the molecules with the most energy, so the
            average of the ones left behind drops: the liquid cools. Sweat works this way, taking
            about 2.4 kJ from the skin for every gram that evaporates, and so does a wet cloth
            around a bottle. Wind and dry air speed evaporation up; in humid air it nearly stops,
            and heat becomes hard to bear.
          </p>

          <h2>Pressure moves the boiling point</h2>
          <p>
            Water boils when bubbles of vapour can form inside it, and they can only do that when
            the vapour pushes as hard as the surroundings press. Lower the pressure and boiling
            starts earlier; raise it and the water must get hotter first.
          </p>
          <table>
            <thead>
              <tr><th>Where</th><th>Pressure</th><th>Water boils at about</th></tr>
            </thead>
            <tbody>
              <tr><td>Summit of Mount Everest</td><td>0.34 bar</td><td>71 °C</td></tr>
              <tr><td>3,000 m mountain hut</td><td>0.70 bar</td><td>90 °C</td></tr>
              <tr><td>Sea level</td><td>1.013 bar</td><td>100 °C</td></tr>
              <tr><td>Pressure cooker</td><td>about 2 bar</td><td>120 °C</td></tr>
            </tbody>
          </table>
          <p>
            Cooking depends on temperature, not on bubbling: pasta in water boiling at 90 °C takes
            noticeably longer, and a pressure cooker shortens cooking times because its water is
            20 K hotter. The melting point, by contrast, hardly reacts to pressure at all.
          </p>
          <div className="callout warn">
            <span className="co-title">Never heat a sealed container</span>
            <p>
              Water turning to steam wants about 1,600 times its volume. A closed jar or bottle on a
              stove builds pressure until it bursts. Pressure cookers are built for it and have
              safety valves; nothing else in a kitchen is.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Heating Curve",
        intro: (
          <>
            <p>
              A frozen block sits in a beaker on a heater of constant power. The curve on the right
              draws itself: temperature against time, computed from the specific heats and latent
              heats of the substance. The dashed line is the whole curve; the bold part is how far
              the heating has come.
            </p>
            <ul>
              <li>Let it run. Which takes longer: warming the liquid from melting to boiling, or boiling it away?</li>
              <li>Double the mass, then double the power. What happens to the plateaus’ lengths and heights?</li>
              <li>Lower the pressure to 0.3 bar, then raise it to 3 bar. Which plateau moves, and which stays?</li>
              <li>Switch to ethanol. Compare the length of its boiling plateau with water’s at the same settings.</li>
            </ul>
          </>
        ),
        Component: HeatingCurveLab,
      },
      problems: [
        {
          prompt: "How much energy does it take to melt 250 g of ice that is already at 0 °C? (L_f = 334 kJ/kg; answer in kJ.)",
          answer: 83.5,
          unit: "kJ",
          hint: "Q = m · L_f, with the mass in kg.",
          explain: "0.25 kg · 334 kJ/kg = 83.5 kJ.",
        },
        {
          prompt:
            "A 2,000 W kettle keeps heating 0.5 kg of water that has just reached 100 °C. How many seconds until it has boiled dry? (L_v = 2,256 kJ/kg, no losses.)",
          answer: 564,
          unit: "s",
          hint: "Energy needed is m · L_v. Time = energy / power.",
          explain: "0.5 kg · 2,256 kJ/kg = 1,128 kJ. 1,128,000 J / 2,000 W = 564 s, more than nine minutes.",
        },
        {
          prompt:
            "A 30 g ice cube at 0 °C is dropped into 200 g of water at 25 °C in an ideal calorimeter and melts completely. What is the final temperature in °C? (L_f = 334 kJ/kg, c = 4,180 J/(kg·K).)",
          answer: 11.3,
          unit: "°C",
          tolerancePct: 3,
          hint: "The warm water pays for the melting and for warming the melt water from 0 °C to the final temperature.",
          explain: "0.2 · 4,180 · (25 − T) = 0.03 · 334,000 + 0.03 · 4,180 · T. So 20,900 − 836 T = 10,020 + 125.4 T, and T ≈ 11.3 °C.",
        },
      ],
      quiz: [
        {
          q: "A pot of melting ice is heated steadily. Why does its temperature stay at 0 °C until the ice is gone?",
          choices: [
            "The heater switches itself off at 0 °C",
            "Ice reflects the heat back into the flame",
            "The energy goes into breaking the crystal’s bonds rather than into faster motion",
            "Water cannot be warmer than the ice it touches",
          ],
          answer: 2,
          explain: "Latent heat raises the particles’ potential energy. Temperature tracks kinetic energy, which stays the same during the change.",
        },
        {
          q: "Which step needs the most energy for 1 kg of water?",
          choices: [
            "Boiling it away at 100 °C",
            "Melting it at 0 °C",
            "Warming it from 0 °C to 100 °C",
            "Warming the ice from −20 °C to 0 °C",
          ],
          answer: 0,
          explain: "2,256 kJ for boiling, against 418 kJ for the warming, 334 kJ for melting and 42 kJ for warming the ice.",
        },
        {
          q: "Why does sweating cool the body?",
          choices: [
            "Sweat is colder than the skin when it is produced",
            "Wet skin conducts heat to the air much better",
            "Sweat carries salt, and salt lowers the temperature",
            "The fastest molecules escape, and the evaporation takes its latent heat from the skin",
          ],
          answer: 3,
          explain: "Evaporation needs about 2.4 kJ per gram, and that energy comes from the skin. Sweat that drips off without evaporating cools nothing.",
        },
        {
          q: "At a mountain hut at 3,000 m, potatoes take longer to cook. Why?",
          choices: [
            "The thin air carries less heat to the pot",
            "Water boils at about 90 °C there, so it never gets hotter than that",
            "Potatoes are denser at high altitude",
            "The flame burns cooler because of the cold and the thin mountain air",
          ],
          answer: 1,
          explain: "Lower pressure means a lower boiling point. The water bubbles, but at 90 °C, and cooking speed depends on temperature.",
        },
        {
          q: "Why is a burn from steam at 100 °C worse than one from water at 100 °C?",
          choices: [
            "Steam is always much hotter than 100 °C",
            "Steam moves faster than water and hits the skin much harder, like a jet",
            "Condensing steam releases its large latent heat onto the skin",
            "Steam contains more oxygen than water",
          ],
          answer: 2,
          explain: "Each gram that condenses delivers about 2.26 kJ before the resulting water even starts to cool.",
        },
      ],
    },
  ],
};

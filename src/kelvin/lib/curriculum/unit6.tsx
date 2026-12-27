import type { UnitModule } from "./types";
import { BodyHeatLab, CmbLab, HeatStudyLab, ParcelLab } from "@/kelvin/components/labs/labs-unit6";

export const unit6: UnitModule = {
  unit: {
    id: "u6",
    num: 6,
    track: "advanced",
    title: "Thermodynamics at Large",
    blurb:
      "The same four laws run thunderstorms, living cells and the universe. Lift a parcel of moist air until it becomes a cloud, balance the heat budget of your own body, take the temperature of the oldest light and of a black hole, and finish with a measurement at home.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "the-atmosphere-as-an-engine",
      unitId: "u6",
      title: "The Atmosphere as an Engine",
      subtitle:
        "Rising air expands and cools; condensing water pays back latent heat. From the dry adiabat to the thunderstorm and the hurricane as a heat engine between a warm sea and the cold top of the troposphere.",
      buildsOn: ["first-law", "phase-changes", "carnot-and-the-second-law"],
      seeAlso: [
        { course: "nimbus", slug: "stability", label: { en: "Nimbus: Stability", de: "Nimbus: Stabilität" } },
        { course: "nimbus", slug: "tropical-cyclones", label: { en: "Nimbus: Tropical Cyclones", de: "Nimbus: Tropische Wirbelstürme" } },
        { course: "nimbus", slug: "global-circulation", label: { en: "Nimbus: The Global Circulation", de: "Nimbus: Die globale Zirkulation" } },
      ],
      Theory: () => (
        <>
          <h2>A heat engine with no moving parts</h2>
          <p>
            The Earth takes in sunlight mostly at the warm surface and in the tropics, and radiates
            heat to space mostly from the cold upper air and at high latitudes. Heat taken in warm,
            heat rejected cold: that is the layout of a heat engine, and the work it delivers is
            the motion of the air, every wind and storm. Nimbus Academy treats the weather itself;
            this lesson looks at it as thermodynamics, using only what you already have: the first
            law, latent heat and Carnot’s limit.
          </p>

          <h2>Rising air cools</h2>
          <p>
            Pressure falls with height, by about half every 5.5 km. A parcel of air that rises
            therefore expands, and in expanding it does work on the air around it. Air conducts
            heat poorly and the parcel is large, so almost no heat gets in or out on the way: the
            expansion is adiabatic, and the work is paid out of the parcel’s internal energy (unit
            2). Putting the adiabatic law together with the way pressure falls gives a constant
            rate:
          </p>
          <div className="formula">
            dry adiabatic lapse rate = g / c_p = 9.81 / 1005 ≈ 9.8 K per km
            <span className="note">g: gravitational acceleration; c_p: specific heat of air at constant pressure</span>
          </div>
          <p>
            Air sinking down a mountainside is compressed and warms at the same rate, which is the
            warm, dry föhn or chinook wind.
          </p>

          <h2>Clouds: the latent heat comes back</h2>
          <p>
            Cool air can hold less water vapour. At some height the rising parcel reaches its dew
            point, and vapour starts to condense into droplets: that level is the flat
            <strong> cloud base</strong>. A useful rule puts it about 125 m up for every kelvin
            between temperature and dew point at the ground.
          </p>
          <p>
            From here on, every gram that condenses releases 2,500 J of latent heat into the
            parcel, the energy the Sun spent evaporating that water from a sea or a field, perhaps
            days earlier and a thousand kilometres away. The parcel still cools as it rises, but
            more slowly: along the <strong>moist adiabat</strong>, about 4 K/km in warm, humid air
            near the ground and approaching the dry rate high up, where little vapour is left.
          </p>

          <h2>Stable or unstable</h2>
          <p>
            Whether the parcel keeps rising depends on the air around it. If the parcel is warmer
            than its surroundings at the same height it is less dense, and buoyancy pushes it on;
            if it is colder it sinks back. The surrounding air typically cools by 6 to 7 K per km.
            That is less than the dry rate, so a dry parcel given a push returns: the air is
            stable. But it is more than the moist rate, so a parcel that makes it to its cloud
            base can become warmer than its surroundings and then accelerates upwards by itself,
            fed by its own condensation. This <strong>conditional instability</strong> is why fair
            mornings can end in thunderstorms.
          </p>
          <p>
            The area between the two temperature curves, where the parcel is the warmer one,
            measures the work buoyancy can do on each kilogram of rising air; meteorologists call
            it CAPE. A value of 2,000 J/kg would, if nothing were lost, give an updraft of
            √(2 · 2,000) ≈ 63 m/s. Real updrafts reach perhaps half of that, because the parcel
            mixes with drier air and carries the weight of its own rain.
          </p>

          <h2>The hurricane as a Carnot engine</h2>
          <p>
            A tropical cyclone is the cleanest heat engine in the atmosphere. Air spirals in over a
            sea at about 300 K (27 °C), picking up heat and above all water vapour at nearly
            constant temperature; rises in the eyewall, roughly adiabatically; flows out at the top
            of the troposphere at about 200 K, where it loses heat by radiating to space; and
            sinks again far away. Two isotherms and two adiabats: a Carnot cycle, as Kerry Emanuel
            pointed out in the 1980s. Its limit is
          </p>
          <div className="formula">
            η = (T_sea − T_outflow) / T_sea ≈ (300 − 200) / 300 ≈ 1/3
          </div>
          <p>
            The work appears as wind and is used up by friction at the sea surface. The theory
            gives the highest wind speed a storm can sustain for a given sea temperature, and
            explains at once why hurricanes need water of about 26 °C and more, and why they die
            over land: the fuel line, evaporation, is cut.
          </p>

          <h2>How good an engine is it?</h2>
          <p>
            Taken as a whole, the atmosphere is a poor engine. Of the roughly 240 W that every
            square metre absorbs on average, only a few watts, of the order of one per cent, become
            kinetic energy of winds; friction turns that back into heat as fast as it is made. Most
            of the heat is simply carried upwards and polewards and radiated away, creating
            entropy on the way. The Earth as a whole runs on the same bargain as every engine and
            every living thing: it takes in energy as sunlight from a 5,800 K source and returns
            the same amount as infrared at about 255 K, exporting some twenty times more entropy
            than it receives.
          </p>
        </>
      ),
      lab: {
        title: "Lifting a Parcel of Air",
        intro: (
          <>
            <p>
              A parcel is lifted from the ground: at 9.8 K/km while dry, then along the moist
              adiabat, computed in 50 m steps from the saturation pressure of water. The blue line
              is the surrounding air, with a constant cooling rate up to 11 km. The parcel does not
              mix with its surroundings, so the numbers are upper limits.
            </p>
            <ul>
              <li>With the starting values: where is the cloud base? Check the 125 m rule (the dew point at 26 °C and 60 % is about 17.6 °C).</li>
              <li>Move the parcel up. Below the cloud base it is colder than its surroundings. What must happen for the storm to start at all?</li>
              <li>Lower the humidity to 30 %. What happens to the cloud base and to the work available?</li>
              <li>Set the surroundings to cool by only 5 K/km. Can a cloud still grow tall?</li>
              <li>Compare the latent heat released with the work available. What share of the heat becomes motion?</li>
            </ul>
          </>
        ),
        Component: ParcelLab,
      },
      problems: [
        {
          prompt: "Dry air at 25 °C is forced up a mountain 2 km high without condensation. What is its temperature at the top, in °C? (Use 9.8 K/km.)",
          answer: 5.4,
          unit: "°C",
          tolerancePct: 5,
          hint: "It cools by 9.8 K for each kilometre.",
          explain: "25 − 2 · 9.8 = 5.4 °C.",
        },
        {
          prompt: "At the ground it is 25 °C with a dew point of 13 °C. Roughly how high is the cloud base, in metres? (Use 125 m per kelvin.)",
          answer: 1500,
          unit: "m",
          tolerancePct: 3,
          hint: "125 m × (temperature − dew point).",
          explain: "125 · 12 = 1,500 m.",
        },
        {
          prompt: "What is the Carnot limit (in per cent) of a hurricane working between a sea surface at 300 K and an outflow at 200 K?",
          answer: 33.3,
          unit: "%",
          tolerancePct: 2,
          hint: "1 − T_c / T_h.",
          explain: "1 − 200/300 = 33.3 %.",
        },
      ],
      quiz: [
        {
          q: "Why does a rising parcel of dry air cool?",
          choices: [
            "It loses heat to the colder air around it",
            "It expands against the falling pressure and does work at the cost of its internal energy",
            "It moves away from the warm ground and so receives less and less radiation from the surface below it",
            "Its water vapour evaporates",
          ],
          answer: 1,
          explain: "The ascent is nearly adiabatic. The work of expansion comes from the internal energy, at 9.8 K per kilometre.",
        },
        {
          q: "Why does saturated air cool more slowly with height than dry air?",
          choices: [
            "Moist air is heavier",
            "Clouds absorb sunlight",
            "Water vapour conducts heat from the ground much better than dry air",
            "Condensing vapour releases latent heat into the parcel",
          ],
          answer: 3,
          explain: "About 2,500 J per gram of condensed water offset part of the adiabatic cooling.",
        },
        {
          q: "When does a lifted parcel keep rising by itself?",
          choices: [
            "When it is warmer, and so less dense, than the surrounding air at the same height",
            "When it is colder than the surrounding air",
            "Whenever it contains water vapour",
            "Only over the sea",
          ],
          answer: 0,
          explain: "Buoyancy depends on the density difference at equal pressure, and that is set by temperature.",
        },
        {
          q: "Where does a hurricane take in its heat, and where does it reject it?",
          choices: [
            "In from the Sun directly, out into the sea",
            "In from the cold upper air, out at the sea surface, where the rain falls",
            "In at the warm sea surface, out at the cold top of the troposphere",
            "In from the land, out over the ocean",
          ],
          answer: 2,
          explain: "Evaporation from water at about 300 K is the heat intake; radiation from the outflow at about 200 K is the rejection.",
        },
        {
          q: "About what share of the sunlight the Earth absorbs becomes kinetic energy of winds?",
          choices: ["About 1 %", "About 33 %", "About 60 %", "About 90 %"],
          answer: 0,
          explain: "Only a few W/m² of some 240 W/m². Most heat is carried and radiated away without doing work.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "life-and-energy",
      unitId: "u6",
      title: "Life and Energy",
      subtitle:
        "Organisms as open systems: order built by exporting entropy, the body’s 100 watts and its heat balance, why big animals live slowly, and why food chains are short.",
      buildsOn: ["entropy-and-heat", "free-energy", "radiation"],
      seeAlso: [
        { course: "helix", slug: "respiration", label: { en: "Helix: Cellular Respiration", de: "Helix: Zellatmung" } },
        { course: "biome", slug: "energy-pyramids", label: { en: "Biome: Energy Pyramids", de: "Biome: Energiepyramiden" } },
      ],
      Theory: () => (
        <>
          <h2>Does life break the second law?</h2>
          <p>
            A growing plant turns air, water and a few salts into leaves of intricate order. An egg
            becomes a bird. Entropy seems to fall of its own accord. Erwin Schrödinger took up the
            puzzle in his 1944 book <em>What Is Life?</em>, and the answer is the one you met with
            the freezing pond: the second law speaks of the total. An organism is an
            <strong> open system</strong>. It takes in energy of low entropy, sunlight or food, and
            gives back the same energy in a form of high entropy: heat at body temperature, carbon
            dioxide, water. The order inside is paid for by a larger disorder exported.
          </p>
          <p>
            A snowflake forms the same way, and so does a convection cell (unit 1): structures that
            arise in a flow of energy and last only while it flows. What sets a living thing apart
            is that it uses the flow to maintain and copy itself. Stop the flow and the second law
            collects: an organism at equilibrium with its surroundings is dead.
          </p>

          <h2>Free energy is the currency</h2>
          <p>
            Cells work at constant temperature, so they cannot be heat engines: there is no
            temperature difference to exploit. They live on <strong>free energy</strong> (unit 4)
            instead. Burning glucose with oxygen has ΔG ≈ −2,870 kJ/mol. The cell does it in many
            small steps and stores part of the free energy in ATP, at about 30 kJ/mol under
            standard conditions; with around 30 ATP per glucose that is roughly a third of the
            total, and the rest becomes heat at once. Helix follows the chemistry. The same
            accounting applies to every step that runs uphill in a cell: it is coupled to one that
            runs further downhill, so that the sum has a negative ΔG.
          </p>

          <h2>A hundred watts</h2>
          <p>
            An adult at rest converts about 7 to 8 MJ of food energy per day, which is roughly
            80 to 100 W, the power of an old light bulb, and nearly all of it ends as heat. Muscles
            are among the best converters in the body and still turn only about a quarter of the
            free energy they use into mechanical work; a cyclist delivering 200 W to the pedals
            produces some 600 W of heat as well.
          </p>
          <p>
            That heat must leave, or body temperature climbs by more than 1 K every hour at rest
            and far faster during exercise. The body uses every mechanism of unit 1:
          </p>
          <ul>
            <li><strong>Radiation</strong> to walls and sky, usually the largest share indoors.</li>
            <li><strong>Convection</strong> to the air, much stronger in wind.</li>
            <li><strong>Evaporation</strong> of sweat, and of water from the lungs: 2.4 kJ per gram. It is the only one that still works when the surroundings are warmer than the skin.</li>
          </ul>
          <p>
            In humid heat sweat no longer evaporates, and the last route closes. A wet-bulb
            temperature of about 35 °C, where air at 35 °C is saturated, is regarded as the
            theoretical limit that even a resting, healthy person in the shade cannot survive for
            many hours; real limits lie lower. In the lab you can run the balance at different
            temperatures and see when evaporation has to take over.
          </p>
          <div className="callout warn">
            <span className="co-title">Take heat seriously</span>
            <p>
              Dizziness, headache, nausea or confusion in the heat are warning signs. Stop, get
              into the shade, drink, and get help if they do not pass quickly. Do not test your
              own limits as an experiment.
            </p>
          </div>

          <h2>Size sets the pace</h2>
          <p>
            Heat is produced throughout a body’s volume and leaves through its surface. A larger
            animal has less surface for each kilogram, so it loses heat more slowly and needs less
            power per kilogram. A shrew eats its own weight every day and its heart beats a
            thousand times a minute; an elephant’s beats thirty times. Across mammals from mouse
            to elephant the resting power grows roughly with the ¾ power of the mass, a rule found
            by Max Kleiber in 1932 (pure surface scaling would give ⅔; the exact reason for ¾ is
            still argued over).
          </p>

          <h2>Why food chains are short</h2>
          <p>
            A plant stores at most a few per cent of the sunlight that falls on it as chemical
            energy. An animal that eats the plant spends most of what it takes in on staying alive
            and passes on, as its own flesh, around a tenth. The next eater gets a tenth of that.
            Biome Academy draws this as a pyramid of energy. Thermodynamically it is the cost of
            running open systems far from equilibrium: at each step most of the free energy is
            degraded to heat. After three or four steps too little is left to support another,
            which is why there are no predators of eagles.
          </p>
        </>
      ),
      lab: {
        title: "The Body’s Heat Balance",
        intro: (
          <>
            <p>
              A simple steady-state balance for an adult with 1.8 m² of skin at 33.5 °C: heat flows
              through the clothing and then leaves by radiation and convection side by side; a
              tenth of the turnover leaves with the breath. Whatever is left must go by evaporation. The model assumes air dry enough for all that sweat to evaporate; in humid air it cannot, and the body overheats sooner. If more leaves than is produced, the body cools.
            </p>
            <ul>
              <li>Resting indoors at 22 °C: how is the heat shared between the routes? How much sweat is needed?</li>
              <li>Raise the air temperature step by step to 40 °C. What happens to radiation and convection, and what takes over?</li>
              <li>Run hard at 25 °C. How much water per hour must evaporate? Switch the wind on.</li>
              <li>Rest at −10 °C in indoor clothes, then in winter clothes. What does the verdict say?</li>
              <li>The last two entropy readouts: where is the entropy created?</li>
            </ul>
          </>
        ),
        Component: BodyHeatLab,
      },
      problems: [
        {
          prompt: "A person converts 8.64 MJ of food energy per day. What is the average power in watts?",
          answer: 100,
          unit: "W",
          hint: "A day has 86,400 s.",
          explain: "8,640,000 J / 86,400 s = 100 W.",
        },
        {
          prompt: "A runner must get rid of 600 W by evaporation alone. How many grams of sweat must evaporate per hour? (2.4 kJ per gram)",
          answer: 900,
          unit: "g",
          tolerancePct: 2,
          hint: "Energy per hour = 600 W · 3,600 s. Divide by 2,400 J/g.",
          explain: "2,160,000 J / 2,400 J/g = 900 g.",
        },
        {
          prompt: "A body gives off 100 W of heat to surroundings at 293 K. How much entropy does it hand to the surroundings each second, in W/K?",
          answer: 0.341,
          unit: "W/K",
          tolerancePct: 2,
          hint: "Entropy flow = heat flow / temperature.",
          explain: "100 W / 293 K ≈ 0.341 W/K, about 29 kJ/K per day.",
        },
      ],
      quiz: [
        {
          q: "How can a living organism build and keep its internal order without violating the second law?",
          choices: [
            "Living matter is exempt from the second law",
            "It creates energy inside its cells",
            "It takes in low-entropy energy and exports more entropy than its order removes",
            "It is a closed system at equilibrium",
          ],
          answer: 2,
          explain: "The organism is an open system. Heat and waste carry more entropy out than the decrease inside.",
        },
        {
          q: "Why can cells not work as heat engines?",
          choices: [
            "They are too small",
            "There is no usable temperature difference inside them, so they must live on free energy",
            "They contain water",
            "Heat engines need metal parts",
          ],
          answer: 1,
          explain: "A heat engine needs a hot and a cold side. At constant temperature the useful work comes from ΔG of chemical reactions.",
        },
        {
          q: "Which way of losing heat still works when the air is warmer than the skin?",
          choices: ["Radiation", "Convection in still air", "Conduction", "Evaporation of sweat"],
          answer: 3,
          explain: "The other three then carry heat into the body. Evaporation takes 2.4 kJ per gram as long as the air is not saturated.",
        },
        {
          q: "Why does a mouse need far more food per kilogram of body mass than an elephant?",
          choices: [
            "It has much more surface per kilogram, so it loses heat faster",
            "Its food contains less energy",
            "Its body temperature is very much higher than that of a full-grown elephant",
            "It moves more slowly",
          ],
          answer: 0,
          explain: "Heat production goes with volume, heat loss with surface. Small bodies have a large surface for their mass.",
        },
        {
          q: "Why do food chains rarely have more than four or five links?",
          choices: [
            "Large predators are too slow",
            "Predators avoid each other",
            "Only about a tenth of the energy reaches the next link; the rest is degraded to heat",
            "There is not enough space on land",
          ],
          answer: 2,
          explain: "Each organism spends most of its intake on staying alive. After a few steps almost nothing is left to feed on.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "heat-death-and-black-holes",
      unitId: "u6",
      title: "Heat Death and Black Holes",
      subtitle:
        "The third law and absolute zero, the 2.725 K glow of the early universe, why the cosmos began with low entropy, black holes that have a temperature, and the long road to equilibrium.",
      buildsOn: ["entropy-as-counting", "radiation"],
      seeAlso: [
        { course: "orbit", slug: "big-bang", label: { en: "Orbit: The Big Bang", de: "Orbit: Der Urknall" } },
        { course: "orbit", slug: "stellar-deaths", label: { en: "Orbit: How Stars Die", de: "Orbit: Wie Sterne sterben" } },
      ],
      Theory: () => (
        <>
          <h2>The third law</h2>
          <p>
            You have met the zeroth, first and second laws. The third, due to Walther Nernst
            (1906), concerns the bottom of the temperature scale: as the temperature approaches
            absolute zero, the entropy of a perfect crystal approaches zero, because only one
            microstate is left (W = 1, ln W = 0). A consequence is that <strong>absolute zero
            cannot be reached in a finite number of steps</strong>. Every cooling method removes
            entropy, and the colder the object, the less each step can remove. Laboratories have
            come within a billionth of a kelvin and less, but never to zero.
          </p>

          <h2>The coldest light</h2>
          <p>
            Point a microwave antenna at any empty patch of sky and it receives a faint, even glow.
            Arno Penzias and Robert Wilson found it by accident in 1964. It is the
            <strong> cosmic microwave background</strong>: light released about 380,000 years after
            the Big Bang, when the universe had cooled to about 3,000 K and its glowing gas turned
            transparent. Since then space has expanded about 1,100-fold and stretched every
            wavelength with it.
          </p>
          <p>
            In 1990 the COBE satellite measured its spectrum. It is a black-body curve (unit 1) at
            2.725 K, peaking near 160 GHz, and it fits Planck’s formula more exactly than any
            spectrum ever measured in a laboratory: the early universe was in thermal equilibrium
            to a few parts in a hundred thousand. Stretching a black-body spectrum gives another
            black-body spectrum at a lower temperature, which is why it is still one today. You
            can fit the temperature yourself in the lab; Orbit Academy tells the story of the
            discovery.
          </p>

          <h2>The puzzle of the low-entropy beginning</h2>
          <p>
            Unit 4 explained the arrow of time by counting: systems move towards macrostates with
            more microstates. But that only works if they <em>start</em> in a state with few. Every
            irreversible process around you, from a cooling cup to a burning star, traces back to
            the fact that the early universe had very low entropy.
          </p>
          <p>
            That seems to contradict the last section: a gas in thermal equilibrium has maximal
            entropy. It does, as long as gravity plays no part. For a gas in a box, spread evenly
            is the most probable state. With gravity it is the reverse: clumping releases energy
            that heats the matter and is radiated away, creating far more entropy than the clumping
            removes. The smooth early universe was like a ball balanced at the top of a hill. Stars
            are what rolling down looks like, and the low entropy of smooth matter under gravity
            is the store every star, and so all life, draws on. Why the universe started that way
            is an open question.
          </p>

          <h2>Black holes have entropy</h2>
          <p>
            The end point of clumping is a black hole. In 1972 Jacob Bekenstein proposed that a
            black hole has an entropy proportional to the area of its horizon; otherwise one could
            destroy entropy by throwing hot gas in. In 1974 Stephen Hawking, who had set out to
            refute the idea, showed that black holes then must also have a temperature and radiate:
          </p>
          <div className="formula">
            T ≈ 6.2 × 10⁻⁸ K × (mass of the Sun / mass of the hole)
            <span className="note">the Hawking temperature; the entropy is about 10⁷⁷ k × (mass in solar masses)²</span>
          </div>
          <p>
            The numbers are extreme. A black hole of one solar mass is at 60 billionths of a
            kelvin, far colder than the 2.725 K sky, so today it takes in more radiation than it
            gives off. Its entropy, about 10⁷⁷ k, is some 10¹⁹ times that of the Sun it might have
            come from. The giant black holes in the centres of galaxies hold by far most of the
            entropy in the observable universe. And black holes are strange thermodynamic objects:
            as they lose energy they get <em>hotter</em>, so their heat capacity is negative.
          </p>
          <p>
            Hawking radiation has never been observed; for every known black hole it is hopelessly
            weak. It rests on calculations that combine quantum theory with gravity in a regime
            where both are trusted, and it is widely accepted, but it is a prediction.
          </p>

          <h2>The long evening</h2>
          <p>
            In the 1850s Kelvin and Helmholtz drew the conclusion that the second law suggests: a
            universe that runs down. As far as present knowledge goes, the outline looks like this.
            Stars will keep forming for perhaps 10¹⁴ years, until the gas is used up. The remnants
            cool. Black holes outlast everything else and then evaporate by Hawking radiation: one
            of solar mass in about 10⁶⁷ years, the largest in 10¹⁰⁰ years or so. What remains is an
            ever thinner, ever colder gas of photons and stray particles in an expanding space,
            with no temperature differences left to run anything: the <strong>heat death</strong>.
            It is not a hot end, and not a sudden one. It is equilibrium.
          </p>
          <p>
            These time spans assume that physics as now known holds over ranges nobody can test,
            that the expansion continues, and say nothing certain about questions such as whether
            protons decay. Treat them as the best current extrapolation. What is not in doubt is
            nearer at hand: every engine, storm and cell in this course runs on the way from that
            low-entropy start, and thermodynamics is the bookkeeping of the trip.
          </p>
        </>
      ),
      lab: {
        title: "The Coldest Light and the Coldest Objects",
        intro: (
          <>
            <p>
              Two views. In the first, the white points lie on the measured spectrum of the sky
              (stylised: twelve points on the 2.725 K curve, not the original data) with a black-body
              curve laid over them. In the second, the line is the Hawking temperature against mass.
            </p>
            <ul>
              <li>The curve starts at 2.725 K and runs through all the points. Move the temperature away. How sensitive is the fit: what does a change of 0.05 K do to the distance readout?</li>
              <li>Where is the peak of the fitted curve? Check it with Wien’s law in its frequency form, about 58.8 GHz per kelvin.</li>
              <li>In the second view: how cold is a black hole of ten solar masses? Does it shrink or grow today?</li>
              <li>What mass has a black hole that is exactly as warm as the sky? Compare with the Moon.</li>
              <li>Double the mass. By what factor does the entropy grow, and by what factor the lifetime?</li>
            </ul>
          </>
        ),
        Component: CmbLab,
      },
      quiz: [
        {
          q: "What does the third law of thermodynamics imply about absolute zero?",
          choices: [
            "It was reached in several laboratories as early as 1995",
            "It is the temperature of empty space",
            "It cannot be reached in a finite number of steps",
            "Below it, entropy becomes negative",
          ],
          answer: 2,
          explain: "Each cooling step removes less entropy the colder it gets. Zero can be approached as closely as one likes, never attained.",
        },
        {
          q: "What is the cosmic microwave background?",
          choices: [
            "Radiation from all the stars of the Milky Way together",
            "Light from the hot early universe, stretched by the expansion to a 2.725 K black-body spectrum",
            "Radio noise from the Earth’s atmosphere",
            "Hawking radiation from distant black holes",
          ],
          answer: 1,
          explain: "It was released when the universe became transparent at about 3,000 K, and its wavelengths have been stretched about 1,100-fold since.",
        },
        {
          q: "Why did the smooth, evenly spread matter of the early universe have low entropy?",
          choices: [
            "Because it was very cold",
            "Because there were few particles",
            "Because smooth gas always has low entropy",
            "Because under gravity, clumping creates entropy, so the smooth state is far from the maximum",
          ],
          answer: 3,
          explain: "Without gravity, spread out is the most probable state. With gravity, clumped matter plus the radiation it releases has far more entropy.",
        },
        {
          q: "How does the Hawking temperature of a black hole depend on its mass?",
          choices: [
            "The more massive, the colder",
            "The more massive, the hotter",
            "It is the same for all black holes",
            "It depends only on the hole’s age",
          ],
          answer: 0,
          explain: "T is inversely proportional to the mass. A black hole that loses mass heats up.",
        },
        {
          q: "What is meant by the “heat death” of the universe?",
          choices: [
            "The universe ends in a great fire",
            "All stars explode at the same time",
            "A state of equilibrium with no temperature differences left to drive any process",
            "The moment the Sun burns out",
          ],
          answer: 2,
          explain: "Work needs a difference. When entropy has reached its maximum, energy is still there but nothing more can happen with it.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "home-heat-study",
      unitId: "u6",
      title: "Project: A Home Heat Study",
      subtitle:
        "The final capstone: record the cooling curve of a cup of warm water, fit Newton’s law of cooling, and use it to compare a lid, a different cup or a wrapped one.",
      buildsOn: ["convection", "radiation", "kitchen-calorimetry"],
      Theory: () => (
        <>
          <h2>The task</h2>
          <p>
            A warm cup cools because it loses heat by convection, radiation and evaporation (unit
            1). All three grow with the temperature lead over the room, so to a good approximation
            the rate of cooling is proportional to that lead. This is
            <strong> Newton’s law of cooling</strong>, and it leads to an exponential approach to
            room temperature:
          </p>
          <div className="formula">
            T(t) = T_room + (T_start − T_room) · e^(−t/τ)
            <span className="note">τ, the time constant, is the time in which the lead falls to 37 % (1/e); it halves every 0.69 τ</span>
          </div>
          <p>
            The time constant is the cup’s heat capacity divided by its heat loss per kelvin. It is
            a single number that says how well the cup keeps warm, and you can measure it with a
            thermometer and a clock. Then you change one thing and measure again.
          </p>

          <h2>What you need</h2>
          <ul>
            <li>A thermometer that reads to 0.5 °C or better, a clock or timer, a kitchen scale.</li>
            <li>Two cups or mugs, something to cover one with (a saucer), a towel or a sock for wrapping.</li>
            <li>Warm tap water, pen and paper.</li>
          </ul>
          <div className="callout warn">
            <span className="co-title">Safety</span>
            <p>
              Use warm tap water of about 50 °C, not boiling water: it gives a clear curve and
              cannot scald badly. Water above 60 °C scalds within seconds; steam is worse. Keep the
              cups away from the table’s edge and from small children; children carry out the
              study with an adult. Do not heat sealed containers, and do not use dry ice or liquid
              nitrogen at home.
            </p>
          </div>

          <h2>The method</h2>
          <ol>
            <li>Note the room temperature. Keep the cup out of sunlight and draughts.</li>
            <li>Weigh 250 g of warm water into the cup. Put the thermometer in, wait half a minute, start the clock and note the first reading.</li>
            <li>Read the temperature after 5, 10, 20 and 30 minutes. Stir gently before each reading.</li>
            <li>Enter the readings in the workbench. Note the time constant and how well the curve fits.</li>
            <li><strong>Before the second run</strong>, write down a prediction: what will a lid do to the time constant? Then repeat with the lid on, same cup, same amount of water, same starting temperature.</li>
            <li>Run at least one more variant: a wrapped cup, a different material, half the water.</li>
          </ol>

          <h2>Reading the result</h2>
          <p>
            Compare time constants, not final temperatures: τ does not depend on exactly where you
            started. A longer τ means better insulation. From τ and the mass of water the workbench
            also gives the heat loss in watts per kelvin of lead, which you can set against what
            unit 1 would predict for the cup’s surface.
          </p>
          <p>
            Look at where the fitted curve misses your points. Newton’s law is an approximation:
            evaporation grows faster than in proportion at high temperatures, so an open cup of
            hot water usually cools quicker at the start than the fit says. If your lid changes τ
            a lot, you have measured how much of the loss was evaporation.
          </p>
          <p>
            Write the study up on a page: question, method, table, graph, result with an honest
            estimate of its uncertainty, and one thing you would do differently.
          </p>
        </>
      ),
      lab: {
        title: "The Cooling-Curve Workbench",
        intro: (
          <>
            <p>
              Enter the room temperature and your five readings with the sliders (arrow keys step
              by 0.1 K). The workbench fits Newton’s law by a straight line through the logarithm
              of the lead over the room. The values shown at the start are an invented example.
            </p>
            <ul>
              <li>Change one reading by half a degree. How much does the time constant move? That is the uncertainty of your result.</li>
              <li>Compare the prediction for 60 minutes with a real reading at 60 minutes.</li>
              <li>How do the time constants with and without a lid compare?</li>
            </ul>
          </>
        ),
        Component: HeatStudyLab,
      },
      checklist: [
        { id: "hs-safety", text: "Read the safety note: warm tap water of about 50 °C only, cups away from the edge, children with an adult." },
        { id: "hs-kit", text: "Gathered a thermometer, a timer, a kitchen scale, two cups, a saucer as a lid, a towel, pen and paper." },
        { id: "hs-room", text: "Measured and noted the room temperature; chose a place without sunlight or draughts." },
        { id: "hs-run1", text: "Recorded the first cooling curve: readings at 0, 5, 10, 20 and 30 minutes for 250 g of water in an open cup." },
        { id: "hs-fit", text: "Entered the readings in the workbench and noted the time constant and the largest gap between readings and curve." },
        { id: "hs-predict", text: "Wrote down a prediction for the run with a lid before starting it." },
        { id: "hs-run2", text: "Recorded the cooling curve with a lid, with the same cup, the same amount of water and the same starting temperature." },
        { id: "hs-run3", text: "Recorded a third variant (wrapped cup, different material or half the water)." },
        { id: "hs-compare", text: "Compared the time constants and worked out the heat loss per kelvin for each variant." },
        { id: "hs-error", text: "Estimated the uncertainty by shifting one reading by half a degree in the workbench." },
        { id: "hs-report", text: "Wrote a one-page report: question, method, table, graph, result with uncertainty, and one improvement." },
      ],
    },
  ],
};

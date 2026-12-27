import type { UnitModule } from "./types";
import { ConvectionLab, RadiationLab, WallLab } from "@/kelvin/components/labs/labs-unit1";

export const unit1: UnitModule = {
  unit: {
    id: "u1",
    num: 1,
    title: "Heat on the Move",
    blurb:
      "Heat has three ways to travel: handed from particle to particle, carried along by a moving fluid, or sent across empty space as radiation. Build a wall layer by layer and read its U-value, heat a fluid from below until it starts to turn, and find out why a thermos is silvered.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "conduction",
      unitId: "u1",
      title: "Conduction",
      subtitle:
        "Fourier’s law, conductors and insulators, why metal feels colder than wood at the same temperature, and what the U-value of a wall or window says.",
      buildsOn: ["heat-and-specific-heat"],
      Theory: () => (
        <>
          <h2>Handing energy along</h2>
          <p>
            Hold one end of a metal spoon in hot soup and the other end warms up, although no metal
            has moved. The fast-trembling atoms at the hot end jostle their neighbours, those jostle
            theirs, and energy travels down the spoon. This is <strong>conduction</strong>: heat
            transport through matter that itself stays in place. In metals the free electrons do
            most of the carrying, which is why good conductors of electricity are also good
            conductors of heat.
          </p>

          <h2>Fourier’s law</h2>
          <p>
            Joseph Fourier put conduction into a formula in the early 1800s. Through a flat slab,
            the heat flow per second grows with the area and with the temperature difference, and
            shrinks with the thickness:
          </p>
          <div className="formula">
            P = λ · A · ΔT / d
            <span className="note">P in watts, A in m², d in m, λ (thermal conductivity) in W/(m·K)</span>
          </div>
          <p>The material constant λ spans more than four powers of ten:</p>
          <table>
            <thead>
              <tr><th>Material</th><th>λ in W/(m·K)</th></tr>
            </thead>
            <tbody>
              <tr><td>Copper</td><td>400</td></tr>
              <tr><td>Aluminium</td><td>235</td></tr>
              <tr><td>Steel</td><td>50</td></tr>
              <tr><td>Concrete</td><td>2.1</td></tr>
              <tr><td>Glass</td><td>1.0</td></tr>
              <tr><td>Brick, water</td><td>0.6</td></tr>
              <tr><td>Softwood</td><td>0.13</td></tr>
              <tr><td>Mineral wool</td><td>0.035</td></tr>
              <tr><td>Still air</td><td>0.026</td></tr>
            </tbody>
          </table>
          <p>
            Still air is one of the best insulators there is. Wool, down, foam and double glazing
            all work the same way: they hold air in pockets too small for it to circulate. The
            material itself is mostly there to stop the air from moving.
          </p>

          <h2>Why metal feels cold</h2>
          <p>
            A steel railing and a wooden bench that have stood in the same room all night have the
            same temperature. The steel still feels much colder. Your skin, at about 33 °C, is
            warmer than both and loses heat on contact. Steel carries that heat away quickly, so the
            skin’s surface cools to nearly the steel’s temperature; wood carries it away slowly, and
            the skin stays warm. Nerves report the temperature of the skin, not of the object. The
            hand is a poor thermometer and a good heat-flow meter.
          </p>

          <h2>Layers add like resistors</h2>
          <p>
            For a wall, builders turn Fourier’s law round. Each layer gets a
            <strong> thermal resistance</strong> R = d / λ, in m²·K/W, and resistances of layers one
            behind the other simply add. Two more are added for the thin films of air that cling to
            the inner and outer surface (about 0.13 and 0.04 m²·K/W). The reciprocal of the sum is
            the <strong>U-value</strong>:
          </p>
          <div className="formula">
            U = 1 / (R_si + d₁/λ₁ + d₂/λ₂ + … + R_se) &nbsp;&nbsp;&nbsp; P = U · A · ΔT
            <span className="note">U in W/(m²·K): watts through each square metre per kelvin of difference</span>
          </div>
          <table>
            <thead>
              <tr><th>Building part</th><th>Typical U in W/(m²·K)</th></tr>
            </thead>
            <tbody>
              <tr><td>Single glazing</td><td>about 5.8</td></tr>
              <tr><td>Modern double glazing</td><td>about 1.1</td></tr>
              <tr><td>Triple glazing</td><td>about 0.6</td></tr>
              <tr><td>Old solid brick wall, 24 cm</td><td>about 1.7</td></tr>
              <tr><td>The same wall with 12 cm of mineral wool</td><td>about 0.25</td></tr>
            </tbody>
          </table>
          <p>
            The temperature falls across each layer in proportion to its resistance. In an
            uninsulated wall much of the drop happens in the air film on the room side, so the
            wall’s inner surface is cold: it feels draughty, and moisture from the room air can
            condense on it. Insulation moves the drop into the insulation and keeps the inner
            surface warm.
          </p>
          <div className="callout note">
            <span className="co-title">What the simple formula leaves out</span>
            <p>
              Real walls have studs, window frames and corners where heat finds shortcuts (thermal
              bridges), and walls store heat, so they respond to a cold night with a delay. The
              steady, one-dimensional picture is the right first estimate, not the whole story.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "A Wall of Layers",
        intro: (
          <>
            <p>
              Build a wall from up to three layers, counted from the room outwards. The amber line
              is the temperature on its way through the wall, including the two air films at the
              surfaces. The readouts give the U-value and what it costs on a winter day.
            </p>
            <ul>
              <li>Start with the brick wall alone (set layer 2 to “no layer”). How cold is its inner surface at −5 °C outside?</li>
              <li>Add mineral wool centimetre by centimetre. Which centimetres save the most: the first four or the last four?</li>
              <li>Where does most of the temperature drop happen once the wool is in? Does it matter whether the wool is layer 1 or layer 2 for the U-value? For the brick’s temperature?</li>
              <li>Replace the wool by the same thickness of concrete, then of steel. What do you conclude about “thick walls keep warm”?</li>
            </ul>
          </>
        ),
        Component: WallLab,
      },
      problems: [
        {
          prompt: "What is the thermal resistance R = d/λ of 20 cm of mineral wool with λ = 0.035 W/(m·K)? Answer in m²·K/W.",
          answer: 5.71,
          unit: "m²·K/W",
          hint: "Use metres: 0.20 m divided by 0.035 W/(m·K).",
          explain: "R = 0.20 / 0.035 ≈ 5.71 m²·K/W.",
        },
        {
          prompt: "A wall of 30 m² has a U-value of 0.25 W/(m²·K). Inside it is 20 °C, outside −5 °C. How many watts flow through it?",
          answer: 187.5,
          unit: "W",
          hint: "P = U · A · ΔT with ΔT = 25 K.",
          explain: "0.25 · 30 · 25 = 187.5 W.",
        },
        {
          prompt:
            "A wall consists of 24 cm of brick (λ = 0.6) and 10 cm of mineral wool (λ = 0.035), with surface resistances 0.13 and 0.04 m²·K/W. What is its U-value in W/(m²·K)?",
          answer: 0.292,
          unit: "W/(m²·K)",
          tolerancePct: 3,
          hint: "Add the four resistances, then take the reciprocal.",
          explain: "R = 0.13 + 0.24/0.6 + 0.10/0.035 + 0.04 = 0.13 + 0.40 + 2.857 + 0.04 = 3.427. U = 1/3.427 ≈ 0.29 W/(m²·K).",
        },
      ],
      quiz: [
        {
          q: "A steel railing and a wooden bench have been in the same room for hours. The steel feels colder because …",
          choices: [
            "steel really has a lower temperature than the wood beside it",
            "steel stores more cold than wood",
            "steel conducts heat away from the skin faster",
            "wood produces a little heat of its own",
          ],
          answer: 2,
          explain: "Both are at room temperature. The skin senses its own surface temperature, which drops further on the better conductor.",
        },
        {
          q: "According to Fourier’s law, what happens to the heat flow through a slab if its thickness is doubled and nothing else changes?",
          choices: ["It halves", "It doubles", "It stays the same", "It falls to a quarter"],
          answer: 0,
          explain: "P = λ · A · ΔT / d: the flow is inversely proportional to the thickness.",
        },
        {
          q: "Why are wool, down and foam good insulators?",
          choices: [
            "Their fibres are very dense and conduct far worse than still air",
            "They reflect heat radiation back to the body",
            "They generate warmth by friction",
            "They trap air in pockets too small for it to circulate",
          ],
          answer: 3,
          explain: "Still air has a very low conductivity. The material’s main job is to keep the air from moving.",
        },
        {
          q: "A window has U = 1.1 W/(m²·K) and an area of 2 m². It is 20 °C inside and 0 °C outside. What is the heat flow?",
          choices: ["22 W", "44 W", "110 W", "11 W"],
          answer: 1,
          explain: "P = U · A · ΔT = 1.1 · 2 · 20 = 44 W.",
        },
        {
          q: "In the wall lab, insulation is added to a bare brick wall. What happens to the temperature of the wall’s inner surface?",
          choices: [
            "It falls, because less heat reaches it",
            "It rises towards the room temperature",
            "It stays the same; only the heat flow changes",
            "It rises above the room temperature",
          ],
          answer: 1,
          explain: "With less heat flowing, the drop across the inner air film shrinks, so the surface is closer to room temperature.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "convection",
      unitId: "u1",
      title: "Convection",
      subtitle:
        "Heat carried by moving fluid: buoyancy, convection cells, the sea breeze, why radiators mostly do not radiate, and why a lid saves so much energy.",
      buildsOn: ["conduction"],
      seeAlso: [
        { course: "nimbus", slug: "sunlight-and-heat", label: { en: "Nimbus: Sunlight and Heat", de: "Nimbus: Sonnenlicht und Wärme" } },
        { course: "nimbus", slug: "stability", label: { en: "Nimbus: Stability", de: "Nimbus: Stabilität" } },
      ],
      Theory: () => (
        <>
          <h2>The fluid does the carrying</h2>
          <p>
            Water and air are poor conductors, and yet a pan of water heats through in minutes and
            a radiator warms a whole room. The fluid itself moves and takes its internal energy
            along. This is <strong>convection</strong>, and wherever a liquid or gas is free to
            move it usually beats conduction by a wide margin.
          </p>

          <h2>Buoyancy starts it</h2>
          <p>
            Almost every fluid expands when warmed, so a warm parcel is less dense than its cooler
            surroundings and is pushed upwards, just as a cork is in water. Cooler, denser fluid
            sinks to take its place, is warmed in turn, and a circulation is set up:
            <strong> natural convection</strong>. It needs gravity and a temperature difference in
            the right direction. Heating from below drives it; heating from above produces a stable
            layering with the lightest fluid on top, and nothing turns. This is why the heating
            element of a kettle sits at the bottom, and why a lake warmed by the summer sun stays
            cold underneath.
          </p>
          <p>
            If a fan or a pump moves the fluid instead, it is <strong>forced convection</strong>:
            the fan oven, the car radiator, blowing on hot soup.
          </p>

          <h2>From rest to rolls to turbulence</h2>
          <p>
            Heat a thin layer of fluid gently from below and at first nothing moves; heat is
            conducted upwards. The fluid’s own stickiness (viscosity) and its conduction smooth
            away any small disturbance. Only when the temperature difference passes a threshold
            does the layer start to turn over, and then it organises itself into regular
            <strong> convection cells</strong>: fluid rises in one place, sinks beside it, and the
            pattern repeats. Henri Bénard photographed such cells in 1900, and Lord Rayleigh
            explained the threshold in 1916. Push the heating much further and the tidy rolls break
            up into irregular, turbulent motion.
          </p>
          <p>
            The same sequence appears at every scale: in a pan of soup, in the granules on the
            Sun’s surface (each about a thousand kilometres across), in the slow creep of the
            Earth’s mantle, and in the atmosphere.
          </p>

          <h2>Convection you live in</h2>
          <ul>
            <li>
              <strong>Sea breeze.</strong> On a sunny day land warms faster than water (unit 0: the
              sea has the larger heat capacity). Air rises over the land, and cooler air flows in
              from the sea near the ground. At night the land cools faster and the circulation
              reverses.
            </li>
            <li>
              <strong>Radiators.</strong> In spite of the name, an ordinary radiator gives off most
              of its heat by convection: air warmed at its surface rises, spreads under the ceiling,
              cools and returns along the floor. That is why radiators sit low, traditionally under
              the window, where the rising warm air meets the cold air falling off the glass.
            </li>
            <li>
              <strong>Wind chill.</strong> A thin film of still air clings to skin and insulates it.
              Wind strips the film away, so moving air at 0 °C cools you much faster than still air
              at 0 °C, although the temperature is the same.
            </li>
          </ul>

          <h2>Newton’s law of cooling</h2>
          <p>
            For an object losing heat to moving air or water, a simple rule works well when the
            temperature difference is not too large: the heat flow is proportional to the surface
            area and to the difference.
          </p>
          <div className="formula">
            P = h · A · (T − T_room)
            <span className="note">h is the heat transfer coefficient in W/(m²·K): roughly 5–10 for still room air, far more with wind</span>
          </div>
          <p>
            Since the loss shrinks as the object approaches room temperature, it cools quickly at
            first and ever more slowly later: an exponential approach, which you will measure
            yourself in the advanced capstone.
          </p>

          <h2>Why a lid matters</h2>
          <p>
            An open pot loses heat in two ways a lid stops. Warm, moist air rises freely off the
            surface and is replaced by fresh air (convection), and with it goes water vapour, each
            gram of which took 2.3 kJ of latent heat out of the water. For a pot near boiling,
            evaporation is the larger of the two losses. A lid keeps the saturated air in place.
            Bringing water to the boil with the lid on takes noticeably less energy and time, and
            keeping it simmering takes a fraction of the power.
          </p>
        </>
      ),
      lab: {
        title: "A Layer Heated from Below",
        intro: (
          <>
            <p>
              A fluid layer between a hot plate below and a cold plate above. The colours show
              temperature, the dark dots drift with the flow. The model keeps only the three
              simplest patterns of flow and temperature (it is the model Edward Lorenz studied in
              1963), so it shows the onset and the character of convection, not every eddy. The
              slider sets the heating r, measured in units of the value at which motion starts.
            </p>
            <ul>
              <li>Set r below 1 and start again. What do the dots do, and how is the heat getting through?</li>
              <li>Raise r slowly past 1. From which value do the dots start to circle? How much more heat does the roll carry than conduction alone at r = 4, and at r = 15?</li>
              <li>Start again several times at r = 4. Does the roll always turn the same way?</li>
              <li>Go above r = 25. Describe the chart on the right. Can you predict the next reversal?</li>
            </ul>
          </>
        ),
        Component: ConvectionLab,
      },
      quiz: [
        {
          q: "Why does the heating element of a kettle sit at the bottom?",
          choices: [
            "So that water warmed there rises and the whole content circulates",
            "Because heat always travels upwards, in liquids and even in solid metal",
            "So that the element is protected from the steam",
            "Because cold water conducts electricity better",
          ],
          answer: 0,
          explain: "Heating from below makes the warm, lighter water rise and sets up convection. Heated from the top, the water would form a stable warm layer.",
        },
        {
          q: "A thin fluid layer is heated very gently from below. What happens?",
          choices: [
            "Turbulence sets in immediately",
            "Convection rolls form at any temperature difference, however small",
            "Nothing moves; heat is conducted until a threshold is passed",
            "The fluid moves downwards at the heated plate",
          ],
          answer: 2,
          explain: "Viscosity and conduction damp small disturbances. Only above a critical temperature difference does the layer start to overturn.",
        },
        {
          q: "During a sunny afternoon at the coast, which way does the wind near the ground usually blow?",
          choices: [
            "From the land to the sea, because the land is warmer and pushes its air outwards",
            "Along the coast, parallel to the shoreline",
            "There is no regular pattern",
            "From the sea to the land, replacing the air rising over the warm land",
          ],
          answer: 3,
          explain: "Land warms faster. Air rises over it, and cooler sea air flows in below: the sea breeze.",
        },
        {
          q: "Why does wind make cold air feel colder?",
          choices: [
            "Moving air always has a lower temperature than still air does",
            "It removes the insulating film of still air at the skin",
            "Wind compresses the air against the skin",
            "It increases the radiation from the skin",
          ],
          answer: 1,
          explain: "The thermometer reads the same. The heat transfer coefficient rises because the insulating boundary layer is thinned.",
        },
        {
          q: "What is the main reason a lid saves energy on a pot of nearly boiling water?",
          choices: [
            "The lid reflects heat radiation back into the water",
            "It stops evaporation, which carries away large amounts of latent heat",
            "The lid raises the boiling point of the water considerably, as a pressure cooker does",
            "A lid makes the pot’s base conduct better",
          ],
          answer: 1,
          explain: "Every gram of vapour that escapes takes about 2.3 kJ with it. A normal lid raises the pressure only negligibly.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "radiation",
      unitId: "u1",
      title: "Radiation",
      subtitle:
        "Every body glows: the Stefan–Boltzmann law, Wien’s displacement law, black and shiny surfaces, how a thermos defeats all three transport routes, and the Earth’s energy balance in one line.",
      buildsOn: ["convection"],
      seeAlso: [
        { course: "orbit", slug: "starlight", label: { en: "Orbit: Reading Starlight", de: "Orbit: Sternenlicht lesen" } },
        { course: "nimbus", slug: "climate-change", label: { en: "Nimbus: Climate Change", de: "Nimbus: Klimawandel" } },
      ],
      Theory: () => (
        <>
          <h2>Heat across empty space</h2>
          <p>
            The Sun warms your face across 150 million kilometres of vacuum. Neither conduction nor
            convection can do that; both need matter. The third route is
            <strong> thermal radiation</strong>: electromagnetic waves sent out by every body simply
            because it has a temperature. The trembling charges in matter act as tiny antennas. You
            radiate, the walls radiate, an ice cube radiates. What you feel as warm or cold is the
            difference between what you send out and what you receive.
          </p>

          <h2>How much: the Stefan–Boltzmann law</h2>
          <div className="formula">
            P = ε · σ · A · T⁴
            <span className="note">σ = 5.67 × 10⁻⁸ W/(m²·K⁴); T in kelvin; ε between 0 and 1 is the emissivity of the surface</span>
          </div>
          <p>
            The fourth power is steep. Doubling the absolute temperature multiplies the radiated
            power by sixteen. A square metre at room temperature (293 K) emits about 420 W; at
            1,000 K it emits 57 kW. Josef Stefan found the law from measurements in 1879, and his
            former student Ludwig Boltzmann derived it from theory in 1884.
          </p>
          <p>
            A body in a room also absorbs the radiation of its surroundings, so the net loss is
            what counts:
          </p>
          <div className="formula">
            P_net = ε · σ · A · (T⁴ − T_room⁴)
          </div>
          <p>
            For a person (about 1.8 m² of skin and clothing at around 30 °C in a 20 °C room) this
            comes to roughly a hundred watts, a large part of the body’s heat loss at rest.
          </p>

          <h2>Which colour: Wien’s displacement law</h2>
          <p>
            A glowing body sends out a broad mixture of wavelengths, with a peak that moves towards
            shorter wavelengths as the temperature rises:
          </p>
          <div className="formula">
            λ_max = b / T
            <span className="note">b = 2.898 × 10⁻³ m·K; in handy units: λ_max in µm ≈ 2,898 / T in K</span>
          </div>
          <p>
            At room temperature the peak lies near 10 µm, deep in the infrared, invisible to the
            eye but plain to a thermal camera. A stove element at 1,000 K peaks at 2.9 µm; only the
            short-wave tail of its spectrum reaches the visible, and it glows dull red. The Sun’s
            surface at about 5,800 K peaks near 0.5 µm, in the middle of the range our eyes evolved
            to use. The exact shape of the spectrum is Planck’s law, whose explanation in 1900
            opened quantum physics.
          </p>

          <h2>Black, white and shiny</h2>
          <p>
            A surface that absorbs radiation well also emits it well, at the same wavelength; this
            is Kirchhoff’s law. An ideal absorber and emitter (ε = 1) is called a
            <strong> black body</strong>. Matt black paint comes close (ε ≈ 0.95), and so, in the
            infrared, do skin, water, paper and most paints of any visible colour. Polished metal
            is the exception: it reflects almost everything and therefore emits almost nothing
            (ε ≈ 0.05).
          </p>
          <p>
            A <strong>thermos flask</strong>, invented by James Dewar in 1892, blocks all three
            routes at once. The gap between its double walls is evacuated: no conduction, no
            convection. The walls facing the gap are silvered: almost no radiation. What remains
            leaks through the stopper and the thin glass neck.
          </p>

          <h2>The Earth’s energy balance in one line</h2>
          <p>
            A planet has no other way to get rid of heat than to radiate it into space. Sunlight
            delivers about 1,361 W/m² at the Earth’s distance; the planet reflects about 30 % and
            absorbs the rest over its disc, while it radiates from its whole surface, four times
            the area of the disc:
          </p>
          <div className="formula">
            (1 − 0.30) · 1361 / 4 = σ · T⁴ &nbsp;⟹&nbsp; T ≈ 255 K
            <span className="note">1361 W/m² is the solar constant; 255 K is −18 °C</span>
          </div>
          <p>
            That is the temperature at which the Earth radiates to space, and it matches what
            satellites see. The surface is about 33 K warmer (around +15 °C on average), because
            the atmosphere is fairly transparent to sunlight but absorbs much of the infrared
            coming up from the ground and radiates part of it back down: the greenhouse effect.
            Nimbus takes the story from there.
          </p>
        </>
      ),
      lab: {
        title: "Every Body Glows",
        intro: (
          <>
            <p>
              Two views. “Spectrum” shows how a body at the chosen temperature spreads its radiation
              over the wavelengths, with the visible band shaded. “Cooling race” lets a matt black
              cup and a polished silver cup, each with 300 g of water at 90 °C and a lid, cool in a
              20 °C room; the curves are computed from the radiation law plus convection.
            </p>
            <ul>
              <li>Step the temperature from 300 K to 5,800 K. At which temperature does the peak enter the visible band? By what factor does the power grow from 300 K to 600 K?</li>
              <li>At 2,700 K (an old filament lamp), how much of the curve lies inside the visible band? What does that say about such a lamp’s efficiency?</li>
              <li>In the cooling race, how far ahead is the silver cup after an hour in room air?</li>
              <li>Switch to vacuum. Now what is the silver cup? How long would the black one stay above 60 °C?</li>
            </ul>
          </>
        ),
        Component: RadiationLab,
      },
      problems: [
        {
          prompt: "At what wavelength (in µm) does the radiation of a 3,000 K lamp filament peak? Use λ_max = 2,898 µm·K / T.",
          answer: 0.966,
          unit: "µm",
          hint: "Divide 2,898 by the temperature in kelvin.",
          explain: "2,898 / 3,000 ≈ 0.966 µm, just beyond the red end of the visible range: most of the output is infrared.",
        },
        {
          prompt: "How much power does one square metre of a black surface at 500 K radiate? (σ = 5.67 × 10⁻⁸ W/(m²·K⁴); answer in W.)",
          answer: 3544,
          unit: "W",
          hint: "500⁴ = 6.25 × 10¹⁰.",
          explain: "5.67 × 10⁻⁸ · 6.25 × 10¹⁰ = 3,544 W.",
        },
        {
          prompt: "A star has twice the surface temperature of the Sun and the same size. By what factor is its radiated power larger?",
          answer: 16,
          unit: "times",
          hint: "The power goes with the fourth power of the temperature.",
          explain: "2⁴ = 16.",
        },
      ],
      quiz: [
        {
          q: "Which way of transporting heat works through a vacuum?",
          choices: ["Conduction", "Natural convection", "Forced convection", "Radiation"],
          answer: 3,
          explain: "Radiation is electromagnetic waves and needs no matter. Conduction and convection both do.",
        },
        {
          q: "The absolute temperature of a glowing body is doubled. What happens to the power it radiates?",
          choices: ["It doubles", "It rises exactly eightfold", "It rises sixteenfold", "It rises fourfold"],
          answer: 2,
          explain: "Stefan–Boltzmann: P is proportional to T⁴, and 2⁴ = 16.",
        },
        {
          q: "An iron bar is heated and its glow changes from dull red to orange to yellow-white. Which law describes this?",
          choices: [
            "Wien’s law: the peak moves to shorter wavelengths as the temperature rises",
            "Fourier’s law: the bar conducts heat better and better as its temperature rises",
            "Newton’s law of cooling",
            "The zeroth law of thermodynamics",
          ],
          answer: 0,
          explain: "λ_max = b / T. As T rises, more of the spectrum falls into the visible range and its balance shifts from red towards blue.",
        },
        {
          q: "Why are the inner walls of a thermos flask silvered?",
          choices: [
            "Silver conducts heat away from the liquid and into the vacuum",
            "A shiny surface emits and absorbs very little radiation",
            "Silver kills bacteria in the drink",
            "The coating makes the glass stronger",
          ],
          answer: 1,
          explain: "The vacuum stops conduction and convection; the mirror coating (low emissivity) stops most of the radiation.",
        },
        {
          q: "Balancing absorbed sunlight against emitted radiation gives the Earth a temperature of about 255 K. Why is the surface about 33 K warmer?",
          choices: [
            "Heat from the Earth’s hot interior flows up through the crust and makes up the difference",
            "The oceans store heat from earlier, warmer ages",
            "The calculation ignores that the Earth is a sphere",
            "The atmosphere absorbs infrared from the ground and radiates part of it back down",
          ],
          answer: 3,
          explain: "That is the greenhouse effect. Geothermal heat is tiny by comparison, and the factor 4 in the balance already accounts for the sphere.",
        },
      ],
    },
  ],
};

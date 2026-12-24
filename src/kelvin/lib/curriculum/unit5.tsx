import type { UnitModule } from "./types";
import { CycleCompareLab, PhaseDiagramLab, RankineLab } from "@/kelvin/components/labs/labs-unit5";

export const unit5: UnitModule = {
  unit: {
    id: "u5",
    num: 5,
    track: "advanced",
    title: "Real Machines and Real Matter",
    blurb:
      "Most of the world’s electricity still comes from boiling water. Follow the steam through a power plant on a T–s diagram, read the phase diagrams of water and carbon dioxide from the triple point to the critical point, and compare the Otto, Diesel, Brayton, Stirling and Carnot cycles between the same two temperatures.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "steam-and-power-plants",
      unitId: "u5",
      title: "Steam and Power Plants",
      subtitle:
        "The Rankine cycle: boiler, turbine, condenser and pump; why plants want high pressure, superheated steam and a cold river; cooling towers and combined heat and power.",
      buildsOn: ["carnot-and-the-second-law", "phase-changes", "entropy-and-heat"],
      Theory: () => (
        <>
          <h2>Still boiling water</h2>
          <p>
            Coal, gas, nuclear fission, biomass, concentrated sunlight and geothermal heat have one
            thing in common: in a power plant each is a way of boiling water. The steam drives a
            turbine, the turbine drives a generator. Well over half of the world’s electricity is made this way or with gas turbines. The cycle the water goes through is named after
            the Scottish engineer William Rankine, who analysed it in the 1850s.
          </p>

          <h2>Four stations</h2>
          <ol>
            <li>
              <strong>Feed pump.</strong> Liquid water is pumped up to boiler pressure, 100 bar or
              more. Liquids are almost incompressible, so this takes very little work, about one
              per cent of what the turbine delivers. This is the great advantage of using a
              substance that condenses: a gas turbine spends more than half of its turbine’s work
              on driving its own compressor.
            </li>
            <li>
              <strong>Boiler.</strong> The water is heated to its boiling point at that pressure
              (311 °C at 100 bar), evaporated, and the steam is then <strong>superheated</strong>
              well beyond the boiling point, typically to 540–600 °C.
            </li>
            <li>
              <strong>Turbine.</strong> The steam expands through rows of blades down to the
              pressure of the condenser and does work. It cools as it expands, and towards the end
              part of it condenses into fine droplets.
            </li>
            <li>
              <strong>Condenser.</strong> The exhaust steam is condensed on tubes cooled by river
              water or by a cooling tower, at 30–40 °C. Steam at that temperature has a pressure of
              only about 0.05 bar, so the turbine exhausts into a near vacuum, which is a large
              part of why it delivers so much work. The latent heat given off here is the heat the
              cycle must reject.
            </li>
          </ol>

          <h2>Reading the T–s diagram</h2>
          <p>
            Plot temperature against the entropy of one kilogram of water. Under the dashed dome,
            liquid and steam exist side by side; to its left is liquid, to its right steam. The
            cycle runs up the left flank (heating the water), straight across at boiling
            temperature (evaporating), up and to the right (superheating), straight down
            (expansion in an ideal turbine: no heat, no change of entropy), and back along the
            bottom (condensing). By the last unit, the area under the upper path is the heat taken
            in, the strip under the condenser line down to absolute zero is the heat rejected, and
            the area between is the work.
          </p>
          <p>
            Carnot’s limit is set by the highest and lowest temperature. But most of the heat
            enters well below the highest temperature, while the water is still warming and
            boiling. What counts is the <strong>mean temperature of heat intake</strong>; the ideal
            cycle’s efficiency is exactly 1 − T<sub>condenser</sub> / T<sub>mean</sub>. Every
            improvement of the steam cycle is a way of raising that mean or lowering the bottom:
          </p>
          <ul>
            <li><strong>Higher boiler pressure</strong> raises the boiling temperature and with it the level of the long horizontal stretch.</li>
            <li><strong>Superheating</strong> adds heat at the top and, as important, keeps the steam drier at the turbine exit. Droplets hitting blades at several hundred metres per second erode them; designers want no more than about 10–12 % moisture.</li>
            <li><strong>A colder condenser</strong> lowers the bottom. This is why plants stand by rivers and seas and are a little more efficient in winter.</li>
            <li><strong>Reheating</strong> the steam halfway through the turbine and <strong>preheating</strong> the feed water with steam bled from the turbine go further in the same direction (the lab leaves these out).</li>
          </ul>
          <p>
            The best coal plants reach about 45 %. A combined-cycle gas plant puts a gas turbine
            (heat intake at 1,400 °C and more) on top of a steam cycle that runs on its exhaust,
            and exceeds 60 %. Nuclear plants of the common pressurised-water type must keep their
            steam below about 290 °C and manage about 33 %.
          </p>

          <h2>Where the rest goes</h2>
          <p>
            A plant with 40 % efficiency rejects 60 % of its heat at 30–40 °C. The plume above a
            cooling tower is that heat leaving as evaporated water; it is water, not smoke.
            At that temperature the heat is nearly useless. But if the steam is taken out of the
            turbine a little earlier, at 80–120 °C, it can heat buildings through a district
            heating network. Such <strong>combined heat and power</strong> gives up a little
            electricity and uses 80–90 % of the fuel’s energy in total.
          </p>
          <div className="callout note">
            <span className="co-title">About the lab’s steam</span>
            <p>
              Engineers take the properties of water and steam from steam tables. The lab uses
              simple formulas instead (a vapour-pressure equation, a rule for the latent heat,
              constant mean specific heats). Its efficiencies agree with table-based calculations to within one or two percentage points, and all the trends are right. The share of droplets at the turbine exit comes out a few points too high: at the starting settings the lab shows about 25 %, steam tables give about 22 %.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "A Steam Cycle on the T–s Diagram",
        intro: (
          <>
            <p>
              An ideal Rankine cycle without reheating or feed-water preheating. The green area is
              the work per kilogram of steam; the violet strip is the heat the condenser must
              reject. The bars compare the cycle with Carnot’s limit between the same extreme
              temperatures.
            </p>
            <ul>
              <li>At 100 bar and 540 °C the Carnot limit is far above the cycle. Read the mean temperature of heat intake and explain the gap.</li>
              <li>Lower the live steam temperature until the steam is only just saturated. What happens to the efficiency, and what to the droplets at the turbine exit?</li>
              <li>Even at 540 °C the exit steam is wetter than a turbine tolerates. Real plants of this pressure reheat the steam halfway through the turbine. Which setting would you change to get below 12 % droplets without reheating, and what does it cost?</li>
              <li>Raise the pressure from 20 to 180 bar at 540 °C. Efficiency improves. What gets worse?</li>
              <li>How many percentage points does a condenser at 20 °C gain over one at 50 °C?</li>
            </ul>
          </>
        ),
        Component: RankineLab,
      },
      problems: [
        {
          prompt: "A power plant burns fuel releasing 2,500 MW of heat and delivers 1,000 MW of electricity. How much heat must its cooling system carry away, in MW?",
          answer: 1500,
          unit: "MW",
          hint: "First law for a cycle: heat in = work + heat out.",
          explain: "2,500 − 1,000 = 1,500 MW. The efficiency is 40 %.",
        },
        {
          prompt: "An ideal steam cycle takes in its heat at a mean temperature of 600 K and condenses at 300 K. What is its efficiency in per cent?",
          answer: 50,
          unit: "%",
          hint: "η = 1 − T_condenser / T_mean.",
          explain: "1 − 300/600 = 50 %.",
        },
        {
          prompt: "A cooling tower must get rid of 1,500 MW by evaporating water (about 2.4 MJ per kg at tower temperature). How many kilograms of water evaporate per second?",
          answer: 625,
          unit: "kg",
          tolerancePct: 2,
          hint: "1,500 MJ per second divided by 2.4 MJ/kg.",
          explain: "1,500 / 2.4 = 625 kg every second, 37.5 tonnes a minute.",
        },
      ],
      quiz: [
        {
          q: "Why does the feed pump of a steam plant need so little work compared with the turbine’s output?",
          choices: [
            "Because it runs on a separate fuel",
            "Because liquid water is almost incompressible",
            "Because the water is hot when pumped",
            "Because the pump only ever works at very low pressure",
          ],
          answer: 1,
          explain: "Work is p·ΔV, and a liquid’s volume hardly changes. Compressing a gas to the same pressure costs far more.",
        },
        {
          q: "What does superheating the steam achieve?",
          choices: [
            "It lowers the pressure in the boiler",
            "It makes the condenser unnecessary",
            "It raises the mean temperature of heat intake and keeps the steam drier in the turbine",
            "It turns the steam back into water",
          ],
          answer: 2,
          explain: "Heat added at the top raises efficiency, and the expansion ends with fewer droplets that would erode the blades.",
        },
        {
          q: "On a T–s diagram, what is the area enclosed by an ideal cycle?",
          choices: ["The net work per kilogram", "The heat rejected", "The entropy created per cycle", "The boiler pressure"],
          answer: 0,
          explain: "Heat is the area under a path; heat in minus heat out is the area in between.",
        },
        {
          q: "Why is the condenser kept as cold as the river or the weather allows?",
          choices: [
            "To protect the turbine blades and the generator behind them from overheating",
            "To make the steam easier to pump",
            "To save cooling water",
            "Because a lower temperature of heat rejection raises the efficiency",
          ],
          answer: 3,
          explain: "η = 1 − T_condenser / T_mean. It also lowers the exhaust pressure, so the steam expands further.",
        },
        {
          q: "What is the white plume above a cooling tower?",
          choices: [
            "Smoke from the fuel",
            "Carbon dioxide",
            "Water droplets from evaporated cooling water, carrying the rejected heat",
            "Steam leaking from the turbine",
          ],
          answer: 2,
          explain: "The tower cools the condenser’s water by evaporating part of it. The exhaust gases of a fossil plant leave through a separate stack.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "real-gases-and-phase-diagrams",
      unitId: "u5",
      title: "Real Gases and Phase Diagrams",
      subtitle:
        "Van der Waals’s two corrections, the p–T map of a substance, the triple point and the critical point, why ice floats on its own melt and why dry ice never does.",
      buildsOn: ["gas-laws", "phase-changes"],
      seeAlso: [{ course: "catalyst", slug: "states", label: { en: "Catalyst: Solids, Liquids, Gases", de: "Catalyst: Fest, flüssig, gasförmig" } }],
      Theory: () => (
        <>
          <h2>When the ideal gas fails</h2>
          <p>
            The ideal gas has no liquid. Compress it and the pressure rises for ever; cool it and
            it shrinks smoothly towards nothing. Real gases condense. In 1873 Johannes Diderik van
            der Waals showed in his doctoral thesis that two modest corrections are enough to
            produce this behaviour:
          </p>
          <div className="formula">
            (p + a·n²/V²) · (V − n·b) = n·R·T
            <span className="note">b: the volume the molecules of one mole take up themselves; a: the strength of their mutual attraction</span>
          </div>
          <ul>
            <li>The molecules have a size, so the room they can move in is V − n·b. You saw this in the gas-law lab: discs give a higher pressure than points.</li>
            <li>The molecules attract each other at short range. A molecule about to hit the wall is held back by its neighbours, which lowers the pressure by an amount that grows with the square of the density.</li>
          </ul>
          <p>
            At low density both corrections vanish and the ideal gas law returns. At high density
            and low temperature attraction wins, and the equation describes a substance that splits
            into a dense and a thin phase: liquid and vapour. The same attraction explains why a
            real gas usually cools when it expands through a valve, the effect used to liquefy air
            and in every refrigerator’s expansion valve.
          </p>

          <h2>The map of a substance</h2>
          <p>
            A <strong>phase diagram</strong> shows, for every pressure and temperature, which phase
            is stable. Three curves divide the plane:
          </p>
          <ul>
            <li>the <strong>vapour-pressure curve</strong> between liquid and gas: the boiling point at each pressure (unit 0’s heating-curve lab moved along it);</li>
            <li>the <strong>melting curve</strong> between solid and liquid, nearly vertical because pressure hardly affects melting;</li>
            <li>the <strong>sublimation curve</strong> between solid and gas.</li>
          </ul>
          <p>
            On a curve, two phases exist together in equilibrium: the free energies of the last
            unit are equal. The curves have a slope given by the Clausius–Clapeyron equation, which
            ties it to the latent heat and the change of volume.
          </p>

          <h2>The triple point</h2>
          <p>
            The three curves meet in one point, the only pressure and temperature at which solid,
            liquid and gas coexist. For water it lies at 0.01 °C and 6.1 mbar. It is so sharply
            defined that until 2019 it served to define the kelvin. Below the triple-point pressure
            there is no liquid at all: the solid turns straight into gas.
          </p>
          <p>
            That is everyday experience with carbon dioxide, whose triple point is at 5.2 bar. At
            normal air pressure solid CO₂, “dry ice”, sublimes at −78.5 °C without ever becoming
            wet. Liquid CO₂ exists only under pressure, in a fire extinguisher for instance. And on
            Mars, where the air pressure is about 6 mbar, water ice sublimes for the same reason.
          </p>
          <div className="callout warn">
            <span className="co-title">Not for home experiments</span>
            <p>
              Dry ice at −78.5 °C and liquid nitrogen at −196 °C cause cold burns within seconds,
              and in a closed container or a small room the gas they give off can burst the
              container or displace the air you breathe. They belong in a laboratory with trained
              staff, not in a kitchen.
            </p>
          </div>

          <h2>The critical point</h2>
          <p>
            Follow the vapour-pressure curve upwards. The liquid expands as it gets hotter and the
            vapour gets denser as the pressure rises, until at the <strong>critical point</strong>
            the two have the same density and the difference between them disappears. The curve
            simply ends. For water this happens at 374 °C and 221 bar; for CO₂ at 31 °C and 74 bar.
            Beyond it there is one <strong>supercritical fluid</strong>, as dense as a liquid and as
            mobile as a gas. Supercritical CO₂ is a good and harmless solvent: it takes the
            caffeine out of coffee beans. Above its critical temperature no pressure can liquefy a
            gas, which is why oxygen and nitrogen (−119 °C and −147 °C) resisted all attempts until
            they were cooled first.
          </p>

          <h2>Water’s backward melting curve</h2>
          <p>
            For almost every substance the solid is denser than the liquid, and pressure favours
            the solid: the melting curve leans to the right. Water is an exception. Ice is about 8 % less dense than water, so it floats, lakes freeze from the top and life survives
            underneath. Pressure favours the denser liquid, and the melting curve leans to the
            left: under pressure, ice melts below 0 °C. The effect is small, about 1 K per 135 bar.
            It is often said to explain ice skating, but a skate’s pressure lowers the melting
            point by a fraction of a degree at most; the slipperiness of ice comes mainly from a
            thin mobile layer on its surface and from frictional heating.
          </p>
        </>
      ),
      lab: {
        title: "The Phase Map",
        intro: (
          <>
            <p>
              Pressure (logarithmic, from 1 mbar to 10,000 bar) against temperature. Move the point
              with the sliders or drag it. The curves are simple fits through the measured triple
              and critical points, good for reading off a boiling point to a few degrees. Above about
              2,000 bar water freezes into denser kinds of ice that the chart leaves out, so the
              melting line there is only a rough guide.
            </p>
            <ul>
              <li>Water at 20 °C: lower the pressure until it boils. At what pressure? What is the boiling point on the summit of Everest?</li>
              <li>Take water at −10 °C from 1 bar down to 1 mbar. Which phases do you pass? This is freeze-drying.</li>
              <li>Switch to carbon dioxide at 1 bar and warm it from −100 °C. Where is the liquid? What pressure do you need to see one at 20 °C?</li>
              <li>Go round the critical point from liquid to gas without crossing any curve. What does that say about the difference between a liquid and a gas?</li>
            </ul>
          </>
        ),
        Component: PhaseDiagramLab,
      },
      quiz: [
        {
          q: "Which two properties of real molecules does the van der Waals equation add to the ideal gas?",
          choices: [
            "Their own volume and their mutual attraction",
            "Their mass and their speed",
            "Their colour and their charge",
            "Their rotation and their vibration at high temperature",
          ],
          answer: 0,
          explain: "The constant b accounts for the space the molecules occupy, the constant a for the attraction between them.",
        },
        {
          q: "What is special about the triple point of a substance?",
          choices: [
            "It is the highest temperature at which the solid can exist, whatever the pressure",
            "The substance has three times its normal density there",
            "Above it the substance cannot be liquefied",
            "It is the one pressure and temperature at which solid, liquid and gas coexist",
          ],
          answer: 3,
          explain: "The three coexistence curves meet in a single point. Below its pressure there is no liquid phase.",
        },
        {
          q: "Why does dry ice (solid CO₂) not melt into a puddle at normal air pressure?",
          choices: [
            "Because it is too cold to melt",
            "Because 1 bar is below the pressure of its triple point, so the solid turns directly into gas",
            "Because CO₂ has no liquid phase at all",
            "Because air prevents it from melting",
          ],
          answer: 1,
          explain: "Liquid CO₂ exists only above 5.2 bar. At 1 bar the solid sublimes at −78.5 °C.",
        },
        {
          q: "What happens at the critical point?",
          choices: [
            "The substance breaks down into its chemical elements",
            "Solid, liquid and gas coexist",
            "Liquid and gas become indistinguishable",
            "The pressure falls to zero",
          ],
          answer: 2,
          explain: "The densities of liquid and vapour become equal and the vapour-pressure curve ends. Beyond it there is a single supercritical fluid.",
        },
        {
          q: "Why does the melting curve of water lean towards lower temperatures as the pressure rises?",
          choices: [
            "Because ice is less dense than liquid water, and pressure favours the denser phase",
            "Because water has an unusually high specific heat",
            "Because ice conducts heat better than water",
            "Because pressure always lowers melting points",
          ],
          answer: 0,
          explain: "For most substances the solid is denser and the curve leans the other way. Water’s open ice structure makes it the exception.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "stirling-and-other-cycles",
      unitId: "u5",
      title: "Stirling and Other Cycles",
      subtitle:
        "Otto, Diesel, Brayton, Stirling and Carnot between the same two temperatures: what the shapes on the T–S diagram say about efficiency, and why the best cycle on paper is not the one in your car.",
      buildsOn: ["heat-engines", "entropy-and-heat"],
      Theory: () => (
        <>
          <h2>One recipe, many engines</h2>
          <p>
            Every gas cycle is put together from the four processes of unit 2: compress the gas
            while it is cold, heat it, let it expand while it is hot, cool it. Because hot gas
            pushes harder than cold gas, the expansion gives more work than the compression cost.
            The engines differ in how the heating and cooling are done.
          </p>
          <table>
            <thead>
              <tr><th>Cycle</th><th>Compression / expansion</th><th>Heat in / heat out</th><th>Found in</th></tr>
            </thead>
            <tbody>
              <tr><td>Otto</td><td>adiabatic</td><td>at constant volume</td><td>petrol engines</td></tr>
              <tr><td>Diesel</td><td>adiabatic</td><td>in at constant pressure, out at constant volume</td><td>diesel engines</td></tr>
              <tr><td>Brayton</td><td>adiabatic</td><td>at constant pressure</td><td>gas turbines, jet engines</td></tr>
              <tr><td>Stirling</td><td>isothermal</td><td>at constant volume, through a regenerator</td><td>special uses</td></tr>
              <tr><td>Carnot</td><td>isothermal and adiabatic</td><td>at constant temperature</td><td>textbooks</td></tr>
            </tbody>
          </table>

          <h2>The Brayton cycle</h2>
          <p>
            A gas turbine does the four steps in four different places, with gas flowing through
            steadily: a compressor, a combustion chamber open to the flow (constant pressure), a
            turbine, and the atmosphere as the cooler. Its ideal efficiency depends only on the
            <strong> pressure ratio</strong>:
          </p>
          <div className="formula">
            η_Brayton = 1 − 1 / r_p^((γ−1)/γ)
            <span className="note">r_p = 30 and γ = 1.4 give 62 %</span>
          </div>
          <p>
            A jet engine is a Brayton cycle that takes only enough work from its turbine to drive
            the compressor and uses the rest of the expansion to accelerate the exhaust.
          </p>

          <h2>What the T–S diagram shows</h2>
          <p>
            Draw any cycle on temperature–entropy axes and box it in with the Carnot rectangle
            between its highest and lowest temperature. The cycle’s efficiency falls short of
            Carnot’s to the extent that it fails to fill the box: wherever heat enters below the
            top temperature or leaves above the bottom one. In an Otto cycle heat enters all the
            way up the sloping line from the end of compression to the peak, and leaves all the way
            down from the end of expansion; its mean temperatures of heat intake and rejection are
            far from the extremes. That is the same lesson as in the steam plant.
          </p>

          <h2>Stirling’s regenerator</h2>
          <p>
            In 1816, eight years before Carnot’s book, the Scottish minister Robert Stirling
            patented an engine with an idea that goes to the heart of the matter. His gas is
            sealed in and heated from outside. It is compressed while in contact with the cold
            side and expanded while in contact with the hot side; in between it is pushed back and
            forth through a <strong>regenerator</strong>, a mass of metal mesh. On the way to the
            cold side the hot gas leaves its heat in the mesh; on the way back it picks that heat
            up again.
          </p>
          <p>
            With an ideal regenerator the heating and cooling at constant volume cost nothing from
            outside. Heat from the source enters only during the isothermal expansion at the top
            temperature, and leaves only during the isothermal compression at the bottom. All
            exchange with the outside happens at the two extreme temperatures, so the ideal
            Stirling cycle reaches the Carnot efficiency, although it is not a Carnot cycle.
            Switch the regenerator off in the lab to see what it is worth.
          </p>

          <h2>Why your car has no Carnot engine</h2>
          <p>
            Efficiency on paper is one requirement among several.
          </p>
          <ul>
            <li><strong>Power.</strong> Isothermal steps require heat to flow in while the gas does work, across a small temperature difference: that is slow. A Carnot cycle also encloses a thin sliver on the p–V diagram, so it delivers little work for its size and peak pressure. Try it in the lab.</li>
            <li><strong>Heat transfer.</strong> Burning fuel inside the cylinder (Otto, Diesel) puts the heat into the gas at once, with no wall in between. Stirling engines must push all their heat through heater tubes, which makes them heavy and slow to respond.</li>
            <li><strong>Materials.</strong> The gas in a petrol engine reaches 2,500 K for milliseconds, while the walls stay cool. A turbine blade sits in the hot stream continuously, which holds the gas entering a power-plant turbine to roughly 1,700–1,900 K even with cooled single-crystal blades.</li>
          </ul>
          <p>
            Stirling engines survive where their strengths count: they run silently on any source
            of heat. They are used in some submarines, with solar concentrators, and, run backwards,
            as coolers that reach very low temperatures.
          </p>
        </>
      ),
      lab: {
        title: "Five Cycles, One Pair of Temperatures",
        intro: (
          <>
            <p>
              All cycles use the same amount of air and start from 300 K; you choose the highest
              temperature and the compression ratio (for Brayton the pressure ratio). The dashed
              rectangle on the right is the Carnot cycle between the same extremes.
            </p>
            <ul>
              <li>Otto at 10 : 1 and Diesel at 20 : 1: which is more efficient? And at the same ratio?</li>
              <li>How much of the Carnot rectangle does the Otto cycle fill? What happens as you raise the compression ratio?</li>
              <li>Compare Stirling with and without its regenerator.</li>
              <li>Select Carnot. It reaches the limit. Now compare its work per cycle and the shape of its loop on the p–V diagram with the others.</li>
            </ul>
          </>
        ),
        Component: CycleCompareLab,
      },
      problems: [
        {
          prompt: "What is the ideal efficiency (in per cent) of a gas turbine with pressure ratio 20 and γ = 1.4? (20^0.2857 ≈ 2.354)",
          answer: 57.5,
          unit: "%",
          tolerancePct: 1,
          hint: "η = 1 − 1 / r_p^((γ−1)/γ).",
          explain: "1 − 1/2.354 = 0.575.",
        },
        {
          prompt: "An ideal Stirling engine with a perfect regenerator works between 900 K and 300 K. What is its efficiency in per cent?",
          answer: 66.7,
          unit: "%",
          tolerancePct: 1,
          hint: "With a perfect regenerator it reaches the Carnot value.",
          explain: "1 − 300/900 = 66.7 %.",
        },
        {
          prompt: "In a gas turbine the turbine delivers 800 kJ per kg of air and the compressor takes 450 kJ per kg. The heat supplied is 900 kJ per kg. What is the efficiency in per cent?",
          answer: 38.9,
          unit: "%",
          tolerancePct: 1,
          hint: "Net work = turbine work − compressor work.",
          explain: "(800 − 450) / 900 = 0.389.",
        },
      ],
      quiz: [
        {
          q: "On what does the efficiency of the ideal Brayton cycle depend?",
          choices: ["On the peak temperature and nothing else", "On the size of the turbine", "On the pressure ratio (and γ)", "On the fuel used"],
          answer: 2,
          explain: "η = 1 − r_p^(−(γ−1)/γ). The peak temperature sets how much work each kilogram of air delivers.",
        },
        {
          q: "What does the regenerator of a Stirling engine do?",
          choices: [
            "It ignites the fuel",
            "It stores heat from the gas on its way to the cold side and returns it on the way back",
            "It compresses the gas",
            "It cools the exhaust before it leaves",
          ],
          answer: 1,
          explain: "The heat for the constant-volume steps is recycled inside the engine, so the source supplies heat only at the top temperature.",
        },
        {
          q: "An Otto cycle and a Carnot cycle work between the same highest and lowest temperature. Why is the Otto cycle less efficient?",
          choices: [
            "It takes in much of its heat below the highest temperature and rejects much of it above the lowest",
            "It has more friction",
            "It uses a different gas",
            "It runs faster",
          ],
          answer: 0,
          explain: "On the T–S diagram the Otto cycle leaves the corners of the Carnot rectangle empty. Mean temperatures of intake and rejection decide.",
        },
        {
          q: "Why is the Carnot cycle not used in practical engines?",
          choices: [
            "It violates the second law",
            "It only works with steam",
            "Its efficiency is too low",
            "It delivers little work per cycle, and its isothermal steps are slow",
          ],
          answer: 3,
          explain: "The loop is a thin sliver on the p–V diagram, and exchanging heat at constant temperature takes time.",
        },
        {
          q: "What limits the highest temperature in a gas turbine more severely than in a petrol engine?",
          choices: [
            "The fuel burns cooler in a turbine",
            "Turbines use less air",
            "The blades sit in the hot gas continuously, the cylinder wall only for moments",
            "Turbines have a lower pressure ratio",
          ],
          answer: 2,
          explain: "A piston engine’s peak temperature lasts milliseconds per cycle. Turbine blades must survive the gas temperature all the time.",
        },
      ],
    },
  ],
};

import type { UnitModule } from "./types";
import { CarnotLab, HeatPumpLab, KitchenCalorimetryLab, OttoLab } from "@/kelvin/components/labs/labs-unit3";

export const unit3: UnitModule = {
  unit: {
    id: "u3",
    num: 3,
    title: "Engines and Fridges",
    blurb:
      "A heat engine takes in heat, turns part of it into work and must throw the rest away. Run a petrol engine’s cycle on a p–V diagram, find the limit no engine can beat and why it exists, turn the engine round into a fridge, and close the core course with a thermometer in your own kitchen.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "heat-engines",
      unitId: "u3",
      title: "Heat Engines",
      subtitle:
        "Heat in, work out, heat rejected: what efficiency means, how the steam engine started it all, and the Otto and Diesel cycles in outline.",
      buildsOn: ["first-law"],
      Theory: () => (
        <>
          <h2>Work from heat</h2>
          <p>
            Turning work into heat is easy: rub your hands. The reverse took until the eighteenth
            century. A <strong>heat engine</strong> is any device that does it continuously, and
            they all share one layout. A working substance (steam, air, burnt gas) is taken round a
            closed cycle. On the way it takes in heat Q<sub>h</sub> from something hot, delivers
            work W, and gives off heat Q<sub>c</sub> to something cold. After one round the
            substance is back where it began, so its internal energy is unchanged, and the first
            law leaves
          </p>
          <div className="formula">
            W = Q_h − Q_c &nbsp;&nbsp;&nbsp; efficiency η = W / Q_h = 1 − Q_c / Q_h
            <span className="note">Q_h: heat taken in per cycle; Q_c: heat rejected per cycle; both counted positive here</span>
          </div>
          <p>
            The <strong>efficiency</strong> is the share of the heat you paid for that comes out as
            work. On a p–V diagram the cycle is a closed loop, run clockwise, and the work is the
            area it encloses (last lesson). The rejected heat is not an engineering oversight.
            Every engine has an exhaust, a condenser or a radiator, and the next lesson shows that
            it must.
          </p>

          <h2>Steam</h2>
          <p>
            Thomas Newcomen’s engine of 1712 pumped water out of mines. It let steam into a
            cylinder and then condensed it with a spray of cold water, so that the air pressure
            outside pushed the piston down. It worked, and it turned well under one per cent of its
            coal’s heat into work, because the whole cylinder was heated and cooled again on every
            stroke. James Watt’s improvement, patented in 1769, was to condense the steam in a
            separate vessel that stayed cold while the cylinder stayed hot. That one idea roughly
            tripled the efficiency and made steam power pay outside coal mines. Thermodynamics as a
            science began as the attempt to understand how much better such engines could get.
          </p>

          <h2>The Otto cycle</h2>
          <p>
            In a petrol engine the fuel burns inside the cylinder. Nikolaus Otto built the first
            successful four-stroke engine in 1876. Its idealised cycle has four steps:
          </p>
          <ol>
            <li><strong>Compression.</strong> The piston squeezes the fuel–air mixture quickly, with no time for heat exchange (adiabatic). Pressure and temperature rise.</li>
            <li><strong>Ignition.</strong> The spark sets off combustion so fast that the piston hardly moves: heating at constant volume. This is where Q<sub>h</sub> enters.</li>
            <li><strong>Power stroke.</strong> The hot gas expands adiabatically and pushes the piston. This is where the work comes out.</li>
            <li><strong>Exhaust.</strong> The valve opens and the pressure drops at constant volume: Q<sub>c</sub> leaves with the exhaust gas. (The two remaining strokes of the real engine just swap burnt gas for fresh mixture.)</li>
          </ol>
          <p>
            Working through the four steps with the formulas of the last lesson gives a strikingly
            simple result. The efficiency depends only on the <strong>compression ratio</strong> r,
            the largest volume of the cylinder divided by the smallest:
          </p>
          <div className="formula">
            η_Otto = 1 − 1 / r^(γ−1)
            <span className="note">γ = 1.4 for air; r = 10 gives η = 60 %</span>
          </div>
          <p>
            Higher compression means higher efficiency, and engine builders have pushed r up for a
            century. The limit is <strong>knock</strong>: compress the mixture too far and it gets
            hot enough to ignite by itself, too early and too violently. Petrol engines therefore
            stop at ratios of about 8 to 12.
          </p>

          <h2>The Diesel cycle</h2>
          <p>
            Rudolf Diesel’s engine (first run in 1897) avoids knock by compressing only air, to a
            ratio of 14 to 22. That heats the air past the ignition temperature of the fuel, which
            is then injected and burns as it enters, while the piston is already moving out:
            heating at roughly constant pressure instead of constant volume. For the same
            compression ratio a Diesel cycle is slightly less efficient than an Otto cycle, but it
            can use a much higher ratio, and in practice it wins.
          </p>

          <h2>Ideal and real</h2>
          <p>
            The formula promises 60 % at r = 10. A real petrol engine delivers 25 to 35 % of the
            fuel’s energy at the crankshaft, a good diesel 40 to 45 %. The ideal cycle ignores heat
            lost to the cylinder walls, friction, the time combustion takes, the work of pumping
            gas in and out, and the fact that hot burnt gas has a lower γ than cold air. The lab
            lets you see the last of these effects; the others are the daily work of engine
            designers.
          </p>
        </>
      ),
      lab: {
        title: "The Otto Cycle",
        intro: (
          <>
            <p>
              An ideal Otto cycle for half a litre of gas starting at 300 K and 1 bar. Every state
              is computed from the gas equations; the efficiency in the readout is the work of the
              loop divided by the heat taken in, and the formula is shown beside it for comparison.
            </p>
            <ul>
              <li>Watch one round. In which step does the pressure jump, and in which does the work come out?</li>
              <li>Raise the compression ratio from 4 to 14. How does the efficiency change? Does the computed value match the formula each time?</li>
              <li>Change the peak temperature. What happens to the work per cycle, and what to the efficiency? Explain the difference.</li>
              <li>Switch to hot burnt gas (γ = 1.30). How many percentage points does that cost at a ratio of 10?</li>
            </ul>
          </>
        ),
        Component: OttoLab,
      },
      problems: [
        {
          prompt: "An engine takes in 2,000 J of heat per cycle and rejects 1,300 J. What is its efficiency in per cent?",
          answer: 35,
          unit: "%",
          hint: "W = Q_h − Q_c, then η = W / Q_h.",
          explain: "W = 700 J; 700 / 2,000 = 0.35 = 35 %.",
        },
        {
          prompt: "What is the efficiency (in per cent) of an ideal Otto cycle with compression ratio 10 and γ = 1.4?",
          answer: 60.2,
          unit: "%",
          tolerancePct: 1,
          hint: "η = 1 − 1 / r^0.4, and 10^0.4 ≈ 2.512.",
          explain: "1 − 1 / 2.512 = 0.602, about 60 %.",
        },
        {
          prompt:
            "A car engine delivers 30 kW at an efficiency of 30 %. Petrol releases about 32 MJ per litre. How many litres does the engine burn per hour?",
          answer: 11.25,
          unit: "L",
          tolerancePct: 3,
          hint: "Heat needed per second = 30 kW / 0.30. Multiply by 3,600 s and divide by 32 MJ/L.",
          explain: "100 kW of heat · 3,600 s = 360 MJ per hour; 360 / 32 = 11.25 L.",
        },
      ],
      quiz: [
        {
          q: "An engine takes in 800 J of heat and delivers 200 J of work per cycle. How much heat does it reject?",
          choices: ["200 J", "600 J", "800 J", "1,000 J"],
          answer: 1,
          explain: "After a full cycle the internal energy is unchanged, so Q_c = Q_h − W = 600 J.",
        },
        {
          q: "What was James Watt’s decisive improvement of the steam engine?",
          choices: [
            "He replaced steam with burning petrol",
            "He invented the piston",
            "He raised the boiler temperature to 1,000 °C",
            "He condensed the steam in a separate vessel, so the cylinder could stay hot",
          ],
          answer: 3,
          explain: "Newcomen’s engine wasted most of its steam reheating the cylinder on every stroke. The separate condenser ended that.",
        },
        {
          q: "On what does the efficiency of the ideal Otto cycle depend?",
          choices: [
            "On the compression ratio (and γ of the gas)",
            "On the amount of fuel that is burnt in each cycle",
            "On the speed of the engine",
            "On the size of the cylinder",
          ],
          answer: 0,
          explain: "η = 1 − 1/r^(γ−1). More fuel gives more work per cycle, but the same share of the heat.",
        },
        {
          q: "Why can a diesel engine use a much higher compression ratio than a petrol engine?",
          choices: [
            "Diesel fuel burns much cooler than petrol, so nothing overheats",
            "Its cylinder walls are thinner",
            "It compresses only air, so nothing can ignite too early",
            "It runs at higher speeds",
          ],
          answer: 2,
          explain: "Without fuel in the cylinder during compression there is no knock. The fuel is injected into air that is already hot enough to ignite it.",
        },
        {
          q: "During which step of the Otto cycle does the gas do work on the piston?",
          choices: [
            "During ignition at constant volume",
            "During compression",
            "During the exhaust, when the pressure falls at constant volume",
            "During the adiabatic expansion after ignition",
          ],
          answer: 3,
          explain: "At constant volume no work is done at all. Compression costs work; the expansion delivers more than that back.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "carnot-and-the-second-law",
      unitId: "u3",
      title: "Carnot and the Second Law",
      subtitle:
        "Why no engine turns all its heat into work, Carnot’s limit 1 − Tc/Th, the statements of Clausius and Kelvin, and the two kinds of perpetual-motion machine.",
      buildsOn: ["heat-engines"],
      Theory: () => (
        <>
          <h2>Carnot’s question</h2>
          <p>
            In 1824 a 28-year-old French engineer, Sadi Carnot, published a short book with a long
            title, <em>Reflections on the Motive Power of Fire</em>. Steam engines were improving
            year by year, and he asked whether that could go on for ever. Is there a limit to how
            much work a given amount of heat can yield, and does it depend on the working
            substance?
          </p>
          <p>
            His answer: an engine works because heat <em>falls</em> from a high temperature to a
            low one, much as a water wheel works because water falls. What counts is the two
            temperatures. And there is a best possible engine, one in which nothing happens that
            could not be run backwards: no friction, and no heat ever flowing across a temperature
            difference without doing work.
          </p>

          <h2>The Carnot cycle</h2>
          <p>
            Such an engine takes in all its heat at one temperature T<sub>h</sub> and rejects all of
            it at one temperature T<sub>c</sub>. In between, the gas must change temperature
            without exchanging heat. That gives four steps: isothermal expansion at T<sub>h</sub>,
            adiabatic expansion down to T<sub>c</sub>, isothermal compression at T<sub>c</sub>,
            adiabatic compression back up. For an ideal gas the heats along the two isotherms turn
            out to be in the ratio of the temperatures, Q<sub>c</sub> / Q<sub>h</sub> =
            T<sub>c</sub> / T<sub>h</sub>, and so
          </p>
          <div className="formula">
            η_Carnot = 1 − T_c / T_h
            <span className="note">temperatures in kelvin; this is the upper limit for ANY engine between these two temperatures</span>
          </div>
          <p>
            A power station with steam at 600 °C (873 K) and cooling water at 30 °C (303 K) can at
            best reach 1 − 303/873 = 65 %. Real ones manage about 45 %. A machine running on the
            20 K difference between warm surface water and the cold deep ocean is limited to under
            7 % whatever its builders do. To get more work from heat there are only two levers:
            a hotter hot side or a colder cold side.
          </p>

          <h2>The second law</h2>
          <p>
            Why can no engine do better? Because a better one, coupled to a Carnot engine running
            backwards, would add up to a device that moves heat from cold to hot with nothing else
            changing. And that never happens. This fact of experience is the
            <strong> second law of thermodynamics</strong>. It has two classic wordings, which can
            be shown to say the same thing:
          </p>
          <ul>
            <li>
              <strong>Clausius (1850):</strong> heat does not flow by itself from a colder body to
              a hotter one.
            </li>
            <li>
              <strong>Kelvin (1851):</strong> no machine working in a cycle can take heat from a
              single reservoir and turn it completely into work.
            </li>
          </ul>
          <p>
            Read Kelvin’s version twice. It does not forbid turning heat into work; engines do
            that. It forbids doing so <em>completely</em> and <em>in a cycle</em>. Some heat must
            be passed on to something colder. The rejected heat of the last lesson is the price of
            admission.
          </p>

          <h2>Two kinds of impossible machine</h2>
          <p>
            A <strong>perpetual-motion machine of the first kind</strong> would deliver work from
            nothing. It violates the first law, and nobody has built one. A
            <strong> perpetual-motion machine of the second kind</strong> is subtler. It would obey
            energy conservation: a ship, say, that draws heat from the sea, turns it into work to
            drive its propeller, and leaves a wake of slightly cooler water. The oceans hold
            enough internal energy to run civilisation for ages. The second law is the reason this
            cannot work: with only one temperature available, there is nowhere for the heat to
            fall to.
          </p>

          <h2>Where real engines lose</h2>
          <p>
            Every departure from Carnot’s ideal costs work, and all of them have the same
            character: something happens that would not run backwards by itself.
          </p>
          <ul>
            <li>Heat crosses a temperature gap: the flame is far hotter than the steam, the condenser warmer than the river. The lab lets you set this gap.</li>
            <li>Friction turns work straight back into heat.</li>
            <li>Gas expands without pushing anything, or hot and cold gas mix.</li>
          </ul>
          <p>
            An engine with no gaps at all would be perfectly efficient and would deliver no power,
            since heat only flows at a useful rate across a temperature difference. Real design is
            a trade between efficiency and power, always below Carnot’s line. In unit 4 these
            losses get a name and a number: entropy.
          </p>
        </>
      ),
      lab: {
        title: "The Best Possible Engine",
        intro: (
          <>
            <p>
              A Carnot cycle between two reservoirs, shown on p–V axes and on T–S axes (temperature
              against the entropy of the gas, explained in unit 4; for now read the green rectangle
              as the work and the area below it as the heat rejected). With both loss sliders at
              zero the engine sits exactly on Carnot’s limit.
            </p>
            <ul>
              <li>Set 600 K and 300 K. What efficiency do you read? Check it with 1 − T_c/T_h.</li>
              <li>Which helps more: raising the hot reservoir by 100 K or lowering the cold one by 100 K?</li>
              <li>Give each heat exchanger a gap of 50 K. What happens to the rectangle, and to the efficiency?</li>
              <li>Add friction. Which readout shows that something irreversible is happening?</li>
            </ul>
          </>
        ),
        Component: CarnotLab,
      },
      problems: [
        {
          prompt: "What is the Carnot efficiency (in per cent) between reservoirs at 600 K and 300 K?",
          answer: 50,
          unit: "%",
          hint: "η = 1 − T_c / T_h.",
          explain: "1 − 300/600 = 0.5 = 50 %.",
        },
        {
          prompt: "A power plant uses steam at 565 °C and cooling water at 25 °C. What is the highest efficiency any engine could reach between these temperatures, in per cent?",
          answer: 64.4,
          unit: "%",
          tolerancePct: 1,
          hint: "Convert to kelvin first: 838.15 K and 298.15 K.",
          explain: "1 − 298.15 / 838.15 = 0.644, about 64 %.",
        },
        {
          prompt: "An engine takes 1,000 J of heat from a reservoir at 500 K and rejects heat at 300 K. What is the smallest amount of heat it must reject, in J?",
          answer: 600,
          unit: "J",
          hint: "At best Q_c / Q_h = T_c / T_h.",
          explain: "Q_c ≥ 1,000 J · 300/500 = 600 J. At most 400 J can become work.",
        },
      ],
      quiz: [
        {
          q: "What determines the highest efficiency any heat engine can reach?",
          choices: [
            "The working substance: steam always does better than air",
            "The size and speed of the engine",
            "The temperatures of its hot and its cold reservoir",
            "The quality of the lubrication alone",
          ],
          answer: 2,
          explain: "η ≤ 1 − T_c / T_h, whatever the substance or the design.",
        },
        {
          q: "An engine works between 800 K and 200 K. What is its Carnot limit?",
          choices: ["75 %", "25 %", "60 %", "100 %"],
          answer: 0,
          explain: "1 − 200/800 = 0.75.",
        },
        {
          q: "Which machine would violate the second law but not the first?",
          choices: [
            "A wheel that, once pushed, turns for ever and drives a generator with no energy supplied at all",
            "A ship that drives itself by drawing heat from the sea and leaving cooler water behind",
            "A power station with 45 % efficiency",
            "A fridge that needs electricity",
          ],
          answer: 1,
          explain: "The ship conserves energy, but it would turn heat from a single reservoir completely into work: a perpetual-motion machine of the second kind.",
        },
        {
          q: "Clausius’s statement of the second law says that …",
          choices: [
            "energy is conserved in every process, whatever happens",
            "all engines have the same efficiency",
            "work can never be turned into heat",
            "heat does not flow by itself from cold to hot",
          ],
          answer: 3,
          explain: "A fridge moves heat from cold to hot, but not by itself: it needs work.",
        },
        {
          q: "Why does a real engine stay below the Carnot efficiency?",
          choices: [
            "Because real engines do not obey the first law exactly and lose some energy",
            "Because heat crosses temperature gaps and friction turns work into heat",
            "Because Carnot’s formula only holds for steam",
            "Because real fuels contain too little energy",
          ],
          answer: 1,
          explain: "Each irreversible process — heat flow across a finite gap, friction, unrestrained expansion — costs work that the ideal cycle would have delivered.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "fridges-and-heat-pumps",
      unitId: "u3",
      title: "Fridges and Heat Pumps",
      subtitle:
        "An engine run backwards: the coefficient of performance, why a heat pump delivers more heat than the electricity it uses, and why an open fridge warms the kitchen.",
      buildsOn: ["carnot-and-the-second-law", "phase-changes"],
      Theory: () => (
        <>
          <h2>Running the engine backwards</h2>
          <p>
            Heat does not flow from cold to hot by itself, but it can be made to. Run a heat engine
            in reverse: put work W in, and the machine takes heat Q<sub>c</sub> from a cold place
            and delivers heat Q<sub>h</sub> to a warm place. The first law fixes the balance:
          </p>
          <div className="formula">
            Q_h = Q_c + W
            <span className="note">what arrives on the warm side is everything taken from the cold side plus the work put in</span>
          </div>
          <p>
            The same machine has two names, depending on which side you care about. If the point
            is the cold side, it is a <strong>refrigerator</strong> or an air conditioner. If the
            point is the warm side, it is a <strong>heat pump</strong>.
          </p>

          <h2>The coefficient of performance</h2>
          <p>
            Efficiency in the engine sense makes no sense here, so the figure of merit is “what you
            want, divided by what you pay”, the <strong>coefficient of performance</strong> (COP):
          </p>
          <div className="formula">
            COP_cooling = Q_c / W &nbsp;&nbsp;&nbsp; COP_heating = Q_h / W = COP_cooling + 1
          </div>
          <p>
            Both can be, and usually are, larger than 1. That breaks no law. A heat pump with a COP
            of 4 does not create energy: it <em>moves</em> three units of heat from outdoors and
            adds the one unit of electrical work, which also ends up as heat indoors. An electric
            heater turns one unit of electricity into one unit of heat. The heat pump delivers
            four for the same bill, because three of them were free and only had to be lifted.
          </p>
          <p>
            The second law sets the ceiling, by the same argument as for engines:
          </p>
          <div className="formula">
            COP_heating ≤ T_h / (T_h − T_c) &nbsp;&nbsp;&nbsp; COP_cooling ≤ T_c / (T_h − T_c)
            <span className="note">temperatures in kelvin</span>
          </div>
          <p>
            The smaller the temperature lift, the better. From 0 °C outdoors to 35 °C floor heating
            the limit is 308/35 ≈ 8.8; to 60 °C radiators it is 333/60 ≈ 5.6. Real machines reach
            roughly half of the limit, so typical yearly averages are 3 to 4 for a well-matched
            system and distinctly less for one that has to feed hot radiators on cold days. This
            is why heat pumps go together with large, lukewarm heating surfaces.
          </p>

          <h2>How the loop works</h2>
          <p>
            Almost every fridge and heat pump uses the same trick, which leans on the latent heat
            of unit 0. A <strong>refrigerant</strong>, a fluid that boils at a convenient
            temperature, runs round a closed loop of four parts:
          </p>
          <ol>
            <li><strong>Evaporator</strong> (cold side). At low pressure the refrigerant boils at, say, −10 °C. Boiling needs latent heat, and it takes that from whatever surrounds the pipe: the inside of the fridge, or the outdoor air.</li>
            <li><strong>Compressor.</strong> The cold vapour is compressed. This is where the electrical work goes in; the vapour comes out at high pressure and hot.</li>
            <li><strong>Condenser</strong> (warm side). At high pressure the vapour condenses at, say, +45 °C and gives off its latent heat: to the kitchen through the grille on the fridge’s back, or to the heating water.</li>
            <li><strong>Expansion valve.</strong> The liquid is let through a narrow opening down to low pressure. Part of it flashes into vapour and the stream cools sharply. Then the round begins again.</li>
          </ol>
          <p>
            Pressure is the handle: unit 0 showed that it moves the boiling point. The compressor
            makes the same fluid boil where it is cold and condense where it is warm. Note the two
            gaps: the refrigerant must be colder than the cold side and warmer than the warm side,
            or no heat would flow. Those gaps are part of the reason real machines fall short of
            Carnot’s limit.
          </p>

          <h2>The open fridge</h2>
          <p>
            Can you cool a kitchen by leaving the fridge door open? For a moment cold air spills
            out. But the fridge now takes heat Q<sub>c</sub> from the room and gives
            Q<sub>c</sub> + W back to the same room through its back. The net effect is that the
            electrical work W is added to the kitchen as heat, and the kitchen gets warmer. An air
            conditioner cools a room only because its condenser sits outdoors.
          </p>
          <div className="callout note">
            <span className="co-title">Refrigerants</span>
            <p>
              The fluids used have changed for good reason. The CFCs common until the 1980s damage
              the ozone layer and were phased out under the Montreal Protocol of 1987; many of
              their replacements turned out to be strong greenhouse gases. Household fridges today
              mostly use a few tens of grams of isobutane. A refrigerant circuit is never to be
              opened at home.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Loop of a Heat Pump",
        intro: (
          <>
            <p>
              A schematic vapour-compression loop. The dots are refrigerant, coloured by
              temperature; the numbers are its temperature at four points. The three arrows are
              drawn to scale with the electricity as the unit. The COP is estimated as the Carnot
              value between the refrigerant’s two temperatures times the quality factor you set; a
              real machine’s data sheet replaces this estimate.
            </p>
            <ul>
              <li>Compare “floor heating” with “old radiators”. How much electricity does each need for the same heat?</li>
              <li>Set the cold side to −15 °C. What happens to the COP of the heat pump on the coldest days, just when most heat is needed?</li>
              <li>Fridge and freezer stand in the same kitchen. Which has the lower COP for cooling, and why?</li>
              <li>Set the quality to 100 %. Why is the COP still below the Carnot limit between the two sides?</li>
            </ul>
          </>
        ),
        Component: HeatPumpLab,
      },
      problems: [
        {
          prompt: "A heat pump delivers 8 kW of heat while drawing 2 kW of electrical power. What is its COP for heating?",
          answer: 4,
          unit: "",
          hint: "COP = heat delivered / work put in.",
          explain: "8 kW / 2 kW = 4. The other 6 kW come from the surroundings.",
        },
        {
          prompt: "What is the Carnot limit of the heating COP for a heat pump working between 0 °C and 35 °C?",
          answer: 8.8,
          unit: "",
          tolerancePct: 2,
          hint: "COP ≤ T_h / (T_h − T_c), with T_h = 308.15 K.",
          explain: "308.15 / 35 ≈ 8.8.",
        },
        {
          prompt: "A fridge with a cooling COP of 2.5 removes 500 kJ of heat from its inside. How much heat (in kJ) does it give off to the kitchen?",
          answer: 700,
          unit: "kJ",
          hint: "W = Q_c / COP, and Q_h = Q_c + W.",
          explain: "W = 500 / 2.5 = 200 kJ; Q_h = 500 + 200 = 700 kJ.",
        },
      ],
      quiz: [
        {
          q: "A heat pump has a heating COP of 4. What does that mean?",
          choices: [
            "It turns electricity into heat with 400 % efficiency by creating energy",
            "It needs four units of electricity per unit of heat",
            "For one unit of electrical work it delivers four units of heat, three of them taken from the surroundings",
            "It works only above 4 °C outdoor temperature",
          ],
          answer: 2,
          explain: "Q_h = Q_c + W: one unit of work lifts three units of ambient heat, and all four arrive indoors.",
        },
        {
          q: "In which part of the loop does the refrigerant take up heat from the cold side?",
          choices: ["In the evaporator, where it boils at low pressure", "In the compressor", "In the condenser", "In the expansion valve, where its pressure suddenly drops"],
          answer: 0,
          explain: "Boiling needs latent heat, which is drawn from the surroundings of the evaporator.",
        },
        {
          q: "Why does a heat pump work better with floor heating at 35 °C than with radiators at 60 °C?",
          choices: [
            "Floors have a larger heat capacity than radiators",
            "Water at 35 °C flows more easily through pipes",
            "Radiators lose more heat through the windows",
            "The smaller temperature lift allows a higher COP",
          ],
          answer: 3,
          explain: "The limit T_h/(T_h − T_c) grows as the difference shrinks, and real machines follow the same trend.",
        },
        {
          q: "A fridge stands in a closed, insulated kitchen with its door wide open and runs for hours. What happens to the room temperature?",
          choices: [
            "It falls, because the fridge produces cold and the open door lets it out",
            "It rises, because the electrical work ends up as heat in the room",
            "It stays exactly the same",
            "It falls first and then stays low for good",
          ],
          answer: 1,
          explain: "The fridge takes Q_c from the room and returns Q_c + W to it. The net gain is W.",
        },
        {
          q: "Why can the refrigerant boil in the cold evaporator and condense in the warm condenser?",
          choices: [
            "Because two different fluids are used in the two parts, one that boils easily and one that does not",
            "Because the compressor changes the pressure, and the boiling point depends on pressure",
            "Because the valve heats the liquid",
            "Because the refrigerant has no latent heat",
          ],
          answer: 1,
          explain: "Low pressure: boiling at a low temperature. High pressure: condensing at a high one. The compressor creates the difference.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "kitchen-calorimetry",
      unitId: "u3",
      title: "Project: Kitchen Calorimetry",
      subtitle:
        "The core capstone: mix warm and cold water in a mug, predict the temperature with Q = m·c·ΔT before you measure it, and track down the heat that went missing.",
      buildsOn: ["heat-and-specific-heat"],
      Theory: () => (
        <>
          <h2>The task</h2>
          <p>
            You have calculated mixing temperatures. Now measure one. The experiment is simple and
            that is its value: with nothing but a kitchen scale, a thermometer and a mug you can
            test a law of physics to within a degree, and the part that does not agree will teach
            you more than the part that does.
          </p>

          <h2>What you need</h2>
          <ul>
            <li>A kitchen thermometer that reads to at least 1 °C (a digital probe thermometer is ideal).</li>
            <li>A kitchen scale, a mug, a second container, a spoon for stirring, pen and paper.</li>
            <li>Cold tap water and warm tap water.</li>
          </ul>
          <div className="callout warn">
            <span className="co-title">Safety</span>
            <p>
              Use warm water from the tap, not from the kettle: 45 to 50 °C is plenty for a clear
              result, and water above 60 °C scalds within seconds. Work on a stable surface, away
              from the edge. Wipe up spills at once. Children do this experiment together with an
              adult. Do not heat anything in a closed container, and do not use dry ice or other
              very cold substances at home.
            </p>
          </div>

          <h2>The method</h2>
          <ol>
            <li>Weigh the empty mug. Pour in about 150 g of cold water, weigh again, and note the mass of the water.</li>
            <li>Weigh about 150 g of warm water into the second container.</li>
            <li>Measure both temperatures, stirring gently, and write them down. Wait for the reading to settle each time.</li>
            <li><strong>Before mixing</strong>, calculate the temperature you expect: the mean of the two temperatures, weighted by the masses. Write the prediction down.</li>
            <li>Pour the warm water into the mug, stir for ten seconds, and read the highest stable temperature.</li>
            <li>Enter your numbers in the workbench below. Repeat the whole experiment at least twice more.</li>
          </ol>

          <h2>Reading the result</h2>
          <p>
            The measured temperature will almost certainly be a little below the prediction. The
            warm water gave off more heat than the cold water took up. The difference went into
            the mug (which started cold and has a heat capacity of its own), into the air and into
            evaporation. Dividing the missing heat by the temperature rise of the cold side gives
            an effective heat capacity for “everything except the water”, in J/K. If it comes out
            roughly the same in each repetition, you have measured a property of your mug. If it
            scatters wildly, look at your thermometer readings: an error of 1 K in one of them
            shifts the result a great deal, and estimating that is part of the task.
          </p>
          <p>
            Then change one thing and predict what it will do: pre-warm the mug, use a thin plastic
            cup instead, or use twice as much water.
          </p>
        </>
      ),
      lab: {
        title: "The Calorimetry Workbench",
        intro: (
          <>
            <p>
              Enter your own masses and temperatures with the sliders. The workbench computes the
              loss-free prediction, the heat each side gave or took, and what is missing. The
              numbers shown at the start are an invented example.
            </p>
            <ul>
              <li>Is your measured temperature below the prediction every time?</li>
              <li>How much does the “heat capacity of mug and losses” change if you alter the measured temperature by half a degree? What does that say about the uncertainty of your result?</li>
              <li>Compare a ceramic mug with a thin plastic cup.</li>
            </ul>
          </>
        ),
        Component: KitchenCalorimetryLab,
      },
      checklist: [
        { id: "kc-safety", text: "Read the safety note: warm tap water only (no more than about 50 °C), a stable surface, children with an adult." },
        { id: "kc-kit", text: "Gathered a thermometer, a kitchen scale, a mug, a second container, a spoon, pen and paper." },
        { id: "kc-weigh", text: "Weighed the cold water in the mug and the warm water in the second container and wrote both masses down." },
        { id: "kc-temps", text: "Measured both starting temperatures after stirring and wrote them down." },
        { id: "kc-predict", text: "Calculated the expected mixing temperature and wrote it down before mixing." },
        { id: "kc-mix", text: "Poured the warm water into the mug, stirred, and recorded the highest stable temperature." },
        { id: "kc-bench", text: "Entered the numbers in the workbench and noted the missing heat and the effective heat capacity." },
        { id: "kc-repeat", text: "Repeated the experiment at least twice and compared the three results." },
        { id: "kc-change", text: "Changed one thing (pre-warmed mug, plastic cup or twice the water), predicted the effect and tested it." },
        { id: "kc-report", text: "Wrote half a page: method, table of measurements, prediction against result, where the heat went and how certain the numbers are." },
      ],
    },
  ],
};

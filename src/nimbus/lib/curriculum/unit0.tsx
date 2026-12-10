import type { UnitModule } from "./types";
import { AirColumnLab, SunHeatLab } from "@/nimbus/components/labs/labs-unit0";

export const unit0: UnitModule = {
  unit: {
    id: "u0",
    num: 0,
    title: "The Atmosphere",
    blurb:
      "Weather happens in a thin skin of air held to the planet by gravity and stirred by sunlight. Weigh that air, climb through its layers, and follow the sunshine that powers everything else in this course.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "air-and-pressure",
      unitId: "u0",
      title: "Air and Pressure: The Weight Above You",
      subtitle:
        "Every square centimetre of your skin carries about a kilogram of air. Where that weight comes from, why it halves every five and a half kilometres up, and how a barometer reads it.",
      Theory: () => (
        <>
          <h2>A thin skin of gas</h2>
          <p>
            Seen from the International Space Station, the atmosphere is a hazy blue line on the
            horizon, thinner relative to Earth than the skin of an apple. All the weather you will ever
            experience happens in the bottom part of that line. Yet it is not empty: every cubic metre of
            air at sea level contains about 1.2 kg of gas, and the whole atmosphere weighs about
            5 × 10¹⁸ kg — five million billion tonnes.
          </p>
          <p>
            Dry air is a mixture, and its recipe is the same almost everywhere below 80 km:
          </p>
          <table>
            <thead>
              <tr>
                <th>Gas</th>
                <th>Share of dry air (by volume)</th>
                <th>Why it matters for weather</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Nitrogen, N₂</td><td>78.1 %</td><td>the bulk; chemically lazy</td></tr>
              <tr><td>Oxygen, O₂</td><td>20.9 %</td><td>breathing, burning; its cousin ozone (O₃) absorbs ultraviolet</td></tr>
              <tr><td>Argon, Ar</td><td>0.93 %</td><td>a noble gas, along for the ride</td></tr>
              <tr><td>Carbon dioxide, CO₂</td><td>about 0.042 % (420 ppm), rising</td><td>tiny share, big effect: it absorbs infrared (unit 6)</td></tr>
            </tbody>
          </table>
          <p>
            On top of that comes <strong>water vapour</strong>, the one ingredient that varies wildly:
            from almost nothing over Antarctica to about 4 % in a steamy tropical afternoon. Nearly
            everything this course calls &ldquo;weather&rdquo; — clouds, rain, storms — is water vapour
            changing state.
          </p>

          <h2>The layers</h2>
          <p>
            Climb upwards and the temperature does not simply fall. It falls, then rises, then falls
            again, and those turns divide the atmosphere into layers:
          </p>
          <ul>
            <li>
              <strong>Troposphere</strong> (ground to about 8 km at the poles, 12 km in mid-latitudes
              and 16–18 km at the equator). Heated from below by the ground, so it is warmest at the
              bottom and cools by about <strong>6.5 °C per kilometre</strong> on average. It holds about
              80 % of the atmosphere&rsquo;s mass and almost all its water. This is where weather lives.
            </li>
            <li>
              <strong>Tropopause</strong>: the lid, at around −55 °C in mid-latitudes. Rising storm
              clouds hit it and spread out into anvils.
            </li>
            <li>
              <strong>Stratosphere</strong> (to about 50 km). Temperature <em>rises</em> again, because
              the ozone layer absorbs the Sun&rsquo;s ultraviolet light and warms the air. Warm air on top
              of cold is very stable, so the stratosphere is calm, dry and layered — hence its name.
            </li>
            <li>
              <strong>Mesosphere</strong> (to about 85 km), cooling again to below −90 °C, the coldest
              place in the atmosphere; meteors burn up here.
            </li>
            <li>
              <strong>Thermosphere</strong> above, where the few remaining molecules are heated by the
              Sun&rsquo;s X-rays and extreme ultraviolet to many hundreds of degrees, at times 2000 °C or more — though so sparse that you would freeze there.
            </li>
          </ul>

          <h2>Pressure is the weight of the air above</h2>
          <p>
            Gravity pulls every molecule of that air down. At the bottom of the pile, the air must
            hold up all the air above it, and the push it exerts on every surface is the
            <strong> air pressure</strong>. Meteorologists measure it in <strong>hectopascals</strong>
            (hPa): 1 hPa = 100 Pa = 100 N/m², the same size as the older millibar. The standard
            pressure at sea level is
          </p>
          <div className="formula">
            p₀ = 1013.25 hPa = 101,325 N/m²
            <span className="note">about 10 tonnes of air resting on every square metre — roughly 1 kg on every square centimetre</span>
          </div>
          <p>
            You do not feel crushed because the pressure pushes equally in all directions and the
            fluids in your body push back just as hard. Remove the air from one side — a sealed can
            pumped empty, a suction cup — and the force becomes obvious.
          </p>

          <h2>Why it falls with height, and how fast</h2>
          <p>
            Climb one step and you leave a thin slice of air below you, so a little less weight
            presses on you. The change across a slice of thickness Δh is just the weight of that slice
            per square metre:
          </p>
          <div className="formula">
            Δp = −ρ · g · Δh
            <span className="note">ρ is the air density (1.2 kg/m³ near sea level), g = 9.81 m/s²</span>
          </div>
          <p>
            Near the ground that is 12 Pa per metre, or <strong>1 hPa for every 8 m</strong> of
            climb — a sensitive barometer notices the difference between the ground floor and the
            third floor. But air is compressible: higher up there is less weight squeezing it, so it is
            thinner, and each metre of climb removes less. The result is that pressure does not fall in
            a straight line but by the same <em>fraction</em> for every equal step up:
          </p>
          <div className="formula">
            p(h) ≈ p₀ · exp(−h / H),  H ≈ 8 km
            <span className="note">H is the scale height; pressure roughly halves every 5.5 km (H × ln 2)</span>
          </div>
          <table>
            <thead>
              <tr>
                <th>Height</th>
                <th>Typical pressure</th>
                <th>Where</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>0 km</td><td>1013 hPa</td><td>sea level</td></tr>
              <tr><td>3 km</td><td>700 hPa</td><td>the summit of the Zugspitze (2962 m)</td></tr>
              <tr><td>5.5 km</td><td>500 hPa</td><td>half the atmosphere is below you</td></tr>
              <tr><td>8.8 km</td><td>about 330 hPa</td><td>the summit of Everest</td></tr>
              <tr><td>11 km</td><td>about 230 hPa</td><td>airliner cruising height</td></tr>
              <tr><td>30 km</td><td>about 12 hPa</td><td>weather balloons burst</td></tr>
            </tbody>
          </table>
          <p>
            Forecasters use the round pressure levels as heights: &ldquo;the 500 hPa chart&rdquo; shows
            the middle of the troposphere, about 5.5 km up, where the steering winds of weather
            systems blow.
          </p>

          <h2>The barometer</h2>
          <p>
            In 1643 Evangelista Torricelli filled a glass tube with mercury, turned it upside down in
            a dish of mercury, and watched the column sink until it stood about <strong>760 mm</strong>
            high, with empty space above. The weight of the outside air was holding the column up.
            With water, which is 13.6 times less dense, the column would have to be about 10.3 m tall.
            Pressure is still sometimes quoted in millimetres or inches of mercury (760 mm =
            29.92 inHg), and you will meet inches of mercury on American weather reports.
          </p>
          <p>
            Most barometers today are <strong>aneroid</strong>: a sealed, partly evacuated metal capsule
            that flexes as the outside pressure changes, driving a needle or an electronic sensor. Your
            phone almost certainly contains one.
          </p>
          <div className="callout note">
            <span className="co-title">Station pressure versus sea-level pressure</span>
            <p>
              A barometer in Munich (520 m) reads about 60 hPa less than one in Hamburg on the same
              day, simply because it is higher. Weather maps therefore show pressure
              <strong> reduced to sea level</strong>, as if every station stood at the coast. Only then
              do the differences that drive the wind — typically 980 to 1040 hPa — stand out. The
              extremes ever measured are about 870 hPa in the eye of Typhoon Tip (1979) and about
              1084 hPa in a Siberian winter high.
            </p>
          </div>
          <p>
            What matters for forecasting is less the number than its <strong>trend</strong>. A fall of
            several hectopascals in three hours means a low is approaching; steady or rising pressure
            means settled weather is likely to hold. You will put that to the test at your own weather
            station at the end of unit 3.
          </p>
        </>
      ),
      lab: {
        title: "Climb the Air Column",
        intro: (
          <>
            <p>
              A column of air from the ground to 80 km, built from the International Standard
              Atmosphere: an idealised average that real days scatter around by a few degrees and
              hectopascals. Drag the balloon up and down the column (or use the slider). The graph
              on the right shows temperature against height; the meters show the pressure, density
              and the share of the atmosphere still above you.
            </p>
            <ul>
              <li>Find the height where half the air is below you. Is it near 5.5 km?</li>
              <li>Climb from 0 to 5.5 km and from 5.5 to 11 km. Does the pressure halve each time?</li>
              <li>Watch the temperature curve: where does it stop falling, and where does it turn warmer again?</li>
              <li>At Everest&rsquo;s summit, what fraction of the sea-level oxygen does each breath contain?</li>
            </ul>
          </>
        ),
        Component: AirColumnLab,
      },
      problems: [
        {
          prompt:
            "Sea-level pressure is 1013 hPa. What mass of air, in kilograms, rests on one square metre of ground? Use g = 9.81 m/s².",
          answer: 10326,
          unit: "kg",
          tolerancePct: 2,
          hint: "Pressure is force per area, and the force is the weight m·g. Convert 1013 hPa to N/m² first.",
          explain: "1013 hPa = 101,300 N/m². m = p ÷ g = 101,300 ÷ 9.81 ≈ 10,330 kg — over ten tonnes on every square metre.",
        },
        {
          prompt:
            "Pressure roughly halves for every 5.5 km of height. Starting from 1000 hPa at sea level, estimate the pressure at 11 km in hPa.",
          answer: 250,
          unit: "hPa",
          tolerancePct: 2,
          hint: "11 km is two halving steps.",
          explain: "1000 → 500 hPa at 5.5 km → 250 hPa at 11 km. The real standard atmosphere gives about 226 hPa, because the air up there is colder and so denser-packed than the rule of thumb assumes.",
        },
        {
          prompt:
            "You carry a barometer up a 120 m tower. With an air density of 1.2 kg/m³ and g = 9.81 m/s², by how many hectopascals does the reading fall?",
          answer: 14.1,
          unit: "hPa",
          tolerancePct: 3,
          hint: "Δp = ρ · g · Δh gives pascals; divide by 100 for hectopascals.",
          explain: "Δp = 1.2 × 9.81 × 120 ≈ 1413 Pa ≈ 14.1 hPa. That is the 1 hPa per 8 m rule: 120 ÷ 8 = 15.",
        },
      ],
      quiz: [
        {
          q: "What does a barometer actually measure?",
          choices: [
            "The temperature of the air above it",
            "The amount of water vapour in the air",
            "The weight of the column of air above it, per unit area",
            "The speed of the wind",
          ],
          answer: 2,
          explain:
            "Air pressure is the weight of all the air above a surface, spread over that surface. Climb, and there is less air above you, so the pressure falls.",
        },
        {
          q: "Why does the temperature rise again in the stratosphere?",
          choices: [
            "Ozone there absorbs ultraviolet sunlight and warms the air",
            "It is closer to the Sun",
            "Warm air from the ground rises all the way up",
            "Friction with space heats it",
          ],
          answer: 0,
          explain:
            "The ozone layer absorbs the Sun's ultraviolet. That heating makes the stratosphere warmer at the top than at the bottom — the reverse of the troposphere.",
        },
        {
          q: "Pressure halves roughly every 5.5 km. About what is it at 16.5 km if sea level is 1000 hPa?",
          choices: ["500 hPa", "333 hPa", "250 hPa", "125 hPa"],
          answer: 3,
          explain:
            "16.5 km is three halving steps: 1000 → 500 → 250 → 125 hPa. Pressure falls by the same fraction for each equal step, not by the same amount.",
        },
        {
          q: "Why do weather maps show pressure 'reduced to sea level'?",
          choices: [
            "Because barometers only work at sea level",
            "So that differences caused by weather are not swamped by differences in station height",
            "Because pressure is the same everywhere at sea level",
            "To make the numbers rounder",
          ],
          answer: 1,
          explain:
            "A mountain station reads far less than a coastal one just because it is higher. Correcting every reading to sea level leaves only the differences that weather systems make.",
        },
        {
          q: "Your barometer falls 6 hPa in three hours. What is the most useful reading of that?",
          choices: [
            "The barometer needs recalibrating",
            "It will be warmer tomorrow",
            "Settled weather is certain",
            "A low-pressure system is probably approaching, with wind and rain likely",
          ],
          answer: 3,
          explain:
            "A steady, fast fall is the classic sign of an approaching low. The trend matters more than the number itself.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "sunlight-and-heat",
      unitId: "u0",
      title: "Sunlight and Heat: The Engine",
      subtitle:
        "The Sun supplies the energy; geometry and the ground decide where it lands. Why the tropics are hot and the poles cold, and why a car park bakes while a lake beside it stays cool.",
      buildsOn: ["air-and-pressure"],
      seeAlso: [
        {
          course: "vector",
          slug: "heat",
          label: { en: "Vector: temperature, heat and specific heat capacity", de: "Vector: Temperatur, Wärme und spezifische Wärmekapazität" },
        },
        {
          course: "orbit",
          slug: "seasons",
          label: { en: "Orbit: why the tilt of Earth's axis makes the seasons", de: "Orbit: warum die Neigung der Erdachse die Jahreszeiten macht" },
        },
      ],
      Theory: () => (
        <>
          <h2>One power source</h2>
          <p>
            Nearly every motion in the atmosphere — every breeze, cloud and storm — is driven by
            sunlight. At the top of the atmosphere, a square metre facing the Sun receives about
            <strong> 1361 watts</strong>, the <em>solar constant</em>. Averaged over the whole spinning
            globe, day and night, poles and equator, it comes to a quarter of that, about 340 W/m².
            Roughly 30 % is reflected straight back to space by clouds, ice and bright ground; the rest
            warms the planet. The weather is what the atmosphere does to even out where that warming
            lands.
          </p>

          <h2>Three ways heat moves</h2>
          <ul>
            <li>
              <strong>Radiation</strong> needs no material at all. Sunlight crosses 150 million
              kilometres of empty space as visible light, ultraviolet and near-infrared. Every warm
              object also radiates: the ground glows in invisible infrared, day and night.
            </li>
            <li>
              <strong>Conduction</strong> passes heat by contact, molecule to molecule. Air is a poor
              conductor, so only the bottom few millimetres warm directly from hot ground.
            </li>
            <li>
              <strong>Convection</strong> carries heat by moving the material itself. Air warmed by
              the ground expands, becomes lighter than its surroundings and rises in
              <em> thermals</em>, carrying heat upwards — the first step towards a cumulus cloud.
            </li>
          </ul>
          <p>
            A fourth route is hidden. Evaporating water takes up a lot of energy without getting warmer
            — about 2.5 million joules per kilogram, its <strong>latent heat</strong> — and returns
            it to the air wherever the vapour condenses into cloud. Water vapour is how the atmosphere
            carries heat away from the oceans and up into storms.
          </p>

          <h2>The angle of the Sun</h2>
          <p>
            Shine a torch straight down at a table and you get a small bright spot. Tilt it and the
            same light spreads over a longer, dimmer oval. Sunlight does the same. The energy falling
            on each square metre of level ground depends on the Sun&rsquo;s height above the horizon,
            its <strong>elevation</strong> h:
          </p>
          <div className="formula">
            energy per m² of ground = (energy per m² of beam) × sin h
            <span className="note">overhead (h = 90°) gives the full beam; at h = 30° the same beam covers twice the ground</span>
          </div>
          <p>
            A low Sun loses twice: its beam is spread out, and it also crosses more atmosphere on the
            way, so more light is scattered and absorbed before it arrives. At noon the Sun stands
          </p>
          <div className="formula">
            h(noon) = 90° − |φ − δ☉|
            <span className="note">φ is your latitude; δ☉ is the latitude where the Sun is overhead that day, from +23.4° in June to −23.4° in December</span>
          </div>
          <p>
            Near the equator the noon Sun is always high, so the ground there receives more energy
            than it radiates away over a year. Near the poles it is low or absent for months, and
            there is a deficit. That imbalance between a warm equator and cold poles is the root of
            the wind belts in unit 2. The seasons come from the same geometry: Earth&rsquo;s axis is
            tilted by 23.4°, so each hemisphere in turn leans towards the Sun. When it is summer in
            Germany it is winter in Australia, and the other way round.
          </p>

          <h2>Not all ground heats alike</h2>
          <p>
            Put the same sunshine on different surfaces and they warm at very different rates. Two
            properties decide it. The <strong>albedo</strong> is the fraction of sunlight a surface
            reflects. The <strong>heat capacity</strong> of the layer that warms is how much energy it
            takes to raise its temperature by one degree.
          </p>
          <table>
            <thead>
              <tr>
                <th>Surface</th>
                <th>Albedo</th>
                <th>How it behaves in sunshine</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Fresh snow</td><td>0.80–0.90</td><td>reflects most of the light; stays cold</td></tr>
              <tr><td>Dry sand</td><td>0.30–0.40</td><td>a thin top layer heats very fast; burns bare feet</td></tr>
              <tr><td>Grass, crops</td><td>0.20–0.25</td><td>moderate; plants spend energy evaporating water</td></tr>
              <tr><td>Forest</td><td>0.10–0.15</td><td>dark, but stays cool by evaporating a lot</td></tr>
              <tr><td>Asphalt</td><td>0.05–0.10</td><td>absorbs almost everything; can pass 50 °C</td></tr>
              <tr><td>Sea (high Sun)</td><td>about 0.06</td><td>absorbs almost everything, yet warms the least</td></tr>
            </tbody>
          </table>
          <p>
            The sea is the odd one out: dark, yet slow to warm. Water has a high specific heat
            (4.18 kJ per kg per °C, about five times that of dry rock), sunlight penetrates several
            metres into it, waves mix the warmth down further, and evaporation takes away more. On
            land only the top few centimetres heat up. So by day the land runs ahead of the sea, and by
            night it cools faster too — the difference that drives sea breezes in unit 2 and makes
            coastal climates mild in unit 6.
          </p>

          <div className="callout note">
            <span className="co-title">Why the warmest time of day is mid-afternoon</span>
            <p>
              The Sun is highest at noon, but the ground keeps gaining heat as long as more arrives
              than it loses. Input only drops below the losses a couple of hours later, so the
              temperature usually peaks around 14:00–15:00 local time. The same lag on a yearly scale
              makes July warmer than June in the northern hemisphere, and January warmer than
              December in the southern.
            </p>
          </div>
          <div className="callout warn">
            <span className="co-title">Never look at the Sun</span>
            <p>
              Measuring the Sun&rsquo;s height is safe with a shadow: the length of a stick&rsquo;s
              shadow tells you the angle. Never look at the Sun directly, with or without binoculars.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Sunshine on Different Ground",
        intro: (
          <>
            <p>
              On the left, a beam of sunlight one metre wide falls on a patch of ground; on the right,
              the patch&rsquo;s surface temperature over a sunny six-hour morning, starting at the air
              temperature. Choose the Sun&rsquo;s elevation and the surface, then run the morning.
              Each run leaves its curve on the chart so you can compare. The model is a single
              warming layer with simple heat losses; the albedos and heat capacities are typical real
              values, and real surfaces vary.
            </p>
            <ul>
              <li>Compare the Sun at 60° and at 15° on the same surface. How much wider is the footprint, and how much slower the warming?</li>
              <li>Run sand, then sea, with the same Sun. Which ends hotter, and why does the darker one lose?</li>
              <li>Try fresh snow under a high Sun. Where does the energy go?</li>
              <li>Find the surface that reaches the highest temperature. Have you walked barefoot on it?</li>
            </ul>
          </>
        ),
        Component: SunHeatLab,
      },
      quiz: [
        {
          q: "Why does a square metre of ground near the poles receive less solar energy than one near the equator?",
          choices: [
            "The poles are farther from the Sun",
            "The Sun is low there, so its beam is spread over more ground and passes through more air",
            "Ice blocks sunlight from reaching the ground",
            "The atmosphere is thicker at the poles",
          ],
          answer: 1,
          explain:
            "A low Sun spreads the same beam over a larger area (energy per m² ∝ sin h) and its light crosses more atmosphere. Distance from the Sun barely differs.",
        },
        {
          q: "On a sunny day, sand and the sea beside it receive the same sunlight. Why does the sand get much hotter?",
          choices: [
            "Sand has a lower albedo than water",
            "Water reflects most of the sunlight",
            "Only a thin layer of sand warms, while water has a high heat capacity, mixes the heat deep and evaporates",
            "Sand produces its own heat",
          ],
          answer: 2,
          explain:
            "The sea actually absorbs more sunlight than sand. But the energy is spread through metres of water with a high specific heat, and evaporation removes more, so its surface barely warms.",
        },
        {
          q: "Which surface reflects the largest share of sunlight?",
          choices: ["Asphalt", "Forest", "Ocean", "Fresh snow"],
          answer: 3,
          explain:
            "Fresh snow has an albedo of 0.8–0.9: it reflects most of the light. That is why snow-covered ground stays cold under a bright Sun, and why melting snow speeds warming.",
        },
        {
          q: "How does warmth from sun-heated ground reach a height of 1 km?",
          choices: [
            "Mainly by convection: heated air rises in thermals",
            "Mainly by conduction through the air",
            "It cannot; the air at 1 km is heated only by the Sun directly",
            "By the wind blowing downwards",
          ],
          answer: 0,
          explain:
            "Air conducts heat poorly. The ground heats the lowest layer, which becomes buoyant and rises in thermals — convection carries the heat up.",
        },
        {
          q: "At noon on the June solstice the Sun is overhead at 23.4° N. How high does it stand at noon at 50° N?",
          choices: ["26.6°", "40°", "63.4°", "73.4°"],
          answer: 2,
          explain:
            "h = 90° − |φ − δ| = 90° − |50° − 23.4°| = 63.4°. Six months later, with δ = −23.4°, it is only 16.6°.",
        },
      ],
    },
  ],
};

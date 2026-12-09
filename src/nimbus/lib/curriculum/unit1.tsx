import type { UnitModule } from "./types";
import { CloudBaseLab, HumidityLab, PrecipTypeLab } from "@/nimbus/components/labs/labs-unit1";

export const unit1: UnitModule = {
  unit: {
    id: "u1",
    num: 1,
    title: "Water in the Air",
    blurb:
      "Invisible water vapour becomes clouds, and clouds become rain, snow and hail. Learn how much water air can carry, why lifted air shows its water, and how the temperature profile beneath a cloud decides what reaches the ground.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "humidity",
      unitId: "u1",
      title: "Humidity and the Dew Point",
      subtitle:
        "Air carries invisible water, and how much it can carry roughly doubles with every 10 °C. Relative humidity, the dew point, and why a cold bottle sweats on a summer day.",
      buildsOn: ["sunlight-and-heat"],
      Theory: () => (
        <>
          <h2>Invisible water</h2>
          <p>
            Water vapour is a gas like any other in the air: single molecules flying about, completely
            invisible. What you see rising from a kettle or hanging in the sky as a cloud is not vapour
            at all but tiny <em>liquid droplets</em> that have already condensed out of it. A room on a
            dry winter day and a jungle on a sticky afternoon look equally clear; the difference is in
            how many water molecules are mixed in.
          </p>
          <p>
            The simplest measure is the <strong>absolute humidity</strong>: grams of water vapour in a
            cubic metre of air. A more useful one for physics is the <strong>vapour pressure</strong>
            <em> e</em>: the share of the air pressure contributed by the water molecules, a few hPa to a
            few tens of hPa out of the thousand.
          </p>

          <h2>Saturation: how much air can hold</h2>
          <p>
            Molecules constantly escape from any water surface and others land back on it. When as
            many land as leave, the air is <strong>saturated</strong>. The vapour pressure at which that
            balance is reached, the <strong>saturation vapour pressure</strong> eₛ, depends on one thing
            only: temperature. Warmer water molecules escape more easily, so warm air can carry far more
            vapour than cold air — and the growth is steep:
          </p>
          <table>
            <thead>
              <tr>
                <th>Temperature</th>
                <th>Saturation vapour pressure eₛ</th>
                <th>Water in 1 m³ of saturated air</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>−10 °C</td><td>2.9 hPa</td><td>2.4 g</td></tr>
              <tr><td>0 °C</td><td>6.1 hPa</td><td>4.8 g</td></tr>
              <tr><td>10 °C</td><td>12.3 hPa</td><td>9.4 g</td></tr>
              <tr><td>20 °C</td><td>23.4 hPa</td><td>17.3 g</td></tr>
              <tr><td>30 °C</td><td>42.4 hPa</td><td>30.4 g</td></tr>
            </tbody>
          </table>
          <p>
            Roughly, saturation <strong>doubles for every 10–11 °C</strong> of warming. (Strictly,
            &ldquo;air holds water&rdquo; is a figure of speech: the vapour would behave the same with
            no air at all. But the temperature is set by the air, so the phrase does no harm.)
          </p>

          <h2>Relative humidity</h2>
          <p>
            The number on your weather app is the <strong>relative humidity</strong>: how much vapour
            the air has, compared with the most it could have at its present temperature.
          </p>
          <div className="formula">
            RH = e ÷ eₛ(T) × 100 %
            <span className="note">100 % means saturated: any further cooling makes water condense</span>
          </div>
          <p>
            The catch is that RH changes even when not a single water molecule comes or goes. Warm the
            air and eₛ rises, so RH falls; cool it and RH rises. Outdoor air at 0 °C and 80 % RH,
            brought inside and warmed to 21 °C, drops to about 20 % RH — which is why heated rooms feel
            so dry in winter. And on a clear night, as the air cools, the RH climbs towards 100 % by
            dawn without any water being added.
          </p>

          <h2>The dew point</h2>
          <p>
            Because RH depends on temperature, meteorologists prefer a number that does not: the
            <strong> dew point</strong> Td. It is the temperature to which you would have to cool the air,
            without adding or removing water, for it to become saturated. Cool any surface below the dew
            point and water condenses on it.
          </p>
          <ul>
            <li>A cold bottle from the fridge &ldquo;sweats&rdquo; because its surface is below the room&rsquo;s dew point.</li>
            <li>Your glasses fog up coming in from the cold for the same reason.</li>
            <li>Grass collects dew on a clear night once it has cooled below Td; if Td is below 0 °C, it gets hoar frost instead.</li>
          </ul>
          <p>
            The dew point is a direct measure of how much water is in the air, so it also measures
            how muggy it feels. In Central Europe a dew point above about 16 °C feels sticky
            (&ldquo;schwül&rdquo;), above 20 °C oppressive; a desert afternoon at 35 °C with a dew point of
            5 °C feels dry despite the heat.
          </p>
          <p>
            The gap between temperature and dew point, the <strong>dew-point spread</strong>, tells you
            how close the air is to saturation. A useful rule of thumb when the RH is above about 50 %:
          </p>
          <div className="formula">
            T − Td ≈ (100 − RH) ÷ 5
            <span className="note">each 5 % of relative humidity below 100 % puts the dew point about 1 °C below the temperature</span>
          </div>
          <p>
            A small spread in the evening, light winds and a clear sky are the recipe for fog by
            morning: the night only has to cool the air by those few degrees.
          </p>

          <div className="callout note">
            <span className="co-title">Measuring humidity</span>
            <p>
              The classic instrument is the <strong>psychrometer</strong>: two thermometers, one with
              its bulb wrapped in a wet cloth. Evaporation cools the wet one, and the drier the air,
              the more it cools; tables turn the difference into RH and dew point. Hair hygrometers use a
              human hair that lengthens in damp air. Modern stations use a capacitive sensor whose
              electrical properties change as a thin polymer film absorbs water.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "An Air Sample",
        intro: (
          <>
            <p>
              The chart plots a sample of air by its temperature (across) and its vapour pressure
              (up). The curve is saturation: no point can sit above it. Drag the sample, or use the
              sliders to warm or cool it and to add or remove water. The dashed arrow runs
              horizontally from the sample to the curve: where it hits is the dew point. The jar on the
              right mists over when the sample is saturated. Saturation values come from the Magnus
              formula, the standard approximation used in weather stations.
            </p>
            <ul>
              <li>Start at 20 °C and 50 %. Cool the sample without changing its water. At what temperature does the jar mist?</li>
              <li>Now warm it to 30 °C. Did the dew point change? Did the relative humidity?</li>
              <li>Compare 0 °C at 100 % with 30 °C at 30 %. Which holds more water?</li>
              <li>Check the rule of thumb: at 80 % RH, is the spread about 4 °C?</li>
            </ul>
          </>
        ),
        Component: HumidityLab,
      },
      problems: [
        {
          prompt:
            "At 20 °C the saturation vapour pressure is 23.4 hPa. The air's actual vapour pressure is 11.7 hPa. What is the relative humidity, in percent?",
          answer: 50,
          unit: "%",
          tolerancePct: 1,
          hint: "RH = e ÷ eₛ × 100 %.",
          explain: "11.7 ÷ 23.4 = 0.50, so RH = 50 %. Cool this air to about 9 °C, where eₛ is 11.7 hPa, and it saturates: that is its dew point.",
        },
        {
          prompt:
            "Air at 25 °C has a dew point of 15 °C. The saturation vapour pressure is 17.0 hPa at 15 °C and 31.7 hPa at 25 °C. What is its relative humidity, in percent?",
          answer: 53.6,
          unit: "%",
          tolerancePct: 2,
          hint: "The dew point tells you the actual vapour pressure: e = eₛ(Td).",
          explain: "e = eₛ(15 °C) = 17.0 hPa, so RH = 17.0 ÷ 31.7 × 100 % ≈ 53.6 %. The rule of thumb (100 − 5 × 10 = 50 %) gets close.",
        },
        {
          prompt:
            "A bedroom holds 40 m³ of air at 20 °C and 60 % relative humidity. Saturated air at 20 °C holds 17.3 g of water vapour per m³. How many grams of vapour are in the room?",
          answer: 415,
          unit: "g",
          tolerancePct: 2,
          hint: "Absolute humidity = RH × saturation amount; then multiply by the volume.",
          explain: "0.60 × 17.3 g/m³ = 10.4 g/m³, and 10.4 × 40 m³ ≈ 415 g — a good glassful of water, all invisible.",
        },
      ],
      quiz: [
        {
          q: "The white plume above a boiling kettle is…",
          choices: [
            "water vapour",
            "tiny droplets of liquid water that have condensed from the vapour",
            "air heated until it glows",
            "steam mixed with smoke",
          ],
          answer: 1,
          explain:
            "Water vapour is invisible. The plume is the vapour condensing into droplets as it meets cooler air — a small cloud.",
        },
        {
          q: "Outdoor air at 0 °C and 80 % relative humidity is warmed to 21 °C indoors, with no water added. What happens to the relative humidity?",
          choices: [
            "It stays at 80 %",
            "It rises above 100 % and water condenses",
            "It falls sharply, to roughly 20 %",
            "It rises slightly",
          ],
          answer: 2,
          explain:
            "Warming raises the saturation vapour pressure about fourfold here, while the actual vapour stays the same. The relative humidity drops to about a quarter.",
        },
        {
          q: "What is the dew point?",
          choices: [
            "The temperature to which air must be cooled, at constant moisture, to become saturated",
            "The lowest temperature of the night",
            "The temperature at which dew evaporates",
            "The relative humidity at which fog forms",
          ],
          answer: 0,
          explain:
            "Cool air to its dew point and it is saturated; cool any surface below it and water condenses there. Unlike RH, the dew point does not change when the air simply warms or cools.",
        },
        {
          q: "Which evening is most likely to bring fog by morning?",
          choices: [
            "Temperature 18 °C, dew point 4 °C, windy",
            "Temperature 10 °C, dew point 8 °C, clear sky and calm",
            "Temperature 25 °C, dew point 10 °C, cloudy",
            "Temperature 5 °C, dew point −5 °C, clear and calm",
          ],
          answer: 1,
          explain:
            "A spread of only 2 °C, with clear skies for strong cooling and calm air so the cooled layer is not stirred, is the classic recipe for radiation fog.",
        },
        {
          q: "A city has a temperature of 30 °C and a dew point of 22 °C; a desert town has 38 °C and a dew point of 2 °C. Which air contains more water vapour?",
          choices: [
            "The desert town, because it is hotter",
            "Both the same",
            "It cannot be told without the relative humidity",
            "The city, because its dew point is far higher",
          ],
          answer: 3,
          explain:
            "The dew point measures the water content directly. A dew point of 22 °C means far more vapour than one of 2 °C, whatever the air temperature.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "clouds",
      unitId: "u1",
      title: "How Clouds Form",
      subtitle:
        "Lift air and it cools; cool it enough and its water appears. Predict the height of a cloud base from a thermometer and a little arithmetic, and learn to name what you see.",
      buildsOn: ["humidity", "air-and-pressure"],
      Theory: () => (
        <>
          <h2>Clouds need rising air</h2>
          <p>
            Almost every cloud you will ever see formed in air that was <strong>rising</strong>. The
            atmosphere has four main ways of lifting air:
          </p>
          <ul>
            <li><strong>Convection</strong>: sun-warmed patches of ground send up thermals — the fair-weather cumulus of a summer afternoon.</li>
            <li><strong>Orographic lift</strong>: wind forced up the side of a hill or mountain range — the cap on a summit, the rain on the windward slopes.</li>
            <li><strong>Frontal lift</strong>: warm air sliding up over cold air, or pushed up by it, along a front (unit 3).</li>
            <li><strong>Convergence</strong>: air flowing together near the ground has nowhere to go but up, as in the centre of a low.</li>
          </ul>

          <h2>Rising air cools — without losing any heat</h2>
          <p>
            Lift a parcel of air and the pressure around it falls (lesson 0.1), so it expands. Expanding
            means pushing the surrounding air out of the way, and that work is paid for from the
            parcel&rsquo;s own internal energy: it cools, although no heat has flowed out of it. A change
            like this, with no heat exchanged, is called <strong>adiabatic</strong>. Pump up a bicycle
            tyre and you feel the reverse: compressed air warms. For unsaturated air the rate is fixed by
            physics:
          </p>
          <div className="formula">
            Γd = g ÷ cₚ ≈ 9.8 °C per km
            <span className="note">the dry adiabatic lapse rate: about 1 °C for every 100 m of rise, and the same warming on the way down</span>
          </div>
          <p>
            The parcel&rsquo;s dew point falls too as it rises, but much more slowly, about 1.8 °C per
            kilometre, because the expanding parcel spreads its vapour over a larger volume. So
            temperature and dew point close in on each other by about 8 °C per kilometre. Where they
            meet, the parcel is saturated and a cloud begins. That height is the <strong>lifting
            condensation level</strong>, and it is why cumulus clouds have flat bases: every thermal from
            the same field reaches saturation at the same height.
          </p>
          <div className="formula">
            cloud base ≈ 125 m × (T − Td)
            <span className="note">T and Td measured at the ground; works best for cumulus on a sunny day</span>
          </div>
          <p>
            A spread of 8 °C puts the base near 1000 m; a muggy day with a spread of 3 °C gives ragged
            cloud at under 400 m. On a dry spring day with a spread of 16 °C, thermals must climb 2 km
            before they show — gliding pilots love those days.
          </p>

          <h2>Inside the cloud: the saturated rate</h2>
          <p>
            Once the parcel is saturated, further lifting makes vapour condense. Condensation releases
            the latent heat that evaporation took up (lesson 0.2), and that heat partly offsets the
            cooling from expansion. A cloudy parcel therefore cools more slowly, at the
            <strong> saturated (moist) adiabatic lapse rate</strong> Γs: about 4–5 °C per km in warm,
            moist tropical air and 6–7 °C per km in colder air, where there is less vapour to condense.
            This extra warmth is the fuel of every thunderstorm (unit 4).
          </p>

          <h2>Droplets need a seed</h2>
          <p>
            Pure water vapour would need to be several hundred percent supersaturated before droplets
            formed on their own. Real air is never that clean: it carries billions of tiny particles per
            cubic metre — sea salt, dust, soot, sulphate from volcanoes and chimneys — and some of them
            attract water. These <strong>condensation nuclei</strong>, mostly well under a micrometre,
            let droplets form at just above 100 % RH. A typical cloud droplet is 10–20 µm across, a
            fifth the width of a hair, and a cubic metre of cloud contains a few hundred million of them
            but only about half a gram of water.
          </p>

          <h2>Naming clouds</h2>
          <p>
            In 1803 an English pharmacist, Luke Howard, gave clouds Latin names that are still used.
            <em> Cumulus</em> means heap, <em>stratus</em> a layer, <em>cirrus</em> a curl of hair and
            <em> nimbus</em> rain. Combined with the height at which a cloud forms, they give the ten
            <strong> genera</strong> of the international cloud atlas:
          </p>
          <table>
            <thead>
              <tr>
                <th>Level (mid-latitudes)</th>
                <th>Genera</th>
                <th>Made of</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>High, about 5–13 km</td><td>cirrus, cirrocumulus, cirrostratus</td><td>ice crystals</td></tr>
              <tr><td>Middle, about 2–7 km</td><td>altocumulus, altostratus (and nimbostratus, which reaches down to the low level)</td><td>droplets, often mixed with ice</td></tr>
              <tr><td>Low, below about 2 km</td><td>stratocumulus, stratus</td><td>droplets</td></tr>
              <tr><td>Growing through several levels</td><td>cumulus, cumulonimbus</td><td>droplets below, ice at the top</td></tr>
            </tbody>
          </table>
          <p>
            A handy check for the lumpy layers: hold your hand out at arm&rsquo;s length. Each element of
            cirrocumulus is smaller than your little fingertip, altocumulus about your thumb, and
            stratocumulus bigger than your fist. The <strong>Cloud Atlas</strong> page of this course has
            a memory hook for each genus and for a few striking forms.
          </p>
        </>
      ),
      lab: {
        title: "Lift a Parcel",
        intro: (
          <>
            <p>
              A parcel of air leaves the ground with the temperature and dew point you set. Drag it
              upwards (or use the height slider). The chart on the right tracks its temperature (red)
              and dew point (blue) as it rises: the red line falls at the dry rate of 9.8 °C/km, the blue
              at 1.8 °C/km, until they meet and a cloud forms. Above that, the parcel cools at the
              saturated rate, computed here from the physics: about 4–7 °C/km. The prediction from the 125 m rule is marked so you can
              check it. Real parcels mix with the air around them, so real cloud bases scatter by a
              hundred metres or so.
            </p>
            <ul>
              <li>Set 22 °C and a dew point of 14 °C. Predict the base, then lift the parcel to check.</li>
              <li>Make it muggier (raise the dew point). Does the base come down?</li>
              <li>Lift the parcel 1 km above the base. How much colder is it than it would have been without the cloud?</li>
              <li>Switch to the mountain: where on the slope does the cap cloud start?</li>
            </ul>
          </>
        ),
        Component: CloudBaseLab,
      },
      problems: [
        {
          prompt:
            "At the ground the temperature is 22 °C and the dew point 14 °C. Using 125 m per degree of spread, at what height do cumulus bases form, in metres?",
          answer: 1000,
          unit: "m",
          tolerancePct: 2,
          hint: "Spread = T − Td; multiply by 125 m.",
          explain: "Spread = 22 − 14 = 8 °C, and 8 × 125 m = 1000 m. Thermals rise unseen for the first kilometre.",
        },
        {
          prompt:
            "A dry thermal leaves the ground at 20 °C. What is its temperature, in °C, when it reaches 1500 m, if it cools at the dry adiabatic rate of 9.8 °C per km?",
          answer: 5.3,
          unit: "°C",
          tolerancePct: 3,
          hint: "1500 m is 1.5 km; multiply by 9.8 °C per km and subtract.",
          explain: "1.5 × 9.8 = 14.7 °C of cooling, so 20 − 14.7 = 5.3 °C.",
        },
        {
          prompt:
            "Cumulus bases are at 1200 m on an afternoon when the ground temperature is 24 °C. Estimate the dew point at the ground, in °C.",
          answer: 14.4,
          unit: "°C",
          tolerancePct: 3,
          hint: "Turn the rule around: spread = base ÷ 125 m.",
          explain: "1200 ÷ 125 = 9.6 °C of spread, so Td ≈ 24 − 9.6 = 14.4 °C.",
        },
      ],
      quiz: [
        {
          q: "Why does rising air cool?",
          choices: [
            "It moves farther from the warm ground",
            "It meets cold air higher up and loses heat to it",
            "The Sun's warmth does not reach that high",
            "It expands in the lower pressure and does work on the surroundings, using up internal energy",
          ],
          answer: 3,
          explain:
            "The cooling is adiabatic: no heat leaves the parcel. Expansion against falling pressure costs energy, and the parcel's temperature pays.",
        },
        {
          q: "Why do fair-weather cumulus clouds have flat bases at the same height?",
          choices: [
            "Each thermal reaches its dew point at the same height, the lifting condensation level",
            "A layer of warm air stops them sinking",
            "The wind flattens their undersides",
            "Gravity pulls the droplets down to a fixed level",
          ],
          answer: 0,
          explain:
            "Thermals from the same ground start with similar temperatures and dew points, so they all saturate at about the same height. Below it, the rising air is invisible.",
        },
        {
          q: "Inside a cloud, rising air cools more slowly than dry air. Why?",
          choices: [
            "Clouds block the wind",
            "Condensing vapour releases latent heat, partly offsetting the expansion cooling",
            "Water droplets reflect sunlight back into the parcel",
            "The air inside clouds is denser",
          ],
          answer: 1,
          explain:
            "Every gram that condenses hands back the heat taken up when it evaporated. The saturated rate is about 4–7 °C per km instead of 9.8.",
        },
        {
          q: "Which cloud genus is a high-level cloud made of ice crystals?",
          choices: ["Stratocumulus", "Altostratus", "Cirrostratus", "Nimbostratus"],
          answer: 2,
          explain:
            "The 'cirro-' prefix marks the high clouds — cirrus, cirrocumulus and cirrostratus — which form above about 5 km in mid-latitudes and are made of ice.",
        },
        {
          q: "At arm's length, the lumps of a cloud layer are each bigger than your fist. What is it most likely to be?",
          choices: ["Cirrocumulus", "Altocumulus", "Cirrus", "Stratocumulus"],
          answer: 3,
          explain:
            "Low layers look coarse because they are close: stratocumulus elements are larger than a fist. Altocumulus is about thumb-sized, cirrocumulus smaller than a fingertip.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "precipitation",
      unitId: "u1",
      title: "Rain, Snow, Ice Pellets and Hail",
      subtitle:
        "A cloud droplet is far too small to fall. How millions of them become one raindrop, and how the temperature below the cloud decides what lands on you.",
      buildsOn: ["clouds"],
      Theory: () => (
        <>
          <h2>Too small to fall</h2>
          <p>
            A cloud droplet 10 µm across falls through still air at about three millimetres per second;
            the faintest updraft holds it up, and if it does drift below the cloud it evaporates within
            metres. A raindrop is about 2 mm across and falls at about 6.5 m/s. Since volume grows with
            the cube of the diameter, one such raindrop holds the water of
          </p>
          <div className="formula">
            (2 mm ÷ 0.01 mm)³ ≈ 8,000,000 cloud droplets
            <span className="note">making rain means gathering millions of droplets into one</span>
          </div>
          <p>Clouds have two ways of doing that.</p>

          <h2>Route one: collision and coalescence</h2>
          <p>
            Droplets are never all the same size. The larger ones fall a little faster, overtake smaller
            ones, collide and merge. Each merger makes the drop bigger and faster, so it sweeps up more,
            and the process runs away. In warm, deep clouds with plenty of large droplets — over tropical
            oceans, or in the salty air of a coast — this <strong>warm-rain process</strong> makes rain
            within half an hour. In shallow stratus it only gets as far as drizzle.
          </p>

          <h2>Route two: ice steals from water</h2>
          <p>
            Outside the tropics most rain begins as snow. Cloud droplets do not freeze at 0 °C: tiny,
            pure droplets stay liquid, <strong>supercooled</strong>, down to as low as −40 °C unless an
            ice nucleus (a rare particle of mineral dust or even bacteria) triggers them. So the upper
            parts of most clouds are a mixture of a few ice crystals among many supercooled droplets.
          </p>
          <p>
            That mixture is unstable. Air that is just saturated with respect to liquid water is
            <em> supersaturated</em> with respect to ice, because molecules escape from ice less easily
            than from liquid. Vapour therefore deposits onto the ice crystals while the droplets around
            them evaporate to replace it. The crystals grow fast at the droplets&rsquo; expense, become
            heavy enough to fall, and clump into snowflakes. This is the <strong>Bergeron process</strong>,
            named after the Swedish meteorologist who described it in the 1930s.
          </p>

          <h2>The layers below decide</h2>
          <p>
            What reaches the ground depends on the temperatures the falling snow passes through. Four
            profiles cover most winter days:
          </p>
          <table>
            <thead>
              <tr>
                <th>Temperature profile below the cloud</th>
                <th>What happens</th>
                <th>Arrives as</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>below 0 °C all the way down</td><td>snow stays frozen</td><td><strong>snow</strong></td></tr>
              <tr><td>a warm layer reaching the ground</td><td>snow melts on the way down</td><td><strong>rain</strong> (or a rain–snow mix if the warm layer is shallow)</td></tr>
              <tr><td>a warm layer aloft, then a deep freezing layer</td><td>snow melts, then the drops refreeze</td><td><strong>ice pellets</strong> (American &ldquo;sleet&rdquo;)</td></tr>
              <tr><td>a warm layer aloft, then a shallow freezing layer at the ground</td><td>drops have no time to refreeze and stay supercooled</td><td><strong>freezing rain</strong>: they freeze on impact as glaze ice</td></tr>
            </tbody>
          </table>
          <p>
            Snow can reach the ground even when the air there is a degree or two above zero, especially
            if the air is dry: melting and evaporation both take heat from the air around the flakes and
            cool it. Freezing rain is the most dangerous of the four, coating roads in clear ice within
            minutes. German has a name for it: <em>Blitzeis</em>.
          </p>

          <h2>Hail: built in the updraft</h2>
          <p>
            Hail needs a cumulonimbus with a strong updraft. Small ice particles — frozen drops or soft
            <strong> graupel</strong> — are carried up through a zone rich in supercooled droplets, which
            freeze onto them on contact. A stone keeps growing as long as the updraft can hold it; it
            falls when it becomes too heavy. Cut one open and you often see layers like an onion, clear
            and milky, from passes through wetter and drier parts of the cloud. A hailstone 2 cm across
            falls at about 20 m/s, so the updraft must have been at least that fast; the record stone,
            from South Dakota in 2010, was 20 cm across.
          </p>

          <h2>Measuring it</h2>
          <p>
            Rain is measured as the depth of water it would leave on flat ground if none ran off or
            soaked in. Conveniently:
          </p>
          <div className="formula">
            1 mm of rain = 1 litre of water per m²
            <span className="note">intensity: light below 2.5 mm/h, moderate 2.5–10 mm/h, heavy above 10 mm/h</span>
          </div>
          <p>
            Snow is measured by its depth on the ground and, for the water it contains, melted down: ten
            centimetres of fresh snow usually hold 5–15 mm of water, depending on how fluffy it is.
            Germany averages about 800 mm of precipitation a year; a summer thunderstorm can deliver 50 mm
            in an hour.
          </p>
        </>
      ),
      lab: {
        title: "What Reaches the Ground?",
        intro: (
          <>
            <p>
              Snow falls from a cloud base at 3 km. Drag the dots on the temperature profile left or
              right (or pick a preset) to set the temperature at each height, then watch the falling
              particles change. The model tracks how much each flake melts in layers above 0 °C and how
              much refreezing the layers below 0 °C can do; the thresholds are simplified from real
              forecasting rules, which also weigh humidity and pressure.
            </p>
            <ul>
              <li>Start with the snow preset. Warm only the lowest 500 m to +3 °C. What lands?</li>
              <li>Make a warm nose of +3 °C at 1.5 km with cold air below. How deep must the cold layer be for ice pellets rather than freezing rain?</li>
              <li>Find the warmest ground temperature at which snow still survives to the ground.</li>
            </ul>
          </>
        ),
        Component: PrecipTypeLab,
      },
      quiz: [
        {
          q: "Why don't cloud droplets fall as rain?",
          choices: [
            "They are lighter than air",
            "They fall only a few millimetres per second, so updrafts hold them up and they evaporate if they leave the cloud",
            "Electric charges hold them in place",
            "They are frozen",
          ],
          answer: 1,
          explain:
            "A 10 µm droplet is so small that air resistance almost balances its weight. Rain needs millions of droplets gathered into drops big enough to fall fast.",
        },
        {
          q: "In the Bergeron process, why do ice crystals grow while the supercooled droplets around them shrink?",
          choices: [
            "Ice is denser than water",
            "The droplets freeze onto the crystals immediately",
            "Air saturated for liquid water is supersaturated for ice, so vapour deposits on the ice while droplets evaporate",
            "Ice crystals attract droplets electrically",
          ],
          answer: 2,
          explain:
            "The saturation vapour pressure over ice is lower than over liquid water at the same temperature. Vapour flows from the droplets to the crystals.",
        },
        {
          q: "Snow falls through a warm layer aloft, then through a deep layer below 0 °C. What reaches the ground?",
          choices: ["Ice pellets", "Snow", "Freezing rain", "Hail"],
          answer: 0,
          explain:
            "The snow melts in the warm layer and the deep cold layer gives the drops time to refreeze into small, clear pellets that bounce.",
        },
        {
          q: "What makes freezing rain so dangerous?",
          choices: [
            "The drops are much larger than normal rain",
            "It always comes with thunder",
            "It falls as hard pellets that damage cars",
            "Supercooled drops freeze on contact, coating roads and wires in clear ice",
          ],
          answer: 3,
          explain:
            "The shallow freezing layer at the ground does not give the drops time to refreeze in the air. They land liquid and freeze at once on anything below 0 °C.",
        },
        {
          q: "A rain gauge collects 12 mm in an hour. How much water fell on a 50 m² roof?",
          choices: ["6 litres", "60 litres", "600 litres", "12 litres"],
          answer: 2,
          explain:
            "1 mm is 1 litre per m², so 12 mm on 50 m² is 12 × 50 = 600 litres — and 12 mm/h counts as heavy rain.",
        },
      ],
    },
  ],
};

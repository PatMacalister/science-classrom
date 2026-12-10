import type { UnitModule } from "./types";
import { FrontLab, IsobarLab, StationLogLab } from "@/nimbus/components/labs/labs-unit3";

export const unit3: UnitModule = {
  unit: {
    id: "u3",
    num: 3,
    title: "Weather Systems",
    blurb:
      "Air masses, the fronts where they meet, and the highs and lows that push both around — the weather that crosses Europe every week. Learn to read a weather map, then build a weather station of your own.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "air-masses-and-fronts",
      unitId: "u3",
      title: "Air Masses and Fronts",
      subtitle:
        "Air takes on the character of the land or sea it rests over. Where two such air masses meet, a front forms — and each kind of front brings its own sequence of clouds, rain and wind.",
      buildsOn: ["clouds", "global-circulation"],
      Theory: () => (
        <>
          <h2>Air with a home</h2>
          <p>
            Air that lingers for days over the same region — a snow-covered Siberian plain, the warm
            Atlantic near the Azores — slowly takes on that region&rsquo;s temperature and humidity. The
            result is an <strong>air mass</strong>: a body of air hundreds to thousands of kilometres
            across, nearly uniform in temperature and moisture at any given height. Air masses are named
            by where they formed, with two letters:
          </p>
          <ul>
            <li><strong>maritime</strong> (m, formed over the sea: moist) or <strong>continental</strong> (c, over land: dry);</li>
            <li><strong>arctic</strong> (A), <strong>polar</strong> (P) or <strong>tropical</strong> (T), by latitude.</li>
          </ul>
          <table>
            <thead>
              <tr>
                <th>Air mass reaching Central Europe</th>
                <th>Source</th>
                <th>Typical weather</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>maritime polar (mP)</td><td>North Atlantic</td><td>cool, gusty, showers with sunny spells — the most common</td></tr>
              <tr><td>maritime tropical (mT)</td><td>subtropical Atlantic</td><td>mild and humid; in winter grey with drizzle and fog, in summer muggy</td></tr>
              <tr><td>continental polar (cP)</td><td>Russia, Siberia</td><td>winter: bitterly cold, dry and clear; summer: warm and dry</td></tr>
              <tr><td>continental tropical (cT)</td><td>North Africa</td><td>hot and dry, sometimes carrying Saharan dust</td></tr>
              <tr><td>arctic (A)</td><td>Arctic Ocean</td><td>very cold; snow showers in the north</td></tr>
            </tbody>
          </table>
          <p>
            An air mass changes as it travels. Cold air crossing a warmer sea is heated from below,
            becomes unstable and sprouts showers — the clear-air-and-cumulus look of polar air after a
            cold front. Warm air drifting over a cold sea or snowy land is cooled from below, becomes
            stable, and fills with fog or low stratus.
          </p>

          <h2>Fronts: where air masses meet</h2>
          <p>
            Air masses of different temperature do not mix easily. They meet along a narrow zone, the
            <strong> front</strong>, a word borrowed in 1919 by Norwegian meteorologists from the battle
            lines of the First World War. The colder, denser air always lies underneath as a wedge, so a
            front is a sloping surface, and the warmer air is lifted along it. Lifting means cloud, and
            often rain. What kind of cloud depends on how steep the slope is.
          </p>

          <h3>The warm front</h3>
          <p>
            At a <strong>warm front</strong>, warm air advances and glides up over the retreating cold
            air along a very gentle slope, about 1 in 100 to 1 in 200. Because the surface is so shallow,
            its cloud stretches 500–1000 km ahead of the place where the front touches the ground, and an
            observer sees it arrive from the top down:
          </p>
          <ol>
            <li><strong>Cirrus</strong> thickening from the west, a day or so ahead;</li>
            <li><strong>Cirrostratus</strong>, a milky veil with a halo around the Sun or Moon;</li>
            <li><strong>Altostratus</strong>, the &ldquo;watery sun&rdquo;, while the pressure falls steadily;</li>
            <li><strong>Nimbostratus</strong> and long hours of steady rain or snow;</li>
            <li>after the front passes, milder, muggier air with low cloud and drizzle.</li>
          </ol>
          <p>
            On a weather map a warm front is a red line with <strong>red semicircles</strong> on the side
            it is moving towards.
          </p>

          <h3>The cold front</h3>
          <p>
            At a <strong>cold front</strong>, cold air advances and pushes under the warm air like a
            snowplough, along a steeper slope of about 1 in 50 to 1 in 100. The warm air is forced up
            quickly, often into towering cumulonimbus. The weather is concentrated in a narrow band:
          </p>
          <ul>
            <li>ahead of it: warm and humid, sometimes a line of thunderstorms;</li>
            <li>as it passes: a dark wall of cloud, a sudden gust, a short downpour, sometimes hail and thunder;</li>
            <li>behind it: a sharp drop in temperature and dew point, a jump in pressure, clear air with excellent visibility, and showers from cumulus.</li>
          </ul>
          <p>
            It is shown as a blue line with <strong>blue triangles</strong> pointing where it is going.
            Cold fronts usually move faster than warm fronts, and when one catches up, the warm air
            between them is lifted off the ground entirely: an <strong>occluded front</strong>, drawn in
            purple with alternating triangles and semicircles.
          </p>

          <h2>How the wind turns</h2>
          <p>
            Each front lies in a trough of low pressure, and the isobars kink across it, so the wind
            changes direction when a front passes. In the northern hemisphere it turns clockwise, it
            <strong> veers</strong> — typically from south to south-west at a warm front and from
            south-west to north-west at a cold front. In the southern hemisphere the same passage makes
            the wind turn anticlockwise, it <strong>backs</strong>, for example from north-west to
            south-west behind a cold front. Sailors have always read fronts this way.
          </p>
          <div className="callout note">
            <span className="co-title">What a barometer sees</span>
            <p>
              Ahead of a warm front the pressure falls steadily for hours. In the warm sector behind it,
              it levels off or falls slowly. Just ahead of the cold front it drops a little more; as the
              front passes it bottoms out and then rises sharply. A rapid rise after a front is one of
              the most reliable signs that clearer weather has arrived.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "A Front Comes to Town",
        intro: (
          <>
            <p>
              A cross-section through a front, with the town in the middle and height exaggerated about
              a hundredfold so the slope is visible. Choose a warm or a cold front and slide it past the
              town (or let it travel). The panel on the right shows what an observer in the town sees and
              measures. The cloud types follow the classic Norwegian model; real fronts are messier, but
              the sequence is the one you will meet again and again.
            </p>
            <ul>
              <li>Bring a warm front from 800 km away. Note the order in which the cloud types arrive.</li>
              <li>Watch the pressure and wind as the front passes. Which way does the wind turn?</li>
              <li>Switch to a cold front. How long is the rain compared with the warm front, and how heavy?</li>
              <li>Switch to the southern hemisphere and pass the same front. What changes in the wind?</li>
            </ul>
          </>
        ),
        Component: FrontLab,
      },
      quiz: [
        {
          q: "What makes an air mass 'maritime polar'?",
          choices: [
            "It formed over a cold ocean at high latitudes, so it is cool and moist",
            "It formed over the North Pole's land, so it is dry",
            "It is any air that has crossed a coast",
            "It formed over the tropics and drifted north",
          ],
          answer: 0,
          explain:
            "Air masses are named for their source: maritime (moist, from the sea) or continental (dry), and arctic, polar or tropical by latitude. mP air comes from the cool North Atlantic.",
        },
        {
          q: "Which cloud sequence typically announces an approaching warm front?",
          choices: [
            "Cumulonimbus, then clear sky, then cumulus",
            "Stratus, then cirrus, then cumulus",
            "Cirrus, then cirrostratus, then altostratus, then nimbostratus",
            "Altocumulus castellanus, then fog",
          ],
          answer: 2,
          explain:
            "The warm front's frontal surface slopes so gently that its highest clouds arrive first, a day ahead, and the cloud thickens and lowers until the rain begins.",
        },
        {
          q: "Why is the rain at a cold front usually shorter and heavier than at a warm front?",
          choices: [
            "Cold air holds more water",
            "Cold fronts only form in summer",
            "Warm fronts never produce heavy rain because warm air is dry",
            "The steep frontal surface lifts warm air quickly into a narrow band of cumulonimbus",
          ],
          answer: 3,
          explain:
            "A steep slope means fast, concentrated lifting — deep convective cloud in a band only tens of kilometres wide. A gentle warm-front slope spreads gentler lifting over hundreds of kilometres.",
        },
        {
          q: "In the northern hemisphere a cold front passes and the wind changes from south-west to north-west. This turn is called…",
          choices: ["backing", "veering", "occluding", "converging"],
          answer: 1,
          explain:
            "A clockwise change of wind direction is veering. In the southern hemisphere the wind backs (turns anticlockwise) at a front instead.",
        },
        {
          q: "What does a sharp rise in pressure, a drop in dew point and very clear air usually tell you?",
          choices: [
            "A warm front is approaching",
            "A thunderstorm is about to form overhead",
            "A cold front has just passed",
            "Fog will form within the hour",
          ],
          answer: 2,
          explain:
            "Behind a cold front comes denser, drier polar air: the barometer jumps, the dew point falls, and the visibility becomes excellent.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "highs-and-lows",
      unitId: "u3",
      title: "Highs, Lows and the Weather Map",
      subtitle:
        "The life of a mid-latitude low, from a kink on a front to a spinning storm, and how to read wind, weather and tomorrow from the isobars of a surface chart.",
      buildsOn: ["air-masses-and-fronts", "coriolis"],
      Theory: () => (
        <>
          <h2>The life of a low</h2>
          <p>
            Almost every rainy, windy spell in the mid-latitudes comes with a <strong>low</strong>, also
            called a depression or extratropical cyclone. The Norwegian meteorologists who named fronts
            also described how these lows live and die, in a sequence that still holds up remarkably
            well:
          </p>
          <ol>
            <li>
              <strong>A wave.</strong> Along the polar front, warm air to the south and cold air to the
              north slide past each other. Steered by a disturbance in the jet stream above, the front
              buckles into a small wave, and the pressure at its tip starts to fall.
            </li>
            <li>
              <strong>An open wave.</strong> Warm air pushes poleward ahead of the kink (a warm front),
              cold air pushes equatorward behind it (a cold front), and between them lies a wedge of warm
              air, the <strong>warm sector</strong>. Air spirals inward around the deepening centre.
            </li>
            <li>
              <strong>Maturity and occlusion.</strong> The cold front moves faster and catches up with the
              warm front from the centre outwards, lifting the warm air off the ground. The low is now at
              its deepest and windiest.
            </li>
            <li>
              <strong>Decay.</strong> With no warm air left at the surface to feed it, the low fills, its
              pressure rises and it spins down, usually a few days after it began.
            </li>
          </ol>
          <p>
            A typical low is 1000–2000 km across, with a central pressure of 970–1000 hPa, and travels
            east at 30–50 km/h, steered by the jet stream. Several often follow one another across the
            Atlantic like beads on a string, which is why a wet, windy week in western Europe tends to
            come in waves a day or two apart. The strongest winter storms fall below 950 hPa.
          </p>

          <h2>Highs: the quiet ones</h2>
          <p>
            A <strong>high</strong> (anticyclone) is a region where air sinks slowly over a large area.
            Sinking air warms by compression and dries out, so clouds dissolve. Highs bring settled weather
            with light winds: hot sunshine in summer; in winter, clear frosty nights, or a lid of fog and
            low stratus trapped under the warm sinking air above. A large high can park over Europe for a
            week or more, <em>blocking</em> the lows and sending them around its edges.
          </p>

          <h2>Reading a surface chart</h2>
          <p>
            A surface weather map shows, at one moment, sea-level pressure as isobars, the centres of
            highs and lows, and the fronts. English-language maps mark highs and lows with
            <strong> H</strong> and <strong>L</strong>; German maps use <strong>H</strong> for Hoch and
            <strong> T</strong> for Tief. From the isobars alone you can work out the wind:
          </p>
          <ul>
            <li>
              <strong>Direction</strong>: along the isobars, with low pressure on the left in the
              northern hemisphere (on the right in the southern), turned 10–45° in towards the low near
              the ground.
            </li>
            <li>
              <strong>Speed</strong>: proportional to how tightly the isobars are packed. Above the
              friction layer the wind follows the geostrophic formula of lesson 2.2; at the surface it is
              typically two-thirds of that over the sea and about half over land.
            </li>
          </ul>
          <p>
            A <strong>trough</strong> is an elongated tongue of low pressure, often marking a front or a
            line of showers; a <strong>ridge</strong> is a tongue of high pressure, a fair-weather lull.
            Station plots on detailed charts show each station&rsquo;s wind as a shaft pointing into the
            wind with &ldquo;feathers&rdquo; for speed (a long feather = 10 knots, a short one = 5, a
            pennant = 50), plus temperature, dew point, cloud cover in eighths (oktas) and present
            weather.
          </p>
          <div className="callout note">
            <span className="co-title">Forecasting from the map, the old way</span>
            <p>
              Before computers, forecasters moved lows and fronts along at their recent speed and
              direction and asked what each town would see as they passed. That still works surprisingly
              well for the next 12–24 hours: if a cold front lies 300 km to the west and is moving east at
              40 km/h, expect its gusts and downpour in about seven or eight hours.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Read the Isobars",
        intro: (
          <>
            <p>
              A surface chart with a low and a high, isobars every 4 hPa. Click anywhere to place a
              station. Then make your forecast: drag around the station to point the arrow the way you
              think the wind blows (arrows fly with the wind), set the speed you expect, and press
              &ldquo;Check&rdquo;. The simulation then shows the geostrophic wind from the isobar spacing
              and the surface wind after friction. The pressure field is a smooth idealisation, and the
              map is about 3000 km across at 50° latitude.
            </p>
            <ul>
              <li>Place a station south of the low. Use Buys Ballot&rsquo;s rule to predict, then check.</li>
              <li>Find where the wind is strongest. What do the isobars look like there?</li>
              <li>Switch to the southern hemisphere: the same map, but how does the wind change?</li>
              <li>Compare the surface wind over sea and over land.</li>
            </ul>
          </>
        ),
        Component: IsobarLab,
      },
      quiz: [
        {
          q: "In the Norwegian model of a mid-latitude low, what is the 'warm sector'?",
          choices: [
            "The area of sinking air in the high behind the low",
            "The warm air above the tropopause",
            "The wedge of warm air between the warm front and the cold front",
            "The part of the low that faces the equator",
          ],
          answer: 2,
          explain:
            "As the wave opens, warm air pushes in between the advancing warm front and the following cold front. When the cold front catches up, the warm sector is lifted off the ground: the occlusion.",
        },
        {
          q: "Why do highs usually bring dry, settled weather?",
          choices: [
            "Air sinks in them, warming by compression and dissolving clouds",
            "High pressure squeezes water out of the air",
            "They are always over deserts",
            "Highs block sunlight",
          ],
          answer: 0,
          explain:
            "Sinking air warms at the dry adiabatic rate and moves away from saturation. The same lid can trap fog and stratus beneath it in winter.",
        },
        {
          q: "On a German weather map, what does a 'T' mark?",
          choices: ["A thunderstorm", "A trough line", "A temperature maximum", "A low (Tief)"],
          answer: 3,
          explain:
            "German charts mark lows with T for Tief and highs with H for Hoch. English charts use L and H.",
        },
        {
          q: "You are south of a low in the northern hemisphere. From roughly which direction does the wind blow?",
          choices: ["From the east", "From the north", "From the west to south-west", "From the low itself"],
          answer: 2,
          explain:
            "Air circles a northern low counter-clockwise. South of the centre that flow runs west to east, so the wind comes from the west, angled a little in towards the low: west to south-west.",
        },
        {
          q: "A cold front lies 300 km west of you and moves east at 40 km/h. When should you expect it?",
          choices: ["In about 7–8 hours", "In about 2 hours", "In about a day", "In about 12 hours"],
          answer: 0,
          explain: "300 km ÷ 40 km/h = 7.5 hours — the simple extrapolation that served forecasters well for a century.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "weather-station",
      unitId: "u3",
      title: "Capstone: Your Own Weather Station",
      subtitle:
        "Build a rain gauge, a barometer and a wind vane, site a thermometer properly, and keep a fortnight's log twice a day — until you catch the pressure falling before the weather turns.",
      buildsOn: ["highs-and-lows", "precipitation", "humidity"],
      Theory: () => (
        <>
          <h2>Why observe for yourself</h2>
          <p>
            Every forecast in the world starts from observations, and for two centuries before
            satellites they were made by people like you: a thermometer read at the same hours each
            day, a rain gauge emptied, the clouds named and the barometer checked. Keeping your own log
            does two things. It ties every idea in this course to something you have seen, and it gives
            you the data for the advanced capstone, where you will forecast for yourself. All you need is
            a few household items and fourteen days.
          </p>

          <h2>The rain gauge</h2>
          <p>
            Cut the top off a straight-sided plastic bottle and turn it upside down into the bottom part
            as a funnel. Put a few centimetres of pebbles in the bottom for weight, pour in water up to a
            mark you call zero, and stick a ruler scale on the side. Because the funnel opening is the
            same width as the bottle, each millimetre the water rises is a millimetre of rain. If your
            funnel is wider than the collector, measure the collected water in millilitres instead and
            work it out:
          </p>
          <div className="formula">
            rain (mm) = volume (mL) × 10 ÷ funnel area (cm²)
            <span className="note">funnel area = π × (diameter ÷ 2)²; 1 mm of rain on 1 m² is 1 litre</span>
          </div>
          <p>
            Set the gauge on open ground, away from walls and trees, with its rim about 30 cm above the
            ground so rain does not splash in. Read and empty it at the same times every day.
          </p>

          <h2>The jar barometer</h2>
          <p>
            Stretch a piece of balloon rubber tightly over the mouth of a glass jar and seal it with a
            rubber band. Glue a drinking straw flat across the membrane, with one end at the centre and
            the other sticking out as a pointer, and stand a card behind the pointer to mark its
            position. When the outside pressure rises it pushes the membrane in and the pointer tips up;
            when it falls the pointer drops. The jar has no units, so calibrate it: note the official
            sea-level pressure for your area (or read the barometer in a phone) beside your marks on a
            few different days.
          </p>
          <p>
            Keep the jar indoors, away from heaters and windows: the air inside also expands when it
            warms, so a jar in sunshine turns into a thermometer. What you want from it is the
            <strong> tendency</strong>: rising, steady or falling since the last reading.
          </p>

          <h2>The wind vane</h2>
          <p>
            Cut an arrowhead and a larger tail fin from card and fix them into the slit ends of a
            drinking straw. Push a pin through the straw at its balance point and into the eraser of a
            pencil standing in a lump of modelling clay, so the straw swings freely. The larger tail
            catches the wind, so the arrowhead points <em>into</em> the wind, the direction it comes from.
            Mark the four compass points on the base with a compass (a phone compass will do), and set
            it up in the open, as high and as far from buildings as you safely can.
          </p>
          <p>
            For speed, use the Beaufort scale by eye: leaves rustling (2), small twigs moving (3), small
            branches moving and dust raised (4), small trees swaying (5), large branches moving (6).
          </p>

          <h2>Siting the thermometer</h2>
          <p>
            An air thermometer must measure the air, not the sunshine. Official instruments sit in a
            ventilated white box (a Stevenson screen) 1.25–2 m above short grass. At home: hang the
            thermometer in permanent shade on the north side of a building in the northern hemisphere
            (the south side in the southern), at least a metre from the wall, at about head height and
            with air moving freely around it. A thermometer in the sun can read 10 °C too high.
          </p>

          <h2>What to log</h2>
          <p>
            Twice a day at fixed times — say 07:00 and 19:00 — write down: temperature, the barometer
            reading and whether it has risen, held or fallen since last time, wind direction and Beaufort
            force, cloud type (use the Cloud Atlas) and cover in eighths of the sky, rain since the last
            reading, and anything notable: fog, dew, frost, a halo, thunder.
          </p>
          <div className="callout warn">
            <span className="co-title">Safety first</span>
            <p>
              Never go out to read instruments in a thunderstorm: if you can hear thunder, you are within
              reach of lightning. Wait until 30 minutes after the last thunder. Do not climb onto roofs or
              ladders to place a vane. And never look at the Sun, not even to check the cloud cover near
              it.
            </p>
          </div>

          <h2>Reading your log</h2>
          <p>
            After fourteen days, go through the log. Mark each time the pressure fell by 3 hPa or more
            between readings, and look at what happened over the next 12–24 hours. Then mark the times it
            rose sharply. You are looking for the pattern of lesson 3.1 in your own numbers: falling
            pressure, thickening high cloud and a freshening wind that backs (in the northern hemisphere;
            it veers in the southern) before rain; a jump in
            pressure and a clearing sky after a cold front. Write a paragraph about what your fortnight
            showed — including the times the barometer did not warn you.
          </p>
        </>
      ),
      lab: {
        title: "Gauge and Logbook Practice",
        intro: (
          <>
            <p>
              Two tools to practise with before the real fortnight. On the left, a rain-gauge calculator:
              set the funnel&rsquo;s diameter and the water collected and read the rainfall. On the
              right, a sample fortnight&rsquo;s log from a mid-latitude town (generated, but shaped like
              real data): pressure as a line, rain as bars. Click a reading — or use the slider — to see
              how the pressure changed over the previous 12 hours and what fell in the next 24. The tally
              shows how often a fall of 3 hPa or more was followed by rain.
            </p>
            <ul>
              <li>Your funnel is 10 cm across and you collect 157 mL. How much rain is that?</li>
              <li>In the log, find the two biggest pressure falls. Did rain follow each?</li>
              <li>Find a reading with rising pressure and check what came next.</li>
            </ul>
          </>
        ),
        Component: StationLogLab,
      },
      checklist: [
        { id: "rain-gauge", text: "Build a rain gauge from a straight-sided bottle with a millimetre scale, and set it on open ground with its rim about 30 cm up." },
        { id: "barometer", text: "Build a jar barometer with a straw pointer and a marked card, keep it indoors away from heat, and calibrate it against the official pressure on at least three days." },
        { id: "wind-vane", text: "Build a wind vane that swings freely, mark north, east, south and west on its base with a compass, and set it up in the open without climbing anywhere unsafe." },
        { id: "thermometer", text: "Hang a thermometer in permanent shade, at least a metre from walls, at about head height." },
        { id: "log-14-days", text: "Log temperature, pressure and its tendency, wind direction and Beaufort force, cloud type and cover, and rain, twice a day at fixed times for fourteen days." },
        { id: "clouds-named", text: "Name the cloud genus at every reading using the Cloud Atlas, and photograph or sketch at least five different genera." },
        { id: "safety", text: "Skip any reading during a thunderstorm, waiting 30 minutes after the last thunder, and never look at the Sun." },
        { id: "pressure-before-weather", text: "Mark every fall of 3 hPa or more in your log, note what the weather did over the following day, and write a paragraph on what the pressure told you in advance — and when it did not." },
      ],
    },
  ],
};

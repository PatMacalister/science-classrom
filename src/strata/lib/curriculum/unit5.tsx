import type { UnitModule } from "./types";
import { GlacierLab, GroundwaterLab, MeanderLab, WeatheringLab } from "@/strata/components/labs/labs-unit5";

export const unit5: UnitModule = {
  unit: {
    id: "u5",
    num: 5,
    title: "Shaping the Surface",
    blurb:
      "Mountains are built from below and taken apart from above. Follow rock as it rots into soil, travels down rivers, is scraped up by ice — and follow the water that soaks into the ground beneath your feet.",
    track: "advanced",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "weathering-and-soil",
      unitId: "u5",
      title: "Weathering and Soil: Rock Falls Apart",
      subtitle:
        "Every grain of sand on a beach was once part of a solid rock. Ice, water, acid and roots took it apart — and in the process made the soil that feeds us.",
      buildsOn: ["sedimentary-rocks", "the-rock-cycle"],
      seeAlso: [
        {
          course: "catalyst",
          slug: "acids-bases",
          label: { en: "Catalyst: acids, bases and the pH scale", de: "Catalyst: Säuren, Basen und die pH-Skala" },
        },
      ],
      Theory: () => (
        <>
          <h2>Weathering and erosion</h2>
          <p>
            Rocks formed deep underground are out of place at the surface. There they meet water,
            air, ice, living things and big swings of temperature, and slowly break down. Breaking
            rock down where it lies is <strong>weathering</strong>; carrying the pieces away — by
            rivers, wind, ice or gravity — is <strong>erosion</strong>. Weathering comes in two
            kinds, which nearly always work together.
          </p>

          <h2>Physical weathering: breaking without changing</h2>
          <p>Physical (mechanical) weathering breaks rock into smaller pieces of the same material.</p>
          <ul>
            <li>
              <strong>Frost wedging</strong> — water seeps into a crack and freezes. Ice takes up
              about 9% more space than water, so it prises the crack open a little further. Repeat
              this every night for years and the rock splits. It works best where temperatures cross
              freezing often: mountains and cold, wet climates. Piles of angular rubble at the foot
              of mountain cliffs, called <em>scree</em>, are its handiwork.
            </li>
            <li>
              <strong>Salt wedging</strong> — in deserts and on coasts, salt crystals growing in
              pores push grains apart.
            </li>
            <li>
              <strong>Unloading</strong> — granite that formed under kilometres of rock expands
              when erosion removes the weight on top, and peels off in curved sheets.
            </li>
            <li>
              <strong>Roots and burrows</strong> — tree roots grow into cracks and widen them.
            </li>
          </ul>
          <p>
            Breaking a rock in two doesn’t change what it is made of, but it does expose more
            surface. A cube cut into eight smaller cubes has twice the surface area — and chemical
            weathering attacks surfaces.
          </p>

          <h2>Chemical weathering: changing the minerals</h2>
          <p>
            Chemical weathering changes minerals into new ones that are stable at the surface.
            Rainwater is the main agent: it dissolves a little carbon dioxide from the air and from
            soil, which makes it a weak acid, carbonic acid.
          </p>
          <ul>
            <li>
              <strong>Dissolution</strong> — carbonic acid dissolves limestone completely, carrying
              it away as calcium and bicarbonate ions. That is how caves, sinkholes and limestone
              pavements form. Because so little is left behind, soils on limestone are often thin.
            </li>
            <li>
              <strong>Hydrolysis</strong> — feldspar, the most common mineral in the crust, reacts
              with acidic water and turns into clay. This is why granite crumbles to a sandy mix of
              quartz grains and clay.
            </li>
            <li>
              <strong>Oxidation</strong> — iron in minerals such as olivine, pyroxene and biotite
              combines with oxygen to make iron oxides: rust. They stain soils and rocks yellow,
              brown and red.
            </li>
          </ul>
          <div className="formula">
            CaCO₃ + H₂O + CO₂ → Ca²⁺ + 2 HCO₃⁻
            <span className="note">limestone + water + carbon dioxide → dissolved calcium and bicarbonate</span>
          </div>
          <p>
            Minerals weather at very different speeds. Roughly, those that crystallise first from
            hot magma — olivine, then pyroxene — are the least stable at the surface and weather
            fastest, while quartz, which crystallises last, barely weathers at all. That is why
            beaches are mostly quartz sand: everything else has rotted away.
          </p>

          <h2>Climate decides</h2>
          <p>
            Chemical reactions run faster when it is warm, and they need water. As a rough rule,
            each 10 °C of warming doubles the rate. So in a hot, wet rainforest, chemical weathering
            can rot granite to clay tens of metres deep, leaving red, iron-rich soils. In a cold,
            wet mountain range, frost shattering wins. In a desert, both are slow: there is too
            little water.
          </p>

          <h2>Soil</h2>
          <p>
            Soil is weathered rock mixed with organic matter, water and air, and alive with roots,
            fungi, bacteria and animals. It forms slowly — typically a centimetre every one to
            several centuries — and develops layers called <strong>horizons</strong>:
          </p>
          <table>
            <thead>
              <tr>
                <th>Horizon</th>
                <th>What it is</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>O</td><td>Leaf litter and decaying plant matter.</td></tr>
              <tr><td>A</td><td>Topsoil: minerals mixed with dark humus; most roots and soil life.</td></tr>
              <tr><td>E</td><td>A pale layer, in some soils, where water has washed out clay and iron.</td></tr>
              <tr><td>B</td><td>Subsoil: where clay, iron and other material washed down from above collect.</td></tr>
              <tr><td>C</td><td>Broken, partly weathered bedrock.</td></tr>
              <tr><td>R</td><td>Unweathered bedrock.</td></tr>
            </tbody>
          </table>
          <p>
            Five factors shape a soil: <em>climate</em>, <em>organisms</em>, <em>relief</em>{" "}
            (slope), <em>parent material</em> and <em>time</em>. In deserts, rain soaks in but
            never washes through, so calcium carbonate collects in the B horizon as hard white
            nodules or layers, called <em>caliche</em>. In the tropics, intense leaching leaves
            deep red soils rich in iron and aluminium oxides.
          </p>
          <div className="callout note">
            <span className="co-title">A planetary thermostat</span>
            <p>
              Chemical weathering of silicate rock uses up carbon dioxide, which ends up, via
              rivers, as limestone on the sea floor. A warmer world weathers faster and draws down
              more CO₂, which cools it. Over millions of years, this slow feedback has helped keep
              Earth habitable.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Climate Makes the Soil",
        intro: (
          <>
            <p>
              Set the temperature, the rainfall and the bedrock. The map on the right shows where
              chemical weathering and frost win; the profile on the left shows roughly what 10,000
              years of that climate would leave. (A qualitative model: the rates are relative, and
              real soils also depend on slope, plants and how long the land has been stable.)
            </p>
            <ul>
              <li>Compare the rainforest and the tundra. Which kind of weathering dominates each, and what does the soil look like?</li>
              <li>Keep the rainfall fixed and raise the temperature by 10 °C. How much faster is chemical weathering?</li>
              <li>In the hot desert, where does the white caliche come from? Why is it not washed away?</li>
            </ul>
          </>
        ),
        Component: WeatheringLab,
      },
      quiz: [
        {
          q: "What is the difference between weathering and erosion?",
          choices: [
            "Weathering happens only in deserts; erosion only in rivers",
            "There is none: they are two names for the same thing",
            "Weathering breaks rock down where it is; erosion carries the pieces away",
            "Weathering is always chemical; erosion is always physical",
          ],
          answer: 2,
          explain: "Weathering prepares the material; rivers, ice, wind and gravity then transport it.",
        },
        {
          q: "Why does frost wedging split rocks?",
          choices: [
            "Water expands by about 9% when it freezes, prising cracks open",
            "Ice is a strong acid",
            "Cold makes minerals dissolve faster",
            "Ice glues grains together until they snap",
          ],
          answer: 0,
          explain: "Repeated freezing and thawing — especially where temperatures often cross 0 °C — slowly levers the rock apart.",
        },
        {
          q: "What happens to feldspar during chemical weathering?",
          choices: [
            "It turns into quartz",
            "It melts",
            "It dissolves completely, leaving nothing",
            "It reacts with slightly acidic water and turns into clay",
          ],
          answer: 3,
          explain: "Hydrolysis turns feldspar into clay minerals — why weathered granite becomes a mix of quartz sand and clay.",
        },
        {
          q: "In which climate is chemical weathering fastest?",
          choices: ["Cold and dry", "Hot and wet", "Cold and wet", "Hot and dry"],
          answer: 1,
          explain: "Reactions need water and run faster when warm — roughly doubling for each 10 °C.",
        },
        {
          q: "Which soil horizon is the dark topsoil, full of humus and roots?",
          choices: ["The C horizon", "The B horizon", "The A horizon", "The R horizon"],
          answer: 2,
          explain: "Under the O layer of litter, the A horizon mixes minerals with decomposed organic matter.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "rivers",
      unitId: "u5",
      title: "Rivers: Carving and Building",
      subtitle:
        "A river is a conveyor belt that carries mountains to the sea, one grain at a time. Along the way it digs valleys, swings in loops and abandons them as lakes.",
      buildsOn: ["weathering-and-soil", "sedimentary-rocks"],
      Theory: () => (
        <>
          <h2>Where river water comes from</h2>
          <p>
            Rain that falls on land either soaks in, evaporates, or runs downhill. Every river
            collects the water from an area of land called its <strong>drainage basin</strong>{" "}
            (or catchment); the high ground that separates one basin from the next is a{" "}
            <em>watershed</em> or divide. Much river water does not arrive straight from the
            surface: it seeps slowly through the ground first, which is why most rivers keep
            flowing between storms.
          </p>

          <h2>Discharge</h2>
          <p>
            The amount of water a river carries is its <strong>discharge</strong>: the volume that
            passes a point each second. It equals the area of the channel’s cross-section times
            the average speed of the water.
          </p>
          <div className="formula">
            Q = w × d × v
            <span className="note">Q discharge (m³/s), w width (m), d average depth (m), v average velocity (m/s)</span>
          </div>
          <p>
            A small stream might carry 1 m³/s; the Rhine at its mouth about 2,300 m³/s; the Amazon
            around 200,000 m³/s — a fifth of all the river water reaching the world’s oceans. In a
            flood, discharge can rise a hundredfold, and because width, depth and velocity all
            increase together, a flood can move far more sediment in a day than normal flow moves
            in a year.
          </p>

          <h2>How rivers erode</h2>
          <ul>
            <li><strong>Hydraulic action</strong> — the force of the water itself, which pulls loose material from the bed and banks.</li>
            <li><strong>Abrasion</strong> — sand and pebbles carried by the water grind the bed like sandpaper.</li>
            <li><strong>Solution</strong> — water dissolves soluble rock such as limestone.</li>
          </ul>
          <p>
            A river carries its <strong>load</strong> in three ways: dissolved ions, fine
            particles in suspension, and larger grains rolled and bounced along the bed. Which
            grain sizes move depends on the speed of the water — the Hjulström diagram you met in
            the sedimentary rocks lesson. Where the water slows, the load is dropped.
          </p>

          <h2>Upstream and downstream</h2>
          <p>
            In the mountains a river is steep and cuts down, carving a narrow V-shaped valley.
            Further downstream, the slope eases, the valley widens and the river spends more effort
            swinging from side to side than cutting down. Near the sea, it flows across a broad,
            flat <strong>floodplain</strong> built of its own sediment, and where it meets the sea
            or a lake it drops its remaining load to build a <strong>delta</strong>.
          </p>

          <h2>Meanders</h2>
          <p>
            On a floodplain, rivers rarely run straight. Any small bend sends the fastest water
            towards the outside of the curve. There it erodes the bank into a steep{" "}
            <strong>cut bank</strong> and deepens the channel. On the inside of the bend the water
            is slow and drops sand and gravel in a sloping <strong>point bar</strong>. So the bend
            grows: the outside retreats, the inside builds out, and the whole loop slowly
            migrates across the floodplain and downstream.
          </p>
          <p>
            As loops grow, their necks narrow. Eventually, usually in a flood, the river breaks
            through the neck, takes the short cut and abandons the loop. Sediment seals the ends,
            and the old loop becomes a curved <strong>oxbow lake</strong>, which slowly fills with
            mud and plants. A river’s <em>sinuosity</em> — its channel length divided by the
            straight-line length of its valley — is about 1 for a straight river and 1.5 or more
            for a strongly meandering one.
          </p>
          <div className="callout note">
            <span className="co-title">Floods build the floodplain</span>
            <p>
              When a river overtops its banks, the water spreading out slows at once and drops its
              coarsest load right at the edge of the channel, building low ridges called{" "}
              <em>levées</em>. Finer mud settles across the rest of the plain. This is why
              floodplains are among the most fertile land on Earth — and why people keep building on
              them.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "A River Swings",
        intro: (
          <>
            <p>
              A map of a river crossing its floodplain. Each bend’s outer bank erodes and its inner
              bank grows, so the bends swell and creep downstream. Watch for a loop that pinches
              off. Change the flow and compare the discharge. (A simple model: the river moves in
              a few minutes what a real one does in centuries, and the time shown is only a rough
              guide.)
            </p>
            <ul>
              <li>Which way does each bend move: towards its outer bank or its inner bank?</li>
              <li>Watch the sinuosity climb, then drop. What happens at the moment it drops?</li>
              <li>Work out the discharge for a flood by hand from the readout. How many times larger is it than low flow?</li>
            </ul>
          </>
        ),
        Component: MeanderLab,
      },
      problems: [
        {
          prompt: "A river is 20 m wide and 2 m deep on average, and flows at 1.5 m/s. What is its discharge, in m³/s?",
          answer: 60,
          unit: "m³/s",
          hint: "Q = w × d × v.",
          explain: "20 × 2 × 1.5 = 60 m³/s — 60,000 litres every second.",
        },
        {
          prompt: "A river with a discharge of 300 m³/s flows in a channel 50 m wide and 3 m deep. What is its average velocity, in m/s?",
          answer: 2,
          unit: "m/s",
          hint: "Rearrange Q = w × d × v to v = Q ÷ (w × d).",
          explain: "300 ÷ (50 × 3) = 300 ÷ 150 = 2 m/s.",
        },
        {
          prompt: "During a flood, a river carries 600 m³/s through a channel 40 m wide at 2.5 m/s. How deep is the water on average, in metres?",
          answer: 6,
          unit: "m",
          hint: "d = Q ÷ (w × v).",
          explain: "600 ÷ (40 × 2.5) = 600 ÷ 100 = 6 m.",
        },
        {
          prompt: "A river's channel winds 18 km to cross a valley that is 12 km long. What is its sinuosity?",
          answer: 1.5,
          unit: "",
          hint: "Sinuosity = channel length ÷ valley length.",
          explain: "18 ÷ 12 = 1.5 — a meandering river.",
        },
      ],
      quiz: [
        {
          q: "What is a river's discharge?",
          choices: [
            "The amount of sediment it drops at its mouth",
            "The volume of water passing a point each second",
            "Its speed at the surface",
            "The area of its drainage basin",
          ],
          answer: 1,
          explain: "Discharge = cross-section area × average velocity, measured in cubic metres per second.",
        },
        {
          q: "On a meander bend, where does the river erode and where does it deposit?",
          choices: [
            "It erodes both banks equally",
            "It erodes the inside of the bend and deposits on the outside",
            "It deposits only at the mouth",
            "It erodes the outside of the bend and deposits a point bar on the inside",
          ],
          answer: 3,
          explain: "The fastest water swings to the outside; slow water on the inside drops its load.",
        },
        {
          q: "How does an oxbow lake form?",
          choices: [
            "The river cuts through the narrow neck of a meander loop and abandons the loop",
            "A glacier digs a hollow that fills with water",
            "Groundwater wells up in a sinkhole",
            "A landslide dams the river",
          ],
          answer: 0,
          explain: "Sediment then seals off the ends of the abandoned loop, leaving a curved lake.",
        },
        {
          q: "Why can a few days of flood move more sediment than months of normal flow?",
          choices: [
            "Flood water is denser because it is colder",
            "Floods only happen in deserts",
            "Width, depth and velocity all increase, and faster water can lift much larger grains",
            "Floods dissolve rock",
          ],
          answer: 2,
          explain: "Sediment transport rises steeply with velocity — the Hjulström curve again.",
        },
        {
          q: "What is a delta?",
          choices: [
            "A deposit of sediment where a river slows on entering a sea or lake",
            "A steep valley in the mountains",
            "A curved lake on a floodplain",
            "The high ground between two drainage basins",
          ],
          answer: 0,
          explain: "Where the current dies, the river drops its load and builds new land outwards.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "glaciers-and-ice-ages",
      unitId: "u5",
      title: "Glaciers and Ice Ages",
      subtitle:
        "Twenty thousand years ago, ice a kilometre thick covered Scandinavia, Scotland and Canada. Glaciers are rivers of ice that keep a ledger of snow in and melt out — and their ledger follows Earth's orbit.",
      buildsOn: ["weathering-and-soil", "rivers"],
      Theory: () => (
        <>
          <h2>From snow to ice</h2>
          <p>
            Where more snow falls in winter than melts in summer, it piles up year after year. The
            weight of new snow squeezes the old: fluffy snowflakes round into grains, then into{" "}
            <em>firn</em>, and after decades into dense glacier ice with only small trapped air
            bubbles. Once the ice is thick enough — a few tens of metres — it begins to flow
            under its own weight. That is a <strong>glacier</strong>.
          </p>
          <p>
            Ice flows in two ways. Deep inside, the ice crystals slowly deform, like very stiff
            toothpaste. Where the base is at the melting point, the whole glacier can also slide on
            a film of water. Typical valley glaciers move tens to hundreds of metres a year; some
            outlets of the Greenland ice sheet manage several kilometres.
          </p>

          <h2>The glacier’s budget</h2>
          <p>
            A glacier is like a bank account. In its upper part, the{" "}
            <strong>accumulation zone</strong>, more snow falls each year than melts. In its lower
            part, the <strong>ablation zone</strong>, more melts than falls. The boundary between
            them is the <strong>equilibrium line</strong>, and its height is the{" "}
            <em>equilibrium-line altitude</em> (ELA). Ice flows downhill from the surplus zone to
            the deficit zone.
          </p>
          <ul>
            <li>If the year’s gain over the whole glacier exceeds its loss, the mass balance is positive and, after a delay, the snout <strong>advances</strong>.</li>
            <li>If loss exceeds gain, the balance is negative and the snout <strong>retreats</strong>.</li>
          </ul>
          <p>
            A retreating glacier still flows downhill: its ice keeps moving forward, but melts
            back faster than it arrives. Summer warmth matters most. Air cools by about 0.65 °C for
            every 100 m you climb, so 1 °C of warming raises the equilibrium line by roughly 150 m —
            and a large area of the glacier swaps from surplus to deficit.
          </p>

          <h2>What glaciers do to the land</h2>
          <p>
            Ice carrying rock fragments is a giant rasp. It plucks blocks from the bed, scratches
            the bedrock with long parallel <em>striations</em>, and turns river valleys into wide{" "}
            <strong>U-shaped valleys</strong>. At the head of a glacier it carves an armchair-shaped
            hollow, a <em>cirque</em>; where cirques eat into a peak from three or more sides they
            leave a sharp <em>horn</em>, like the Matterhorn.
          </p>
          <p>
            Ice drops its load as an unsorted mixture of clay, sand and boulders called{" "}
            <em>till</em>. Ridges of till pushed up or dumped at the snout are{" "}
            <strong>moraines</strong>; a terminal moraine marks the furthest advance. Boulders
            carried far from home are <em>erratics</em>. Meltwater sorts the rest into outwash
            plains of sand and gravel.
          </p>

          <h2>Ice ages and Earth’s orbit</h2>
          <p>
            For the past 2.6 million years, Earth has swung between long cold <em>glacials</em>,
            when ice sheets covered North America and northern Europe, and shorter warm{" "}
            <em>interglacials</em> like today. At the last glacial maximum, about 20,000 years ago,
            so much water was locked up in ice that sea level was about 120 m lower than now.
          </p>
          <p>
            The rhythm is set by slow wobbles in Earth’s orbit, worked out by the Serbian
            mathematician Milutin Milanković:
          </p>
          <table>
            <thead>
              <tr>
                <th>Cycle</th>
                <th>What changes</th>
                <th>Period</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Eccentricity</td><td>how stretched Earth’s orbit is</td><td>about 100,000 years</td></tr>
              <tr><td>Obliquity</td><td>the tilt of Earth’s axis, between 22.1° and 24.5°</td><td>about 41,000 years</td></tr>
              <tr><td>Precession</td><td>which season falls when Earth is closest to the Sun</td><td>about 19,000–23,000 years</td></tr>
            </tbody>
          </table>
          <p>
            Together they change how much sunshine reaches high northern latitudes in summer. When
            summers there are cool, winter snow survives and ice sheets grow. The orbital changes
            alone are small; feedbacks amplify them. Bright ice reflects sunlight, cooling the
            planet further, and the oceans take up carbon dioxide in cold periods and release it in
            warm ones. Air bubbles trapped in Antarctic ice cores show carbon dioxide and
            temperature rising and falling together through eight glacial cycles.
          </p>
          <div className="callout note">
            <span className="co-title">Glaciers today</span>
            <p>
              Almost all of the world’s mountain glaciers are retreating, many at record rates. The
              Alps have lost more than half their glacier ice since 1900. Because they respond to
              the average climate over decades, glaciers are among the clearest visible signs of
              global warming.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Glacier's Budget",
        intro: (
          <>
            <p>
              A valley glacier in side view. Above the dashed equilibrium line, snow builds up
              each year; below it, ice melts. Change the summer warmth and the snowfall and watch
              the snout respond — not at once, but over decades. (A simplified model: the bed is a
              straight slope, the glacier keeps its width, and the ice is drawn with an idealised
              profile.)
            </p>
            <ul>
              <li>Warm the summers by 1 °C. How far does the equilibrium line rise, and where does the snout end up?</li>
              <li>Cool the climate until the glacier advances, then warm it again. What does it leave behind at its furthest point?</li>
              <li>Can more snowfall make up for warmer summers?</li>
            </ul>
          </>
        ),
        Component: GlacierLab,
      },
      problems: [
        {
          prompt:
            "Air cools by about 0.65 °C for every 100 m of height. If summers warm by 2 °C, roughly how many metres higher would a glacier's equilibrium line move, assuming it follows the same summer temperature?",
          answer: 308,
          unit: "m",
          tolerancePct: 5,
          hint: "How many 100-m steps does it take to cool by 2 °C?",
          explain: "2 ÷ 0.65 ≈ 3.08 steps of 100 m ≈ 310 m. A rise like this can turn a large part of a glacier from accumulation into ablation.",
        },
      ],
      quiz: [
        {
          q: "What is a glacier's equilibrium line?",
          choices: [
            "The furthest point the glacier has ever reached",
            "The line where the ice begins to slide on its bed",
            "The boundary between the zone where snow builds up each year and the zone where more melts than falls",
            "The bottom of the glacier",
          ],
          answer: 2,
          explain: "Above it the yearly balance is positive, below it negative. Ice flows from one zone to the other.",
        },
        {
          q: "A glacier's snout is retreating. What is the ice in the glacier doing?",
          choices: [
            "Flowing uphill, back towards its source",
            "Still flowing downhill, but melting at the snout faster than it arrives",
            "Standing completely still",
            "Turning back into snow",
          ],
          answer: 1,
          explain: "Retreat means the ice supply cannot keep up with melting — not that the ice flows backwards.",
        },
        {
          q: "Which landform shows that a valley was carved by a glacier?",
          choices: ["A V-shaped valley", "An oxbow lake", "A delta", "A U-shaped valley with striated bedrock"],
          answer: 3,
          explain: "Ice scours the whole valley floor and walls, unlike a river, which cuts a narrow V.",
        },
        {
          q: "What is a terminal moraine?",
          choices: [
            "A ridge of unsorted rock debris dumped at a glacier's furthest advance",
            "A lake at the foot of a glacier",
            "A crack in the glacier surface",
            "A pile of sand sorted by wind",
          ],
          answer: 0,
          explain: "When the snout retreats from its furthest point, the ridge it built there stays behind as a marker.",
        },
        {
          q: "What sets the rhythm of the ice ages?",
          choices: [
            "Changes in the Sun's brightness every 11 years",
            "Volcanic eruptions",
            "Earthquakes",
            "Slow cycles in Earth's orbit and tilt, amplified by feedbacks from ice and carbon dioxide",
          ],
          answer: 3,
          explain: "Milanković cycles of about 100,000, 41,000 and 19,000–23,000 years change summer sunshine at high latitudes.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "groundwater",
      unitId: "u5",
      title: "Groundwater: The Hidden Reservoir",
      subtitle:
        "There is a hundred times more fresh water in the ground than in all the world's rivers and lakes. It doesn't sit in underground lakes — it fills the tiny spaces between grains, and moves through them slowly.",
      buildsOn: ["rivers", "sedimentary-rocks"],
      Theory: () => (
        <>
          <h2>Water in the ground</h2>
          <p>
            Some of the rain that falls on land soaks in. It trickles down through the{" "}
            <strong>unsaturated zone</strong>, where the spaces between grains hold both air and
            water, until it reaches the <strong>saturated zone</strong>, where every space is full
            of water. The top of the saturated zone is the <strong>water table</strong>. Dig a hole
            below it and water seeps in up to that level.
          </p>
          <p>
            The water table is not flat. It follows the shape of the land in a smoothed-out way —
            higher under hills, lower under valleys — and where it meets the surface you find
            springs, rivers, lakes and wetlands. Groundwater flows slowly from high to low,
            usually at centimetres to metres a day.
          </p>

          <h2>Porosity and permeability</h2>
          <p>Two properties decide how much water rock holds and how easily it gives it up.</p>
          <ul>
            <li>
              <strong>Porosity</strong> is the share of a rock’s volume that is open space. Loose
              sand might be 25–40% pore space; clay can be 50% or more; a dense granite with few
              cracks, less than 1%.
            </li>
            <li>
              <strong>Permeability</strong> is how easily water can flow through those spaces. It
              depends on how big the spaces are and how well connected.
            </li>
          </ul>
          <p>
            The two are not the same. Clay is very porous, but its pores are so tiny that water
            barely moves through it. Gravel is less porous but extremely permeable. A rock that
            holds water and lets it flow freely enough to supply wells is an{" "}
            <strong>aquifer</strong> — gravel, sand, sandstone, cracked limestone. A layer that
            barely lets water through, such as clay or shale, is an <strong>aquitard</strong>.
          </p>

          <h2>Darcy’s law</h2>
          <p>
            In 1856 the French engineer Henry Darcy, designing the water supply for Dijon,
            measured how fast water seeps through columns of sand. He found that the flow is
            proportional to the drop in water level (the <em>head</em>) along the path:
          </p>
          <div className="formula">
            Q = K × A × Δh ÷ L
            <span className="note">Q flow (m³/day), K hydraulic conductivity (m/day), A cross-section area (m²), Δh drop in head (m) over distance L (m)</span>
          </div>
          <p>
            The ratio Δh ÷ L is the <em>hydraulic gradient</em>. The hydraulic conductivity K
            measures permeability, and it varies enormously:
          </p>
          <table>
            <thead>
              <tr>
                <th>Material</th>
                <th>Typical K (m/day)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>gravel</td><td>100 – 1,000</td></tr>
              <tr><td>clean sand</td><td>1 – 100</td></tr>
              <tr><td>silt</td><td>0.01 – 1</td></tr>
              <tr><td>clay</td><td>0.000 001 – 0.001</td></tr>
            </tbody>
          </table>
          <p>
            Darcy’s law gives an average flow over the whole area, including the solid grains. The
            water itself only moves through the pores, so it travels faster: divide by the porosity
            to find how fast a drop of water actually moves.
          </p>

          <h2>Wells and the cone of depression</h2>
          <p>
            Pumping a well lowers the water level in and around it. Water flows in from all sides
            down the new slope, and the water table takes the shape of a funnel centred on the
            well: the <strong>cone of depression</strong>. In a highly permeable aquifer the cone
            is shallow and wide; in a poorly permeable one, the same pumping rate draws the water
            down steeply — and the well may run dry. Cones from neighbouring wells overlap, so one
            well can dry out another.
          </p>
          <p>
            In a <em>confined</em> aquifer, sandwiched between aquitards, the water can be under
            pressure. A well drilled into it rises above the top of the aquifer — sometimes all the
            way to the surface, as an <em>artesian</em> well.
          </p>
          <div className="callout note">
            <span className="co-title">A slow-filling account</span>
            <p>
              Deep aquifers can hold water that fell as rain thousands of years ago. Where pumping
              takes out more than rain puts back, water tables fall year after year — in regions of
              India, the American High Plains and the Middle East by a metre or more a year. Once
              compacted, a drained clay layer may never hold as much water again, and the ground
              above it sinks.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Pump the Well",
        intro: (
          <>
            <p>
              A cross-section through an aquifer, with a pumped well in the middle and a
              neighbour’s well nearby. Choose what the aquifer is made of and how hard to pump,
              and watch the cone of depression. (The cone uses the steady-state Thiem equation with
              a fixed radius of influence — a simplification for a water table, and the vertical
              scale is stretched.)
            </p>
            <ul>
              <li>Pump 400 m³ a day from sand, then from gravel. Why is the cone so different?</li>
              <li>Clay has the highest porosity of the four. Why is it hopeless as an aquifer?</li>
              <li>In silt, pump only 50 m³ a day. How close can the neighbour’s well be before it runs dry?</li>
            </ul>
          </>
        ),
        Component: GroundwaterLab,
      },
      problems: [
        {
          prompt:
            "Water flows through a sand aquifer with K = 20 m/day. The flow passes through a cross-section of 100 m², and the head drops 2 m over 400 m. How much water flows through each day, in m³?",
          answer: 10,
          unit: "m³/day",
          hint: "Q = K × A × Δh ÷ L.",
          explain: "20 × 100 × 2 ÷ 400 = 10 m³ per day.",
        },
        {
          prompt:
            "In the same aquifer (K = 20 m/day, gradient 2 m over 400 m), the porosity is 25%. Water actually moves through the pores at K × gradient ÷ porosity. How many days does it take to travel 100 m?",
          answer: 250,
          unit: "days",
          hint: "Gradient = 2 ÷ 400 = 0.005. Find the speed in m/day first.",
          explain: "Speed = 20 × 0.005 ÷ 0.25 = 0.4 m/day; 100 ÷ 0.4 = 250 days. Groundwater is slow.",
        },
        {
          prompt: "How many litres of water can 1 m³ of saturated sand with a porosity of 30% hold? (1 m³ = 1,000 litres.)",
          answer: 300,
          unit: "litres",
          hint: "Porosity is the share of the volume that is pore space.",
          explain: "30% of 1,000 litres = 300 litres.",
        },
      ],
      quiz: [
        {
          q: "What is the water table?",
          choices: [
            "The top of the saturated zone, below which all pores are full of water",
            "An underground lake",
            "The bottom of a well",
            "The level of the nearest river",
          ],
          answer: 0,
          explain: "Below it every space between grains is full of water; above it the pores hold air too.",
        },
        {
          q: "Clay can have a porosity of 50%. Why is it nevertheless a poor aquifer?",
          choices: [
            "It contains no water",
            "It dissolves in water",
            "Its pores are so tiny that water hardly flows through it: its permeability is very low",
            "It is always above the water table",
          ],
          answer: 2,
          explain: "Holding water and letting it flow are different properties — porosity versus permeability.",
        },
        {
          q: "What is a cone of depression?",
          choices: [
            "A volcanic crater lake",
            "The funnel-shaped lowering of the water table around a pumped well",
            "A sinkhole in limestone",
            "A pile of sediment at the bottom of a well",
          ],
          answer: 1,
          explain: "Pumping creates a slope in the water table, and water flows in down that slope from all sides.",
        },
        {
          q: "According to Darcy's law, what happens to the flow through an aquifer if the hydraulic gradient doubles?",
          choices: ["It halves", "It stays the same", "It quadruples", "It doubles"],
          answer: 3,
          explain: "Q = K × A × Δh ÷ L: flow is proportional to the gradient Δh ÷ L.",
        },
        {
          q: "Why can pumping one well make a neighbour's well run dry?",
          choices: [
            "Pumping makes the rock less porous",
            "The cone of depression spreads out and lowers the water table at the neighbour's well too",
            "Wells share the same pipe",
            "Groundwater flows away from pumped wells",
          ],
          answer: 1,
          explain: "If the water table falls below the neighbour's pump intake, that well can no longer draw water.",
        },
      ],
    },
  ],
};

import type { UnitModule } from "./types";
import { CycloneLab, SoundingLab, StormBuilderLab } from "@/nimbus/components/labs/labs-unit4";

export const unit4: UnitModule = {
  unit: {
    id: "u4",
    num: 4,
    track: "advanced",
    title: "Severe Weather",
    blurb:
      "When a harmless heap of cloud becomes a thunderstorm, how lightning, hail and tornadoes form, and what drives a tropical cyclone. It all starts with one question: does a nudged parcel of air keep rising, or sink back?",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "stability",
      unitId: "u4",
      title: "Stability: Will the Air Keep Rising?",
      subtitle:
        "Whether a nudged parcel of air sinks back or takes off depends on how fast the temperature falls with height around it. That single comparison decides between a flat grey day and a towering storm.",
      buildsOn: ["clouds"],
      Theory: () => (
        <>
          <h2>The parcel test</h2>
          <p>
            Imagine pushing a small bubble of air — a <strong>parcel</strong> — a little way up, and letting
            go. As it rises it cools at the adiabatic rate of lesson 1.2: 9.8 °C per km while it is
            unsaturated, and the slower saturated rate, 4–7 °C per km, once it is inside a cloud. The air
            around it, the <strong>environment</strong>, has its own temperature profile, measured by a
            weather balloon. Its rate of cooling with height is the <strong>environmental lapse rate</strong>
            Γ, and it can be almost anything: it changes from day to day and from layer to layer.
          </p>
          <p>
            Everything depends on one comparison. If the lifted parcel ends up <em>warmer</em> than the air
            around it, it is less dense and buoyancy carries it further up. If it ends up
            <em> colder</em>, it is denser and sinks back towards where it started.
          </p>

          <h2>Three kinds of atmosphere</h2>
          <table>
            <thead>
              <tr>
                <th>Environmental lapse rate</th>
                <th>Name</th>
                <th>A nudged parcel…</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>less than the saturated rate (Γ &lt; Γs)</td><td><strong>absolutely stable</strong></td><td>sinks back, cloudy or not</td></tr>
              <tr><td>between the two (Γs &lt; Γ &lt; Γd)</td><td><strong>conditionally unstable</strong></td><td>sinks back while dry, but takes off once it is saturated</td></tr>
              <tr><td>more than the dry rate (Γ &gt; Γd)</td><td><strong>absolutely unstable</strong></td><td>keeps rising even without a cloud</td></tr>
            </tbody>
          </table>
          <p>
            The average troposphere, at 6.5 °C per km, sits in the middle category, and that is the
            interesting case: the air is stable as long as it is dry but unstable once condensation releases
            its latent heat. Absolutely unstable layers exist only in the lowest few hundred metres over
            sun-baked ground, where the shimmer over a hot road shows the air overturning.
          </p>

          <h2>Inversions: the lid</h2>
          <p>
            Sometimes the temperature <em>rises</em> with height through a layer: an
            <strong> inversion</strong>. An inversion is the most stable layer there is, a lid that no
            parcel from below can push through. On clear, calm nights the ground cools the air in contact
            with it and a radiation inversion forms, trapping cold air, fog and pollution in valleys until
            the morning sun breaks it. Inside a high, sinking air forms a subsidence inversion a kilometre
            or two up, which is why stratus can sit under a winter high for days and why a city&rsquo;s smog
            builds under one.
          </p>

          <h2>Following a parcel on a summer day</h2>
          <p>
            Forecasters plot a balloon sounding and the path of a parcel from the ground on a
            temperature–height diagram and read off a few key heights:
          </p>
          <ol>
            <li>The <strong>lifting condensation level</strong> (LCL), where the parcel saturates: the cloud base.</li>
            <li>
              Below that, the parcel is often a little colder than the environment, so it has to be
              forced up — by a thermal, a hill or a front. The energy needed is the <strong>convective
              inhibition</strong> (CIN), the &ldquo;cap&rdquo;.
            </li>
            <li>The <strong>level of free convection</strong> (LFC), where the parcel becomes warmer than its surroundings and rises on its own.</li>
            <li>The <strong>equilibrium level</strong>, where it is no longer warmer — usually near the tropopause: the top of the cloud, the anvil.</li>
          </ol>
          <p>
            Between the LFC and the equilibrium level the parcel gains energy all the way. That energy per
            kilogram of air is the <strong>CAPE</strong> (convective available potential energy), and it is
            the fuel gauge of a thunderstorm:
          </p>
          <div className="formula">
            CAPE = g × Σ (Tparcel − Tenv) ÷ Tenv × Δz
            <span className="note">summed over the layers where the parcel is warmer; temperatures in kelvin; in J/kg</span>
          </div>
          <table>
            <thead>
              <tr>
                <th>CAPE</th>
                <th>Instability</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>below 300 J/kg</td><td>weak: small cumulus, perhaps a shower</td></tr>
              <tr><td>300–1000 J/kg</td><td>moderate: thunderstorms possible</td></tr>
              <tr><td>1000–2500 J/kg</td><td>strong: a typical stormy summer day in Central Europe</td></tr>
              <tr><td>above 2500 J/kg</td><td>very strong: severe storms with large hail if wind shear allows</td></tr>
            </tbody>
          </table>
          <p>
            If all of that energy went into motion, the updraft would reach w = √(2 × CAPE): 63 m/s for
            2000 J/kg. Mixing with the surrounding air and the weight of the water carried roughly halve
            that, but updrafts of 20–40 m/s are real, and they are what hold hailstones aloft.
          </p>
          <div className="callout note">
            <span className="co-title">Why storms wait for the afternoon</span>
            <p>
              On a summer morning there is often a weak cap a kilometre up. As the Sun heats the ground,
              the surface temperature climbs, the parcel&rsquo;s path shifts warmer, and the cap erodes.
              When the first thermals break through it — often between noon and late afternoon — the stored
              CAPE is released all at once, and cumulus towers into cumulonimbus within half an hour.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Release a Parcel",
        intro: (
          <>
            <p>
              The red line is the environment&rsquo;s temperature profile from a balloon sounding; drag its
              dots to reshape it, or pick a preset. The yellow line is the path a parcel from the ground
              would follow, set by the surface temperature and dew point. Where the parcel is warmer than its
              surroundings the gap is shaded orange (CAPE); where it is colder, blue (CIN). Drag the parcel
              up the left side and let go: buoyancy then moves it, with a little friction, in speeded-up time.
              The thermodynamics are real; the dynamics are a single parcel with no mixing, which overstates
              the speed.
            </p>
            <ul>
              <li>With the stable preset, lift the parcel 1 km and release it. What does it do?</li>
              <li>With the summer-afternoon preset, release it just above the cap. Where does it stop?</li>
              <li>Raise the surface temperature on the capped day until the parcel can rise without help.</li>
              <li>Draw an inversion at 1.5 km and watch what happens to the CAPE.</li>
            </ul>
          </>
        ),
        Component: SoundingLab,
      },
      problems: [
        {
          prompt:
            "A dry parcel leaves the ground at 25 °C and is lifted 1 km, cooling at 9.8 °C per km. The environment at 1 km is 17 °C. What is the parcel's temperature, in °C? (It then sinks back, being colder.)",
          answer: 15.2,
          unit: "°C",
          tolerancePct: 2,
          hint: "25 − 9.8 × 1.",
          explain: "The parcel cools to 25 − 9.8 = 15.2 °C, which is 1.8 °C colder than the 17 °C around it. It is denser and sinks back: the layer is stable for dry air.",
        },
        {
          prompt:
            "A balloon measures 30 °C at the ground and 9 °C at 3 km. What is the environmental lapse rate, in °C per km?",
          answer: 7,
          unit: "°C/km",
          tolerancePct: 2,
          hint: "Temperature drop divided by height gained.",
          explain: "(30 − 9) ÷ 3 km = 7 °C per km. That lies between the saturated (about 6) and dry (9.8) rates: conditionally unstable.",
        },
        {
          prompt:
            "A sounding shows a CAPE of 1800 J/kg. What is the theoretical maximum updraft speed w = √(2 × CAPE), in m/s?",
          answer: 60,
          unit: "m/s",
          tolerancePct: 2,
          hint: "2 × 1800 = 3600; take the square root.",
          explain: "√3600 = 60 m/s. Real updrafts reach roughly half of this, because rising air mixes with its surroundings and carries the weight of its water.",
        },
      ],
      quiz: [
        {
          q: "A parcel of air is lifted and ends up colder than the air around it. What happens?",
          choices: [
            "It keeps rising, because cold air rises",
            "It stays where it was put",
            "It is denser than its surroundings and sinks back",
            "It immediately forms a cloud",
          ],
          answer: 2,
          explain:
            "Colder air at the same pressure is denser. A parcel colder than its environment is pulled back down: the layer is stable.",
        },
        {
          q: "The environmental lapse rate is 7 °C per km. The air is…",
          choices: [
            "absolutely stable",
            "conditionally unstable: stable while dry, unstable once saturated",
            "absolutely unstable",
            "an inversion",
          ],
          answer: 1,
          explain:
            "7 °C per km lies between the saturated rate (about 4–7) and the dry rate (9.8). A dry parcel cools faster than its surroundings and sinks back; a cloudy one cools more slowly and rises.",
        },
        {
          q: "Why does a temperature inversion trap fog and pollution?",
          choices: [
            "Warm air above cold air is extremely stable, so air from below cannot rise through it",
            "Inversions are always windy",
            "Pollution is heavier than fog",
            "The inversion layer absorbs sunlight",
          ],
          answer: 0,
          explain:
            "In an inversion, any parcel lifted from below quickly becomes much colder than the warm air around it and sinks back. Nothing mixes upwards.",
        },
        {
          q: "What does CAPE measure?",
          choices: [
            "The height of the cloud base",
            "The speed of the wind at the cloud top",
            "The amount of water vapour in the air",
            "The energy per kilogram a rising parcel gains from being warmer than its surroundings",
          ],
          answer: 3,
          explain:
            "CAPE adds up the buoyancy between the level of free convection and the equilibrium level. More CAPE, stronger updrafts.",
        },
        {
          q: "Why do summer thunderstorms often wait until the afternoon?",
          choices: [
            "Lightning needs sunlight",
            "The Sun heats the ground through the day until thermals can break through the morning's cap",
            "Cloud droplets cannot form in the morning",
            "The jet stream only blows in the afternoon",
          ],
          answer: 1,
          explain:
            "Morning soundings often show a weak cap. Daytime heating warms the parcel's starting point until it overcomes the inhibition, releasing the stored CAPE.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "thunderstorms",
      unitId: "u4",
      title: "Thunderstorms, Lightning and Tornadoes",
      subtitle:
        "Moisture, instability and a trigger build a storm; wind shear decides whether it rains itself out in an hour or becomes a rotating supercell. Plus the physics of lightning and how to stay safe from it.",
      buildsOn: ["stability", "precipitation"],
      Theory: () => (
        <>
          <h2>Ingredients</h2>
          <p>
            A thunderstorm needs three things together: <strong>moisture</strong> in the lowest kilometre
            or two, <strong>instability</strong> (CAPE) to accelerate the updraft, and a <strong>trigger</strong>
            to lift air to its level of free convection — daytime heating, a hill, a sea-breeze front, a cold
            front. A fourth ingredient decides what kind of storm it becomes: <strong>wind shear</strong>,
            the change of wind speed and direction with height.
          </p>

          <h2>The single cell: an hour of life</h2>
          <p>
            In weak shear, a storm grows straight up and lives through three stages in about 30–60
            minutes:
          </p>
          <ol>
            <li><strong>Cumulus stage.</strong> Updrafts only; the cloud towers, its top hard and cauliflowered.</li>
            <li>
              <strong>Mature stage.</strong> Rain, graupel and hail grow heavy enough to fall, dragging air
              down with them and cooling it by evaporation: a <strong>downdraft</strong> forms beside the
              updraft. When it hits the ground it spreads out as a cold <strong>gust front</strong>, often
              the first sign the storm has arrived. Lightning, heavy rain and the anvil spreading at the
              tropopause all belong to this stage.
            </li>
            <li>
              <strong>Dissipating stage.</strong> The downdraft spreads under the whole cell and cuts off the
              warm, moist inflow. The storm rains itself out; the anvil drifts away.
            </li>
          </ol>

          <h2>Organised storms</h2>
          <p>
            In moderate shear the downdraft falls beside rather than into the updraft, and the gust front
            lifts new air at its edge: a <strong>multicell</strong> storm in which new cells keep forming as
            old ones die, sometimes in a long <strong>squall line</strong>. In strong shear — a change of 20 m/s
            or more over the lowest 6 km — the updraft can start to rotate. This is a <strong>supercell</strong>:
            a single, long-lived storm with a rotating updraft, the <em>mesocyclone</em>, a few kilometres
            across. Supercells last for hours and produce most large hail, damaging winds and strong
            tornadoes.
          </p>
          <p>
            A <strong>tornado</strong> is a violently rotating column of air reaching from the cloud base to
            the ground, usually tens to a few hundred metres wide. The strongest exceed 300 km/h. They are
            most famous from the American plains, but Germany records a few dozen every year, mostly weak.
          </p>

          <h2>Lightning</h2>
          <p>
            Inside the mature cloud, between about −10 and −20 °C, soft graupel pellets fall through a crowd
            of small ice crystals carried up by the updraft, in the presence of supercooled droplets. When
            they collide, charge is transferred: in that temperature range the graupel usually ends up
            negative and the crystals positive. The updraft carries the light, positive crystals to the top
            of the cloud while the heavy graupel stays in the middle, separating the charges by kilometres.
            Voltages build to hundreds of millions of volts.
          </p>
          <p>
            A discharge begins as a faint <em>stepped leader</em> working down in jumps of tens of metres.
            When it nears the ground, a streamer rises to meet it from a tall object, and a huge current — tens
            of thousands of amperes — surges back up the channel: the <strong>return stroke</strong>, the
            flash you see. It heats the channel to around 30,000 °C in microseconds; the air expands
            explosively and the shock wave becomes <strong>thunder</strong>. Most flashes never reach the
            ground but jump within or between clouds. Worldwide there are about 45 flashes every second.
          </p>

          <h2>Flash to bang</h2>
          <p>
            Light reaches you practically instantly; sound travels at about 343 m/s. Count the seconds
            between flash and thunder:
          </p>
          <div className="formula">
            d = 343 m/s × t  ≈  t ÷ 3 km
            <span className="note">t in seconds; thunder is rarely heard beyond 15–20 km</span>
          </div>
          <p>
            Count again a few minutes later and you know whether the storm is coming closer and how fast.
          </p>
          <div className="callout warn">
            <span className="co-title">Lightning safety</span>
            <p>
              <strong>When thunder roars, go indoors.</strong> If you can hear thunder, you are within reach:
              lightning can strike 10 km or more from the storm. The safe places are a solid building with
              plumbing and wiring, or a car or bus with a metal roof and the windows closed — the metal shell
              carries the current around you. Not safe: under or near isolated trees, open fields, hilltops,
              open shelters, tents, water and anything tall or metal outdoors. If you are caught outside,
              move off high ground, away from isolated trees, water and fences, and keep going towards
              shelter; a group should spread out. Stay inside until 30 minutes after the last thunder.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Build a Storm",
        intro: (
          <>
            <p>
              Set the ingredients — low-level moisture (as a dew point), how fast the temperature falls
              aloft, and the wind shear over the lowest 6 km — and watch what kind of storm grows. The
              instability (CAPE) is estimated from the first two with a simple formula; the storm type
              follows the forecaster&rsquo;s rules of thumb for CAPE and shear. On the right, an observer
              counts from flash to thunder: set their distance from the storm and time the bang. The sound
              is shown speeded up, but the seconds counted are real.
            </p>
            <ul>
              <li>With little shear, raise the moisture until a storm forms. Watch its life cycle.</li>
              <li>Keep the instability and add shear in steps. When does the storm organise, and when does it start to rotate?</li>
              <li>How large can the hail get as the updraft strengthens?</li>
              <li>Move the observer to 6 km. How many seconds pass between flash and bang?</li>
            </ul>
          </>
        ),
        Component: StormBuilderLab,
      },
      problems: [
        {
          prompt: "You count 9 seconds between a flash and its thunder. Using 343 m/s for the speed of sound, how far away was the strike, in km?",
          answer: 3.09,
          unit: "km",
          tolerancePct: 3,
          hint: "d = 343 m/s × 9 s; convert to kilometres.",
          explain: "343 × 9 = 3087 m ≈ 3.1 km — well within striking range. Go indoors.",
        },
        {
          prompt:
            "First count: 15 s. Five minutes later: 9 s. How fast is the storm approaching, in km/h? (Use 343 m/s.)",
          answer: 24.7,
          unit: "km/h",
          tolerancePct: 4,
          hint: "Turn both counts into distances, take the difference, and divide by 5 minutes = 1/12 h.",
          explain: "15 s → 5.15 km; 9 s → 3.09 km. It closed 2.06 km in 5 minutes, i.e. 2.06 × 12 ≈ 24.7 km/h. It will be overhead in under ten minutes.",
        },
        {
          prompt: "Lightning can strike 10 km from a storm. How many seconds between flash and thunder correspond to 10 km?",
          answer: 29.2,
          unit: "s",
          tolerancePct: 3,
          hint: "t = d ÷ 343 m/s, with d = 10,000 m.",
          explain: "10,000 ÷ 343 ≈ 29 s. If the count is under about 30 seconds, you are close enough to be struck: seek shelter now.",
        },
      ],
      quiz: [
        {
          q: "Which ingredient most decides whether a storm becomes a long-lived supercell rather than a single cell?",
          choices: ["The time of day", "Strong wind shear with height", "The amount of dust in the air", "The air pressure at the ground"],
          answer: 1,
          explain:
            "Moisture, instability and lift make a storm; strong shear (around 20 m/s or more over 6 km) separates updraft from downdraft and can make the updraft rotate.",
        },
        {
          q: "What is the gust front?",
          choices: [
            "The leading edge of the cold downdraft air spreading out along the ground",
            "The top of the anvil",
            "The path of a tornado",
            "The boundary between two air masses on a weather map",
          ],
          answer: 0,
          explain:
            "Rain-cooled air plunges to the ground and spreads out ahead of the storm. Its arrival — a sudden cool, gusty wind — often comes minutes before the rain.",
        },
        {
          q: "How does a thundercloud separate electric charge?",
          choices: [
            "Friction of the wind against the ground",
            "Sunlight charges the cloud top",
            "Raindrops carry charge from the ocean",
            "Graupel and ice crystals collide in the presence of supercooled water, and the updraft carries the light, oppositely charged crystals higher",
          ],
          answer: 3,
          explain:
            "In the −10 to −20 °C region, collisions leave graupel mostly negative and small crystals positive. Gravity and the updraft pull them apart by kilometres.",
        },
        {
          q: "Where are you safest when a thunderstorm arrives?",
          choices: [
            "Under a large tree",
            "In an open-sided picnic shelter",
            "Inside a solid building or a hard-topped car with the windows closed",
            "Lying flat in an open field",
          ],
          answer: 2,
          explain:
            "A substantial building or a metal-roofed vehicle carries the current around you. Trees, open shelters and open ground are dangerous.",
        },
        {
          q: "Why is thunder heard after the flash is seen?",
          choices: [
            "Light travels about a million times faster than sound",
            "Thunder is produced after the flash ends",
            "The sound has to travel up from the ground",
            "Clouds slow the sound down",
          ],
          answer: 0,
          explain:
            "Flash and thunder happen together, but light arrives almost instantly while sound needs about 3 seconds per kilometre.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "tropical-cyclones",
      unitId: "u4",
      title: "Tropical Cyclones",
      subtitle:
        "Hurricanes, typhoons and cyclones are one kind of storm: a heat engine fuelled by warm sea water, spun up by the Coriolis effect and torn apart by shear or land.",
      buildsOn: ["thunderstorms", "coriolis"],
      Theory: () => (
        <>
          <h2>One storm, three names</h2>
          <p>
            Over the warm tropical oceans a cluster of thunderstorms can organise into a single rotating
            storm hundreds of kilometres across. Meteorologists call them all <strong>tropical
            cyclones</strong>; the public names depend on the ocean: <strong>hurricane</strong> in the
            Atlantic and north-east Pacific, <strong>typhoon</strong> in the north-west Pacific,
            <strong> cyclone</strong> in the Indian Ocean and around Australia. About 80–90 form each year
            worldwide, and they are the most destructive storms on Earth.
          </p>

          <h2>What they need</h2>
          <ul>
            <li>
              <strong>Warm sea water</strong>: at least about 26.5 °C, through the top 50 m or so, so that
              the storm&rsquo;s own churning does not bring up cold water.
            </li>
            <li><strong>Moist air</strong> through the lower and middle troposphere, so that the thunderstorms are not choked by dry air.</li>
            <li>
              <strong>Weak vertical wind shear</strong>, under about 10 m/s, so the storm stays stacked
              upright. Strong shear blows the top off.
            </li>
            <li>
              <strong>Enough Coriolis effect</strong>: at least about 5° from the equator, so inflowing air
              is turned into rotation instead of filling the low directly.
            </li>
            <li>A pre-existing disturbance, such as an easterly wave drifting off Africa.</li>
          </ul>

          <h2>A heat engine</h2>
          <p>
            The fuel is evaporation. Strong winds over warm water pull enormous amounts of vapour from the
            sea surface. Air spiralling inwards towards the low rises in the ring of thunderstorms around the
            centre, condenses, and releases that latent heat high in the troposphere. The warmed core lowers
            the surface pressure further, which strengthens the inflow, which evaporates more water — a
            feedback that stops only when friction balances it. The storm works like an engine running
            between the warm sea, at about 300 K, and its cold outflow at the tropopause, at about 200 K, and
            the warmer the sea, the higher the maximum intensity it can reach.
          </p>

          <h2>Anatomy</h2>
          <ul>
            <li>
              <strong>The eye</strong>, 20–60 km across: calm, often clear, with sinking air. People in its
              path have gone outside thinking the storm was over.
            </li>
            <li><strong>The eyewall</strong> around it: a ring of towering cumulonimbus with the strongest winds and heaviest rain.</li>
            <li><strong>Spiral rainbands</strong> curling in from hundreds of kilometres away.</li>
            <li>The lowest pressures on Earth: 900–950 hPa in strong storms, about 870 hPa in the record holder.</li>
          </ul>
          <p>
            Like every low, a tropical cyclone turns counter-clockwise in the northern hemisphere and
            clockwise in the southern, and none has ever crossed the equator. They drift west with the trade
            winds, then often curve poleward and east into the westerlies, where the remains of Atlantic
            hurricanes sometimes reach Europe as autumn storms.
          </p>

          <h2>How strong</h2>
          <table>
            <thead>
              <tr>
                <th>Sustained wind (1-minute mean)</th>
                <th>Name (Atlantic, Saffir–Simpson scale)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>63–118 km/h</td><td>tropical storm (it gets a name)</td></tr>
              <tr><td>119–153 km/h</td><td>category 1 hurricane</td></tr>
              <tr><td>154–177 km/h</td><td>category 2</td></tr>
              <tr><td>178–208 km/h</td><td>category 3 (major hurricane)</td></tr>
              <tr><td>209–251 km/h</td><td>category 4</td></tr>
              <tr><td>252 km/h and more</td><td>category 5</td></tr>
            </tbody>
          </table>
          <p>
            Wind is not the main killer. Historically, most deaths come from the <strong>storm surge</strong>,
            the sea pushed onshore by the winds and the low pressure, several metres high in strong storms,
            and from flooding by rain, which depends more on how slowly the storm moves than on its category.
          </p>

          <h2>How they die</h2>
          <p>
            Cut a tropical cyclone off from warm water and it weakens within hours to days: by moving over
            land, where it loses its fuel and feels more friction; over cooler water; or into strong shear,
            which tilts and tears the vortex apart. Landfall does not end the danger, though: the rain can
            continue for days.
          </p>
          <div className="callout note">
            <span className="co-title">And in a warming climate?</span>
            <p>
              Warmer oceans raise the ceiling on intensity and a warmer atmosphere holds more water. The IPCC
              assessed in 2021 that the share of major tropical cyclones (category 3 and above) has likely
              increased over the past four decades, and that the share of the most intense ones (categories 4
              and 5) will increase further with warming, as will tropical-cyclone rainfall rates, while the total number per year is not projected to rise and may fall. Lesson 6.3 looks at how such
              statements are made.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Spin Up a Cyclone",
        intro: (
          <>
            <p>
              A tropical disturbance sits over the ocean, seen from above. Set the sea-surface temperature,
              the latitude and the wind shear, then run the clock (one second is about three hours). The
              storm strengthens towards a maximum set by the sea temperature, more slowly or not at all when
              the conditions are poor, and you can steer it onto land. This is a toy intensity model, tuned so
              that its maximum winds and pressures are realistic; real storms also depend on the ocean
              beneath the surface and the moisture around them.
            </p>
            <ul>
              <li>At 15° and 29 °C with weak shear, how strong does the storm get?</li>
              <li>Move it to 2° latitude. Why does nothing happen?</li>
              <li>Raise the shear to 20 m/s on a mature storm. What happens to the eye?</li>
              <li>Make landfall. How quickly does it weaken?</li>
            </ul>
          </>
        ),
        Component: CycloneLab,
      },
      quiz: [
        {
          q: "Hurricanes, typhoons and tropical cyclones are…",
          choices: [
            "three different kinds of storm with different causes",
            "the same kind of storm, named differently in different ocean basins",
            "storms of increasing strength: a typhoon is stronger than a hurricane",
            "a hurricane forms over land, a typhoon over the sea",
          ],
          answer: 1,
          explain:
            "All three are tropical cyclones. The name depends on where it forms: Atlantic, north-west Pacific or Indian Ocean and Australia.",
        },
        {
          q: "Why do tropical cyclones not form within about 5° of the equator?",
          choices: [
            "The sea is too cold there",
            "There is no moisture at the equator",
            "The Coriolis effect is too weak there to turn the inflowing air into rotation",
            "The trade winds are too strong",
          ],
          answer: 2,
          explain:
            "With f = 2Ω sin φ close to zero, air flowing into a low simply fills it instead of spinning round it.",
        },
        {
          q: "What is the main energy source of a tropical cyclone?",
          choices: [
            "Latent heat from water evaporated off a warm ocean and released as it condenses in the eyewall",
            "The jet stream",
            "Friction with the sea surface",
            "Sunlight absorbed by the clouds",
          ],
          answer: 0,
          explain:
            "Evaporation from warm water loads the inflowing air with energy; condensation in the eyewall releases it as heat, deepening the low.",
        },
        {
          q: "What is the eye of a tropical cyclone like?",
          choices: [
            "The place with the strongest winds",
            "A ring of thunderstorms",
            "The coldest part of the storm",
            "Calm and often clear, with sinking air — and the other side of the eyewall still to come",
          ],
          answer: 3,
          explain:
            "Inside the eye the air sinks and the winds drop. The strongest winds are in the eyewall around it, which returns from the opposite direction.",
        },
        {
          q: "Historically, what has caused most deaths in tropical cyclones?",
          choices: ["Lightning", "The storm surge and flooding from water", "Hail", "Cold temperatures"],
          answer: 1,
          explain:
            "The sea driven onshore, and rain falling for days, cause most loss of life — which is why evacuation orders depend on surge as much as on wind speed.",
        },
      ],
    },
  ],
};

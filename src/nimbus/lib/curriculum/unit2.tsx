import type { UnitModule } from "./types";
import { CirculationLab, CoriolisLab, SeaBreezeLab } from "@/nimbus/components/labs/labs-unit2";

export const unit2: UnitModule = {
  unit: {
    id: "u2",
    num: 2,
    title: "Wind",
    blurb:
      "Air flows from high pressure to low, but on a spinning planet never straight there. From the sea breeze on a beach to the Coriolis turn and the great wind belts that carry heat from the equator to the poles.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "why-wind-blows",
      unitId: "u2",
      title: "Why the Wind Blows",
      subtitle:
        "Air flows from high pressure towards low, and sunshine keeps creating the difference. Sea breezes, land breezes and the isobars on a weather map.",
      buildsOn: ["air-and-pressure", "sunlight-and-heat"],
      Theory: () => (
        <>
          <h2>A push from high to low</h2>
          <p>
            Open a bicycle valve and the air rushes out: from high pressure to low. The atmosphere does
            the same on every scale. Wherever the pressure differs from one place to the next, the air
            feels a push towards the lower pressure, the <strong>pressure-gradient force</strong>. Its
            strength depends on how steeply the pressure changes over distance:
          </p>
          <div className="formula">
            push per kg of air = (1 ÷ ρ) × Δp ÷ Δn
            <span className="note">Δp is the pressure difference across a distance Δn; steeper difference, stronger push</span>
          </div>
          <p>
            Weather maps show this with <strong>isobars</strong>, lines joining places of equal sea-level
            pressure, usually drawn every 4 or 5 hPa. Where isobars crowd together the gradient is steep
            and the wind is strong; where they spread apart the air is nearly calm. A difference of 4 hPa
            over 100 km — a tight gradient — pushes each kilogram of air with about 0.003 N. That sounds
            feeble, but unopposed it would accelerate the air to 12 m/s within an hour. Something stops
            that from running away, and lesson 2.2 shows what.
          </p>

          <h2>Where pressure differences come from: uneven heating</h2>
          <p>
            Heat a column of air and it expands upwards. The pressure at the ground does not change at
            first (the same mass of air is still above it), but higher up there is now more air above a
            given height than over the cooler column next door. Air aloft starts to flow from the warm
            column towards the cool one. That removes mass from the warm column, so its surface pressure
            falls, while the cool column gains mass and its surface pressure rises. Now the surface air
            flows from cool to warm, rises over the warm ground, and a loop is complete: a
            <strong> thermal circulation</strong>.
          </p>
          <ul>
            <li>Warm ground: rising air, <strong>low</strong> surface pressure, air flowing in at the bottom.</li>
            <li>Cool ground: sinking air, <strong>high</strong> surface pressure, air flowing out at the bottom.</li>
          </ul>

          <h2>Sea breeze and land breeze</h2>
          <p>
            A coast on a sunny day is the textbook case. By late morning the land has warmed several
            degrees above the sea (lesson 0.2), a shallow low forms over the land, and cool air starts
            to flow in from the sea: the <strong>sea breeze</strong>. It typically reaches 10–20 km/h by
            mid-afternoon, can push 20–50 km inland, and its leading edge, the sea-breeze front, can lift
            moist air enough to set off a line of showers. Beachgoers know the drop in temperature when it
            arrives.
          </p>
          <p>
            After sunset the land cools quickly while the sea hardly changes. By the early hours the land
            is the cooler side and a weaker <strong>land breeze</strong> blows out to sea. Mountains run
            the same cycle: by day air flows up the valleys and slopes (valley wind), at night cold air
            drains down them (mountain wind) and pools in hollows, where frost and fog form first.
          </p>
          <div className="callout note">
            <span className="co-title">Winds are named for where they come from</span>
            <p>
              A &ldquo;westerly&rdquo; blows <em>from</em> the west; a sea breeze blows from the sea. A wind
              vane points into the wind. Speeds are given in m/s or km/h (1 m/s = 3.6 km/h); sailors and
              pilots use knots (1 kn = 1.852 km/h). The old Beaufort scale runs from 0 (calm) through 6
              (strong breeze, about 40–50 km/h, large branches moving) to 12 (hurricane force, from
              118 km/h).
            </p>
          </div>

          <h2>Friction near the ground</h2>
          <p>
            In the lowest kilometre or so the wind rubs against trees, buildings and waves. Friction
            slows it, which is why the wind at a hilltop or on a tall mast is stronger than in a town
            street, and why it usually calms at night, when the air near the ground is no longer stirred
            by thermals. Standard wind measurements are taken at 10 m above open ground so that stations
            can be compared.
          </p>
        </>
      ),
      lab: {
        title: "A Day on the Coast",
        intro: (
          <>
            <p>
              A cross-section through a coast: sea on the left, land on the right. Run the day (or drag
              the time slider) and watch the land&rsquo;s temperature swing while the sea stays almost
              constant. The pressure difference that follows drives the circulation, shown by the moving
              tracers and the wind arrow at the beach. The model keeps only the essentials: a land surface
              that heats and cools, a sea that barely changes, and a breeze that follows the temperature
              difference with about an hour&rsquo;s lag.
            </p>
            <ul>
              <li>At what time does the sea breeze start, and when is it strongest?</li>
              <li>When does the breeze reverse into a land breeze? Why is the night breeze weaker?</li>
              <li>Switch to an overcast day. What happens to the breeze, and why?</li>
            </ul>
          </>
        ),
        Component: SeaBreezeLab,
      },
      quiz: [
        {
          q: "On a weather map, where is the wind strongest?",
          choices: [
            "Where the isobars are closest together",
            "Where the isobars are farthest apart",
            "At the centre of a high",
            "Wherever the pressure is lowest",
          ],
          answer: 0,
          explain:
            "Closely packed isobars mean the pressure changes steeply over a short distance, so the pressure-gradient force — and the wind — is strong.",
        },
        {
          q: "On a sunny afternoon at the coast, which way does the breeze blow and why?",
          choices: [
            "From the sea to the land, because the warmer land has lower surface pressure",
            "From the land to the sea, because the land is higher",
            "Along the coast, because of the tides",
            "There is no breeze in sunny weather",
          ],
          answer: 0,
          explain:
            "The land warms faster than the sea, air rises over it, surface pressure drops, and cooler sea air flows in: the sea breeze.",
        },
        {
          q: "A 'south-westerly' wind…",
          choices: [
            "blows towards the south-west",
            "blows from the north-east",
            "blows from the south-west",
            "turns from south to west during the day",
          ],
          answer: 2,
          explain:
            "Winds are named for the direction they come from. A south-westerly arrives from the south-west and heads north-east.",
        },
        {
          q: "Why is the night-time land breeze usually weaker than the daytime sea breeze?",
          choices: [
            "The Moon pulls against it",
            "The sea is warmer at night than by day",
            "Wind instruments do not work at night",
            "At night the land–sea temperature difference is smaller, and the cooled air near the ground is stable and less stirred",
          ],
          answer: 3,
          explain:
            "The land cools at night, but usually not as far below the sea temperature as it warmed above it by day, and the stable night air near the ground resists motion.",
        },
        {
          q: "A wind of 10 m/s is how fast in km/h?",
          choices: ["10 km/h", "100 km/h", "18.5 km/h", "36 km/h"],
          answer: 3,
          explain: "1 m/s = 3.6 km/h, so 10 m/s = 36 km/h — a fresh breeze, Beaufort 5.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "coriolis",
      unitId: "u2",
      title: "The Coriolis Effect: Wind on a Spinning Planet",
      subtitle:
        "On a rotating Earth, moving air is turned aside — to the right in the north, to the left in the south. That is why storms spin, and why the wind blows along the isobars instead of across them.",
      buildsOn: ["why-wind-blows"],
      Theory: () => (
        <>
          <h2>A ball on a merry-go-round</h2>
          <p>
            Sit on a spinning merry-go-round and roll a ball to a friend opposite. Seen from a tree beside
            the playground, the ball travels in a perfectly straight line. But while it rolls, your friend
            has been carried round, and from where the two of you sit the ball curves away. Nothing pushed
            it sideways; you are watching from a frame that turns. Earth is such a frame, and every
            weather map is drawn on it.
          </p>
          <p>
            For anything moving over the rotating Earth the apparent sideways turn, the
            <strong> Coriolis effect</strong>, has a simple rule:
          </p>
          <ul>
            <li>In the <strong>northern hemisphere</strong> moving air is deflected to the <strong>right</strong> of its direction of travel.</li>
            <li>In the <strong>southern hemisphere</strong> it is deflected to the <strong>left</strong>.</li>
            <li>At the <strong>equator</strong> the horizontal deflection vanishes.</li>
          </ul>
          <p>
            It acts on motion in any direction, not only north–south, and it does not change the
            speed, only the direction.
          </p>

          <h2>How strong?</h2>
          <p>
            What matters is how much your patch of ground turns about the local vertical. At the North
            Pole the ground spins once a day around you, like the merry-go-round; at the equator it does
            not turn about the vertical at all, it only tumbles end over end. In between, the rate is
            scaled by the sine of the latitude. The Coriolis acceleration is
          </p>
          <div className="formula">
            a = f · v,  f = 2Ω sin φ
            <span className="note">Ω = 7.29 × 10⁻⁵ per second is Earth&rsquo;s rotation rate; at 50° latitude f ≈ 1.1 × 10⁻⁴ per second</span>
          </div>
          <p>
            For a wind of 10 m/s at 50° that is only about 0.001 m/s² — far too small to notice over
            seconds, but over hours it turns a wind completely. Left to itself, moving air would swing
            round in a circle once every 12 h ÷ sin φ (about 16 hours in Germany). That is why the
            Coriolis effect matters for weather systems hundreds of kilometres across and lasting days,
            and not at all for a draining bathtub, whose swirl comes from the way it was filled and the
            shape of the basin.
          </p>

          <h2>Winds that blow along the isobars</h2>
          <p>
            Picture air starting to move from high towards low pressure. As it speeds up, the Coriolis
            effect turns it — right, in the north. It keeps turning until it blows parallel to the
            isobars, where the push from the pressure gradient and the Coriolis turn exactly balance. This
            balanced flow is the <strong>geostrophic wind</strong>, and above the friction layer the real
            wind is close to it:
          </p>
          <div className="formula">
            v = (1 ÷ ρ f) × Δp ÷ Δn
            <span className="note">tighter isobars, stronger wind; the same gradient gives a stronger wind nearer the equator, where f is small</span>
          </div>
          <p>
            Hence a rule found by the Dutch meteorologist Buys Ballot in 1857: in the northern hemisphere,
            <strong> stand with your back to the wind and low pressure is on your left</strong>. In the
            southern hemisphere it is on your right. Near the ground, friction slows the wind, so the
            Coriolis turn weakens and the pressure gradient wins a little: the surface wind crosses the
            isobars at an angle, about 20–30° over the sea and 30–45° over land, angled in towards the low.
          </p>

          <h2>Why lows spin one way and highs the other</h2>
          <p>
            Air converging on a low from every side is turned to the right of its path in the north. The
            result is a counter-clockwise spiral into the low and a clockwise spiral out of a high. In
            the southern hemisphere every sense reverses: lows spin clockwise, highs counter-clockwise.
          </p>
          <table>
            <thead>
              <tr>
                <th></th>
                <th>Northern hemisphere</th>
                <th>Southern hemisphere</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Deflection of moving air</td><td>to the right</td><td>to the left</td></tr>
              <tr><td>Low (cyclone)</td><td>counter-clockwise, spiralling in</td><td>clockwise, spiralling in</td></tr>
              <tr><td>High (anticyclone)</td><td>clockwise, spiralling out</td><td>counter-clockwise, spiralling out</td></tr>
              <tr><td>Back to the wind, the low is on your…</td><td>left</td><td>right</td></tr>
            </tbody>
          </table>
          <p>
            Because f is zero at the equator, no large spinning storm can form right on it; tropical
            cyclones form at least 5° away (lesson 4.3).
          </p>
        </>
      ),
      lab: {
        title: "The Turntable Earth",
        intro: (
          <>
            <p>
              A puff of air is launched across a disc that turns at the rate your latitude&rsquo;s ground
              turns about the vertical (greatly speeded up so a whole circle fits in a few seconds). The
              left view is from space, where nothing turns the puff and it travels straight. The right
              view is from the ground, turning with the disc, where its path curves. Choose a latitude,
              a hemisphere and a direction, then launch. In &ldquo;towards a low&rdquo; mode, eight puffs
              head for a low at the centre from all sides.
            </p>
            <ul>
              <li>At 50° N, launch eastward and then northward. Which way does each turn?</li>
              <li>Switch to the southern hemisphere. What changes, and what stays the same?</li>
              <li>Move to the equator. What happens to the curve?</li>
              <li>Send air towards a low in each hemisphere. Which way does the low spin?</li>
            </ul>
          </>
        ),
        Component: CoriolisLab,
      },
      quiz: [
        {
          q: "In the northern hemisphere, air moving south is deflected…",
          choices: ["to its right, which is towards the west", "to its left, which is towards the east", "upwards", "not at all, only east–west motion is deflected"],
          answer: 0,
          explain:
            "In the north every moving parcel is turned to the right of its path. For air heading south, its right is the west.",
        },
        {
          q: "Why does the Coriolis effect not decide which way your bathtub drains?",
          choices: [
            "It only works in the southern hemisphere",
            "Water is too heavy",
            "It is far too weak over the seconds and metres of a bathtub; the swirl comes from how the water was moving already",
            "Bathtubs are made of metal",
          ],
          answer: 2,
          explain:
            "The Coriolis acceleration is about a ten-thousandth of g. It matters for systems hundreds of kilometres wide lasting days, not for a basin that empties in a minute.",
        },
        {
          q: "You stand with the wind at your back in Germany. Where is the low-pressure centre?",
          choices: ["Straight ahead", "Behind you", "On your right", "On your left"],
          answer: 3,
          explain:
            "Buys Ballot's law: in the northern hemisphere, back to the wind, the low is on the left. In Australia it would be on the right.",
        },
        {
          q: "Which way does air circulate around a low in the southern hemisphere?",
          choices: [
            "Clockwise",
            "Counter-clockwise, as in the north",
            "It does not circulate; it flows straight in",
            "It depends on the season",
          ],
          answer: 0,
          explain:
            "Deflection is to the left in the south, so air spiralling into a low turns clockwise — the mirror image of the north.",
        },
        {
          q: "Why does the surface wind blow at an angle across the isobars, towards the low, instead of along them?",
          choices: [
            "Friction slows the wind near the ground, weakening the Coriolis turn so the pressure push wins a little",
            "The Coriolis effect is stronger near the ground",
            "Isobars are drawn wrongly near the ground",
            "Warm air near the ground rises",
          ],
          answer: 0,
          explain:
            "Coriolis deflection grows with speed. Friction slows the air, the balance tips towards the pressure gradient, and the wind angles in towards low pressure.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "global-circulation",
      unitId: "u2",
      title: "The Global Circulation",
      subtitle:
        "Three great cells in each hemisphere carry heat from the equator towards the poles. Where they meet lie the trade winds, the westerlies, the deserts, the rain belts and the jet streams.",
      buildsOn: ["coriolis", "sunlight-and-heat"],
      Theory: () => (
        <>
          <h2>A planet-sized sea breeze</h2>
          <p>
            Lesson 0.2 found the tropics running an energy surplus and the poles a deficit. Left alone, the
            equator would keep heating and the poles keep cooling. They do not, because the atmosphere and
            oceans carry heat poleward — around 5 × 10¹⁵ watts across the mid-latitudes, several hundred
            times humanity&rsquo;s total energy use. In 1735 George Hadley proposed the obvious mechanism:
            one giant sea-breeze loop per hemisphere, rising at the hot equator, flowing poleward aloft,
            sinking at the cold poles and returning along the ground.
          </p>
          <p>
            On a planet that did not rotate, that would be roughly right. On Earth the Coriolis effect
            turns the poleward-moving air aloft into a strong westerly wind long before it gets near the
            pole, and the single loop breaks into three cells in each hemisphere.
          </p>

          <h2>The three cells</h2>
          <ul>
            <li>
              <strong>Hadley cell</strong> (equator to about 30°). Air rises in towering thunderstorms near
              the equator, in the <strong>Intertropical Convergence Zone</strong> (ITCZ) — the calm,
              rainy belt sailors called the doldrums. It flows poleward at 12–16 km, sinks around 30°
              north and south, and returns towards the equator along the surface.
            </li>
            <li>
              <strong>Ferrel cell</strong> (about 30° to 60°). Not driven directly by heating but dragged
              along between its neighbours. Its surface air flows poleward.
            </li>
            <li>
              <strong>Polar cell</strong> (about 60° to the pole). Cold, dense air sinks over the pole and
              spreads equatorward along the surface, rising again where it meets milder air near 60°.
            </li>
          </ul>

          <h2>The surface wind belts</h2>
          <p>
            Turn each surface flow with the Coriolis rule — to the right in the north, to the left in the
            south — and the world&rsquo;s wind belts appear:
          </p>
          <table>
            <thead>
              <tr>
                <th>Belt</th>
                <th>Northern hemisphere</th>
                <th>Southern hemisphere</th>
                <th>Weather</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Trade winds (0–30°)</td><td>from the north-east</td><td>from the south-east</td><td>steady, fair-weather cumulus over the oceans</td></tr>
              <tr><td>Westerlies (30–60°)</td><td>from the south-west to west</td><td>from the north-west to west</td><td>changeable: lows and fronts follow one another</td></tr>
              <tr><td>Polar easterlies (60–90°)</td><td>from the north-east</td><td>from the south-east</td><td>cold, dry</td></tr>
            </tbody>
          </table>
          <p>
            Where air sinks, around 30°, it warms by compression and dries out: the belt of
            <strong> subtropical highs</strong> that holds most of the world&rsquo;s great deserts — the
            Sahara, the Arabian, the Kalahari, the Australian interior. Where air rises, at the ITCZ and
            along the <strong>polar front</strong> near 60° where westerlies meet polar air, there is cloud
            and rain. Germany lies in the westerlies, which is why its weather usually arrives from the
            west and changes every few days. In the Southern Ocean, with almost no land to slow them,
            the westerlies blow so hard that sailors named the latitudes the Roaring Forties and Furious
            Fifties.
          </p>

          <h2>Jet streams</h2>
          <p>
            Aloft, the poleward-moving air of the Hadley cell is turned east and becomes the
            <strong> subtropical jet</strong>, at about 30° and 12–13 km. A second, often stronger jet
            follows the sharp temperature contrast of the polar front: the <strong>polar-front jet</strong>,
            at roughly 40–60° and 9–11 km. Jet streams commonly blow at 150–250 km/h and steer the lows of
            the mid-latitudes (lesson 3.2). Because the temperature contrast between equator and pole is
            largest in winter, the jets are strongest then.
          </p>

          <h2>A pattern that moves with the Sun</h2>
          <p>
            The whole pattern follows the Sun through the year. The ITCZ swings north in July and south
            in January, by only a few degrees over the oceans but by much more over the land. Its
            arrival brings the wet season to West Africa and, together with the land–sea contrast, the
            South Asian <strong>monsoon</strong>, in which the summer wind reverses to blow from the warm
            ocean and delivers most of a year&rsquo;s rain in four months. The circulation is an average:
            on any single day it is broken into eddies, highs and lows. But the average is what sets the
            world&rsquo;s climates (unit 6).
          </p>
        </>
      ),
      lab: {
        title: "Pole to Pole",
        intro: (
          <>
            <p>
              A cross-section of the troposphere from the South Pole (left) to the North Pole (right),
              with height exaggerated. Tracers ride the circulation cells; the strip beneath names the
              surface wind belts and marks rising (rainy) and sinking (dry) zones. Change how strongly the
              equator is heated compared with the poles, how fast the planet spins, and the season. The
              number and width of the cells follow a simplified version of a scaling found in rotating
              tank experiments and models: faster rotation, narrower cells. It is a cartoon of the
              average flow, not a weather model.
            </p>
            <ul>
              <li>With Earth&rsquo;s settings, find the trade winds, the westerlies and the deserts.</li>
              <li>Slow the rotation right down. What happens to the cells?</li>
              <li>Spin the planet twice as fast. How many cells now?</li>
              <li>Move to July. Where does the rain belt of the ITCZ go?</li>
            </ul>
          </>
        ),
        Component: CirculationLab,
      },
      quiz: [
        {
          q: "Why are many of the world's great deserts found near 30° north and south?",
          choices: [
            "They are closest to the Sun",
            "Air sinks there in the subtropical highs, warming and drying as it descends",
            "The trade winds blow sand there",
            "Ocean currents carry heat there",
          ],
          answer: 1,
          explain:
            "The descending branch of the Hadley cell is compressed and warmed, which dissolves clouds. High pressure and dry, sinking air make deserts.",
        },
        {
          q: "Surface air in the Hadley cell flows towards the equator. In the southern hemisphere this gives trade winds from the…",
          choices: ["north-east", "north-west", "south-west", "south-east"],
          answer: 3,
          explain:
            "Air heading north (towards the equator) in the south is deflected to its left, which is west. So it blows from the south-east towards the north-west.",
        },
        {
          q: "Why does Germany's weather usually arrive from the west?",
          choices: [
            "Germany lies in the belt of the westerlies between about 30° and 60°",
            "The Alps block winds from the south",
            "Earth spins towards the west",
            "Because the Atlantic is warmer than the land",
          ],
          answer: 0,
          explain:
            "In the Ferrel cell the surface flow is poleward and the Coriolis effect turns it to blow from the west. Lows and fronts ride this flow from the Atlantic.",
        },
        {
          q: "What is the Intertropical Convergence Zone?",
          choices: [
            "The belt of sinking air near 30°",
            "The boundary between the polar cell and the Ferrel cell",
            "The belt near the equator where the trade winds meet and air rises in thunderstorms",
            "A zone of strong winds at the tropopause",
          ],
          answer: 2,
          explain:
            "The trades from both hemispheres converge near the equator, forcing air up into deep cumulonimbus. It is rainy and, at the surface, often calm — the doldrums.",
        },
        {
          q: "Why are the jet streams strongest in winter?",
          choices: [
            "The Sun is farther away",
            "The temperature contrast between the tropics and the pole is largest in winter",
            "There is less friction over snow",
            "The Coriolis effect is stronger in winter",
          ],
          answer: 1,
          explain:
            "Jet streams sit above sharp horizontal temperature contrasts. In winter the polar regions are far colder while the tropics change little, so the contrast — and the jet — peaks.",
        },
      ],
    },
  ],
};

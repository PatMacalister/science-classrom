import type { UnitModule } from "./types";
import { MoonPhaseLab, SeasonsLab, SkyDomeLab } from "@/orbit/components/labs/labs-unit0";

export const unit0: UnitModule = {
  unit: {
    id: "u0",
    num: 0,
    title: "The Sky Above",
    blurb:
      "Before telescopes, before physics, there is the sky itself: a dome that turns once a day, a Sun that climbs and sinks with the seasons, and a Moon that changes shape every night. Learn to read all three from geometry alone.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "celestial-sphere",
      unitId: "u0",
      title: "The Celestial Sphere: A Sky That Turns",
      subtitle:
        "Every star rises, wheels across the sky and sets — except the ones that circle a single fixed point. Where that point sits tells you where on Earth you are standing.",
      Theory: () => (
        <>
          <h2>A useful fiction: the sky as a sphere</h2>
          <p>
            Look up on a clear night and the stars seem pinned to the inside of an enormous dome.
            They are not, of course: the nearest is 40 trillion kilometres away and others are
            thousands of times farther. But they are all so far away that your eyes cannot tell
            the distances apart, and for finding your way around the sky that does not matter. So
            astronomers keep the old picture on purpose and call it the <strong>celestial
            sphere</strong>: an imaginary globe of enormous size, centred on you, with every
            object painted on its inside.
          </p>
          <p>
            On that sphere only <em>directions</em> exist, and directions are measured as angles.
            Two angles fix any point you can see. Its <strong>altitude</strong> is how high it
            stands above the horizon, from 0° at the horizon to 90° at the <strong>zenith</strong>,
            straight overhead. Its <strong>azimuth</strong> is the compass direction, measured from
            north through east. You carry a protractor with you: held at arm&rsquo;s length, your
            little finger covers about 1°, three middle fingers about 5° and a clenched fist about
            10°. The full Moon is only half a degree across — your little finger hides it easily.
          </p>

          <h2>Why the whole sky turns</h2>
          <p>
            Watch for an hour and the dome rotates as one piece: stars rise in the east, climb to
            their highest point due south (seen from Germany) and set in the west, all keeping
            their patterns. Nothing up there is moving in that way; <strong>you</strong> are. Earth
            spins once a day towards the east, and the sky appears to turn the opposite way around
            the same axis.
          </p>
          <div className="formula">
            360° ÷ 24 h = 15° per hour
            <span className="note">the rate at which the sky turns — one and a half fists every hour</span>
          </div>
          <p>
            Extend Earth&rsquo;s axis out into space and it pierces the celestial sphere in two
            points, the <strong>north and south celestial poles</strong>. They are the only two
            points that do not move; everything else circles them. Halfway between them, above
            Earth&rsquo;s equator, runs the <strong>celestial equator</strong>. Just as a city has
            a latitude on Earth, a star has a <strong>declination</strong> on the sky: its angle
            north (+) or south (−) of the celestial equator. Polaris sits at +89.3°, Sirius at
            −16.7°, the stars of the Southern Cross near −60°.
          </p>

          <h2>The pole&rsquo;s altitude is your latitude</h2>
          <p>
            Here is the most useful fact in naked-eye astronomy. Stand at the North Pole and the
            north celestial pole is straight overhead: altitude 90°, latitude 90°. Stand on the
            equator and both celestial poles lie on the horizon: altitude 0°, latitude 0°. In
            between, the geometry is the same at every step: walk one degree south on Earth and the
            pole sinks one degree in your sky, because your horizon tilts with the curve of the
            ground beneath you.
          </p>
          <div className="formula">
            altitude of the celestial pole = |φ|
            <span className="note">φ is your latitude; north of the equator you see the north celestial pole, south of it the south one</span>
          </div>
          <p>
            In the northern hemisphere a moderately bright star, <strong>Polaris</strong>, happens
            to lie within about 0.7° of the north celestial pole, so it is a ready-made marker:
            measure its altitude and you have your latitude to within a degree. Seen from Hamburg
            it stands about 54° high, from Munich about 48°. The southern hemisphere has no such
            luck. The south celestial pole lies in an empty-looking patch of sky; it is found by
            extending the long axis of the <strong>Southern Cross</strong> about four and a half
            times its length. From Sydney (34° S) that point is 34° above the southern horizon.
          </p>

          <h2>Circumpolar, rising and setting, or never seen</h2>
          <p>
            Every star travels a circle around the pole once a day, and the horizon cuts that circle
            in different ways. Stars close enough to the visible pole never dip below the horizon:
            they are <strong>circumpolar</strong>, visible on every clear night of the year. Stars
            close to the opposite pole never rise at all. Everything in between rises and sets.
            For an observer in the northern hemisphere at latitude φ, a star of declination δ is
          </p>
          <ul>
            <li><strong>circumpolar</strong> if δ &gt; 90° − φ,</li>
            <li><strong>never visible</strong> if δ &lt; −(90° − φ),</li>
            <li>and otherwise it rises and sets.</li>
          </ul>
          <p>
            South of the equator the same rule holds with north and south swapped. A star is at its
            highest when it crosses the meridian, the north–south line through the zenith. That
            highest altitude follows directly from the geometry:
          </p>
          <div className="formula">
            highest altitude = 90° − |φ − δ|
            <span className="note">a negative result means the star never clears the horizon</span>
          </div>
          <table>
            <thead>
              <tr>
                <th>Seen from Berlin (52.5° N)</th>
                <th>Declination</th>
                <th>Behaviour</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Big Dipper (Dubhe)</td><td>+62°</td><td>circumpolar (62° &gt; 37.5°)</td></tr>
              <tr><td>Vega</td><td>+39°</td><td>circumpolar, just: it grazes the northern horizon</td></tr>
              <tr><td>Sirius</td><td>−17°</td><td>rises and sets, at best 21° high</td></tr>
              <tr><td>Southern Cross</td><td>−60°</td><td>never rises (−60° &lt; −37.5°)</td></tr>
            </tbody>
          </table>

          <div className="callout note">
            <span className="co-title">The stars rise four minutes earlier every night</span>
            <p>
              Earth turns once relative to the stars in <strong>23 h 56 min</strong>, the{" "}
              <em>sidereal day</em>. The 24-hour <em>solar day</em> is longer because Earth also
              moves about 1° along its orbit each day, so it must turn a little extra to bring the
              Sun back to the meridian. The result: each star rises about four minutes earlier than
              the night before, two hours earlier per month — which is why Orion owns the
              evenings around January and Scorpius those around July. In the advanced capstone you will time this
              difference yourself.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Turning Sky",
        intro: (
          <>
            <p>
              On the left, the sky as you would see it facing the visible celestial pole, with star
              trails as they wheel around it. On the right, a side view of the same sky cut along
              the meridian. Set your latitude and follow one test star of your chosen declination
              (drawn in the accent colour). The sky turns at whatever speed you like; positions are
              real for the named patterns and random for the faint background stars.
            </p>
            <ul>
              <li>Start at your home latitude and watch Polaris barely move while the Big Dipper circles it.</li>
              <li>Walk south to the equator: the pole sinks to the horizon and every star rises and sets.</li>
              <li>Keep going to Sydney. Which pole do you face now, and what circles it?</li>
              <li>Find the declination at which your test star just becomes circumpolar, and compare it with 90° − φ.</li>
            </ul>
          </>
        ),
        Component: SkyDomeLab,
      },
      problems: [
        {
          prompt:
            "Sirius has a declination of −16.7°. What is the highest altitude it reaches as seen from Hamburg (latitude 53.6° N), in degrees?",
          answer: 19.7,
          unit: "°",
          tolerancePct: 2,
          hint: "Highest altitude = 90° − |φ − δ|, and φ − δ = 53.6 − (−16.7).",
          explain: "|53.6 − (−16.7)| = 70.3°, and 90° − 70.3° = 19.7°. Sirius never climbs higher than about two fists above the southern horizon in northern Germany.",
        },
        {
          prompt: "How many degrees does the sky turn between 21:00 and 23:20 on the same night?",
          answer: 35,
          unit: "°",
          tolerancePct: 1,
          hint: "The sky turns 15° per hour. How many hours is 2 h 20 min?",
          explain: "2 h 20 min = 2.333 h, and 2.333 × 15° = 35°. Three and a half fists at arm's length.",
        },
        {
          prompt:
            "At what northern latitude does a star of declination +40° just become circumpolar? Answer in degrees.",
          answer: 50,
          unit: "° N",
          tolerancePct: 1,
          hint: "Circumpolar means δ > 90° − φ. Set δ = 90° − φ and solve for φ.",
          explain: "90° − φ = 40° gives φ = 50°. North of 50° N (Frankfurt and beyond) the star never sets; south of it, it dips below the horizon once a day.",
        },
      ],
      quiz: [
        {
          q: "Why does the whole sky appear to rotate once a day?",
          choices: [
            "The stars orbit the Earth",
            "Earth spins on its axis, so the sky seems to turn the opposite way",
            "The Sun pulls the stars around with it",
            "Earth's orbit carries it past the stars every day",
          ],
          answer: 1,
          explain:
            "Nothing in the sky moves that fast. Earth turns eastward once a day, so every star seems to wheel westward around the extension of Earth's axis.",
        },
        {
          q: "You measure Polaris at 47° above the northern horizon. Roughly where are you?",
          choices: [
            "At latitude 43° N",
            "At longitude 47° E",
            "At latitude 47° S",
            "At latitude 47° N",
          ],
          answer: 3,
          explain:
            "The altitude of the celestial pole equals your latitude. Polaris lies within a degree of the north pole of the sky, so you are near 47° N — around Munich or Zürich.",
        },
        {
          q: "From Munich (48° N), which star is circumpolar?",
          choices: [
            "A star at declination +55°",
            "A star at declination +30°",
            "A star on the celestial equator",
            "A star at declination −50°",
          ],
          answer: 0,
          explain:
            "Circumpolar requires δ > 90° − φ = 42°. Only the +55° star qualifies; the −50° star never even rises from Munich (−50° < −42°).",
        },
        {
          q: "How can an observer in the southern hemisphere find the south celestial pole?",
          choices: [
            "It is marked by a bright pole star, like Polaris in the north",
            "It is always straight overhead south of the equator",
            "By extending the long axis of the Southern Cross about four and a half times",
            "By looking directly opposite the Sun at noon",
          ],
          answer: 2,
          explain:
            "There is no bright southern pole star. The long bar of Crux points at the pole; its altitude above the southern horizon equals the observer's southern latitude.",
        },
        {
          q: "Why does a given star rise about four minutes earlier each night?",
          choices: [
            "Earth's rotation is slowing down",
            "The stars drift eastward across the sky",
            "Clocks are adjusted for daylight saving time",
            "Earth turns once relative to the stars in 23 h 56 min, slightly less than a solar day",
          ],
          answer: 3,
          explain:
            "Because Earth also moves along its orbit, it needs about four extra minutes to bring the Sun back to the meridian. Relative to the stars, the day is 23 h 56 min.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "seasons",
      unitId: "u0",
      title: "The Seasons: It's the Tilt, Not the Distance",
      subtitle:
        "Earth is closest to the Sun in early January — in the middle of the northern winter. The seasons come from a 23.4° lean that makes the Sun climb high and linger, or skim low and hurry.",
      buildsOn: ["celestial-sphere"],
      Theory: () => (
        <>
          <h2>The obvious explanation is wrong</h2>
          <p>
            Ask a hundred people why summer is warm and many will say that Earth is closer to the
            Sun then. The numbers say otherwise. Earth&rsquo;s orbit is very nearly a circle:
            it comes closest, at 147.1 million km, around <strong>3 January</strong> and is
            farthest, at 152.1 million km, around <strong>4 July</strong>. That is a change of only
            about 3% in distance and 7% in sunlight from one extreme to the other — and the
            northern hemisphere has its winter at the <em>close</em> end. A second, simpler
            argument kills the idea completely: when it is summer in Germany it is winter in
            Australia. The whole planet is at the same distance from the Sun, so distance cannot
            be the reason.
          </p>

          <h2>A spinning top that keeps its lean</h2>
          <p>
            The real cause is that Earth&rsquo;s axis is tilted by <strong>23.4°</strong> from
            the perpendicular to its orbit, and — like a spinning top — it keeps pointing the same
            way in space all year, towards Polaris. So for half of the orbit the northern
            hemisphere leans towards the Sun, and for the other half away from it. Seen from Earth,
            this makes the Sun&rsquo;s declination swing between +23.4° and −23.4° over a year.
          </p>
          <table>
            <thead>
              <tr>
                <th>Date (approx.)</th>
                <th>Sun&rsquo;s declination</th>
                <th>North of the equator</th>
                <th>South of the equator</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>20 March</td><td>0°</td><td>spring equinox</td><td>autumn equinox</td></tr>
              <tr><td>21 June</td><td>+23.4°</td><td>summer solstice, longest day</td><td>winter solstice, shortest day</td></tr>
              <tr><td>22–23 September</td><td>0°</td><td>autumn equinox</td><td>spring equinox</td></tr>
              <tr><td>21 December</td><td>−23.4°</td><td>winter solstice, shortest day</td><td>summer solstice, longest day</td></tr>
            </tbody>
          </table>
          <p>
            Because the season names flip between hemispheres, astronomers prefer to say
            &ldquo;the June solstice&rdquo; and &ldquo;the December solstice&rdquo;.
          </p>

          <h2>Effect one: how high the Sun climbs</h2>
          <p>
            At noon the Sun crosses the meridian, and its altitude follows from the same rule you
            used for stars:
          </p>
          <div className="formula">
            noon altitude = 90° − |φ − δ☉|
            <span className="note">φ your latitude, δ☉ the Sun&rsquo;s declination on that date</span>
          </div>
          <p>
            In Berlin (52.5° N) that gives 61° at the June solstice, 37.5° at the equinoxes and a
            feeble 14° at the December solstice. The height matters because a beam of sunlight
            that arrives at a slant is spread over more ground. A beam one square metre across
            covers 1 m² when the Sun is overhead, but 1/sin(altitude) square metres when it is
            lower. At 14° it is smeared over more than four square metres, so each one gets less
            than a quarter of the energy.
          </p>
          <div className="formula">
            sunlight per m² ∝ sin(altitude)
            <span className="note">overhead Sun = 100%; at 61° about 87%; at 14° only 24%</span>
          </div>

          <h2>Effect two: how long the Sun stays up</h2>
          <p>
            The tilt also changes how much of each day&rsquo;s circle the Sun spends above the
            horizon. In June, Berlin&rsquo;s Sun is up for about 16½ hours; in December for about
            7½. (Real sunrise and sunset tables give a little more daylight, because the
            atmosphere bends sunlight over the horizon and the Sun is a disc, not a point.) Longer
            days and a higher Sun work together: on a June day Berlin receives several times as
            much solar energy per square metre as on a December day. The seasons are that ratio.
          </p>
          <p>
            Two special latitudes fall out of the tilt. At the <strong>tropics</strong>
            (23.4° N and S) the Sun stands exactly overhead at noon on one solstice. Beyond the{" "}
            <strong>polar circles</strong> (66.6° N and S) there is at least one day each year when
            the Sun never sets — the midnight sun — and one when it never rises.
          </p>

          <div className="callout note">
            <span className="co-title">Why the hottest weeks come after the solstice</span>
            <p>
              The June solstice brings the most sunlight in the north, yet July and August are
              usually warmer. Oceans and land take weeks to warm up, and they keep gaining heat as
              long as the incoming sunlight exceeds what they lose. The same lag makes January and
              February colder than late December. It is called the <em>seasonal lag</em>.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Tilted Planet",
        intro: (
          <>
            <p>
              Top left, Earth on its orbit seen from far above the north pole, its axis always
              pointing the same way in space. Top right, the same Earth seen side-on at the chosen
              date, with your latitude marked and the noon sunlight striking it. Below, the length
              of daylight through the whole year at your latitude. The orbit is drawn as a circle;
              its real eccentricity is too small to see, but it is in the distance readout.
            </p>
            <ul>
              <li>Step through the year at your own latitude and watch the noon Sun climb and sink.</li>
              <li>Read the distance in early January and early July. Which season has the closer Sun?</li>
              <li>Set the tilt to 0°. What is left of the seasons?</li>
              <li>Move to 70° N in June and in December, then try the equator.</li>
            </ul>
          </>
        ),
        Component: SeasonsLab,
      },
      quiz: [
        {
          q: "Earth is closest to the Sun in early January. What does this tell you?",
          choices: [
            "Distance from the Sun is not what causes the seasons",
            "The northern winter should be the warmest season",
            "The southern hemisphere has no seasons",
            "Earth's orbit is strongly elliptical",
          ],
          answer: 0,
          explain:
            "The northern hemisphere has winter while Earth is at its closest. The distance changes by only about 3%, far too little to explain the seasons.",
        },
        {
          q: "What does the 23.4° tilt of Earth's axis do over a year?",
          choices: [
            "It makes Earth wobble closer to and farther from the Sun",
            "It makes the Sun's declination swing between +23.4° and −23.4°",
            "It changes the length of the year",
            "It makes the Moon's phases",
          ],
          answer: 1,
          explain:
            "The axis keeps pointing the same way in space, so as Earth orbits, first one hemisphere and then the other leans towards the Sun. Seen from Earth, the Sun's declination swings by ±23.4°.",
        },
        {
          q: "Why does a low Sun heat the ground less than a high Sun?",
          choices: [
            "Low sunlight is a different colour",
            "The Sun is farther away when it is low",
            "The same beam of sunlight is spread over a larger area",
            "Low sunlight is blocked by clouds",
          ],
          answer: 2,
          explain:
            "Energy per square metre goes as sin(altitude). At 14° a beam is spread over about four times the area it would cover from overhead.",
        },
        {
          q: "On 21 December, what season is it in Australia?",
          choices: [
            "Winter, as in Germany",
            "Spring",
            "Autumn",
            "Summer: the southern hemisphere leans towards the Sun",
          ],
          answer: 3,
          explain:
            "On the December solstice the Sun's declination is −23.4°: the southern hemisphere tilts towards the Sun and has its longest day.",
        },
        {
          q: "What is the noon altitude of the Sun in Berlin (52.5° N) at the equinoxes?",
          choices: [
            "37.5°",
            "52.5°",
            "61°",
            "90°",
          ],
          answer: 0,
          explain:
            "At the equinox the Sun's declination is 0°, so the noon altitude is 90° − 52.5° = 37.5°.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "moon-phases-and-eclipses",
      unitId: "u0",
      title: "Moon Phases and Eclipses",
      subtitle:
        "Half the Moon is always lit; the phases are just how much of that half faces you. And if the Moon passes between Earth and Sun every month, why isn't there an eclipse every month?",
      buildsOn: ["celestial-sphere"],
      Theory: () => (
        <>
          <h2>Half lit, always</h2>
          <p>
            The Moon makes no light of its own. At every moment the Sun lights exactly one half of
            it, just as it lights one half of Earth. What changes during the month is not how much
            of the Moon is lit but how much of the lit half <em>you</em> can see — and that depends
            only on the angle between the Moon and the Sun as seen from Earth, called the{" "}
            <strong>elongation</strong>.
          </p>
          <ul>
            <li><strong>New Moon</strong> (0°): the Moon is roughly between Earth and Sun; its lit side faces away. It is up during the day, lost in sunlight.</li>
            <li><strong>Waxing crescent</strong> and <strong>first quarter</strong> (90°): a growing sliver, then half a disc, high in the evening sky.</li>
            <li><strong>Full Moon</strong> (180°): opposite the Sun, fully lit side towards us. It rises at sunset and sets at sunrise.</li>
            <li><strong>Last quarter</strong> (270°) and <strong>waning crescent</strong>: the lit part shrinks, now visible in the morning sky.</li>
          </ul>
          <div className="formula">
            lit fraction = (1 − cos E) / 2
            <span className="note">E is the elongation: 0° new, 90° first quarter, 180° full</span>
          </div>
          <p>
            A common mistake is to think the phases are Earth&rsquo;s shadow falling on the
            Moon. They are not: at first quarter the Moon is 90° away from the Sun in the sky,
            nowhere near Earth&rsquo;s shadow, which always points directly away from the Sun.
          </p>

          <h2>Two kinds of month</h2>
          <p>
            The Moon goes once around Earth, relative to the stars, in <strong>27.3 days</strong>{" "}
            (the sidereal month). But from one new Moon to the next takes <strong>29.5 days</strong>{" "}
            (the synodic month). In those 27.3 days Earth has moved about 27° along its orbit, so the
            Sun appears in a new direction and the Moon needs two more days to catch up with it.
            The Moon also turns once on its axis per orbit, which is why it always shows the same
            face.
          </p>
          <div className="callout note">
            <span className="co-title">Which way is the Moon growing?</span>
            <p>
              Seen from the northern hemisphere, a waxing Moon is lit on the <strong>right</strong>,
              a waning Moon on the <strong>left</strong>. A memory aid in English is
              &ldquo;DOC&rdquo;: D-shaped while growing, O when full, C-shaped while shrinking.
              From the southern hemisphere you see the Moon upside down relative to a northern
              observer, so everything is mirrored: there a waxing crescent is lit on the left.
              Near the equator the crescent can lie almost flat, like a smile.
            </p>
          </div>

          <h2>Eclipses: when the shadows line up</h2>
          <p>
            A <strong>solar eclipse</strong> happens when the Moon passes directly in front of the
            Sun, so its shadow falls on Earth; that can only happen at new Moon. A{" "}
            <strong>lunar eclipse</strong> happens when the Moon moves into Earth&rsquo;s shadow;
            that can only happen at full Moon. During a total lunar eclipse the Moon turns
            copper-red, because Earth&rsquo;s atmosphere bends a little red sunset light into the
            shadow.
          </p>
          <p>
            So why is there not a solar eclipse at every new Moon? Because the Moon&rsquo;s orbit is
            tilted by about <strong>5.1°</strong> to the plane of Earth&rsquo;s orbit (the
            ecliptic). At most new Moons the Moon passes a few degrees above or below the Sun —
            up to ten Moon-widths — and its shadow misses Earth entirely. An eclipse needs the new
            or full Moon to fall close to one of the two points where the orbits cross, the{" "}
            <strong>nodes</strong>. Only about a degree and a half of leeway is allowed for a
            solar eclipse, and about one degree for the Moon to enter Earth&rsquo;s dark central
            shadow.
          </p>
          <p>
            The line through the two nodes keeps its direction in space (it turns only slowly,
            once in 18.6 years), so it points at the Sun about twice a year. Those windows, roughly
            173 days apart, are the <strong>eclipse seasons</strong>; every year has at least two
            solar eclipses and up to seven eclipses in total, though each solar eclipse is total
            only along a narrow track.
          </p>
          <div className="formula">
            Sun: 400 × wider than the Moon, and about 400 × farther away
            <span className="note">which is why the Moon can just cover the Sun — a coincidence of our era</span>
          </div>
          <p>
            The Moon&rsquo;s distance varies between about 363,000 and 405,000 km. When a solar
            eclipse happens with the Moon near its far point, the Moon looks slightly too small to
            cover the Sun and leaves a blazing ring: an <strong>annular</strong> eclipse.
          </p>

          <div className="callout warn">
            <span className="co-title">Never look at the Sun</span>
            <p>
              Not during a partial eclipse, not at sunset, not &ldquo;just for a second&rdquo; and
              never through binoculars, a camera or a telescope: focused sunlight burns the retina
              instantly and painlessly. Watch a solar eclipse only by <strong>projection</strong>:
              a pinhole in a card throws a small image of the Sun onto a second card or the
              ground. The crescent-shaped spots of light under a tree during an eclipse are the
              same thing — every gap between the leaves is a pinhole.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Phases and Shadows",
        intro: (
          <>
            <p>
              Top left, Earth and the Moon seen from far above the north pole, with sunlight
              arriving from the right. Drag the Moon around its orbit (or use the slider). Top
              right, the Moon as you see it from Earth. Below, the same orbit seen edge-on: the
              Moon&rsquo;s height above and below Earth&rsquo;s orbital plane is exaggerated six
              times so you can see it. Distances and sizes are not to scale.
            </p>
            <ul>
              <li>Move the Moon to first quarter. Is it in Earth&rsquo;s shadow? Where is the shadow?</li>
              <li>Switch to the southern hemisphere and compare the crescent.</li>
              <li>At new Moon, turn the line of nodes until you get a solar eclipse. How far can you turn it before the eclipse is lost?</li>
              <li>Set the tilt to 0°. How often would eclipses happen then?</li>
            </ul>
          </>
        ),
        Component: MoonPhaseLab,
      },
      quiz: [
        {
          q: "What causes the phases of the Moon?",
          choices: [
            "Earth's shadow covering part of the Moon",
            "How much of the Moon's sunlit half faces Earth",
            "Clouds of dust around the Moon",
            "The Moon changing its distance from the Sun",
          ],
          answer: 1,
          explain:
            "Half of the Moon is always lit. The phase is the fraction of that lit half that we can see, set by the Sun–Earth–Moon angle.",
        },
        {
          q: "A full Moon rises at about what time?",
          choices: [
            "At midnight",
            "At noon",
            "At sunset",
            "At sunrise",
          ],
          answer: 2,
          explain:
            "The full Moon is opposite the Sun in the sky, so it rises as the Sun sets and sets as the Sun rises.",
        },
        {
          q: "Why is the time from new Moon to new Moon (29.5 days) longer than the Moon's orbit around Earth (27.3 days)?",
          choices: [
            "The Moon slows down near new Moon",
            "Earth's rotation drags on the Moon",
            "The Moon's orbit is tilted",
            "Earth moves along its own orbit, so the Moon needs extra time to line up with the Sun again",
          ],
          answer: 3,
          explain:
            "During one orbit Earth moves about 27° around the Sun. The Moon must travel a little farther to return to the same position relative to the Sun.",
        },
        {
          q: "Why doesn't a solar eclipse happen at every new Moon?",
          choices: [
            "The Moon's orbit is tilted about 5° to Earth's orbit, so the Moon usually passes above or below the Sun",
            "The Moon is too small to cover the Sun",
            "New Moon only happens at night",
            "Earth's atmosphere usually hides the eclipse",
          ],
          answer: 0,
          explain:
            "An eclipse needs the new Moon close to a node, where the two orbital planes cross. That happens only during eclipse seasons about twice a year.",
        },
        {
          q: "What is the only safe way to watch a partial solar eclipse recommended in this course?",
          choices: [
            "Through dark sunglasses",
            "Through a telescope with the lens cap half on",
            "Quickly, a second at a time",
            "By projection, for example through a pinhole onto a card",
          ],
          answer: 3,
          explain:
            "Direct sunlight, and especially sunlight focused by optics, burns the retina without pain. Projection shows the eclipse without ever pointing your eyes at the Sun.",
        },
      ],
    },
  ],
};

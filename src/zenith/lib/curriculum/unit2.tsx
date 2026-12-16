import type { UnitModule } from "./types";
import { MoonLab, SkyDomeLab, TidesLab } from "@/zenith/components/labs/labs-unit2";

export const unit2: UnitModule = {
  unit: {
    id: "u2",
    num: 2,
    title: "Hall of the Sky: The Cycles",
    blurb:
      "The west wing is about what everyone can see in the sky, above all the Sun and the Moon. Its alcoves take the cycles one at a time: day and night, the paths of Sun and stars, the seasons, the phases of the Moon, the tides and eclipses.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "sky-paths-and-seasons",
      unitId: "u2",
      title: "Day, Night and the Seasons",
      subtitle:
        "The Earth turns once a day and leans by 23.4°. From those two facts follow the paths of the Sun and the stars over any horizon, the length of the day and the height of the Sun at noon.",
      buildsOn: ["the-building-on-the-hill"],
      seeAlso: [
        { course: "orbit", slug: "seasons", label: { en: "Orbit: The Seasons", de: "Orbit: Die Jahreszeiten" } },
        { course: "nimbus", slug: "sunlight-and-heat", label: { en: "Nimbus: Sunlight and Heat", de: "Nimbus: Sonnenlicht und Wärme" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing in the west wing, at the first alcoves</h2>
          <p>
            Across the rotunda from the Hall of the Eye lies the Hall of the Sky. Along its walls are
            alcoves on day and night, the paths of the Sun and the stars, and the seasons. We take
            the three together, because one model explains them all: the sphere of rings you turned
            on the lawn.
          </p>

          <h2>One turn a day</h2>
          <p>
            The Earth rotates from west to east. Standing on it, we see the whole sky turn the other
            way, about the celestial pole, and every star draws a circle around that pole. How much of
            each circle lies above the horizon depends on where the star is and where you are:
          </p>
          <ul>
            <li>Stars close to the pole never set. They are <strong>circumpolar</strong>: at latitude 34° these are all stars within 34° of the pole.</li>
            <li>Stars on the <strong>celestial equator</strong> rise due east, set due west and are up for exactly half a turn, everywhere on Earth.</li>
            <li>Stars far towards the other pole never rise at all.</li>
          </ul>
          <p>
            At the Earth&apos;s poles every circle is level with the horizon and no star ever rises or
            sets. At the equator every circle stands upright, and every star is up for half the time.
          </p>

          <h2>The Sun is a star with a moving address</h2>
          <p>
            By day the Sun follows the same kind of circle. But through the year it travels along the
            ecliptic, which is tilted 23.4° against the celestial equator, so its distance from the
            equator, its <strong>declination</strong>, changes: +23.4° at the June solstice, 0° at the
            equinoxes in March and September, −23.4° at the December solstice.
          </p>
          <div className="formula">
            Sun&apos;s height at noon = 90° − latitude + declination
            <span className="note">for places where the Sun passes to the south at noon; in Los Angeles (34.1° N) this gives 79.3° in June and 32.5° in December</span>
          </div>
          <p>
            A high Sun stays up longer and its light strikes the ground more steeply, so each square
            metre receives more energy. Those two effects together make summer.
          </p>

          <h2>It is the tilt, not the distance</h2>
          <p>
            The Earth is in fact closest to the Sun in early January, in the middle of the northern
            winter, and the difference in distance is only about 3 %. Seasons come from the tilt of
            the axis, which keeps pointing the same way in space as the Earth goes round. In June the
            northern end leans towards the Sun, in December away from it. This is also why the
            seasons are reversed in the southern hemisphere.
          </p>
          <div className="callout note">
            <span className="co-title">Equal day and night?</span>
            <p>
              The lab counts daylight from the moment the centre of the Sun is on a flat horizon. Real
              sunrise comes a few minutes earlier, because the air bends the light and the Sun&apos;s
              upper edge appears first. So on the day of an equinox the day is really a little longer
              than twelve hours.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Sky Dome",
        intro: (
          <>
            <p>
              On the left is the dome of the sky over a flat horizon, seen from outside; on the right
              the tilted Earth on its orbit for the same date, and the hours of daylight as a bar.
            </p>
            <ul>
              <li>At latitude 34°, compare the Sun&apos;s path at the June solstice, an equinox and the December solstice. What changes: the height at noon, the place of sunrise, the length of the day?</li>
              <li>Go to latitude 70° in June and in December. What does the path do?</li>
              <li>Switch to the stars. Which paths are whole circles above the horizon? Go to the pole and to the equator and compare.</li>
              <li>Check the formula for the noon height with three settings of your own.</li>
            </ul>
          </>
        ),
        Component: SkyDomeLab,
      },
      quiz: [
        {
          q: "Why does the sky appear to turn once a day?",
          choices: [
            "Because the stars orbit the Earth",
            "Because the Earth moves around the Sun",
            "Because the Earth rotates on its axis",
            "Because the Moon drags the sky along",
          ],
          answer: 2,
          explain: "The Earth turns from west to east; we see the sky turn the other way about the celestial pole.",
        },
        {
          q: "What is the main cause of the seasons?",
          choices: [
            "The tilt of the Earth's axis",
            "The changing distance from the Sun",
            "The changing brightness of the Sun",
            "The Moon's orbit around the Earth",
          ],
          answer: 0,
          explain: "The axis is tilted by 23.4° and keeps its direction in space. The Earth is even closest to the Sun in January.",
        },
        {
          q: "A star lies exactly on the celestial equator. How long is it above the horizon each day, seen from Los Angeles?",
          choices: ["About 6 hours", "About 18 hours", "It never sets", "About 12 hours"],
          answer: 3,
          explain: "The horizon cuts the celestial equator in half, at every latitude.",
        },
        {
          q: "How high does the Sun stand at noon on an equinox at latitude 50° north?",
          choices: ["50°", "40°", "63.4°", "16.6°"],
          answer: 1,
          explain: "90° − 50° + 0° = 40°.",
        },
        {
          q: "Which stars are circumpolar at latitude 34° north?",
          choices: [
            "All stars on the celestial equator",
            "All stars of the zodiac",
            "All stars within 34° of the north celestial pole",
            "All stars that rise exactly in the east and set in the west",
          ],
          answer: 2,
          explain: "The pole stands 34° high, so a star within 34° of it never reaches the horizon.",
        },
      ],
      problems: [
        {
          prompt: "How high does the Sun stand at noon in Los Angeles (latitude 34.1° N) at the June solstice (declination +23.4°)?",
          answer: 79.3,
          unit: "°",
          hint: "90° − latitude + declination.",
          explain: "90 − 34.1 + 23.4 = 79.3°.",
        },
        {
          prompt: "And at the December solstice (declination −23.4°), same place?",
          answer: 32.5,
          unit: "°",
          hint: "The same formula with a negative declination.",
          explain: "90 − 34.1 − 23.4 = 32.5°.",
        },
        {
          prompt: "On a day at an equinox you measure the Sun 55° high at noon, to the south. What is your latitude?",
          answer: 35,
          unit: "° N",
          hint: "At an equinox the declination is 0, so height = 90° − latitude.",
          explain: "Latitude = 90° − 55° = 35° north.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "moon-phases-and-eclipses",
      unitId: "u2",
      title: "Moon Phases and Eclipses",
      subtitle:
        "Half the Moon is always lit. What we see of that half depends on where the Moon stands in its orbit, and a tilt of five degrees decides why there is not an eclipse every month.",
      buildsOn: ["sky-paths-and-seasons"],
      seeAlso: [
        { course: "orbit", slug: "moon-phases-and-eclipses", label: { en: "Orbit: Moon Phases and Eclipses", de: "Orbit: Mondphasen und Finsternisse" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing at the alcoves on the Moon</h2>
          <p>
            Further along the Hall of the Sky come the phases of the Moon and eclipses. Both follow
            from one arrangement: a lamp, a ball that circles you, and your own head.
          </p>

          <h2>Phases: a matter of viewpoint</h2>
          <p>
            The Sun always lights the half of the Moon that faces it. The Moon circles the Earth once
            a month, and we look at its lit half from a changing angle. With the Moon between us and
            the Sun we face its dark side: <strong>New Moon</strong>. A week later it stands a quarter
            of the way round, and we see half of the lit half: <strong>first quarter</strong>. After
            two weeks it is opposite the Sun and fully lit for us: <strong>Full Moon</strong>. Then the
            lit part shrinks again through the <strong>last quarter</strong>. The whole cycle takes
            29.5 days.
          </p>
          <p>
            The phase also fixes the Moon&apos;s timetable. A Full Moon stands opposite the Sun, so it
            rises at sunset and is up all night. A first-quarter Moon is highest at sunset and sets
            around midnight. Each day the Moon rises about 50 minutes later than the day before.
          </p>
          <div className="callout note">
            <span className="co-title">Not the Earth&apos;s shadow</span>
            <p>
              The phases have nothing to do with the shadow of the Earth. The dark part of a crescent
              is simply the Moon&apos;s own night side, turned towards us. The Earth&apos;s shadow
              reaches the Moon only during a lunar eclipse.
            </p>
          </div>

          <h2>Eclipses</h2>
          <p>
            At a <strong>solar eclipse</strong> the New Moon passes exactly between Sun and Earth, and
            its shadow falls on a strip of the Earth. At a <strong>lunar eclipse</strong> the Full Moon
            passes through the shadow of the Earth. A shadow has two parts: the dark core, the
            <strong> umbra</strong>, where the Sun is completely hidden, and the
            <strong> penumbra</strong> around it, where it is hidden in part. By a remarkable
            coincidence Sun and Moon look almost the same size in our sky, about half a degree, so the
            Moon can just cover the Sun.
          </p>

          <h2>Why not every month</h2>
          <p>
            The Moon&apos;s orbit is tilted by about 5.1° against the plane of the Earth&apos;s orbit.
            At most new and full moons the Moon therefore passes above or below the line from Sun to
            Earth, by up to ten times its own width, and the shadows miss. The two orbits cross along
            the <strong>line of nodes</strong>. Only when a new or full moon happens close to a node
            is there an eclipse. The line of nodes points at the Sun twice in a little less than a
            year (every 173 days), and so eclipses come in seasons about half a year apart.
          </p>
          <div className="callout warn">
            <span className="co-title">Watching safely</span>
            <p>
              A lunar eclipse is safe to watch with the naked eye. A solar eclipse is not: never look
              at the Sun without certified eclipse glasses, and never through binoculars or a
              telescope without a proper filter in front of the lens. Projection with a pinhole is
              always safe.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "A Year of Moons",
        intro: (
          <>
            <p>
              The left panel shows the Moon&apos;s orbit from above with sunlight from the left; the
              right one shows the phase and, near new and full moon, a close-up of the Moon passing the
              Sun or the Earth&apos;s shadow. The day slider covers twelve months. Sizes are mean
              values, and the Moon&apos;s orbit is taken as a circle.
            </p>
            <ul>
              <li>Move through one month. At which point of the orbit do you see first quarter, and when does that Moon rise?</li>
              <li>Jump from Full Moon to Full Moon. At how many of them does the Moon pass through the Earth&apos;s shadow?</li>
              <li>Watch the line of nodes at the eclipses you find. What do they have in common?</li>
              <li>Switch the tilt off and jump through the months again.</li>
            </ul>
          </>
        ),
        Component: MoonLab,
      },
      quiz: [
        {
          q: "What causes the phases of the Moon?",
          choices: [
            "The shadow of the Earth falling on the Moon each month",
            "Clouds in front of the Moon",
            "The Moon's changing distance from the Earth",
            "We see its sunlit half from a changing angle",
          ],
          answer: 3,
          explain: "Half the Moon is always lit; how much of that half faces us depends on its place in the orbit.",
        },
        {
          q: "At about what time does a Full Moon rise?",
          choices: ["At sunset", "At midnight", "At sunrise", "At noon"],
          answer: 0,
          explain: "The Full Moon stands opposite the Sun, so it comes up as the Sun goes down.",
        },
        {
          q: "In which phase can a solar eclipse happen?",
          choices: ["Full Moon", "New Moon", "First quarter", "Last quarter"],
          answer: 1,
          explain: "The Moon must stand between Sun and Earth, and that is New Moon.",
        },
        {
          q: "Why is there not an eclipse at every New Moon and Full Moon?",
          choices: [
            "Because the Moon is too small",
            "Because the Earth's shadow is too short to reach the Moon",
            "Because the Moon's orbit is tilted by about 5°",
            "Because the Moon moves too fast",
          ],
          answer: 2,
          explain: "Usually the Moon passes above or below the line from Sun to Earth. Only near a node do the shadows hit.",
        },
        {
          q: "What is the umbra?",
          choices: [
            "The bright ring that is seen around the Sun during an eclipse",
            "The part of a shadow where the Sun is completely hidden",
            "The dark plains on the Moon",
            "The path of the Moon across the sky",
          ],
          answer: 1,
          explain: "In the umbra the light source is fully covered; in the penumbra only in part.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "tides",
      unitId: "u2",
      title: "Tides",
      subtitle:
        "The Moon stretches the oceans into two bulges, the Sun adds a smaller pair, and the Earth turns underneath. Why there are two high waters a day and why they are highest at New and Full Moon.",
      buildsOn: ["moon-phases-and-eclipses"],
      seeAlso: [
        { course: "vector", slug: "gravity", label: { en: "Vector: Gravity", de: "Vector: Gravitation" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing at the alcove on tides</h2>
          <p>
            From the observatory the Pacific Ocean can be seen to the south-west. Its level
            rises and falls twice a day, and this alcove of the Hall of the Sky ties that rhythm to
            the Moon.
          </p>

          <h2>A difference of pulls</h2>
          <p>
            Gravity weakens with distance. The side of the Earth that faces the Moon is pulled a
            little harder than the Earth&apos;s centre, and the far side a little less. Compared with
            the centre, the near side is drawn towards the Moon and the far side is left behind. The
            result is a stretching along the line to the Moon: <strong>two bulges</strong> of water,
            one under the Moon and one on the opposite side.
          </p>
          <p>
            The Earth turns once a day beneath these bulges, so a coast passes through two high
            waters and two low waters. Because the Moon moves on in its orbit meanwhile, the Earth
            needs 24 hours and 50 minutes to bring a place back under the Moon. From one high water to
            the next is therefore about <strong>12 hours 25 minutes</strong>.
          </p>

          <h2>The Sun&apos;s share</h2>
          <p>
            The Sun pulls on the Earth far harder than the Moon does, but tides come from the
            <em> difference</em> of the pull across the Earth, and that difference falls off with the
            cube of the distance. The Sun is so far away that its tide is a little less than half the
            Moon&apos;s: about 46 %.
          </p>
          <ul>
            <li>At New Moon and Full Moon, Sun, Earth and Moon stand in a line. The two tides add up: <strong>spring tides</strong>, with high high waters and low low waters. (The word has nothing to do with the season.)</li>
            <li>At first and last quarter the Moon stands at a right angle to the Sun. The Sun&apos;s tide partly fills the Moon&apos;s low water: <strong>neap tides</strong>, with a small range.</li>
          </ul>
          <div className="formula">
            spring range : neap range ≈ (1 + 0.46) : (1 − 0.46) ≈ 2.7 : 1
          </div>

          <div className="callout note">
            <span className="co-title">Where the model stops</span>
            <p>
              The two smooth bulges are what an ocean covering the whole Earth would form if it could
              follow the Moon at once: the <strong>equilibrium tide</strong>, less than a metre high.
              Real oceans are broken up by continents and slosh in their basins. That is why the tide
              ranges from a few centimetres in some seas to more than ten metres in a few bays, why
              high water can come hours after the Moon has passed, and why some coasts have only one
              tide a day. The rhythm of spring and neap, however, is the same everywhere.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Two Bulges and a Coast",
        intro: (
          <>
            <p>
              The left panel shows the Earth from above its pole with the bulges enormously
              exaggerated. The right one shows the water level at one coast for two days, and the
              daily range through a month. Our coast has a Moon tide of one metre either way; the
              model is the equilibrium tide.
            </p>
            <ul>
              <li>Move the time of day through 24 hours. How many high waters pass the coast?</li>
              <li>Compare New Moon, first quarter and Full Moon. Read the range each time and form the ratio.</li>
              <li>At first quarter, look at the shape of the water on the left. Where is the Sun&apos;s bulge working against the Moon&apos;s?</li>
              <li>How many days pass from one spring tide to the next?</li>
            </ul>
          </>
        ),
        Component: TidesLab,
      },
      quiz: [
        {
          q: "Why are there two tidal bulges and not one?",
          choices: [
            "Because the Moon pulls the near side harder and the far side less than the Earth's centre",
            "Because the Sun makes the second one",
            "Because the Earth's rotation flings the water outwards on the side that faces away from the Moon",
            "Because the Moon circles the Earth twice a day",
          ],
          answer: 0,
          explain: "Tides come from the difference in pull across the Earth, which stretches it along the line to the Moon.",
        },
        {
          q: "About how long is it from one high water to the next?",
          choices: ["6 hours", "24 hours", "12 hours 25 minutes", "29.5 days"],
          answer: 2,
          explain: "A place comes back under the Moon after 24 h 50 min, and passes two bulges in that time.",
        },
        {
          q: "When do spring tides occur?",
          choices: [
            "Only in March and April",
            "At first and last quarter",
            "When the Moon is highest in the sky",
            "At New Moon and Full Moon",
          ],
          answer: 3,
          explain: "With Sun, Earth and Moon in a line the two tides add up. That happens twice a month.",
        },
        {
          q: "The Sun pulls on the Earth much harder than the Moon. Why is its tide smaller?",
          choices: [
            "Because the Sun is made of gas",
            "Because tides depend on the difference in pull across the Earth, which is small for a very distant body",
            "Because sunlight pushes the water back",
            "Because the Sun is on the other side of the Earth at night and so pulls on the water for only half of each day",
          ],
          answer: 1,
          explain: "The tidal effect falls with the cube of the distance; the Sun's is about 46 % of the Moon's.",
        },
        {
          q: "Why can the real tide on a coast differ so much from the simple two-bulge picture?",
          choices: [
            "Because the Moon's pull changes from one day to the next entirely at random",
            "Because salt water is heavier than fresh water",
            "Because continents and the shapes of ocean basins make the water slosh",
            "Because tides are caused by the wind",
          ],
          answer: 2,
          explain: "The equilibrium tide is the driving rhythm; the basins decide the height and the timing.",
        },
      ],
    },
  ],
};

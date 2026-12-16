import type { UnitModule } from "./types";
import { ArmillaryLab, FoucaultLab, ZodiacLab } from "@/zenith/components/labs/labs-unit0";

export const unit0: UnitModule = {
  unit: {
    id: "u0",
    num: 0,
    title: "Arrival and the Rotunda",
    blurb:
      "The tour begins on the front lawn, under a monument to six astronomers, and goes in through the doors to the central rotunda: a pendulum that shows the Earth turning, and a painted ceiling that leads to the zodiac. Three simulations: an armillary sphere, the pendulum and the Sun's path through the constellations.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "the-building-on-the-hill",
      unitId: "u0",
      title: "The Building on the Hill",
      subtitle:
        "Why a public observatory stands above Los Angeles, the Astronomers Monument on its lawn, and the armillary sphere on top of it: a model of the sky you can turn yourself.",
      seeAlso: [
        { course: "orbit", slug: "celestial-sphere", label: { en: "Orbit: The Celestial Sphere", de: "Orbit: Die Himmelskugel" } },
      ],
      Theory: () => (
        <>
          <div className="callout note">
            <span className="co-title">An unofficial tour</span>
            <p>
              Zenith Academy is an independent learning course. It is not affiliated with or endorsed
              by Griffith Observatory, the City of Los Angeles or the Griffith Observatory Foundation.
              What it says about the building comes from encyclopedia articles, every drawing is our
              own schematic, and every “exhibit” here is our own simulation of the idea, not a copy of
              the real object. If you plan a visit, check the observatory&apos;s own website first.
            </p>
          </div>

          <h2>You are standing on the front lawn</h2>
          <p>
            The observatory sits on the south-facing slope of Mount Hollywood in Griffith Park, above
            the Los Angeles basin. Below the hill lies the city; in front of you is a building with three
            domes, a large one in the middle and a smaller one at each end. Between you and the doors
            stands a tall concrete monument.
          </p>

          <h2>An observatory for everyone</h2>
          <p>
            In 1896 Griffith J. Griffith gave the City of Los Angeles the land that became Griffith
            Park, and in his will he left money for an observatory, an exhibit hall and a planetarium
            on it. His idea ran against the habit of the time, which put observatories on remote
            mountains for scientists only: this one was to make astronomy accessible to the public.
            The building opened on 14 May 1935, and in keeping with his will admission to it has been
            free ever since. From 2002 to 2006 it was closed, restored and enlarged underground; the
            lower level you will reach at the end of this tour dates from then.
          </p>

          <h2>Six astronomers and a sphere of rings</h2>
          <p>
            The <strong>Astronomers Monument</strong> was finished in 1934, about half a year before the building opened, as a public art project of the New Deal. Six local artists worked on it, and it
            honours six astronomers: <strong>Hipparchus</strong>, who catalogued the stars and found
            that the sky&apos;s grid slowly shifts; <strong>Copernicus</strong>, who put the Sun at the
            centre; <strong>Galileo</strong>, who turned a telescope to the sky; <strong>Kepler</strong>,
            who found the true shape of orbits; <strong>Newton</strong>, who explained them with
            gravity; and <strong>Herschel</strong>, who discovered Uranus and mapped the Milky Way.
            On top sits an <strong>armillary sphere</strong> (the original was concrete; a bronze one
            replaced it in 1991).
          </p>

          <h2>What an armillary sphere shows</h2>
          <p>
            An armillary sphere is a model of the sky made of rings (Latin <em>armilla</em>, a
            bracelet). You imagine yourself at the centre. The rings are the great circles astronomers
            use to find their way:
          </p>
          <ul>
            <li>the <strong>horizon</strong>, where the sky meets the ground;</li>
            <li>the <strong>meridian</strong>, from north through the point overhead (the <strong>zenith</strong>) to south;</li>
            <li>the <strong>celestial equator</strong>, the circle in the sky above the Earth&apos;s equator;</li>
            <li>the <strong>polar axis</strong>, about which the whole sky seems to turn once a day;</li>
            <li>the <strong>ecliptic</strong>, the Sun&apos;s yearly path among the stars, tilted 23.4° against the equator.</li>
          </ul>
          <p>
            Two of these depend on where you stand. The celestial pole stands above the horizon by an
            angle equal to your latitude, and the celestial equator crosses the meridian at 90° minus
            your latitude.
          </p>
          <div className="formula">
            height of the pole = latitude
            <span className="note">at Los Angeles, latitude 34° north, the pole is 34° above the northern horizon</span>
          </div>
          <p>
            Everything else in this course rests on that picture: the paths of the Sun and the stars,
            the seasons, the mount of a telescope and the machinery of a planetarium are all this
            sphere in another form.
          </p>
        </>
      ),
      lab: {
        title: "Turn the Armillary Sphere",
        intro: (
          <>
            <p>
              This is our own model of an armillary sphere, not a copy of the one on the monument. On
              the left you see it from outside; drag sideways (or use the slider) to walk around it.
              On the right is a cut along the meridian.
            </p>
            <ul>
              <li>Set the latitude to 34° and read the height of the pole. Then try the equator and the North Pole. What happens to the celestial equator each time?</li>
              <li>Turn the sphere through 24 hours of sidereal time. Which rings move and which stay?</li>
              <li>Move the date from June to December. How does the Sun&apos;s height at noon change, and between which two dashed lines does it stay?</li>
              <li>Go to Sydney. Which pole is above the horizon now, and in which direction is the Sun at noon?</li>
            </ul>
          </>
        ),
        Component: ArmillaryLab,
      },
      quiz: [
        {
          q: "What was unusual about the plan for this observatory when it was made?",
          choices: [
            "It was to be the largest telescope in the world",
            "It was meant for the public rather than for scientists only",
            "It was to be built without any telescope at all",
            "It was placed on a remote mountain, far from any town and closed to visitors",
          ],
          answer: 1,
          explain: "The benefactor wanted astronomy made accessible to everyone, at a time when observatories were built on remote mountains for researchers.",
        },
        {
          q: "At latitude 52° north, how high does the north celestial pole stand above the horizon?",
          choices: ["38°", "90°", "23.4°", "52°"],
          answer: 3,
          explain: "The height of the pole equals the latitude of the observer.",
        },
        {
          q: "Which ring of an armillary sphere marks the Sun's yearly path among the stars?",
          choices: ["The ecliptic", "The meridian", "The horizon", "The celestial equator"],
          answer: 0,
          explain: "The ecliptic is the Sun's path through the year. It is tilted 23.4° against the celestial equator.",
        },
        {
          q: "At the Earth's equator, where is the celestial equator in the sky?",
          choices: [
            "It lies along the horizon",
            "It cannot be seen from there",
            "It passes through the zenith, from east to west",
            "It circles the celestial pole at a constant height of 23.4°",
          ],
          answer: 2,
          explain: "At latitude 0° the celestial equator crosses the meridian at 90° − 0° = 90°, straight overhead.",
        },
        {
          q: "Which of the six astronomers on the monument explained the orbits of the planets with gravity?",
          choices: ["Hipparchus", "Newton", "Herschel", "Copernicus"],
          answer: 1,
          explain: "Kepler described the shape of the orbits; Newton showed that gravity accounts for them.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "foucault-pendulum",
      unitId: "u0",
      title: "The Foucault Pendulum",
      subtitle:
        "A heavy ball on a long wire keeps swinging the way it started while the Earth turns beneath it. How fast the floor turns depends on your latitude, and you can work it out.",
      buildsOn: ["the-building-on-the-hill"],
      seeAlso: [
        { course: "nimbus", slug: "coriolis", label: { en: "Nimbus: The Coriolis Effect", de: "Nimbus: Der Coriolis-Effekt" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing at the rail in the rotunda</h2>
          <p>
            Inside, you come into a round hall under painted walls, where a pendulum swings slowly to and fro. It was the first
            exhibit visitors met when the building opened in 1935, and it is there for one purpose: to
            show that the Earth rotates.
          </p>

          <h2>The experiment of 1851</h2>
          <p>
            In 1851 the French physicist Léon Foucault hung a 28-kilogram ball on a wire 67 metres
            long from the dome of the Panthéon in Paris. As the hours passed, the line along which the
            ball swung turned slowly against the floor. Nothing was pushing it sideways. It was the
            first simple, direct evidence that the Earth turns, visible to anyone in the room.
          </p>

          <h2>Why the swing turns against the floor</h2>
          <p>
            Imagine the pendulum at the North Pole. Once it swings, nothing acts on it but gravity and
            the pull of the wire, and both lie in the plane of the swing. So the plane stays fixed
            against the stars, and the Earth turns underneath it once in a sidereal day (23 h 56 min).
            To someone standing on the floor it is the swing that seems to turn, clockwise, a full
            circle in a day.
          </p>
          <p>
            At the equator the floor does not turn about the vertical at all; it is only carried along
            sideways. The pendulum&apos;s plane keeps its direction against the floor for ever. In
            between, only part of the Earth&apos;s rotation is a turning of the floor about the
            vertical. That part is the sine of the latitude.
          </p>
          <div className="formula">
            turn of the swing plane = 360° × sin(latitude) per sidereal day
            <span className="note">clockwise seen from above in the northern hemisphere, anticlockwise in the southern</span>
          </div>
          <p>
            Los Angeles lies at latitude 34.1° north, and sin 34.1° = 0.561. In one sidereal day the
            plane therefore turns 360° × 0.561 = 202°, which is about 8.4° an hour. A full circle
            takes 23.93 h ÷ 0.561, close to <strong>42.7 hours</strong>.
          </p>

          <h2>The pegs</h2>
          <p>
            Eight degrees an hour is too slow to watch. Some museums make it visible with a ring of small
            pegs around the pendulum: as the plane creeps round, the ball reaches the next peg and knocks it
            over. The row of fallen pegs is a record of how far the building has turned.
          </p>
          <div className="callout note">
            <span className="co-title">What a real pendulum needs</span>
            <p>
              Air drag would stop any pendulum within hours, so many museum pendulums get a small magnetic push in step with each swing; others are simply restarted from time to time. The wire must be free to swing in every direction alike and
              the start must be clean, without a sideways shove: a pendulum that swings in a narrow
              ellipse turns by itself for reasons that have nothing to do with the Earth. Our model
              leaves these troubles out and shows the ideal result.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Let the Earth Turn Under the Pendulum",
        intro: (
          <>
            <p>
              Our model pendulum swings over a floor with 48 pegs. The to-and-fro of the ball is drawn
              at a pace you can watch; the clock for the turning of the swing plane runs in time lapse.
              The rule in the model is the exact one for small swings.
            </p>
            <ul>
              <li>Start at Los Angeles and let it swing. How many degrees has the plane turned after 12 hours? After how long are all pegs down?</li>
              <li>Go to the North Pole. How long does a full turn take there, and why is it not exactly 24 hours?</li>
              <li>Try the equator. What do the pegs do?</li>
              <li>Compare Los Angeles with Sydney, which is almost as far south as Los Angeles is north.</li>
            </ul>
          </>
        ),
        Component: FoucaultLab,
      },
      quiz: [
        {
          q: "What does a Foucault pendulum demonstrate?",
          choices: [
            "That the Earth moves around the Sun",
            "That gravity is weaker at the equator",
            "That the Earth rotates on its axis",
            "That the Moon pulls on the oceans",
          ],
          answer: 2,
          explain: "The plane of the swing keeps its direction while the floor turns with the Earth.",
        },
        {
          q: "Where on Earth does the swing plane of a Foucault pendulum not turn against the floor at all?",
          choices: ["At the equator", "At the North Pole", "At latitude 45°", "On the prime meridian"],
          answer: 0,
          explain: "sin 0° = 0: at the equator the floor does not rotate about the vertical.",
        },
        {
          q: "At the North Pole the swing plane makes a full turn in one sidereal day. Why does the same turn take longer in Los Angeles?",
          choices: [
            "Because the wire is shorter there",
            "Because the Earth itself spins more slowly at that latitude than it does at the poles",
            "Because the air is denser near sea level",
            "Because only part of the Earth's rotation turns the floor about the vertical there",
          ],
          answer: 3,
          explain: "The share is sin(latitude): 0.56 for Los Angeles, so a full turn takes about 42.7 hours.",
        },
        {
          q: "Seen from above, which way does the swing plane turn in the southern hemisphere?",
          choices: ["Clockwise", "Anticlockwise", "It does not turn", "It changes direction each day"],
          answer: 1,
          explain: "The sine of a southern latitude is negative: the turn is the other way round from the north.",
        },
        {
          q: "Why do some museums put a ring of pegs around the pendulum?",
          choices: [
            "The pegs keep the ball from swinging too far",
            "The pegs give the ball a push at each swing",
            "The falling pegs make the slow turn visible",
            "The pegs measure how heavy the ball is",
          ],
          answer: 2,
          explain: "A few degrees an hour cannot be seen directly; a peg that falls every few minutes can.",
        },
      ],
      problems: [
        {
          prompt: "A Foucault pendulum hangs at latitude 30° north. By how many degrees does its swing plane turn in one sidereal day?",
          answer: 180,
          unit: "°",
          hint: "360° × sin(latitude); sin 30° = 0.5.",
          explain: "360° × 0.5 = 180° per sidereal day.",
        },
        {
          prompt: "How many hours does the swing plane of that pendulum (latitude 30°) need for a full turn? Take the sidereal day as 23.93 h.",
          answer: 47.86,
          unit: "h",
          hint: "Divide the sidereal day by sin(latitude).",
          explain: "23.93 h ÷ 0.5 = 47.86 h, nearly two days.",
        },
        {
          prompt: "In Los Angeles (sin 34.1° = 0.561) the plane turns 360° × 0.561 in 23.93 hours. How many degrees is that per hour?",
          answer: 8.44,
          unit: "°/h",
          hint: "First 360 × 0.561, then divide by 23.93.",
          explain: "360° × 0.561 = 202°; 202° ÷ 23.93 h = 8.44° per hour.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "the-rotunda-ceiling",
      unitId: "u0",
      title: "The Rotunda Ceiling and the Zodiac",
      subtitle:
        "Painted skies carry the oldest sky knowledge: constellations, the planets' names and the zodiac. Find out which constellation the Sun really stands in on your birthday, and why it is not your star sign.",
      buildsOn: ["the-building-on-the-hill"],
      seeAlso: [
        { course: "orbit", slug: "seasons", label: { en: "Orbit: The Seasons", de: "Orbit: Die Jahreszeiten" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing under the dome of the rotunda, looking up</h2>
          <p>
            The ceiling and the upper walls of the central rotunda carry murals by the painter Hugo
            Ballin, which have since been restored. A list of his works names a
            mural here as <em>The March of Science Through the Ages</em>. This course does not
            describe or reproduce the paintings. It takes up the question such a ceiling raises: what
            did people see in the sky before there were telescopes, and how much of it is still in
            use? (The rotunda also holds a small exhibit about Griffith J. Griffith, whose gift you
            met on the lawn.)
          </p>

          <h2>Constellations: a map made of stories</h2>
          <p>
            A <strong>constellation</strong> began as a figure drawn through bright stars, a hunter, a
            bear, a scorpion, with a story attached so that it could be remembered. The stars of one
            figure are mostly not neighbours in space; they only lie in the same direction. Today the
            word means something more sober: astronomers have divided the whole sky into 88 regions
            with fixed borders, and every star belongs to exactly one of them. The old figures survive
            as names of these regions.
          </p>

          <h2>Wanderers named after gods</h2>
          <p>
            Five points of light move among the fixed stars and never twinkle much: Mercury, Venus,
            Mars, Jupiter and Saturn. The Greeks called them <em>planetes</em>, wanderers, and the
            names we use are those of Roman gods. With the Sun and the Moon they made seven moving
            lights, and the seven days of the week are named after them in many languages.
          </p>

          <h2>The zodiac</h2>
          <p>
            Sun, Moon and planets all keep close to one circle in the sky, the <strong>ecliptic</strong>.
            The constellations along it form the <strong>zodiac</strong>. Seen from the moving Earth,
            the Sun appears to pass through them once a year: we cannot see the stars behind it by
            day, but we know where it is.
          </p>
          <p>
            Around 400 BC Babylonian astronomers divided the ecliptic into twelve equal <strong>signs</strong> of 30° each and named them after constellations along it. In the form in use today the signs are counted from the point where the Sun stands at the March equinox. The signs are a ruler, and they
            are still the ruler of astrology.
          </p>

          <h2>Why your sign is not your constellation</h2>
          <p>
            Two things have come between the signs and the stars. First, the real constellations are
            of very unequal size, and the ecliptic crosses thirteen of them: between Scorpius and
            Sagittarius it runs through <strong>Ophiuchus</strong>, the serpent bearer. Second, the
            Earth&apos;s axis slowly swings round like that of a spinning top, one circle in about
            25,800 years. This <strong>precession</strong>, discovered by Hipparchus, makes the equinox
            point slide backwards along the ecliptic by 1° in about 72 years. Since the signs are
            counted from the equinox, they have slid about 30° against the stars since antiquity:
            almost one whole sign.
          </p>
          <div className="callout note">
            <span className="co-title">Astronomy and astrology</span>
            <p>
              Astrology claims that the positions of Sun and planets at birth shape a person&apos;s
              character and future. Careful tests have found no such effect. The zodiac itself is
              sound astronomy: it is simply the band of sky in which the planets are always found.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Sun Along the Zodiac",
        intro: (
          <>
            <p>
              The outer ring holds the thirteen constellations the ecliptic crosses, the inner ring the
              twelve signs, counted from the spring equinox (the arrow). The line from the Earth
              through the Sun shows where the Sun appears. The rings are labelled with the first three
              letters of the Latin names (Oph for Ophiuchus, Sag for Sagittarius); the readouts give
              the full name with that abbreviation after it. The borders of the constellations are
              rounded to a degree, so a date at a border can be off by a day or two.
            </p>
            <ul>
              <li>Set your birthday. Do the sign and the constellation agree?</li>
              <li>Find the dates on which the Sun is in Ophiuchus. How many days is that, compared with Scorpius?</li>
              <li>Jump to the time of Hipparchus. Where does the arrow of the spring equinox point then, and where today?</li>
              <li>Move the year forward to 4000. In which constellation will the Sun stand at the March equinox?</li>
            </ul>
          </>
        ),
        Component: ZodiacLab,
      },
      quiz: [
        {
          q: "What does the word “constellation” mean in astronomy today?",
          choices: [
            "A group of stars that were born together",
            "One of 88 regions of the sky with fixed borders",
            "Any pattern of stars a person can make out",
            "A group of stars that lie close together in space",
          ],
          answer: 1,
          explain: "The sky is divided into 88 regions. The stars of a figure are usually at very different distances.",
        },
        {
          q: "Why are the Sun, the Moon and the planets always found within the zodiac?",
          choices: [
            "Because the zodiac constellations happen to contain the brightest stars in the whole sky",
            "Because the zodiac lies along the celestial equator",
            "Because the zodiac constellations are the nearest to the Earth",
            "Because the planets orbit the Sun in nearly the same plane as the Earth does",
          ],
          answer: 3,
          explain: "Seen from within that plane, everything in it appears along one circle: the ecliptic.",
        },
        {
          q: "What is precession?",
          choices: [
            "The slow swing of the Earth's axis, one circle in about 25,800 years",
            "The yearly motion of the Earth around the Sun",
            "The daily turning of the sky around the pole",
            "The backward loop that a planet sometimes makes among the stars for a few weeks",
          ],
          answer: 0,
          explain: "The axis swings like that of a spinning top, and the equinox point slides along the ecliptic.",
        },
        {
          q: "Through how many constellations does the ecliptic pass, by today's borders?",
          choices: ["Seven", "Twelve", "Thirteen", "Eighty-eight"],
          answer: 2,
          explain: "The twelve of the classical zodiac and Ophiuchus, between Scorpius and Sagittarius.",
        },
        {
          q: "The signs of the zodiac are counted from the March equinox point. What has happened to them over two thousand years?",
          choices: [
            "They have grown wider",
            "They have slid by almost a whole sign against the stars",
            "They have stayed exactly on their constellations, as they always will",
            "They have moved north of the ecliptic",
          ],
          answer: 1,
          explain: "Precession moves the equinox by 1° in about 72 years, close to 30° in two thousand.",
        },
      ],
    },
  ],
};

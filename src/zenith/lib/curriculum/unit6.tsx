import type { UnitModule } from "./types";
import { BigPictureLab, ObservingLab, ScaleLab, SeismographLab } from "@/zenith/components/labs/labs-unit6";

export const unit6: UnitModule = {
  unit: {
    id: "u6",
    num: 6,
    title: "Depths of Space",
    track: "advanced",
    blurb:
      "The lowest level of the building is its largest hall. Models of the planets line the hall, a single photograph full of galaxies covers the north wall, and a small room listens to the ground. The tour ends with a plan for a night under the real sky.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "planets-to-scale",
      unitId: "u6",
      title: "Planets to Scale",
      subtitle:
        "Shrink the Sun to the size of a room and the planets become balls you can carry, but they belong kilometres apart. Sizes, distances, and what a bathroom scale would show on each world.",
      buildsOn: ["the-building-on-the-hill"],
      seeAlso: [
        { course: "orbit", slug: "solar-system-scale", label: { en: "Orbit: The Scale of the Solar System", de: "Orbit: Der Maßstab des Sonnensystems" } },
        { course: "orbit", slug: "planets", label: { en: "Orbit: Rocky Worlds and Giants", de: "Orbit: Gesteinswelten und Riesen" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing at the bottom of the building</h2>
          <p>
            The Gunther Depths of Space Hall is the lower level of the observatory. Along it are scale models of the planets, Pluto among them. Their sizes are set against a Sun as large as one of the building&apos;s theatres: its diameter stands for the Sun&apos;s. Below each model
            are facts about the planet and a scale that shows what you would weigh there.
          </p>
          <p>
            Outside, a second model is set into the pavement in front of the building. There the
            scale is 1 : 105 billion: the Sun is 1.3 cm across, the Earth a grain of 0.12 mm at a
            distance of 1.42 m, and Pluto lies 56 m away.
          </p>

          <h2>Why two models?</h2>
          <p>
            Because no single one works. The Sun is 109 times as wide as the Earth, and the distance
            between them is 107 times the width of the Sun. If the Sun is a ball 1 m across, the
            Earth is a pea of 9 mm, a good 100 m away; Jupiter is an orange of 10 cm at 560 m, and
            Neptune a plum 3.2 km away. A model in which you can see the planets cannot show their
            distances in a room, and a model that fits the distances into a room turns the planets
            into dust. The Solar System is almost entirely empty space.
          </p>
          <div className="formula">
            model size = real size × (model Sun ÷ real Sun)
            <span className="note">real Sun: 1,391,400 km across. Distance Sun–Earth: 149.6 million km, one astronomical unit (AU).</span>
          </div>

          <h2>Two families and the rest</h2>
          <p>
            Mercury, Venus, Earth and Mars are small and made of rock and metal. Jupiter and Saturn
            are giants of hydrogen and helium, Uranus and Neptune somewhat smaller giants rich in
            water, ammonia and methane. Pluto is smaller than our Moon. Since 2006 it has counted as
            a <strong>dwarf planet</strong>, one of many icy bodies beyond Neptune.
          </p>

          <h2>What you would weigh</h2>
          <p>
            Your mass, the amount of matter in you, is the same everywhere. Your
            <strong> weight</strong> is the force with which a world pulls on that mass, and it
            depends on the world&apos;s mass and radius.
          </p>
          <div className="formula">
            weight there = weight on Earth × (gravity there ÷ 9.81 m/s²)
          </div>
          <p>
            A bathroom scale measures force but is labelled in kilograms for the Earth. On Mars
            (3.71 m/s²) it would show 38 % of the usual figure, on the Moon a sixth. Saturn is a
            surprise: 95 times the Earth&apos;s mass, but so large that the pull at its cloud tops is
            only a little stronger than at home. The giant planets have no solid ground. For them
            the value is given at the level where the air pressure is 1 bar, as at sea level on
            Earth.
          </p>
        </>
      ),
      lab: {
        title: "A Solar System That Fits",
        intro: (
          <>
            <p>
              Pick the size of your model Sun. The left panel shows the planets against the edge of
              the Sun, all to one scale of size; the right one shows their distances along a road. The
              smallest setting is the pavement model, 1.32 cm.
            </p>
            <ul>
              <li>With a Sun of 1 m: how big is the Earth, how far away is it, and where is Neptune?</li>
              <li>How large may the Sun be if Pluto is to fit into a 56 m forecourt?</li>
              <li>How long does sunlight take to reach each world?</li>
              <li>Enter your mass. On which worlds would the scale show more than on Earth?</li>
            </ul>
          </>
        ),
        Component: ScaleLab,
      },
      quiz: [
        {
          q: "About how many Earths fit side by side across the Sun?",
          choices: ["11", "1,000", "109", "12"],
          answer: 2,
          explain: "The Sun's diameter is 109 times the Earth's.",
        },
        {
          q: "Why do models of the Solar System usually use one scale for sizes and another for distances?",
          choices: [
            "Because the distances are so much larger than the bodies",
            "Because the distances between the planets are not known well enough",
            "Because the planets change size",
            "Because of a rule among museums",
          ],
          answer: 0,
          explain: "With a 1 m Sun the Earth is a pea 100 m away. Nothing visible fits into one room at one scale.",
        },
        {
          q: "What is the difference between mass and weight?",
          choices: [
            "There is none",
            "Mass is what a scale shows in the air, and weight is what the same scale shows in a vacuum",
            "Weight is the amount of matter, mass the force",
            "Mass is the amount of matter; weight is the force with which a world pulls on it",
          ],
          answer: 3,
          explain: "Mass stays the same everywhere; weight changes with the local gravity.",
        },
        {
          q: "A scale shows 60 kg on Earth. What would it show on Mars (gravity 3.71 m/s² against 9.81 m/s²)?",
          choices: ["60 kg", "About 23 kg", "About 159 kg", "About 10 kg"],
          answer: 1,
          explain: "60 × 3.71 ÷ 9.81 ≈ 22.7.",
        },
        {
          q: "Jupiter has no solid surface. For which level is its 'surface gravity' given?",
          choices: [
            "For its centre",
            "For the orbit of its innermost moon",
            "For the level where the pressure is 1 bar",
            "For the summit of its highest known mountain",
          ],
          answer: 2,
          explain: "By convention the level of 1 bar, the air pressure at sea level on Earth.",
        },
      ],
      problems: [
        {
          prompt: "In a model the Sun is 1 m across (real: 1,391,400 km). How large is the Earth (real: 12,742 km), in millimetres?",
          answer: 9.16,
          unit: "mm",
          hint: "12,742 ÷ 1,391,400 of a metre.",
          explain: "12,742 / 1,391,400 = 0.00916 m = 9.16 mm.",
        },
        {
          prompt: "In the same model, how far from the Sun is the Earth (real: 149.6 million km), in metres?",
          answer: 107.5,
          unit: "m",
          hint: "149,600,000 ÷ 1,391,400.",
          explain: "149.6 million / 1.3914 million = 107.5 m.",
        },
        {
          prompt: "At a scale of 1 : 105 billion Pluto lies 56 m from the Sun. How far is that in reality, in billions of kilometres?",
          answer: 5.88,
          unit: "billion km",
          hint: "56 m × 105 billion, then convert metres to kilometres.",
          explain: "56 × 105 × 10⁹ m = 5.88 × 10¹² m = 5.88 billion km.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "the-big-picture",
      unitId: "u6",
      title: "The Big Picture",
      subtitle:
        "One wall, one photograph, and in it more galaxies than anyone can count by eye, from a patch of sky you can cover with a finger. What an angle on the sky is, and what a deep exposure brings out.",
      buildsOn: ["telescopes", "planets-to-scale"],
      seeAlso: [
        { course: "orbit", slug: "milky-way", label: { en: "Orbit: The Milky Way", de: "Orbit: Die Milchstraße" } },
        { course: "orbit", slug: "expanding-universe", label: { en: "Orbit: The Expanding Universe", de: "Orbit: Das expandierende Universum" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing in front of the north wall</h2>
          <p>
            The north wall of the hall is a single photograph, about 150 feet wide and 20 feet high
            (46 m by 6 m). It shows part of the Virgo Cluster of galaxies, at a scale of a tenth of a
            degree of sky per foot of wall. It was taken on eleven nights with the Samuel Oschin
            telescope on Palomar Mountain, a wide-field camera telescope with an aperture of 48
            inches. On a bench in the hall sits a bronze Albert Einstein and holds up a finger about
            a foot in front of his eyes: that is how little sky the whole wall covers.
          </p>
          <div className="callout note">
            <span className="co-title">Our picture is a stand-in</span>
            <p>
              The photograph belongs to its makers, and we do not show it. The lab below draws a
              <strong> generated</strong> field with invented galaxies and stars, in the same format
              of 15° by 2°. It can teach how such a picture is read. It is not a map of the Virgo
              Cluster.
            </p>
          </div>

          <h2>Sizes in the sky are angles</h2>
          <p>
            In the sky we measure not lengths but angles. The Full Moon is half a degree across. A
            finger at arm&apos;s length covers about one degree, a fist about ten. Small angles are
            divided further: one degree has 60 arcminutes, one arcminute 60 arcseconds.
          </p>
          <div className="formula">
            angle in degrees ≈ 57.3 × size ÷ distance
            <span className="note">a finger 1.5 cm wide at 60 cm: 57.3 × 1.5 ÷ 60 ≈ 1.4°</span>
          </div>
          <p>
            The wall shows 150 × 0.1° = 15° of sky in width and 2° in height, 30 square degrees. The
            whole sky has about 41,253 square degrees. The picture is less than a thousandth of it.
          </p>

          <h2>What is in a deep picture</h2>
          <ul>
            <li><strong>Foreground stars</strong> of our own Milky Way: sharp points, a few hundred to a few thousand light-years away.</li>
            <li><strong>Galaxies</strong>: each a system of its own with billions of stars. They come as <strong>ellipticals</strong>, smooth and round to oval, and as <strong>spirals</strong>, flat discs with arms, which look like anything from a circle to a line depending on how we see them. Faint and distant ones are mere specks, hard to tell from stars.</li>
          </ul>
          <p>
            The Virgo Cluster is the nearest large cluster of galaxies, with well over a thousand
            members held together by gravity at a distance of roughly 54 million light-years. The light on the wall set out some twelve million years after the dinosaurs died out. Behind the cluster,
            far more distant galaxies show through.
          </p>

          <h2>Why eleven nights?</h2>
          <p>
            A faint galaxy sends only a trickle of light. The longer the exposure and the larger the
            aperture, the more of it is collected and the fainter the things that rise above the
            glow of the night sky. And a wide strip of sky has to be put together from many fields.
            The telescopes on the mezzanine across the hall are for the last step: looking at the
            wall as astronomers look at the sky, picking out galaxies that the naked eye sees as
            dots.
          </p>
        </>
      ),
      lab: {
        title: "A Wall Full of Galaxies",
        intro: (
          <>
            <p>
              On the left is the whole generated strip, 15° by 2°, with a window marked on it. On the
              right the window is enlarged, as if you had raised a telescope to the wall.
            </p>
            <ul>
              <li>Start with the widest window. What can you say about the dots?</li>
              <li>Narrow the window. From which width on can you tell galaxies from stars, and spirals from ellipticals?</li>
              <li>Move along the wall. Is the field the same everywhere? Where do galaxies crowd together?</li>
              <li>Count the galaxies in a window of 1° and estimate the number for the whole wall.</li>
            </ul>
          </>
        ),
        Component: BigPictureLab,
      },
      quiz: [
        {
          q: "How are sizes in the sky measured?",
          choices: ["In kilometres", "In angles", "In light-years", "In kilograms"],
          answer: 1,
          explain: "We see only directions. The Full Moon, for example, is half a degree across.",
        },
        {
          q: "A wall shows the sky at 0.1° per foot and is 150 feet wide. How much sky does it span?",
          choices: ["1.5°", "150°", "0.1°", "15°"],
          answer: 3,
          explain: "150 × 0.1° = 15°.",
        },
        {
          q: "What is a galaxy?",
          choices: [
            "A system of billions of stars held together by gravity",
            "A star with planets",
            "A glowing cloud of gas in the upper atmosphere of the Earth",
            "A very bright single star",
          ],
          answer: 0,
          explain: "Our Milky Way is one; the Virgo Cluster contains well over a thousand.",
        },
        {
          q: "In a deep photograph of the sky there are sharp points and small fuzzy patches. What are the sharp points most likely to be?",
          choices: [
            "Distant galaxies",
            "Planets of the Solar System caught in the picture",
            "Stars of our own Milky Way in the foreground",
            "Faults in the camera",
          ],
          answer: 2,
          explain: "Stars are so small in angle that they stay points. Galaxies show a size and a shape.",
        },
        {
          q: "Why does a picture of faint galaxies need a long exposure?",
          choices: [
            "Because galaxies move quickly",
            "Because so little light arrives that it must be collected over a long time",
            "Because the telescope has to warm up",
            "Because the galaxies are only visible for a few minutes around midnight each night",
          ],
          answer: 1,
          explain: "More time and more aperture mean more light collected, and fainter objects stand out from the sky's glow.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "the-ground-beneath",
      unitId: "u6",
      title: "The Ground Beneath",
      subtitle:
        "In a small room under the model of the Earth, pens write down how the ground moves. How a hanging mass can measure the shaking of everything around it, and how two kinds of wave give the distance to an earthquake.",
      buildsOn: ["foucault-pendulum"],
      seeAlso: [
        { course: "strata", slug: "earthquakes", label: { en: "Strata: Earthquakes", de: "Strata: Erdbeben" } },
        { course: "strata", slug: "earth-layers", label: { en: "Strata: Earth's Layers", de: "Strata: Der Aufbau der Erde" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing in a small room under the Earth</h2>
          <p>
            Beneath the model of the Earth in the big hall there is a small room. It holds a large
            globe of the Earth, the planetarium&apos;s older Zeiss projector, and a set of seismograph
            drums. One of them records the movement of the room itself, caused by the people in it.
            The others are connected to instruments on the bedrock and show real earthquakes. Los Angeles lies in earthquake country, so this is a planet being observed, too.
          </p>

          <h2>How to measure a shaking ground</h2>
          <p>
            Whoever wants to measure the movement of the ground has a problem: the ruler moves
            along. The way out is <strong>inertia</strong>. A heavy mass hung on a soft spring or as
            a pendulum tends to stay where it is when its frame is jerked. A pen on the mass writes
            on a drum fixed to the frame, and so records the movement of the ground relative to the
            mass. This is a <strong>seismometer</strong>; with the recording drum it is a
            <strong> seismograph</strong>.
          </p>
          <p>
            It works only for shaking that is faster than the mass&apos;s own swing. If the ground
            moves slowly, the mass simply follows and the pen writes nothing. For the slow waves of
            distant earthquakes, with periods of many seconds, the instrument needs a long period of
            its own. And it needs <strong>damping</strong>, or the mass would keep swinging at its
            own period long after the ground has come to rest, and write its own signature over the
            record.
          </p>

          <h2>Two waves, one distance</h2>
          <p>
            An earthquake sends two kinds of wave through the rock. <strong>P waves</strong> push
            and pull the rock along their path, like sound, and travel at about 6 km/s in the crust.
            <strong> S waves</strong> shake it sideways and are slower, about 3.5 km/s, and usually
            stronger. Both start together; the further they travel, the further the S wave falls
            behind. It is the same idea as counting the seconds between lightning and thunder.
          </p>
          <div className="formula">
            distance ≈ 8.4 km/s × (time between P and S)
            <span className="note">from 1 ÷ (1/3.5 − 1/6) = 8.4, for our rounded speeds in the crust</span>
          </div>
          <p>
            One station gives a distance and so a circle on the map. Three stations give three
            circles, which meet at one point: the epicentre.
          </p>
        </>
      ),
      lab: {
        title: "A Mass That Stays Behind",
        intro: (
          <>
            <p>
              The left panel shows our seismograph in outline; the right one the true movement of the
              ground above and the pen&apos;s record below. The instrument is a mass on a spring with
              damping, calculated step by step.
            </p>
            <ul>
              <li>Let someone jump beside it. Which own period of the mass records the jolt best?</li>
              <li>Take the distant earthquake. Read the gap between P and S and work out the distance. Then change the distance.</li>
              <li>Give the mass a short period of 0.2 s. What does the pen make of the slow S wave?</li>
              <li>Reduce the damping to its lowest value. What does the record show after the ground is quiet again?</li>
            </ul>
          </>
        ),
        Component: SeismographLab,
      },
      quiz: [
        {
          q: "What does a seismograph rely on?",
          choices: [
            "On the magnetism of the rock",
            "On the echo of sound in the ground",
            "On the heat that is set free deep in the ground by every earthquake, however small",
            "On the inertia of a suspended mass that stays behind when the ground moves",
          ],
          answer: 3,
          explain: "The frame moves with the ground, the mass lags, and the pen records the difference.",
        },
        {
          q: "Which waves from an earthquake arrive first?",
          choices: ["P waves", "S waves", "Both at the same time", "Whichever is stronger"],
          answer: 0,
          explain: "P waves travel at about 6 km/s in the crust, S waves at about 3.5 km/s.",
        },
        {
          q: "The S wave arrives 20 seconds after the P wave. About how far away was the earthquake (factor 8.4 km/s)?",
          choices: ["20 km", "70 km", "170 km", "1,700 km"],
          answer: 2,
          explain: "8.4 km/s × 20 s = 168 km.",
        },
        {
          q: "Why does a seismograph need damping?",
          choices: [
            "So that it does not get too hot",
            "So that the mass does not go on swinging at its own period after the ground has stopped",
            "So that the pen presses harder on the paper and leaves a darker line that is easier to read later",
            "So that the P waves become faster",
          ],
          answer: 1,
          explain: "Without damping the record would be dominated by the instrument's own swing.",
        },
        {
          q: "How many stations are needed to locate an epicentre from P–S gaps?",
          choices: ["One", "Two", "Three", "Ten"],
          answer: 2,
          explain: "Each gives a circle of possible places. Two circles meet in two points, the third decides.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "observing-night",
      unitId: "u6",
      title: "Project: A Night of Your Own",
      subtitle:
        "The tour ends where astronomy starts: outside, after dark. Plan an evening with the Sun's and the Moon's timetable, then go and find with your own eyes what the building has shown you.",
      buildsOn: ["the-planetarium", "moon-phases-and-eclipses", "the-zeiss-refractor"],
      seeAlso: [
        { course: "orbit", slug: "first-night-out", label: { en: "Orbit: Your First Night Out", de: "Orbit: Deine erste Nacht draußen" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing outside the building, and it is getting dark</h2>
          <p>
            The man who paid for this building wanted astronomy to be open to everyone. The best
            way to honour that needs no building at all. This project is one planned evening under
            the sky, wherever you live. You need a clear night, warm clothes, something to write
            with, and a torch covered with red foil or red paper.
          </p>

          <h2>When is it dark?</h2>
          <p>
            Not at sunset. The sky stays lit for as long as the Sun is less than 18° below the
            horizon: that is <strong>twilight</strong>. Only then is the sky as dark as it gets,
            <strong> astronomical darkness</strong>. Near the equator this takes little more than an
            hour. At middle latitudes in summer it takes much longer, and north of about 48.5° there
            are weeks around the June solstice when the Sun never gets 18° down and the night never
            becomes fully dark.
          </p>

          <h2>The Moon decides the programme</h2>
          <p>
            A bright Moon lights up the whole sky and drowns faint stars and the Milky Way. From the
            lesson on the phases you know its timetable: the Full Moon is up all night, the
            first-quarter Moon sets around midnight, the last-quarter Moon rises around midnight, and
            around New Moon the night belongs to the stars. If you want to look at the Moon itself,
            the days around first quarter are best: along the line between light and shadow the
            craters cast long shadows.
          </p>

          <h2>Your eyes are the instrument</h2>
          <p>
            In the dark the pupil opens within seconds, but the retina needs 20 to 30 minutes to
            reach its full sensitivity. One look at a phone screen or a white torch sets it back.
            Red light disturbs it least. City lights are the other limit: from a city centre you may
            see a few dozen stars, from a truly dark place about 3,000 at a time.
          </p>
          <div className="callout note">
            <span className="co-title">Going out at night</span>
            <p>
              Choose a place you know, tell someone where you are going or take someone with you, and
              stay off roads. If you are under 16, go with an adult.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Night Planner",
        intro: (
          <>
            <p>
              Set your latitude, the date and the day of the lunar month (look up the date of the
              last New Moon and count on from it). The lab works out sunset, the hours of full
              darkness and the hours when the Moon is down as well. Times are local solar time, which
              can differ from your clock by an hour or more; the Moon&apos;s times are good to about
              an hour.
            </p>
            <ul>
              <li>How long is twilight on your date, and how does that change through the year?</li>
              <li>On which days of the lunar month is the evening dark?</li>
              <li>Find a setting in which the night never becomes fully dark.</li>
            </ul>
          </>
        ),
        Component: ObservingLab,
      },
      checklist: [
        { id: "obn-plan", text: "Used the planner for my latitude and date and wrote down sunset, the start of full darkness and when the Moon is up." },
        { id: "obn-place", text: "Chose a safe observing place with as little direct light as possible and told someone where I would be." },
        { id: "obn-adapt", text: "Stayed in the dark for 20 minutes without looking at a screen and noted how the number of visible stars grew." },
        { id: "obn-pole", text: "Found the celestial pole (Polaris in the north) and estimated its height in fists; compared this with my latitude." },
        { id: "obn-turn", text: "Marked the position of one bright star against a roof or a tree and checked it again after 30 minutes: which way and how far did it move?" },
        { id: "obn-three", text: "Identified three constellations or bright stars with the planetarium lab set to my place and time." },
        { id: "obn-moon", text: "Sketched the Moon with its phase and its dark patches, or noted why it was not in the sky." },
        { id: "obn-colour", text: "Found two stars of clearly different colour and said which has the hotter surface." },
        { id: "obn-count", text: "Counted the stars inside one fixed patch of sky (for example a large triangle of bright stars) as a measure of how dark my sky is." },
        { id: "obn-report", text: "Wrote half a page: plan, what I saw, what differed from the plan, and what I would look at through a telescope next." },
      ],
    },
  ],
};

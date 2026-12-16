import type { UnitModule } from "./types";
import { CoelostatLab, HRLab, ShadowLab, SpectraLab, SunspotLab } from "@/zenith/components/labs/labs-unit3";

export const unit3: UnitModule = {
  unit: {
    id: "u3",
    num: 3,
    title: "Hall of the Sky: The Sun and the Stars",
    blurb:
      "The other half of the west wing: a solar telescope fed by moving mirrors, the periodic table, and the diagram that sorts the stars. It ends with a project of your own, a stick and its shadow.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "the-solar-telescope",
      unitId: "u3",
      title: "The Solar Telescope",
      subtitle:
        "A telescope that stays still while the Sun moves: flat mirrors under the west dome follow the Sun and send its light down into the hall. Why the mirror turns at half speed, and what the Sun's face shows.",
      buildsOn: ["telescopes", "sky-paths-and-seasons"],
      seeAlso: [
        { course: "orbit", slug: "telescopes", label: { en: "Orbit: Telescopes", de: "Orbit: Teleskope" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing under the west dome</h2>
          <p>
            The Hall of the Sky has a large solar telescope, and the instrument that feeds it sits
            above, in the western dome of the building: a <strong>coelostat</strong> with three beams.
            How the three beams are used inside the real instrument is not in our sources; the lab
            below follows one beam, in a model of our own.
          </p>
          <div className="callout warn">
            <span className="co-title">Never look at the Sun</span>
            <p>
              Never look at the Sun directly, and never through binoculars or a telescope: the lens
              gathers enough light to destroy the retina in an instant, without pain. Solar telescopes
              work by <strong>projection</strong>. They throw a picture of the Sun onto a surface, and
              people look at the surface.
            </p>
          </div>

          <h2>A mirror that follows the Sun</h2>
          <p>
            A solar telescope is long, and its instruments are heavy. It is easier to leave it fixed
            and bring the sunlight to it with flat mirrors. The Sun crosses the sky at 15° an hour
            (360° in 24 hours), so the first mirror must move. In a coelostat (from Latin
            <em> caelum</em>, sky, and Greek <em>statos</em>, standing) this mirror turns about an axis
            parallel to the Earth&apos;s axis and sends the light to a second, fixed mirror, which
            passes it on to the telescope.
          </p>
          <p>
            Here is the catch. When a mirror turns by an angle, the reflected beam swings by
            <strong> twice</strong> that angle, because the angle of incidence and the angle of
            reflection both change. To cancel a Sun that moves 15° an hour, the mirror must turn at
            7.5° an hour: one turn in 48 hours.
          </p>
          <div className="formula">
            beam swings by 2 × (angle the mirror turns)
            <span className="note">so the drive runs at half the speed of the sky</span>
          </div>
          <p>
            A coelostat has one more virtue that gives it its name: the picture it delivers does not
            rotate during the day, as it does with a single-mirror heliostat. The sky stands still.
          </p>

          <h2>What the Sun&apos;s face shows</h2>
          <p>
            On the projected disc the edge looks darker than the centre, and on most days there are
            <strong> sunspots</strong>: regions where strong magnetic fields hold back the flow of heat
            from below. Their dark cores are at roughly 3,000 to 4,500 K, against about 5,800 K for the surface around them, and look dark only by contrast. Their number rises and falls in a cycle of about eleven years.
          </p>
          <p>
            Spots drift across the disc from day to day, and that is how the Sun&apos;s rotation was
            found. The Sun is a ball of gas and does not turn as one piece. Near its equator one turn
            takes about 25 days, at latitude 60° about 30 days: <strong>differential rotation</strong>.
            Seen from the moving Earth the turn seems to take about two days longer.
          </p>
        </>
      ),
      lab: {
        title: "Keeping the Sun on the Table",
        intro: (
          <>
            <p>
              Sunlight strikes a turning mirror, goes on to a fixed one and down onto a table, where
              the Sun&apos;s picture should stay in a marked circle. Angles are drawn eight times too
              large. You can drag the knob at the first mirror, or use the buttons and arrow keys.
            </p>
            <ul>
              <li>Switch the drive off and let ten minutes pass. How far has the picture wandered, in Sun diameters?</li>
              <li>Bring it back by hand. By how much did you turn the mirror, and by how much had the Sun moved?</li>
              <li>Now try the drive at 15° an hour, the speed of the sky. What goes wrong?</li>
              <li>Which drive keeps the picture centred for a whole hour?</li>
            </ul>
          </>
        ),
        Component: CoelostatLab,
      },
      extraLab: {
        title: "Timing the Sun's Rotation",
        intro: (
          <>
            <p>
              A projected Sun with three spots at different latitudes. The spots are invented; the
              rotation rate at each latitude follows the measured rule for the real Sun.
            </p>
            <ul>
              <li>Mark a day, step on five days and read how many degrees a day a spot has moved.</li>
              <li>Follow each of the three spots. Which one is fastest?</li>
              <li>How many days does the spot near the equator need for one turn, as seen from Earth?</li>
            </ul>
          </>
        ),
        Component: SunspotLab,
      },
      quiz: [
        {
          q: "What is the safe way to observe the Sun with a telescope?",
          choices: [
            "Look through it only briefly, with dark sunglasses on",
            "Look through it only when the Sun is low",
            "Let it project the Sun's picture onto a surface",
            "Look through it with one eye closed",
          ],
          answer: 2,
          explain: "Never look at the Sun through an instrument. Projection puts the picture on a screen, and you look at the screen.",
        },
        {
          q: "At what rate does the Sun move across the sky?",
          choices: ["1° an hour", "15° an hour", "7.5° an hour", "360° an hour"],
          answer: 1,
          explain: "360° in 24 hours is 15° an hour.",
        },
        {
          q: "Why does the coelostat mirror turn at only half the speed of the sky?",
          choices: [
            "Because the motor would overheat otherwise",
            "Because the Sun moves more slowly than the stars",
            "Because the mirror is exactly twice as large as the picture of the Sun it makes",
            "Because a reflected beam swings by twice the angle the mirror turns",
          ],
          answer: 3,
          explain: "Turning the mirror by 7.5° swings the beam by 15°, exactly what the Sun has moved in an hour.",
        },
        {
          q: "Why do sunspots look dark?",
          choices: [
            "They are cooler than the surface around them",
            "They are holes through which we see the Sun's dark core",
            "They are clouds of soot above the surface",
            "They are shadows of planets",
          ],
          answer: 0,
          explain: "The core of a spot is at 3,000 to 4,500 K, the surface around it at about 5,800 K. On its own it would still shine brightly.",
        },
        {
          q: "What does 'differential rotation' of the Sun mean?",
          choices: [
            "The whole Sun turns the opposite way round every eleven years",
            "The Sun's equator turns faster than its higher latitudes",
            "The Sun turns faster in summer than in winter",
            "The Sun's core does not turn at all",
          ],
          answer: 1,
          explain: "About 25 days per turn at the equator, about 30 days at latitude 60°. A gas ball need not turn as one piece.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "elements-and-spectra",
      unitId: "u3",
      title: "Elements and Starlight",
      subtitle:
        "A periodic table stands in a hall about the sky because the same elements make up the stars. We know this from the dark lines in their rainbows: every element leaves its own pattern.",
      buildsOn: ["the-solar-telescope"],
      seeAlso: [
        { course: "catalyst", slug: "periodic-table", label: { en: "Catalyst: The Periodic Table", de: "Catalyst: Das Periodensystem" } },
        { course: "orbit", slug: "starlight", label: { en: "Orbit: Reading Starlight", de: "Orbit: Sternenlicht lesen" } },
        { course: "vector", slug: "spectrum", label: { en: "Vector: The Spectrum", de: "Vector: Das Spektrum" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing in front of the periodic table</h2>
          <p>
            Among the exhibits of the Hall of the Sky is a periodic table of the elements. It belongs
            in an observatory for a reason that would have astonished people two hundred years ago:
            we can tell what the Sun and the stars are made of without ever going there.
          </p>

          <h2>A rainbow with gaps</h2>
          <p>
            A prism or a fine grating spreads light into its colours, a <strong>spectrum</strong>.
            Each colour is a wavelength, from about 400 nanometres (violet) to 700 nanometres (red).
            Spread out sunlight far enough and the rainbow turns out to be crossed by hundreds of
            narrow dark lines. Joseph Fraunhofer mapped them in 1814, and they still carry his name.
          </p>

          <h2>Every element has a fingerprint</h2>
          <p>
            In an atom the electrons can only have certain energies. An atom takes up or gives off
            light only in portions that match a step between two of these energies, and each such
            portion has one exact wavelength. The steps are different for every element. So:
          </p>
          <ul>
            <li>A thin, hot gas glows in a few sharp colours: bright <strong>emission lines</strong>. Sodium glows yellow at 589 nm, hydrogen red at 656 nm.</li>
            <li>The same gas in front of a hotter source of white light removes exactly those colours: dark <strong>absorption lines</strong>.</li>
          </ul>
          <p>
            A star is a hot, dense ball that shines in all colours, wrapped in a thinner, cooler outer
            layer. The atoms in that layer take their wavelengths out of the light. Compare the dark
            lines with the bright lines of gases in the laboratory, and you can read off which
            elements are there. In 1868 a yellow line was found in the Sun&apos;s spectrum that
            matched no known element. The new element was named after the Sun, <em>helios</em>:
            helium. It was found on Earth only in 1895.
          </p>

          <h2>What the stars are made of</h2>
          <p>
            By mass the Sun is about 73 % hydrogen and 25 % helium; everything else together comes
            to less than 2 %. Hydrogen and most helium date from the first minutes of the universe.
            Nearly all heavier elements were built later inside stars and scattered when those stars
            died: the carbon, oxygen and iron in the periodic table, and in us.
          </p>
          <div className="callout note">
            <span className="co-title">A strong line does not mean a lot of the element</span>
            <p>
              How dark a line is depends on the temperature of the star as well as on the amount of
              the element. Calcium makes two of the strongest lines in sunlight, although it is rare
              there. Working out amounts takes physics; finding out what is present takes only a
              comparison of patterns.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Whose Lines Are These?",
        intro: (
          <>
            <p>
              The upper strip is the spectrum of an invented star with dark lines. The lower one shows
              the bright lines of a gas of your choice at their real wavelengths. Each scene mixes the
              star differently; hydrogen is always in it.
            </p>
            <ul>
              <li>Go through the six gases. For which do all lines meet a dark line in the star?</li>
              <li>Put together your list and check it.</li>
              <li>One or two lines can match by chance. How do you tell that from a real find?</li>
              <li>Try another star.</li>
            </ul>
          </>
        ),
        Component: SpectraLab,
      },
      quiz: [
        {
          q: "What is an absorption line?",
          choices: [
            "A dark gap in a spectrum where a gas has removed one wavelength",
            "A bright streak left in a photograph by a meteor crossing the field",
            "The edge of the Sun's disc",
            "A scratch on the prism",
          ],
          answer: 0,
          explain: "Atoms in front of a hotter source take out exactly the wavelengths they could also emit.",
        },
        {
          q: "Why can spectral lines identify an element?",
          choices: [
            "Because each element has its own temperature",
            "Because heavier elements make broader rainbows",
            "Because all elements share the same lines but in different order",
            "Because each element has its own set of wavelengths",
          ],
          answer: 3,
          explain: "The energy steps of the electrons differ from element to element, and so do the wavelengths.",
        },
        {
          q: "Which element was found in the Sun before it was found on Earth?",
          choices: ["Hydrogen", "Iron", "Helium", "Sodium"],
          answer: 2,
          explain: "An unknown yellow line seen in 1868 was named after helios, the Sun. Helium was isolated on Earth in 1895.",
        },
        {
          q: "What is the Sun mostly made of?",
          choices: ["Iron and nickel", "Hydrogen and helium", "Carbon and oxygen", "Burning coal gas"],
          answer: 1,
          explain: "About 73 % hydrogen and 25 % helium by mass.",
        },
        {
          q: "A star shows very strong calcium lines. What follows?",
          choices: [
            "The star consists mainly of calcium",
            "The star is colder than every other star that has been measured",
            "Calcium is present; how much depends on the temperature too",
            "The star has no hydrogen",
          ],
          answer: 2,
          explain: "Line strength depends on temperature as well as amount. Presence is certain; the amount needs a calculation.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "the-hr-diagram",
      unitId: "u3",
      title: "The Diagram of the Stars",
      subtitle:
        "Plot how bright stars really are against how hot their surfaces are, and they fall into a few groups. The Hertzsprung–Russell diagram shows what a star is, and its mass decides where it sits.",
      buildsOn: ["elements-and-spectra"],
      seeAlso: [
        { course: "orbit", slug: "hr-diagram", label: { en: "Orbit: The Hertzsprung–Russell Diagram", de: "Orbit: Das Hertzsprung-Russell-Diagramm" } },
        { course: "orbit", slug: "stellar-lives", label: { en: "Orbit: The Lives of Stars", de: "Orbit: Sternleben" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing in front of the H–R diagram</h2>
          <p>
            The Hall of the Sky also shows a Hertzsprung–Russell diagram. Between 1911 and 1913 Ejnar Hertzsprung and Henry Norris Russell, independently, published the same kind of chart, and
            it has been the most used picture in the study of stars ever since.
          </p>

          <h2>Two numbers per star</h2>
          <ul>
            <li><strong>Surface temperature</strong>, read from the colour and the spectrum. Cool stars of 3,000 K glow orange-red, the Sun at 5,800 K is yellowish white, stars above 10,000 K are bluish. By tradition the hot stars are drawn on the <em>left</em>.</li>
            <li><strong>Luminosity</strong>: the power the star really gives off, with the Sun as 1. It is found from the brightness we see and the distance. The scale runs from a ten-thousandth to a million Suns, so it is drawn in powers of ten.</li>
          </ul>

          <h2>Three groups</h2>
          <p>
            About nine stars in ten lie on a band from the upper left (hot and bright) to the lower
            right (cool and faint): the <strong>main sequence</strong>. These stars are turning
            hydrogen into helium in their cores, as the Sun is. Above the band on the right are the
            <strong> giants</strong>: cool but very luminous. Below it on the left are the
            <strong> white dwarfs</strong>: hot but faint.
          </p>
          <p>
            The diagram also tells sizes. What a surface gives off per square metre rises steeply
            with temperature, as its fourth power. A cool star can only be luminous if it has an
            enormous surface, and a hot star can only be faint if it is tiny.
          </p>
          <div className="formula">
            L = R² × T⁴
            <span className="note">with L, R and T in units of the Sun (T of the Sun: 5,800 K). A star with the Sun&apos;s temperature and 100 times its luminosity has 10 times its radius.</span>
          </div>

          <h2>Mass decides</h2>
          <p>
            Where a star sits on the main sequence depends on its mass. More mass means more pressure
            and heat in the core and a much faster burn: for stars like the Sun the luminosity rises
            roughly as the fourth power of the mass. A star of two solar masses shines about 16 times
            as brightly, with only twice the fuel, so it lasts about an eighth as long. The Sun has
            about ten billion years on the main sequence; the most massive stars only a few million.
          </p>
          <p>
            When the hydrogen in the core runs out, a star leaves the band and swells into a giant.
            Stars like the Sun then shed their outer layers and end as white dwarfs. Stars above about
            eight solar masses explode as supernovae and leave a neutron star or a black hole.
          </p>
        </>
      ),
      lab: {
        title: "A Star of Your Own",
        intro: (
          <>
            <p>
              The chart shows a dozen well-known stars with rounded values, the main sequence as a band
              and dashed lines of equal radius. Your model star is ringed; beside the chart it is drawn
              next to the Sun. The path after the main sequence is a sketch, three stations and not a
              calculation.
            </p>
            <ul>
              <li>Go through the masses. How do temperature, colour and luminosity change along the band?</li>
              <li>Compare the lifetimes of 0.5, 1 and 10 solar masses.</li>
              <li>Send a star of one solar mass through its stages. How does its radius change?</li>
              <li>Which masses end differently from the Sun?</li>
            </ul>
          </>
        ),
        Component: HRLab,
      },
      quiz: [
        {
          q: "Which two quantities does the H–R diagram plot against each other?",
          choices: [
            "Distance and age",
            "Mass and speed",
            "Size and number of planets",
            "Surface temperature and luminosity",
          ],
          answer: 3,
          explain: "Temperature along the bottom, hot on the left; luminosity upwards.",
        },
        {
          q: "What do the stars of the main sequence have in common?",
          choices: [
            "They all have the same mass",
            "They fuse hydrogen to helium in their cores",
            "They are all the same age",
            "They are all cooler and fainter than the Sun",
          ],
          answer: 1,
          explain: "The main sequence is the long, stable stage of hydrogen fusion. The Sun is on it.",
        },
        {
          q: "A star is cool (3,500 K) and yet 100,000 times as luminous as the Sun. What must it be?",
          choices: ["Very large", "Very small", "Very close to us", "Very young"],
          answer: 0,
          explain: "A cool surface gives off little per square metre, so there must be an enormous surface: a supergiant.",
        },
        {
          q: "Which star lives longest on the main sequence?",
          choices: [
            "One with 20 solar masses",
            "One with 2 solar masses",
            "One with 0.5 solar masses",
            "They all live equally long",
          ],
          answer: 2,
          explain: "Low-mass stars have less fuel but burn it far more slowly.",
        },
        {
          q: "Where in the diagram are white dwarfs?",
          choices: [
            "At the upper right: cool and bright",
            "At the lower left: hot and faint",
            "In the middle of the main sequence",
            "At the upper left: hot and bright",
          ],
          answer: 1,
          explain: "They are hot but only about the size of the Earth, so they give off little light.",
        },
      ],
      problems: [
        {
          prompt: "On the main sequence, luminosity goes roughly as mass to the fourth power. How many times the Sun's luminosity does a star of 2 solar masses have?",
          answer: 16,
          unit: "Suns",
          hint: "2 × 2 × 2 × 2.",
          explain: "2⁴ = 16.",
        },
        {
          prompt: "A giant has the Sun's surface temperature and 100 times its luminosity. How many solar radii is it? (L = R² × T⁴)",
          answer: 10,
          unit: "solar radii",
          hint: "With T = 1 the formula is L = R².",
          explain: "R = √100 = 10.",
        },
        {
          prompt: "A star's lifetime goes roughly as fuel divided by burn rate, mass ÷ luminosity. The Sun lasts 10 billion years. How long does the star of 2 solar masses and 16 solar luminosities last?",
          answer: 1.25,
          unit: "billion years",
          hint: "10 billion years × 2 ÷ 16.",
          explain: "10 × 2 / 16 = 1.25 billion years.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "sun-shadow-project",
      unitId: "u3",
      title: "Project: Your Latitude from a Shadow",
      subtitle:
        "The first part of the tour ends outside, with a stick, a tape measure and the Sun. From the shortest shadow of the day you find the Sun's height at noon, and from that your place on the Earth.",
      buildsOn: ["sky-paths-and-seasons", "the-solar-telescope"],
      Theory: () => (
        <>
          <h2>You are standing outside again, in the sunlight</h2>
          <p>
            Everything in the Hall of the Sky can be checked with the oldest instrument of astronomy:
            a vertical stick, the <strong>gnomon</strong>. This project needs a sunny day, about an
            hour around midday, and no equipment beyond a stick, a level piece of ground, chalk or
            pebbles, and a tape measure.
          </p>
          <div className="callout warn">
            <span className="co-title">Look at the shadow, never at the Sun</span>
            <p>
              The whole measurement is made on the ground. At no point do you need to look towards
              the Sun, and you never should.
            </p>
          </div>

          <h2>The idea</h2>
          <p>
            The Sun is highest when it crosses the north–south line, at <strong>local noon</strong>.
            At that moment the shadow is shortest. Local noon is usually not 12:00 on the clock: it
            depends on where you are in your time zone and on daylight saving time, and can be more
            than an hour off. That is why you mark the tip of the shadow every few minutes and take
            the shortest one.
          </p>
          <div className="formula">
            tan(height of the Sun) = length of the stick ÷ length of the shadow
          </div>
          <p>
            From the lesson on the seasons: noon height = 90° − latitude + declination. Solved for
            the latitude:
          </p>
          <div className="formula">
            latitude = 90° − noon height + declination
            <span className="note">for the Sun to the south at noon. The lab gives the Sun&apos;s declination for your date.</span>
          </div>

          <h2>How good can it be?</h2>
          <p>
            The Sun is a disc half a degree wide, so the tip of a shadow is blurred. A stick that
            leans by one degree shifts the result by about one degree. With care you can come within
            one degree of your true latitude, which is about 111 km on the ground. The direction of
            the shortest shadow is also worth marking: it points exactly north (in the northern
            hemisphere outside the tropics), better than a compass does.
          </p>
          <p>
            Around 240 BC Eratosthenes used the same measurement at two places at once to work out
            the size of the Earth. One degree of difference in the noon height between two places
            means that they lie 111 km apart from north to south.
          </p>
        </>
      ),
      lab: {
        title: "The Shadow Calculator",
        intro: (
          <>
            <p>
              Enter the day, the length of your stick and the length of the shortest shadow. The lab
              gives the Sun&apos;s height and the latitude that follows from it. Set your true latitude
              as well, and the chart shows the noon height expected through the year with your
              measurement as a line.
            </p>
            <ul>
              <li>Before you measure: what shadow should a 1 m stick cast today where you live?</li>
              <li>After you measure: how far is your latitude from the true one?</li>
              <li>Change the shadow length by one centimetre. How much does the result move?</li>
            </ul>
          </>
        ),
        Component: ShadowLab,
      },
      checklist: [
        { id: "ssp-predict", text: "Used the lab to predict the length of the noon shadow of my stick for today and my latitude, and wrote it down." },
        { id: "ssp-setup", text: "Set up a straight stick vertically on level ground (checked with a plumb line or a set square) and measured its height." },
        { id: "ssp-mark", text: "Marked the tip of the shadow every five to ten minutes for about an hour around midday, with the clock time beside each mark." },
        { id: "ssp-safe", text: "Looked only at the ground and never towards the Sun during the whole measurement." },
        { id: "ssp-shortest", text: "Found the shortest shadow, measured its length and noted the clock time of local noon." },
        { id: "ssp-height", text: "Worked out the Sun's height from stick and shadow, by calculator or with the lab." },
        { id: "ssp-latitude", text: "Worked out my latitude with the Sun's declination for today and compared it with the value on a map." },
        { id: "ssp-north", text: "Marked the direction of the shortest shadow as my north–south line and compared it with a compass or a map." },
        { id: "ssp-error", text: "Named the two largest sources of error in my measurement and estimated how many degrees each could account for." },
        { id: "ssp-report", text: "Wrote half a page: prediction, sketch with measurements, result, and why local noon was not at 12:00." },
      ],
    },
  ],
};

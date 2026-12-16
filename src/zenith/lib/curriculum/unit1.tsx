import type { UnitModule } from "./types";
import { CameraObscuraLab, TelescopeLab, TeslaCoilLab } from "@/zenith/components/labs/labs-unit1";

export const unit1: UnitModule = {
  unit: {
    id: "u1",
    num: 1,
    title: "Hall of the Eye",
    blurb:
      "The east wing is about the tools of looking and how they grew, so that people could see further into space. A dark room that paints the landscape on a table, the telescope in its two forms, and a machine from 1910 that throws sparks.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "camera-obscura",
      unitId: "u1",
      title: "The Camera Obscura",
      subtitle:
        "A dark room with one small opening draws the outside world upside down on the opposite wall. Why a smaller hole is sharper and dimmer, where that stops, and what a lens changes.",
      seeAlso: [
        { course: "vector", slug: "lenses", label: { en: "Vector: Lenses", de: "Vector: Linsen" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing in the east wing, in the dark</h2>
          <p>
            From the rotunda you turn into the Hall of the Eye. Its subject is the tools of
            astronomy, above all telescopes, and how they developed so that people could see further.
            One of its hands-on pieces is a camera obscura, which according to our source uses
            mirrors and lenses to focus light onto a flat surface. Ours is a model of the principle:
            a dark room, an opening and a screen.
          </p>

          <h2>Light goes straight</h2>
          <p>
            Every point of a sunlit landscape scatters light in all directions. A wall with one small
            hole lets through, from each point, only a narrow pencil of rays, and each pencil lands on
            its own spot of the screen behind. Spot by spot a picture builds up. Because the rays
            cross in the hole, light from the top of a tree lands at the bottom of the screen and light
            from the left lands on the right: the picture is <strong>upside down and reversed</strong>.
            <em> Camera obscura</em> is Latin for “dark chamber”; the photographic camera inherited the
            name.
          </p>

          <h2>Sharp or bright: the hole decides</h2>
          <p>
            A point outside does not become a point on the screen but a small disc about as wide as
            the hole. A large hole gives large, overlapping discs and a blurred picture. A smaller
            hole gives a sharper picture, and a dimmer one, since less light gets through. The
            brightness depends on the <strong>focal ratio</strong>, the depth of the room divided by
            the width of the hole: halve the hole and the picture gets four times dimmer.
          </p>
          <p>
            Sharpness does not improve for ever. Light is a wave, and a wave squeezed through a tiny
            opening spreads out again: this is <strong>diffraction</strong>. Below a certain size a
            smaller hole makes the spot larger, not smaller.
          </p>
          <div className="formula">
            sharpest hole: d ≈ √(2.44 × λ × L)
            <span className="note">λ is the wavelength of the light (about 0.00055 mm for green), L the depth of the room; for L = 3 m this gives about 2 mm</span>
          </div>

          <h2>What a lens changes</h2>
          <p>
            A lens in the opening bends all the rays from one outside point back to one point of the
            screen, if the screen stands at the right distance. Now the opening can be wide and the
            picture bright, and still sharp. That is the step from the pinhole to the telescope
            objective and the camera lens. A mirror above the opening can turn the view sideways, so
            that a turret on the roof throws a picture of the surroundings down onto a table.
          </p>
          <div className="callout warn">
            <span className="co-title">The Sun, safely</span>
            <p>
              A pinhole is the safe way to look at the Sun: let its picture fall on paper and look at
              the paper. Never look at the Sun through the hole, and never point binoculars or a
              telescope at it.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "A Dark Room with a View",
        intro: (
          <>
            <p>
              The left panel shows our model room from the side, the right one the picture on its
              screen. The landscape is invented. The blur spot is computed from the size of the
              opening and from diffraction, the brightness from the focal ratio.
            </p>
            <ul>
              <li>Go from the 50 mm hole to the 0.5 mm hole, one step at a time. Where is the picture sharpest? What happens to the brightness?</li>
              <li>Compare the readout “sharpest plain hole” for a room 1 m and 5 m deep.</li>
              <li>Put the lens in with the largest opening. What does it do to sharpness and brightness?</li>
              <li>Make the room deeper. What happens to the width of the view and to the brightness?</li>
              <li>Turn the turret all the way round and find the mast, the town and the sea.</li>
            </ul>
          </>
        ),
        Component: CameraObscuraLab,
      },
      quiz: [
        {
          q: "Why is the picture in a camera obscura upside down?",
          choices: [
            "Because the screen reflects the light",
            "Because the rays from top and bottom cross in the opening",
            "Because the eye turns every picture round",
            "Because the small hole bends the light in the same way as a lens does",
          ],
          answer: 1,
          explain: "Light travels straight: a ray from the top of the scene passes through the hole and lands at the bottom of the screen.",
        },
        {
          q: "You halve the diameter of the pinhole. What happens to the brightness of the picture?",
          choices: ["It stays the same", "It halves", "It doubles", "It drops to a quarter"],
          answer: 3,
          explain: "The light passing through goes with the area of the hole, and the area goes with the square of the diameter.",
        },
        {
          q: "Why does a pinhole picture get blurrier again when the hole becomes very small?",
          choices: [
            "Because of diffraction: light spreads out behind a tiny opening",
            "Because too little light is left for the eye to make out any picture at all",
            "Because the hole begins to act as a lens",
            "Because the rays no longer cross",
          ],
          answer: 0,
          explain: "Light is a wave. The narrower the opening, the more it spreads behind it.",
        },
        {
          q: "What is the advantage of putting a lens in the opening?",
          choices: [
            "The picture on the screen is turned upright",
            "The room can be lit",
            "A wide opening can give a sharp picture",
            "The colours become stronger",
          ],
          answer: 2,
          explain: "A lens brings all rays from one point back together, so the opening can be large and the picture bright and sharp.",
        },
        {
          q: "What is the safe way to look at the Sun with a pinhole?",
          choices: [
            "Look through the hole with one eye",
            "Let the picture fall on paper and look at the paper",
            "Hold the hole in front of binoculars",
            "Look through the hole with two pairs of sunglasses on",
          ],
          answer: 1,
          explain: "Projection only. Never look at the Sun directly, with or without an instrument.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "telescopes",
      unitId: "u1",
      title: "From the Eye to the Telescope",
      subtitle:
        "A telescope is a larger pupil. Aperture decides how faint and how fine you can see; magnification is the number that matters least.",
      buildsOn: ["camera-obscura"],
      seeAlso: [
        { course: "orbit", slug: "telescopes", label: { en: "Orbit: Telescopes", de: "Orbit: Teleskope" } },
        { course: "vector", slug: "lenses", label: { en: "Vector: Lenses", de: "Vector: Linsen" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing among the telescopes of the east wing</h2>
          <p>
            The hall is named after the oldest astronomical instrument, the eye, and follows the tools
            that extended it. Our source does not list the single displays, so this stop is our own
            summary of the hall&apos;s theme, with a model telescope to try.
          </p>

          <h2>The eye as a detector</h2>
          <p>
            Light enters the eye through the <strong>pupil</strong>. In daylight it is 2 to 3 mm wide;
            in the dark it opens to about 7 mm in a young person. More important is a chemical change
            in the retina that takes 20 to 30 minutes: <strong>dark adaptation</strong>. The retina
            has two kinds of sensors. <strong>Cones</strong> see colour and fine detail and sit
            densest in the centre of the view, but need plenty of light. <strong>Rods</strong> work in
            faint light, see no colour and are missing from the very centre. That is why a faint star
            can vanish when you look straight at it and reappear when you look a little to one side.
          </p>
          <p>
            Under a dark sky the adapted eye reaches stars of about magnitude 6. The
            <strong> magnitude</strong> scale runs backwards: larger numbers are fainter, and five
            magnitudes are a factor of 100 in brightness.
          </p>

          <h2>A larger pupil</h2>
          <p>
            A telescope collects light over a wide opening, the <strong>aperture</strong>, and squeezes
            it into a beam narrow enough to enter the eye. The gain is the ratio of the areas:
          </p>
          <div className="formula">
            light gathered = (D / 7 mm)² times the eye
            <span className="note">D is the diameter of the aperture; a 100 mm telescope gathers about 200 times what a dark-adapted eye does</span>
          </div>
          <p>
            Aperture also sets the finest detail. Because of diffraction, a point of light becomes a
            tiny disc, and two stars closer than a certain angle melt into one:
          </p>
          <div className="formula">
            resolution limit ≈ 138″ / D
            <span className="note">D in millimetres, the result in arcseconds (1″ = 1/3600 of a degree), for green light; the unsteady air usually limits detail to about 1″ anyway</span>
          </div>

          <h2>Refractor and reflector</h2>
          <p>
            In a <strong>refractor</strong> a lens at the front, the <strong>objective</strong>, forms
            a picture at its focus, and a small lens, the <strong>eyepiece</strong>, is the magnifying
            glass with which you look at that picture. Galileo turned such an instrument to the sky in
            1609. In a <strong>reflector</strong>, built first by Newton, a curved mirror does the
            work of the objective. Mirrors can be made far larger than lenses, because they are
            supported from behind and bring all colours to the same focus; every large research
            telescope today is a reflector.
          </p>

          <h2>Magnification</h2>
          <div className="formula">
            magnification = focal length of the objective / focal length of the eyepiece
          </div>
          <p>
            Changing the eyepiece changes the magnification at will, so it says little about a
            telescope. The beam that leaves the eyepiece, the <strong>exit pupil</strong>, is as wide
            as the aperture divided by the magnification. If it is wider than your own pupil, light
            is wasted; if it is narrower than about half a millimetre, the picture is large, dim and
            shows nothing new. Detail that the aperture did not resolve cannot be magnified into
            existence.
          </p>
        </>
      ),
      lab: {
        title: "Aperture, Eyepiece and a Double Star",
        intro: (
          <>
            <p>
              The left panel shows a schematic ray path, the right one a double star in the middle of
              the field. The readouts follow the formulas of this lesson.
            </p>
            <ul>
              <li>Set the double star to 1″ and the aperture to 50 mm. Can any eyepiece split it? Which aperture can?</li>
              <li>With the 200 mm aperture and 2″ separation, go from the 40 mm to the 6 mm eyepiece. What does magnification add, and when does it stop helping?</li>
              <li>Watch the exit pupil. With which settings is it wider than 7 mm, and what does that mean?</li>
              <li>How many times more light than the eye does the 305 mm aperture gather, and how faint a star does it show?</li>
            </ul>
          </>
        ),
        Component: TelescopeLab,
      },
      quiz: [
        {
          q: "Why can a faint star disappear when you look straight at it?",
          choices: [
            "The pupil closes when you concentrate",
            "The star's light is blocked by the nose",
            "The centre of the retina has no rods, which are the sensors for faint light",
            "The eye loses its dark adaptation at once whenever it fixes on a single point of light",
          ],
          answer: 2,
          explain: "The cones in the centre need more light. Looking slightly aside puts the star on the rods.",
        },
        {
          q: "Which property of a telescope decides how faint a star it can show?",
          choices: ["Its aperture", "Its magnification", "Its length", "The colour of its tube"],
          answer: 0,
          explain: "The light gathered grows with the area of the aperture.",
        },
        {
          q: "A telescope has an objective of 1,000 mm focal length and an eyepiece of 25 mm. What is the magnification?",
          choices: ["25 times", "1,025 times", "250 times", "40 times"],
          answer: 3,
          explain: "1,000 mm ÷ 25 mm = 40.",
        },
        {
          q: "Why are all large research telescopes reflectors?",
          choices: [
            "Mirrors magnify more than lenses",
            "A mirror can be supported from behind and has no colour error",
            "Lenses of that size cannot be pointed at the sky without breaking",
            "Mirrors do not need to be cleaned",
          ],
          answer: 1,
          explain: "A large lens sags under its own weight and splits colours; a mirror does neither.",
        },
        {
          q: "Two stars are 0.5″ apart. A telescope has a resolution limit of 1.4″. What does more magnification achieve?",
          choices: [
            "It splits the pair at about 300 times",
            "It splits the pair if the night is dark enough",
            "A larger blob, still not two stars",
            "A brighter picture of the pair",
          ],
          answer: 2,
          explain: "Magnification only enlarges what the aperture has resolved.",
        },
      ],
      problems: [
        {
          prompt: "How many times more light than a dark-adapted eye (pupil 7 mm) does a telescope of 70 mm aperture gather?",
          answer: 100,
          unit: "×",
          hint: "The ratio of the diameters, squared.",
          explain: "(70 / 7)² = 10² = 100.",
        },
        {
          prompt: "A refractor has an aperture of 100 mm and a focal length of 900 mm. With a 10 mm eyepiece: how wide is the exit pupil in millimetres?",
          answer: 1.11,
          unit: "mm",
          hint: "First the magnification, then aperture ÷ magnification.",
          explain: "Magnification 900 / 10 = 90; exit pupil 100 mm / 90 = 1.11 mm.",
        },
        {
          prompt: "What is the resolution limit of a 305 mm telescope, in arcseconds, by the rule 138″ / D?",
          answer: 0.45,
          unit: "″",
          tolerancePct: 3,
          hint: "Divide 138 by the aperture in millimetres.",
          explain: "138 / 305 = 0.45″. The air seldom allows that much.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "tesla-coil",
      unitId: "u1",
      title: "The Tesla Coil",
      subtitle:
        "Two circuits tuned to the same note pass energy from one to the other until a ball of metal reaches hundreds of thousands of volts and the air gives way.",
      seeAlso: [
        { course: "spark", slug: "lc-resonance", label: { en: "Spark: LC Resonance", de: "Spark: LC-Resonanz" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing in front of a tall coil</h2>
          <p>
            On display here is a large Tesla coil. It has a history of its own: it is one of a pair built in
            1910 by Earle Ovington, who made high-voltage generators for medical X-ray apparatus and
            later became known as an aviator. He designed it to outdo a coil of 1893 that had thrown a
            spark 64 inches long, and showed it at an electrical exhibition in Madison Square Garden
            in New York under the name “Million Volt Oscillator”; an engineer of the day estimated its
            discharges at 1.3 million volts or more. The pair was donated to the observatory in 1937.
            There was room for one. Parts were missing by then, and it was restored with the help of
            Kenneth Strickfaden, who had built the electrical effects for the film
            <em> Frankenstein</em>.
          </p>

          <h2>A circuit that rings</h2>
          <p>
            A <strong>capacitor</strong> stores energy in an electric field, a <strong>coil</strong> in
            a magnetic field. Connect a charged capacitor to a coil and the energy swings between the
            two, like a pendulum between height and speed. The circuit rings at its own frequency:
          </p>
          <div className="formula">
            f = 1 / (2π × √(L × C))
            <span className="note">L is the inductance of the coil, C the capacitance</span>
          </div>

          <h2>Two circuits, one note</h2>
          <p>
            A Tesla coil, invented by Nikola Tesla in 1891, has two such circuits. The
            <strong> primary</strong> has a large capacitor and a coil of a few thick turns. The
            <strong> secondary</strong> is a tall coil of very many thin turns; its capacitor is tiny,
            simply the metal ball or ring on top against the surroundings. The primary capacitor is
            charged to some thousands of volts until a <strong>spark gap</strong> breaks down and
            closes the circuit. The primary rings, and its changing magnetic field pushes the
            secondary a little with every swing.
          </p>
          <p>
            If both circuits ring at the same frequency, the pushes arrive in step, like pushes on a
            swing, and within a few swings nearly all the energy moves across. This is
            <strong> resonance</strong>. The same energy now sits in a much smaller capacitor, and
            that takes a much higher voltage:
          </p>
          <div className="formula">
            V₂ ≈ V₁ × √(C₁ / C₂)
            <span className="note">the upper limit, with no losses and perfect tuning; it follows from ½ C₁ V₁² = ½ C₂ V₂²</span>
          </div>
          <p>
            Tune the primary a few per cent off and only part of the energy arrives.
          </p>

          <h2>When air gives way</h2>
          <p>
            Air is an insulator until the electric field reaches about three million volts per metre.
            Then electrons are torn from the molecules, the air conducts, and a spark jumps. Coils shown in public stand inside an earthed metal cage, which gives the sparks a place to land and keeps the fields inside.
          </p>
          <div className="callout warn">
            <span className="co-title">Not a home project</span>
            <p>
              A Tesla coil is fed from a supply that can kill, its sparks start fires and its fields
              disturb pacemakers and electronics. Watch one in a museum. Do not build one.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Tune the Coil",
        intro: (
          <>
            <p>
              Our model has a primary capacitor of 20 nF charged to 20,000 volts, a secondary coil of
              50 mH and a ball of 30 pF. You choose how many turns of the primary coil are in use.
              The two circuit equations are integrated step by step; the curves show the first fifth
              of a thousandth of a second after the spark gap fires. The cage threshold of 400 kV is
              our own choice, and the real spark gap, which stops conducting after a while, is left
              out.
            </p>
            <ul>
              <li>The lab starts in tune. Watch how the primary voltage dies away while the secondary grows: where is the energy after about four swings?</li>
              <li>Take turns out until the primary rings 10 % too fast. What is left of the peak voltage?</li>
              <li>Find the range of tuning over which the discharge still reaches the cage.</li>
              <li>Compare the peak with the “limit with no losses”. Where did the rest go?</li>
            </ul>
          </>
        ),
        Component: TeslaCoilLab,
      },
      quiz: [
        {
          q: "What sets the frequency at which a circuit of a coil and a capacitor rings?",
          choices: [
            "The voltage to which the capacitor was charged",
            "The length of the spark",
            "The thickness of the wire alone",
            "The inductance of the coil and the capacitance",
          ],
          answer: 3,
          explain: "f = 1 / (2π√(LC)). The voltage decides how strongly it rings, not how fast.",
        },
        {
          q: "Why must the primary and the secondary circuit of a Tesla coil ring at the same frequency?",
          choices: [
            "So that the pushes arrive in step and the energy moves across",
            "So that the sparks of both circuits have exactly the same colour and length",
            "So that the coil stays cool",
            "So that the cage is not needed",
          ],
          answer: 0,
          explain: "Resonance: small pushes in step add up, as on a swing.",
        },
        {
          q: "Why is the voltage on the secondary so much higher than on the primary?",
          choices: [
            "Because the secondary has thicker wire",
            "Because the same energy sits in a much smaller capacitance",
            "Because the secondary is nearer the ceiling",
            "Because additional energy is created in the spark gap each time it fires",
          ],
          answer: 1,
          explain: "½CV² is the same; a capacitance hundreds of times smaller needs a much higher voltage.",
        },
        {
          q: "When does air start to conduct?",
          choices: [
            "When it is completely dry",
            "At any voltage above 230 volts",
            "When the electric field is strong enough to tear electrons from its molecules",
            "Only when it has been heated until it glows, whatever the voltage across it may be",
          ],
          answer: 2,
          explain: "At about three million volts per metre the air breaks down and a spark forms.",
        },
        {
          q: "Which statement about the observatory's Tesla coil is supported by our source?",
          choices: [
            "It was built by Nikola Tesla himself in 1893",
            "It was built in 1910 and donated in 1937",
            "It was built for the opening in 1935",
            "It is a modern replica",
          ],
          answer: 1,
          explain: "Earle Ovington built a pair in 1910; they were given to the observatory in 1937, and one is on display.",
        },
      ],
    },
  ],
};

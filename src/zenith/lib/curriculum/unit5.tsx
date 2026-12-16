import type { UnitModule } from "./types";
import { ChamberLab, ImpactLab, MoonGlobeLab, TimelineLab } from "@/zenith/components/labs/labs-unit5";

export const unit5: UnitModule = {
  unit: {
    id: "u5",
    num: 5,
    title: "Cosmic Connection and the Edge of Space",
    track: "advanced",
    blurb:
      "A long corridor leads down into the newer, underground part of the building and tells the history of the universe on the way. A mezzanine above the big hall deals with our near neighbourhood: stones from space, particles from space, and the Moon.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "cosmic-timeline",
      unitId: "u5",
      title: "The Corridor of Time",
      subtitle:
        "13.8 billion years laid out along a corridor about 46 metres long. On a fair scale nearly everything we call history fits into the last hair's breadth, and that is the point.",
      buildsOn: ["the-building-on-the-hill"],
      seeAlso: [
        { course: "orbit", slug: "big-bang", label: { en: "Orbit: The Big Bang", de: "Orbit: Der Urknall" } },
        { course: "strata", slug: "deep-time", label: { en: "Strata: Deep Time", de: "Strata: Tiefenzeit" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing at the top of a long corridor</h2>
          <p>
            The Cosmic Connection is a hallway about 150 feet long, some 46 metres, that joins the
            old building to the exhibition halls added underground. Along it the history of the
            universe is laid out from the Big Bang to today, and the sheer length of time is made
            visible with hundreds of pieces of jewellery on astronomical themes. Which piece marks
            which moment is not in our sources; the events in our lab are our own choice.
          </p>

          <h2>A scale for time</h2>
          <p>
            The universe is about 13.8 billion years old. Spread evenly over 46 metres, that makes
          </p>
          <div className="formula">
            13.8 billion years ÷ 46 m = 300 million years per metre
            <span className="note">or 300,000 years per millimetre</span>
          </div>
          <p>
            Walk the corridor in your mind. The first stars light up within about the first metre. Then for
            a long way nothing happens that concerns us directly: stars form and die, and build up
            the heavier elements. The Sun and the Earth appear after 30.7 metres, two thirds of the
            way along. The oldest traces of life follow about 3.7 metres later. Animals with hard
            shells: 1.8 metres before the end. The dinosaurs die out 22 centimetres before the end.
            Our own species takes up the last millimetre, and all of written history is a strip a
            sixtieth of a millimetre wide: thinner than a hair.
          </p>

          <h2>How do we know the dates?</h2>
          <ul>
            <li><strong>The age of the universe</strong> comes from its expansion, run backwards, and from the faint glow left over from its hot beginning.</li>
            <li><strong>The age of the Solar System</strong>, 4.57 billion years, is measured in meteorites: radioactive elements in them decay at known rates.</li>
            <li><strong>The history of life</strong> is read from fossils in rock layers, dated with the same radioactive clocks.</li>
          </ul>

          <h2>Two kinds of ruler</h2>
          <p>
            On an even (linear) scale the recent events crowd into the last step. If you want to see
            them apart you need a scale where each step back multiplies the time by ten: a
            <strong> logarithmic</strong> scale. It gives the same space to the stretch from 1,000 to
            10,000 years ago as to the one from 1 to 10 billion years ago. Such a ruler is useful, and
            it hides exactly what the corridor wants to show: how long the past really is.
          </p>
        </>
      ),
      lab: {
        title: "Walking Through Time",
        intro: (
          <>
            <p>
              The bar is the corridor with ten events; the marker is you. The dates are rounded, and
              several are known only roughly.
            </p>
            <ul>
              <li>Walk from the Big Bang to today on the linear scale. Where is the halfway point of the walk in time?</li>
              <li>How far from the end do the dinosaurs die out in a corridor of 46 m? And in one of a kilometre?</li>
              <li>How much time does one step of 70 cm cover?</li>
              <li>Switch to the logarithmic scale. What has it gained and what has it lost?</li>
            </ul>
          </>
        ),
        Component: TimelineLab,
      },
      quiz: [
        {
          q: "About how old is the universe?",
          choices: ["4.6 billion years", "13.8 billion years", "66 million years", "138 billion years"],
          answer: 1,
          explain: "13.8 billion years, from the expansion and the afterglow of the hot beginning.",
        },
        {
          q: "On a corridor that shows the whole history of the universe evenly, where do the Sun and the Earth form?",
          choices: [
            "Right at the beginning",
            "In the last few centimetres",
            "About a third of the way along",
            "About two thirds of the way along",
          ],
          answer: 3,
          explain: "4.6 of 13.8 billion years before the end: one third from the end, two thirds from the start.",
        },
        {
          q: "With 300 million years per metre, how far from the end do the dinosaurs die out (66 million years ago)?",
          choices: ["22 cm", "2.2 m", "6.6 m", "2 mm"],
          answer: 0,
          explain: "66 ÷ 300 = 0.22 m.",
        },
        {
          q: "How is the age of the Solar System measured?",
          choices: [
            "By counting the rings of old trees",
            "From the oldest written records",
            "From the decay of radioactive elements in meteorites",
            "From the number of craters counted on the Earth's surface",
          ],
          answer: 2,
          explain: "Meteorites are leftovers from the beginning; their radioactive clocks give 4.57 billion years.",
        },
        {
          q: "What does a logarithmic time scale do?",
          choices: [
            "It gives every year the same length",
            "It gives every factor of ten in time the same length",
            "It shows only the last thousand years, but in great detail",
            "It runs backwards",
          ],
          answer: 1,
          explain: "Equal steps multiply by ten. Recent events spread out, and the true proportions disappear.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "meteorites-and-impacts",
      unitId: "u5",
      title: "Stones from Space",
      subtitle:
        "Meteorites are the only pieces of other worlds most of us can see up close. What they are, how fast they arrive, and why a lump the size of a house can dig a hole a kilometre across.",
      buildsOn: ["cosmic-timeline"],
      seeAlso: [
        { course: "orbit", slug: "small-bodies", label: { en: "Orbit: Asteroids, Comets and Meteors", de: "Orbit: Asteroiden, Kometen und Sternschnuppen" } },
        { course: "vector", slug: "energy", label: { en: "Vector: Energy", de: "Vector: Energie" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing on the mezzanine</h2>
          <p>
            The Edge of Space Mezzanine overlooks the big hall below. Its theme is what reaches us
            from our near surroundings in space. Among its exhibits are meteorites and a simulator
            of asteroid impacts. How the real simulator works is not in our sources; the lab below is
            our own.
          </p>

          <h2>Three words</h2>
          <ul>
            <li>A <strong>meteoroid</strong> is a piece of rock or metal in space.</li>
            <li>A <strong>meteor</strong> is the streak of light when it burns up in the air: a shooting star.</li>
            <li>A <strong>meteorite</strong> is what reaches the ground.</li>
          </ul>
          <p>
            Most meteorites are fragments of asteroids. About 94 % of those seen to fall are stony,
            about 5 % are iron and nickel, the rest a mixture. Iron meteorites are heavy, attract a
            magnet and look so unlike ordinary stones that they are found far more often than their
            share. A few rare meteorites were knocked off the Moon and Mars by impacts there.
          </p>

          <h2>Speed is what counts</h2>
          <p>
            Anything that falls onto the Earth from far away arrives with at least 11 km/s, and typically with nearer 20 km/s, far faster than any bullet. The energy of motion
            grows with the square of the speed.
          </p>
          <div className="formula">
            E = ½ × m × v²
            <span className="note">m in kilograms, v in metres per second, E in joules. One megaton of TNT is 4.2 × 10¹⁵ J.</span>
          </div>
          <p>
            At 17 km/s every kilogram carries about 35 times the energy of a kilogram of TNT. The
            body does not dig a hole like a shovel: it stops within its own length, and its energy is
            set free as in an explosion. That is why impact craters are round even when the body
            comes in at a slant, and why they are many times wider than the body: about 24 times at Meteor Crater.
          </p>

          <h2>The air as a shield</h2>
          <p>
            Small bodies never reach the ground at full speed. The pressure of the air in front of
            them breaks up stony bodies of up to some tens of metres at a height of several kilometres. In 1908 such a body, 50 to 60 metres across, exploded over the Tunguska region of Siberia and
            flattened the forest over about 2,000 square kilometres, without leaving a crater. Iron
            holds together better: Meteor Crater in Arizona, 1.2 km across, was made about 50,000
            years ago by an iron body about 50 metres across.
          </p>
          <p>
            Large impacts are rare. Bodies of the Tunguska size arrive once in some hundreds to a few thousand years (the estimates differ widely), bodies of a kilometre about every half million years. The one that ended the age of the dinosaurs
            66 million years ago was about 10 km across and left the Chicxulub crater in Mexico, 180 to 200 km wide.
          </p>
        </>
      ),
      lab: {
        title: "An Impact to Scale",
        intro: (
          <>
            <p>
              Choose a body, its speed and its angle. The left panel shows the body and its crater to
              the same scale, the right one its energy on a ladder of powers of ten. The crater sizes follow a power-law rule of the kind used for impacts into rock, with its constant set so that the Meteor Crater case (iron, 50 m, about 13 km/s, at 45°) comes out near 1.2 km. Take the result as an order of magnitude: the readout is rounded to two figures, which is more than the rule can vouch for, and for bodies of kilometres the rule falls short, because very large craters collapse and widen. The rule for break-up in the air is rough.
            </p>
            <ul>
              <li>Take iron, 50 m, about 13 km/s. How does the crater compare with Meteor Crater?</li>
              <li>Double the speed. By what factor does the energy grow? And the crater?</li>
              <li>Change stone for ice of the same size, and then for iron.</li>
              <li>How big must a stony body be to reach the ground whole in our model?</li>
            </ul>
          </>
        ),
        Component: ImpactLab,
      },
      quiz: [
        {
          q: "What is a meteorite?",
          choices: [
            "A streak of light in the sky made by a grain of dust that burns up",
            "A comet with a tail",
            "A piece of rock or metal from space that has reached the ground",
            "A crater on the Moon",
          ],
          answer: 2,
          explain: "Meteoroid in space, meteor as the light in the air, meteorite on the ground.",
        },
        {
          q: "What are most meteorites that are seen to fall made of?",
          choices: ["Stone", "Iron", "Ice", "Glass"],
          answer: 0,
          explain: "About 94 % are stony. Irons are easier to recognise and so are found more often than they fall.",
        },
        {
          q: "A body hits at twice the speed. How does its energy of motion change?",
          choices: ["It stays the same", "It doubles", "It halves", "It becomes four times as large"],
          answer: 3,
          explain: "E = ½mv²: twice the speed gives four times the energy.",
        },
        {
          q: "Why are impact craters nearly always round, even after a slanting impact?",
          choices: [
            "Because the bodies are round",
            "Because the energy is set free like an explosion at one point",
            "Because the Earth's rotation smooths them into circles over the years",
            "Because rain wears the corners away",
          ],
          answer: 1,
          explain: "The body stops within its own length and the shock spreads evenly in all directions.",
        },
        {
          q: "Why did the Tunguska event of 1908 leave no crater?",
          choices: [
            "The body was made of gas",
            "It fell into the sea",
            "The body broke up and exploded in the air",
            "The crater has been filled in by a lake since",
          ],
          answer: 2,
          explain: "A stony body of about fifty metres is torn apart by the air pressure. The blast wave reached the ground, the body did not.",
        },
      ],
      problems: [
        {
          prompt: "A meteoroid of 1,000 kg hits the air at 20 km/s. What is its energy of motion, in billions of joules (GJ)?",
          answer: 200,
          unit: "GJ",
          hint: "E = ½ × m × v² with v = 20,000 m/s.",
          explain: "½ × 1,000 × 20,000² = 2 × 10¹¹ J = 200 GJ.",
        },
        {
          prompt: "An iron ball 50 m across has a volume of about 65,400 m³. Iron meteorites have a density of about 7,800 kg/m³. What is its mass in millions of tonnes?",
          answer: 0.51,
          unit: "million t",
          hint: "Mass = volume × density; 1 tonne = 1,000 kg.",
          explain: "65,400 × 7,800 = 5.1 × 10⁸ kg = 510,000 t = 0.51 million tonnes.",
        },
        {
          prompt: "Meteor Crater is 1,200 m across and the body was about 50 m across. How many times wider than the body is the crater?",
          answer: 24,
          unit: "times",
          hint: "Divide the two widths.",
          explain: "1,200 ÷ 50 = 24.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "cloud-and-spark-chambers",
      unitId: "u5",
      title: "Cloud and Spark Chambers",
      subtitle:
        "Particles from space pass through you every second. Two instruments make their paths visible: one as trails of mist, the other as rows of sparks.",
      buildsOn: ["tesla-coil"],
      seeAlso: [
        { course: "vector", slug: "quanta", label: { en: "Vector: Quanta", de: "Vector: Quanten" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing in front of two particle detectors</h2>
          <p>
            On the mezzanine there are a cloud chamber and a spark chamber. Both show something that
            is always present and never noticed: fast charged particles that fly through the room,
            the glass and the visitors. Our lab shows a cloud chamber in the form usual for such
            exhibits; the details of the real one are not in our sources.
          </p>

          <h2>Where the particles come from</h2>
          <p>
            <strong>Cosmic rays</strong> are atomic nuclei, mostly protons, that arrive from space
            with enormous energy. They strike atoms high in the air and set off showers of new
            particles. What reaches the ground is mostly <strong>muons</strong>: heavy cousins of the
            electron that live for only two millionths of a second. About one muon a minute passes
            through every square centimetre at sea level, roughly one a second through your hand.
            The rest of what a chamber shows comes from natural radioactivity in the air and the
            walls.
          </p>

          <h2>The cloud chamber: a trail of mist</h2>
          <p>
            A cloud chamber holds air saturated with alcohol vapour above a very cold plate. Just
            above the plate the vapour is ready to condense but has nothing to condense on. A charged
            particle flying through knocks electrons off the molecules in its way and leaves a line
            of charged molecules, <strong>ions</strong>. Droplets form on them, and for a second or
            two a white trail hangs in the box, like the trail behind an aircraft.
          </p>
          <p>The look of a trail tells who made it:</p>
          <ul>
            <li><strong>Alpha particles</strong> (helium nuclei from radioactive decay): short, thick, straight, only a few centimetres long.</li>
            <li><strong>Beta particles</strong> (electrons): thin and crooked, because the light electron is pushed about at every collision.</li>
            <li><strong>Muons</strong>: thin, long and dead straight, right across the chamber, mostly from above.</li>
          </ul>

          <h2>The spark chamber: a row of sparks</h2>
          <p>
            A spark chamber is a stack of metal plates in a gas, with a high voltage between
            neighbouring plates that is just too low to spark by itself. A passing particle leaves
            ions in each gap, the gas conducts along that line, and a spark jumps in every gap at the
            place where the particle went through. The row of sparks draws the path. It is the same
            breakdown of a gas as in the Tesla coil upstairs, set off by a single particle.
          </p>
          <div className="callout note">
            <span className="co-title">Higher up there are more</span>
            <p>
              The air absorbs part of the showers, so the number of muons grows with altitude. In the
              lab we use a rough rule of our own: a factor of 2.7 for every 5 km. Measured values
              depend on energy and direction.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Whose Track Is That?",
        intro: (
          <>
            <p>
              A look into a cloud chamber from above. Every look is a new, seeded set of tracks, and
              one of them is marked.
            </p>
            <ul>
              <li>Name the marked track from its look, ten times in a row.</li>
              <li>Count the muons in several looks at sea level. How much does the number vary?</li>
              <li>Take the chamber up a mountain. What changes, and what stays?</li>
            </ul>
          </>
        ),
        Component: ChamberLab,
      },
      quiz: [
        {
          q: "What makes the white trails in a cloud chamber?",
          choices: [
            "Droplets that condense on the ions a charged particle leaves behind",
            "The particles themselves, glowing as they cool down in the cold vapour",
            "Smoke from tiny fires",
            "Scratches on the glass",
          ],
          answer: 0,
          explain: "We see the particle's wake, as with the trail of an aircraft, not the particle.",
        },
        {
          q: "Which track do you expect from an alpha particle?",
          choices: [
            "Thin and crooked",
            "Long, thin and straight across the chamber",
            "Short, thick and straight",
            "A closed circle",
          ],
          answer: 2,
          explain: "Alpha particles are heavy and doubly charged: they ionise strongly and stop after a few centimetres.",
        },
        {
          q: "What are most of the cosmic-ray particles that reach the ground?",
          choices: ["Protons", "Alpha particles", "Light particles (photons)", "Muons"],
          answer: 3,
          explain: "The original nuclei hit the air high up; of the showers they start, mostly muons reach sea level.",
        },
        {
          q: "How does a spark chamber show the path of a particle?",
          choices: [
            "The particle heats the plates along its path until they glow for a moment",
            "Sparks jump between the plates where the particle has ionised the gas",
            "The particle leaves holes in the plates",
            "A camera follows the particle",
          ],
          answer: 1,
          explain: "The voltage is just below breakdown; the particle's ion trail tips the balance in each gap.",
        },
        {
          q: "You carry a cloud chamber from sea level up a high mountain. What do you expect?",
          choices: [
            "No tracks at all",
            "Fewer muon tracks",
            "More muon tracks",
            "Only alpha tracks",
          ],
          answer: 2,
          explain: "Less air above means less of the showers has been absorbed.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "the-moon-globe",
      unitId: "u5",
      title: "The Globe of the Moon",
      subtitle:
        "A globe shows what no one on Earth has ever seen in the sky: the Moon from all sides. Why we always see the same face, what the dark patches are, and why we still see more than half.",
      buildsOn: ["moon-phases-and-eclipses"],
      seeAlso: [
        { course: "orbit", slug: "moon-phases-and-eclipses", label: { en: "Orbit: Moon Phases and Eclipses", de: "Orbit: Mondphasen und Finsternisse" } },
      ],
      Theory: () => (
        <>
          <h2>You are standing beside a large globe of the Moon</h2>
          <p>
            Also on the mezzanine is a large globe of the Moon. You can walk around a
            globe. With the real Moon that is not possible: it shows us one face only.
          </p>

          <h2>One turn per orbit</h2>
          <p>
            The Moon turns on its axis exactly once in the time it takes to go round the Earth: 27.3
            days. That is no accident. The Earth raised tides in the body of the young Moon, and
            their friction braked its spin until the same side faced us for good. This is called
            <strong> tidal locking</strong>, and nearly all large moons in the Solar System are locked
            in the same way.
          </p>
          <div className="callout note">
            <span className="co-title">There is no dark side</span>
            <p>
              The far side of the Moon is not dark. It has day and night like the near side, each two
              weeks long. At New Moon, when the near side is dark, the far side is in full sunlight.
              It was first photographed in 1959, by a space probe.
            </p>
          </div>

          <h2>Seas and highlands</h2>
          <p>
            The dark patches that make the “man in the Moon” were taken for seas by early observers
            and named <strong>maria</strong> (Latin for seas, singular <em>mare</em>). They are plains
            of dark lava that flooded huge impact basins, most of it more than three billion years ago. The
            bright regions are the older highlands, covered with craters. The far side has almost no
            maria; its crust is thicker.
          </p>
          <p>
            Nearly all lunar craters come from impacts. With no air, no water and no moving plates,
            nothing wipes them away, so the Moon keeps a record that the Earth has lost. Young craters
            such as Tycho are surrounded by bright rays of thrown-out rock. The first people on the
            Moon landed in the Sea of Tranquillity in July 1969.
          </p>

          <h2>Fifty-nine per cent</h2>
          <p>
            The Moon&apos;s spin is steady, but its orbit is an ellipse, and it moves faster when it
            is near the Earth. Spin and orbit get out of step by up to 8° either way during a month,
            and we see a little round the eastern and the western edge in turn. The orbit is also
            tilted against the Moon&apos;s equator, so that we look over the north pole and the south
            pole in turn. These slow noddings are called <strong>libration</strong>. Added up over
            time they show us 59 % of the surface. The other 41 % cannot be seen from the Earth at
            all.
          </p>
        </>
      ),
      lab: {
        title: "A Moon to Walk Around",
        intro: (
          <>
            <p>
              The globe carries twenty features at rounded positions. Turn it freely, or switch to the
              view from Earth and let a month pass. The right panel shows the Moon on its orbit with a
              mark on one spot of its surface. One month shows about 56 % of the surface; over many
              months, as the two noddings drift against each other, the share grows towards 59 %.
            </p>
            <ul>
              <li>Find the Sea of Tranquillity, Tycho and Copernicus on the near side.</li>
              <li>Turn the globe to the far side. What is different?</li>
              <li>In the view from Earth, run through a month and watch the edge. Which feature near the rim comes and goes?</li>
              <li>How much of the surface have you seen after one month? Then switch the Moon&apos;s rotation off.</li>
            </ul>
          </>
        ),
        Component: MoonGlobeLab,
      },
      quiz: [
        {
          q: "Why do we always see the same side of the Moon?",
          choices: [
            "Because the Moon does not rotate",
            "Because the Moon turns once on its axis for each orbit around the Earth",
            "Because the far side is always dark",
            "Because the Earth turns at exactly the same rate as the Moon moves around it",
          ],
          answer: 1,
          explain: "One turn per orbit keeps one face towards us. Without any rotation we would see every side in the course of a month.",
        },
        {
          q: "What are the maria, the dark patches on the Moon?",
          choices: [
            "Seas of water",
            "Shadows of mountains",
            "Forests",
            "Plains of dark lava in old impact basins",
          ],
          answer: 3,
          explain: "Lava flooded the largest basins, most of it more than three billion years ago.",
        },
        {
          q: "When is the far side of the Moon in full sunlight?",
          choices: ["At New Moon", "At Full Moon", "Never", "Only during an eclipse of the Moon"],
          answer: 0,
          explain: "At New Moon the Sun stands behind the Moon as seen from Earth and lights the side turned away from us.",
        },
        {
          q: "How much of the Moon's surface can be seen from Earth over time?",
          choices: ["Exactly 50 %", "About 41 %", "About 59 %", "100 %"],
          answer: 2,
          explain: "Libration lets us look a little round every edge in turn.",
        },
        {
          q: "Why does the Moon have so many more craters than the Earth?",
          choices: [
            "It was hit far more often than the Earth because it has no magnetic field",
            "Its gravity attracts more bodies",
            "Its craters are volcanoes",
            "Without air, water and moving plates nothing wears its craters away",
          ],
          answer: 3,
          explain: "The Earth was hit just as hard, but weather and geology have removed nearly all traces.",
        },
      ],
    },
  ],
};

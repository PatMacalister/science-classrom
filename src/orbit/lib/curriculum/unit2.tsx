import type { UnitModule } from "./types";
import { CannonLab, KeplerLab } from "@/orbit/components/labs/labs-unit2";

export const unit2: UnitModule = {
  unit: {
    id: "u2",
    num: 2,
    title: "Gravity and Orbits",
    blurb:
      "Why the planets move the way they do. Kepler read three rules out of years of measurements; Newton showed that all three follow from one force. Along the way, an orbit turns out to be nothing more than falling and missing.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "keplers-laws",
      unitId: "u2",
      title: "Kepler's Laws: The Shape and Rhythm of Orbits",
      subtitle:
        "Planets move on ellipses, speed up near the Sun and slow down far from it, and their years grow in a strict proportion to their distance. Three rules, found in a pile of numbers about Mars.",
      buildsOn: ["small-bodies"],
      Theory: () => (
        <>
          <h2>A problem with Mars</h2>
          <p>
            For two thousand years astronomers assumed that heavenly motion must be built from
            perfect circles. Around 1600 the Danish astronomer Tycho Brahe measured planetary
            positions, by eye, more precisely than anyone before him. His assistant Johannes Kepler
            spent years trying to fit Tycho&rsquo;s positions of Mars with circles and kept missing
            by 8 arcminutes — about a quarter of the Moon&rsquo;s width. He trusted the data over
            the tradition, threw out the circles, and found three laws that still hold.
          </p>

          <h2>First law: orbits are ellipses</h2>
          <p>
            Every planet moves on an <strong>ellipse</strong> with the Sun at one{" "}
            <strong>focus</strong> — not at the centre. An ellipse is described by two numbers: its{" "}
            <strong>semi-major axis</strong> <em>a</em>, half its longest diameter, which is the
            planet&rsquo;s average distance; and its <strong>eccentricity</strong> <em>e</em>, how
            stretched it is, from 0 (a circle) towards 1 (a long thin cigar).
          </p>
          <div className="formula">
            perihelion = a(1 − e)    aphelion = a(1 + e)
            <span className="note">closest and farthest distances from the Sun</span>
          </div>
          <p>
            Most planetary orbits are nearly circular: Earth&rsquo;s eccentricity is 0.017, so its
            distance from the Sun swings by only ±1.7%, between 147.1 and 152.1 million km.
            Mercury&rsquo;s is 0.21 and Mars&rsquo;s 0.09 — the stretch Kepler caught. Comets are
            the extreme: Halley&rsquo;s orbit has e = 0.97 and reaches from inside Venus&rsquo;s
            orbit to beyond Neptune&rsquo;s.
          </p>

          <h2>Second law: equal areas in equal times</h2>
          <p>
            Draw a line from the Sun to the planet. As the planet moves, that line sweeps out{" "}
            <strong>equal areas in equal times</strong>. Near the Sun the line is short, so the
            planet must move fast to sweep the same area; far from the Sun it creeps.
          </p>
          <div className="formula">
            v<sub>perihelion</sub> ÷ v<sub>aphelion</sub> = (1 + e) ÷ (1 − e)
            <span className="note">Earth: 30.3 km/s in early January, 29.3 km/s in early July</span>
          </div>
          <p>
            You can feel this in the calendar. Earth is closest to the Sun in January and moves
            fastest then, so it covers the half of its orbit from the September equinox to the
            March equinox in about 179 days, but needs about 186 days for the other half. The
            northern summer half-year is a week longer than the southern one.
          </p>

          <h2>Third law: P² = a³</h2>
          <p>
            The farther out a planet, the longer its year — and not just in proportion. Kepler
            found that the square of the period grows as the cube of the distance. With the period{" "}
            <em>P</em> in years and the semi-major axis <em>a</em> in AU, for anything orbiting the
            Sun:
          </p>
          <div className="formula">
            P² = a³
            <span className="note">Jupiter: a = 5.20 AU, so P = 5.20<sup>1.5</sup> = 11.9 years</span>
          </div>
          <table>
            <thead>
              <tr><th>Planet</th><th>a (AU)</th><th>a³</th><th>P (years)</th><th>P²</th></tr>
            </thead>
            <tbody>
              <tr><td>Mercury</td><td>0.387</td><td>0.058</td><td>0.241</td><td>0.058</td></tr>
              <tr><td>Earth</td><td>1.000</td><td>1.000</td><td>1.000</td><td>1.000</td></tr>
              <tr><td>Mars</td><td>1.524</td><td>3.54</td><td>1.881</td><td>3.54</td></tr>
              <tr><td>Jupiter</td><td>5.203</td><td>140.8</td><td>11.86</td><td>140.7</td></tr>
              <tr><td>Saturn</td><td>9.537</td><td>867</td><td>29.46</td><td>868</td></tr>
              <tr><td>Neptune</td><td>30.07</td><td>27,190</td><td>164.8</td><td>27,160</td></tr>
            </tbody>
          </table>
          <p>
            The third law is a cosmic measuring tool: time a body&rsquo;s period and you know its
            distance. Newton later showed that the full version contains the mass of what is
            being orbited, so the same rule weighs stars, planets with moons, and the black hole at
            the centre of our galaxy.
          </p>

          <div className="callout note">
            <span className="co-title">The orbit doesn&rsquo;t care about the planet</span>
            <p>
              The third law does not contain the planet&rsquo;s mass. A grain of dust and Jupiter at
              the same distance take the same time to go round. What sets the rhythm is the mass
              of the Sun.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Equal Areas, Equal Times",
        intro: (
          <>
            <p>
              A planet on an ellipse with the Sun at one focus. Every fixed slice of time it paints
              a wedge from the Sun to its path: watch the wedges come out long and thin near
              aphelion and short and fat near perihelion, yet always the same area. On the right,
              every planet&rsquo;s distance and period on logarithmic axes, with your orbit as the
              moving dot. The animation runs at one orbit per 12 seconds whatever the period, so
              the change of speed along the orbit is real but the overall pace is not.
            </p>
            <ul>
              <li>Start with a circle (e = 0). Are the wedges all alike?</li>
              <li>Stretch to e = 0.6. Compare the speeds at perihelion and aphelion with (1 + e) ÷ (1 − e).</li>
              <li>Move the semi-major axis from 1 AU to 4 AU. How many times longer is the year?</li>
              <li>Pick the Halley preset. Why does a comet spend so little of its time near the Sun?</li>
            </ul>
          </>
        ),
        Component: KeplerLab,
      },
      problems: [
        {
          prompt: "An asteroid orbits the Sun with a semi-major axis of 4.0 AU. What is its orbital period in years?",
          answer: 8,
          unit: "years",
          tolerancePct: 1,
          hint: "P² = a³, so P = a^1.5 = √(a³).",
          explain: "a³ = 64, and √64 = 8. The asteroid takes 8 years to go round once.",
        },
        {
          prompt: "A body takes 27 years to orbit the Sun once. What is its semi-major axis in AU?",
          answer: 9,
          unit: "AU",
          tolerancePct: 1,
          hint: "a³ = P², so a = P^(2/3): square the period, then take the cube root.",
          explain: "P² = 729, and the cube root of 729 is 9. The body orbits at 9 AU, close to Saturn's distance.",
        },
        {
          prompt: "Halley's Comet has a semi-major axis of 17.8 AU. What is its period in years?",
          answer: 75.1,
          unit: "years",
          tolerancePct: 2,
          hint: "P = 17.8^1.5 = 17.8 × √17.8.",
          explain: "√17.8 = 4.22, and 17.8 × 4.22 = 75.1 years — the famous 75-to-76-year return.",
        },
      ],
      quiz: [
        {
          q: "Where is the Sun in a planet's elliptical orbit?",
          choices: [
            "At the centre of the ellipse",
            "At one focus of the ellipse",
            "On the ellipse itself",
            "It moves around between the two foci",
          ],
          answer: 1,
          explain: "Kepler's first law: each orbit is an ellipse with the Sun at one focus. The other focus is empty.",
        },
        {
          q: "Where in its orbit does a planet move fastest?",
          choices: [
            "At aphelion, farthest from the Sun",
            "Halfway between perihelion and aphelion",
            "It moves at the same speed everywhere",
            "At perihelion, closest to the Sun",
          ],
          answer: 3,
          explain: "Equal areas in equal times: near the Sun the line to the planet is short, so the planet must cover more path to sweep the same area.",
        },
        {
          q: "An orbit has eccentricity 0.5. How much faster is the planet at perihelion than at aphelion?",
          choices: [
            "Three times as fast",
            "1.5 times as fast",
            "Twice as fast",
            "The same speed",
          ],
          answer: 0,
          explain: "v_p ÷ v_a = (1 + e) ÷ (1 − e) = 1.5 ÷ 0.5 = 3.",
        },
        {
          q: "A planet orbits four times as far from the Sun as Earth (a = 4 AU). How long is its year?",
          choices: [
            "4 years",
            "8 years",
            "16 years",
            "64 years",
          ],
          answer: 1,
          explain: "P² = a³ = 64, so P = 8 years — twice as long as simple proportion would suggest.",
        },
        {
          q: "What does Kepler's third law tell you about a dust grain and Jupiter orbiting at the same distance?",
          choices: [
            "The dust grain goes round much faster because it is lighter",
            "Jupiter goes round faster because its gravity is stronger",
            "They take the same time, because the period depends on the Sun's mass, not theirs",
            "The dust grain cannot orbit at that distance",
          ],
          answer: 2,
          explain: "The planet's own mass does not appear in P² = a³. The Sun's mass sets the rhythm for everything orbiting it.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "gravity-and-orbits",
      unitId: "u2",
      title: "Newton's Cannonball: Falling Around the World",
      subtitle:
        "Fire a ball sideways fast enough and the ground curves away beneath it as fast as it falls. That is all an orbit is — and it is why astronauts float while gravity still holds them almost as firmly as it holds you.",
      buildsOn: ["keplers-laws"],
      seeAlso: [
        {
          course: "vector",
          slug: "gravity",
          label: { en: "Vector: gravity and orbits from the mechanics side", de: "Vector: Schwerkraft und Umlaufbahnen aus Sicht der Mechanik" },
        },
      ],
      Theory: () => (
        <>
          <h2>One force for the apple and the Moon</h2>
          <p>
            Kepler described how the planets move but not why. Newton supplied the why in 1687:
            every mass pulls on every other mass with a force that grows with both masses and
            weakens with the square of the distance between them.
          </p>
          <div className="formula">
            F = G · M · m ÷ r²
            <span className="note">G = 6.674 × 10⁻¹¹ N·m²/kg² — double the distance, a quarter of the pull</span>
          </div>
          <p>
            For a body near a planet the useful number is <strong>GM</strong>, the planet&rsquo;s
            mass times G. Earth&rsquo;s is 3.986 × 10¹⁴ m³/s², and at the surface (r = 6,371 km) it
            gives the familiar 9.81 m/s². Newton&rsquo;s triumph was showing that the same pull
            that drops an apple also bends the Moon&rsquo;s path, and that Kepler&rsquo;s three laws
            follow from it mathematically.
          </p>

          <h2>The cannon on the mountain</h2>
          <p>
            Newton illustrated the idea with a thought experiment. Put a cannon on a mountain so
            high that the air does not matter, and fire horizontally. A slow ball curves down and
            lands nearby. A faster one lands farther away. But Earth is round: its surface curves
            down by about 5 m over every 8 km. Fire at about <strong>8 km/s</strong> and in the
            second it takes the ball to fall 5 m, it has also travelled 8 km sideways — the ground
            has dropped away just as far. The ball keeps falling and keeps missing. It is in orbit.
          </p>
          <div className="formula">
            v<sub>circ</sub> = √(GM ÷ r)
            <span className="note">at 400 km altitude (the ISS): r = 6,771 km, v = 7.67 km/s, one lap every 92 minutes</span>
          </div>
          <p>
            Faster than that, the orbit becomes an ellipse that climbs higher on the far side of
            Earth. Faster still and the ball never comes back. That threshold is the{" "}
            <strong>escape speed</strong>, exactly √2 times the circular speed at the same
            distance:
          </p>
          <div className="formula">
            v<sub>esc</sub> = √(2GM ÷ r) = √2 · v<sub>circ</sub>
            <span className="note">from Earth&rsquo;s surface: 11.2 km/s; from 400 km up: 10.9 km/s</span>
          </div>
          <p>
            Higher orbits are slower and longer, just as Kepler&rsquo;s third law says. GPS
            satellites at 20,200 km altitude move at 3.9 km/s and go round twice a day. At 35,786
            km a circular orbit takes exactly one sidereal day, so a satellite there hangs over the
            same spot on the equator — the <strong>geostationary orbit</strong> of TV and weather
            satellites.
          </p>

          <h2>Why astronauts float</h2>
          <p>
            At the height of the International Space Station gravity is still about{" "}
            <strong>89%</strong> as strong as on the ground. Astronauts float not because gravity
            is missing but because they and their station are falling together, all the time, at
            the same rate. Nothing pushes up against their feet, so they feel weightless. You
            feel the same for a moment at the top of a trampoline bounce or on a roller-coaster
            crest. Physicists call it <strong>free fall</strong>, and an orbit is free fall that
            never ends.
          </p>

          <div className="callout tip">
            <span className="co-title">Launching east</span>
            <p>
              Earth&rsquo;s rotation carries a launch pad on the equator eastward at 465 m/s, a free
              head start towards the 7.7 km/s a rocket needs. That is why most rockets launch
              towards the east, and why spaceports sit as close to the equator as their country
              allows: Kourou in French Guiana at 5° N, Cape Canaveral at 28.5° N.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Newton's Mountain",
        intro: (
          <>
            <p>
              A cannon on a mountain so high that it reaches the altitude you choose, firing
              horizontally. There is no air in this model, so nothing slows the ball except gravity,
              calculated from Earth&rsquo;s real mass and radius. Each shot leaves its track, so you
              can compare up to five. The mountain is absurd; the physics is not. Time runs faster
              for higher orbits, so every shot takes a few seconds to watch.
            </p>
            <ul>
              <li>From 400 km, fire at 5 km/s, then 7 km/s. Where does each land?</li>
              <li>Find the speed that gives a circle and compare it with the readout for circular speed.</li>
              <li>Try a little more, then a lot more. When does the ball escape for good?</li>
              <li>Switch to the geostationary height. Why is the circular speed so much lower there?</li>
            </ul>
          </>
        ),
        Component: CannonLab,
      },
      problems: [
        {
          prompt: "Earth's GM is 3.986 × 10¹⁴ m³/s². What is the circular orbital speed at 400 km altitude, where r = 6,771 km? Answer in km/s.",
          answer: 7.67,
          unit: "km/s",
          tolerancePct: 1,
          hint: "v = √(GM ÷ r), with r in metres: 6.771 × 10⁶ m.",
          explain: "3.986 × 10¹⁴ ÷ 6.771 × 10⁶ = 5.887 × 10⁷ m²/s², and its square root is 7,673 m/s = 7.67 km/s.",
        },
        {
          prompt: "What is the escape speed from Earth's surface (r = 6,371 km, GM = 3.986 × 10¹⁴ m³/s²)? Answer in km/s.",
          answer: 11.19,
          unit: "km/s",
          tolerancePct: 1,
          hint: "v_esc = √(2GM ÷ r).",
          explain: "2 × 3.986 × 10¹⁴ ÷ 6.371 × 10⁶ = 1.251 × 10⁸ m²/s², and its square root is 11,186 m/s ≈ 11.2 km/s.",
        },
        {
          prompt: "The International Space Station moves at 7.67 km/s on a circle of radius 6,771 km. How many minutes does one orbit take?",
          answer: 92.4,
          unit: "min",
          tolerancePct: 1,
          hint: "Period = circumference ÷ speed = 2πr ÷ v.",
          explain: "2π × 6,771 km = 42,543 km, and 42,543 ÷ 7.67 = 5,547 s = 92.4 minutes. Astronauts see about 16 sunrises a day.",
        },
      ],
      quiz: [
        {
          q: "Gravity between two masses depends on distance. What happens to the pull if the distance doubles?",
          choices: [
            "It halves",
            "It doubles",
            "It stays the same",
            "It falls to a quarter",
          ],
          answer: 3,
          explain: "Gravity follows an inverse-square law: F ∝ 1/r². Twice the distance gives (1/2)² = 1/4 of the force.",
        },
        {
          q: "In Newton's thought experiment, what makes the cannonball go into orbit rather than land?",
          choices: [
            "It moves sideways so fast that Earth's surface curves away beneath it as fast as it falls",
            "It rises above Earth's gravity",
            "The cannon fires it upwards at a steep angle",
            "The air holds it up",
          ],
          answer: 0,
          explain: "The ball never stops falling. At about 8 km/s near Earth, the ground curves down as fast as the ball drops, so it keeps missing.",
        },
        {
          q: "Why do astronauts on the ISS float?",
          choices: [
            "There is no gravity in space",
            "Gravity at 400 km is too weak to notice",
            "They and the station fall freely together, so nothing presses against them",
            "The station spins to cancel gravity",
          ],
          answer: 2,
          explain: "Gravity at the ISS is still about 89% of its surface value. Everything falls together, so nothing pushes back: that is weightlessness.",
        },
        {
          q: "How does the escape speed compare with the circular orbital speed at the same distance?",
          choices: [
            "They are equal",
            "Escape speed is √2, about 1.41, times as large",
            "Escape speed is twice as large",
            "Escape speed is smaller",
          ],
          answer: 1,
          explain: "v_esc = √(2GM/r) and v_circ = √(GM/r), so their ratio is always √2.",
        },
        {
          q: "Why do geostationary satellites orbit so far out, at 35,786 km altitude?",
          choices: [
            "Only there is the orbital period exactly one day, so they stay above one spot on the equator",
            "Closer in they would hit the Moon",
            "That is as high as rockets can reach",
            "There is no air resistance at all below that height",
          ],
          answer: 0,
          explain: "Higher orbits take longer. At that one radius the period matches Earth's rotation, so the satellite hangs over the same place.",
        },
      ],
    },
  ],
};

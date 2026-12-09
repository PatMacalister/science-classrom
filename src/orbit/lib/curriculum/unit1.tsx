import type { UnitModule } from "./types";
import { CometLab, FrostLineLab, ScaleModelLab } from "@/orbit/components/labs/labs-unit1";

export const unit1: UnitModule = {
  unit: {
    id: "u1",
    num: 1,
    title: "The Solar System",
    blurb:
      "One star, eight planets and a swarm of leftovers. Get the scale right first — the sizes and the distances refuse to fit on one page — then see why rocky worlds sit near the Sun, giants farther out, and comets come from the cold edge.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "solar-system-scale",
      unitId: "u1",
      title: "The Scale of the Solar System",
      subtitle:
        "If the Sun were a football, Earth would be a peppercorn 24 metres away and Neptune a pea most of a kilometre off. Every picture you have seen of the Solar System is lying to you about this.",
      buildsOn: ["seasons"],
      Theory: () => (
        <>
          <h2>A ruler for the planets</h2>
          <p>
            Kilometres are hopeless for the Solar System; the numbers run to nine and ten digits
            and stop meaning anything. Astronomers use Earth&rsquo;s average distance from the Sun
            as the yardstick instead: the <strong>astronomical unit</strong>, AU. Since 2012 it is
            defined as exactly 149,597,870,700 m — call it 150 million km. Mercury orbits at 0.39
            AU, Jupiter at 5.2 AU, Neptune at 30 AU.
          </p>
          <p>
            The second ruler is time. Light crosses space at 299,792 km/s, faster than anything
            else, yet the Solar System is big enough to make it wait:
          </p>
          <div className="formula">
            t = d ÷ c
            <span className="note">1 AU ÷ 299,792 km/s = 499 s — sunlight is 8 minutes 19 seconds old when it reaches you</span>
          </div>
          <table>
            <thead>
              <tr>
                <th>Planet</th>
                <th>Mean distance</th>
                <th>Diameter</th>
                <th>Size (Earth = 1)</th>
                <th>Light travel time from the Sun</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Mercury</td><td>0.39 AU</td><td>4,879 km</td><td>0.38</td><td>3.2 min</td></tr>
              <tr><td>Venus</td><td>0.72 AU</td><td>12,104 km</td><td>0.95</td><td>6.0 min</td></tr>
              <tr><td>Earth</td><td>1.00 AU</td><td>12,742 km</td><td>1</td><td>8.3 min</td></tr>
              <tr><td>Mars</td><td>1.52 AU</td><td>6,779 km</td><td>0.53</td><td>12.7 min</td></tr>
              <tr><td>Jupiter</td><td>5.20 AU</td><td>139,820 km</td><td>11.0</td><td>43 min</td></tr>
              <tr><td>Saturn</td><td>9.54 AU</td><td>116,460 km</td><td>9.1</td><td>1.3 h</td></tr>
              <tr><td>Uranus</td><td>19.2 AU</td><td>50,724 km</td><td>4.0</td><td>2.7 h</td></tr>
              <tr><td>Neptune</td><td>30.1 AU</td><td>49,244 km</td><td>3.9</td><td>4.2 h</td></tr>
            </tbody>
          </table>
          <p>
            Engineers live with these delays. A command sent to a Mars rover arrives between 3 and
            22 minutes later, depending on where both planets are in their orbits, so rovers drive
            themselves between instructions. Voyager 1, the most distant spacecraft, is now about
            170 AU away; its faint radio whisper takes close to a full day to reach us.
          </p>

          <h2>Sizes and distances refuse to share a page</h2>
          <p>
            The Sun is 1.39 million km across, 109 times Earth. Shrink everything by the same
            factor until the Sun is a football 22 cm wide, and you get a model you could walk:
          </p>
          <ul>
            <li>Earth is a <strong>2 mm</strong> peppercorn <strong>24 m</strong> from the ball; the Moon a grain of sand 6 cm from Earth.</li>
            <li>Jupiter is a <strong>2.2 cm</strong> marble <strong>123 m</strong> away — a long football pitch.</li>
            <li>Neptune is an <strong>8 mm</strong> pea <strong>710 m</strong> away.</li>
            <li>The nearest other star, Proxima Centauri, would be another football some <strong>6,300 km</strong> away — roughly Berlin to New York.</li>
          </ul>
          <p>
            That is why every textbook diagram of the Solar System is wrong. If the planets were
            drawn big enough to see, the distances would not fit; if the distances fit, the planets
            would be smaller than the dot on this i. Almost all of the Solar System is empty space.
          </p>

          <h2>Light-years</h2>
          <p>
            Beyond the planets even the AU becomes clumsy. A <strong>light-year</strong> is the
            distance light travels in a year: 9.46 trillion km, or 63,000 AU. It is a distance,
            not a time. Proxima Centauri is 4.24 light-years away, which also means you see it as it
            was 4.24 years ago. Looking out is always looking back.
          </p>

          <div className="callout note">
            <span className="co-title">Mass, not size</span>
            <p>
              The Sun holds <strong>99.86%</strong> of all the mass in the Solar System; Jupiter
              holds most of the rest. When we say the planets orbit the Sun, the numbers back it up:
              everything else is rounding error. Strictly, the Sun and Jupiter orbit their common
              centre of mass, which lies just outside the Sun&rsquo;s surface — a wobble you will
              meet again when we hunt planets around other stars.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Walkable Solar System",
        intro: (
          <>
            <p>
              Choose how big the model Sun is and the lab scales everything else by the same factor.
              Top: the planets side by side at their true relative sizes, with the edge of the Sun
              looming at the left. Middle: their true distances on one line, Sun to Neptune. Fire a
              light pulse from the Sun and watch it crawl outward, with a clock counting real
              time. The pulse is sped up by the factor you choose; everything else is to scale.
            </p>
            <ul>
              <li>Pick the football Sun. How far would you have to walk to reach Earth, and how big is Earth in your hand?</li>
              <li>Find a Sun size that puts Neptune about 1 km away.</li>
              <li>Send a light pulse and stop it when it passes Jupiter: how many real minutes have passed?</li>
              <li>Look at the inner four planets on the distance line. Why do they crowd together?</li>
            </ul>
          </>
        ),
        Component: ScaleModelLab,
      },
      problems: [
        {
          prompt: "How long does sunlight take to travel 1 AU (149.6 million km) at 299,792 km/s? Answer in seconds.",
          answer: 499,
          unit: "s",
          tolerancePct: 1,
          hint: "t = d ÷ c, with both in kilometres.",
          explain: "149,600,000 ÷ 299,792 = 499 s, or 8 min 19 s.",
        },
        {
          prompt: "Neptune is 30.1 AU from the Sun, and light needs 499 s per AU. How many hours does sunlight take to reach Neptune?",
          answer: 4.17,
          unit: "h",
          tolerancePct: 2,
          hint: "Multiply 30.1 by 499 s, then divide by 3,600.",
          explain: "30.1 × 499 s = 15,020 s, and 15,020 ÷ 3,600 = 4.17 h.",
        },
        {
          prompt: "In a model where the Sun is 1.39 m across (a scale of 1 to 1 billion), how many metres from the model Sun does Earth go? (1 AU = 149.6 million km)",
          answer: 149.6,
          unit: "m",
          tolerancePct: 1,
          hint: "Divide the real distance in metres by 1,000,000,000.",
          explain: "149.6 million km = 1.496 × 10¹¹ m; divided by 10⁹ that is 149.6 m. Earth itself would be a 1.3 cm marble.",
        },
      ],
      quiz: [
        {
          q: "What is an astronomical unit?",
          choices: [
            "The distance light travels in a year",
            "The diameter of the Sun",
            "Earth's average distance from the Sun, about 150 million km",
            "The distance from the Sun to Neptune",
          ],
          answer: 2,
          explain: "The AU is the Solar System's yardstick: 149,597,870,700 m, Earth's mean distance from the Sun.",
        },
        {
          q: "You look at the Sun's image projected through a pinhole. How old is the light that forms it?",
          choices: [
            "About 8 minutes",
            "It arrives instantly",
            "About 8 seconds",
            "About 4 years",
          ],
          answer: 0,
          explain: "Sunlight needs 499 s, a little over 8 minutes, to cross 1 AU.",
        },
        {
          q: "Why do drawings of the Solar System in books get the distances badly wrong?",
          choices: [
            "Astronomers do not know the distances well",
            "Drawn to one scale, either the planets become invisible dots or the distances do not fit on the page",
            "The planets move too fast to draw",
            "The distances change completely from year to year",
          ],
          answer: 1,
          explain: "With a 22 cm Sun, Earth is 2 mm wide but 24 m away. No page can show both sizes and distances to the same scale.",
        },
        {
          q: "What is a light-year?",
          choices: [
            "The time light takes to reach Earth from the Sun",
            "The age of a star in years",
            "One year of a planet's orbit",
            "The distance light travels in one year, about 9.5 trillion km",
          ],
          answer: 3,
          explain: "Despite the name, a light-year measures distance: 9.46 trillion km, about 63,000 AU.",
        },
        {
          q: "Roughly what share of the Solar System's mass is in the Sun?",
          choices: [
            "About 50%",
            "About 75%",
            "Almost all of it — about 99.9%",
            "About 10%",
          ],
          answer: 2,
          explain: "The Sun holds 99.86% of the mass. Jupiter carries most of what is left.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "planets",
      unitId: "u1",
      title: "Rocky Worlds and Giants: How the Planets Formed",
      subtitle:
        "Four small, dense planets close in; four huge, light ones far out. The split is not a coincidence — it was drawn by a temperature line in the young disc, the line where water freezes.",
      buildsOn: ["solar-system-scale"],
      Theory: () => (
        <>
          <h2>Two families</h2>
          <p>
            The eight planets fall into two very different groups. The inner four —
            Mercury, Venus, Earth and Mars — are the <strong>terrestrial planets</strong>: small,
            made of rock around iron cores, with few or no moons. The outer four are{" "}
            <strong>giants</strong>. Jupiter and Saturn are <em>gas giants</em>, made mostly of
            hydrogen and helium; Uranus and Neptune are <em>ice giants</em>, rich in water,
            ammonia and methane around rocky cores, under thinner hydrogen–helium envelopes. All
            four giants have rings and many moons.
          </p>
          <table>
            <thead>
              <tr><th>Planet</th><th>Mass (Earth = 1)</th><th>Mean density</th><th>Main ingredients</th></tr>
            </thead>
            <tbody>
              <tr><td>Mercury</td><td>0.055</td><td>5.4 g/cm³</td><td>iron core, rock</td></tr>
              <tr><td>Venus</td><td>0.82</td><td>5.2 g/cm³</td><td>rock, iron</td></tr>
              <tr><td>Earth</td><td>1</td><td>5.5 g/cm³</td><td>rock, iron</td></tr>
              <tr><td>Mars</td><td>0.11</td><td>3.9 g/cm³</td><td>rock, iron</td></tr>
              <tr><td>Jupiter</td><td>318</td><td>1.3 g/cm³</td><td>hydrogen, helium</td></tr>
              <tr><td>Saturn</td><td>95</td><td>0.69 g/cm³</td><td>hydrogen, helium</td></tr>
              <tr><td>Uranus</td><td>14.5</td><td>1.3 g/cm³</td><td>water, ammonia, methane; H/He envelope</td></tr>
              <tr><td>Neptune</td><td>17</td><td>1.6 g/cm³</td><td>water, ammonia, methane; H/He envelope</td></tr>
            </tbody>
          </table>
          <p>
            Density is the giveaway. Rock is about 3 g/cm³ and iron about 8; Earth&rsquo;s 5.5 says
            &ldquo;rock with a lot of iron&rdquo;. Saturn&rsquo;s 0.69 says &ldquo;mostly the
            lightest elements there are&rdquo;.
          </p>

          <h2>From cloud to disc to planets</h2>
          <p>
            About <strong>4.57 billion years ago</strong> a cloud of gas and dust collapsed under
            its own gravity. Its slight rotation sped up as it shrank, the way a spinning skater
            speeds up by pulling in her arms, and flattened it into a spinning disc with the young
            Sun at its centre. That is why all the planets orbit in nearly the same plane and in
            the same direction.
          </p>
          <p>
            In the disc, dust grains stuck together into pebbles, pebbles into kilometre-sized{" "}
            <strong>planetesimals</strong>, and planetesimals collided and merged into planetary
            embryos the size of the Moon or Mars. The race had a deadline: the young Sun&rsquo;s
            radiation and wind cleared the gas out of the disc within a few million years. Discs
            around young stars today show the same thing — they fade within roughly 3 to 10 million
            years.
          </p>

          <h2>The frost line</h2>
          <p>
            The disc was ~98% hydrogen and helium and only ~2% heavier elements. Close to the Sun it
            was too warm for anything but metal and rock to condense into solids. Farther out it was
            cold enough for <strong>water to freeze</strong>, and water was more abundant than rock.
            The boundary, at roughly <strong>3 AU</strong> — between today&rsquo;s Mars and
            Jupiter — is the <strong>frost line</strong> (or snow line).
          </p>
          <div className="formula">
            beyond the frost line: solids ≈ rock + ice, several times more material
            <span className="note">more building material → bigger cores, sooner</span>
          </div>
          <p>
            Inside the line, planets could only be built from the scarce rock and metal, so they
            stayed small: Earth is the largest. Beyond it, ice-rich cores grew quickly to about ten
            Earth masses. At that size a core&rsquo;s gravity can pull in the surrounding hydrogen
            and helium, and the growth runs away: Jupiter swallowed more than 300 Earth masses of
            gas before the disc was cleared. Farther out still, everything happened more slowly,
            because orbits are longer and material sparser. The cores of Uranus and Neptune
            finished as the gas was running out, so they caught only a thin envelope and became
            ice giants.
          </p>

          <div className="callout note">
            <span className="co-title">A sketch, not the whole story</span>
            <p>
              Planets can move after they form. Uranus and Neptune probably formed closer to the
              Sun and were pushed outward by encounters with Jupiter and Saturn, and around other
              stars astronomers find giant planets orbiting closer than Mercury. The frost line
              explains the basic split; migration rearranges the details.
            </p>
          </div>

          <h2>What counts as a planet</h2>
          <p>
            Since 2006 the International Astronomical Union defines a planet as a body that orbits
            the Sun, is massive enough to be pulled round by its own gravity, and has{" "}
            <strong>cleared its orbit</strong> of other objects. Pluto and Ceres meet the first two
            conditions but not the third, so they are <strong>dwarf planets</strong>.
          </p>
        </>
      ),
      lab: {
        title: "Build a Planet",
        intro: (
          <>
            <p>
              A young protoplanetary disc, coloured by temperature, with the present planets marked
              for reference. Drag the seed along the disc (or use the slider) and set how much
              material the disc holds. The lab tells you what can condense there, how big a core
              can grow, how long it takes, and whether it beats the deadline when the gas
              disappears after about 3 million years. This is a deliberately simple model: its
              numbers are rough, but the pattern is the real one.
            </p>
            <ul>
              <li>Place the seed at 1 AU, then at 5 AU. What changes at the frost line?</li>
              <li>Find the range of distances that makes a gas giant with the default disc.</li>
              <li>Move out to 20 AU. Why does a big core still end up an ice giant?</li>
              <li>Halve the disc&rsquo;s mass. Does Jupiter still form?</li>
            </ul>
          </>
        ),
        Component: FrostLineLab,
      },
      quiz: [
        {
          q: "Which planets are the terrestrial planets?",
          choices: [
            "Jupiter, Saturn, Uranus and Neptune",
            "Mercury, Venus, Earth and Mars",
            "Earth, the Moon, Mars and Ceres",
            "Venus, Earth, Mars and Jupiter",
          ],
          answer: 1,
          explain: "The four inner planets are small, rocky and dense, with iron cores.",
        },
        {
          q: "What does Saturn's mean density of 0.69 g/cm³ tell you?",
          choices: [
            "It is made mostly of iron",
            "It is hollow",
            "It is made mostly of hydrogen and helium, the lightest elements",
            "It is made of rock like Earth",
          ],
          answer: 2,
          explain: "Rock is about 3 g/cm³ and iron about 8. Only a body made mostly of hydrogen and helium can have a mean density below water's.",
        },
        {
          q: "What is the frost line in the young Solar System?",
          choices: [
            "The distance beyond which water could freeze into solid ice",
            "The orbit of the Moon",
            "The edge of the Solar System",
            "The line between day and night on a planet",
          ],
          answer: 0,
          explain: "Beyond roughly 3 AU it was cold enough for water ice to condense, which multiplied the solid material available for building planets.",
        },
        {
          q: "Why could Jupiter grow so big?",
          choices: [
            "It formed first, before the Sun",
            "It captured planets from other stars",
            "It is made of a heavier kind of rock",
            "Its ice-rich core reached about ten Earth masses fast enough to pull in hydrogen and helium gas before the disc cleared",
          ],
          answer: 3,
          explain: "A core of about ten Earth masses can capture the surrounding gas, and the growth then runs away. Timing matters: the gas disappears within a few million years.",
        },
        {
          q: "Why is Pluto called a dwarf planet?",
          choices: [
            "It is not round",
            "It does not orbit the Sun",
            "It has not cleared its orbit of other bodies",
            "It has no moons",
          ],
          answer: 2,
          explain: "Pluto is round and orbits the Sun, but it shares its region with many other Kuiper-belt objects, so it fails the third condition of the 2006 definition.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "small-bodies",
      unitId: "u1",
      title: "Asteroids, Comets and Meteors",
      subtitle:
        "The leftovers of planet building: rubble that never became a planet, snowballs from the cold edge that grow tails when they fall sunward, and the dust they shed that streaks across our sky.",
      buildsOn: ["planets"],
      Theory: () => (
        <>
          <h2>Asteroids: rock that never became a planet</h2>
          <p>
            Between Mars and Jupiter, from about 2.1 to 3.3 AU, lies the <strong>asteroid
            belt</strong>: millions of rocky and metallic bodies, from dust up to Ceres, 940 km
            across. Films show it as a crowded field of tumbling boulders; in reality the asteroids
            are typically millions of kilometres apart, and spacecraft cross the belt without
            steering. All of them together weigh only about 3% of our Moon. They never became a
            planet because Jupiter&rsquo;s gravity stirred them into collisions too violent to
            stick.
          </p>
          <p>
            Some asteroids have been nudged onto orbits that cross Earth&rsquo;s. These{" "}
            <strong>near-Earth asteroids</strong> are watched closely; in 2022 the DART spacecraft
            hit the small asteroid Dimorphos and measurably changed its orbit, the first test of
            planetary defence.
          </p>

          <h2>Comets: dirty snowballs from the deep freeze</h2>
          <p>
            A comet&rsquo;s <strong>nucleus</strong> is a lump of ice, dust and rock, typically a
            few kilometres across and darker than coal. Comets come from two reservoirs: the{" "}
            <strong>Kuiper belt</strong> beyond Neptune (30–50 AU), source of most short-period
            comets, and the far more distant <strong>Oort cloud</strong>, a vast shell thousands to
            perhaps a hundred thousand AU out, source of long-period comets that may visit only once
            in millions of years.
          </p>
          <p>
            Far from the Sun a comet is a frozen, inactive lump. Its orbit is usually a long,
            narrow ellipse, and as it falls inward it speeds up. Within about <strong>3 AU</strong>{" "}
            sunlight warms it enough for ice to turn straight into gas, dragging dust with it.
            That gas and dust form a glowing cloud around the nucleus, the <strong>coma</strong>,
            which can be larger than the Sun — and then the tails.
          </p>
          <ul>
            <li>The <strong>ion tail</strong> is gas, ionised by sunlight and swept straight back by the solar wind at hundreds of km/s. It is thin, straight, often bluish, and points almost exactly away from the Sun.</li>
            <li>The <strong>dust tail</strong> is pushed more gently by the pressure of sunlight. The grains keep some of the comet&rsquo;s orbital motion, so the tail curves and lags behind; it shines yellowish with reflected sunlight.</li>
          </ul>
          <div className="formula">
            tails point away from the Sun — not behind the comet
            <span className="note">on the way out, a comet travels tail first</span>
          </div>
          <p>
            Halley&rsquo;s Comet returns about every 76 years; it last passed in 1986 and will be
            back in 2061. Each passage costs a comet a thin layer of ice, so comets wear out over
            many orbits.
          </p>

          <h2>Meteors and meteor showers</h2>
          <p>
            A <strong>meteor</strong> — a shooting star — is not a star at all but a grain of dust,
            usually smaller than a grain of sand, hitting the atmosphere at 11 to 72 km/s. It
            vaporises 80 to 120 km up and leaves a brief streak of glowing air. The rare pieces big
            enough to survive and reach the ground are <strong>meteorites</strong>.
          </p>
          <p>
            Comets leave trails of dust all along their orbits. Where such a trail crosses
            Earth&rsquo;s orbit, Earth ploughs through it on the same date every year, and we get a{" "}
            <strong>meteor shower</strong>. Because the grains travel in parallel, their streaks
            seem to fan out from one point in the sky, the <strong>radiant</strong> — a perspective
            effect, like parallel railway lines meeting at the horizon.
          </p>
          <table>
            <thead>
              <tr><th>Shower</th><th>Peak</th><th>Parent body</th></tr>
            </thead>
            <tbody>
              <tr><td>Quadrantids</td><td>3–4 January</td><td>asteroid 2003 EH1, probably a dead comet</td></tr>
              <tr><td>Perseids</td><td>12–13 August</td><td>Comet 109P/Swift–Tuttle</td></tr>
              <tr><td>Orionids</td><td>around 21 October</td><td>Comet 1P/Halley</td></tr>
              <tr><td>Geminids</td><td>13–14 December</td><td>asteroid 3200 Phaethon</td></tr>
            </tbody>
          </table>
          <div className="callout tip">
            <span className="co-title">Watching a shower</span>
            <p>
              No telescope needed; it would only narrow your view. Get away from street lights, lie
              back, let your eyes adapt for twenty minutes and watch a wide patch of sky. Rates
              climb after midnight, when your side of Earth faces forward along its orbit, like a
              windscreen collecting more rain than a rear window.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "A Comet's Year",
        intro: (
          <>
            <p>
              A comet on an elliptical orbit around the Sun, moving with the real Keplerian rhythm:
              slow far out, fast near the Sun. Earth&rsquo;s and Jupiter&rsquo;s orbits are drawn
              for scale. Its two tails switch on as it comes within reach of the Sun&rsquo;s heat;
              their length here is schematic, their directions are not.
            </p>
            <ul>
              <li>Watch which way the tails point as the comet heads in, swings round and leaves.</li>
              <li>Raise the eccentricity. What happens to the time it spends near the Sun?</li>
              <li>Move the closest approach outside 3 AU: does the comet still grow tails?</li>
              <li>Make the orbit cross Earth&rsquo;s and turn on the dust trail: that is a meteor shower waiting to happen.</li>
            </ul>
          </>
        ),
        Component: CometLab,
      },
      quiz: [
        {
          q: "Where is the main asteroid belt?",
          choices: [
            "Between Mars and Jupiter",
            "Between Earth and Mars",
            "Beyond Neptune",
            "Around the Sun's surface",
          ],
          answer: 0,
          explain: "The main belt lies at roughly 2.1–3.3 AU, between the orbits of Mars and Jupiter.",
        },
        {
          q: "Which way does a comet's ion tail point?",
          choices: [
            "Always behind the comet along its orbit",
            "Towards the Sun",
            "Straight away from the Sun",
            "Towards Earth",
          ],
          answer: 2,
          explain: "The solar wind sweeps the ionised gas directly away from the Sun, so on its way out a comet travels tail first.",
        },
        {
          q: "Why does a comet only grow a coma and tails near the Sun?",
          choices: [
            "Only near the Sun does sunlight warm its ice enough to turn into gas",
            "The Sun's gravity pulls the tail out of it",
            "Comets only exist near the Sun",
            "Earth's atmosphere creates the tails",
          ],
          answer: 0,
          explain: "Within about 3 AU the ice sublimates, releasing gas and dust. Far out the nucleus is a frozen, inactive lump.",
        },
        {
          q: "What is a meteor?",
          choices: [
            "A star that falls out of the sky",
            "A comet hitting Earth",
            "A planet passing in front of a star",
            "A small grain of dust burning up high in the atmosphere",
          ],
          answer: 3,
          explain: "Most meteors are sand-sized grains entering at tens of kilometres per second and vaporising 80–120 km up.",
        },
        {
          q: "Why do meteor showers happen on the same dates every year?",
          choices: [
            "The Moon releases dust each month",
            "Earth crosses a comet's dust trail at the same point in its orbit each year",
            "Meteors are only visible in certain seasons",
            "The Sun produces them on a yearly cycle",
          ],
          answer: 1,
          explain: "A comet's debris stays spread along its orbit. Earth passes the crossing point on the same date every year — mid-August for the Perseids.",
        },
      ],
    },
  ],
};

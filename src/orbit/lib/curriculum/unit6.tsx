import type { UnitModule } from "./types";
import { HabitableZoneLab, MeasureSkyLab, TransitLab } from "@/orbit/components/labs/labs-unit6";

export const unit6: UnitModule = {
  unit: {
    id: "u6",
    num: 6,
    title: "Other Worlds",
    blurb:
      "Thirty years ago we knew of no planet around another Sun-like star; now we know of thousands. Learn how a planet trillions of kilometres away is found and weighed, what it takes for liquid water to survive on one — and finish by measuring the sky yourself.",
    track: "advanced",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "exoplanets",
      unitId: "u6",
      title: "Finding Exoplanets: Shadows and Wobbles",
      subtitle:
        "A planet next to its star is like a firefly next to a searchlight, seen from another continent. So astronomers rarely see the planet at all. They watch the star dim, or sway.",
      buildsOn: ["starlight", "keplers-laws"],
      Theory: () => (
        <>
          <h2>A crowded galaxy</h2>
          <p>
            In 1995 Michel Mayor and Didier Queloz found the first planet orbiting a Sun-like star,
            51 Pegasi b: a gas giant circling its star every 4.2 days, far closer than Mercury is to
            the Sun. It earned them the 2019 Nobel Prize in Physics. Today more than 5,000{" "}
            <strong>exoplanets</strong> are confirmed, and statistics from the surveys suggest that
            most stars have planets. Almost none of them have been photographed. Two indirect
            methods have found most of them.
          </p>

          <h2>The transit method: a tiny shadow</h2>
          <p>
            If a planet&rsquo;s orbit happens to be lined up edge-on to us, the planet passes in front
            of its star once every orbit and blocks a little of its light. The fraction blocked is
            the planet&rsquo;s disc area divided by the star&rsquo;s:
          </p>
          <div className="formula">
            depth = (R<sub>planet</sub> ÷ R<sub>star</sub>)²
            <span className="note">Jupiter across the Sun: 1%; Earth across the Sun: 0.0084%, or 84 parts per million</span>
          </div>
          <p>
            Measure the dip and you have the planet&rsquo;s <strong>size</strong>; time the dips and
            you have its <strong>period</strong>, and through Kepler&rsquo;s third law its distance
            from the star. The Kepler space telescope (2009–2018) stared at 150,000 stars and found
            thousands of planets this way; its successor TESS surveys nearly the whole sky. Only a
            small share of orbits are lined up well enough to transit, so every transiting planet
            stands for many more that don&rsquo;t. Small stars make the method easier: an Earth-sized
            planet blocks 25 times more of a star a fifth the Sun&rsquo;s size.
          </p>

          <h2>The radial-velocity method: a tiny wobble</h2>
          <p>
            A planet does not orbit a fixed star. Both circle their common centre of mass, so the
            star traces a small loop of its own. Seen from the side, the star moves alternately
            towards and away from us, and its spectral lines shift back and forth by the Doppler
            effect.
          </p>
          <div className="formula">
            K ≈ 28.4 m/s × (M<sub>planet</sub> ÷ M<sub>Jupiter</sub>) × (P ÷ 1 year)<sup>−1/3</sup> × (M<sub>star</sub> ÷ M☉)<sup>−2/3</sup>
            <span className="note">Jupiter makes the Sun sway at 12.5 m/s; Earth only at 9 cm/s, slower than a stroll</span>
          </div>
          <p>
            The size of the wobble gives the planet&rsquo;s <strong>mass</strong> — strictly a minimum
            mass, because we usually don&rsquo;t know how the orbit is tilted. Combine a transit
            (radius) with radial velocity (mass) and you get the planet&rsquo;s{" "}
            <strong>density</strong>: rock, water world or puffy gas giant.
          </p>

          <h2>Reading their air</h2>
          <p>
            During a transit, a thin ring of the planet&rsquo;s atmosphere is backlit by the star.
            Molecules in it absorb at their own wavelengths, so the transit is slightly deeper at
            those colours. The James Webb Space Telescope has detected water, carbon dioxide and
            other molecules this way in the atmospheres of several exoplanets.
          </p>
          <div className="callout note">
            <span className="co-title">Strange neighbours</span>
            <p>
              Many of the planets found are unlike anything in our Solar System: &ldquo;hot
              Jupiters&rdquo; in orbits of a few days, &ldquo;super-Earths&rdquo; and
              &ldquo;mini-Neptunes&rdquo; between Earth and Neptune in size — the most common kind of
              planet known, yet missing from our own system.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Transit and Wobble",
        intro: (
          <>
            <p>
              A planet crosses the face of its star. Top left: the star as we see it, with the
              planet&rsquo;s path; top right: the star&rsquo;s brightness during the transit, computed
              from the exact overlap of the two discs (the star is drawn without limb darkening).
              Below: the star&rsquo;s radial velocity over a whole orbit. Set the planet&rsquo;s size,
              mass and period and the kind of star, and read what each method measures.
            </p>
            <ul>
              <li>Give a Sun-like star a Jupiter-sized planet. Is the dip 1%?</li>
              <li>Shrink the planet to Earth size. Could you see 84 ppm on the plot? Then switch to the red dwarf.</li>
              <li>Move the path off-centre with the impact parameter. What changes in the shape of the dip?</li>
              <li>Find the mass that makes the star sway at 1 m/s, a sway today&rsquo;s best spectrographs can measure.</li>
            </ul>
          </>
        ),
        Component: TransitLab,
      },
      problems: [
        {
          prompt: "A planet has one tenth the radius of its star. What fraction of the starlight does it block during transit, in percent?",
          answer: 1,
          unit: "%",
          tolerancePct: 1,
          hint: "depth = (R_planet ÷ R_star)².",
          explain: "0.1² = 0.01 = 1%. That is roughly Jupiter crossing the Sun.",
        },
        {
          prompt: "A transit around a Sun-like star is 0.25% deep. The Sun's radius is 109.1 Earth radii. How large is the planet, in Earth radii?",
          answer: 5.46,
          unit: "R⊕",
          tolerancePct: 2,
          hint: "R_planet ÷ R_star = √0.0025. Then multiply by 109.1.",
          explain: "√0.0025 = 0.05, and 0.05 × 109.1 = 5.46 Earth radii — between Neptune and Saturn in size.",
        },
        {
          prompt: "How deep is the transit of Earth across the Sun, in parts per million? (Earth's radius 6,371 km, the Sun's 695,700 km.)",
          answer: 84,
          unit: "ppm",
          tolerancePct: 2,
          hint: "Square the ratio of the radii, then multiply by one million.",
          explain: "6,371 ÷ 695,700 = 0.00916, squared 8.39 × 10⁻⁵ = 84 ppm. An alien astronomer would need a very steady telescope to find us.",
        },
      ],
      quiz: [
        {
          q: "What does the depth of a transit tell you?",
          choices: [
            "The planet's size relative to its star",
            "The planet's mass",
            "The planet's temperature",
            "The planet's age",
          ],
          answer: 0,
          explain: "Depth = (R_planet ÷ R_star)², so with a known star it gives the planet's radius.",
        },
        {
          q: "Why do most planetary systems never show transits to us?",
          choices: [
            "Their stars are too faint",
            "Their planets are too small",
            "Their orbits are not lined up edge-on from our point of view",
            "Transits only happen around red dwarfs",
          ],
          answer: 2,
          explain: "A transit needs the orbit to be nearly edge-on to our line of sight. Most orbits are tilted too much.",
        },
        {
          q: "How does the radial-velocity method detect a planet?",
          choices: [
            "By photographing the planet directly",
            "By measuring the star's brightness changes",
            "By measuring the planet's own light",
            "By measuring the back-and-forth Doppler shift of the star's spectral lines",
          ],
          answer: 3,
          explain: "Star and planet orbit their common centre of mass, so the star's lines shift periodically. The size of the shift gives the planet's mass.",
        },
        {
          q: "A planet is found by both methods. What can you now work out that neither method gives alone?",
          choices: [
            "Its distance from Earth",
            "Its density, and so whether it is rocky or gaseous",
            "Its age",
            "Its number of moons",
          ],
          answer: 1,
          explain: "Transits give the radius, radial velocity the mass. Together they give the density.",
        },
        {
          q: "Why is it easier to find an Earth-sized planet by transit around a small red dwarf than around the Sun?",
          choices: [
            "Red dwarfs are brighter",
            "Red dwarfs are closer to the Sun",
            "Planets around red dwarfs are larger",
            "The planet blocks a larger fraction of a smaller star's disc",
          ],
          answer: 3,
          explain: "The depth goes as (R_planet ÷ R_star)². A star a fifth the Sun's radius gives a 25 times deeper transit.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "habitable-zones",
      unitId: "u6",
      title: "Habitable Zones: Where Water Can Be Liquid",
      subtitle:
        "Life as we know it needs liquid water, and a planet keeps liquid water only if it is neither too close to its star nor too far from it. But the right distance is where the questions begin, not where they end.",
      buildsOn: ["exoplanets", "hr-diagram"],
      Theory: () => (
        <>
          <h2>Why water</h2>
          <p>
            Every living thing on Earth needs liquid water: it dissolves and carries the chemicals of
            life and lets them meet and react. Water is also among the most common molecules in the
            universe. So the first question astronomers ask about an exoplanet is whether water could
            be liquid on its surface — between 0 °C and 100 °C (273–373 K) at Earth&rsquo;s air
            pressure.
          </p>

          <h2>A planet&rsquo;s temperature</h2>
          <p>
            A planet warms until it radiates away as much energy as it absorbs from its star. Two
            things set the absorbed part: how much starlight arrives (falling with the square of the
            distance) and how much is reflected straight back, the <strong>albedo</strong> <em>A</em>.
            The result, before any greenhouse effect, is the <strong>equilibrium temperature</strong>:
          </p>
          <div className="formula">
            T<sub>eq</sub> = 278.6 K × (1 − A)<sup>1/4</sup> × L<sup>1/4</sup> ÷ √d
            <span className="note">L in solar luminosities, d in AU; Earth (A = 0.30): 255 K, or −18 °C</span>
          </div>
          <p>
            Earth&rsquo;s actual average is about 288 K (15 °C). The difference of 33 K is the{" "}
            <strong>greenhouse effect</strong>: water vapour and carbon dioxide let sunlight in but hold
            back some of the infrared the ground radiates. Venus shows the extreme. Its thick carbon
            dioxide atmosphere raises its surface to about 740 K (465 °C), hotter than Mercury, even
            though its bright clouds reflect three quarters of the sunlight.
          </p>

          <h2>The habitable zone</h2>
          <p>
            The <strong>habitable zone</strong> is the range of distances from a star where a planet
            like Earth, with a suitable atmosphere, could keep liquid water on its surface. For the
            Sun it runs from about 0.95 to 1.7 AU in one widely used estimate; Venus lies sunward of
            its inner edge, Mars near its outer edge. Because the flux falls as 1/d², the zone scales with the square
            root of the star&rsquo;s luminosity:
          </p>
          <div className="formula">
            d<sub>HZ</sub> ≈ (0.95 … 1.67) AU × √(L ÷ L☉)
            <span className="note">a star 4 times as luminous as the Sun has its zone twice as far out</span>
          </div>
          <p>
            Around a dim red dwarf the zone lies very close in: for Proxima Centauri, at about 0.04
            AU, where its planet Proxima b orbits every 11 days. Planets that close are likely{" "}
            <strong>tidally locked</strong>, always showing the same face to their star, and red dwarfs
            are prone to violent flares that may strip atmospheres away.
          </p>

          <h2>Habitable is not inhabited</h2>
          <p>
            &ldquo;In the habitable zone&rdquo; only means &ldquo;at a distance where liquid water is
            possible&rdquo;. The Moon is in the Sun&rsquo;s habitable zone and is bone dry, because it
            is too small to hold an atmosphere. Whether a planet actually has water, a stable climate,
            a protective magnetic field — and whether anything lives there — are separate questions.
            The next step is to look for gases like oxygen and methane together in an exoplanet&rsquo;s
            atmosphere, which on Earth are kept out of balance by life.
          </p>
          <div className="callout note">
            <span className="co-title">Water beyond the zone</span>
            <p>
              Jupiter&rsquo;s moon Europa and Saturn&rsquo;s moon Enceladus are far outside the
              habitable zone, yet both hide oceans of liquid water under their ice, kept warm by tidal
              flexing. Habitable places may be more varied than the zone suggests.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Goldilocks Distance",
        intro: (
          <>
            <p>
              A star and its habitable zone seen from above, with a planet you place. Choose the
              star, the planet&rsquo;s distance and its albedo, and add greenhouse warming. The lab
              computes the equilibrium temperature from the energy balance in the lesson and adds the
              greenhouse warming as a simple offset, then shows whether water on the surface would be
              ice, liquid or steam (at Earth&rsquo;s air pressure). Real climates are more complicated;
              this is the first estimate astronomers make.
            </p>
            <ul>
              <li>Load Earth. Remove the greenhouse warming: would the oceans freeze?</li>
              <li>Load Mars. How much greenhouse warming would it need to reach 273 K?</li>
              <li>Switch to the red dwarf and find where its habitable zone lies.</li>
              <li>Keep Earth&rsquo;s distance but raise the albedo to 0.6. What happens, and why?</li>
            </ul>
          </>
        ),
        Component: HabitableZoneLab,
      },
      quiz: [
        {
          q: "What defines a star's habitable zone?",
          choices: [
            "The region where a planet like Earth could keep liquid water on its surface",
            "The region where life has been found",
            "The region where planets can form",
            "The region where a planet's year is about 365 days",
          ],
          answer: 0,
          explain: "It is about temperature: the range of distances where surface water could stay liquid, given a suitable atmosphere.",
        },
        {
          q: "Earth's equilibrium temperature is about 255 K, but its average surface temperature is about 288 K. Why?",
          choices: [
            "Earth's core heats the surface",
            "Earth is closer to the Sun than calculated",
            "The greenhouse effect of water vapour and carbon dioxide",
            "The Moon reflects extra light onto Earth",
          ],
          answer: 2,
          explain: "Greenhouse gases let sunlight in but trap part of the outgoing infrared, warming the surface by about 33 K.",
        },
        {
          q: "A star is 9 times as luminous as the Sun. Where does its habitable zone lie compared with the Sun's?",
          choices: [
            "At the same distance",
            "About 3 times farther out",
            "About 9 times farther out",
            "About 81 times farther out",
          ],
          answer: 1,
          explain: "The zone scales with √L, and √9 = 3.",
        },
        {
          q: "The Moon orbits within the Sun's habitable zone. Why has it no liquid water?",
          choices: [
            "It is too close to the Sun",
            "It is made of ice",
            "It is too cold because it has no sunlight",
            "It is too small to hold on to an atmosphere, so water cannot stay liquid",
          ],
          answer: 3,
          explain: "Being in the zone only makes liquid water possible. Without an atmosphere, water on the surface boils off or freezes.",
        },
        {
          q: "Why are planets in the habitable zones of red dwarfs harder places to live?",
          choices: [
            "The zone lies so close in that planets are likely tidally locked and exposed to strong flares",
            "Red dwarfs are too hot",
            "Red dwarfs die within a million years",
            "Red dwarfs have no planets",
          ],
          answer: 0,
          explain: "Their zones lie a few hundredths of an AU out. Planets there usually keep one face to the star and must survive frequent flares.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "measure-the-sky",
      unitId: "u6",
      title: "Capstone: Measure the Sky Yourself",
      subtitle:
        "Two classic measurements with home-made tools: how long the Earth really takes to turn once, timed against a star, and how big the Sun is, from its image through a pinhole. Then compare your numbers with the accepted ones.",
      buildsOn: ["celestial-sphere", "solar-system-scale", "first-night-out"],
      Theory: () => (
        <>
          <div className="callout warn">
            <span className="co-title">Sun safety</span>
            <p>
              Never look at the Sun, directly or through any lens, binoculars, telescope, camera or
              phone. The pinhole method in this project is safe because you look only at the image on
              the screen, with your back to the Sun.
            </p>
          </div>

          <h2>Part 1: the sidereal day</h2>
          <p>
            A day by the Sun, from noon to noon, is 24 hours. But during that day Earth also moves
            about 1/365 of the way round its orbit, so it has to turn a little more than once to bring
            the Sun back to the same place. Measured against the distant stars, one turn of Earth
            takes less: the <strong>sidereal day</strong>.
          </p>
          <div className="formula">
            sidereal day = 23 h 56 min 4 s
            <span className="note">so every star rises, culminates and sets 3 min 56 s earlier each night</span>
          </div>
          <p>
            You can measure this with nothing but a clock. Pick a fixed sight line: stand at a marked
            spot and watch a bright star approach the edge of a chimney, a roof or a tall pole. Note
            the time, to the second, when the star vanishes behind the edge. Repeat from exactly the
            same spot on the following clear nights. The star disappears about 3 minutes 56 seconds
            earlier each night; after a week, 27.5 minutes earlier. Divide the total shift by the
            number of nights, and subtract it from 24 hours.
          </p>
          <p>
            Choose a star to the east or west of the meridian that moves visibly sideways, and keep
            your eye in exactly the same place each night — a mark on the ground or a post to rest
            your head on helps. Use a clock synchronised to an official time signal.
          </p>

          <h2>Part 2: the size of the Sun</h2>
          <p>
            A small hole in a card throws an image of the Sun onto a screen behind it, upside down,
            exactly like a camera. The image and the real Sun subtend the same angle at the pinhole, so
            by similar triangles:
          </p>
          <div className="formula">
            D<sub>Sun</sub> ÷ 1 AU = d<sub>image</sub> ÷ L
            <span className="note">L = pinhole-to-screen distance; at L = 2 m the image is about 18.6 mm across</span>
          </div>
          <p>
            Make a clean 1–2 mm hole in aluminium foil taped over a window in a card. In a darkened room
            or a long box, let the sunlight through the hole fall on white paper as far away as you can
            manage — the longer L, the larger the image and the smaller your relative error. Mark the
            edges of the round image, measure its diameter and the distance L. The Sun&rsquo;s angular
            diameter is about 0.53°, so the image is about 1/107 of L. With 1 AU = 149.6 million km,
            your measurement gives the Sun&rsquo;s diameter, which is 1.39 million km.
          </p>

          <h2>Comparing with the accepted value</h2>
          <div className="formula">
            error = (your value − accepted value) ÷ accepted value × 100%
            <span className="note">a few percent is a good result with home-made tools</span>
          </div>
          <p>
            Think about where your error comes from: the size of the pinhole blurs the image edge, the
            star&rsquo;s exact moment of disappearance is hard to judge, your clock may drift. Naming
            your errors is as much part of the measurement as the number itself.
          </p>
        </>
      ),
      lab: {
        title: "Practice Bench",
        intro: (
          <>
            <p>
              Rehearse both measurements before doing them for real. In the sidereal timer, a star
              drifts towards the edge of a chimney; set the clock to the second it touches the edge,
              record it, and do the same on later nights. In the pinhole projector, set the distance
              from pinhole to screen, read the image diameter off the ruler, and enter your reading:
              the lab turns it into the Sun&rsquo;s diameter. The sky motion and the Sun&rsquo;s
              angular size are real; the scene is a sketch.
            </p>
            <ul>
              <li>Time the star on nights 1 and 2, then on night 7. What sidereal day do you get?</li>
              <li>Set the screen 1 m behind the pinhole and measure the image. Then move it to 3 m.</li>
              <li>Misread the image by 1 mm at each distance. Which gives the smaller error in the Sun&rsquo;s diameter?</li>
            </ul>
          </>
        ),
        Component: MeasureSkyLab,
      },
      checklist: [
        { id: "sightline", text: "Choose a fixed sight line: a marked spot to stand at and a sharp edge (chimney, roof, pole) that a bright star passes behind." },
        { id: "timing-1", text: "On the first clear night, time to the second when the chosen star disappears behind the edge, using a synchronised clock." },
        { id: "timing-2", text: "Repeat the timing from exactly the same spot on at least two later nights, a week apart if you can." },
        { id: "sidereal", text: "Work out how much earlier the star vanishes each night and calculate the sidereal day; compare it with 23 h 56 min 4 s." },
        { id: "pinhole", text: "Build a pinhole projector and get a sharp, round image of the Sun on white paper — never looking at the Sun itself." },
        { id: "measure-image", text: "Measure the image diameter and the pinhole-to-screen distance; repeat at a second distance." },
        { id: "sun-diameter", text: "Calculate the Sun's diameter from your measurements and 1 AU = 149.6 million km; compare it with 1.39 million km." },
        { id: "errors", text: "Give the percentage error of both results and name the largest source of error in each." },
      ],
    },
  ],
};

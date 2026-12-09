import type { UnitModule } from "./types";
import { QuadrantLab, SpectrumLab, TelescopeLab } from "@/orbit/components/labs/labs-unit3";

export const unit3: UnitModule = {
  unit: {
    id: "u3",
    num: 3,
    title: "Light and Telescopes",
    blurb:
      "Almost everything we know about the universe arrives as light. Learn to read a star's temperature, ingredients and motion from its spectrum, find out what a telescope really does — and then go outside and use your own eyes.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "starlight",
      unitId: "u3",
      title: "Reading Starlight: Colour, Lines and Motion",
      subtitle:
        "You will never touch a star, yet you can learn how hot it is, what it is made of and how fast it is moving towards or away from you. All of it is written in its light.",
      buildsOn: ["gravity-and-orbits"],
      seeAlso: [
        {
          course: "vector",
          slug: "quanta",
          label: { en: "Vector: why atoms emit and absorb sharp lines", de: "Vector: warum Atome scharfe Linien aussenden und schlucken" },
        },
        {
          course: "vector",
          slug: "sound",
          label: { en: "Vector: the Doppler effect in sound", de: "Vector: der Doppler-Effekt beim Schall" },
        },
      ],
      Theory: () => (
        <>
          <h2>The only messenger</h2>
          <p>
            Apart from a few meteorites, some Moon rocks and a handful of samples from asteroids
            and comets, no piece of the universe has ever been brought to a laboratory. What we
            get is <strong>light</strong> — visible light plus radio waves, infrared, ultraviolet,
            X-rays and gamma rays, which are all the same thing at different wavelengths. Visible
            light is a thin slice from about 380 nm (violet) to 750 nm (red). Astronomy is largely
            the art of squeezing every drop of information out of that light.
          </p>

          <h2>Colour is temperature</h2>
          <p>
            Heat anything enough and it glows: a stove ring goes dull red, a light-bulb filament
            yellow-white. A star does the same. Its glow follows a characteristic curve, called{" "}
            <strong>thermal</strong> or <strong>black-body radiation</strong>, whose peak moves to
            shorter wavelengths as the temperature rises. This is <strong>Wien&rsquo;s law</strong>:
          </p>
          <div className="formula">
            λ<sub>peak</sub> = 2,898,000 nm·K ÷ T
            <span className="note">the Sun, 5,772 K: peak at 502 nm, in the green — but all colours mixed look white</span>
          </div>
          <p>
            Cool stars of about 3,500 K peak in the infrared and look orange-red, like Betelgeuse
            and Antares. Hot stars of 10,000–30,000 K peak in the ultraviolet and look blue-white,
            like Rigel and Spica. Look at Orion on a winter evening (a summer evening in the
            southern hemisphere): its two brightest stars are a thermometer reading you can make by
            eye. Hotter stars also shine much more fiercely from every square metre: the power
            grows as T⁴, so doubling the temperature multiplies it by 16.
          </p>

          <h2>Barcodes in the rainbow</h2>
          <p>
            Spread sunlight through a prism or a fine grating and the rainbow is crossed by
            hundreds of thin dark lines. Each chemical element absorbs light only at its own set of
            exact wavelengths, so these <strong>absorption lines</strong> are fingerprints of what
            the star&rsquo;s outer layers contain.
          </p>
          <table>
            <thead>
              <tr><th>Line</th><th>Wavelength</th><th>Element</th></tr>
            </thead>
            <tbody>
              <tr><td>Hα</td><td>656.3 nm</td><td>hydrogen</td></tr>
              <tr><td>Hβ, Hγ, Hδ</td><td>486.1, 434.0, 410.2 nm</td><td>hydrogen</td></tr>
              <tr><td>D lines</td><td>589.0, 589.6 nm</td><td>sodium</td></tr>
              <tr><td>H and K</td><td>396.8, 393.4 nm</td><td>calcium (ionised)</td></tr>
            </tbody>
          </table>
          <p>
            Helium was discovered this way — as an unknown yellow line in the Sun&rsquo;s spectrum
            in 1868, decades before anyone found it on Earth. The lines also depend on temperature.
            Hydrogen lines are strongest in white stars of about 10,000 K; in cooler stars
            calcium and sodium lines take over, and the coolest show broad bands from molecules.
            Sorting stars by their lines gives the <strong>spectral classes</strong>, from hottest
            to coolest:
          </p>
          <div className="formula">
            O — B — A — F — G — K — M
            <span className="note">above 30,000 K down to about 2,500 K; the Sun is a G star</span>
          </div>

          <h2>Lines that move: the Doppler shift</h2>
          <p>
            If a star moves away from us, each wave is stretched a little, and all its lines
            appear shifted towards the red: a <strong>redshift</strong>. Coming towards us, they
            shift towards the blue. The size of the shift gives the speed along our line of sight:
          </p>
          <div className="formula">
            Δλ ÷ λ = v ÷ c
            <span className="note">Hα at 656.3 nm moves by 0.0022 nm for every km/s — tiny, but measurable</span>
          </div>
          <p>
            The pattern of lines stays the same, so astronomers recognise the barcode and measure
            how far it has slid. The shift reveals stars orbiting each other, planets tugging on
            their stars, the rotation of galaxies and, as you will see later, the expansion of the
            universe itself. It only reports motion <em>towards or away from us</em>: sideways
            motion causes no shift.
          </p>

          <div className="callout note">
            <span className="co-title">Beyond light</span>
            <p>
              Two other messengers have joined light: neutrinos, ghostly particles caught from the
              Sun&rsquo;s core since the 1960s and from an exploding star in 1987, and, since 2015,
              gravitational waves, ripples in space itself from colliding black holes. Light still
              carries most of the news.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Spectroscope",
        intro: (
          <>
            <p>
              A star of the temperature you choose. Top left, its colour; top right, its glow
              across wavelengths, with the visible band marked and the peak from Wien&rsquo;s law.
              Below, its spectrum through a spectroscope: the dark absorption lines of hydrogen,
              helium, sodium, calcium and molecules, with their strengths set by the temperature,
              and a reference strip from a laboratory lamp at rest for comparison. Give the star a
              speed along your line of sight and watch the whole pattern slide. Line strengths are
              simplified; positions and shifts are real.
            </p>
            <ul>
              <li>Sweep from 3,000 K to 30,000 K. At which temperature are the hydrogen lines darkest?</li>
              <li>Compare the colours of the Betelgeuse and Rigel presets with their peak wavelengths.</li>
              <li>Set the speed to +3,000 km/s and read the shift of Hα. Does it match Δλ = λ · v ÷ c?</li>
              <li>Turn the speed negative. Which way do the lines go?</li>
            </ul>
          </>
        ),
        Component: SpectrumLab,
      },
      quiz: [
        {
          q: "Betelgeuse looks orange-red and Rigel blue-white. What does that tell you?",
          choices: [
            "Betelgeuse is moving away from us and Rigel towards us",
            "Betelgeuse is much cooler than Rigel",
            "Betelgeuse is much farther away",
            "Rigel is made of different elements",
          ],
          answer: 1,
          explain: "A star's colour follows its surface temperature: about 3,600 K for Betelgeuse, about 12,000 K for Rigel.",
        },
        {
          q: "According to Wien's law, where does the glow of a 3,000 K star peak?",
          choices: [
            "At about 300 nm, in the ultraviolet",
            "At about 500 nm, in the green",
            "At about 600 nm, in the orange",
            "At about 970 nm, in the infrared",
          ],
          answer: 3,
          explain: "λ = 2,898,000 nm·K ÷ 3,000 K ≈ 966 nm, just beyond red light.",
        },
        {
          q: "What do the dark lines in a star's spectrum reveal?",
          choices: [
            "Which elements are in the star's outer layers",
            "The size of the star",
            "Gaps in the telescope's mirror",
            "Planets passing in front of the star",
          ],
          answer: 0,
          explain: "Each element absorbs at its own exact wavelengths, so the line pattern is a chemical fingerprint.",
        },
        {
          q: "All the lines in a star's spectrum are shifted slightly towards longer wavelengths. What is happening?",
          choices: [
            "The star is heating up",
            "The star is moving across the sky",
            "The star is moving away from us",
            "The star is getting older",
          ],
          answer: 2,
          explain: "A redshift of the whole pattern means motion away from us. The shift only measures motion along the line of sight.",
        },
        {
          q: "Which list puts the spectral classes in order from hottest to coolest?",
          choices: [
            "M K G F A B O",
            "O B A F G K M",
            "A B F G K M O",
            "G K M O B A F",
          ],
          answer: 1,
          explain: "O stars are hottest, above 30,000 K; M stars coolest, below about 3,700 K. The Sun, at 5,772 K, is class G.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "telescopes",
      unitId: "u3",
      title: "Telescopes: Bigger Is Better, Magnification Least",
      subtitle:
        "A telescope does three jobs: it collects light, it sharpens detail, and it magnifies. The first two depend only on the width of its main lens or mirror. The third, the number printed on cheap boxes, matters least.",
      buildsOn: ["starlight"],
      seeAlso: [
        {
          course: "vector",
          slug: "lenses",
          label: { en: "Vector: how lenses bend light into images", de: "Vector: wie Linsen Licht zu Bildern bündeln" },
        },
      ],
      Theory: () => (
        <>
          <div className="callout warn">
            <span className="co-title">Never at the Sun</span>
            <p>
              Never point a telescope or binoculars at the Sun, not even for a moment, and never
              look at the Sun directly. A telescope concentrates sunlight enough to burn the retina
              instantly and permanently, without pain. Observe the Sun only by{" "}
              <strong>projection</strong>: let the image fall on a white card behind a pinhole, or
              behind a telescope set up for projection by someone experienced, and look at the
              card, never through the instrument.
            </p>
          </div>

          <h2>Job one: gathering light</h2>
          <p>
            Your pupil opens to about 7 mm in the dark. A telescope&rsquo;s main lens or mirror —
            its <strong>aperture</strong> <em>D</em> — is a far bigger bucket for light, and the
            light it collects grows with its area, that is, with D²:
          </p>
          <div className="formula">
            light grasp = (D ÷ 7 mm)²
            <span className="note">a 100 mm telescope collects about 200 times as much light as your eye</span>
          </div>
          <p>
            That is why faint galaxies and nebulae need big apertures, and why professional
            telescopes have mirrors 8 to 10 m across — with a 39 m giant under construction in
            Chile.
          </p>

          <h2>Job two: resolving detail</h2>
          <p>
            Light is a wave, and a wave passing through a circular opening spreads a little. Even a
            perfect telescope turns a point-like star into a tiny disc with faint rings, the{" "}
            <strong>Airy pattern</strong>. Two stars closer than about one disc-radius blur into
            one. The smallest separation a telescope can split, for yellow-green light, is:
          </p>
          <div className="formula">
            θ ≈ 138″ ÷ D (in mm)
            <span className="note">″ = arcseconds, 1/3,600 of a degree; a 100 mm telescope splits stars 1.4″ apart</span>
          </div>
          <p>
            Wider apertures make sharper images. In practice the air sets a second limit: turbulence
            smears star images to typically 1–3″, called <strong>seeing</strong>. That is why big
            observatories sit on high, dry mountains, why the Hubble Space Telescope was put above
            the air, and why large modern telescopes use adaptive optics, deforming their mirrors
            hundreds of times a second to undo the twinkle.
          </p>

          <h2>Job three: magnifying</h2>
          <p>
            The main lens or mirror forms an image at its focal length <em>F</em>; a small lens,
            the <strong>eyepiece</strong>, with focal length <em>f</em>, enlarges it for your eye.
            Swap eyepieces to change the magnification:
          </p>
          <div className="formula">
            M = F ÷ f
            <span className="note">a 1,000 mm telescope with a 25 mm eyepiece magnifies 40 times</span>
          </div>
          <p>
            Magnification cannot create detail that the aperture did not capture. Beyond about{" "}
            <strong>2 × D</strong> (in mm) you only enlarge the blur — so the &ldquo;600×!&rdquo; on
            the box of a 60 mm telescope is a sales trick; it is useful to about 120×. Too little
            magnification has a cost as well: the human eye cannot separate points closer than about
            1 arcminute, so a pair the telescope does resolve must still be magnified enough for
            you to see two.
          </p>

          <h2>Lenses and mirrors</h2>
          <p>
            <strong>Refractors</strong> use a lens; they are sealed and sharp but get expensive and
            heavy as they grow. <strong>Reflectors</strong> use a curved mirror; Newton built the
            first practical one in 1668, and every large research telescope since about 1900 has
            been a reflector, because a mirror can be supported from behind and has no colour
            fringes. For a first instrument, good binoculars (for example 10×50: 10 times, 50 mm)
            show the Moon&rsquo;s craters, Jupiter&rsquo;s four bright moons and thousands of stars
            invisible to the naked eye.
          </p>
        </>
      ),
      lab: {
        title: "Split the Double Star",
        intro: (
          <>
            <p>
              A view through the eyepiece of two equally bright stars a chosen distance apart. The
              star images are calculated from the wave nature of light for the aperture you set
              (the Airy pattern), then smeared by the atmosphere if you switch it on. Their size on
              screen follows the magnification, the way it would in your eye. A classic real target
              is ε Lyrae, the &ldquo;double double&rdquo; near Vega: two pairs, each about 2.3″
              apart.
            </p>
            <ul>
              <li>Set the separation to 2.3″. What is the smallest aperture that splits the pair with steady air?</li>
              <li>Keep that aperture and switch on 3″ seeing. What happens, and does more magnification help?</li>
              <li>With a good split, swap to a long-focus eyepiece. Why do the stars merge again for your eye?</li>
              <li>Push the magnification past twice the aperture in mm. Do you see more, or just bigger blur?</li>
            </ul>
          </>
        ),
        Component: TelescopeLab,
      },
      problems: [
        {
          prompt: "A telescope has a focal length of 1,000 mm. What magnification does a 25 mm eyepiece give?",
          answer: 40,
          unit: "×",
          tolerancePct: 1,
          hint: "M = F ÷ f.",
          explain: "1,000 mm ÷ 25 mm = 40×.",
        },
        {
          prompt: "What is the smallest separation, in arcseconds, that a 200 mm telescope can resolve (θ ≈ 138″ ÷ D in mm)?",
          answer: 0.69,
          unit: "″",
          tolerancePct: 2,
          hint: "Divide 138 by the aperture in millimetres.",
          explain: "138 ÷ 200 = 0.69″ — on a night of good seeing, at least.",
        },
        {
          prompt: "How many times more light does a 100 mm telescope collect than a dark-adapted eye with a 7 mm pupil?",
          answer: 204,
          unit: "×",
          tolerancePct: 2,
          hint: "Collected light grows with area, so take the ratio of diameters and square it.",
          explain: "(100 ÷ 7)² = 14.29² = 204. That gains about 5.8 magnitudes: stars down to about magnitude 12 become visible.",
        },
      ],
      quiz: [
        {
          q: "What is the most important number when choosing a telescope?",
          choices: [
            "The highest magnification",
            "The length of the tube",
            "The aperture, the diameter of the main lens or mirror",
            "The number of eyepieces included",
          ],
          answer: 2,
          explain: "Aperture sets both the light gathered and the finest detail. Magnification is just a choice of eyepiece.",
        },
        {
          q: "A telescope's aperture is doubled from 100 mm to 200 mm. How much more light does it collect?",
          choices: [
            "Twice as much",
            "Four times as much",
            "Eight times as much",
            "The same amount",
          ],
          answer: 1,
          explain: "Light grasp grows with the area of the aperture, which goes as D². Twice the diameter gives four times the light.",
        },
        {
          q: "Why do star images in a large telescope often look bigger than the theoretical limit?",
          choices: [
            "Turbulence in Earth's atmosphere smears them, an effect called seeing",
            "The stars are actually that big",
            "The mirror is too heavy",
            "The eyepiece adds rings",
          ],
          answer: 0,
          explain: "Seeing typically blurs stars to 1–3″, coarser than a large telescope's diffraction limit. Space telescopes and adaptive optics avoid it.",
        },
        {
          q: "A 60 mm telescope is advertised as magnifying 600 times. What is wrong with that?",
          choices: [
            "Nothing; more magnification always shows more",
            "60 mm telescopes cannot magnify at all",
            "600× is too little for any telescope",
            "Its useful maximum is about 120×; beyond that only the blur grows",
          ],
          answer: 3,
          explain: "The useful limit is about 2 × D in mm. Past it, no detail is added; the image only gets bigger, dimmer and blurrier.",
        },
        {
          q: "How can you safely look at the Sun with a telescope's help?",
          choices: [
            "Through a dark pair of sunglasses held at the eyepiece",
            "Only at sunset, when it is dim",
            "By looking through it very briefly",
            "Only by projecting its image onto a white card and looking at the card",
          ],
          answer: 3,
          explain: "Never look at the Sun through any optics or directly. Projection onto a card is the safe method; sunglasses offer no protection.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "first-night-out",
      unitId: "u3",
      title: "Capstone: Your First Night Out",
      subtitle:
        "Put the core course to work under a real sky. Find the celestial pole, measure your latitude with a home-made quadrant, learn five constellations, catch a planet and follow the Moon for a week.",
      buildsOn: ["celestial-sphere", "moon-phases-and-eclipses", "telescopes"],
      Theory: () => (
        <>
          <h2>Getting ready</h2>
          <ul>
            <li><strong>Pick a night and a place.</strong> A clear sky, away from street lights, with an open view towards the pole: north in the northern hemisphere, south in the southern. A park, a field or a dark garden will do. Go with someone, and tell someone where you are.</li>
            <li><strong>Let your eyes adapt.</strong> Your pupils open within seconds, but the retina keeps growing more sensitive for 20–30 minutes. One glance at a phone screen resets it. Use a red light — a torch behind red cellophane, or a phone in red night mode — to read your notes.</li>
            <li><strong>Bring a chart.</strong> A planisphere (a rotating star wheel set for your latitude) or a free planetarium app shows what is up at your date and time.</li>
            <li><strong>Dress warmly.</strong> Standing still at night is colder than you expect, even in summer.</li>
          </ul>

          <h2>Finding the celestial pole</h2>
          <p>
            <strong>Northern hemisphere.</strong> Find the Big Dipper (in Germany the{" "}
            <em>Großer Wagen</em>), seven bright stars in a saucepan shape, part of Ursa Major. The
            two stars at the end of the pan, Merak and Dubhe, are the <strong>Pointers</strong>.
            Extend the line from Merak through Dubhe about five times their distance apart and you
            reach Polaris, a modest second-magnitude star sitting less than a degree from the north
            celestial pole.
          </p>
          <p>
            <strong>Southern hemisphere.</strong> There is no bright south pole star. Find the
            Southern Cross (Crux) and the two bright Pointers beside it, Alpha and Beta Centauri.
            Extend the long axis of the Cross about four and a half times its length. Then draw a
            line at right angles through the middle of the two Pointers. Where the two lines meet
            is close to the south celestial pole, in a dark patch of sky.
          </p>

          <h2>Build a quadrant</h2>
          <p>
            You need a protractor, a drinking straw, a piece of thread and a small weight such as a
            nut or a key. Tape the straw along the straight edge of the protractor. Tie the thread
            through the centre hole and hang the weight from it, so the thread hangs straight down
            across the curved scale. When the straw is level, the thread crosses the 90° mark.
          </p>
          <div className="formula">
            altitude = 90° − reading
            <span className="note">sight the target through the straw, pinch the thread against the scale, then read it</span>
          </div>
          <p>
            Sight the pole star (or the point where your southern lines meet) through the straw,
            hold still until the thread settles, pinch it and read. The altitude of the celestial
            pole equals your latitude — north if you sighted Polaris, south if you sighted the south
            celestial pole. Take five readings and average them; a careful observer gets within
            1–2°. (Polaris is 0.7° from the true pole, so a single reading can be off by up to that
            much as it circles.)
          </p>

          <h2>Constellations and a planet</h2>
          <p>
            Start from patterns you know and hop: in the north, from the Big Dipper to Cassiopeia
            (the W on the opposite side of Polaris), to Leo in spring, to the Summer Triangle of
            Vega, Deneb and Altair in summer, to Orion in winter. In the south, from Crux to
            Centaurus, Scorpius in the winter months and Orion in summer. Five is a good first
            target.
          </p>
          <p>
            A <strong>planet</strong> is a bright &ldquo;star&rdquo; that is not on your chart. It
            lies near the ecliptic, the path of the Sun and Moon, and usually twinkles less than the
            stars around it because it shows a tiny disc rather than a point. Venus is the
            brilliant evening or morning &ldquo;star&rdquo;; Jupiter is steady and creamy; Mars is
            orange-red. Check an app or almanac to see which are up this month.
          </p>

          <h2>Following the Moon, keeping a log</h2>
          <p>
            Sketch the Moon at the same time on several evenings: its shape, which side is lit, and
            its position against the horizon or a tree. You will see the phase change and the Moon
            move about 13° east against the stars each day, as unit 0 predicted. Write every
            session in a log: date, time, place, sky conditions, and what you saw. A log turns
            looking into observing.
          </p>

          <div className="callout warn">
            <span className="co-title">Daytime caution</span>
            <p>
              If you practise sighting in daylight, never aim the straw, binoculars or any optics
              anywhere near the Sun, and never look at the Sun directly.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Quadrant Practice",
        intro: (
          <>
            <p>
              Practise the measurement before the real night. You stand facing the visible celestial
              pole: in the north, Polaris with the Big Dipper&rsquo;s Pointers leading to it; in the
              south, the Southern Cross and the Pointers, whose guide lines meet at the empty
              south celestial pole. Tilt the straw (drag in the sky, use the slider, or the arrow
              keys on the sky) until the target sits in the sight ring, then read the thread on the
              protractor on the right and convert. Try the mystery site: work out where you are,
              then reveal it.
            </p>
            <ul>
              <li>At Hamburg, sight Polaris and read the thread. Does 90° minus the reading give 53.6°?</li>
              <li>Switch to Sydney. Find the south celestial pole from the two guide lines and measure it.</li>
              <li>Roll a mystery site, measure, and only then reveal. How close were you?</li>
            </ul>
          </>
        ),
        Component: QuadrantLab,
      },
      checklist: [
        { id: "dark-adapt", text: "Spend at least 20 minutes outside under a dark sky with no white light, reading notes only by red light." },
        { id: "find-pole", text: "Find the celestial pole for your hemisphere: Polaris via the Big Dipper's Pointers, or the south celestial pole via the Southern Cross and the Pointers." },
        { id: "quadrant", text: "Build a quadrant from a protractor, a straw, a thread and a small weight." },
        { id: "latitude", text: "Take five quadrant readings of the pole, average them, and compare 90° minus the average with your true latitude." },
        { id: "constellations", text: "Identify five constellations and note which star you started from to find each one." },
        { id: "planet", text: "Find one planet, check it against an app or almanac, and note how it differs from the stars around it." },
        { id: "moon", text: "Sketch the Moon at the same time of evening on at least three nights, showing its shape and position." },
        { id: "log", text: "Keep an observing log with date, time, place, sky conditions and what you saw for every session." },
      ],
    },
  ],
};

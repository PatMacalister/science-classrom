import type { UnitModule } from "./types";
import { HRLab, ParallaxLab, RemnantLab, StellarLifeLab } from "@/orbit/components/labs/labs-unit4";

export const unit4: UnitModule = {
  unit: {
    id: "u4",
    num: 4,
    title: "Stars",
    blurb:
      "How far away is a star, how bright is it really, and how long will it shine? Measure distances by parallax, sort stars on the Hertzsprung–Russell diagram, and follow a star from its first fusion to its final collapse.",
    track: "advanced",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "distance-and-brightness",
      unitId: "u4",
      title: "Parallax and Magnitude: How Far, How Bright",
      subtitle:
        "Hold up a finger and blink left eye, right eye: it jumps against the background. Earth's orbit does the same for nearby stars — and once you know a star's distance, you can tell how bright it truly is.",
      buildsOn: ["telescopes"],
      Theory: () => (
        <>
          <h2>The yearly wobble</h2>
          <p>
            As Earth moves around the Sun, a nearby star seems to shift a little against much more
            distant stars behind it, and back again six months later. This is{" "}
            <strong>parallax</strong>, the same effect as your finger jumping when you switch eyes.
            The angle is tiny: half the total shift, measured with Earth&rsquo;s orbit radius (1 AU)
            as the baseline, is the <strong>parallax angle</strong> <em>p</em>.
          </p>
          <div className="formula">
            d = 1 ÷ p
            <span className="note">d in parsecs, p in arcseconds; 1 parsec = 3.26 light-years = 206,265 AU</span>
          </div>
          <p>
            The unit was invented to make this formula simple: a star with a parallax of one
            arcsecond is one <strong>parsec</strong> away. No star is that close. Proxima Centauri,
            the nearest, has p = 0.768″, so it lies 1.30 pc (4.24 light-years) away. The first
            stellar parallax, of the star 61 Cygni, was measured by Friedrich Wilhelm Bessel in
            1838: about 0.3″, the width of a coin seen from 15 km. Today the European space
            telescope Gaia has measured parallaxes of more than a billion stars, the best to a few
            hundred-thousandths of an arcsecond.
          </p>

          <h2>Magnitudes: a backwards scale</h2>
          <p>
            Astronomers rate brightness in <strong>magnitudes</strong>, a system that goes back
            more than 2,000 years. Smaller numbers mean brighter; the faintest stars you can see
            from a dark site are about magnitude 6. The scale is logarithmic: a difference of 5
            magnitudes is exactly a factor of 100 in brightness, so one magnitude is a factor of
            about 2.512.
          </p>
          <table>
            <thead>
              <tr><th>Object</th><th>Apparent magnitude m</th></tr>
            </thead>
            <tbody>
              <tr><td>Sun</td><td>−26.7</td></tr>
              <tr><td>Full Moon</td><td>−12.7</td></tr>
              <tr><td>Venus at its brightest</td><td>−4.9</td></tr>
              <tr><td>Sirius, brightest star at night</td><td>−1.46</td></tr>
              <tr><td>Vega</td><td>0.03</td></tr>
              <tr><td>Polaris</td><td>1.98</td></tr>
              <tr><td>Naked-eye limit, dark sky</td><td>about 6</td></tr>
            </tbody>
          </table>

          <h2>True brightness</h2>
          <p>
            How bright a star looks depends on its real output and on its distance. Light spreads
            over the surface of an ever-growing sphere, so its brightness falls with the square of
            the distance — the <strong>inverse-square law</strong>. Twice as far, a quarter as
            bright. To compare stars fairly, astronomers ask how bright each would look from a
            standard 10 parsecs. That is the <strong>absolute magnitude</strong> <em>M</em>:
          </p>
          <div className="formula">
            m − M = 5 · log₁₀(d ÷ 10 pc)
            <span className="note">the Sun: m = −26.7, but M = +4.83 — from 10 pc it would be a faint naked-eye star</span>
          </div>
          <p>
            Sirius looks brightest mostly because it is close (2.6 pc); its absolute magnitude is
            +1.4. Rigel looks a little fainter (m = 0.13) but is about 260 pc away, and its
            absolute magnitude of about −7 makes it tens of thousands of times more luminous than the
            Sun.
          </p>

          <div className="callout note">
            <span className="co-title">A ladder of distances</span>
            <p>
              Parallax only works out to a few thousand parsecs, even for Gaia. Beyond that,
              astronomers use stars whose true brightness they know — pulsating stars called
              Cepheids, and exploding white dwarfs — and compare it with how bright they look. Each
              rung of this distance ladder is calibrated on the one below, and parallax is the
              bottom rung.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Parallax Wobble",
        intro: (
          <>
            <p>
              Left: Earth circling the Sun, seen from above, with a nearby star off to one side (not
              to scale; the real star would be hundreds of thousands of AU away). Right: the view
              towards that star through a telescope, with the distant background fixed. As Earth
              goes round, the nearby star traces a small ellipse whose size is its parallax. On the
              right, 1″ is drawn about 80 pixels wide. Below, choose the star&rsquo;s true output and
              see how bright it looks from here.
            </p>
            <ul>
              <li>Set the distance to 1.30 pc, Proxima Centauri. How wide is the wobble?</li>
              <li>Move the star to 10 pc, then 100 pc. What happens to the parallax each time?</li>
              <li>Give the star the Sun&rsquo;s absolute magnitude, 4.83. Out to what distance could you see it with the naked eye?</li>
              <li>Double the distance and compare the apparent magnitudes. How many magnitudes is a factor of 4?</li>
            </ul>
          </>
        ),
        Component: ParallaxLab,
      },
      problems: [
        {
          prompt: "A star has a parallax of 0.1″. How far away is it, in parsecs?",
          answer: 10,
          unit: "pc",
          tolerancePct: 1,
          hint: "d = 1 ÷ p, with p in arcseconds.",
          explain: "1 ÷ 0.1 = 10 pc, or 32.6 light-years.",
        },
        {
          prompt: "Proxima Centauri has a parallax of 0.768″. How far away is it in light-years (1 pc = 3.26 ly)?",
          answer: 4.24,
          unit: "ly",
          tolerancePct: 1,
          hint: "First d = 1 ÷ p in parsecs, then multiply by 3.26.",
          explain: "1 ÷ 0.768 = 1.302 pc, and 1.302 × 3.26 = 4.24 light-years.",
        },
        {
          prompt: "A star has absolute magnitude M = −5 and lies 1,000 pc away. What is its apparent magnitude?",
          answer: 5,
          unit: "mag",
          tolerancePct: 1,
          hint: "m = M + 5 · log₁₀(d ÷ 10). Here d ÷ 10 = 100.",
          explain: "log₁₀(100) = 2, so m = −5 + 10 = 5: still just visible to the naked eye from a dark site.",
        },
        {
          prompt: "A star is moved to twice its distance. What percentage of its former brightness reaches us?",
          answer: 25,
          unit: "%",
          tolerancePct: 1,
          hint: "Brightness falls with the square of the distance.",
          explain: "(1/2)² = 1/4 = 25%. That is 1.5 magnitudes fainter.",
        },
      ],
      quiz: [
        {
          q: "What causes a nearby star's yearly parallax shift?",
          choices: [
            "The star's own motion through space",
            "Earth's changing position as it orbits the Sun",
            "The bending of light by the atmosphere",
            "The rotation of the Milky Way",
          ],
          answer: 1,
          explain: "Earth's orbit gives two viewpoints 2 AU apart, six months apart. Nearby stars shift against the far background.",
        },
        {
          q: "A star's parallax is 0.05″. How far away is it?",
          choices: [
            "0.05 parsecs",
            "5 parsecs",
            "20 parsecs",
            "50 parsecs",
          ],
          answer: 2,
          explain: "d = 1 ÷ p = 1 ÷ 0.05 = 20 pc.",
        },
        {
          q: "Star A has magnitude 1, star B magnitude 6. Which is brighter, and by how much?",
          choices: [
            "A, by a factor of 100",
            "B, by a factor of 5",
            "A, by a factor of 5",
            "B, by a factor of 100",
          ],
          answer: 0,
          explain: "Smaller magnitudes are brighter, and 5 magnitudes are exactly a factor of 100.",
        },
        {
          q: "What does absolute magnitude describe?",
          choices: [
            "How bright a star looks from Earth",
            "The star's size",
            "The star's temperature",
            "How bright the star would look from a standard distance of 10 parsecs",
          ],
          answer: 3,
          explain: "Placing every star at 10 pc removes the effect of distance and compares their real output.",
        },
        {
          q: "Sirius is the brightest star in the night sky. What is the main reason?",
          choices: [
            "It is the most luminous star in the galaxy",
            "It is one of the closest stars, only 2.6 pc away",
            "It is the hottest star we can see",
            "It is the largest star we can see",
          ],
          answer: 1,
          explain: "Sirius is about 25 times as luminous as the Sun — respectable, but its brilliance comes mostly from its closeness.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "hr-diagram",
      unitId: "u4",
      title: "The Hertzsprung–Russell Diagram",
      subtitle:
        "Plot stars by temperature and true brightness and they do not scatter at random: most fall on one band, a few gather in two other clumps. The pattern is the key to how stars live.",
      buildsOn: ["distance-and-brightness", "starlight"],
      Theory: () => (
        <>
          <h2>Two numbers per star</h2>
          <p>
            Once you know a star&rsquo;s distance, its apparent brightness gives its{" "}
            <strong>luminosity</strong> <em>L</em>, the total power it radiates, usually given in
            units of the Sun&rsquo;s (L☉ = 3.83 × 10²⁶ W). Its spectrum gives its surface{" "}
            <strong>temperature</strong>. Around 1910 the Danish astronomer Ejnar Hertzsprung and the American Henry Norris
            Russell independently plotted one against the other. By tradition
            temperature runs <em>backwards</em> along the bottom, hot on the left, and luminosity
            runs up the side on a logarithmic scale.
          </p>

          <h2>Size from the diagram</h2>
          <p>
            Each square metre of a star&rsquo;s surface radiates in proportion to T⁴. Multiply by the
            surface area, 4πR², and you have its luminosity. In solar units:
          </p>
          <div className="formula">
            L = R² · (T ÷ 5,772 K)⁴
            <span className="note">L and R in solar units; lines of equal radius run diagonally across the diagram</span>
          </div>
          <p>
            So a cool star that is very luminous must be enormous, and a hot star that is very faint
            must be tiny. The diagram measures stellar sizes that no telescope could see directly.
          </p>

          <h2>Three groups</h2>
          <ul>
            <li>
              <strong>The main sequence.</strong> About 90% of stars lie on a band from hot, bright
              and blue at upper left to cool, faint and red at lower right. These stars are fusing
              hydrogen into helium in their cores. The Sun is one of them. Along the main sequence
              the deciding quantity is <strong>mass</strong>: heavier stars are hotter and much
              more luminous, roughly L ∝ M<sup>3.5</sup>. Most stars are small red dwarfs like
              Proxima Centauri, too faint to see without a telescope.
            </li>
            <li>
              <strong>Giants and supergiants.</strong> Upper right: cool but highly luminous, so
              huge. Arcturus is 25 times the Sun&rsquo;s radius; Betelgeuse is around 750 times — put
              in the Sun&rsquo;s place, it would reach beyond the orbit of Mars, most of the way to Jupiter.
              These are stars late in life.
            </li>
            <li>
              <strong>White dwarfs.</strong> Lower left: hot but faint, so tiny. Sirius B, the
              companion of Sirius, is 25,000 K but only about the size of Earth. These are the
              exposed cores of dead stars.
            </li>
          </ul>

          <div className="callout tip">
            <span className="co-title">Where stars are and where they are seen</span>
            <p>
              The bright stars of the night sky are a biased sample: many are giants and hot
              main-sequence stars, visible from far away. Of the stars within 10 parsecs, by contrast,
              three quarters are red dwarfs, and not one of those is visible to the naked eye.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Place the Stars",
        intro: (
          <>
            <p>
              An H–R diagram with real stars on it and the main sequence drawn as a band. Diagonal
              dashed lines mark equal radius. Set a temperature and a radius and your star lands
              where L = R² (T ÷ 5,772 K)⁴ puts it; the lab tells you which group it belongs to and
              draws it next to the Sun to scale (as far as the screen allows). Pick a named star to
              jump to its values.
            </p>
            <ul>
              <li>Start at the Sun. Double the radius at fixed temperature: how much does L grow?</li>
              <li>Keep the Sun&rsquo;s radius and double the temperature. Which change moves the star farther?</li>
              <li>Load Betelgeuse and Sirius B. Explain from their positions why one is huge and one is tiny.</li>
              <li>Walk along the main sequence from the bottom to the top. What happens to temperature and size together?</li>
            </ul>
          </>
        ),
        Component: HRLab,
      },
      quiz: [
        {
          q: "What are the two axes of the Hertzsprung–Russell diagram?",
          choices: [
            "Mass and age",
            "Distance and brightness",
            "Surface temperature and luminosity",
            "Radius and colour",
          ],
          answer: 2,
          explain: "Temperature runs along the bottom, hot on the left, and luminosity up the side on a logarithmic scale.",
        },
        {
          q: "Two stars have the same temperature, but one is 100 times as luminous. What follows?",
          choices: [
            "Its radius is 10 times larger",
            "Its radius is 100 times larger",
            "It is 100 times closer",
            "It is hotter inside but the same size",
          ],
          answer: 0,
          explain: "At equal temperature L ∝ R², so 100 times the luminosity needs √100 = 10 times the radius.",
        },
        {
          q: "Where on the diagram do you find white dwarfs?",
          choices: [
            "Upper right: cool and very luminous",
            "Upper left: hot and very luminous",
            "Lower right: cool and faint",
            "Lower left: hot but faint, so very small",
          ],
          answer: 3,
          explain: "White dwarfs are hot but only about the size of Earth, so their total output is small.",
        },
        {
          q: "What determines where a star sits along the main sequence?",
          choices: [
            "Its age",
            "Its mass",
            "Its distance from us",
            "Its chemical composition alone",
          ],
          answer: 1,
          explain: "On the main sequence, more massive stars are hotter and far more luminous, roughly L ∝ M^3.5.",
        },
        {
          q: "Which kind of star is most common in our neighbourhood?",
          choices: [
            "Red giants",
            "Blue supergiants",
            "Red dwarfs",
            "Stars like the Sun",
          ],
          answer: 2,
          explain: "About three quarters of the stars within 10 parsecs are red dwarfs — and none of them is visible to the naked eye.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "stellar-lives",
      unitId: "u4",
      title: "How Stars Live: Balance and Fuel",
      subtitle:
        "A star is a fight between gravity squeezing inwards and hot gas pushing out, kept even by fusion in the core. The heavier the star, the harder the fight — and the sooner it runs out of fuel.",
      buildsOn: ["hr-diagram"],
      Theory: () => (
        <>
          <h2>A star in balance</h2>
          <p>
            Every layer of a star is pulled inward by the gravity of everything beneath it and
            pushed outward by the pressure of the hot gas below. When the two match, the star
            neither shrinks nor swells: it is in <strong>hydrostatic equilibrium</strong>. The
            pressure needs heat, and the heat leaks away as starlight. Something must replace it.
          </p>

          <h2>The furnace: fusion</h2>
          <p>
            In the Sun&rsquo;s core the temperature is about <strong>15 million K</strong> and the
            density 150 times that of water. There, hydrogen nuclei collide fast enough to fuse.
            Through a chain of steps, four hydrogen nuclei become one helium nucleus, which has
            0.7% less mass than the four did. That missing mass becomes energy, by Einstein&rsquo;s
            E = mc²:
          </p>
          <div className="formula">
            4 ¹H → ⁴He + energy
            <span className="note">the Sun converts about 600 million tonnes of hydrogen per second, losing 4 million tonnes of mass as light</span>
          </div>
          <p>
            The balance regulates itself. If the core produced too much energy, it would expand and
            cool, and fusion would slow; too little, and it would contract, heat up and fuse faster.
            That thermostat keeps the Sun steady for billions of years.
          </p>

          <h2>Why big stars die young</h2>
          <p>
            A more massive star has more fuel, but its stronger gravity squeezes the core harder,
            so the core runs much hotter and fusion runs far faster. Luminosity grows roughly as
            M<sup>3.5</sup>, while the fuel only grows as M. The lifetime on the main sequence is
            fuel divided by burning rate:
          </p>
          <div className="formula">
            t ≈ 10 billion years × (M ÷ M☉)<sup>−2.5</sup>
            <span className="note">a 10 M☉ star lasts about 30 million years; a 0.2 M☉ red dwarf about a trillion</span>
          </div>
          <p>
            The Sun is about halfway through its 10-billion-year main-sequence life. The universe
            is 13.8 billion years old, so every red dwarf ever born is still on the main sequence,
            while the most massive stars shine for only a few million years — not long enough for
            any planets they have to grow anything.
          </p>

          <h2>After the main sequence</h2>
          <p>
            When the core hydrogen runs out, the core contracts and heats up while hydrogen keeps
            burning in a shell around it. The outer layers swell and cool: the star becomes a{" "}
            <strong>red giant</strong>. The Sun starts down this road in about 5 billion years and,
            over the 2 to 3 billion years after that, will grow to roughly 200 times its present radius, swallowing Mercury and Venus and perhaps Earth. Its core will
            then reach 100 million K and fuse helium into carbon and oxygen. A star like the Sun
            stops there. Stars above about <strong>8 solar masses</strong> go on fusing carbon,
            neon, oxygen and silicon, layer inside layer like an onion, until the core is iron —
            from which no more energy can be gained.
          </p>
          <div className="callout note">
            <span className="co-title">You are made of this</span>
            <p>
              Every carbon atom in your body and every oxygen atom you breathe was fused inside a
              star that lived and died before the Sun was born. Only hydrogen, most of the helium and
              a trace of lithium are older, from the Big Bang itself.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "A Star's Life on Fast-Forward",
        intro: (
          <>
            <p>
              Choose a star&rsquo;s mass and run its life. Left: its path on the H–R diagram, from the
              main sequence to its last stage. Right: how main-sequence lifetime falls with mass,
              with the age of the universe marked. The age slider shows any moment of the
              star&rsquo;s life. The track beyond the main sequence is simplified to its main stages;
              the lifetime and luminosity follow the scaling laws in the lesson, flattened above about 10 M☉ as real massive stars are.
            </p>
            <ul>
              <li>Run the Sun. How long does it stay on the main sequence compared with its giant stages?</li>
              <li>Pick 2 M☉ and 10 M☉. Check their lifetimes against t ≈ 10 billion years × M<sup>−2.5</sup>.</li>
              <li>Find the lowest mass that has already left the main sequence somewhere in a 13.8-billion-year-old universe.</li>
              <li>Compare the end of a 5 M☉ star with that of a 15 M☉ star.</li>
            </ul>
          </>
        ),
        Component: StellarLifeLab,
      },
      problems: [
        {
          prompt: "Using t ≈ 10 billion years × M^−2.5, how long does a 2-solar-mass star spend on the main sequence? Answer in billions of years.",
          answer: 1.77,
          unit: "billion years",
          tolerancePct: 2,
          hint: "2^2.5 = 2² × √2 = 5.66.",
          explain: "10 ÷ 5.66 = 1.77 billion years — less than a fifth of the Sun's main-sequence life.",
        },
        {
          prompt: "How long does a 10-solar-mass star spend on the main sequence? Answer in millions of years.",
          answer: 31.6,
          unit: "million years",
          tolerancePct: 2,
          hint: "10^2.5 = 316. Divide 10 billion years by it.",
          explain: "10,000 million years ÷ 316 = 31.6 million years. Dinosaurs lived longer than such a star.",
        },
        {
          prompt: "Using L ≈ M^3.5 (solar units), how luminous is a 2-solar-mass main-sequence star compared with the Sun?",
          answer: 11.3,
          unit: "L☉",
          tolerancePct: 2,
          hint: "2^3.5 = 2³ × √2.",
          explain: "8 × 1.414 = 11.3. Twice the fuel, burned more than eleven times as fast.",
        },
      ],
      quiz: [
        {
          q: "What keeps a main-sequence star from collapsing under its own gravity?",
          choices: [
            "Its rotation",
            "The pressure of hot gas, kept hot by fusion in the core",
            "Its magnetic field",
            "Nothing; stars are slowly collapsing all the time",
          ],
          answer: 1,
          explain: "Hydrostatic equilibrium: gas pressure balances gravity at every depth, and core fusion replaces the heat that leaks out as light.",
        },
        {
          q: "Where does the energy from hydrogen fusion come from?",
          choices: [
            "A helium nucleus has slightly less mass than the four hydrogen nuclei that made it; the difference becomes energy",
            "Chemical burning of hydrogen with oxygen",
            "Friction between atoms",
            "Gravity pulling the star inwards",
          ],
          answer: 0,
          explain: "About 0.7% of the mass disappears and is released as energy, E = mc².",
        },
        {
          q: "Why do massive stars have shorter lives, even though they have more fuel?",
          choices: [
            "They are made of a different kind of hydrogen",
            "They lose most of their fuel into space at birth",
            "They spin faster",
            "Their luminosity grows much faster than their fuel, so they burn through it sooner",
          ],
          answer: 3,
          explain: "Luminosity rises roughly as M^3.5 while fuel rises as M, so lifetime falls as M^−2.5.",
        },
        {
          q: "What will the Sun become when its core runs out of hydrogen?",
          choices: [
            "A black hole",
            "A neutron star",
            "A red giant",
            "A blue supergiant",
          ],
          answer: 2,
          explain: "The core contracts, a hydrogen-burning shell switches on, and the outer layers swell to about 200 solar radii.",
        },
        {
          q: "Where did the carbon and oxygen in your body come from?",
          choices: [
            "They were made in the Big Bang",
            "They formed in Earth's core",
            "They came from the Sun's present fusion",
            "They were fused in earlier generations of stars",
          ],
          answer: 3,
          explain: "The Big Bang made almost only hydrogen and helium. Heavier elements were forged in stars that died before the Sun formed.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "stellar-deaths",
      unitId: "u4",
      title: "How Stars Die: White Dwarfs, Neutron Stars, Black Holes",
      subtitle:
        "A star's end is decided by its mass. Sun-like stars puff off a glowing shell and leave a hot cinder; heavy stars collapse in a fraction of a second and explode, leaving something far stranger.",
      buildsOn: ["stellar-lives"],
      Theory: () => (
        <>
          <h2>Gentle ends: planetary nebulae and white dwarfs</h2>
          <p>
            Stars that start with up to about <strong>8 solar masses</strong> end quietly. In their
            final giant stage they shed their outer layers in slow winds and pulses. The exposed hot
            core lights the expanding gas from inside, and for a few tens of thousands of years it
            glows as a <strong>planetary nebula</strong> — a misleading old name, since it has
            nothing to do with planets. The Ring Nebula in Lyra is one.
          </p>
          <p>
            What remains is a <strong>white dwarf</strong>: a core of carbon and oxygen, typically
            0.6 solar masses packed into a ball the size of Earth. No fusion happens there; it simply
            cools over billions of years. A teaspoon of its matter would weigh one to several tonnes. Gravity
            is held off not by heat but by electrons that resist being squeezed further, a quantum
            effect. That support has a limit: above about <strong>1.4 solar masses</strong>, the{" "}
            <strong>Chandrasekhar limit</strong>, no white dwarf can exist.
          </p>

          <h2>Violent ends: core collapse</h2>
          <p>
            A star above about 8 solar masses builds an iron core. Iron cannot release energy by
            fusing. When the core passes 1.4 solar masses, it collapses in less than a second, from
            the size of Earth to about 20 km. Electrons are pressed into protons to make neutrons,
            and the collapse stops hard. The rebound, powered by a flood of neutrinos, blasts the rest
            of the star into space: a <strong>supernova</strong>, which for weeks can outshine a
            whole galaxy. The Crab Nebula is the debris of one seen from Earth in 1054.
          </p>
          <div className="formula">
            initial mass → remnant
            <span className="note">below ~8 M☉: white dwarf · ~8–25 M☉: neutron star · above ~25 M☉: usually a black hole</span>
          </div>
          <p>
            The left-over core is a <strong>neutron star</strong>: 1.4 to about 2 solar masses in a
            sphere some 20–25 km across, about the size of a city. A teaspoon of it would weigh
            about a billion tonnes. Many spin many times a second and sweep beams of radio waves
            across space like lighthouses; we see them as <strong>pulsars</strong>. The Crab Nebula
            has one at its centre, turning 30 times a second.
          </p>

          <h2>Black holes</h2>
          <p>
            Above roughly 2–3 solar masses even neutrons cannot hold. The core collapses without
            limit into a <strong>black hole</strong>, a region whose gravity is so strong that not
            even light can escape from inside a boundary called the <strong>event horizon</strong>.
            Its radius grows with the mass:
          </p>
          <div className="formula">
            r<sub>s</sub> ≈ 2.95 km × (M ÷ M☉)
            <span className="note">a 10 M☉ black hole has a horizon about 60 km across — and is invisible except by its effect on its surroundings</span>
          </div>
          <p>
            We find black holes by their pull on companion stars, by the X-rays of gas heated as it
            spirals in, and since 2015 by the gravitational waves from their mergers. Far bigger
            ones sit at the centres of galaxies: our own holds about 4 million solar masses.
          </p>

          <div className="callout note">
            <span className="co-title">The heaviest elements</span>
            <p>
              Gold, platinum and uranium are made mostly when neutron stars collide, a process seen
              directly in 2017, and partly in supernovae. The gold in a ring was forged in such an
              event billions of years ago.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Remnant Decides",
        intro: (
          <>
            <p>
              Choose a star&rsquo;s starting mass and play its death. A low-mass star swells and
              gently lets go of its outer layers; a heavy one collapses and explodes. On the right,
              the remnant is compared in size with Earth or with a 25 km city, and the lab works out
              how much a teaspoon of it would weigh. The mass boundaries are approximate; real stars
              lose mass in winds and companions can change the outcome.
            </p>
            <ul>
              <li>Start with the Sun. How massive is the white dwarf it leaves, and where did the rest go?</li>
              <li>Find the starting mass where the remnant switches from white dwarf to neutron star.</li>
              <li>Compare a teaspoon of white dwarf with a teaspoon of neutron star.</li>
              <li>Go to 40 solar masses. How big is the event horizon of the black hole?</li>
            </ul>
          </>
        ),
        Component: RemnantLab,
      },
      quiz: [
        {
          q: "What will remain of the Sun after its giant stage?",
          choices: [
            "A white dwarf, inside a short-lived planetary nebula",
            "A neutron star",
            "A black hole",
            "Nothing at all",
          ],
          answer: 0,
          explain: "The Sun is far below 8 solar masses. It will shed its outer layers and leave a carbon–oxygen white dwarf of about half its mass.",
        },
        {
          q: "Why can't a white dwarf be heavier than about 1.4 solar masses?",
          choices: [
            "It would start fusing hydrogen again",
            "Above that limit, the electrons can no longer hold off gravity and it collapses",
            "It would cool down too quickly",
            "Heavier white dwarfs would be too bright to see",
          ],
          answer: 1,
          explain: "The Chandrasekhar limit: electron degeneracy pressure has a maximum, and gravity wins above about 1.4 solar masses.",
        },
        {
          q: "What triggers the collapse that ends a massive star?",
          choices: [
            "It runs into a companion star",
            "Its outer layers become too heavy",
            "Its core turns to iron, which cannot release energy by fusion",
            "It spins too fast",
          ],
          answer: 2,
          explain: "Fusion up to iron releases energy; iron does not. With no new energy, the iron core collapses once it exceeds about 1.4 solar masses.",
        },
        {
          q: "Roughly how large is a neutron star?",
          choices: [
            "About the size of the Sun",
            "About the size of Earth",
            "About the size of the Moon",
            "About 20–25 km across, the size of a city",
          ],
          answer: 3,
          explain: "A neutron star packs 1.4 or more solar masses into a ball a few tens of kilometres across — denser than an atomic nucleus.",
        },
        {
          q: "What is the event horizon of a black hole?",
          choices: [
            "The surface of the collapsed star",
            "The boundary inside which not even light can escape",
            "The ring of gas around the black hole",
            "The distance at which its gravity stops",
          ],
          answer: 1,
          explain: "Its radius is about 2.95 km per solar mass. Gravity outside it behaves like that of any other object of the same mass.",
        },
      ],
    },
  ],
};

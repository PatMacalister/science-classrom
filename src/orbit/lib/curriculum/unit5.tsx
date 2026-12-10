import type { UnitModule } from "./types";
import { CosmicClockLab, HubbleLab, RotationCurveLab } from "@/orbit/components/labs/labs-unit5";

export const unit5: UnitModule = {
  unit: {
    id: "u5",
    num: 5,
    title: "Galaxies and the Cosmos",
    blurb:
      "Step back from single stars to the island of 200 billion we live in, then to the billions of islands beyond it. Weigh our galaxy and find it heavier than its stars, measure the expansion of space, and run the universe's clock back to its first seconds.",
    track: "advanced",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "milky-way",
      unitId: "u5",
      title: "The Milky Way and Its Missing Mass",
      subtitle:
        "The pale band across a dark sky is our own galaxy seen edge-on from inside. Time how fast its stars go round and you find far more mass than all of them together could supply.",
      buildsOn: ["stellar-deaths", "keplers-laws"],
      Theory: () => (
        <>
          <h2>The band across the sky</h2>
          <p>
            Away from city lights, a faint glowing band crosses the whole sky: the{" "}
            <strong>Milky Way</strong>. A small telescope, as Galileo found in 1610, splits it
            into countless faint stars. We live inside a flat disc of stars, and when we look along
            the disc we see so many that they merge into a glow. The brightest part, towards the
            centre of the galaxy, lies in Sagittarius and Scorpius. From the southern hemisphere it
            passes high overhead on winter evenings (June to August); from Germany it stays low in
            the south on summer evenings.
          </p>

          <h2>The shape of our galaxy</h2>
          <ul>
            <li><strong>The disc:</strong> about 100,000 light-years (30 kpc) across but only about 1,000 light-years thick, holding most of the stars, the gas and dust, and the <strong>spiral arms</strong> where new stars form.</li>
            <li><strong>The bulge and bar:</strong> a dense, elongated swarm of older stars at the centre, around a black hole of 4 million solar masses, Sagittarius A*, imaged in 2022.</li>
            <li><strong>The halo:</strong> a sparse sphere of old stars and about 150 <strong>globular clusters</strong>, each a ball of hundreds of thousands of ancient stars.</li>
          </ul>
          <p>
            Altogether some 100 to 400 billion stars. The Sun lies in the disc, about{" "}
            <strong>26,000 light-years (8.2 kpc)</strong> from the centre, and orbits it at about{" "}
            <strong>230 km/s</strong>. Even so, one lap takes some 220 million years: the last time
            the Sun was here, the first dinosaurs were appearing.
          </p>

          <h2>Weighing a galaxy with its rotation</h2>
          <p>
            In the Solar System almost all the mass sits in the middle, so the planets obey Kepler:
            the farther out, the slower, falling as 1/√r. Most of a galaxy&rsquo;s light is
            concentrated towards its centre too, so astronomers expected the same: stars and gas
            in the outer disc should circle more slowly. In the 1970s Vera Rubin and her colleagues
            measured the Doppler shifts of gas across many spiral galaxies and found the opposite.
            The <strong>rotation curves</strong> stay flat — outer stars move as fast as inner ones.
          </p>
          <div className="formula">
            v² = G · M(r) ÷ r
            <span className="note">a flat curve, v constant, means the enclosed mass M(r) keeps growing in step with r, far beyond the visible stars</span>
          </div>
          <p>
            Something with gravity but no light fills a huge halo around every galaxy. It is called{" "}
            <strong>dark matter</strong>. For the Milky Way it adds up to roughly a trillion solar
            masses, several times the mass of all the stars and gas. Across the universe, dark
            matter outweighs ordinary matter by about 5 to 1. It does not shine, absorb or reflect
            light, and despite decades of searching nobody yet knows what it is made of.
          </p>

          <div className="callout note">
            <span className="co-title">Other clues</span>
            <p>
              Rotation curves are only one line of evidence. Galaxies in clusters move too fast
              for the visible mass to hold them; clusters bend the light of galaxies behind them
              more strongly than their visible mass could; and the pattern of the cosmic microwave
              background needs dark matter to come out right.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Rotation Curve",
        intro: (
          <>
            <p>
              A spiral galaxy seen from above, its stars circling at the speeds the chosen mass
              model gives. Below, the rotation curve: orbital speed against distance from the
              centre. The bulge and the disc contain the visible stars; the dark halo is switched on
              and off and scaled with the sliders. The orange points are schematic measurements
              shaped like those of the Milky Way; the masses in the model are realistic, but this is
              a simplified galaxy, not a fit to real data.
            </p>
            <ul>
              <li>Switch the dark halo off. How does the predicted curve compare with the points beyond 10 kpc?</li>
              <li>Watch the stars in the picture with the halo off. Do the outer ones lag behind?</li>
              <li>Turn the halo on and adjust its mass until the curve runs through the points.</li>
              <li>Read the enclosed mass at 30 kpc with and without the halo. How much of the galaxy is dark?</li>
            </ul>
          </>
        ),
        Component: RotationCurveLab,
      },
      quiz: [
        {
          q: "Why do we see the Milky Way as a band across the sky?",
          choices: [
            "We are inside a flat disc of stars and see it edge-on",
            "It is a cloud in Earth's upper atmosphere",
            "It is the trail left by the Sun",
            "It is a ring of stars circling the Solar System",
          ],
          answer: 0,
          explain: "Looking along the disc we see vast numbers of distant stars that merge into a glow; looking out of the disc we see far fewer.",
        },
        {
          q: "How long does the Sun take to orbit the centre of the Milky Way?",
          choices: [
            "One year",
            "About 26,000 years",
            "About 220 million years",
            "About 13.8 billion years",
          ],
          answer: 2,
          explain: "At about 230 km/s on a circle 26,000 light-years in radius, one lap takes roughly 220 million years.",
        },
        {
          q: "What did measured rotation curves of spiral galaxies show?",
          choices: [
            "Outer stars move much more slowly, as Kepler's laws predict",
            "Galaxies do not rotate at all",
            "Outer stars move backwards",
            "Outer stars move about as fast as inner ones: the curves stay flat",
          ],
          answer: 3,
          explain: "Instead of falling as 1/√r, orbital speeds stay roughly constant far beyond most of the visible stars.",
        },
        {
          q: "What does a flat rotation curve tell us?",
          choices: [
            "The galaxy is about to fly apart",
            "There is much more mass at large radii than the visible stars and gas provide",
            "Gravity is weaker in galaxies",
            "The galaxy's centre has no mass",
          ],
          answer: 1,
          explain: "From v² = GM(r)/r, constant v means M(r) keeps rising with r. The extra, unseen mass is called dark matter.",
        },
        {
          q: "Roughly how does dark matter compare with ordinary matter in the universe?",
          choices: [
            "There is about five times as much dark matter",
            "There is about half as much dark matter",
            "They are about equal",
            "Dark matter is a tiny fraction, under 1%",
          ],
          answer: 0,
          explain: "Measurements of the cosmic microwave background and of galaxies agree: dark matter outweighs ordinary matter by roughly 5 to 1.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "expanding-universe",
      unitId: "u5",
      title: "Redshift and the Expanding Universe",
      subtitle:
        "Almost every galaxy is moving away from us, and the farther it is, the faster it goes. That is not because we are at the centre of anything. It is because space itself is stretching.",
      buildsOn: ["milky-way", "starlight", "distance-and-brightness"],
      Theory: () => (
        <>
          <h2>Island universes</h2>
          <p>
            Until 1924 many astronomers thought the faint &ldquo;spiral nebulae&rdquo; were clouds
            inside the Milky Way. Edwin Hubble settled it. Using the relation between the period
            and the true brightness of Cepheid variable stars, discovered by Henrietta Leavitt in
            1912, he measured the distance to the Andromeda nebula and found it far outside our
            galaxy. Andromeda is a galaxy like ours, now known to be 2.5 million light-years (0.77
            Mpc) away. The observable universe holds hundreds of billions of galaxies:{" "}
            <strong>spirals</strong> with discs and arms, round or oval <strong>ellipticals</strong>{" "}
            of old stars, and shapeless <strong>irregulars</strong> like the Magellanic Clouds.
          </p>

          <h2>Hubble&rsquo;s law</h2>
          <p>
            Vesto Slipher had already measured the spectra of many of these galaxies, and nearly all
            were redshifted: moving away. In 1929 Hubble combined the redshifts with his distances
            and found a simple rule. A galaxy&rsquo;s recession speed is proportional to its
            distance:
          </p>
          <div className="formula">
            v = H₀ · d
            <span className="note">H₀ ≈ 70 km/s per megaparsec: a galaxy 100 Mpc away recedes at about 7,000 km/s</span>
          </div>
          <p>
            The speed comes from the redshift. Astronomers write <em>z</em> = Δλ ÷ λ, and for
            speeds well below that of light v ≈ c · z. Only the nearest galaxies break the rule: the
            Andromeda Galaxy approaches at about 300 km/s, because gravity binds it to the Milky Way
            and the two will merge in a few billion years.
          </p>

          <h2>Space is stretching</h2>
          <p>
            A law where speed grows with distance does not mean we are at the centre. Picture
            raisins in rising dough: as the dough expands, every raisin sees every other raisin move
            away, and the ones twice as far move away twice as fast. Every galaxy sees the same
            pattern; there is no centre and no edge. Strictly, the galaxies are not flying through
            space at all: the space between them is growing, and the light travelling through it is
            stretched to longer wavelengths along the way.
          </p>

          <h2>Running the film backwards</h2>
          <p>
            If everything is moving apart now, it was closer together in the past. Divide distance
            by speed and every galaxy gives the same answer: the time since everything was together.
          </p>
          <div className="formula">
            t ≈ 1 ÷ H₀
            <span className="note">with H₀ = 70 km/s/Mpc, 1 ÷ H₀ = 14.0 billion years; the full calculation gives the universe&rsquo;s age as 13.8 billion years</span>
          </div>
          <p>
            Since 1998 we know the expansion is <strong>speeding up</strong>, driven by something
            called dark energy that makes up about 70% of the universe&rsquo;s energy content.
          </p>
          <div className="callout note">
            <span className="co-title">A disagreement at the frontier</span>
            <p>
              Measurements of H₀ from nearby Cepheids and supernovae give about 73 km/s/Mpc;
              predictions from the cosmic microwave background give about 67. The gap is larger than
              the measurement errors, and nobody yet knows why. This is called the Hubble tension.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Measure the Hubble Constant",
        intro: (
          <>
            <p>
              Eight galaxies with distances measured from Cepheids and supernovae, plus the
              Andromeda Galaxy. Pick one and its spectrum appears beside a laboratory reference for
              the calcium K and H lines. Move the marker onto the galaxy&rsquo;s K line (slider,
              arrow keys on the spectrum, or drag), record the point, and watch your Hubble diagram
              build up. The lab fits a line through the origin to your points. Apart from Andromeda
              the galaxies are made up, but their distances and speeds are realistic, including the
              random extra motions real galaxies have.
            </p>
            <ul>
              <li>Measure Andromeda first. Which way is its K line shifted, and what does that mean?</li>
              <li>Measure all eight galaxies. What value of H₀ do you get?</li>
              <li>Use your H₀ to estimate the age of the universe as 1 ÷ H₀.</li>
              <li>Why do the nearest galaxies scatter more about the line than the distant ones?</li>
            </ul>
          </>
        ),
        Component: HubbleLab,
      },
      problems: [
        {
          prompt: "With H₀ = 70 km/s/Mpc, how fast does a galaxy 100 Mpc away recede? Answer in km/s.",
          answer: 7000,
          unit: "km/s",
          tolerancePct: 1,
          hint: "v = H₀ · d.",
          explain: "70 × 100 = 7,000 km/s, about 2.3% of the speed of light.",
        },
        {
          prompt: "A galaxy recedes at 6,000 km/s. With H₀ = 70 km/s/Mpc, how far away is it, in megaparsecs?",
          answer: 85.7,
          unit: "Mpc",
          tolerancePct: 1,
          hint: "d = v ÷ H₀.",
          explain: "6,000 ÷ 70 = 85.7 Mpc, about 280 million light-years.",
        },
        {
          prompt: "1 ÷ H₀ is the Hubble time. With H₀ = 70 km/s/Mpc, what is it in billions of years? (1 Mpc = 3.086 × 10¹⁹ km; 1 billion years = 3.156 × 10¹⁶ s.)",
          answer: 14.0,
          unit: "billion years",
          tolerancePct: 1,
          hint: "1 ÷ H₀ = (3.086 × 10¹⁹ km) ÷ (70 km/s) in seconds; then divide by 3.156 × 10¹⁶ s.",
          explain: "3.086 × 10¹⁹ ÷ 70 = 4.41 × 10¹⁷ s, and 4.41 × 10¹⁷ ÷ 3.156 × 10¹⁶ = 13.97 ≈ 14.0 billion years.",
        },
      ],
      quiz: [
        {
          q: "What did Hubble's distance to the Andromeda nebula show?",
          choices: [
            "It is a gas cloud inside the Milky Way",
            "It is a separate galaxy far outside the Milky Way",
            "It is the centre of the universe",
            "It is a nearby star system",
          ],
          answer: 1,
          explain: "Cepheid variables in Andromeda put it millions of light-years away — far beyond the edge of our own galaxy.",
        },
        {
          q: "What does Hubble's law say?",
          choices: [
            "All galaxies move at the same speed",
            "Nearby galaxies recede fastest",
            "Galaxies recede at speeds proportional to their distance",
            "Galaxies are moving towards the centre of the universe",
          ],
          answer: 2,
          explain: "v = H₀ · d: twice as far, twice as fast.",
        },
        {
          q: "Every distant galaxy recedes from us. Does that put the Milky Way at the centre of the universe?",
          choices: [
            "Yes, the expansion started here",
            "Yes, but only approximately",
            "No, because the Milky Way is moving fastest",
            "No: in a uniformly expanding universe every galaxy sees all the others receding",
          ],
          answer: 3,
          explain: "Like raisins in rising dough, every observer sees the same pattern. The expansion has no centre.",
        },
        {
          q: "Why is the Andromeda Galaxy blueshifted?",
          choices: [
            "It is gravitationally bound to the Milky Way and approaching it",
            "It is very hot",
            "It is moving away very fast",
            "Its light is bent by dust",
          ],
          answer: 0,
          explain: "Nearby galaxies' own motions can beat the expansion. Andromeda approaches at about 300 km/s and will merge with the Milky Way.",
        },
        {
          q: "With H₀ ≈ 70 km/s/Mpc, what is the rough age estimate 1 ÷ H₀?",
          choices: [
            "About 4.6 billion years",
            "About 1 billion years",
            "About 14 billion years",
            "About 100 billion years",
          ],
          answer: 2,
          explain: "1 ÷ H₀ ≈ 14.0 billion years, close to the universe's measured age of 13.8 billion years.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "big-bang",
      unitId: "u5",
      title: "The Big Bang: Evidence and Timeline",
      subtitle:
        "The universe was once hot, dense and nearly uniform, and it has been expanding and cooling for 13.8 billion years. Three independent pieces of evidence say so — and the first few minutes still echo today.",
      buildsOn: ["expanding-universe"],
      seeAlso: [
        {
          course: "strata",
          slug: "deep-time",
          label: { en: "Strata: thinking in millions of years", de: "Strata: in Millionen Jahren denken" },
        },
      ],
      Theory: () => (
        <>
          <h2>What the Big Bang is — and is not</h2>
          <p>
            The Big Bang theory says that the universe was once extremely hot and dense and has
            expanded and cooled ever since. It was not an explosion of matter into empty space from
            one point; it happened everywhere at once, and space itself has been stretching since.
            The theory describes what happened from a tiny fraction of a second onwards. What, if
            anything, came &ldquo;before&rdquo; is not part of it, and nobody knows.
          </p>

          <h2>Three pillars of evidence</h2>
          <ul>
            <li>
              <strong>The expansion.</strong> Hubble&rsquo;s law: galaxies recede at speeds
              proportional to their distance, so in the past everything was closer.
            </li>
            <li>
              <strong>The cosmic microwave background.</strong> In 1965 Arno Penzias and Robert
              Wilson found a faint microwave hiss coming equally from every direction. It is light
              released 380,000 years after the start, when the universe had cooled to about 3,000 K
              and became transparent. Stretched by the expansion since then, it now has a
              temperature of 2.725 K, with a perfect thermal spectrum and tiny ripples of 1 part in
              100,000 — the seeds of all later galaxies.
            </li>
            <li>
              <strong>The light elements.</strong> In the first minutes the whole universe was a
              fusion reactor. The theory predicts that it made about 25% helium by mass, a little
              deuterium and a trace of lithium, before it cooled too much for fusion. That is what we
              find in the oldest gas clouds and stars.
            </li>
          </ul>

          <h2>A timeline</h2>
          <table>
            <thead>
              <tr><th>Time after the start</th><th>Temperature</th><th>What happens</th></tr>
            </thead>
            <tbody>
              <tr><td>10 microseconds</td><td>~10¹² K</td><td>quarks bind into protons and neutrons</td></tr>
              <tr><td>1 second</td><td>~10¹⁰ K</td><td>neutrinos stop interacting and fly free</td></tr>
              <tr><td>3–20 minutes</td><td>10⁹ → 10⁸ K</td><td>fusion of the first nuclei: hydrogen, helium, traces of lithium</td></tr>
              <tr><td>50,000 years</td><td>~9,000 K</td><td>matter starts to outweigh radiation</td></tr>
              <tr><td>380,000 years</td><td>~3,000 K</td><td>atoms form; the universe turns transparent; the microwave background is released</td></tr>
              <tr><td>100–200 million years</td><td>~60 K</td><td>the first stars switch on</td></tr>
              <tr><td>about 1 billion years</td><td>~20 K</td><td>galaxies everywhere; their light has re-ionised the gas between them</td></tr>
              <tr><td>about 7.7 billion years</td><td>~4.5 K</td><td>dark energy&rsquo;s push outweighs gravity&rsquo;s braking; the expansion starts to accelerate</td></tr>
              <tr><td>9.2 billion years</td><td>~4 K</td><td>the Sun and the Solar System form</td></tr>
              <tr><td>13.8 billion years</td><td>2.725 K</td><td>today</td></tr>
            </tbody>
          </table>
          <p>
            The temperature of the radiation simply follows the stretching: if the universe has
            grown by a factor of 1,000 since some moment, its radiation is 1,000 times cooler.
          </p>
          <div className="formula">
            T = 2.725 K × (1 + z)
            <span className="note">the microwave background was released at z ≈ 1,100, when it was about 3,000 K</span>
          </div>

          <div className="callout note">
            <span className="co-title">What the universe is made of</span>
            <p>
              Putting all the evidence together gives today&rsquo;s inventory: about 5% ordinary
              matter (everything made of atoms), 27% dark matter and 68% dark energy. The ordinary
              matter is the small part we understand.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Cosmic Clock",
        intro: (
          <>
            <p>
              Run the universe from ten microseconds to today on a logarithmic clock, where each
              step to the right multiplies the time by ten. The lab integrates the expansion of a
              universe with today&rsquo;s measured mix of radiation, matter and dark energy, and
              shows the size of a region relative to today, the temperature of the radiation and
              each milestone as it arrives. The picture of each era is a sketch; the times,
              temperatures and sizes come from the model.
            </p>
            <ul>
              <li>Play from the start and stop when the first nuclei form. How hot is it, and how small was the universe?</li>
              <li>Find the moment the universe becomes transparent. Check that 2.725 K × (1 + z) gives about 3,000 K.</li>
              <li>How many times has the universe grown since the microwave background was released?</li>
              <li>Watch the growth curve near 7.7 billion years. What changes?</li>
            </ul>
          </>
        ),
        Component: CosmicClockLab,
      },
      quiz: [
        {
          q: "Which statement describes the Big Bang correctly?",
          choices: [
            "An explosion of matter outward from one point into empty space",
            "A hot, dense early state everywhere, followed by expansion and cooling",
            "The birth of the Sun",
            "A theory about the end of the universe",
          ],
          answer: 1,
          explain: "The Big Bang happened everywhere at once. Space itself has been expanding and cooling since.",
        },
        {
          q: "What is the cosmic microwave background?",
          choices: [
            "Radio noise from Earth's satellites",
            "Light from the first stars",
            "Light released when the universe became transparent, 380,000 years after the start, now cooled to 2.7 K",
            "Heat leaking from the Milky Way's centre",
          ],
          answer: 2,
          explain: "When atoms formed at about 3,000 K, light could travel freely. The expansion has since stretched it into microwaves.",
        },
        {
          q: "About how much of the ordinary matter came out of the first minutes as helium?",
          choices: [
            "About 25% by mass",
            "Almost none",
            "About 75% by mass",
            "All of it",
          ],
          answer: 0,
          explain: "Big Bang nucleosynthesis predicts about 25% helium by mass, matching the oldest gas and stars we can measure.",
        },
        {
          q: "Since the microwave background was released at z ≈ 1,100, how has its temperature changed?",
          choices: [
            "It has stayed at 3,000 K",
            "It has risen to 3 million K",
            "It has dropped to zero",
            "It has dropped by a factor of about 1,100, to 2.7 K",
          ],
          answer: 3,
          explain: "Radiation cools in step with the stretching: T = 2.725 K × (1 + z), so 2.725 × 1,101 ≈ 3,000 K then.",
        },
        {
          q: "What makes up most of the universe's energy content today?",
          choices: [
            "Ordinary matter",
            "Dark energy",
            "Dark matter",
            "Radiation",
          ],
          answer: 1,
          explain: "About 68% dark energy, 27% dark matter and only 5% ordinary matter.",
        },
      ],
    },
  ],
};

import type { UnitModule } from "./types";
import { DeepTimeLab, EarthLayersLab } from "@/strata/components/labs/labs-unit0";

export const unit0: UnitModule = {
  unit: {
    id: "u0",
    num: 0,
    title: "The Planet",
    blurb:
      "Before rocks, the two numbers that frame everything: how old the Earth is, and what lies beneath your feet. Learn to think in millions of years — and how earthquake waves let us map a core nobody will ever visit.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "deep-time",
      unitId: "u0",
      title: "Deep Time: Thinking in Millions of Years",
      subtitle:
        "The Earth is about 4.5 billion years old. That number is not trivia — it is the tool. Slow processes multiplied by enormous time build mountains, open oceans and grind them down again.",
      Theory: () => (
        <>
          <h2>How old, and how we know</h2>
          <p>
            The Earth is <strong>4.54 billion years old</strong>, give or take about 50 million. The
            number comes from radioactive clocks: lead isotopes in meteorites — leftovers from the
            same cloud the planets formed from — and in ancient Earth minerals. The Solar System
            itself began about 4.57 billion years ago. In round numbers, geologists say{" "}
            <em>4.6 billion years for the whole story</em> and <em>4.5 for the planet</em>; this
            course uses 4.6 billion when it lays Earth history out on a scale.
          </p>
          <p>
            Geologists write ages with two shorthand units: <strong>Ma</strong> (mega-annum, million
            years ago) and <strong>Ga</strong> (giga-annum, billion years ago). The dinosaurs died
            out at 66 Ma; the oldest known mineral grains — zircon crystals from the Jack Hills of
            Western Australia — are 4.4 Ga. Spans of time, rather than dates, are written Myr and
            Gyr: &ldquo;the Atlantic took about 180 Myr to open.&rdquo;
          </p>

          <h2>Why the big numbers matter</h2>
          <p>
            Almost every geological process is slow enough to be invisible in a human life. Plates
            drift 2 to 10 centimetres a year, about the speed your fingernails grow. Rivers lower a
            landscape by a few hundredths of a millimetre a year. Mud settles on a quiet sea floor
            at a few millimetres per century. None of it looks like it could build anything.
          </p>
          <div className="formula">
            small rate × enormous time = landscape
            <span className="note">1 mm a year for 1 million years is 1 kilometre — of uplift, erosion or sediment</span>
          </div>
          <p>
            This was the insight of James Hutton, a Scottish farmer and naturalist, in the 1780s.
            At Siccar Point he saw nearly vertical layers of old rock, worn flat, with gently
            tilted younger layers lying across them. To deposit the first set, harden it, tilt it,
            erode it flat and then bury it under new sediment would take far longer than anyone
            then imagined. His famous conclusion: &ldquo;no vestige of a beginning, no prospect of
            an end.&rdquo; He was wrong about the beginning — radioactive dating later found one —
            but right that the past is unimaginably long.
          </p>

          <h2>The geologic time scale</h2>
          <p>
            Earth history is divided into nested units, from long to short: <strong>eons</strong>,{" "}
            <strong>eras</strong>, <strong>periods</strong> and <strong>epochs</strong>. Four eons
            cover everything:
          </p>
          <ul>
            <li><strong>Hadean</strong> (4.6–4.0 Ga) — a molten, bombarded young planet; almost no rocks survive from it.</li>
            <li><strong>Archean</strong> (4.0–2.5 Ga) — the first continents and the first life: single cells, stromatolite mats.</li>
            <li><strong>Proterozoic</strong> (2.5 Ga–539 Ma) — oxygen builds up in air and sea, complex cells appear, ice may cover the globe.</li>
            <li><strong>Phanerozoic</strong> (539 Ma–today) — &ldquo;visible life&rdquo;: shells, skeletons, forests, dinosaurs, us.</li>
          </ul>
          <p>
            The Phanerozoic is split into three eras — Paleozoic (&ldquo;old life&rdquo;), Mesozoic
            (&ldquo;middle life&rdquo;, the age of dinosaurs) and Cenozoic (&ldquo;new life&rdquo;)
            — and those into periods: Cambrian, Ordovician, Silurian, Devonian, Carboniferous,
            Permian; Triassic, Jurassic, Cretaceous; Paleogene, Neogene, Quaternary. The boundaries
            are not round numbers. They sit where the fossil record changes abruptly, and the two
            biggest ones are mass extinctions: the end-Permian at 252 Ma, which wiped out most
            marine species, and the end-Cretaceous at 66 Ma, when an asteroid ended the dinosaurs.
          </p>
          <p>
            Notice the lopsidedness. Nearly <strong>88 percent</strong> of Earth history happened
            before the Cambrian, in the eons with no shells to fossilise. The part most people
            picture as &ldquo;prehistory&rdquo; — trilobites to mammoths — is the last eighth.
          </p>

          <h2>Scaling it down</h2>
          <p>
            Big numbers numb the mind, so geologists squeeze them onto something familiar. The
            recipe is a single proportion:
          </p>
          <div className="formula">
            position = age ÷ 4.6 Gyr × length of the scale
            <span className="note">measured back from the end of the scale — midnight, the goal line, New Year&rsquo;s Eve</span>
          </div>
          <p>
            Squeeze 4.6 billion years into one day and each second stands for about 53,000 years.
            The first fossils appear before 6 a.m. Animals with shells wait until about 21:10. The
            dinosaurs die about 20 minutes before midnight, and <em>Homo sapiens</em> arrives in the
            last six seconds. All of written history fits in the final tenth of a second.
          </p>

          <div className="callout note">
            <span className="co-title">Relative and numerical time</span>
            <p>
              Long before radioactive clocks, geologists could already say <em>which</em> rock was
              older: layers stack with the oldest at the bottom, and fossils change in a fixed
              order. That gave the time scale its order and its names. Radiometric dating, in the
              20th century, pinned numbers onto the boundaries. Unit 4 teaches both methods.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Deep-Time Ruler",
        intro: (
          <>
            <p>Eighteen milestones of Earth history on one ruler, with a zoom and three everyday scales: a day, a 100-metre football pitch and a calendar year. Ages are rounded, and the whole story is taken as 4.6 billion years.</p>
            <ul>
              <li>Pick &ldquo;dinosaurs wiped out&rdquo; on the day scale and read the clock — then try the pitch. Same fraction, different picture.</li>
              <li>Zoom out to the full 4.6 billion years and look for <em>Homo sapiens</em>. Then zoom in step by step until it separates from the end.</li>
              <li>Find how much of the timeline passes before the Cambrian explosion. Is the &ldquo;interesting part&rdquo; really where you thought?</li>
            </ul>
          </>
        ),
        Component: DeepTimeLab,
      },
      problems: [
        {
          prompt:
            "Squeeze 4.6 billion years into one 24-hour day (86,400 seconds). How many years does each second of that day stand for?",
          answer: 53241,
          unit: "years",
          tolerancePct: 1,
          hint: "Divide the years by the seconds.",
          explain: "4,600,000,000 ÷ 86,400 ≈ 53,240 years per second — longer than all of recorded history, ten times over.",
        },
        {
          prompt:
            "On that same one-day clock, how many minutes before midnight did the dinosaurs die out, 66 million years ago?",
          answer: 20.66,
          unit: "min",
          tolerancePct: 2,
          hint: "The fraction of history since then is 66 ÷ 4,600; a day has 1,440 minutes.",
          explain: "66 ÷ 4,600 × 1,440 ≈ 20.7 minutes — about 23:39 on the clock.",
        },
        {
          prompt:
            "Lay Earth history along a 100 m football pitch with today at the goal line. How far from the goal line is the start of the Cambrian, 539 million years ago, in metres?",
          answer: 11.72,
          unit: "m",
          tolerancePct: 2,
          hint: "539 ÷ 4,600 of the pitch.",
          explain: "539 ÷ 4,600 × 100 ≈ 11.7 m. The whole 'age of animals' fits inside the penalty area.",
        },
        {
          prompt:
            "A mountain range 3 km high is worn down at 0.1 mm per year and not uplifted any more. How long until it is flat, in millions of years?",
          answer: 30,
          unit: "million years",
          tolerancePct: 2,
          hint: "Convert 3 km to millimetres first: 3,000,000 mm.",
          explain: "3,000,000 mm ÷ 0.1 mm/yr = 30,000,000 years = 30 Myr. A geological blink — and why old mountain belts like the Scottish Highlands are low.",
        },
      ],
      quiz: [
        {
          q: "How old is the Earth, according to radiometric dating of meteorites and ancient minerals?",
          choices: ["About 6,000 years", "About 450 million years", "About 4.5 billion years", "About 13.8 billion years"],
          answer: 2,
          explain:
            "4.54 billion years, ± about 50 million. 13.8 billion is the age of the universe; 450 million years ago is merely the Ordovician.",
        },
        {
          q: "Why do geologists routinely think in millions of years?",
          choices: [
            "Because most processes that shape the Earth are slow, and only enormous spans of time add them up to mountains and oceans",
            "Because rocks cannot be younger than a million years",
            "Because older units of time were abolished",
            "Because radioactive decay only works over millions of years",
          ],
          answer: 0,
          explain:
            "Centimetres a year of plate motion, fractions of a millimetre of erosion — trivial rates that, multiplied by millions of years, build and destroy whole landscapes.",
        },
        {
          q: "Which eon do we live in?",
          choices: ["Hadean", "Archean", "Proterozoic", "Phanerozoic"],
          answer: 3,
          explain:
            "The Phanerozoic, 'visible life', began 539 million years ago with the Cambrian. The three eons before it make up nearly 88% of Earth history.",
        },
        {
          q: "Many boundaries in the geologic time scale are placed where…",
          choices: [
            "a round number of years has passed",
            "the fossil record changes abruptly — the largest ones are mass extinctions",
            "the Earth's magnetic field flips",
            "a new continent forms",
          ],
          answer: 1,
          explain:
            "The scale was built from fossils before any rock had a numerical age. The end-Permian (252 Ma) and end-Cretaceous (66 Ma) extinctions mark the edges of the Mesozoic.",
        },
        {
          q: "If all of Earth history were squeezed into one day, when would Homo sapiens appear?",
          choices: [
            "Around noon",
            "About an hour before midnight",
            "In the last few seconds before midnight",
            "About 20 minutes before midnight",
          ],
          answer: 2,
          explain:
            "300,000 years is about 6 seconds of the day. Twenty minutes before midnight is the end of the dinosaurs.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "earth-layers",
      unitId: "u0",
      title: "Inside the Earth: Layers Revealed by Earthquakes",
      subtitle:
        "The deepest hole ever drilled reached 12 kilometres — 0.2% of the way to the centre. Everything we know about the rest came from listening to earthquake waves bend, slow down and vanish.",
      buildsOn: ["deep-time"],
      seeAlso: [
        {
          course: "vector",
          slug: "refraction",
          label: { en: "Vector: refraction and Snell's law, with light", de: "Vector: Brechung und Snelliussches Gesetz, mit Licht" },
        },
      ],
      Theory: () => (
        <>
          <h2>An onion with an iron heart</h2>
          <p>
            The Earth has a radius of 6,371 km and an average density of 5.5 g/cm³ — about twice
            that of the rocks at its surface (2.7–3.0 g/cm³). Something heavy must be hiding inside.
            By composition, the planet has three shells:
          </p>
          <ul>
            <li>
              <strong>Crust</strong> — a thin skin. Oceanic crust is basalt and gabbro, about 7 km
              thick. Continental crust is lighter, granite-like rock, 35 km thick on average and up
              to 70 km beneath the Himalaya and Tibet.
            </li>
            <li>
              <strong>Mantle</strong> — from the base of the crust to 2,890 km deep: dense, hot rock
              rich in magnesium and iron (the green mineral olivine dominates its upper part). It
              is <em>solid</em>, yet over millions of years it creeps like very stiff putty — a few
              centimetres a year. The mantle holds about 84% of the Earth&rsquo;s volume.
            </li>
            <li>
              <strong>Core</strong> — mostly iron with some nickel. The <em>outer core</em>{" "}
              (2,890–5,150 km) is liquid; its churning generates the magnetic field. The{" "}
              <em>inner core</em> (5,150–6,371 km) is solid despite being hotter, around
              5,000 °C or more, because the pressure there — over 3 million times the air pressure at
              the surface — keeps the iron from melting.
            </li>
          </ul>
          <p>
            A second, mechanical division matters for plate tectonics: the rigid{" "}
            <strong>lithosphere</strong> (crust plus the uppermost mantle, roughly 100 km thick)
            rides on the weaker, slowly flowing <strong>asthenosphere</strong> beneath it. Unit 3
            builds on that.
          </p>

          <h2>Two kinds of earthquake wave</h2>
          <p>
            An earthquake sends waves through the whole planet. Two kinds travel through the
            interior:
          </p>
          <ul>
            <li>
              <strong>P waves</strong> (primary) push and pull the rock along their direction of
              travel, like a sound wave. They are the fastest — about 6 km/s in the crust, 8 km/s
              at the top of the mantle and nearly 14 km/s at its base — and they pass through
              solids, liquids and gases.
            </li>
            <li>
              <strong>S waves</strong> (secondary) shake the rock sideways, at right angles to their
              travel. They are slower, roughly 60% of the P speed, and they need a material that
              springs back when sheared. <strong>Liquids have no shear strength, so S waves cannot
              cross them.</strong>
            </li>
          </ul>

          <h2>Why the rays curve</h2>
          <p>
            Wave speed depends on how stiff and dense the rock is, and in the mantle it rises with
            depth. A wave entering faster rock bends — <em>refracts</em> — just as light bends
            entering glass, following Snell&rsquo;s law. Because speed rises steadily, a ray that
            starts out heading down curves gradually back up and resurfaces far away. At a sharp
            boundary where speed suddenly <em>drops</em> — the top of the liquid outer core,
            where P waves slow from about 13.7 to 8 km/s — rays bend sharply inward instead.
          </p>
          <div className="formula">
            sin i₁ ÷ v₁ = sin i₂ ÷ v₂
            <span className="note">Snell&rsquo;s law: faster below bends a ray away from the vertical, slower below bends it towards it</span>
          </div>

          <h2>Shadows that reveal the core</h2>
          <p>
            Seismometers all over the world record every large earthquake, and the pattern of
            what arrives where is the X-ray of the planet:
          </p>
          <ul>
            <li>
              <strong>The S-wave shadow.</strong> Beyond about 104° from the earthquake — measured
              as an angle at the Earth&rsquo;s centre — no direct S waves arrive at all. More than a
              third of the Earth&rsquo;s surface hears no S. The only explanation is a liquid layer that stops them. That
              is how Harold Jeffreys showed in 1926 that the outer core is molten.
            </li>
            <li>
              <strong>The P-wave shadow.</strong> Between about 104° and 140°, direct P waves are
              missing too. They are not stopped; the core bends them so sharply that they surface
              beyond 140° instead, leaving a ring of silence. Beno Gutenberg used it in 1913 to
              put the core boundary at about 2,900 km.
            </li>
            <li>
              <strong>A faint whisper in the shadow.</strong> In 1936 the Danish seismologist
              Inge Lehmann noticed weak P waves arriving <em>inside</em> the P shadow. They had
              bounced off something within the core: a solid inner core.
            </li>
          </ul>
          <p>
            The boundaries carry the names of the people who found them. The{" "}
            <strong>Moho</strong> (Mohorovičić discontinuity), discovered in 1909 when Andrija
            Mohorovičić noticed two sets of arrivals from a Croatian earthquake, separates crust
            from mantle: P waves jump from about 6–7 to 8 km/s there.
          </p>

          <div className="callout note">
            <span className="co-title">Solid but flowing?</span>
            <p>
              The mantle carries S waves, so for the few seconds a wave takes to pass, it is a
              solid. Over millions of years the same rock flows, the way a glacier — solid ice —
              flows downhill. Whether a material behaves as solid or fluid depends on how long you
              push on it. This is the slow engine behind plate tectonics.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Seeing Through the Planet",
        intro: (
          <>
            <p>An earthquake at the top of a cross-sectioned Earth. P rays (blue) and S rays (red) are traced through a smoothed version of the real wave-speed model — no crust, simplified layers — and a seismometer you can move reports what reaches it, and when.</p>
            <ul>
              <li>Show S waves only. Watch them die at the core, and read off where the S shadow begins.</li>
              <li>Switch to P only. Find the ring where no P wave surfaces, and the far side where the core focuses them.</li>
              <li>Now make the outer core solid. What happens to the S shadow? That is the argument for a liquid core, run backwards.</li>
            </ul>
          </>
        ),
        Component: EarthLayersLab,
      },
      quiz: [
        {
          q: "The deepest borehole ever drilled went about 12 km down. How do we know what lies thousands of kilometres deeper?",
          choices: [
            "From lava, which comes straight from the core",
            "From how earthquake waves travel through the interior — their speeds, bending and shadows",
            "From satellite photographs of the mantle",
            "From the temperature of hot springs",
          ],
          answer: 1,
          explain:
            "Seismometers worldwide record every large earthquake. Where P and S waves arrive, when, and where they fail to arrive maps the layers.",
        },
        {
          q: "No direct S waves arrive beyond about 104° from an earthquake. What does that show?",
          choices: [
            "The outer core is liquid — S waves cannot travel through a liquid",
            "The inner core is made of iron",
            "The crust absorbs S waves",
            "S waves are too slow to arrive in time",
          ],
          answer: 0,
          explain:
            "S waves shear the rock sideways, and a liquid has no resistance to shearing. The huge S shadow is the signature of a molten outer core.",
        },
        {
          q: "Which layer holds most of the Earth's volume?",
          choices: ["The crust", "The outer core", "The inner core", "The mantle"],
          answer: 3,
          explain:
            "The mantle, from the base of the crust to 2,890 km, is about 84% of the volume. The crust is a skin, less than 1%.",
        },
        {
          q: "Why do seismic rays through the mantle curve back up to the surface?",
          choices: [
            "Gravity pulls them back up",
            "They reflect off the core",
            "Wave speed increases with depth, so the rays refract gradually upward",
            "The Earth's rotation deflects them",
          ],
          answer: 2,
          explain:
            "Faster rock below bends a ray away from the vertical (Snell's law). With speed rising steadily, the ray turns into a smooth arc that resurfaces far away.",
        },
        {
          q: "The mantle carries S waves, yet it flows a few centimetres a year. How can both be true?",
          choices: [
            "It is liquid near the top and solid below",
            "It is solid rock that behaves rigidly for seconds but creeps slowly over millions of years",
            "Only the S waves are wrong; the mantle is really liquid",
            "The flow happens only during earthquakes",
          ],
          answer: 1,
          explain:
            "Like glacier ice, hot mantle rock is solid on short timescales and deforms slowly under long-lasting stress. That slow creep drives the plates.",
        },
      ],
    },
  ],
};

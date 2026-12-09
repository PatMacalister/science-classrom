import type { UnitModule } from "./types";
import { CrystalLab, TestBenchLab } from "@/strata/components/labs/labs-unit1";

export const unit1: UnitModule = {
  unit: {
    id: "u1",
    num: 1,
    title: "Minerals",
    blurb:
      "Rocks are made of minerals, and minerals are made of atoms in perfect order. Learn what makes something a mineral, why crystals grow flat faces — and how to name one with a fingernail, a coin and a drop of acid.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "what-is-a-mineral",
      unitId: "u1",
      title: "What Is a Mineral? Atoms in Order",
      subtitle:
        "Diamond and pencil lead are the same element. What makes them different minerals is the pattern the atoms are stacked in — and that same pattern is why crystals have flat faces.",
      buildsOn: ["earth-layers"],
      seeAlso: [
        {
          course: "catalyst",
          slug: "ionic",
          label: { en: "Catalyst: the ionic bond holding halite together", de: "Catalyst: die Ionenbindung, die Halit zusammenhält" },
        },
      ],
      Theory: () => (
        <>
          <h2>The definition, piece by piece</h2>
          <p>
            Geologists use a strict definition. A <strong>mineral</strong> is
          </p>
          <ul>
            <li><strong>naturally occurring</strong> — formed by nature, not in a factory (synthetic ruby does not count);</li>
            <li><strong>a solid</strong> — so liquid water is not a mineral, but ice in a glacier is;</li>
            <li><strong>of a definite chemical composition</strong>, or a range that can be written as a formula: quartz is always SiO₂; olivine runs from Mg₂SiO₄ to Fe₂SiO₄;</li>
            <li><strong>with an ordered internal structure</strong> — its atoms sit in a repeating three-dimensional pattern, a <em>crystal lattice</em>;</li>
            <li>and, traditionally, <strong>inorganic</strong> — though calcite built by a clam counts, because the same mineral also forms without life.</li>
          </ul>
          <p>
            About 6,000 minerals are known, but a couple of dozen make up nearly all common rocks.
            Volcanic glass such as obsidian fails the definition — its atoms are frozen in disorder
            — so it is called a <em>mineraloid</em>.
          </p>

          <h2>Minerals and rocks are not the same thing</h2>
          <p>
            A <strong>rock</strong> is an aggregate of minerals (or mineraloids, or fossils).
            Granite is a rock: look closely and you can see three minerals in it — glassy grey
            quartz, pink or white feldspar and black flakes of mica. Minerals are the letters;
            rocks are the words they spell. A rock has no formula; a mineral does.
          </p>

          <h2>Inside the lattice</h2>
          <p>
            Take halite, rock salt. Its sodium and chloride ions alternate along three directions
            at right angles, like a three-dimensional chessboard. The smallest box that, repeated,
            builds the whole crystal is the <strong>unit cell</strong>; for halite it is a cube
            0.564 nanometres on a side. A grain of salt one millimetre across contains nearly two
            million unit cells along each edge.
          </p>
          <p>
            The crust is built from surprisingly few elements. By mass, oxygen (46%) and silicon
            (28%) make up three-quarters of it; aluminium, iron, calcium, sodium, potassium and
            magnesium supply nearly all the rest. So most minerals are <strong>silicates</strong>,
            built from one unit: a silicon atom surrounded by four oxygen atoms, the{" "}
            <strong>SiO₄ tetrahedron</strong>. How the tetrahedra link decides the mineral&rsquo;s
            character:
          </p>
          <ul>
            <li><strong>isolated</strong> tetrahedra held by iron and magnesium — olivine;</li>
            <li><strong>single chains</strong> — pyroxenes; <strong>double chains</strong> — amphiboles;</li>
            <li><strong>sheets</strong> — micas and clays, which is why mica peels into pages;</li>
            <li><strong>three-dimensional frameworks</strong> — quartz and the feldspars, hard and without a weak direction.</li>
          </ul>
          <p>
            Same atoms, different stacking, different mineral: carbon arranged in a rigid 3D
            framework is <strong>diamond</strong>, the hardest natural substance; carbon in loosely
            bound sheets is <strong>graphite</strong>, soft enough to write with. Minerals with the
            same formula but different lattices are called <em>polymorphs</em>.
          </p>

          <h2>Why crystals have flat faces</h2>
          <p>
            A crystal grows by adding atoms to its surface from a melt, a solution or a vapour. An
            atom landing on an open, flat face touches only one neighbour and easily drifts away
            again. An atom landing in a step or a corner of an unfinished row touches two or three
            neighbours and is held. So a growing crystal finishes row after row and plane after
            plane before starting the next: <strong>the faces are lattice planes</strong>, and
            they come out flat because the lattice is regular.
          </p>
          <div className="formula">
            outward shape follows the inward lattice
            <span className="note">a cubic lattice grows cubes (halite, pyrite, galena); a hexagonal one grows six-sided prisms (quartz, apatite)</span>
          </div>
          <p>
            In 1669 the Danish scientist Nicolas Steno noticed that quartz crystals, however
            stubby or long, always meet at the same angles between corresponding faces. This{" "}
            <strong>law of constant interfacial angles</strong> was the first clue to the hidden
            lattice, centuries before X-rays could see it.
          </p>
          <p>
            Faces need room and patience. Grow too fast — a strongly supersaturated solution, a
            sudden chill — and corners, which reach fresh supply first, race ahead into branches:
            that is a snowflake. Grow in a crowd, as crystals in a cooling magma do, and
            neighbours bump into each other long before faces can form. Most mineral grains in
            rocks are therefore irregular, interlocking <em>anhedral</em> grains; the perfect,
            faceted <em>euhedral</em> crystals in museums grew in open cavities.
          </p>

          <div className="callout note">
            <span className="co-title">The lattice also decides how it breaks</span>
            <p>
              Where the bonds across a lattice plane are weak, the mineral splits cleanly along
              it — <em>cleavage</em>. Mica&rsquo;s sheets are held together weakly, so it peels;
              halite cleaves into cubes. Quartz&rsquo;s framework has no weak plane, so it breaks
              along curved surfaces like glass. The next lesson turns that into a test.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Crystal Grower",
        intro: (
          <>
            <p>A seed in a supersaturated solution. Atoms arrive at random and stick with a probability that rises with the number of neighbours they would bond to. Nothing in the rules mentions faces — watch whether they appear anyway. (A two-dimensional slice through a real crystal, much simplified.)</p>
            <ul>
              <li>Grow a cubic crystal at low supersaturation. Measure the outline. Then do the same on the hexagonal lattice.</li>
              <li>Turn the supersaturation up to high and grow again. Where does the new material go — to the faces or to the corners?</li>
              <li>Switch to seven seeds in a crowded space. Do the grains end up with faces? This is what grains in a granite look like.</li>
            </ul>
          </>
        ),
        Component: CrystalLab,
      },
      quiz: [
        {
          q: "Which of these is a mineral?",
          choices: [
            "Ice in a glacier",
            "Liquid water in a lake",
            "Obsidian, a volcanic glass",
            "A synthetic ruby made in a laboratory",
          ],
          answer: 0,
          explain:
            "Ice is natural, solid, H₂O and crystalline. Liquid water is not solid, obsidian has no ordered lattice, and a lab-grown ruby is not naturally occurring.",
        },
        {
          q: "What is the difference between a rock and a mineral?",
          choices: [
            "Rocks are always harder than minerals",
            "Minerals are found only underground",
            "There is none — the words mean the same thing",
            "A rock is an aggregate of minerals; a mineral is a single crystalline substance with a formula",
          ],
          answer: 3,
          explain:
            "Granite is a rock made of the minerals quartz, feldspar and mica. Minerals are the ingredients; rocks are the recipes.",
        },
        {
          q: "Diamond and graphite are both pure carbon. Why are they different minerals?",
          choices: [
            "Diamond contains traces of other elements",
            "Their carbon atoms are arranged in different lattices",
            "Graphite is organic and diamond is not",
            "Diamond formed from magma and graphite did not",
          ],
          answer: 1,
          explain:
            "A rigid 3D framework makes diamond; loosely stacked sheets make graphite. Same composition, different structure — polymorphs.",
        },
        {
          q: "Why do slowly grown crystals have flat faces?",
          choices: [
            "Water erodes them flat after they grow",
            "The pressure of surrounding rock flattens them",
            "Atoms stick best where they gain several bonds, so rows and planes of the lattice are completed one at a time",
            "Crystals are cut flat by miners",
          ],
          answer: 2,
          explain:
            "An atom on an open face is poorly held; one in a step or kink is held by several neighbours. Growth completes lattice planes, and the planes are the faces.",
        },
        {
          q: "Most mineral grains in a granite have no crystal faces at all. Why?",
          choices: [
            "Granite crystals are too small to have faces",
            "Faces form only in sedimentary rocks",
            "The faces dissolved when the granite was exposed",
            "Many crystals grew at once in a crowded melt and ran into each other before faces could form",
          ],
          answer: 3,
          explain:
            "Faces need open space. In a cooling magma neighbouring crystals compete for room, so they end up as interlocking anhedral grains.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "identifying-minerals",
      unitId: "u1",
      title: "Identifying Minerals: The Detective's Kit",
      subtitle:
        "Colour lies. Hardness, streak, lustre, cleavage and density do not. With a fingernail, a coin, a nail and a kitchen scale you can name most common minerals in minutes.",
      buildsOn: ["what-is-a-mineral"],
      seeAlso: [
        {
          course: "catalyst",
          slug: "acids-bases",
          label: { en: "Catalyst: acids, and why calcite fizzes", de: "Catalyst: Säuren, und warum Calcit braust" },
        },
      ],
      Theory: () => (
        <>
          <h2>Why colour is the worst clue</h2>
          <p>
            Colour is the first thing you notice and the least reliable. Pure quartz is colourless,
            but a trace of iron plus natural radiation makes purple amethyst; other traces make
            smoky, rose or milky quartz. Meanwhile, completely different minerals can share a
            colour: calcite, halite, gypsum and quartz can all be white or clear. Use colour as a
            hint, never as proof.
          </p>

          <h2>Streak: the colour of the powder</h2>
          <p>
            Rub a mineral across a <strong>streak plate</strong> — the unglazed back of a porcelain
            tile — and look at the line of powder. Powder colour is far more constant than the
            colour of a whole specimen. Hematite can look silvery black but always streaks{" "}
            <strong>red-brown</strong>; pyrite looks golden but streaks <strong>greenish
            black</strong>; real gold streaks gold. The plate has a hardness of about 6.5 to 7, so
            minerals harder than that (quartz, garnet) leave no streak — they scratch the plate
            instead.
          </p>

          <h2>Lustre: how light bounces off</h2>
          <p>
            The first split is <strong>metallic</strong> (shines like metal: galena, pyrite) versus{" "}
            <strong>non-metallic</strong>. Non-metallic lustres have names that describe
            themselves: <em>glassy</em> or vitreous (quartz), <em>pearly</em> (mica, talc),{" "}
            <em>silky</em> (fibrous gypsum), <em>greasy</em>, and <em>dull</em> or earthy (clay).
          </p>

          <h2>Hardness: the Mohs scale</h2>
          <p>
            In 1812 the German mineralogist Friedrich Mohs ranked ten common minerals by which
            scratches which. Each one scratches everything below it:
          </p>
          <div className="formula">
            1 talc · 2 gypsum · 3 calcite · 4 fluorite · 5 apatite · 6 orthoclase · 7 quartz · 8 topaz · 9 corundum · 10 diamond
            <span className="note">&ldquo;Tall Giraffes Can Find Apples Or Quietly Take Cherries Down&rdquo; — or invent your own</span>
          </div>
          <p>
            The scale is a ranking, not a ruler: the step from corundum (9) to diamond (10) is
            bigger than all the others together — diamond is roughly four times harder than
            corundum. In the field you test with everyday objects of known hardness:
          </p>
          <ul>
            <li><strong>fingernail</strong> ≈ 2.5 — scratches talc and gypsum;</li>
            <li><strong>copper coin</strong> ≈ 3.5 — scratches calcite;</li>
            <li><strong>steel nail or knife</strong> ≈ 5.5 — scratches fluorite and apatite, but not feldspar;</li>
            <li><strong>glass</strong> ≈ 5.5 — scratched by feldspar and quartz.</li>
          </ul>
          <p>
            Press firmly, then rub the mark with a finger: a real scratch is a groove; a line of
            powder from the softer tool wipes away.
          </p>

          <h2>Cleavage and fracture</h2>
          <p>
            <strong>Cleavage</strong> is the tendency to split along flat planes where the lattice
            is weakest. Count the directions and the angles between them:
          </p>
          <ul>
            <li>one direction — mica, which peels into sheets;</li>
            <li>two at right angles — orthoclase feldspar (&ldquo;ortho-clase&rdquo;, straight break);</li>
            <li>three at right angles — halite and galena, which break into cubes;</li>
            <li>three not at right angles — calcite, which breaks into slanted boxes called rhombs;</li>
            <li>four — fluorite, which cleaves into octahedra.</li>
          </ul>
          <p>
            Minerals with no weak plane <strong>fracture</strong> instead. Quartz breaks along
            smooth curved surfaces like thick glass — <em>conchoidal</em> fracture.
          </p>

          <h2>Density: weigh it twice</h2>
          <p>
            Most rock-forming silicates have densities between 2.6 and 3.0 g/cm³. Metal ores are
            much heavier: magnetite 5.2, galena 7.5, gold 19.3. Lift a specimen and you can often
            feel it. To measure, use Archimedes: weigh the specimen in air, then hanging on a
            thread fully under water. It seems lighter under water by exactly the mass of water it
            pushes aside — and since 1 cm³ of water has a mass of 1 g, that difference is its
            volume.
          </p>
          <div className="formula">
            ρ = m_air ÷ (m_air − m_water)
            <span className="note">density in g/cm³; the bracket is the volume in cm³</span>
          </div>

          <h2>Special tests</h2>
          <ul>
            <li><strong>Acid.</strong> A drop of cold dilute hydrochloric acid makes calcite fizz as CO₂ escapes. At home, vinegar works more slowly.</li>
            <li><strong>Magnetism.</strong> Magnetite pulls a fridge magnet — the only common mineral that does.</li>
            <li><strong>Taste.</strong> Halite is salty. Geologists do this; with unknown specimens, don&rsquo;t.</li>
            <li><strong>Double refraction.</strong> Clear calcite makes a line seen through it appear twice.</li>
          </ul>

          <div className="callout note">
            <span className="co-title">Think like a detective</span>
            <p>
              Each test removes suspects. Start with the cheap, decisive ones — lustre, streak,
              hardness — and save the rest for the ties: a white, glassy mineral softer than a coin
              might be calcite, halite or gypsum, and one drop of acid or one fingernail decides it.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Test Bench",
        intro: (
          <>
            <p>Twelve unknown specimens, one at a time. Your kit: fingernail, copper coin, steel nail, glass plate, streak plate, a drop of dilute acid, a magnet, a balance that weighs in air and under water, and your eyes. Hardness values are the usual field values; real specimens vary a little.</p>
            <ul>
              <li>Identify each specimen with as few tests as you can. The notebook counts them.</li>
              <li>When two white, glassy specimens look identical, find the single test that separates them.</li>
              <li>Weigh a metallic specimen and work out its density by hand before you reveal the sum.</li>
            </ul>
          </>
        ),
        Component: TestBenchLab,
      },
      problems: [
        {
          prompt:
            "A colourless specimen weighs 79.5 g in air and 49.5 g hanging under water. What is its density, in g/cm³?",
          answer: 2.65,
          unit: "g/cm³",
          tolerancePct: 1,
          hint: "The weight loss under water, in grams, is the volume in cm³.",
          explain: "Volume = 79.5 − 49.5 = 30 cm³; ρ = 79.5 ÷ 30 = 2.65 g/cm³ — exactly quartz.",
        },
        {
          prompt:
            "A silvery, cube-shaped specimen weighs 150 g in air and 130 g under water. What is its density, in g/cm³?",
          answer: 7.5,
          unit: "g/cm³",
          tolerancePct: 1,
          hint: "ρ = m_air ÷ (m_air − m_water).",
          explain: "150 ÷ (150 − 130) = 150 ÷ 20 = 7.5 g/cm³. Silvery, cubic and that heavy: galena, the lead ore.",
        },
        {
          prompt:
            "A cube of halite measures 3 cm along each edge. Halite's density is 2.17 g/cm³. What is the cube's mass, in grams?",
          answer: 58.59,
          unit: "g",
          tolerancePct: 1,
          hint: "Volume of a cube = edge³.",
          explain: "3 × 3 × 3 = 27 cm³; 27 × 2.17 ≈ 58.6 g.",
        },
      ],
      quiz: [
        {
          q: "Why is colour a poor way to identify a mineral?",
          choices: [
            "Tiny traces of impurities change the colour of many minerals, and different minerals can share a colour",
            "Minerals change colour every few years",
            "Colour can only be seen under a microscope",
            "Only metallic minerals have colour",
          ],
          answer: 0,
          explain:
            "Quartz can be clear, purple, pink or smoky; calcite, halite and gypsum can all be white. Streak and hardness are far more dependable.",
        },
        {
          q: "A golden, metallic mineral leaves a greenish-black streak and scratches glass. It is most likely…",
          choices: ["gold", "galena", "calcite", "pyrite"],
          answer: 3,
          explain:
            "Gold streaks gold and is soft (2.5–3). Pyrite — fool's gold — is hard (6–6.5) and streaks greenish black.",
        },
        {
          q: "A mineral is scratched by a steel nail but not by a copper coin. Its Mohs hardness is between…",
          choices: ["1 and 2.5", "2.5 and 3.5", "3.5 and 5.5", "5.5 and 7"],
          answer: 2,
          explain:
            "The coin (≈3.5) loses, the nail (≈5.5) wins: somewhere in between, like fluorite (4) or apatite (5).",
        },
        {
          q: "A clear mineral breaks into slanted, box-like rhombs and fizzes in dilute acid. What is it?",
          choices: ["Halite", "Calcite", "Quartz", "Gypsum"],
          answer: 1,
          explain:
            "Three cleavage directions not at right angles plus fizzing in acid: calcite, CaCO₃. Halite breaks into true cubes and does not fizz.",
        },
        {
          q: "Why does weighing a specimen under water tell you its volume?",
          choices: [
            "It loses exactly the mass of the water it displaces, and 1 cm³ of water has a mass of 1 g",
            "Water dissolves a known fraction of the specimen",
            "The water fills the specimen's pores",
            "Heavier minerals sink faster",
          ],
          answer: 0,
          explain:
            "Archimedes: the buoyant force equals the weight of the displaced water. Mass lost in grams = volume displaced in cm³.",
        },
      ],
    },
  ],
};

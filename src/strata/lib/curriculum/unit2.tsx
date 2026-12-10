import type { UnitModule } from "./types";
import { CoolingLab, MetamorphismLab, RiverBedLab, RockCycleLab } from "@/strata/components/labs/labs-unit2";

export const unit2: UnitModule = {
  unit: {
    id: "u2",
    num: 2,
    title: "The Rock Cycle",
    blurb:
      "Every rock is one of three kinds — igneous, sedimentary or metamorphic — and each can become the others. Learn to read how a rock was made from what it looks like, then follow one grain of sand around the whole cycle.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "igneous-rocks",
      unitId: "u2",
      title: "Igneous Rocks: Frozen Fire",
      subtitle:
        "Granite and rhyolite can grow from the same kind of melt. Whether you get big crystals, tiny ones or glass depends on one thing: how much time the melt had to cool.",
      buildsOn: ["identifying-minerals"],
      Theory: () => (
        <>
          <h2>Magma and lava</h2>
          <p>
            Rock melts where the mantle or deep crust gets hot enough — usually not because it is
            heated more, but because something lowers its melting point. Hot mantle rising under a
            mid-ocean ridge or a hotspot melts as the pressure on it drops (<em>decompression
            melting</em>); water released from a sinking plate lowers the melting point of the
            mantle above it (<em>flux melting</em>). Molten rock underground is{" "}
            <strong>magma</strong>; once it reaches the surface it is <strong>lava</strong>. Both are
            between about 700 and 1,200 °C.
          </p>
          <p>
            Rock that crystallises from a melt is <strong>igneous</strong>, from the Latin{" "}
            <em>ignis</em>, fire. The whole ocean floor is igneous, and so is most of the deep
            continental crust.
          </p>

          <h2>Cooling rate sets the grain size</h2>
          <p>
            As a melt cools, crystals <em>nucleate</em> — tiny seeds appear — and then grow by
            adding atoms, exactly as in the crystal grower of the last unit. Two rates compete:
            how fast new seeds appear and how fast existing crystals grow. Cooled slowly, a melt
            makes few seeds and gives each one time to grow: a few large crystals. Cooled quickly,
            it makes many seeds that soon run into each other: many tiny crystals.
          </p>
          <ul>
            <li>
              <strong>Intrusive</strong> (plutonic) rocks crystallise underground, insulated by
              kilometres of rock. A large granite body can take hundreds of thousands of years to
              solidify, and its crystals are millimetres to centimetres across —{" "}
              <em>coarse-grained</em>.
            </li>
            <li>
              <strong>Extrusive</strong> (volcanic) rocks cool at the surface in days or weeks.
              Their crystals are too small to see without a lens — <em>fine-grained</em>.
            </li>
            <li>
              Lava that cools too fast to crystallise at all freezes with its atoms in disorder,
              as <strong>glass</strong>. Obsidian forms this way from thick, sticky lava whose
              atoms are too sluggish to line up in time.
            </li>
          </ul>
          <p>
            Two textures tell a two-stage story. A <strong>porphyritic</strong> rock has large
            crystals (<em>phenocrysts</em>) floating in a fine-grained or glassy groundmass: the
            magma sat in a chamber long enough to grow a few big crystals, then erupted and froze
            around them. A <strong>vesicular</strong> rock is full of holes left by gas bubbles —
            pumice is so frothy that it floats on water; scoria is its dark, heavier cousin.
          </p>

          <h2>Felsic to mafic</h2>
          <p>
            The second axis is chemistry, above all the amount of silica (SiO₂). Silica-rich melts
            are cooler, stickier and make light-coloured rocks rich in quartz and feldspar; they
            are called <strong>felsic</strong> (from <em>fel</em>dspar and <em>si</em>lica).
            Silica-poor melts are hotter, runnier and rich in magnesium and iron; they make dark
            rocks and are called <strong>mafic</strong> (<em>ma</em>gnesium and{" "}
            <em>f</em>errum, iron).
          </p>
          <div className="formula">
            felsic ≈ 70% SiO₂ · intermediate ≈ 60% · mafic ≈ 50% · ultramafic &lt; 45%
            <span className="note">Composition and grain size together name almost every igneous rock</span>
          </div>
          <table>
            <thead>
              <tr>
                <th></th>
                <th>coarse (intrusive)</th>
                <th>fine (extrusive)</th>
                <th>main minerals</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>felsic</td>
                <td>granite</td>
                <td>rhyolite</td>
                <td>quartz, K-feldspar, plagioclase, a little mica</td>
              </tr>
              <tr>
                <td>intermediate</td>
                <td>diorite</td>
                <td>andesite</td>
                <td>plagioclase, hornblende</td>
              </tr>
              <tr>
                <td>mafic</td>
                <td>gabbro</td>
                <td>basalt</td>
                <td>plagioclase, pyroxene, olivine</td>
              </tr>
              <tr>
                <td>ultramafic</td>
                <td>peridotite</td>
                <td>(very rare)</td>
                <td>olivine, pyroxene</td>
              </tr>
            </tbody>
          </table>
          <p>
            Granite and rhyolite are the same melt cooled at different speeds; so are gabbro and
            basalt. Rock cooled in a thin sheet — a <em>dyke</em> cutting across layers or a{" "}
            <em>sill</em> squeezed between them — cools at an in-between rate and is
            medium-grained: dolerite is a medium-grained basalt.
          </p>

          <div className="callout note">
            <span className="co-title">Which crystal comes first</span>
            <p>
              Minerals do not all crystallise at once. In a cooling basaltic melt, olivine forms
              first, around 1,200 °C; then pyroxene and calcium-rich plagioclase; quartz and
              K-feldspar come last, below about 800 °C. This order, worked out by Norman Bowen in
              the 1920s, explains why olivine and quartz are almost never found together — and why
              the earliest crystals in a porphyry are often olivine or feldspar.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Cooling Melt",
        intro: (
          <>
            <p>A slice of melt, seen under a lens. Crystals appear at random and grow until they meet their neighbours. You choose where the melt cools — and therefore how long it has. (Two-dimensional and simplified. The faster settings are shown at higher magnification: real basalt grains are around a hundred times smaller than granite grains, too small to draw at the same scale.)</p>
            <ul>
              <li>Cool a felsic melt as a deep pluton, then as a lava flow. Compare the number of crystals in view and the rock name.</li>
              <li>Throw the lava into water. What is left between the few crystals?</li>
              <li>Switch on the two-stage history and cool as a lava flow. You have made a porphyry — what does each crystal size tell you?</li>
            </ul>
          </>
        ),
        Component: CoolingLab,
      },
      quiz: [
        {
          q: "A rock has interlocking crystals 5–10 mm across, mostly pink feldspar and glassy quartz. Where did it form?",
          choices: [
            "At the surface, from fast-cooling lava",
            "Deep underground, from slowly cooling magma",
            "On the floor of a lake, from settling mud",
            "Where lava poured into the sea and was quenched",
          ],
          answer: 1,
          explain:
            "Large crystals need a long time to grow, which a melt gets only when it is insulated deep underground. Quartz plus pink feldspar makes it a granite.",
        },
        {
          q: "Why does obsidian contain no crystals?",
          choices: [
            "It is too hard for crystals to form in it",
            "It contains no silicon",
            "It formed deep underground under high pressure",
            "The lava cooled so fast that its atoms froze before they could arrange into a lattice",
          ],
          answer: 3,
          explain:
            "Obsidian is felsic lava, very viscous, that cooled quickly. Its sluggish atoms had no time to nucleate and grow crystals, so the disordered melt simply stiffened into glass.",
        },
        {
          q: "Basalt and gabbro have the same chemical composition. What is the difference between them?",
          choices: [
            "Basalt cooled quickly at the surface and is fine-grained; gabbro cooled slowly at depth and is coarse-grained",
            "Gabbro contains quartz and basalt does not",
            "Basalt is a metamorphic rock",
            "Gabbro is much lighter in colour",
          ],
          answer: 0,
          explain:
            "Same mafic melt, different cooling histories. The surface version is basalt; the deep version, with crystals you can see, is gabbro.",
        },
        {
          q: "A rock has a few large crystals scattered through a very fine-grained groundmass. What does this porphyritic texture tell you?",
          choices: [
            "The rock was weathered after it formed",
            "The rock contains fossils",
            "The melt cooled in two stages: slowly at first, then quickly",
            "The rock was heated again without melting",
          ],
          answer: 2,
          explain:
            "The big crystals grew slowly while the magma waited underground; the eruption then froze the remaining melt into a fine groundmass around them.",
        },
        {
          q: "Compared with a mafic magma, a felsic magma is…",
          choices: [
            "poorer in silica, hotter and runnier",
            "richer in silica, cooler and more viscous, and it makes light-coloured rocks",
            "richer in iron and magnesium",
            "found only on the ocean floor",
          ],
          answer: 1,
          explain:
            "Felsic melts carry around 70% silica, which links into long chains and makes them sticky. They crystallise into light-coloured quartz and feldspar.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "sedimentary-rocks",
      unitId: "u2",
      title: "Sedimentary Rocks: Pages of the Past",
      subtitle:
        "Mountains crumble, rivers carry the pieces, and the pieces settle in layers that harden into new rock. The size of the grains tells you how fast the water was flowing.",
      buildsOn: ["igneous-rocks"],
      Theory: () => (
        <>
          <h2>From mountain to sandstone</h2>
          <p>
            Sedimentary rock is recycled rock. It is made in four steps:
          </p>
          <ol>
            <li>
              <strong>Weathering</strong> breaks rock down where it stands — frost wedges it apart,
              roots pry it open, and slightly acidic rain dissolves some minerals and rots others
              to clay.
            </li>
            <li>
              <strong>Erosion and transport</strong> carry the pieces away, by rivers above all,
              but also by wind, ice, waves and gravity.
            </li>
            <li>
              <strong>Deposition</strong> drops them when the carrier slows down: on a river bar,
              a beach, a delta, a lake floor or the deep sea.
            </li>
            <li>
              <strong>Lithification</strong> turns loose sediment into rock. Younger layers bury
              older ones; their weight squeezes the grains together and the water out (
              <em>compaction</em>), and minerals precipitating from the water in the pores — calcite,
              silica or iron oxide — glue the grains together (<em>cementation</em>).
            </li>
          </ol>
          <p>
            Sedimentary rocks form only a few percent of the crust by volume, but they cover
            about three-quarters of the land surface as a thin skin — and they hold almost every
            fossil.
          </p>

          <h2>Grain size records energy</h2>
          <p>
            Clastic (from Greek <em>klastos</em>, broken) rocks are made of fragments, and they
            are named by fragment size:
          </p>
          <table>
            <thead>
              <tr>
                <th>sediment</th>
                <th>grain size</th>
                <th>rock</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>gravel (pebbles, cobbles, boulders)</td>
                <td>over 2 mm</td>
                <td>conglomerate (rounded) or breccia (angular)</td>
              </tr>
              <tr>
                <td>sand</td>
                <td>1/16 – 2 mm</td>
                <td>sandstone</td>
              </tr>
              <tr>
                <td>silt</td>
                <td>1/256 – 1/16 mm</td>
                <td>siltstone</td>
              </tr>
              <tr>
                <td>clay</td>
                <td>under 1/256 mm</td>
                <td>mudstone, or shale if it splits in thin sheets</td>
              </tr>
            </tbody>
          </table>
          <p>
            Fast water can lift and carry large grains; slow water carries only fine ones. In 1935
            the Swedish geographer Filip Hjulström plotted the flow speeds at which grains of each
            size are <em>eroded</em> (lifted off the bed), <em>transported</em> and{" "}
            <em>deposited</em>. Two surprises hide in his diagram. First, a grain once moving stays
            in motion down to a lower speed than it took to lift it. Second, clay is harder to
            erode than sand, although its particles are smaller: clay flakes stick together and
            form a smooth, cohesive bed the current cannot grip. Once stirred up, though, clay
            settles only in nearly still water — which is why the deep-sea floor and quiet lakes
            are draped in mud.
          </p>
          <p>
            Transport also <em>sorts</em> grains by size and <em>rounds</em> their corners. An
            angular, poorly sorted breccia was dumped close to its source — by a rockfall or a
            flash flood. A well-sorted, well-rounded quartz sandstone has travelled a long way,
            perhaps through several cycles.
          </p>

          <h2>Rocks from solution and from life</h2>
          <ul>
            <li>
              <strong>Limestone</strong> (calcite, CaCO₃) is mostly built by organisms: shells,
              corals and lime mud. <strong>Chalk</strong> is a limestone made of the microscopic
              plates of floating algae, coccoliths.
            </li>
            <li>
              <strong>Evaporites</strong> — rock salt (halite) and gypsum — precipitate where
              seawater or a salt lake evaporates.
            </li>
            <li>
              <strong>Coal</strong> is compressed plant matter from swamps, buried before it could
              rot.
            </li>
          </ul>

          <h2>Clues in the layers</h2>
          <p>
            Sediment is laid down in <strong>beds</strong>, and each bed records the conditions of
            its time. <em>Ripple marks</em> and <em>cross-bedding</em> record currents and their
            direction; <em>mud cracks</em> record a surface that dried in the sun;{" "}
            <em>graded bedding</em> — coarse at the bottom, fining upward — records a flood that
            died away, dropping its largest grains first. Read like this, a cliff of sedimentary
            rock is a history book: one bed, one page.
          </p>
        </>
      ),
      lab: {
        title: "The River Bed",
        intro: (
          <>
            <p>A river channel about a metre deep, its bed a mix of clay, silt, sand, gravel and cobbles. You set the flow speed; the diagram on the right is Hjulström’s, showing which grain sizes are lifted, carried or dropped. (Thresholds follow the classic diagram; in real rivers they shift with depth, grain shape and density.)</p>
            <ul>
              <li>Raise the speed step by step. In what order are the grain sizes picked up? Which one breaks the pattern?</li>
              <li>Get sand moving, then lower the speed below the speed that lifted it. Does it settle at once?</li>
              <li>Press the flood button and watch the deposit build up. Which grain size ends up on top — and what is this layering called?</li>
            </ul>
          </>
        ),
        Component: RiverBedLab,
      },
      quiz: [
        {
          q: "In which order does a sedimentary rock form?",
          choices: [
            "Lithification, weathering, erosion, deposition",
            "Deposition, erosion, weathering, lithification",
            "Erosion, lithification, weathering, deposition",
            "Weathering, erosion and transport, deposition, lithification",
          ],
          answer: 3,
          explain:
            "Rock is broken down, carried away, dropped when the carrier slows, and finally compacted and cemented into new rock.",
        },
        {
          q: "A rock is made of rounded pebbles set in cemented sand. What is it, and what does it tell you?",
          choices: [
            "Conglomerate — the pebbles were carried and rounded by fast-flowing water",
            "Breccia — it formed in a quiet lake",
            "Shale — it formed on the deep-sea floor",
            "Granite — it cooled slowly underground",
          ],
          answer: 0,
          explain:
            "Pebbles need fast water to move, and rounding needs transport. Angular fragments would make a breccia; fine mud from still water would make shale.",
        },
        {
          q: "A river slows down as it enters a lake. Which sediment is deposited first, closest to the river mouth?",
          choices: [
            "Clay, because its particles are the lightest",
            "Everything settles at the same time",
            "The coarsest grains — gravel, then sand — while clay drifts far out into the lake",
            "Nothing settles until the water is completely still",
          ],
          answer: 2,
          explain:
            "As the speed drops, each grain size falls out when the flow can no longer carry it — largest first. Clay stays suspended until the water is nearly still.",
        },
        {
          q: "Why does it take a faster current to erode clay than fine sand, even though clay particles are smaller?",
          choices: [
            "Clay is denser than quartz",
            "Clay particles stick together into a smooth, cohesive bed that the flow cannot grip",
            "Clay is always buried under sand",
            "Clay is made of quartz",
          ],
          answer: 1,
          explain:
            "Cohesion, not weight, holds clay in place. That is the dip on the left of the Hjulström erosion curve.",
        },
        {
          q: "Which of these is a sedimentary rock built mainly by living things?",
          choices: ["Limestone made of shells and lime mud", "Sandstone", "Conglomerate", "Siltstone"],
          answer: 0,
          explain:
            "Shells, corals and the plates of floating algae are calcite. Piled up and cemented, they make limestone and chalk. The others are made of broken rock fragments.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "metamorphic-rocks",
      unitId: "u2",
      title: "Metamorphic Rocks: Changed Without Melting",
      subtitle:
        "Bury a mudstone ten kilometres deep in a growing mountain range and it turns into slate, then schist, then gneiss — new minerals growing in solid rock.",
      buildsOn: ["sedimentary-rocks"],
      Theory: () => (
        <>
          <h2>Change in the solid state</h2>
          <p>
            <strong>Metamorphism</strong> (Greek: change of form) is the transformation of a rock’s
            minerals and texture by heat, pressure and hot fluids — <em>without</em> melting. Atoms
            diffuse between grains; old minerals that are no longer stable break down, and new
            ones, stable under the new conditions, grow in their place. The original rock is
            called the <strong>protolith</strong>. Metamorphism begins at about 200 °C, where
            sediment-hardening (diagenesis) ends, and stops where the rock starts to melt — around
            650–750 °C for a wet granite-like rock.
          </p>

          <h2>The three agents</h2>
          <ul>
            <li>
              <strong>Temperature.</strong> In ordinary continental crust the temperature rises by
              about 25 °C per kilometre of depth — the <em>geothermal gradient</em>. Near a magma
              body it rises far faster.
            </li>
            <li>
              <strong>Pressure.</strong> Each kilometre of rock above adds about 27 megapascals: 1
              gigapascal (10,000 atmospheres) is reached around 36 km down. Pressure from all sides
              favours dense minerals. Pressure that is stronger in one direction — <em>directed
              stress</em>, as when continents collide — also changes the rock’s fabric.
            </li>
            <li>
              <strong>Fluids.</strong> Hot water moving through rock carries dissolved ions and
              speeds reactions enormously.
            </li>
          </ul>

          <h2>Foliation: rocks with a grain</h2>
          <p>
            Under directed stress, platy minerals such as mica grow lined up at right angles to the
            squeeze, and the rock gains a planar fabric, <strong>foliation</strong>. A mudstone
            shows the whole sequence as the temperature rises:
          </p>
          <ol>
            <li><strong>Slate</strong> — microscopic micas give it <em>slaty cleavage</em>: it splits into thin, flat sheets, often at an angle to the original bedding. Roof tiles and old school blackboards.</li>
            <li><strong>Phyllite</strong> — slightly larger micas give a silky sheen and a wavy surface.</li>
            <li><strong>Schist</strong> — micas big enough to see glitter on every surface (<em>schistosity</em>); garnets often grow in it.</li>
            <li><strong>Gneiss</strong> (say “nice”) — minerals separate into light and dark bands.</li>
          </ol>
          <p>
            Rocks made of a single equant mineral have nothing to line up and stay{" "}
            <strong>non-foliated</strong>: limestone recrystallises to <strong>marble</strong>,
            quartz sandstone to <strong>quartzite</strong> (which breaks through its grains, not
            around them). A mudstone baked by a magma intrusion with no squeeze becomes a hard,
            fine-grained <strong>hornfels</strong>.
          </p>

          <h2>Index minerals: a thermometer in the rock</h2>
          <p>
            In the 1890s George Barrow mapped the Scottish Highlands and noticed that the
            metamorphosed mudstones contained new minerals in a fixed order across the land:
            chlorite, then biotite, garnet, staurolite, kyanite and sillimanite. Each{" "}
            <strong>index mineral</strong> appears at a higher temperature — a higher{" "}
            <strong>metamorphic grade</strong> — than the last. Drawing a line where each first
            appears turns a geological map into a map of ancient temperatures.
          </p>
          <p>
            Two of those minerals, kyanite and sillimanite, and a third, andalusite, are the same
            compound, Al₂SiO₅, in different lattices: andalusite is stable at low pressure, kyanite at high pressure, sillimanite at high
            temperature. Their three fields meet at a triple point near 500 °C and 0.4 GPa. A
            schist with kyanite was once deeper than one with andalusite.
          </p>

          <h2>Settings</h2>
          <ul>
            <li><strong>Regional metamorphism</strong> — across whole mountain belts, where crust is thickened, buried and squeezed. Foliated rocks; the Alps and the Scottish Highlands.</li>
            <li><strong>Contact metamorphism</strong> — a baked zone, metres to a kilometre wide, around an intrusion. Hornfels and marble.</li>
            <li><strong>High-pressure, low-temperature metamorphism</strong> — in subduction zones, cold ocean crust is pushed down faster than it can warm up. Basalt becomes blue <em>blueschist</em> and, deeper, garnet-rich <em>eclogite</em>.</li>
          </ul>
          <div className="callout note">
            <span className="co-title">At the edge of melting</span>
            <p>
              Heat a gneiss further and its quartz-feldspar bands begin to melt while the dark bands
              do not. The result, part metamorphic and part igneous, is a swirled{" "}
              <strong>migmatite</strong> — the point where the metamorphic world hands over to the
              igneous one.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Deeper and Hotter",
        intro: (
          <>
            <p>A pressure–temperature map of the crust. Choose a starting rock, then drag it — or use the sliders — deeper and hotter. The panel shows what it has become and which new mineral appeared. (Boundaries are approximate: real reactions depend on water and the exact chemistry, and foliation needs directed stress, which a P–T map cannot show.)</p>
            <ul>
              <li>Take a shale along the ordinary-crust geotherm, from the surface to 30 km. Name every rock you pass through.</li>
              <li>Find the kyanite field and the andalusite field. Which one tells you the rock was deeper?</li>
              <li>Switch to basalt and follow the subduction geotherm. What does ocean crust become when it is pushed down cold?</li>
            </ul>
          </>
        ),
        Component: MetamorphismLab,
      },
      quiz: [
        {
          q: "What is metamorphism?",
          choices: [
            "Melting a rock and letting it recrystallise",
            "The breakdown of rock at the surface by weather",
            "A change in a rock’s minerals and texture in the solid state, driven by heat, pressure and fluids",
            "The cementing together of loose grains",
          ],
          answer: 2,
          explain:
            "The key words are “in the solid state”. Melting makes igneous rock; cementing makes sedimentary rock.",
        },
        {
          q: "Why does slate split into thin, flat sheets?",
          choices: [
            "It was deposited in thin layers",
            "Platy mica grew aligned at right angles to the squeeze",
            "It contains a lot of water",
            "It cooled quickly from lava",
          ],
          answer: 1,
          explain:
            "Slaty cleavage is a metamorphic fabric: microscopic micas lined up perpendicular to the directed stress. It is often at an angle to the original bedding.",
        },
        {
          q: "A mudstone is metamorphosed at rising temperature. In which order does it become these rocks?",
          choices: [
            "Gneiss, schist, phyllite, slate",
            "Schist, slate, gneiss, phyllite",
            "Phyllite, gneiss, slate, schist",
            "Slate, phyllite, schist, gneiss",
          ],
          answer: 3,
          explain:
            "The micas grow coarser with grade: invisible in slate, a sheen in phyllite, glittering flakes in schist; in gneiss the minerals separate into bands.",
        },
        {
          q: "A schist contains kyanite rather than andalusite. What does that tell you?",
          choices: [
            "It formed at higher pressure — kyanite is the high-pressure form of Al₂SiO₅",
            "It formed at the Earth’s surface",
            "It is an igneous rock",
            "It formed at very low temperature",
          ],
          answer: 0,
          explain:
            "Kyanite, andalusite and sillimanite share one formula. Kyanite’s denser lattice is favoured at high pressure, so the rock was once buried deeper.",
        },
        {
          q: "A limestone next to a granite intrusion is baked but not squeezed. What does it become?",
          choices: ["Slate", "Schist", "Gneiss", "Marble"],
          answer: 3,
          explain:
            "Calcite recrystallises into an interlocking mosaic: marble. Slate, schist and gneiss need mica-forming mudstone and, for their foliation, directed stress.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "the-rock-cycle",
      unitId: "u2",
      title: "The Rock Cycle: No Vestige of a Beginning",
      subtitle:
        "Every atom in the rock under your feet has probably been magma, sand and schist before. Two engines — the Earth’s heat and the Sun’s — keep the material moving.",
      buildsOn: ["metamorphic-rocks"],
      Theory: () => (
        <>
          <h2>Hutton’s insight</h2>
          <p>
            In 1788 the Scottish farmer and naturalist James Hutton took a boat to Siccar Point,
            on the coast east of Edinburgh. There, almost horizontal red sandstone lies on top of
            near-vertical grey layers. Hutton read the sequence: the grey layers were laid down as
            sediment, hardened, tilted on end by some immense force, worn flat by erosion — and
            only then buried under new sediment. He concluded that rocks are endlessly made,
            destroyed and remade, and that the Earth showed “no vestige of a beginning, no prospect
            of an end”. That cycle is now called the <strong>rock cycle</strong>.
          </p>

          <h2>The loop and its shortcuts</h2>
          <p>
            The classic loop runs: magma cools into <strong>igneous</strong> rock; uplift exposes
            it to weathering, which breaks it into <strong>sediment</strong>; the sediment is
            buried and lithified into <strong>sedimentary</strong> rock; deeper burial turns that
            into <strong>metamorphic</strong> rock; and, hot enough, it melts back into magma.
          </p>
          <p>
            But any rock can take a shortcut. Granite can be weathered straight back into sand
            without ever being metamorphosed. A sedimentary rock can be squeezed and heated,
            lifted again and worn away. Ocean crust can be carried down a subduction zone and
            melted. The cycle is less a circle than a web, and a given atom may ride any route.
          </p>

          <h2>Two engines</h2>
          <ul>
            <li>
              <strong>Earth’s internal heat</strong> — left over from the planet’s formation and
              topped up by the decay of radioactive uranium, thorium and potassium — melts rock,
              drives metamorphism and moves the plates that lift mountains and drag crust down.
            </li>
            <li>
              <strong>The Sun’s heat</strong> drives the weather and the water cycle. Together with
              gravity, rain, rivers, wind and ice wear mountains down and carry their debris to the
              sea.
            </li>
          </ul>
          <p>
            Plate tectonics, the subject of the next unit, is the machine that links the two: it
            builds the mountains that weathering attacks and buries the sediments that become
            metamorphic rock.
          </p>

          <h2>Survivors</h2>
          <p>
            Not every mineral survives the trip equally. Feldspar rots to clay and mica flakes
            away, but quartz is hard and chemically stubborn: it outlasts both. That is why beach
            sand around the world is mostly quartz, and why some sand grains have been through the
            cycle several times — rounded a little more on each pass.
          </p>
          <p>
            Even more durable is zircon. A few zircon crystals from the Jack Hills of Western
            Australia are 4.4 billion years old. The granite they crystallised in has long since
            gone; the grains were weathered out, carried, buried in a sandstone and metamorphosed
            — and still carry the date of their birth, as the advanced unit on radiometric dating
            will show.
          </p>
          <div className="callout note">
            <span className="co-title">How fast does it turn?</span>
            <p>
              Slowly. Uplifting and eroding a mountain range takes tens of millions of years;
              burying a sediment deep enough to metamorphose it takes as long. A full loop typically
              takes hundreds of millions of years — which is why the cycle needed Hutton’s deep
              time to make sense.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "One Grain’s Journey",
        intro: (
          <>
            <p>Follow the atoms of one quartz grain, starting in a granitic magma. At each station choose what happens next; the grain’s rock changes name, and the clock adds a typical duration for that process. (The durations are rough, illustrative orders of magnitude.)</p>
            <ul>
              <li>Go round the classic loop once: magma, igneous, sediment, sedimentary, metamorphic, magma. How long did it take?</li>
              <li>Find a route from igneous rock to sediment and back to igneous rock that never passes through metamorphism.</li>
              <li>Visit all five stations using at least two shortcuts. Which steps are fast, and which take tens of millions of years?</li>
            </ul>
          </>
        ),
        Component: RockCycleLab,
      },
      quiz: [
        {
          q: "What powers melting and metamorphism in the rock cycle?",
          choices: [
            "Earth’s internal heat, left from its formation and from radioactive decay",
            "Sunlight",
            "Ocean tides",
            "Rainfall",
          ],
          answer: 0,
          explain:
            "Heat from inside the Earth melts rock, drives metamorphism and moves plates. The Sun powers the surface half of the cycle.",
        },
        {
          q: "Can a metamorphic rock become a sedimentary rock without melting first?",
          choices: [
            "No — every rock must melt before it can become anything else",
            "Only if it was a limestone",
            "Yes: uplift exposes it, weathering breaks it into sediment, and the sediment is lithified",
            "Only on other planets",
          ],
          answer: 2,
          explain:
            "Melting is only one route. Any rock exposed at the surface can be weathered into sediment, whatever kind it was.",
        },
        {
          q: "What powers weathering and erosion?",
          choices: [
            "Radioactive decay inside the Earth",
            "The Sun, through the weather and the water cycle, together with gravity",
            "The Earth’s magnetic field",
            "Volcanic eruptions alone",
          ],
          answer: 1,
          explain:
            "Sunlight evaporates water that falls as rain; rivers, ice and wind then carry rock downhill under gravity.",
        },
        {
          q: "Why is most sand made of quartz?",
          choices: [
            "Quartz crystallises in rivers",
            "Quartz is the most common mineral in basalt",
            "Waves extract quartz from seawater",
            "Quartz is hard and chemically stable, so it survives the weathering that destroys feldspar and mica",
          ],
          answer: 3,
          explain:
            "Weathering is a filter: soft and reactive minerals break down to clay or dissolve, and tough quartz is left over as sand.",
        },
        {
          q: "Who argued in the 1780s that rocks are endlessly recycled, with “no vestige of a beginning, no prospect of an end”?",
          choices: ["Charles Darwin", "Alfred Wegener", "James Hutton", "Friedrich Mohs"],
          answer: 2,
          explain:
            "James Hutton, often called the founder of modern geology. His reading of Siccar Point showed cycles of deposition, uplift and erosion.",
        },
      ],
    },
  ],
};

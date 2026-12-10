import type { UnitModule } from "./types";
import { CorrelationLab, DecayLab, StratigraphyLab } from "@/strata/components/labs/labs-unit4";

export const unit4: UnitModule = {
  unit: {
    id: "u4",
    num: 4,
    title: "Reading the Record",
    blurb:
      "Rocks keep a diary, written from the bottom up. Learn the rules for putting events in order, the radioactive clocks that put numbers on them, and the fossils that let you match a cliff in Wales to one in New York.",
    track: "advanced",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "stratigraphy",
      unitId: "u4",
      title: "Stratigraphy: Which Came First?",
      subtitle:
        "A cliff face is a history book with the oldest page at the bottom. A handful of simple rules, the first of them worked out in the 1600s, let you read it — even when the book has been folded, torn and had pages ripped out.",
      buildsOn: ["sedimentary-rocks", "the-rock-cycle"],
      Theory: () => (
        <>
          <h2>Relative dating</h2>
          <p>
            Long before anyone could put a number of years on a rock, geologists could say which
            rocks were <strong>older</strong> and which were <strong>younger</strong>. Putting
            events in order without dates is called <em>relative dating</em>, and the study of
            layered rocks and their order is <em>stratigraphy</em> (from the Latin <em>stratum</em>,
            a layer).
          </p>
          <p>
            The first rules were written down in 1669 by Nicolaus Steno, a Danish scientist working
            in Italy. A century later the Scottish geologist James Hutton added more. Together they
            are still the first thing a field geologist uses.
          </p>

          <h2>The principles</h2>
          <table>
            <thead>
              <tr>
                <th>Principle</th>
                <th>What it says</th>
                <th>Why it works</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Superposition</td>
                <td>In a pile of undisturbed layers, the oldest is at the bottom and the youngest at the top.</td>
                <td>Each layer of sediment settles on top of what is already there.</td>
              </tr>
              <tr>
                <td>Original horizontality</td>
                <td>Sediment is laid down in roughly flat layers.</td>
                <td>Gravity spreads loose grains out on the floor of a sea, lake or river. Tilted or folded layers were moved <em>after</em> they formed.</td>
              </tr>
              <tr>
                <td>Lateral continuity</td>
                <td>A layer carries on sideways until it thins out or meets the edge of its basin.</td>
                <td>The same layer on two sides of a valley was once continuous; the river cut through it later.</td>
              </tr>
              <tr>
                <td>Cross-cutting relationships</td>
                <td>Anything that cuts through a rock — a fault, a dyke, an erosion surface — is younger than the rock it cuts.</td>
                <td>You cannot break or cut something that does not yet exist.</td>
              </tr>
              <tr>
                <td>Inclusions</td>
                <td>Pieces of one rock inside another are older than the rock that holds them.</td>
                <td>The pebbles in a conglomerate had to exist before they were rolled into it.</td>
              </tr>
            </tbody>
          </table>
          <p>
            There is a second clue to cross-cutting: when hot magma pushes into cold rock it bakes
            a narrow rim around itself, called a <em>contact aureole</em> (you met it as contact
            metamorphism). A baked rim shows the igneous rock came later. If instead a layer of
            sediment lies on an igneous rock with no baked rim, and contains pebbles of it, the
            igneous rock was there first and was worn down before the sediment arrived.
          </p>

          <h2>Unconformities: missing pages</h2>
          <p>
            Rock is not laid down continuously. Sea level falls, land is lifted up, and for
            millions of years the surface is eroded instead of buried. When sediment finally covers
            it again, the erosion surface is left between the two piles as a gap in the record —
            an <strong>unconformity</strong>.
          </p>
          <ul>
            <li>
              <strong>Angular unconformity</strong> — tilted or folded layers below, flat layers
              above. The lower rocks were laid down, tilted, uplifted and eroded before the upper
              ones were deposited.
            </li>
            <li>
              <strong>Nonconformity</strong> — sedimentary rock lying on eroded igneous or
              metamorphic rock.
            </li>
            <li>
              <strong>Disconformity</strong> — parallel layers above and below, with an uneven
              erosion surface between them. Easy to miss; often only fossils show how much time is
              missing.
            </li>
          </ul>
          <div className="callout note">
            <span className="co-title">Siccar Point</span>
            <p>
              In 1788 Hutton took two friends by boat to Siccar Point on the Scottish coast. There,
              nearly vertical grey layers of sandstone are overlain by gently sloping red sandstone.
              Hutton saw what that meant: the grey rock had been laid down flat on a sea floor,
              buried, turned on its end, lifted up and eroded flat — and only then had the red
              layers been deposited on top. Each step needed an immense time. One of his friends
              wrote that “the mind seemed to grow giddy by looking so far into the abyss of time.”
            </p>
          </div>

          <h2>Putting it together</h2>
          <p>
            To read a cross-section, start at the bottom with the oldest layer you can find, then
            ask of every feature: <em>what does it cut, and what cuts it?</em> Each answer puts
            two events in order. Chain enough of them together and the whole history falls out.
            Faults and dykes usually decide the hardest cases: a dyke that cuts layer D but stops
            beneath layer E must be younger than D and older than E.
          </p>
          <p>
            What these rules cannot do is say <em>how long ago</em> anything happened, or how much
            time an unconformity represents. For that you need a clock — the next lesson.
          </p>
        </>
      ),
      lab: {
        title: "Read the Cliff",
        intro: (
          <>
            <p>
              Two cliff faces seen side-on. Every lettered feature is one event: a layer being laid
              down, a fault breaking the rock, magma pushing in, or erosion planing the top off. Pick
              the events one at a time, oldest first, then check. If you slip, the lab names the
              principle you missed. (The sections are drawn schematically; real outcrops are rarely
              this tidy.)
            </p>
            <ul>
              <li>In cliff 1, where does the fault stop? What does that tell you about the fault and the erosion surface?</li>
              <li>Where does the dark dyke stop, and which layers does it cut?</li>
              <li>In cliff 2, look closely at the pebbles in the conglomerate. Which rock are some of them made of?</li>
            </ul>
          </>
        ),
        Component: StratigraphyLab,
      },
      quiz: [
        {
          q: "A dyke cuts through layers A, B and C but is covered by layer D. What can you say about its age?",
          choices: [
            "It is older than A",
            "It is younger than D",
            "It is the same age as B",
            "It is younger than C but older than D",
          ],
          answer: 3,
          explain:
            "Cross-cutting: the dyke must be younger than every layer it cuts. Layer D lies on top of it uncut, so D came afterwards.",
        },
        {
          q: "Layers of sandstone are found standing almost vertical. Which principle tells you they were moved after they formed?",
          choices: ["Superposition", "Original horizontality", "Inclusions", "Lateral continuity"],
          answer: 1,
          explain:
            "Sediment settles in roughly flat layers. Steep layers were tilted later — by folding or faulting.",
        },
        {
          q: "A conglomerate contains pebbles of granite. What does this tell you?",
          choices: [
            "The granite is older than the conglomerate",
            "The granite intruded into the conglomerate",
            "The two rocks formed at the same time",
            "The conglomerate is older than the granite",
          ],
          answer: 0,
          explain:
            "Inclusions: the granite had to exist — and be exposed and broken up by erosion — before its pebbles could be rolled into the conglomerate.",
        },
        {
          q: "What is an angular unconformity?",
          choices: [
            "A fault that runs at an angle through the layers",
            "A layer that thins out sideways",
            "An erosion surface with tilted layers below and flatter layers above it",
            "A dyke that cuts layers at an angle",
          ],
          answer: 2,
          explain:
            "The lower layers were deposited, tilted and eroded before the upper ones were laid down — a gap in the record that can span millions of years.",
        },
        {
          q: "Which of these can the principles of relative dating NOT tell you?",
          choices: [
            "Which of two layers is older",
            "Whether a fault came before or after a dyke that crosses it",
            "Whether a layer was tilted after it formed",
            "How many years ago a layer was deposited",
          ],
          answer: 3,
          explain:
            "Relative dating puts events in order, but gives no numbers. Ages in years need radiometric dating.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "radiometric-dating",
      unitId: "u4",
      title: "Radiometric Dating: Clocks in the Rocks",
      subtitle:
        "No single atom knows when it will decay. A crystal holding a billion of them keeps better time than any watch — and has been keeping it since the day it formed.",
      buildsOn: ["stratigraphy", "deep-time"],
      seeAlso: [
        {
          course: "vector",
          slug: "half-life",
          label: { en: "Vector: half-life and the physics of decay", de: "Vector: Halbwertszeit und die Physik des Zerfalls" },
        },
      ],
      Theory: () => (
        <>
          <h2>Unstable atoms</h2>
          <p>
            Most atoms are stable and stay the same for ever. Some are not: their nucleus has an
            awkward mix of protons and neutrons, and sooner or later it changes, giving off
            radiation and turning into an atom of a different element. The original atom is the
            <strong> parent</strong>; what it becomes is the <strong>daughter</strong>. Uranium-238,
            through a chain of short-lived steps, ends up as lead-206. Potassium-40 becomes
            argon-40. Carbon-14 becomes nitrogen-14.
          </p>
          <p>
            Nobody can say when one particular atom will decay. But in a large number of atoms,
            the same <em>fraction</em> decays in each stretch of time, as reliably as a coin lands
            heads half the time over a million throws. The time it takes for half of the parent
            atoms to decay is the <strong>half-life</strong>. It does not depend on temperature,
            pressure or chemistry — which is what makes it a clock.
          </p>

          <h2>Halving, again and again</h2>
          <p>
            After one half-life, ½ of the parent is left; after two, ¼; after three, ⅛. Every
            parent atom that disappears becomes a daughter atom, so the daughters pile up as the
            parents run down.
          </p>
          <table>
            <thead>
              <tr>
                <th>Half-lives passed</th>
                <th>Parent left</th>
                <th>Daughter formed</th>
                <th>Daughter : parent</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>0</td><td>100 %</td><td>0 %</td><td>0</td></tr>
              <tr><td>1</td><td>50 %</td><td>50 %</td><td>1</td></tr>
              <tr><td>2</td><td>25 %</td><td>75 %</td><td>3</td></tr>
              <tr><td>3</td><td>12.5 %</td><td>87.5 %</td><td>7</td></tr>
              <tr><td>4</td><td>6.25 %</td><td>93.75 %</td><td>15</td></tr>
            </tbody>
          </table>
          <div className="formula">
            age = half-life × log₂(1 + D/P)
            <span className="note">D/P is the ratio of daughter atoms to parent atoms. For D/P = 1, 3, 7, 15 the age is 1, 2, 3, 4 half-lives.</span>
          </div>

          <h2>Starting the clock</h2>
          <p>
            A radiometric date measures the time since the clock was <em>set to zero</em>. For a
            mineral that crystallises from magma, the clock starts when the crystal forms. Zircon is
            the favourite: as it grows it takes uranium into its crystal lattice but almost no lead,
            so every atom of lead found inside it later was made by decay there. Zircon is also so
            tough that it survives weathering, metamorphism and even being melted around.
          </p>
          <p>The method works only if a few conditions hold, and geologists test each one:</p>
          <ul>
            <li>the sample started with no daughter atoms, or with an amount that can be measured and subtracted;</li>
            <li>no parent or daughter has leaked in or out since — the mineral stayed a <em>closed system</em>;</li>
            <li>the half-life is known accurately (they are measured in the lab to a fraction of a percent).</li>
          </ul>
          <p>
            Dating the same rock with two different clocks — uranium-238 → lead-206 and
            uranium-235 → lead-207 in the same zircon — is a built-in check: if both give the same
            age, the crystal has stayed closed.
          </p>

          <h2>Choosing the right clock</h2>
          <table>
            <thead>
              <tr>
                <th>Parent → daughter</th>
                <th>Half-life</th>
                <th>Useful for</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>carbon-14 → nitrogen-14</td><td>5,730 years</td><td>wood, bone, charcoal, shells up to about 50,000 years old</td></tr>
              <tr><td>potassium-40 → argon-40</td><td>1.25 billion years</td><td>volcanic rocks and ash, from thousands to billions of years</td></tr>
              <tr><td>uranium-235 → lead-207</td><td>704 million years</td><td>zircon, millions to billions of years</td></tr>
              <tr><td>uranium-238 → lead-206</td><td>4.47 billion years</td><td>zircon; the oldest rocks and meteorites</td></tr>
            </tbody>
          </table>
          <p>
            A clock is useful for ages from a small fraction of its half-life up to about ten
            half-lives. Too young, and almost no daughter has formed; too old, and almost no parent
            is left to measure. That is why carbon-14 is useless for dinosaurs: after 66 million
            years — more than 11,000 half-lives — not one atom of the original carbon-14 remains.
          </p>
          <div className="callout note">
            <span className="co-title">Carbon-14 is different</span>
            <p>
              Carbon-14 is made in the atmosphere and taken up by every living thing, so plants and
              animals all hold the same tiny share of it while alive. When they die the intake stops
              and the share falls. A lab cannot count the nitrogen-14 daughters — nitrogen is
              four-fifths of the air — so it compares the carbon-14 left with the share in living
              things, and calibrates the result against tree rings.
            </p>
          </div>

          <h2>Which rocks can be dated?</h2>
          <p>
            Igneous rocks are ideal: their crystals start their clocks as they form. A sedimentary
            rock is a mixture of grains from older rocks, so its zircons date the rocks they were
            eroded <em>from</em>, not the moment the sand was laid down. Geologists get around this
            by dating volcanic ash beds or lava flows above and below a sedimentary layer, which
            brackets its age. This is how the stratigraphic order of the last lesson got its
            numbers — and how we know Earth is about 4.54 billion years old.
          </p>
        </>
      ),
      lab: {
        title: "The Decay Clock",
        intro: (
          <>
            <p>
              400 radioactive atoms. Each one decays at a random moment, but watch the share that is
              left after each half-life. Choose a clock, run time forward, and read the age from the
              ratio of daughter to parent atoms. Then date a mystery sample from the atoms alone.
              (A real crystal holds billions of atoms, so its curve is far smoother than this one.
              And for carbon-14 the lab counts the nitrogen-14 daughters for you, which a real lab
              cannot do — see the theory.)
            </p>
            <ul>
              <li>Stop at exactly one half-life. Is it exactly 200 parents and 200 daughters? Why not?</li>
              <li>Read D/P at two and at three half-lives. Do they match the table in the theory?</li>
              <li>Date a mystery sample with uranium-238, then switch to carbon-14. Why does the same ratio give such a different age?</li>
            </ul>
          </>
        ),
        Component: DecayLab,
      },
      problems: [
        {
          prompt: "A piece of charcoal from an ancient campfire has 25% of the carbon-14 that living wood contains. The half-life of carbon-14 is 5,730 years. How old is the charcoal, in years?",
          answer: 11460,
          unit: "years",
          hint: "How many halvings take you from 100% to 25%?",
          explain: "100% → 50% → 25% is two half-lives: 2 × 5,730 = 11,460 years.",
        },
        {
          prompt: "A zircon crystal contains equal numbers of uranium-238 atoms and the lead-206 atoms they produced. The half-life of uranium-238 is 4,470 million years. How old is the zircon, in millions of years?",
          answer: 4470,
          unit: "million years",
          hint: "D/P = 1. How many half-lives is that?",
          explain: "Equal numbers of parent and daughter means half the parent has decayed: exactly one half-life, 4,470 million years — nearly the age of the Earth.",
        },
        {
          prompt: "What percentage of the parent atoms is left after three half-lives?",
          answer: 12.5,
          unit: "%",
          hint: "Halve 100% three times.",
          explain: "100 → 50 → 25 → 12.5%.",
        },
        {
          prompt: "In a zircon, there are three atoms of lead-207 for every atom of uranium-235 left. The half-life of uranium-235 is 704 million years. How old is the zircon, in millions of years?",
          answer: 1408,
          unit: "million years",
          hint: "D/P = 3. Use the table: which row has a daughter-to-parent ratio of 3?",
          explain: "D/P = 3 means ¼ of the parent is left: two half-lives, 2 × 704 = 1,408 million years.",
        },
      ],
      quiz: [
        {
          q: "What is a half-life?",
          choices: [
            "The time it takes for half of the parent atoms in a sample to decay",
            "Half the time it takes for all the atoms in a sample to decay",
            "The age at which a rock is half as hard as when it formed",
            "The time it takes one atom to decay halfway",
          ],
          answer: 0,
          explain: "Decay is random for each atom, but half of a large sample decays in each half-life, whatever its size.",
        },
        {
          q: "Why can't carbon-14 date a dinosaur bone?",
          choices: [
            "Dinosaurs did not contain carbon",
            "Bones are too hard for carbon-14 to enter",
            "Its half-life is far too short: after 66 million years no carbon-14 would remain",
            "Carbon-14 decays faster in old rock",
          ],
          answer: 2,
          explain: "Carbon-14 is useful to about 50,000 years. For older material, geologists date volcanic layers above and below with long-lived clocks.",
        },
        {
          q: "A mineral has a daughter-to-parent ratio of 7. How many half-lives have passed?",
          choices: ["7", "3", "2", "3.5"],
          answer: 1,
          explain: "After three half-lives ⅛ of the parent is left and ⅞ has become daughter: 7 daughters for every parent.",
        },
        {
          q: "Why is zircon such a good mineral for uranium–lead dating?",
          choices: [
            "It forms only in sedimentary rocks",
            "It contains no uranium",
            "It is soft, so it is easy to dissolve",
            "It takes in uranium but almost no lead as it grows, and it is very tough",
          ],
          answer: 3,
          explain: "So any lead inside it was made there by decay — and the crystal survives what destroys most minerals.",
        },
        {
          q: "Why is it usually not possible to date the moment a sandstone was deposited by dating its sand grains?",
          choices: [
            "The grains are older than the sandstone: they were eroded from older rocks",
            "Sandstone contains no radioactive atoms at all",
            "Water resets every radioactive clock",
            "Sand grains decay too fast to measure",
          ],
          answer: 0,
          explain: "The grains' clocks started when they crystallised in their parent rocks. Volcanic ash layers above and below the sandstone bracket its age.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "fossils-and-correlation",
      unitId: "u4",
      title: "Fossils and Correlation: Matching the Pages",
      subtitle:
        "A canal engineer noticed that each layer of rock held its own set of fossils, in the same order everywhere. That one observation let geologists match rocks across a country — and then across oceans.",
      buildsOn: ["stratigraphy", "sedimentary-rocks"],
      seeAlso: [
        {
          course: "helix",
          slug: "evidence",
          label: { en: "Helix: the fossil record as evidence for evolution", de: "Helix: der Fossilbericht als Beleg für die Evolution" },
        },
      ],
      Theory: () => (
        <>
          <h2>What becomes a fossil</h2>
          <p>
            A fossil is any trace of ancient life preserved in rock: a shell, a bone, a leaf, a
            footprint, a burrow. Most living things rot away or are eaten. The best chance of
            becoming a fossil goes to hard remains — shells, bones, teeth — buried quickly in fine
            sediment, away from oxygen and scavengers. That is why the record is full of sea
            creatures with shells and nearly empty of jellyfish and worms.
          </p>
          <p>
            Fossilisation takes many forms. Minerals from groundwater can fill the pores of a bone
            or replace a shell grain by grain. A shell can dissolve and leave a hollow{" "}
            <em>mould</em>, which later fills to make a <em>cast</em>. Leaves leave thin films of
            carbon. Trace fossils — tracks and burrows — record behaviour rather than bodies.
          </p>

          <h2>Faunal succession</h2>
          <p>
            In the 1790s William Smith, an English surveyor digging canals, noticed that each layer
            of rock contained its own characteristic set of fossils, and that the sets always came
            in the same order, from bottom to top, wherever he went. A layer could change from
            sandstone to limestone across the country, but its fossils stayed the same. In 1815 he
            used this to publish the first geological map of a whole country.
          </p>
          <p>
            This is the <strong>principle of faunal succession</strong>: fossil species appear in
            the rock record, last for a while, and disappear, in a definite order that never
            repeats. We now know why — species evolve and go extinct, and an extinct species never
            comes back. But the principle was discovered, and worked, before Darwin explained it.
          </p>

          <h2>Index fossils</h2>
          <p>
            Some fossils are much more useful for telling time than others. A good{" "}
            <strong>index fossil</strong> is:
          </p>
          <ul>
            <li><strong>short-lived</strong> — the species existed for only a million years or so, so it pins a layer to a narrow slice of time;</li>
            <li><strong>widespread</strong> — it lived across a large area, ideally floating or swimming in the open sea, so it is found in many places;</li>
            <li><strong>common</strong> and <strong>easy to recognise</strong>.</li>
          </ul>
          <p>
            Ammonites — coiled relatives of squid — are the classic example. They evolved fast,
            swam in seas all over the world, and each species has its own pattern of ribs and coils.
            In the Jurassic, individual ammonite zones can last less than a million years.
            Graptolites, small colonial animals that drifted in Ordovician and Silurian seas, play
            the same role for older rocks, and trilobites for the Cambrian. A brachiopod genus that
            lasted 100 million years, by contrast, is almost useless for telling time.
          </p>

          <h2>Correlation</h2>
          <p>
            <strong>Correlation</strong> means working out which layers in one place are the same
            age as layers in another. There are two kinds of evidence:
          </p>
          <ul>
            <li>
              <strong>Rock type</strong> — the same distinctive layer seen on both sides of a valley.
              This works over short distances, but rock types change sideways: at the same moment,
              sand settles near the shore while mud settles further out, and lime forms on a reef.
            </li>
            <li>
              <strong>Time markers</strong> — fossils, and layers made in a geological instant, such
              as a <em>volcanic ash bed</em> that fell over a huge area in a few days. These match
              rocks of the same age even when the rock types differ.
            </li>
          </ul>
          <p>
            Correlation also reveals gaps. If one column has an ammonite zone that another lacks,
            either that time left no rock in the second place, or its rock was eroded away — an
            unconformity.
          </p>
          <div className="callout note">
            <span className="co-title">From order to calendar</span>
            <p>
              Correlation built the <em>geological time scale</em>: the eras and periods — Cambrian,
              Jurassic, Cretaceous — are defined by their fossils, and were named long before anyone
              knew their ages. Radiometric dates of ash beds within the sequence later added the
              numbers: the Jurassic, for example, ran from about 201 to 143 million years ago.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Correlate the Columns",
        intro: (
          <>
            <p>
              Three cliffs, tens of kilometres apart. The rock types change from place to place —
              but the fossils follow the same order everywhere. The chart on the right shows when
              each fossil lived. Click a bed in cliff 2 or 3, then the bed of the same age in the
              reference cliff, to draw a tie line. (The fossils and their ranges are simplified:
              each picture stands for one short-lived species.)
            </p>
            <ul>
              <li>Which fossil is no help at all for matching, and why?</li>
              <li>Two beds of the same age are made of different rock. Find a pair.</li>
              <li>Cliff 2 is missing one time slice. Which one — and what could have happened?</li>
            </ul>
          </>
        ),
        Component: CorrelationLab,
      },
      quiz: [
        {
          q: "What does the principle of faunal succession say?",
          choices: [
            "Fossils are always found in limestone",
            "Fossil species appear and disappear in the rock record in a definite order that does not repeat",
            "The oldest fossils are always the largest",
            "Every layer contains the same fossils",
          ],
          answer: 1,
          explain: "William Smith found the same order of fossils everywhere he looked. Evolution and extinction explain why.",
        },
        {
          q: "Which of these would make the best index fossil?",
          choices: [
            "A clam that lived for 200 million years in one small lake",
            "A rare snail found in a single cave",
            "A common, easily recognised, free-swimming species that lived worldwide for about one million years",
            "A tree that lived on every continent for 300 million years",
          ],
          answer: 2,
          explain: "Short-lived pins down the time; widespread and common means you can find it in many places.",
        },
        {
          q: "In one cliff a layer is sandstone; 50 km away a layer with the same ammonites is shale. What is the best explanation?",
          choices: [
            "The ammonites were washed into the wrong layer",
            "The two layers cannot be the same age",
            "The shale is much older than the sandstone",
            "The layers formed at the same time in different settings — sand near the shore, mud further out",
          ],
          answer: 3,
          explain: "Rock type depends on where sediment settled; fossils record when. That is why fossils beat rock type for long-distance correlation.",
        },
        {
          q: "Why is a volcanic ash bed especially useful for correlation?",
          choices: [
            "It falls over a wide area in a geological instant, so it marks the same moment everywhere",
            "Ash is always full of fossils",
            "Ash beds are always the oldest layer in a column",
            "Ash does not weather",
          ],
          answer: 0,
          explain: "An ash bed is a time line across the landscape — and its crystals can often be dated radiometrically.",
        },
        {
          q: "One column contains an ammonite zone that a nearby column is missing. What does that most likely show?",
          choices: [
            "The fossils in the second column are fakes",
            "A gap in the second column: no rock was laid down then, or it was later eroded",
            "The ammonites lived for longer in the first place",
            "The first column is upside down",
          ],
          answer: 1,
          explain: "Missing zones reveal unconformities — time with no record in that spot.",
        },
      ],
    },
  ],
};

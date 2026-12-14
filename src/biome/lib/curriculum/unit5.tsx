import type { UnitModule } from "./types";
import { IslandLab, MimicryLab, TreeLab } from "@/biome/components/labs/labs-unit5";

export const unit5: UnitModule = {
  unit: {
    id: "u5",
    num: 5,
    title: "The Tree of Life",
    blurb:
      "Every species is a twig on one branching tree. Learn to read such a tree without the usual mistakes, see how species shape each other's evolution, and find out why islands are evolution's natural experiments.",
    track: "advanced",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "reading-trees",
      unitId: "u5",
      title: "Reading Family Trees",
      subtitle:
        "A phylogenetic tree is a diagram of who shares an ancestor with whom. It is easy to draw and remarkably easy to misread. Learn what the branch points mean, and how such trees are worked out.",
      buildsOn: ["reading-the-evidence", "speciation"],
      seeAlso: [
        { course: "strata", slug: "deep-time", label: { en: "Strata: Deep Time", de: "Strata: Die Tiefenzeit" } },
      ],
      Theory: () => (
        <>
          <h2>What a tree shows</h2>
          <p>
            A <strong>phylogenetic tree</strong> (family tree) is a hypothesis about descent. Its
            parts have plain meanings:
          </p>
          <ul>
            <li>The <strong>tips</strong> are the species or groups being compared, usually living ones.</li>
            <li>
              Each <strong>node</strong> (branch point) stands for a population that split in two: the
              last common ancestor of everything that grows out of it.
            </li>
            <li>The <strong>root</strong> is the common ancestor of all the tips on the tree.</li>
            <li>
              Two branches that come from the same node are <strong>sister groups</strong>: each
              other&rsquo;s closest relatives.
            </li>
          </ul>
          <p>
            Relatedness means one thing only: how recently two tips last shared an ancestor. A trout
            and a human share an ancestor about 430 million years back, a frog and a human one about
            350 million years back. So frogs are more closely related to humans than to trout, whatever
            they look like.
          </p>

          <h2>Three ways to misread a tree</h2>
          <div className="callout warn">
            <span className="co-title">Common mistakes</span>
            <p>
              <strong>Reading along the tips.</strong> The order of the tips down the page carries no
              information. Every node can be rotated like a mobile hanging from the ceiling without
              changing the tree. Two tips drawn side by side need not be close relatives. Only the
              pattern of branching counts.
            </p>
            <p>
              <strong>Seeing a ladder of progress.</strong> No living species is &ldquo;lower&rdquo; or
              &ldquo;more primitive&rdquo; than another. A lamprey is not an ancestor of a trout; both
              are living species with exactly as much evolution behind them as you have. A lineage that
              branched off early has not stopped evolving since.
            </p>
            <p>
              <strong>Taking a tip for an ancestor.</strong> Ancestors sit at the nodes, and they are
              usually unknown and extinct. Humans do not descend from chimpanzees: the two tips share
              a node.
            </p>
          </div>

          <h2>Clades</h2>
          <p>
            A <strong>clade</strong> is an ancestor together with <em>all</em> of its descendants: one
            whole branch, cut from the tree with a single snip. Mammals are a clade, and so are birds
            and insects. Modern classification tries to name only clades.
          </p>
          <p>
            Some familiar groups fail the test. Crocodiles share a more recent ancestor with birds than
            with lizards, so &ldquo;reptiles&rdquo; is a clade only if birds are counted in. In the
            same way a lungfish is more closely related to you than to a trout, so &ldquo;fish&rdquo; is
            not a clade unless all the land vertebrates are included. Such groups are still useful in
            everyday language. They describe a way of life, and they do not mark a branch of the tree.
          </p>

          <h2>How trees are built</h2>
          <p>
            Similarity alone is not enough, because similarity has two sources that mislead.
            Convergence makes unrelated species alike, as with sharks and dolphins. And features
            inherited from far back are shared by many groups, so they say nothing about the branching
            within them: having a backbone does not tell you whether a mouse is closer to a lizard or
            to a frog.
          </p>
          <p>
            What does count are <strong>shared derived characters</strong>: novelties that arose in one
            ancestor and were passed to all its descendants. Hair marks the mammals. An egg with an
            amnion, a membrane that lets it develop on land, marks the group of reptiles, birds and
            mammals. To decide which state of a character is the new one, a more distant relative, the
            <strong> outgroup</strong>, is compared.
          </p>
          <p>
            Among the possible trees, the one preferred is that which needs the fewest evolutionary
            changes to explain the characters. This is the principle of <strong>parsimony</strong>. A
            tree that makes hair arise once is a better hypothesis than one in which it arose three
            times. Today most trees are computed from DNA sequences with thousands of positions and
            statistical models of how sequences change, but the logic is the same.
          </p>

          <h2>Trees are hypotheses, and some have changed</h2>
          <p>
            A tree is revised when better data arrive. DNA showed in the 1990s that whales belong
            among the even-toed hoofed mammals and that their closest living relatives are the
            hippopotamuses, which few anatomists had suspected. Fossils of early whales with the
            characteristic ankle bone of that group, found in Pakistan in 2001, then agreed with the
            molecules. Parts of the tree where branchings followed each other quickly are still
            disputed. The broad outline has been stable for decades.
          </p>
          <div className="callout note">
            <span className="co-title">Tree or web?</span>
            <p>
              A tree assumes that lineages split and never join. That is a good approximation for
              animals. Bacteria often pass genes directly from one lineage to another, plants form new
              species by hybridisation, and our own genome carries a few per cent of Neanderthal DNA.
              In those regions the tree of life looks more like a net.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Build a Tree, Compare Two",
        intro: (
          <>
            <p>
              Two tasks. In <em>Build the tree</em>, five vertebrates are arranged as a ladder-shaped
              tree, and a table shows four characters. Tap a species (or choose it in the list) and
              move it to an earlier or later branch. For each character the lab counts how many changes
              your tree needs; the best tree needs the fewest in total. In <em>Same tree or not?</em>
              you see two drawings and decide whether they show the same relationships. Some differ
              only by rotated nodes, others in their clades.
            </p>
            <ul>
              <li>Shuffle the tree and find the arrangement that needs only four changes. Which character marks which clade?</li>
              <li>Put the mouse on the first branch. How many times must each character now arise or be lost?</li>
              <li>In the comparison task, work through ten pairs. Which drawings fooled you, and why?</li>
            </ul>
          </>
        ),
        Component: TreeLab,
      },
      quiz: [
        {
          q: "What does a node (branch point) in a phylogenetic tree stand for?",
          choices: [
            "The last common ancestor of the lineages that branch from it",
            "The most highly developed of the species that follow it on the tree",
            "A living species from which the others descend",
            "The place where two species merged into one",
          ],
          answer: 0,
          explain:
            "A node marks a population that split. Everything growing out of it shares that ancestor, which is usually extinct and unknown.",
        },
        {
          q: "Two drawings of a tree differ only in that some nodes have been rotated, so the tips appear in a different order. What follows?",
          choices: [
            "The drawings show different relationships",
            "The drawing with the human at the top is the correct one",
            "Both show the same relationships; tip order carries no information",
            "Neither can be read until the tips have been put in alphabetical order",
          ],
          answer: 2,
          explain:
            "Branches can swing round any node like a mobile. Only who shares which node with whom is information.",
        },
        {
          q: "Which of these groups is a clade?",
          choices: [
            "All animals that can fly",
            "Mammals: one ancestor and all its descendants",
            "Fish, but leaving out all of the land vertebrates",
            "Reptiles, without the birds",
          ],
          answer: 1,
          explain:
            "A clade includes every descendant of its ancestor. Fliers arose several times; fish without tetrapods and reptiles without birds each leave out part of the branch.",
        },
        {
          q: "Sharks and dolphins have a similar body shape. Why is this a poor guide to their relationship?",
          choices: [
            "Because body shape is not inherited",
            "Because sharks have existed for far longer than dolphins have been around",
            "Because dolphins descend from sharks",
            "Because the shape arose independently in both, through convergence",
          ],
          answer: 3,
          explain:
            "Fast swimming selects for the same streamlined form. Shared derived characters such as hair, milk and lungs place dolphins among the mammals.",
        },
        {
          q: "What does the principle of parsimony recommend when choosing between trees?",
          choices: [
            "The tree in which humans branch off last of all species",
            "The tree that needs the fewest evolutionary changes",
            "The tree with the fewest species on it",
            "The tree that was proposed first",
          ],
          answer: 1,
          explain:
            "Each change is an extra assumption. A tree on which a complex feature such as hair arises once is preferred to one on which it must arise several times.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "coevolution",
      unitId: "u5",
      title: "Coevolution: Evolving in Step",
      subtitle:
        "For most species the important part of the environment is other species, and they evolve too. Follow arms races, partnerships and deceptions in which each side shapes the other.",
      buildsOn: ["selection-in-action", "living-together"],
      Theory: () => (
        <>
          <h2>When the environment answers back</h2>
          <p>
            A plant adapting to drought does not change the climate. But a plant that evolves a poison
            against caterpillars changes the conditions for the caterpillars, which may evolve a
            tolerance, which changes the conditions for the plant. When two species each exert
            selection on the other, so that each one&rsquo;s evolution is partly a response to the
            other&rsquo;s, biologists speak of <strong>coevolution</strong>.
          </p>

          <h2>Partners: flower and pollinator</h2>
          <p>
            In 1862 Charles Darwin was sent an orchid from Madagascar, <em>Angraecum sesquipedale</em>,
            whose nectar lies at the bottom of a spur about 30 cm long. He predicted that the island
            must have a moth with a tongue of that length, and was ridiculed for it. A hawkmoth with
            such a tongue was described from Madagascar in 1903, and in the 1990s it was finally
            observed visiting the orchid.
          </p>
          <p>
            The reasoning behind the prediction is coevolutionary. A flower whose spur is a little
            longer than the moth&rsquo;s tongue forces the moth to press in deeply, so pollen sticks
            to it. A moth with a longer tongue reaches more nectar. Each selects for greater length in
            the other. Figs and their fig wasps have gone further: each of the more than 750 fig species
            is pollinated by one or a few wasp species that can breed nowhere else.
          </p>

          <h2>Opponents: the arms race</h2>
          <p>
            Between predator and prey, or host and parasite, an improvement on one side is a worsening
            for the other, and selection responds. The rough-skinned newt of western North America
            carries tetrodotoxin in its skin, in some populations enough to kill several adult humans.
            Its one important predator, the common garter snake, has evolved resistance through changes
            in the sodium channels of its nerves. Where the newts are most poisonous the snakes are
            most resistant, and the resistant snakes pay for it by crawling more slowly.
          </p>
          <p>
            Such a contest need not have a winner. The biologist Leigh Van Valen named this the
            <strong> Red Queen</strong> effect in 1973, after the queen in <em>Through the
            Looking-Glass</em> who tells Alice that it takes all the running you can do to stay in the
            same place.
          </p>
          <p>
            Host and parasite can also settle into a moderated state. The myxoma virus, released in
            Australia in 1950 to control rabbits, at first killed more than 99 % of infected animals.
            Within a few years less deadly strains predominated, since a virus that kills its host in
            days has less time to be passed on by mosquitoes, and the rabbits had become more
            resistant. Both sides had evolved.
          </p>

          <h2>Warning colours</h2>
          <p>
            Animals that are poisonous, foul-tasting or able to sting are often conspicuous: wasps,
            fire salamanders, poison frogs. The colouring works because predators learn. A bird that
            has once had a mouthful of wasp avoids yellow and black afterwards. The signal protects
            only when enough predators have had the bad experience, and that fact produces two kinds of
            mimicry.
          </p>
          <ul>
            <li>
              <strong>Batesian mimicry</strong>, described by Henry Walter Bates from Amazonian
              butterflies in 1862: a harmless species copies the warning pattern of a protected one.
              Hoverflies look like wasps and have no sting. The mimic profits at the model&rsquo;s
              expense, because each harmless prey that a bird eats teaches it that the pattern is safe.
              Batesian mimicry therefore works best while mimics are rare compared with models, and the
              model is under selection to look different from its mimic.
            </li>
            <li>
              <strong>Müllerian mimicry</strong>, explained by Fritz Müller in 1878: several protected
              species share one warning pattern. Each bird has to learn only one pattern, so the cost
              of teaching the predators is spread over more individuals, and all benefit. The
              <em> Heliconius</em> butterflies of South America form such rings of look-alikes, and
              so do many wasps and bees.
            </li>
          </ul>
          <p>
            The two are ends of a scale. The North American viceroy butterfly was the textbook Batesian
            mimic of the distasteful monarch for a century, until feeding experiments published in 1991
            showed that birds find the viceroy itself unpalatable.
          </p>

          <h2>Deceivers</h2>
          <p>
            The common cuckoo lays its eggs in the nests of small songbirds. Hosts that recognise and
            throw out a strange egg rear more of their own young, so there is selection for
            discrimination; cuckoos whose eggs match the host&rsquo;s better succeed more often. Female
            cuckoos belong to host-specific lines whose eggs imitate those of their host, speckled
            brown for meadow pipits and plain blue for redstarts.
          </p>
          <div className="callout note">
            <span className="co-title">Not every good fit is coevolution</span>
            <p>
              Coevolution requires that <em>both</em> partners have changed in response to each other.
              A bird that eats a fruit may simply be using what was there. To show coevolution,
              researchers look for matching variation from place to place, as with newts and snakes, or
              for family trees of hosts and parasites that branch in parallel.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Who Pays for the Lesson?",
        intro: (
          <>
            <p>
              Twenty birds meet prey with a warning pattern three times a day. Each bird has its own
              tendency to attack, which starts high, drops after a bad-tasting meal, rises after a good
              one and slowly recovers as the bird forgets. In the Batesian setting a share of the
              patterned prey is harmless. In the Müllerian setting two distasteful species share the
              pattern, and the lab compares the losses per individual with those of a species that has
              to teach the birds on its own. The learning rates are invented; the pattern of the
              results is the point.
            </p>
            <ul>
              <li>With no mimics, how well does the pattern protect after forty days?</li>
              <li>Raise the share of mimics step by step. At what share does the protection collapse?</li>
              <li>Make the model less distasteful. How many mimics can it now carry?</li>
              <li>Switch to Müllerian mimicry. What does a rare species gain by sharing the pattern of a common one, and what does the common one gain?</li>
            </ul>
          </>
        ),
        Component: MimicryLab,
      },
      quiz: [
        {
          q: "When do biologists speak of coevolution?",
          choices: [
            "When two species live in the same habitat",
            "When one species adapts to the climate of the region it lives in",
            "When two species happen to look alike",
            "When two species each cause evolutionary change in the other",
          ],
          answer: 3,
          explain:
            "The change must be mutual. Each species is part of the other's environment, and each responds to the other's adaptations.",
        },
        {
          q: "Darwin predicted a moth with a tongue about 30 cm long from an orchid alone. What was his reasoning?",
          choices: [
            "A spur that long is only maintained if a pollinator that can reach the nectar exists",
            "Orchids of Madagascar are pollinated by the wind",
            "Moths always have tongues as long as their bodies",
            "The orchid would lengthen its spur to keep all insects out",
          ],
          answer: 0,
          explain:
            "The flower depends on a pollinator and the spur holds the reward. Such a structure makes sense only together with an animal fitted to it. The moth was found decades later.",
        },
        {
          q: "A harmless hoverfly looks like a wasp. What kind of mimicry is this?",
          choices: [
            "Müllerian mimicry",
            "Batesian mimicry",
            "Camouflage",
            "Convergence without any benefit",
          ],
          answer: 1,
          explain:
            "The hoverfly has no defence of its own and borrows the reputation of the wasp. That is Batesian mimicry.",
        },
        {
          q: "Why does Batesian mimicry work less well when the mimics become very common?",
          choices: [
            "Because the mimics then compete with the models for the same food and shelter",
            "Because common species always attract more predators",
            "Because predators then often find the pattern harmless and keep attacking it",
            "Because the mimics lose their colours when crowded",
          ],
          answer: 2,
          explain:
            "The pattern protects through bad experiences. If most meals behind the pattern are good, predators learn the opposite lesson, and models and mimics both suffer.",
        },
        {
          q: "Where rough-skinned newts are most poisonous, garter snakes are most resistant. What does the pattern suggest?",
          choices: [
            "The snakes produce the poison and pass it to the newts",
            "The two species avoid each other in these regions",
            "An arms race: each has evolved in response to the other",
            "The climate in those regions favours both features independently",
          ],
          answer: 2,
          explain:
            "Matched variation from place to place is the signature of mutual selection. More toxin favours more resistance, and the reverse.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "islands",
      unitId: "u5",
      title: "Islands: Evolution's Laboratories",
      subtitle:
        "Islands are small, isolated and countable. That makes them the best places to study how species arrive, change and vanish, and what they teach applies to every isolated patch of habitat on the mainland.",
      buildsOn: ["speciation", "population-growth"],
      Theory: () => (
        <>
          <h2>Why islands?</h2>
          <p>
            Darwin&rsquo;s ideas took shape in the Galápagos and Wallace&rsquo;s in the Malay
            Archipelago, and that is no accident. An island has clear edges, a known age if it is
            volcanic, and a limited list of inhabitants. Whatever lives on an oceanic island arrived
            across the sea or descends from something that did. That filters the fauna. Birds, bats,
            insects and plants with floating or wind-borne seeds are good colonists; frogs, which
            cannot stand salt water, and large land mammals are usually missing.
          </p>

          <h2>How islands change their inhabitants</h2>
          <ul>
            <li>
              <strong>Endemism.</strong> Isolated populations go their own way, and many island species
              are <em>endemic</em>: found there and nowhere else. About nine tenths of the plant and
              animal species of Madagascar live only there.
            </li>
            <li>
              <strong>Adaptive radiation.</strong> With few competitors, one colonist can give rise to
              many species, such as Darwin&rsquo;s finches or the more than fifty species of Hawaiian
              honeycreeper that descended from one finch.
            </li>
            <li>
              <strong>Changes of size.</strong> Large animals often become smaller on islands, where
              food is limited, and small ones larger, where predators are absent. Dwarf elephants about
              a metre tall lived on Sicily and Malta, and giant tortoises survive on Galápagos and
              Aldabra.
            </li>
            <li>
              <strong>Loss of defences.</strong> Where there are no ground predators, birds often lose
              the ability to fly, as the dodo of Mauritius, the kiwi and many island rails did.
            </li>
          </ul>

          <h2>The equilibrium theory</h2>
          <p>
            In the 1960s Robert MacArthur and Edward O. Wilson asked a simpler question: what determines
            the <em>number</em> of species on an island? Their answer treats that number as a balance
            between two rates.
          </p>
          <ul>
            <li>
              <strong>Immigration.</strong> New species arrive from the mainland. The more species the
              island already has, the fewer of the arrivals are new, so the rate falls as the island
              fills. It is lower for distant islands than for near ones.
            </li>
            <li>
              <strong>Extinction.</strong> The more species there are, the more can die out, so the rate
              rises with their number. It is higher on small islands, where populations are small and a
              bad year can end them.
            </li>
          </ul>
          <p>
            Where the two rates are equal the number of species holds steady. This equilibrium is
            <em> dynamic</em>: species keep arriving and dying out, and the list changes while its
            length stays the same. The theory makes two predictions: large islands hold more species
            than small ones, and near islands more than distant ones.
          </p>
          <p>
            Daniel Simberloff and Wilson tested it in 1966 on tiny mangrove islets in the Florida Keys.
            They recorded every insect and spider species, had the islets fumigated to remove them,
            and watched the return. Within about a year each islet was back near its former number of
            species, the nearest ones first, and in many cases with different species from before.
          </p>

          <h2>The species–area relationship</h2>
          <p>
            One of the oldest regularities in ecology is that the number of species rises with area in a
            predictable way:
          </p>
          <div className="formula">
            S = c · A<sup>z</sup> &nbsp;&nbsp; or &nbsp;&nbsp; log S = log c + z · log A
            <span className="note">S: number of species, A: area, c: a constant for the group and region, z: the slope on logarithmic axes, mostly between 0.2 and 0.35 for islands</span>
          </div>
          <p>
            With <em>z</em> = 0.3, an island ten times larger has about twice the species
            (10<sup>0.3</sup> ≈ 2). Read the other way, a habitat reduced to a tenth of its area is
            expected to lose about half its species in the long run, though not at once. The loss
            still to come after habitat has shrunk is called the <strong>extinction debt</strong>.
          </p>

          <h2>Islands on the mainland</h2>
          <p>
            A wood surrounded by fields, a pond, a mountain top and a nature reserve in farmland are all
            islands for the species that cannot cross what lies between. The theory therefore became a
            foundation of conservation planning. Large reserves keep more species than small ones, and
            corridors or stepping stones between reserves raise immigration and allow patches where a
            species has died out to be recolonised.
          </p>
          <div className="callout note">
            <span className="co-title">Where the simple theory stops</span>
            <p>
              The theory counts species as if they were interchangeable. It ignores that some are good
              colonists and others not, that habitat diversity often explains more than area alone, and
              that on old, remote islands new species arise on the spot faster than they arrive.
              Farmland is also not as hostile as sea, and many species use it. Whether one large
              reserve protects more than several small ones of the same total area depends on the
              species, and ecologists argued about it for years without a general answer.
            </p>
          </div>
          <p>
            Island species are also the most endangered. Having evolved without mammal predators, many
            are helpless against the rats, cats and goats that people bring. The great majority of the
            bird species known to have died out since 1500 lived on islands.
          </p>
        </>
      ),
      lab: {
        title: "Arrivals and Extinctions",
        intro: (
          <>
            <p>
              The left chart shows the two rates of the equilibrium theory against the number of species
              already on the island: arrivals falling, extinctions rising. They cross at the equilibrium
              number S*. Area lowers the extinction line; distance lowers the arrival line. The right
              chart repeats the calculation for islands from 1 to 10,000 km² at the chosen distance,
              on logarithmic axes, and fits the power law S = c·A^z to the points. The mainland pool is
              200 species, and the rate constants are illustrative.
            </p>
            <ul>
              <li>Compare a near large island with a distant small one. Which rate differs in each case?</li>
              <li>Two islands can have the same S* and different turnover. Find such a pair.</li>
              <li>What exponent z does the fit give at 100 km from the mainland, and at 1,000 km?</li>
              <li>Halve the area of a 100 km² island. What share of its species is lost, and how long does the island take to approach the new balance?</li>
            </ul>
          </>
        ),
        Component: IslandLab,
      },
      problems: [
        {
          prompt:
            "For the land birds of an archipelago, S = c · A^z with c = 5 and z = 0.3 (A in km²). How many species do you expect on an island of 1,000 km²?",
          answer: 39.7,
          unit: "species",
          tolerancePct: 2,
          hint: "1000^0.3 = 10^0.9. Work it out with the power key of a calculator.",
          explain: "1000^0.3 = 10^0.9 ≈ 7.94, and 5 × 7.94 ≈ 39.7, so about 40 species.",
        },
        {
          prompt:
            "A forest is reduced to 10 % of its original area. With z = 0.25, what percentage of its species is expected to be lost in the long run?",
          answer: 43.8,
          unit: "%",
          tolerancePct: 2,
          hint: "The share of species that remains is (0.1)^0.25. The loss is 100 % minus that.",
          explain: "0.1^0.25 ≈ 0.562, so about 56.2 % of the species remain and 43.8 % are lost: nine tenths of the area, but under half the species.",
        },
        {
          prompt:
            "On a group of islands, an island with ten times the area has twice as many species. What is the exponent z of the species–area relationship?",
          answer: 0.301,
          unit: "",
          tolerancePct: 2,
          hint: "10^z = 2. Take the logarithm to base 10 of both sides.",
          explain: "z = log 2 ÷ log 10 = 0.301. This is the origin of the rule of thumb “ten times the area, twice the species”.",
        },
      ],
      quiz: [
        {
          q: "Why do remote oceanic islands usually have no native frogs or large land mammals?",
          choices: [
            "The climate of islands is unsuitable for them",
            "They cannot cross wide stretches of sea, so they never arrived",
            "They were all hunted out by the first human settlers",
            "Islands are all too young for such animals to have evolved on them",
          ],
          answer: 1,
          explain:
            "Island life is filtered by the ability to disperse. Frogs do not survive salt water and large mammals cannot fly or raft far. Introduced, many of them do well.",
        },
        {
          q: "According to the equilibrium theory, which island holds the fewest species?",
          choices: [
            "A large island near the mainland",
            "A small island near the mainland",
            "A small island far from the mainland",
            "A large island far from the mainland",
          ],
          answer: 2,
          explain:
            "Small means high extinction, far means low immigration. Both push the balance point down.",
        },
        {
          q: "What does it mean that the equilibrium is “dynamic”?",
          choices: [
            "The number of species stays about the same while the species themselves keep changing",
            "The number of species rises without limit as time passes",
            "No species ever arrives or dies out once the balance is reached",
            "The island itself changes its area all the time",
          ],
          answer: 0,
          explain:
            "Arrivals and extinctions continue at equal rates. The fumigated mangrove islets returned to their old species numbers, often with a different cast.",
        },
        {
          q: "With z = 0.3, how does the number of species change when the area is ten times larger?",
          choices: [
            "It stays the same",
            "It rises tenfold",
            "It rises by 30 %",
            "It roughly doubles",
          ],
          answer: 3,
          explain: "10^0.3 ≈ 2. Species numbers rise with area, but much more slowly than area itself.",
        },
        {
          q: "Why is island biogeography relevant to nature reserves on the mainland?",
          choices: [
            "Reserves are islands of habitat for species that cannot cross the land between them",
            "Reserves are usually created on former islands",
            "Mainland species all descend from island species",
            "The theory shows that the size of a reserve does not matter",
          ],
          answer: 0,
          explain:
            "For a woodland beetle, a wheat field can be as impassable as sea. Area and isolation then affect reserves as they affect islands.",
        },
      ],
    },
  ],
};

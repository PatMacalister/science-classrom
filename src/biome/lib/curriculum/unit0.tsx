import type { UnitModule } from "./types";
import { FoodWebLab, PyramidLab, ToleranceLab } from "@/biome/components/labs/labs-unit0";

export const unit0: UnitModule = {
  unit: {
    id: "u0",
    num: 0,
    title: "Life in Its Place",
    blurb:
      "No organism lives alone or everywhere. Find out what decides where a species can live, follow the energy that feeds a whole landscape from leaf to wolf, and pull one thread of a food web to see what else moves.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "ecosystems",
      unitId: "u0",
      title: "Ecosystems: Who Lives Where, and Why",
      subtitle:
        "From one organism to the whole biosphere, and the two questions ecology keeps asking: what conditions can a species stand, and which single shortage holds it back?",
      Theory: () => (
        <>
          <h2>Levels of the living world</h2>
          <p>
            Ecology is the science of how organisms deal with their surroundings and with each other. It
            works on several scales at once, and it pays to keep the words apart:
          </p>
          <table>
            <thead>
              <tr>
                <th>Level</th>
                <th>What it is</th>
                <th>Example</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Organism</td><td>one individual</td><td>one beech tree</td></tr>
              <tr><td>Population</td><td>all individuals of one species in an area</td><td>the beeches of one forest</td></tr>
              <tr><td>Community</td><td>all populations living together there</td><td>beeches, fungi, deer, woodpeckers, beetles…</td></tr>
              <tr><td>Ecosystem</td><td>the community plus its non-living surroundings</td><td>the forest with its soil, water, air and light</td></tr>
              <tr><td>Biome</td><td>a large region with one type of vegetation and climate</td><td>the temperate deciduous forest</td></tr>
              <tr><td>Biosphere</td><td>every place on Earth where life exists</td><td>from deep-sea vents to the high atmosphere</td></tr>
            </tbody>
          </table>
          <p>
            An ecosystem has no fixed size. A rotting log, a pond and the whole Baltic Sea are all
            ecosystems; you draw the boundary where it helps you answer your question.
          </p>

          <h2>Abiotic and biotic factors</h2>
          <p>
            Everything that affects an organism from outside is an <strong>environmental factor</strong>.
            <strong> Abiotic</strong> factors are the non-living ones: temperature, light, water, wind, the
            acidity and mineral content of the soil, salt, oxygen. <strong>Biotic</strong> factors come
            from other living things: food, competitors, predators, parasites, partners, and members of
            the same species.
          </p>

          <h2>Tolerance: how much is too much</h2>
          <p>
            For every abiotic factor a species has a <strong>tolerance range</strong>. Plot how well it
            does (growth, survival, offspring) against the factor and you usually get a hump:
          </p>
          <ul>
            <li>the <strong>optimum</strong> in the middle, where it does best;</li>
            <li>on either side a <strong>zone of stress</strong>, where it survives but grows and breeds poorly;</li>
            <li>beyond a <strong>minimum</strong> and a <strong>maximum</strong>, no survival at all.</li>
          </ul>
          <p>
            That both too little <em>and</em> too much set a limit is known as Shelford&rsquo;s law of
            tolerance. Species with a narrow curve are <strong>specialists</strong>: a brook trout needs
            cold, oxygen-rich water and dies in a warm pond. Species with a broad curve are
            <strong> generalists</strong>: a carp copes with almost any water. Neither is better. The
            specialist usually wins inside its narrow range; the generalist can live in many more
            places.
          </p>

          <h2>The limiting factor</h2>
          <p>
            An organism faces all factors at once, and it is the one furthest from its optimum that
            holds it back. A wheat field with plenty of water, light and potassium but too little
            nitrogen yields what the nitrogen allows; more water changes nothing. This is the
            <strong> law of the minimum</strong>, made famous by the chemist Justus von Liebig in the
            1840s and usually pictured as a barrel that holds water only up to its shortest stave.
          </p>
          <div className="formula">
            performance ≈ the lowest of the performances each factor would allow on its own
            <span className="note">a rule of thumb: in reality factors also interact, for example heat is harder to bear when water is short</span>
          </div>

          <h2>Where a species could live and where it does</h2>
          <p>
            A tolerance curve measured in a greenhouse shows the <strong>physiological optimum</strong>:
            where the species grows best alone. Outdoors it has neighbours. The Scots pine is a textbook
            case in Central Europe. Grown alone, it does best on ordinary, moderately moist soils. In
            the forest those sites belong to the beech, which casts a shade under which pine seedlings
            cannot grow. Pines therefore dominate on dry sand and on wet bog edges, the margins the
            beech cannot use. Where a species is actually found, its <strong>ecological optimum</strong>,
            is set by abiotic tolerance <em>and</em> by biotic factors together.
          </p>
          <div className="callout note">
            <span className="co-title">Reading organisms as instruments</span>
            <p>
              Because specialists only occur within narrow conditions, their presence tells you about a
              place. Stinging nettles mark nitrogen-rich soil; certain lichens vanish where the air is
              polluted with sulphur dioxide; stonefly larvae in a stream indicate clean, oxygen-rich
              water. Such species are called <strong>indicator species</strong>.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Two Species on a Gradient",
        intro: (
          <>
            <p>
              Species A is a specialist with a narrow tolerance for temperature and moisture; species B
              is a generalist with broad curves and different optima. Drag the green marker along the
              gradient or use the sliders. On the right, each sample plot shows how many plants the
              conditions support, and two bars show how well each factor suits the species; the lower
              bar is the limiting factor and is drawn in red. Performance on each factor is a bell
              curve, and the overall result is the lower of the two, as in Liebig&rsquo;s rule.
            </p>
            <ul>
              <li>Find the temperature at which both species do equally well. Who wins on either side of it?</li>
              <li>Set 12 °C, where A is at its optimum, then dry the soil. What limits A now?</li>
              <li>How wide is the range of temperatures in which A is present at all, compared with B?</li>
              <li>Find conditions in which neither species can live.</li>
            </ul>
          </>
        ),
        Component: ToleranceLab,
      },
      quiz: [
        {
          q: "A pond's fish, plants, snails and bacteria, together with its water, mud and sunlight, form…",
          choices: ["a population", "an ecosystem", "a community", "a biome"],
          answer: 1,
          explain:
            "The living things alone are a community. Add the non-living surroundings they exchange matter and energy with and you have an ecosystem.",
        },
        {
          q: "Which of these is a biotic factor for an oak seedling?",
          choices: [
            "The acidity of the soil it grows in",
            "The amount of light reaching the forest floor",
            "The number of frost nights in spring",
            "Deer that browse its shoots",
          ],
          answer: 3,
          explain:
            "Biotic factors come from other living things. Soil acidity, light and frost are abiotic, even though other organisms (the shading trees) can change them.",
        },
        {
          q: "A species has a very narrow tolerance curve for temperature. What follows?",
          choices: [
            "It is a specialist: it does well only in a small range of temperatures",
            "It is a generalist and can live almost anywhere on Earth",
            "Temperature can never be the limiting factor for it, whatever habitat it lives in",
            "It must be a poor competitor wherever it occurs at all",
          ],
          answer: 0,
          explain:
            "A narrow curve means a specialist. Inside its range it often outcompetes generalists; outside it, it cannot survive.",
        },
        {
          q: "A crop has ample water, light and potassium but too little nitrogen. According to the law of the minimum, what raises the yield?",
          choices: [
            "More water, since of all factors water is needed in the largest amount",
            "More of every factor at once, in equal shares",
            "More nitrogen, because it is the factor in shortest supply",
            "Nothing, because the plant is already at its optimum",
          ],
          answer: 2,
          explain:
            "The factor furthest from the optimum sets the limit. Adding anything else is like raising the long staves of Liebig's barrel.",
        },
        {
          q: "Scots pines grow best on moderately moist soil when planted alone, yet in Central European forests they dominate on dry sand and bog edges. Why?",
          choices: [
            "Pines need sand to anchor their roots and cannot grow on any other soil",
            "Their physiological optimum changes with the age of the tree",
            "Competition, mainly shade from beech, pushes them to the margins",
            "Moist soils are always too cold for conifers to germinate",
          ],
          answer: 2,
          explain:
            "The physiological optimum (alone) and the ecological optimum (with competitors) differ. Beech shade excludes pine seedlings from the best sites.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "energy-pyramids",
      unitId: "u0",
      title: "Energy Pyramids: What the Sun Pays For",
      subtitle:
        "Every living thing runs on energy that plants and algae captured first. Follow it up the trophic levels, count the losses at each step, and work out how many wolves a landscape can afford.",
      buildsOn: ["ecosystems"],
      seeAlso: [
        { course: "helix", slug: "energy-flow", label: { en: "Helix: Energy Flow", de: "Helix: Energiefluss" } },
      ],
      Theory: () => (
        <>
          <h2>Three ways of making a living</h2>
          <p>
            <strong>Producers</strong> (plants, algae, some bacteria) build sugars from carbon dioxide and
            water with the energy of sunlight. <strong>Consumers</strong> eat other organisms: herbivores
            eat producers, carnivores eat animals. <strong>Decomposers</strong>, mainly fungi and
            bacteria, break down everything that dies or is excreted and return its minerals to the
            soil. Each feeding position is a <strong>trophic level</strong>: producers are level 1,
            herbivores (primary consumers) level 2, their predators (secondary consumers) level 3, and
            so on.
          </p>

          <h2>Gross and net production</h2>
          <p>
            Of the sunlight that reaches a leaf, only around one percent ends up stored in sugar. The
            total captured is the <strong>gross primary production</strong> (GPP). Plants burn roughly
            half of it themselves in respiration. What remains, the <strong>net primary
            production</strong> (NPP), is new plant material, and it is the entire budget for every
            animal, fungus and microbe in the ecosystem.
          </p>
          <div className="formula">
            NPP = GPP − respiration of the producers
            <span className="note">a temperate forest fixes roughly 20,000 kJ per square metre and year as NPP; a desert a tenth of that or less</span>
          </div>

          <h2>Where the energy goes at each step</h2>
          <p>Follow the energy in a meadow&rsquo;s grass once a vole population is feeding on it:</p>
          <ul>
            <li>most of the grass is <strong>never eaten</strong> by voles; it dies and goes to the decomposers;</li>
            <li>part of what is eaten is <strong>not digested</strong> and leaves as droppings;</li>
            <li>most of what is digested is <strong>respired</strong>: it powers the animal and leaves as heat;</li>
            <li>only the small remainder becomes <strong>new vole</strong>: growth and offspring. Only that can feed a fox.</li>
          </ul>
          <p>
            The share of one level&rsquo;s production that turns into production at the next level is the
            <strong> trophic transfer efficiency</strong>. Averaged over many ecosystems it is around
            10 %, which is where the &ldquo;ten percent rule&rdquo; comes from. Treat it as a rough
            average. Measured values range from about 2 % to over 20 %. Warm-blooded animals spend most
            of their food on keeping warm and pass on little; cold-blooded animals and the plankton food
            chains of the sea are more efficient.
          </p>
          <div className="formula">
            energy at level n ≈ NPP × (efficiency)ⁿ⁻¹
            <span className="note">with 10 %: level 2 gets a tenth of the NPP, level 3 a hundredth, level 4 a thousandth</span>
          </div>

          <h2>Three kinds of pyramid</h2>
          <p>
            Stack the levels as bars and you get an ecological pyramid. Which quantity you plot matters:
          </p>
          <ul>
            <li>
              A <strong>pyramid of energy</strong> shows the energy flowing through each level per year.
              It always narrows upward, because energy is lost at every step and none is created.
            </li>
            <li>
              A <strong>pyramid of biomass</strong> shows the mass alive at one moment. It can stand on
              its head: in open water, a small mass of fast-dividing algae can feed a larger mass of
              slower-growing zooplankton, because the algae are eaten and replaced within days.
            </li>
            <li>
              A <strong>pyramid of numbers</strong> counts individuals, and is inverted whenever the
              producers are large: one oak feeds thousands of caterpillars.
            </li>
          </ul>

          <h2>Why big fierce animals are rare</h2>
          <p>
            The arithmetic explains several facts at once. Food chains rarely have more than four or
            five levels, because too little energy is left to support a population at a sixth. Top
            predators are few and need huge territories: a wolf pack in Central Europe uses 150 to 350
            square kilometres. And a large predator can only live where enough land or sea is left
            intact below it, which is why such animals are the first to disappear when habitat shrinks.
          </p>
          <div className="callout note">
            <span className="co-title">What does not thin out: persistent poisons</span>
            <p>
              Energy is lost at each step, but a substance that an animal can neither break down nor
              excrete is kept. Each predator eats many prey, so the concentration rises level by level.
              The insecticide DDT reached fish-eating birds at concentrations vastly higher than in the
              water, thinned their eggshells, and nearly wiped out ospreys and peregrine falcons in
              parts of Europe and North America before it was banned for farm use in the 1970s.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "How Many Predators Can the Land Feed?",
        intro: (
          <>
            <p>
              Choose the vegetation (which sets the net primary production), the transfer efficiency
              and the number of trophic levels. The pyramid shows the energy passing through each level
              per square metre and year; its bars are drawn on a logarithmic scale, since otherwise the
              upper levels would be thinner than a hair. Then choose the size of the landscape and a top
              predator. The lab divides the energy arriving at the top level by one animal&rsquo;s yearly
              need. That is an upper limit: no predator catches everything its level produces. The
              production figures and energy needs are rounded estimates; the needs are for adult animals.
            </p>
            <ul>
              <li>With the defaults, how many foxes can 100 km² of forest feed at level 4? How many at level 3?</li>
              <li>Change the efficiency from 10 % to 5 %. By what factor does the number fall at level 4?</li>
              <li>How much land does one wolf need as a tertiary consumer in grassland?</li>
              <li>Can a desert of 1,000 km² feed any wolves at level 5?</li>
            </ul>
          </>
        ),
        Component: PyramidLab,
      },
      problems: [
        {
          prompt:
            "A forest has a net primary production of 20,000 kJ per m² per year. With a transfer efficiency of 10 % at each step, how much energy passes through the secondary consumers (trophic level 3), in kJ per m² per year?",
          answer: 200,
          unit: "kJ/m²/yr",
          tolerancePct: 1,
          hint: "Level 2 gets 10 % of the NPP; level 3 gets 10 % of that.",
          explain: "20,000 × 0.1 × 0.1 = 200 kJ per m² per year: one hundredth of what the plants produced.",
        },
        {
          prompt:
            "Algae in a lake have a gross primary production of 2,400 g of dry matter per m² per year and use 55 % of it in their own respiration. What is the net primary production, in g per m² per year?",
          answer: 1080,
          unit: "g/m²/yr",
          tolerancePct: 1,
          hint: "NPP = GPP − respiration. If 55 % is respired, 45 % remains.",
          explain: "2,400 × 0.45 = 1,080 g per m² per year. Only this is available to everything that eats algae.",
        },
        {
          prompt:
            "On a grassland, 100 kJ per m² per year reaches the level of the foxes. One fox needs about 900,000 kJ per year. What is the smallest area that could feed one fox, in m²?",
          answer: 9000,
          unit: "m²",
          tolerancePct: 1,
          hint: "Area = energy needed ÷ energy available per square metre.",
          explain:
            "900,000 ÷ 100 = 9,000 m², just under a hectare — if the fox caught everything, which it never does. Real fox territories are tens to hundreds of hectares.",
        },
      ],
      quiz: [
        {
          q: "What is net primary production?",
          choices: [
            "The energy producers store after subtracting their own respiration",
            "All the sunlight that falls on an ecosystem in one year",
            "The energy that herbivores take in with the plants they eat over a whole year",
            "The total energy fixed by photosynthesis before any losses",
          ],
          answer: 0,
          explain:
            "Gross production is everything photosynthesis fixes. Plants respire about half of it; the rest, the net production, is what the rest of the ecosystem lives on.",
        },
        {
          q: "Why does so little of the energy in a herbivore's food end up available to its predators?",
          choices: [
            "Predators can only digest a tiny part of the meat that they swallow",
            "Herbivores store most of their energy in bones and fur",
            "Most of it is respired and lost as heat or leaves undigested",
            "Energy is destroyed whenever one animal eats another one",
          ],
          answer: 2,
          explain:
            "Energy is never destroyed, but most of what an animal eats powers its own life and leaves as heat, or passes out undigested. Only growth and offspring can be eaten.",
        },
        {
          q: "The 'ten percent rule' is best described as…",
          choices: [
            "an exact law that holds between any two trophic levels",
            "the share of sunlight that plants turn into sugar",
            "a rule that applies to land ecosystems but never to the sea",
            "a rough average; measured efficiencies vary widely",
          ],
          answer: 3,
          explain:
            "Measured transfer efficiencies run from about 2 % to over 20 %, depending on the organisms. Ten percent is a convenient middle value, not a law.",
        },
        {
          q: "Which pyramid can never be inverted?",
          choices: [
            "The pyramid of numbers",
            "The pyramid of energy",
            "The pyramid of biomass",
            "All three can be inverted",
          ],
          answer: 1,
          explain:
            "Energy flow per year must shrink at every step. Biomass and numbers are snapshots and can be larger at a higher level if the level below is replaced quickly or consists of large individuals.",
        },
        {
          q: "A persistent poison such as DDT becomes more concentrated at higher trophic levels because…",
          choices: [
            "top predators produce the poison themselves as a defence against rivals",
            "the poison is created when energy is lost as heat",
            "plants take up more of it than any animal ever could",
            "it is kept in the body while most of the food's mass is burnt off",
          ],
          answer: 3,
          explain:
            "A predator eats many times its own weight in prey over its life. The food is respired away, but a substance that is neither broken down nor excreted stays and accumulates.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "food-webs",
      unitId: "u0",
      title: "Food Webs: Pull One Thread",
      subtitle:
        "Real feeding relationships form a web, and what happens to one species travels through it. Keystone species, trophic cascades, and why the famous stories deserve a careful reading.",
      buildsOn: ["energy-pyramids"],
      Theory: () => (
        <>
          <h2>From chains to webs</h2>
          <p>
            A <strong>food chain</strong> is one path of eating: grass → vole → fox. It is a useful
            sketch and almost always wrong in detail, because hardly any animal eats just one thing or
            is eaten by just one enemy. A fox eats voles, hares, birds, beetles, earthworms and berries.
            It is an <strong>omnivore</strong>, feeding on several trophic levels at once. Draw all the
            feeding links of a community and you get a <strong>food web</strong>.
          </p>
          <p>
            Alongside the grazing chains runs the <strong>detritus chain</strong>. In a forest, well
            over nine tenths of the plant production is never eaten alive. It falls as litter and feeds
            fungi, bacteria, earthworms and woodlice, which in turn feed shrews, beetles and birds.
          </p>

          <h2>Direct and indirect effects</h2>
          <p>
            In a web, a change in one population reaches species that never meet it. If foxes become
            rarer, voles increase (a <strong>direct</strong> effect), the grass the voles eat decreases,
            and the hawks that also hunt voles do better (two <strong>indirect</strong> effects). Two
            rules of thumb help you predict the sign:
          </p>
          <ul>
            <li>along a chain, the effect of a predator alternates: bad for its prey, good for its prey&rsquo;s food;</li>
            <li>two predators sharing a prey compete, so harm to one helps the other.</li>
          </ul>

          <h2>Trophic cascades</h2>
          <p>
            When the effect of a top predator runs down through several levels, ecologists call it a
            <strong> trophic cascade</strong>. The clearest case comes from the North Pacific. Sea
            otters eat sea urchins, and sea urchins graze kelp. Around Aleutian islands where the fur
            trade had wiped out the otters, James Estes and John Palmisano found in the 1970s seabeds
            stripped by urchins; around islands where otters had recovered there were dense kelp
            forests, with their fish and invertebrates.
          </p>
          <p>
            Communities shaped mainly from above like this are under <strong>top-down control</strong>.
            Others are under <strong>bottom-up control</strong>: how many herbivores and predators there
            are depends on how much the plants produce, which depends on nutrients, water and light.
            Most real systems show both at once, in proportions that change with place and season.
          </p>

          <h2>Keystone species</h2>
          <p>
            In the 1960s Robert Paine removed one species of starfish, <em>Pisaster ochraceus</em>, from
            a stretch of rocky shore in Washington State and kept removing it for years. The starfish
            eats mussels. Without it, mussels spread over the rock and crowded out barnacles, limpets
            and algae; the number of species on the rock fell by about half, from fifteen to eight by Paine&rsquo;s count. Paine called such a
            species a <strong>keystone species</strong>: one whose effect on the community is far larger
            than its numbers or mass would suggest. Beavers, which create ponds, and fig trees, which
            feed tropical animals when nothing else fruits, are other examples.
          </p>

          <div className="callout warn">
            <span className="co-title">Yellowstone&rsquo;s wolves: a good story, told too well</span>
            <p>
              Wolves were returned to Yellowstone National Park in 1995 and 1996. Elk numbers in the
              park&rsquo;s north fell in the following years, and willows and aspens recovered in some
              places. Popular films conclude that wolves &ldquo;changed the rivers&rdquo;. The evidence
              is weaker than that. Elk were also reduced by hunters outside the park, by bears and
              cougars, and by drought and hard winters. Tree recovery is patchy, and where beavers have
              not returned many streams have not changed. Researchers still disagree about how much of
              the change the wolves caused. The outline is real; the tidy chain of causes is not
              established.
            </p>
          </div>

          <h2>What a web model can and cannot say</h2>
          <p>
            The lab below treats ten species as a set of linked equations: each species grows or
            shrinks according to how much food it finds and how many enemies eat it. Such a model shows
            the <em>logic</em> of indirect effects reliably. It does not predict real numbers: real
            animals switch prey, move away, learn and breed in seasons, and real webs have hundreds of
            species. A model like this is a tool for asking &ldquo;what could follow?&rdquo;, and a
            field study is how you find out what did.
          </p>
        </>
      ),
      lab: {
        title: "Remove a Species",
        intro: (
          <>
            <p>
              Ten species on four levels: grass and shrubs, four herbivores, songbirds that eat
              grasshoppers, and three predators. Tap a species (or choose it from the list) and remove
              it. The model then runs forty years forward. Circle sizes show the numbers at the end,
              the chart shows every species through time as a percentage of its number in the complete
              web, and the biggest winner and loser are picked out in green and red. Remove a second
              species and the model continues from where the web now stands; a removed species can be
              brought back at 5 % of its usual number.
            </p>
            <ul>
              <li>Remove the wolves. What happens to the deer, and then to the shrubs?</li>
              <li>Remove the songbirds. Which plant suffers, though no bird ever touched it?</li>
              <li>Remove the foxes. Why do the hawks gain?</li>
              <li>Remove the shrubs. Which species dies out with them, and what does the readout give as the reason?</li>
              <li>Reset, then remove the deer, the wolves&rsquo; main prey. Why do the wolves decline steeply but not die out?</li>
              <li>After removing the wolves, bring them back. Does the web return to where it was?</li>
            </ul>
          </>
        ),
        Component: FoodWebLab,
      },
      quiz: [
        {
          q: "Why is a food web a better description of a community than a food chain?",
          choices: [
            "Webs include the energy lost as heat, which chains always leave out",
            "Chains can only be drawn for ecosystems in the sea",
            "Most species eat, and are eaten by, more than one other species",
            "Webs show decomposers, and decomposers are the top predators",
          ],
          answer: 2,
          explain:
            "A chain is a single path. Real consumers have several foods and several enemies, and many feed on more than one trophic level.",
        },
        {
          q: "Sea otters eat sea urchins; sea urchins eat kelp. Where otters were wiped out, what was found?",
          choices: [
            "Many urchins and little kelp",
            "Few urchins and dense kelp",
            "Neither urchins nor kelp",
            "More kelp and more urchins",
          ],
          answer: 0,
          explain:
            "Without their predator the urchins multiplied and grazed the kelp down. Where otters returned, urchins became scarce and the kelp forest recovered.",
        },
        {
          q: "What makes a species a keystone species?",
          choices: [
            "It is the most abundant species in its community",
            "Its effect on the community is large compared with its abundance",
            "It stands at the lowest trophic level and feeds all the other species",
            "It is the largest animal that lives in the ecosystem",
          ],
          answer: 1,
          explain:
            "Paine's starfish was neither common nor large, yet removing it nearly halved the number of species on the rock.",
        },
        {
          q: "A lake's fish population rises and falls with the amount of phosphorus washed in from farmland. This is an example of…",
          choices: [
            "top-down control",
            "a keystone predator",
            "competitive exclusion",
            "bottom-up control",
          ],
          answer: 3,
          explain:
            "The nutrient supply limits the algae, the algae limit the zooplankton, and so on upward: control from the base of the web.",
        },
        {
          q: "What is the fairest summary of the evidence on wolves in Yellowstone?",
          choices: [
            "Elk fell and some vegetation recovered, but several causes were at work",
            "Wolves alone restored the rivers, as careful experiments have since proved",
            "Wolves had no measurable effect on any other species in the park",
            "Elk numbers rose after the wolves returned, against expectations",
          ],
          answer: 0,
          explain:
            "The decline of elk and the partial recovery of willows and aspens are real, but hunting, other predators and weather also played a part, and researchers disagree on the wolves' share.",
        },
      ],
    },
  ],
};

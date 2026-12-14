import type { UnitModule } from "./types";
import { CompetitionLab, LogisticLab, PredatorPreyLab } from "@/biome/components/labs/labs-unit1";

export const unit1: UnitModule = {
  unit: {
    id: "u1",
    num: 1,
    title: "Populations",
    blurb:
      "Why numbers explode, level off or crash; why predators and prey chase each other in cycles; and what happens when two species want the same thing. Three simple models, each with its limits spelled out.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "population-growth",
      unitId: "u1",
      title: "Population Growth: Explosion and Limit",
      subtitle:
        "Every population can grow exponentially and none does for long. Two equations, one for growth without limits and one with a ceiling, explain most of what populations do.",
      buildsOn: ["ecosystems"],
      seeAlso: [
        { course: "helix", slug: "populations", label: { en: "Helix: Populations", de: "Helix: Populationen" } },
      ],
      Theory: () => (
        <>
          <h2>Four ways a population changes</h2>
          <p>
            The number of individuals in a population changes in only four ways: births and immigration
            add, deaths and emigration remove. For a closed population, with no migration, what matters
            is the difference between the birth rate and the death rate per individual. That difference
            is the <strong>growth rate</strong> <em>r</em>.
          </p>

          <h2>Growth without limits</h2>
          <p>
            If every individual contributes the same small surplus each year, the population&rsquo;s
            increase is proportional to its size. More individuals give more births, which give more
            individuals. This is <strong>exponential growth</strong>:
          </p>
          <div className="formula">
            dN/dt = r · N &nbsp;&nbsp; so &nbsp;&nbsp; N(t) = N₀ · e<sup>rt</sup>
            <span className="note">N: population size, N₀: size at the start, r: growth rate per individual and year, t: time in years</span>
          </div>
          <p>
            Exponential growth has a constant <strong>doubling time</strong>, which depends only on
            <em> r</em>:
          </p>
          <div className="formula">
            t<sub>double</sub> = ln 2 / r ≈ 0.693 / r
            <span className="note">with r = 0.07 per year, about 7 % a year, the population doubles every ten years</span>
          </div>
          <p>
            A single bacterium that divides every twenty minutes would, in theory, outweigh the Earth in
            about two days. It never happens, which tells you that exponential growth always ends. But it
            is real while it lasts: bacteria in fresh broth, algae in a fertilised lake in spring, and
            species arriving in a place with food and no enemies all grow this way for a while.
          </p>

          <h2>Growth with a ceiling</h2>
          <p>
            As a population becomes crowded, food per head falls, waste accumulates, diseases spread
            more easily and nest sites run out. Births drop and deaths rise. The largest population an
            environment can support in the long run is its <strong>carrying capacity</strong>
            <em> K</em>. The simplest model with a ceiling lets the growth rate fall in a straight line
            as <em>N</em> approaches <em>K</em>. It was published by the Belgian mathematician
            Pierre-François Verhulst in 1838:
          </p>
          <div className="formula">
            dN/dt = r · N · (1 − N/K)
            <span className="note">the logistic equation: the bracket is close to 1 when N is small, and 0 when N = K</span>
          </div>
          <p>
            The result is an S-shaped curve. At first growth is almost exponential, it is fastest at
            <em> N = K/2</em> (where the population gains <em>rK/4</em> per year), and then it slows as the
            population approaches <em>K</em>. A population that starts above <em>K</em> shrinks down to
            it.
          </p>

          <h2>Density-dependent and density-independent factors</h2>
          <p>
            Factors that press harder the more crowded a population is are
            <strong> density-dependent</strong>: competition for food, infectious disease, parasites,
            predators that concentrate where prey is common. These are the factors that can hold a
            population near a ceiling. Others hit regardless of density: a hard frost, a flood, a fire.
            These <strong>density-independent</strong> factors can cut a population drastically, but
            they do not steer it towards any particular size.
          </p>

          <h2>Overshoot and crash</h2>
          <p>
            The logistic curve assumes that the population feels its own density at once. Real
            populations react late: this year&rsquo;s births reflect last year&rsquo;s food. With a delay,
            a fast-growing population can shoot past <em>K</em>, damage its own food supply and crash.
            In 1944, 29 reindeer were put ashore on St. Matthew Island in the Bering Sea, which had thick
            lichen and no predators. By 1963 there were about 6,000. They had grazed the lichen away, and
            after the severe winter of 1963&ndash;64 only 42 were found alive. Lemmings and voles of the
            far north go through booms and busts every three to five years; delayed effects of this kind
            are one part of the explanation.
          </p>

          <h2>Two ways to make a living</h2>
          <p>
            Species differ in how they use their reproduction. Some produce huge numbers of small
            offspring, invest little in each and grow fast when conditions allow: mice, aphids, annual
            weeds, cod. They are often called <strong>r-strategists</strong>. Others have few offspring,
            care for them at length and live at densities near the carrying capacity: elephants, whales,
            great apes, albatrosses. These are <strong>K-strategists</strong>. The two are the ends of a
            scale and many species fit neither well, but the idea explains why elephants recover from
            hunting over decades and mice from a hard winter within one summer.
          </p>

          <div className="callout note">
            <span className="co-title">What the logistic model leaves out</span>
            <p>
              It treats all individuals as equal, whatever their age or sex. It assumes a fixed
              <em> K</em>, though carrying capacity changes with weather and season. It ignores that very
              small populations often do worse rather than better, because mates are hard to find or
              group defence fails (the Allee effect). Use it as a first sketch of how crowding limits
              growth, not as a forecast.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Exponential, Logistic, Overshoot",
        intro: (
          <>
            <p>
              The green curve follows the logistic equation over sixty years; the grey one shows the same
              population with no limit. The small plot on the right shows the yearly growth against
              population size, a hump with its top at K/2. The time lag makes the population respond to
              its density of some years ago, which is all it takes to produce overshoot and lasting
              boom-and-bust cycles.
            </p>
            <ul>
              <li>With no lag, change the starting size. Does it alter where the population ends up?</li>
              <li>Start above K. What happens?</li>
              <li>Double r. What happens to the doubling time and to the time taken to reach K/2?</li>
              <li>Set r = 1 and raise the lag step by step. At what lag does overshoot begin, and when do the swings stop dying away?</li>
            </ul>
          </>
        ),
        Component: LogisticLab,
      },
      problems: [
        {
          prompt:
            "A population grows exponentially with r = 0.035 per year. What is its doubling time, in years?",
          answer: 19.8,
          unit: "years",
          tolerancePct: 1,
          hint: "Doubling time = ln 2 ÷ r, and ln 2 ≈ 0.693.",
          explain: "0.693 ÷ 0.035 = 19.8 years. At 3.5 % a year, a population doubles in about twenty years.",
        },
        {
          prompt:
            "Fifty rabbits arrive on an island with plenty of food and no predators and grow exponentially with r = 0.4 per year. How many rabbits are there after 5 years?",
          answer: 369,
          unit: "rabbits",
          tolerancePct: 1,
          hint: "N(t) = N₀ · e^(rt). Here rt = 0.4 × 5 = 2.",
          explain: "50 × e² = 50 × 7.389 ≈ 369 rabbits: a sevenfold increase in five years.",
        },
        {
          prompt:
            "A fish population follows the logistic equation with r = 0.5 per year and K = 600. How fast does it grow, in fish per year, when N = 300?",
          answer: 75,
          unit: "fish/yr",
          tolerancePct: 1,
          hint: "dN/dt = r · N · (1 − N/K). With N = 300 and K = 600 the bracket is 0.5.",
          explain:
            "0.5 × 300 × 0.5 = 75 fish per year. N = K/2 is where a logistic population grows fastest, so this is rK/4, the largest growth this population can manage.",
        },
      ],
      quiz: [
        {
          q: "What does the carrying capacity K of an environment stand for?",
          choices: [
            "The highest number of offspring one female can produce",
            "The number of individuals present when the population was first counted",
            "The speed at which a population grows while it is still small",
            "The largest population the environment can support in the long run",
          ],
          answer: 3,
          explain:
            "K is the population size at which births and deaths balance because resources are fully used. A population can exceed it for a short time, but not stay there.",
        },
        {
          q: "At what population size does a logistic population gain the most individuals per year?",
          choices: [
            "When it is as small as possible",
            "At half the carrying capacity",
            "Exactly at the carrying capacity",
            "At twice the carrying capacity",
          ],
          answer: 1,
          explain:
            "Growth is r·N·(1 − N/K). Small populations have few parents, crowded ones little surplus per head; the product peaks at N = K/2.",
        },
        {
          q: "Which of these is a density-dependent factor?",
          choices: [
            "A late frost that kills the blossom of fruit trees across a whole region",
            "A volcanic eruption that buries a valley in ash",
            "An infectious disease that spreads faster in crowded colonies",
            "A drought that dries out every pond in a district",
          ],
          answer: 2,
          explain:
            "Disease spreads more easily the closer individuals live together, so it presses harder on dense populations. Frost, ash and drought strike whatever the density.",
        },
        {
          q: "The reindeer of St. Matthew Island rose from 29 to about 6,000 and then crashed to 42. What does the case illustrate?",
          choices: [
            "A population can overshoot its carrying capacity and destroy its own food supply",
            "Exponential growth is impossible for large mammals",
            "Populations without predators always settle smoothly at K",
            "Density-independent factors never affect island populations",
          ],
          answer: 0,
          explain:
            "With no predators and a slow-growing food, lichen, the herd grew far past what the island could feed. The response came too late, and a hard winter finished what overgrazing began.",
        },
        {
          q: "Which species is closest to the K-strategist end of the scale?",
          choices: [
            "A field mouse with several litters a year",
            "An albatross that raises one chick every two years",
            "An aphid that reproduces without mating all summer",
            "A cod that releases millions of eggs into open water",
          ],
          answer: 1,
          explain:
            "Few offspring, long care and a long life mark the K-strategist. Mice, aphids and cod bet on numbers instead.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "predator-prey",
      unitId: "u1",
      title: "Predator and Prey: The Chase in Numbers",
      subtitle:
        "More prey feeds more predators, which leave less prey, which starves the predators. A two-line model turns this loop into cycles, and ninety years of fur records show how far the model can be trusted.",
      buildsOn: ["population-growth", "food-webs"],
      Theory: () => (
        <>
          <h2>A loop with a delay</h2>
          <p>
            A predator population depends on its prey for food, and the prey population loses members to
            the predator. That makes a feedback loop: plenty of prey lets the predators multiply; many
            predators cut the prey down; with little prey the predators starve or fail to breed; with
            few predators the prey recovers. Because each response takes time, the loop can swing rather
            than settle.
          </p>

          <h2>The Lotka–Volterra model</h2>
          <p>
            In the 1920s the American Alfred Lotka and the Italian Vito Volterra independently wrote the
            loop as two equations. Volterra&rsquo;s interest came from his son-in-law, the marine biologist
            Umberto D&rsquo;Ancona, who had noticed that sharks and other predatory fish made up a
            larger share of the Adriatic catch after fishing had nearly stopped during the First World
            War.
          </p>
          <div className="formula">
            dN/dt = a·N − b·N·P &nbsp;&nbsp;&nbsp;&nbsp; dP/dt = c·b·N·P − d·P
            <span className="note">N: prey, P: predators; a: prey growth rate, b: capture rate, c: prey converted into new predators, d: predator death rate</span>
          </div>
          <p>
            Prey grow exponentially on their own and are lost at a rate that depends on how often prey and
            predator meet, which is proportional to <em>N·P</em>. Predators die off on their own and
            increase with each prey eaten. The model has one balance point, at <em>N = d/(c·b)</em> and
            <em> P = a/b</em>. Anywhere else, both populations cycle endlessly, and the predator curve
            trails the prey curve by a quarter of a cycle. From this the three statements often called
            the <strong>Lotka–Volterra rules</strong> follow:
          </p>
          <ol>
            <li>Predator and prey numbers swing periodically, with the predator&rsquo;s peaks following the prey&rsquo;s.</li>
            <li>Over many cycles each population&rsquo;s average stays the same, whatever the starting numbers.</li>
            <li>If both are reduced by the same proportion, the prey recovers faster, and the predator is held down for longer.</li>
          </ol>
          <p>
            The third rule explains D&rsquo;Ancona&rsquo;s fish, read backwards: fishing kills both, which
            favours the prey; stop fishing and the predators gain. It also explains a hard lesson of pest
            control. A broad insecticide that kills aphids and ladybirds alike can be followed by more
            aphids than before, because the aphids bounce back first.
          </p>

          <h2>Lynx and hare</h2>
          <p>
            The Hudson&rsquo;s Bay Company kept records of the furs trappers brought in across Canada for
            most of a century. The numbers of snowshoe hare and Canada lynx pelts rise and fall together
            about every ten years, the lynx a year or two behind the hare. It is the most reproduced
            graph in ecology, and it looks like the model. Three cautions belong with it.
          </p>
          <ul>
            <li>
              The records count <em>pelts sold</em>, not animals. They also depend on how many trappers
              were out, on fur prices and on where the trading posts were.
            </li>
            <li>
              Hares are not driven by lynx alone. Field experiments in the Yukon in the 1980s and 1990s,
              led by Charles Krebs, fenced out predators from some plots, added food to others and did
              both on a third set. Hare numbers rose about twofold with fewer predators, about threefold
              with extra food and about elevenfold with both. Food and predation work together, and
              several predators besides lynx (coyotes, goshawks, great horned owls) take hares.
            </li>
            <li>
              The lynx, on the other hand, really does depend on the hare: its cycle follows the hare&rsquo;s
              food supply rather than causing it single-handedly.
            </li>
          </ul>

          <h2>What the model leaves out</h2>
          <p>
            The basic model is an idealisation, and a fragile one. Its cycles never die down and never
            grow, and their size depends for ever on where the populations happened to start. Real systems
            are not like that. The model also lets prey grow without limit when predators are absent,
            assumes a predator is never full, and gives the prey nowhere to hide. When the Russian
            biologist Georgii Gause tested the idea in the 1930s with the single-celled predator
            <em> Didinium</em> and its prey <em>Paramecium</em> in glass tubes, there were no lasting
            cycles at all: the predator ate every last prey and then starved. Prey survived only when he
            gave them a refuge or added new animals from time to time.
          </p>
          <p>
            Adding a carrying capacity for the prey turns the endless loops into a spiral towards a
            steady balance. Adding a refuge keeps a minimum of prey alive. Real cycles need something
            more, such as time delays, a predator that becomes satiated, or a patchy landscape. The
            model&rsquo;s lasting value is the insight that the interaction <em>itself</em> can generate
            swings, with no change in the weather needed.
          </p>
        </>
      ),
      lab: {
        title: "Lynx and Hare in Equations",
        intro: (
          <>
            <p>
              The left chart shows prey and predators over sixty years, computed from the Lotka–Volterra
              equations; the right chart plots predators against prey, so a cycle becomes a closed loop
              around the balance point. Drag the starting point in the right chart or use the sliders.
              The two switches add what the basic model lacks: a carrying capacity for the prey and a
              refuge where fifteen prey are safe. The &ldquo;integration error&rdquo; readout shows how
              well the computation keeps a quantity that the basic equations conserve exactly; it is a
              check on the arithmetic, not on nature.
            </p>
            <ul>
              <li>Put the starting point on the balance point. What happens? Then move it a little, and then far away.</li>
              <li>Read off how many years the predator peak trails the prey peak, and compare it with the cycle length.</li>
              <li>Raise the prey growth rate. Which population&rsquo;s balance value changes, the prey&rsquo;s or the predator&rsquo;s?</li>
              <li>Switch on the prey carrying capacity. What becomes of the loop?</li>
            </ul>
          </>
        ),
        Component: PredatorPreyLab,
      },
      quiz: [
        {
          q: "In the Lotka–Volterra model, how do the two curves relate?",
          choices: [
            "Both peak in exactly the same year",
            "The predator peaks follow the prey peaks after a delay",
            "The prey peaks follow the predator peaks after a short delay",
            "The predator curve is flat while the prey curve swings",
          ],
          answer: 1,
          explain:
            "Predators multiply only after prey has become plentiful, so their peak comes later: a quarter of a cycle later in the basic model.",
        },
        {
          q: "A broad insecticide kills 80 % of the aphids and 80 % of the ladybirds that eat them. What does the third Lotka–Volterra rule predict?",
          choices: [
            "The aphids recover first and may become more numerous than before",
            "The ladybirds recover first and wipe out the remaining aphids",
            "Both recover at the same speed and return to the old balance together",
            "Neither population can recover from so heavy a loss",
          ],
          answer: 0,
          explain:
            "Prey rebounds quickly once its predators are scarce, while the predators must wait for food. Equal losses to both favour the prey.",
        },
        {
          q: "What did the Hudson's Bay Company actually record?",
          choices: [
            "The number of living lynx and hares counted in yearly surveys",
            "The number of hares eaten by each lynx in a season",
            "The area of forest occupied by lynx across Canada",
            "The number of pelts that trappers brought in for sale",
          ],
          answer: 3,
          explain:
            "The famous curves are fur returns. They track the animals reasonably well, but also the effort of trappers and the fur market.",
        },
        {
          q: "What did the Yukon field experiments show about the snowshoe hare cycle?",
          choices: [
            "Lynx alone drive it; food supply has no measurable effect",
            "Food alone drives it; predators have no measurable effect",
            "Food and predation act together, and their joint effect is the largest",
            "The cycle is produced by the trappers themselves and does not exist in the wild",
          ],
          answer: 2,
          explain:
            "Keeping out predators roughly doubled hare numbers, extra food tripled them, and both together raised them about elevenfold: more than either alone.",
        },
        {
          q: "Gause's Didinium ate all its Paramecium prey and then starved. Which missing feature of the simple model does that point to?",
          choices: [
            "Real prey need a refuge or immigration to survive at low numbers",
            "Real predators grow exponentially without any food",
            "Real prey populations never have a carrying capacity of their own at all",
            "Real cycles are always caused by the seasons",
          ],
          answer: 0,
          explain:
            "In a small, uniform tube the prey had nowhere to hide. With a refuge, or with new arrivals from outside, predator and prey could persist.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "living-together",
      unitId: "u1",
      title: "Living Together: Competition and Partnership",
      subtitle:
        "Two species that need the same scarce thing cannot both win. See how niches keep competitors apart, and how other species live with, on and for each other.",
      buildsOn: ["population-growth"],
      Theory: () => (
        <>
          <h2>Competition</h2>
          <p>
            Whenever a resource is scarce, those who need it compete. <strong>Intraspecific</strong>
            competition, between members of one species, is the fiercest, because they need exactly the
            same things; it is what bends exponential growth into the logistic curve.
            <strong> Interspecific</strong> competition is between species that share some needs: beech
            and oak seedlings for light, barn owls and kestrels for voles.
          </p>

          <h2>Gause and the principle of competitive exclusion</h2>
          <p>
            In 1934 Georgii Gause grew two species of the single-celled <em>Paramecium</em> in tubes
            with a fixed daily ration of bacteria. Alone, each species grew logistically to a steady
            level. Together, <em>P. aurelia</em> always increased and <em>P. caudatum</em> always died
            out. From this and similar experiments comes the <strong>competitive exclusion
            principle</strong>: two species that depend on the same limiting resource in the same way
            cannot coexist for long; the one that uses it slightly better replaces the other.
          </p>
          <p>
            When Gause paired <em>P. caudatum</em> with <em>P. bursaria</em>, both survived. One fed on
            bacteria floating in the liquid, the other mostly on yeast at the bottom of the tube. They
            had divided the habitat.
          </p>

          <h2>The ecological niche</h2>
          <p>
            A species&rsquo; <strong>ecological niche</strong> is the full set of conditions it tolerates
            and resources it uses: what it eats, when it is active, where it nests, what temperatures it
            stands. The niche is not a place. It is closer to a profession than to an address. The
            competitive exclusion principle then reads: no two species can hold exactly the same niche in
            the same place for long.
          </p>
          <p>
            The range a species could use on its own is its <strong>fundamental niche</strong>; the part
            it actually occupies among competitors and enemies is its <strong>realised niche</strong>.
            Joseph Connell showed the difference on the Scottish coast around 1960. The small barnacle
            <em> Chthamalus</em> lives in a band high on the rocks, and the larger <em>Semibalanus</em>
            below it. When Connell removed <em>Semibalanus</em>, <em>Chthamalus</em> spread downwards
            and survived well. It had been confined to the top by its competitor, which crushed or
            undercut it. <em>Semibalanus</em> could not move up, because it dries out there.
          </p>

          <h2>Sharing by dividing</h2>
          <p>
            Similar species that do live together usually turn out to differ in some respect. Robert
            MacArthur watched five species of warbler feeding in the same spruce trees in the 1950s and
            found that each spent most of its time in a different part of the tree: one at the top, one
            near the trunk, one at the tips of the lower branches. This is <strong>resource
            partitioning</strong>. Over many generations competition can even shift the species
            themselves. Where two of Darwin&rsquo;s ground finches live on the same Galápagos island,
            their beak sizes differ more than where each lives alone, a pattern called
            <strong> character displacement</strong>.
          </p>
          <p>
            The Lotka–Volterra competition model puts a number on this. The <strong>competition
            coefficient</strong> α says how strongly one individual of the other species presses on you,
            compared with one of your own. With α = 1 the two are equivalent and only one persists. The
            less the diets overlap, the smaller α becomes, and the easier coexistence gets. The rule is
            that each species must limit itself more than it limits the other.
          </p>

          <h2>Living on, with and for each other</h2>
          <table>
            <thead>
              <tr>
                <th>Relationship</th>
                <th>Effect on the two partners</th>
                <th>Example</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Competition</td><td>− / −</td><td>beech and oak seedlings in the shade</td></tr>
              <tr><td>Predation, herbivory</td><td>+ / −</td><td>fox and vole; caterpillar and oak leaf</td></tr>
              <tr><td>Parasitism</td><td>+ / −</td><td>tick on a deer; mistletoe on an apple tree</td></tr>
              <tr><td>Mutualism</td><td>+ / +</td><td>bee and flower; tree and mycorrhizal fungus</td></tr>
              <tr><td>Commensalism</td><td>+ / 0</td><td>barnacles riding on a whale</td></tr>
            </tbody>
          </table>
          <p>
            A close, lasting association between two species is a <strong>symbiosis</strong>. In English
            the word covers mutualism, commensalism and parasitism alike; German textbooks usually
            reserve <em>Symbiose</em> for the mutually beneficial case. Mutualisms hold much of the
            living world together. About nine in ten land plant species have
            <strong> mycorrhiza</strong>: fungal threads in and around the roots that deliver water and
            phosphate and receive sugar. A lichen is a fungus housing algae or cyanobacteria. Reef
            corals depend on algae living in their cells, and cattle on the microbes of the rumen that
            digest cellulose for them.
          </p>
          <div className="callout note">
            <span className="co-title">The categories are not fixed</span>
            <p>
              The same pair can shift along the scale. A mycorrhizal fungus that helps a tree in poor
              soil can cost it more than it brings in fertilised soil. Cleaner fish remove parasites
              from larger fish but also take bites of healthy skin when they can. The table describes
              the net effect under given conditions, not the character of a species.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "How Different Is Different Enough?",
        intro: (
          <>
            <p>
              Two species feed along one food-size axis; each diet is a bell curve of the same width. The
              first slider moves the diets apart, and the lab computes the competition coefficient α
              from their overlap. The second slider sets the carrying capacity of species 2 (species 1
              has 100). Below, the model runs both from ten individuals each. Some settings settle
              within a few years and others take centuries, so the time chart adjusts its span to the
              time the two need, and a readout gives that time in years. On the right, each species
              has a line along which its growth is zero. Where and whether the lines cross decides the
              outcome.
            </p>
            <ul>
              <li>Put both diets in the same place and give species 2 a capacity of 110. Who wins, and how long does it take?</li>
              <li>Now move the diets apart until both persist. How large is α at that point?</li>
              <li>With the diets two niche widths apart, how unequal can the capacities be before one species is excluded?</li>
              <li>Set identical diets and equal capacities. Why can the model not name a winner?</li>
            </ul>
          </>
        ),
        Component: CompetitionLab,
      },
      quiz: [
        {
          q: "What does the competitive exclusion principle state?",
          choices: [
            "Predators always exclude their prey from the best habitats",
            "Members of one species never compete with each other",
            "Two species limited by the same resource in the same way cannot coexist for long",
            "Any two species in one habitat will drive each other extinct",
          ],
          answer: 2,
          explain:
            "Exclusion is expected only when the niches coincide. Species that differ enough in what they use can live side by side.",
        },
        {
          q: "Which statement describes an ecological niche best?",
          choices: [
            "The exact spot where an animal builds its nest and raises its young",
            "The geographic range of a species on a map",
            "The trophic level at which a species feeds",
            "The whole set of conditions and resources a species uses",
          ],
          answer: 3,
          explain:
            "The niche is the species' way of making a living: food, timing, space, tolerated conditions. It is a role, not a place.",
        },
        {
          q: "When Connell removed the barnacle Semibalanus from the lower shore, Chthamalus spread downwards. What does that show?",
          choices: [
            "The realised niche of Chthamalus is smaller than its fundamental niche",
            "Chthamalus cannot survive below the high-tide line at all",
            "The two barnacles are in a mutualism with each other",
            "Semibalanus has a much wider tolerance of drying out than Chthamalus has",
          ],
          answer: 0,
          explain:
            "Chthamalus could live lower down; competition kept it out. What a species could occupy alone is its fundamental niche, what it occupies in company its realised niche.",
        },
        {
          q: "Five warbler species feed in the same spruce trees, each mostly in a different part of the crown. This is an example of …",
          choices: [
            "competitive exclusion",
            "resource partitioning",
            "commensalism",
            "character displacement",
          ],
          answer: 1,
          explain:
            "By using different parts of the tree the warblers overlap less in what they take, which lets them coexist.",
        },
        {
          q: "A tree supplies sugar to a fungus on its roots, and the fungus supplies the tree with water and phosphate. What is this relationship?",
          choices: [
            "Parasitism, because the fungus lives on the tree",
            "Commensalism, because only one partner gains",
            "Competition, because both need phosphate",
            "Mutualism, because both partners gain",
          ],
          answer: 3,
          explain:
            "Mycorrhiza benefits both sides under normal conditions, which makes it a mutualism. Most land plants have it.",
        },
      ],
    },
  ],
};

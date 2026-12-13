import type { UnitModule } from "./types";
import { FisheryLab, QuadratLab, TallyLab } from "@/biome/components/labs/labs-unit6";

export const unit6: UnitModule = {
  unit: {
    id: "u6",
    num: 6,
    title: "People and the Biosphere",
    blurb:
      "How do you count the variety of life, and how do you use a living resource without destroying it? Sample a meadow, manage a fishery through good and bad years, and finish with a selection experiment on your own table.",
    track: "advanced",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "measuring-biodiversity",
      unitId: "u6",
      title: "Measuring Biodiversity",
      subtitle:
        "Nobody can count every organism in a forest. Learn how ecologists sample, which numbers they boil their samples down to, and what those numbers do and do not say.",
      buildsOn: ["patch-survey", "islands"],
      Theory: () => (
        <>
          <h2>Three levels of variety</h2>
          <p>
            <strong>Biodiversity</strong> is the variety of life, and it is usually described on three
            levels: <strong>genetic diversity</strong> within a species (the raw material you met with
            drift and selection), <strong>species diversity</strong> within a community, and the
            <strong> diversity of ecosystems</strong> in a landscape. This lesson deals mostly with the
            middle one, because it is the one most often measured.
          </p>
          <p>
            About two million species have been described and named. How many exist is not known. A
            widely quoted estimate from 2011 puts the number of species with cell nuclei at around
            8.7 million, with an uncertainty of more than a million either way, and other methods give
            quite different figures. For bacteria nobody has a reliable number. Most species on Earth
            have never been described.
          </p>

          <h2>Sampling</h2>
          <p>
            Since a complete count is impossible, ecologists count a sample and reason from it to the
            whole. For this to work the sample must be chosen without the collector&rsquo;s preferences
            getting in the way.
          </p>
          <ul>
            <li>
              <strong>Quadrats</strong> are frames of fixed size, often 1 m², placed at random
              positions (from random numbers, not &ldquo;wherever looks interesting&rdquo;). Everything
              inside is identified and counted. They suit plants and animals that stay put.
            </li>
            <li>
              <strong>Transects</strong> are lines along which you record at fixed intervals. They suit
              gradients: up a shore, from a wood into a meadow.
            </li>
            <li>
              For mobile animals there are traps, sweep nets, timed counts by sight or sound, camera
              traps, and increasingly traces of DNA filtered from water or soil.
            </li>
            <li>
              <strong>Mark and recapture</strong> estimates the size of an animal population. Catch
              and mark <em>M</em> animals and release them; later catch <em>C</em> animals, of which
              <em> R</em> carry a mark. If the marked ones have mixed evenly, then <em>R/C</em> equals
              <em> M/N</em>, so <em>N ≈ M · C / R</em>.
            </li>
          </ul>
          <p>
            The more you sample, the more species you find, quickly at first and then ever more slowly.
            A plot of species found against sampling effort, the <strong>species accumulation
            curve</strong>, shows whether you have nearly caught up with what is there: if it is still
            rising steeply, the list is far from complete. It also means that species counts from
            samples of different size must never be compared directly.
          </p>

          <h2>Richness and evenness</h2>
          <p>
            <strong>Species richness</strong> <em>S</em> is the number of species. It is the simplest
            measure and it is blind to abundance. A meadow with 91 plants of one grass and one plant
            each of nine other species has the same richness as a meadow with ten plants of each, yet
            the second is clearly the more varied. How equally the individuals are divided among the
            species is the <strong>evenness</strong>. Diversity indices combine the two.
          </p>
          <p>
            <strong>Simpson&rsquo;s index of diversity</strong> you have met in the first capstone. It is
            the probability that two individuals drawn at random belong to different species:
          </p>
          <div className="formula">
            1 − D = 1 − Σ n(n − 1) / (N(N − 1))
            <span className="note">n: individuals of one species, N: all individuals</span>
          </div>
          <p>
            The <strong>Shannon index</strong> comes from information theory and measures how uncertain
            you are about the species of the next individual you pick up:
          </p>
          <div className="formula">
            H′ = − Σ pᵢ · ln pᵢ
            <span className="note">pᵢ: share of species i among all individuals (n/N); ln: natural logarithm. For S equally common species, H′ = ln S</span>
          </div>
          <p>
            Dividing by the highest value possible for the number of species found gives the
            evenness on a scale from 0 to 1:
          </p>
          <div className="formula">
            J′ = H′ / ln S
          </div>
          <p>
            Simpson&rsquo;s index reacts mainly to the common species, Shannon&rsquo;s is more
            sensitive to rare ones. Neither is the right one. A careful study reports the richness and
            at least one index, and says how the sampling was done.
          </p>

          <h2>Diversity at different scales</h2>
          <p>
            The diversity of one site is called <strong>alpha diversity</strong>, the total diversity
            of a whole region <strong>gamma diversity</strong>. The difference in species composition
            between sites is <strong>beta diversity</strong>. Ten ponds with the same twenty species
            each and ten ponds with twenty different species each have the same alpha diversity, but
            the second region has ten times the gamma diversity. For conservation the distinction
            matters: where beta diversity is high, protecting one site saves little.
          </p>

          <h2>Where diversity is concentrated</h2>
          <p>
            Species are spread very unevenly. For most groups their number rises from the poles towards
            the tropics; a single hectare of Amazonian rainforest can hold more tree species than all
            of Europe north of the Alps. In 2000 Norman Myers and colleagues defined
            <strong> biodiversity hotspots</strong> as regions with at least 1,500 endemic species of
            vascular plants that have lost at least 70 % of their original vegetation. The 36 regions
            recognised today cover about 2.5 % of the land surface and hold about half of the
            world&rsquo;s plant species as endemics.
          </p>
          <div className="callout note">
            <span className="co-title">An index is not a verdict</span>
            <p>
              A higher index does not mean a more valuable site. A raised bog is naturally poor in
              species, and those it has live almost nowhere else; fertilise it, and the species count
              goes up while everything special about it is lost. Indices also treat a common weed and
              the last population of an orchid alike. They are tools for comparing like with like, such
              as one habitat over time or similar habitats under different management.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Throwing Quadrats",
        intro: (
          <>
            <p>
              Two meadows of 20 m by 15 m, each with the same eight plant species and about the same
              number of plants, in different proportions. Throw quadrats at random with the buttons, or
              tap the meadow to place one by hand. The lab pools the counts from all your quadrats and
              works out richness, Simpson&rsquo;s index, the Shannon index and evenness; the last
              readout gives the values for the whole meadow, which in the field you would never know.
              The lower chart shows the species found against the number of quadrats, for both sites.
            </p>
            <ul>
              <li>Throw one quadrat at site A, then five, then twenty. How do the indices change, and when do they settle?</li>
              <li>How many quadrats does it take to find all eight species at site A? And at site B?</li>
              <li>Which site has the higher richness, and which the higher diversity? What is the reason for the difference?</li>
              <li>Place ten quadrats by hand &ldquo;where it looks interesting&rdquo; and compare with ten random ones.</li>
            </ul>
          </>
        ),
        Component: QuadratLab,
      },
      problems: [
        {
          prompt:
            "A pitfall trap holds 11 ground beetles, 6 spiders and 3 woodlice. Calculate Simpson's index of diversity, 1 − Σ n(n − 1) / (N(N − 1)).",
          answer: 0.616,
          unit: "",
          tolerancePct: 2,
          hint: "N = 20. Add up n(n − 1) for the three groups: 110 + 30 + 6. Divide by N(N − 1) = 380 and subtract from 1.",
          explain: "Σ n(n − 1) = 146; 146 ÷ 380 = 0.384; 1 − 0.384 = 0.616. Two animals drawn at random belong to different groups in about 62 % of cases.",
        },
        {
          prompt:
            "A sample contains four species in exactly equal numbers. What is the Shannon index H′ (using natural logarithms)?",
          answer: 1.386,
          unit: "",
          tolerancePct: 1,
          hint: "Each pᵢ is 0.25. For S equally common species, H′ = ln S.",
          explain: "H′ = −4 × 0.25 × ln 0.25 = ln 4 = 1.386, the highest value that four species can give.",
        },
        {
          prompt:
            "A sample with five species has a Shannon index of H′ = 1.04. What is its evenness J′?",
          answer: 0.646,
          unit: "",
          tolerancePct: 2,
          hint: "J′ = H′ ÷ ln S, and ln 5 ≈ 1.609.",
          explain: "1.04 ÷ 1.609 = 0.646. The sample reaches about 65 % of the diversity five species could have; one or two of them dominate.",
        },
      ],
      quiz: [
        {
          q: "Two meadows each have ten plant species. In the first, one species makes up 91 % of the plants; in the second, all ten are equally common. How do the meadows compare?",
          choices: [
            "The first has both the higher richness and the higher diversity of the two",
            "Both have the same richness and the same diversity",
            "Both have the same richness, but the second has the higher diversity",
            "The second has the higher richness, but the same diversity",
          ],
          answer: 2,
          explain:
            "Richness only counts species: ten in each. Diversity indices also weigh evenness, which is far higher in the second meadow.",
        },
        {
          q: "Why should quadrats be placed at random positions?",
          choices: [
            "Because random positions are quicker to find again in the field",
            "So that the surveyor's preferences do not bias the sample",
            "Because plants grow at random positions too",
            "So that every quadrat contains the same number of species",
          ],
          answer: 1,
          explain:
            "People are drawn to conspicuous or flower-rich spots. Random placement makes the sample representative of the whole area, which is what allows the step from sample to site.",
        },
        {
          q: "You mark 40 snails and release them. A week later you catch 50 snails, 10 of them marked. What is the estimated population size?",
          choices: ["90", "100", "400", "200"],
          answer: 3,
          explain:
            "N ≈ M · C / R = 40 × 50 / 10 = 200. One fifth of the second catch was marked, so the 40 marked snails are about one fifth of the population.",
        },
        {
          q: "A species accumulation curve is still rising steeply after your last sample. What does that tell you?",
          choices: [
            "Many species at the site have not been found yet",
            "The site has been sampled completely and can be left",
            "The site has a very low diversity",
            "The samples were not taken at random",
          ],
          answer: 0,
          explain:
            "As long as each new sample adds species, the list is incomplete. Only when the curve flattens are you near the true richness.",
        },
        {
          q: "A species-poor raised bog is fertilised, and its species count rises. Why is that no gain for conservation?",
          choices: [
            "Because the Shannon index always falls when richness rises",
            "Because fertiliser reduces the number of individuals",
            "Because species counts cannot be compared over time",
            "Because the specialised bog species are replaced by common ones found everywhere",
          ],
          answer: 3,
          explain:
            "An index does not know which species it is counting. The bog's few specialists are irreplaceable; the newcomers grow in any ditch.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "conservation",
      unitId: "u6",
      title: "Conservation: Using Without Using Up",
      subtitle:
        "Species are being lost far faster than they arise. See what drives the losses, why even careful harvesting can end in collapse, and which measures have been shown to work.",
      buildsOn: ["population-growth", "measuring-biodiversity"],
      seeAlso: [
        { course: "nimbus", slug: "climate-change", label: { en: "Nimbus: Climate Change", de: "Nimbus: Klimawandel" } },
      ],
      Theory: () => (
        <>
          <h2>How fast are species being lost?</h2>
          <p>
            Extinction is part of evolution: most species that ever lived are gone. What matters is the
            rate. From the fossil record, the normal background rate is estimated at roughly one
            extinction per million species per year. The rates documented for well-known groups such as
            birds, mammals and amphibians over the last few centuries are tens to hundreds of times
            higher, and they are rising.
          </p>
          <p>
            The Red List of the International Union for Conservation of Nature (IUCN) had assessed
            about 166,000 species by 2024 and classed over 46,000 of them as threatened. Only a small
            fraction of all species has been assessed, mostly vertebrates and plants. The much quoted
            figure of about one million species threatened with extinction, from the 2019 report of the
            intergovernmental science body IPBES, is an extrapolation from the assessed groups to all
            the others. It is a reasoned estimate, not a count.
          </p>

          <h2>The five main causes</h2>
          <ol>
            <li>
              <strong>Loss and fragmentation of habitat</strong>: conversion to farmland, settlements
              and roads. On land this is by far the most important cause, and the species–area
              relationship tells you what to expect from it.
            </li>
            <li>
              <strong>Direct exploitation</strong>: fishing, hunting, logging. In the sea this is the
              most important cause.
            </li>
            <li>
              <strong>Climate change</strong>: zones shift faster than many species can follow; coral
              reefs bleach in heat waves.
            </li>
            <li>
              <strong>Pollution</strong>: nutrients from fertiliser, pesticides, plastic.
            </li>
            <li>
              <strong>Invasive species</strong>: organisms carried by people to places where they have
              no enemies. The brown tree snake, which reached the island of Guam with military cargo
              around 1950, wiped out ten of the island&rsquo;s twelve native forest bird species.
            </li>
          </ol>

          <h2>How much can you take? The idea of a sustainable yield</h2>
          <p>
            A population grows fastest at half its carrying capacity; you worked this out in the lesson
            on population growth. That suggests a harvesting rule: keep the stock at <em>K/2</em> and
            take exactly what grows each year. This largest harvest that could in theory be taken for
            ever is the <strong>maximum sustainable yield</strong> (MSY):
          </p>
          <div className="formula">
            MSY = r · K / 4
            <span className="note">for a stock that grows logistically; it is reached at a stock size of K/2</span>
          </div>
          <p>
            Fisheries were managed by this idea for decades, and it has a dangerous flaw. A fixed quota
            at the MSY is balanced on a knife edge. If the stock falls a little below <em>K/2</em>
            after a bad year, it now grows by <em>less</em> than the quota. The quota then takes more
            than the growth, the stock falls further, grows still less, and collapses. On top of this
            <em> r</em> and <em>K</em> are never known exactly, stock sizes are estimates with wide
            error margins, and quotas tend to be set at the optimistic end under economic pressure.
          </p>
          <p>
            The cod of the Grand Banks off Newfoundland had been fished for almost five hundred years.
            In the 1960s factory trawlers raised the catch to about 800,000 tonnes a year. The stock
            declined, the quotas remained too high, and in 1992, with the spawning stock at about one
            per cent of its earlier level, Canada closed the fishery. More than 35,000 people lost their
            work. Three decades later the stock has only partly recovered.
          </p>
          <p>
            Safer rules take a fixed <em>share</em> of the stock rather than a fixed tonnage, so that
            the catch falls automatically when the stock does; they aim below the MSY to leave a
            margin; and they include a threshold below which fishing stops. No-take marine reserves
            add a refuge, as in the predator–prey lab.
          </p>

          <h2>The tragedy of the commons, and its limits</h2>
          <p>
            A resource that everyone may use and nobody owns invites overuse: each fisher gets the full
            gain from one more net, while the damage is shared by all. Garrett Hardin called this the
            <strong> tragedy of the commons</strong> in 1968. The political scientist Elinor Ostrom
            later documented many communities, from Swiss alpine pastures to lobster fishers in Maine,
            that have managed common resources sustainably for generations through locally agreed
            rules, mutual monitoring and penalties. The tragedy is a risk where such rules are absent,
            and it can be avoided.
          </p>

          <h2>What works</h2>
          <ul>
            <li>
              <strong>Protected areas</strong>, if they are large enough, connected and actually
              enforced. In 2022 the parties to the UN biodiversity convention agreed to place 30 % of
              land and sea under protection by 2030.
            </li>
            <li>
              <strong>Legal protection and an end to persecution.</strong> The white-tailed eagle, the
              beaver, the wolf and the grey seal have returned to large parts of central Europe once
              hunting and the pesticide DDT had been banned.
            </li>
            <li>
              <strong>Captive breeding and reintroduction</strong> as a last resort. The California
              condor was down to 27 birds in 1987, all then taken into captivity; today there are more
              than 500, over half of them flying free. It remains dependent on constant care.
            </li>
            <li>
              <strong>Restoring habitats</strong>: rewetting drained bogs, removing weirs from rivers,
              letting forests age.
            </li>
            <li>
              <strong>Removing invasive species from islands.</strong> Eradicating rats has allowed
              seabird colonies to recover on hundreds of islands.
            </li>
          </ul>
          <div className="callout note">
            <span className="co-title">Why bother? Two kinds of reason</span>
            <p>
              One argument is practical. Ecosystems provide what economists call <em>ecosystem
              services</em>: pollination of crops, clean water, fertile soil, flood protection, carbon
              storage, fish and timber. The other is ethical: many people hold that other species have
              a value of their own, and that it is wrong to end a lineage that is millions of years
              old. Science can say what the consequences of a decision will be. Which of them a society
              accepts is a question of values.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Run a Fishery for a Century",
        intro: (
          <>
            <p>
              A fish stock with a carrying capacity of 1,000 kilotonnes that grows logistically; its
              maximum sustainable yield is 100 kt a year. Choose a harvest rule: a fixed quota in
              tonnes, or a fixed effort that takes a set share of whatever stock there is. The left
              chart shows stock and catch over a hundred years. The right chart shows the growth curve
              of the stock with the catch drawn against it. Then add good and bad years: growth varies
              at random from year to year, and the lab reports in how many of twenty further runs the
              stock collapses.
            </p>
            <ul>
              <li>Without variation, compare quotas of 90, 100 and 110 kt. What happens in each case?</li>
              <li>Set the quota to 90 kt and the variation to ± 30 %. How many of the twenty runs collapse?</li>
              <li>Find the effort that gives the same mean catch as that quota. How many runs collapse now?</li>
              <li>Which effort gives the highest mean catch, and at what stock size does it hold the stock?</li>
            </ul>
          </>
        ),
        Component: FisheryLab,
      },
      quiz: [
        {
          q: "On land, what is the most important cause of the current loss of species?",
          choices: [
            "Loss and fragmentation of habitat",
            "Collection of animals for zoos",
            "Natural climate cycles",
            "Competition between the native species",
          ],
          answer: 0,
          explain:
            "Conversion of forest, grassland and wetland into farmland and built-up land removes the space species need. In the sea, direct exploitation comes first.",
        },
        {
          q: "At what stock size does a logistically growing population yield the largest sustainable harvest?",
          choices: [
            "At the carrying capacity K, where the stock is largest",
            "As close to zero as possible, where growth per head is at its fastest",
            "At a quarter of the carrying capacity",
            "At half the carrying capacity, where the yearly growth is largest",
          ],
          answer: 3,
          explain:
            "Yearly growth r·N·(1 − N/K) peaks at N = K/2, with the value rK/4. That peak is the maximum sustainable yield.",
        },
        {
          q: "Why is a fixed quota equal to the maximum sustainable yield risky?",
          choices: [
            "Because it leaves too many fish, which then starve",
            "Because fish stocks do not grow logistically at any time",
            "Because after any dip below K/2 the stock grows by less than the quota and keeps falling",
            "Because the stock then rises above its carrying capacity",
          ],
          answer: 2,
          explain:
            "The quota equals the growth only at the very top of the curve. Below it, growth is smaller than the catch, and the gap widens as the stock shrinks.",
        },
        {
          q: "What is the advantage of taking a fixed share of the stock instead of a fixed tonnage?",
          choices: [
            "The catch is the same every year, which helps planning",
            "The catch falls automatically when the stock falls, which gives it room to recover",
            "No estimate of the stock size is needed",
            "The stock stays at its carrying capacity",
          ],
          answer: 1,
          explain:
            "A constant share means a small catch from a small stock. The rule corrects itself, at the price of catches that vary from year to year.",
        },
        {
          q: "What did Elinor Ostrom's studies of common resources show?",
          choices: [
            "That commonly used resources are always destroyed",
            "That communities can manage them sustainably with agreed rules, monitoring and penalties",
            "That only private ownership can prevent overuse",
            "That overuse stops by itself once a resource becomes scarce",
          ],
          answer: 1,
          explain:
            "Hardin's tragedy describes a commons without rules. Ostrom found many long-lived commons that work, and worked out what they share.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "selection-experiment",
      unitId: "u6",
      title: "Capstone: A Selection Experiment",
      subtitle:
        "Run natural selection on a table top. Paper prey, a patterned cloth and a hungry predator are enough to change a population over five generations, and a control shows what chance alone would do.",
      buildsOn: ["selection-in-action", "genetic-drift"],
      Theory: () => (
        <>
          <h2>The idea</h2>
          <p>
            You have seen selection in a simulation. In this capstone you produce it yourself, with
            data you collect, and you separate it from drift with a control. The prey are paper dots in
            four colours on a patterned cloth. The predator is a person who picks up dots as fast as
            possible. The dots that are not picked up &ldquo;reproduce&rdquo;. After five generations
            you compare the colours left with those you started with.
          </p>
          <p>
            You need: a piece of patterned cloth or wrapping paper of about 1 m × 1 m, preferably with
            a busy pattern in which one or two colours dominate; paper in four colours, one of which
            matches the cloth well and one of which contrasts strongly; a hole punch; four cups; a
            timer; and one or more helpers to be the predators. Allow about an hour and a half.
          </p>

          <div className="callout warn">
            <span className="co-title">Safety and tidiness</span>
            <ul>
              <li>Work indoors on a table or on the floor. Paper dots scattered outdoors are litter and are eaten by animals.</li>
              <li>If you prefer the outdoor version (pieces of coloured wool, 3 cm long, on a lawn), use a counted number of pieces, get the owner&rsquo;s permission, and pick up every piece at the end: count them back in.</li>
              <li>Outdoors, the usual rules apply: check for ticks afterwards, wash your hands, touch no fungi or unknown plants, and do not disturb nests.</li>
              <li>Keep hole punch, scissors and paper dots away from small children and pets.</li>
            </ul>
          </div>

          <h2>Step 1: a hypothesis</h2>
          <p>
            Before you start, write down which colour you expect to increase and which to decrease, and
            why. Also write down what you expect in the control, in which the predator cannot see. A
            hypothesis written afterwards is worth nothing.
          </p>

          <h2>Step 2: the starting population</h2>
          <p>
            Punch out 100 dots of each colour and keep them in separate cups; this is your supply.
            Count out 25 of each colour, 100 in all, and scatter them evenly over the cloth while the
            predator looks away.
          </p>

          <h2>Step 3: predation</h2>
          <p>
            The predator turns round and picks up dots one at a time, with one hand, always taking the
            first dot they notice, until exactly 50 have been taken. Speed matters: a predator who
            searches at leisure finds every colour. Have a second person count aloud. Fifty dots
            survive.
          </p>

          <h2>Step 4: reproduction</h2>
          <p>
            Collect the 50 survivors and count them by colour. Each survivor has one offspring of its
            own colour: for every surviving dot, add one of the same colour from the supply. You have
            100 dots again, in new proportions. Record the numbers in a table and scatter the new
            generation.
          </p>

          <h2>Step 5: five generations</h2>
          <p>
            Repeat steps 3 and 4 until you have the counts for generations 0 to 5. Change predators
            if you can, since a predator learns where to look.
          </p>

          <h2>Step 6: the control</h2>
          <p>
            Start again with 25 of each colour, but now the predator is blindfolded, or picks the 50
            dots with eyes closed from a bag into which you have put the generation. Nothing else
            changes. Any shift in colours here is due to chance alone: this is drift, in a population of
            fifty breeders. Run five generations as before.
          </p>

          <h2>Step 7: evaluate</h2>
          <p>
            Draw both runs as a chart: generation along the bottom, number of dots up the side, one
            line per colour. Then answer in writing:
          </p>
          <ul>
            <li>Which colours rose and which fell in the selection run? Does it fit your hypothesis?</li>
            <li>How large were the changes in the control? Is the change in the selection run clearly larger?</li>
            <li>Did a colour disappear? Could it come back? What would have to exist in a real population for that?</li>
            <li>
              In what ways is the model unlike nature? Some points to consider: offspring here are exact
              copies; there is no mutation; the &ldquo;trait&rdquo; is one colour with no gradation;
              the predator has one hunting method.
            </li>
          </ul>
          <p>
            If you have time, repeat the selection run on a cloth of a different colour. The same
            population, under different conditions, should evolve in a different direction. That is the
            best demonstration that selection has no goal of its own, and the environment sets the
            direction.
          </p>
          <div className="callout note">
            <span className="co-title">One run is one run</span>
            <p>
              With 100 dots, chance plays a real part even in the selection run. Scientists would
              repeat both treatments several times and compare the spread of results. If you can, pool
              your data with others who did the experiment, or run each treatment twice. Report honestly
              what happened, including a result that goes against your hypothesis.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Dry Run of the Camouflage Game",
        intro: (
          <>
            <p>
              A simulated version of the experiment, to show you what the data may look like before you
              collect your own. A hundred dots of four colours lie on the cloth; the predator removes
              fifty, taking each with a chance that grows with how strongly its colour stands out; each
              survivor leaves two dots of its own colour. Step through the five generations with the
              slider. With the blindfolded predator every dot is equally likely to be taken. Each run
              has a number, and the same number always replays the same run.
            </p>
            <ul>
              <li>On the green cloth, which colour wins, and how many generations does it take to become the majority?</li>
              <li>Change to the brown cloth with the same run number. What is different?</li>
              <li>Blindfold the predator and draw five new runs. How far do the colours wander by chance alone?</li>
              <li>Does a colour ever die out in the blindfolded runs? What does that tell you about small populations?</li>
            </ul>
          </>
        ),
        Component: TallyLab,
      },
      checklist: [
        { id: "materials", text: "Prepare a patterned cloth of about 1 m × 1 m and a supply of 100 paper dots in each of four colours, one matching the cloth and one contrasting with it." },
        { id: "safety", text: "Work indoors, keep dots and tools away from small children and pets; for the outdoor version get permission, count every piece back in, check for ticks and wash your hands." },
        { id: "hypothesis", text: "Write down before the first round which colours you expect to rise and fall with a sighted predator, and what you expect in the control." },
        { id: "selection-run", text: "Run five generations with a sighted predator: scatter 100 dots, remove exactly 50, double the survivors, and record the count of each colour every generation." },
        { id: "control-run", text: "Run five generations of the control with a blindfolded predator or a blind draw from a bag, recording the counts in the same way." },
        { id: "chart", text: "Draw a chart of both runs with generations 0 to 5 along the bottom and one line per colour." },
        { id: "evaluation", text: "Write an evaluation: compare the selection run with the control, judge your hypothesis, and name at least three ways in which the model differs from a real population." },
        { id: "second-cloth", text: "Repeat the selection run on a cloth of a different colour, or pool your results with someone else's, and describe what changes." },
        { id: "tidy-up", text: "Collect and count all dots at the end and leave the place as you found it." },
      ],
    },
  ],
};

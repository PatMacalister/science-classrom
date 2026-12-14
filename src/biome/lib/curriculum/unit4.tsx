import type { UnitModule } from "./types";
import { DriftLab, HardyWeinbergLab, SpeciationLab } from "@/biome/components/labs/labs-unit4";

export const unit4: UnitModule = {
  unit: {
    id: "u4",
    num: 4,
    title: "Mechanisms of Evolution",
    blurb:
      "Selection is one of several forces that change a population's genes. Meet chance as a force in its own right, learn the equation that says what happens when no force acts at all, and follow two populations until they can no longer interbreed.",
    track: "advanced",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "genetic-drift",
      unitId: "u4",
      title: "Genetic Drift: Evolution by Chance",
      subtitle:
        "In a small population, which alleles reach the next generation is partly a lottery. See how sampling alone can fix or erase an allele, and why bottlenecks leave a mark for thousands of years.",
      buildsOn: ["selection-in-action"],
      seeAlso: [
        { course: "helix", slug: "mendel", label: { en: "Helix: Mendel's Laws", de: "Helix: Mendels Regeln" } },
      ],
      Theory: () => (
        <>
          <h2>Evolution, defined by alleles</h2>
          <p>
            Most genes exist in several versions, called <strong>alleles</strong>. All the alleles of
            all the individuals in a population make up its <strong>gene pool</strong>, and the share
            of one allele among all copies of its gene is its <strong>allele frequency</strong>. With
            these terms evolution can be defined precisely: it is a change of allele frequencies in a
            population over generations. Selection is one cause. This lesson is about another, which
            involves no advantage at all.
          </p>

          <h2>Sampling error</h2>
          <p>
            Toss a fair coin ten times and you will often get six or seven heads; toss it ten thousand
            times and the share of heads will be very close to one half. The next generation of a
            population is a sample of the alleles of the present one. Which individuals happen to die
            in a storm, which gametes happen to meet, is partly chance. In a small population the
            sample is small, and allele frequencies jump about from one generation to the next. This
            random change is <strong>genetic drift</strong>.
          </p>
          <p>Drift has four properties worth remembering:</p>
          <ul>
            <li>It has no direction. An allele is as likely to rise as to fall, whatever it does for its carrier.</li>
            <li>It is strong in small populations and weak in large ones.</li>
            <li>
              It ends in <strong>fixation</strong> or loss. Sooner or later one allele reaches a
              frequency of 1 and the others are gone, unless mutation or migration brings them back.
            </li>
            <li>
              It removes variation within a population and makes separate populations different from
              one another, since each drifts its own way.
            </li>
          </ul>
          <p>
            For an allele with no effect on fitness, the probability of eventually being fixed is
            simply its present frequency: an allele at 20 % will take over in 20 % of cases and vanish
            in 80 %. The average share of heterozygous individuals falls by a fraction 1/(2N) each
            generation:
          </p>
          <div className="formula">
            H<sub>t</sub> = H₀ · (1 − 1/(2N))<sup>t</sup>
            <span className="note">H: share of heterozygotes, N: number of breeding individuals, t: generations. With N = 10, 5 % of the remaining variation is lost per generation; with N = 1,000 it is 0.05 %</span>
          </div>

          <h2>Bottlenecks</h2>
          <p>
            When a population is reduced to a few individuals for a time, the survivors carry only part
            of the original gene pool, and drift is strong while numbers are low. This is the
            <strong> bottleneck effect</strong>. The loss of variation remains long after numbers have
            recovered, because new variation arises only slowly through mutation.
          </p>
          <p>
            Northern elephant seals were hunted for their oil until, by the 1890s, only a few dozen
            were left on one Mexican island. Under protection they have recovered to well over 150,000,
            yet their genetic variation is far lower than that of the southern elephant seal, which was
            hunted less severely. Cheetahs show similarly low variation, which points to bottlenecks in
            their more distant past.
          </p>

          <h2>Founders</h2>
          <p>
            The same happens when a few individuals start a new population: on an island, in a lake, or
            in a human community that marries within itself. The founders carry a small and
            unrepresentative sample of alleles. This <strong>founder effect</strong> explains why some
            rare hereditary conditions are common in particular communities. On the Pacific atoll of
            Pingelap a typhoon around 1775 and the famine after it left about twenty survivors. One of
            them carried a recessive allele for complete colour blindness (achromatopsia). Today
            several per cent of the islanders have the condition, against roughly 1 in 30,000
            elsewhere.
          </p>

          <h2>Drift and selection together</h2>
          <p>
            Drift and selection act at the same time. In a large population even a slight advantage
            wins out, because the random jumps are tiny. In a small population chance can override
            selection: a useful allele may be lost and a mildly harmful one fixed. As a rule of thumb,
            drift dominates when the selective advantage is smaller than about 1/(2N). This is one
            reason why very small populations of endangered species are at risk even when their habitat
            is protected: they lose variation, and harmful recessive alleles come together more often
            through inbreeding.
          </p>
          <div className="callout note">
            <span className="co-title">N is not the head count</span>
            <p>
              What counts for drift is the number of individuals that actually breed, and how evenly
              they contribute. A herd of 500 in which ten males father all the calves drifts like a much
              smaller population. This <em>effective population size</em> is usually well below the
              census size.
            </p>
          </div>
          <p>
            At the level of DNA, much variation makes little or no difference to fitness. The Japanese
            geneticist Motoo Kimura argued in 1968 that most changes in DNA sequences over time are
            therefore due to drift rather than selection. This <em>neutral theory</em> is the basis of
            the molecular clock from the last unit: neutral changes accumulate at a roughly steady
            rate.
          </p>
        </>
      ),
      lab: {
        title: "Twenty Populations, One Allele",
        intro: (
          <>
            <p>
              Twenty separate populations of the same size start with the same frequency of allele A.
              Each generation the lab draws the 2N gene copies of the next generation at random from the
              present one; nothing else acts. The left chart follows A in each population over 200
              generations. The right chart shows the mean share of heterozygotes across the twenty,
              with the expected decline as a dashed line. The bottleneck switch cuts every population to
              five individuals for five generations from generation 50. Runs are numbered and can be
              replayed.
            </p>
            <ul>
              <li>Compare N = 10 with N = 500. By which generation have half the populations lost one allele?</li>
              <li>With N = 25 and a starting frequency of 0.2, in how many of the twenty populations is A fixed? Draw several new runs and average.</li>
              <li>Set N = 500 and switch the bottleneck on. What do five generations at five individuals do?</li>
              <li>Does the mean frequency across all twenty populations change much, even when each one changes a lot?</li>
            </ul>
          </>
        ),
        Component: DriftLab,
      },
      quiz: [
        {
          q: "What is genetic drift?",
          choices: [
            "The movement of alleles between populations through migrants",
            "A change in allele frequencies caused by better-adapted individuals leaving more offspring",
            "The appearance of new alleles through errors in copying DNA",
            "A random change in allele frequencies from one generation to the next",
          ],
          answer: 3,
          explain:
            "Drift is sampling error: the next generation's alleles are a chance sample of this one's. It needs no difference in fitness.",
        },
        {
          q: "In which population does drift change allele frequencies fastest?",
          choices: [
            "In one with 20 breeding individuals",
            "In one with 2,000 breeding individuals",
            "In one with 200,000 breeding individuals",
            "Equally fast in all, since chance does not depend on size",
          ],
          answer: 0,
          explain:
            "The smaller the sample, the larger the chance deviation. Heterozygosity falls by about 1/(2N) per generation: 2.5 % with N = 20, 0.025 % with N = 2,000.",
        },
        {
          q: "A neutral allele has a frequency of 0.1 in a population. What is the probability that drift will eventually fix it?",
          choices: [
            "0 %, since rare alleles are always lost in the end",
            "50 %, since it can only go up or down",
            "10 %, the same as its present frequency",
            "100 %, given enough time",
          ],
          answer: 2,
          explain:
            "With no selection every gene copy has the same chance of becoming the ancestor of all later copies. An allele that makes up 10 % of the copies wins 10 % of the time.",
        },
        {
          q: "Northern elephant seals number over 150,000 again but have very little genetic variation. Why?",
          choices: [
            "Large populations always lose variation quickly",
            "Hunting reduced them to a few dozen animals, and variation lost in a bottleneck returns only slowly",
            "Seals mutate less than other mammals",
            "Selection has removed all alleles but the best ones",
          ],
          answer: 1,
          explain:
            "Numbers can recover within decades. Lost alleles can only come back by new mutation, which takes thousands of generations.",
        },
        {
          q: "On Pingelap, complete colour blindness is far more common than elsewhere. What is the usual explanation?",
          choices: [
            "Colour blindness is an advantage on a tropical island",
            "A founder effect: one of the few survivors of a typhoon carried the allele",
            "The bright sunlight on the atoll causes the same mutation in every generation",
            "Migrants keep bringing the allele from the mainland",
          ],
          answer: 1,
          explain:
            "Among about twenty survivors, one carrier means a high starting frequency. The condition spread with the descendants. It was chance, not advantage.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "hardy-weinberg",
      unitId: "u4",
      title: "Hardy–Weinberg: The Population That Stands Still",
      subtitle:
        "To see that something is changing, you need to know what no change looks like. One short equation describes a population in which nothing evolves, and so measures everything that does.",
      buildsOn: ["genetic-drift"],
      seeAlso: [
        { course: "helix", slug: "mendel", label: { en: "Helix: Mendel's Laws", de: "Helix: Mendels Regeln" } },
      ],
      Theory: () => (
        <>
          <h2>A puzzle from 1908</h2>
          <p>
            After Mendel&rsquo;s laws were rediscovered, some biologists reasoned that a dominant allele
            ought to spread through a population by itself until three quarters of all individuals
            showed it. The English mathematician G. H. Hardy and the German physician Wilhelm Weinberg
            showed independently, both in 1908, that this is wrong. Inheritance alone changes nothing.
            Dominance describes how an allele shows in a heterozygote, and has no bearing on how often
            the allele is passed on.
          </p>

          <h2>From allele frequencies to genotype frequencies</h2>
          <p>
            Take one gene with two alleles, <em>A</em> and <em>a</em>. Call the frequency of <em>A</em>
            in the gene pool <em>p</em> and that of <em>a</em> <em>q</em>. There are no other alleles,
            so
          </p>
          <div className="formula">p + q = 1</div>
          <p>
            If mating is random, forming the next generation is like drawing two alleles at random from
            the pool. The chance of drawing <em>A</em> twice is <em>p · p</em>; of drawing <em>a</em>
            twice, <em>q · q</em>; of drawing one of each, in either order, <em>2 · p · q</em>:
          </p>
          <div className="formula">
            p² + 2pq + q² = 1
            <span className="note">p²: share of AA individuals, 2pq: share of Aa, q²: share of aa</span>
          </div>
          <p>
            Count the alleles in that new generation and you get <em>p</em> and <em>q</em> again. The
            allele frequencies do not change, and the genotype frequencies settle at these values after
            a single generation of random mating. This state is the <strong>Hardy–Weinberg
            equilibrium</strong>.
          </p>

          <h2>The five conditions</h2>
          <p>The equilibrium holds exactly only if:</p>
          <ol>
            <li>the population is very large (no drift);</li>
            <li>mating is random with respect to the gene;</li>
            <li>there is no selection: all genotypes survive and reproduce equally;</li>
            <li>there is no mutation;</li>
            <li>there is no migration (no gene flow).</li>
          </ol>
          <p>
            No real population meets all five. That is the point. The equation is a
            <strong> null model</strong>: it describes what you would see if no evolutionary force were
            acting. When the genotype counts in a real population depart from it, at least one
            condition is violated, and the direction of the departure hints at which. Hardy–Weinberg is
            for population genetics what the law of inertia is for mechanics. A body on which no force
            acts keeps its velocity, and nobody concludes from this that forces do not exist.
          </p>

          <h2>Using it: how common are carriers?</h2>
          <p>
            For a recessive condition only the <em>aa</em> individuals can be recognised. Their share is
            <em> q²</em>, so <em>q</em> is its square root, and the share of healthy carriers follows as
            <em> 2pq</em>. Cystic fibrosis affects about 1 newborn in 2,500 in populations of European
            descent:
          </p>
          <div className="formula">
            q² = 1/2500 = 0.0004 &nbsp;→&nbsp; q = 0.02 &nbsp;→&nbsp; 2pq = 2 · 0.98 · 0.02 ≈ 0.039
            <span className="note">about 1 person in 25 carries one copy without being ill</span>
          </div>
          <p>
            This explains why rare recessive alleles are so persistent. When <em>q</em> is small, almost
            all copies of the allele sit in heterozygotes, where selection cannot see them. Here there
            are about a hundred carriers for every affected person.
          </p>

          <h2>Testing a population</h2>
          <p>
            Where all three genotypes can be told apart, the model can be tested. Count the genotypes,
            work out <em>p</em> from the counts, compute the expected numbers and compare. In a sample
            of 1,000 people typed for the MN blood group, for instance, one might find 298 MM, 489 MN
            and 213 NN. That gives <em>p</em> = (2 · 298 + 489)/2000 = 0.5425, and expected numbers of
            294, 496 and 209, which is a close fit.
          </p>
          <p>
            A shortage of heterozygotes suggests inbreeding or a sample mixed from separate populations;
            a surplus can mean that heterozygotes survive better. The best-known case is the sickle-cell
            allele. In regions with malaria, people with one copy are partly protected from the
            disease, while those with two copies have sickle-cell anaemia. Selection in favour of the
            heterozygote keeps both alleles in the population.
          </p>
          <div className="callout note">
            <span className="co-title">What a good fit does not prove</span>
            <p>
              Agreement with Hardy–Weinberg proportions does not show that no evolution is taking
              place. The test compares genotypes within one generation and is not very sensitive; weak
              selection or slow drift can be at work without disturbing the proportions noticeably. To
              see evolution you must compare allele frequencies across generations.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Push It Off Balance",
        intro: (
          <>
            <p>
              One gene, two alleles, an effectively infinite population with random mating. The bars
              show the three genotype frequencies in the chosen generation, the middle chart follows p
              over a hundred generations, and the right chart shows the Hardy–Weinberg curves p², 2pq
              and q² with the present state marked. With all forces at zero the population stays where
              you put it. Then switch on selection against one genotype (its fitness becomes 1 − s),
              migration from a neighbouring population in which p = 0.1, or mutation from A to a.
            </p>
            <ul>
              <li>With no forces, set p to several values and move through the generations. Does anything change?</li>
              <li>At which p is the share of heterozygotes largest, and how large is it?</li>
              <li>Select against aa with s = 1 (a lethal recessive condition), starting from p = 0.5. How fast does q fall at first, and how fast after 50 generations? Why does it slow down?</li>
              <li>Select against the heterozygote, starting just above and just below p = 0.5. What happens?</li>
              <li>Compare the speed of mutation at its highest setting with weak selection (s = 0.05).</li>
            </ul>
          </>
        ),
        Component: HardyWeinbergLab,
      },
      problems: [
        {
          prompt:
            "A recessive hereditary condition affects 1 in 2,500 newborns. Assuming Hardy–Weinberg equilibrium, what is the frequency q of the recessive allele?",
          answer: 0.02,
          unit: "",
          tolerancePct: 1,
          hint: "Affected individuals are aa, with frequency q². Take the square root of 1/2500.",
          explain: "q² = 1/2500 = 0.0004, so q = √0.0004 = 0.02. Two in every hundred gene copies are the recessive allele.",
        },
        {
          prompt:
            "For the same condition (q = 0.02), what share of the population are heterozygous carriers? Give the answer as a decimal fraction.",
          answer: 0.0392,
          unit: "",
          tolerancePct: 1,
          hint: "Carriers are Aa, with frequency 2pq, and p = 1 − q.",
          explain: "p = 0.98, so 2pq = 2 × 0.98 × 0.02 = 0.0392, about 1 in 25. Carriers outnumber affected people by about 98 to 1.",
        },
        {
          prompt:
            "In a population of 500 snails, the allele A for a banded shell has a frequency of 0.7. How many heterozygous snails does the Hardy–Weinberg equation predict?",
          answer: 210,
          unit: "snails",
          tolerancePct: 1,
          hint: "Share of heterozygotes = 2pq with q = 0.3. Multiply by the population size.",
          explain: "2 × 0.7 × 0.3 = 0.42, and 0.42 × 500 = 210 snails. The rest: 245 AA and 45 aa.",
        },
      ],
      quiz: [
        {
          q: "What does the Hardy–Weinberg principle say?",
          choices: [
            "Dominant alleles spread until three quarters of the population show them",
            "Without evolutionary forces, allele and genotype frequencies stay the same from generation to generation",
            "Every population loses its recessive alleles in the long run",
            "Allele frequencies in natural populations never change",
          ],
          answer: 1,
          explain:
            "Inheritance alone reshuffles alleles without changing their frequencies. Change requires drift, selection, mutation, migration or non-random mating.",
        },
        {
          q: "The frequency of allele A is p = 0.6. What share of the population is heterozygous at equilibrium?",
          choices: ["0.16", "0.24", "0.36", "0.48"],
          answer: 3,
          explain: "q = 0.4, so 2pq = 2 × 0.6 × 0.4 = 0.48. The other two shares are p² = 0.36 and q² = 0.16.",
        },
        {
          q: "Why do biologists use an equation whose conditions no real population meets?",
          choices: [
            "As a null model: departures from it show that some evolutionary force is acting",
            "Because it holds exactly for all animal populations, though not for those of plants",
            "Because it predicts which alleles will be favoured by selection",
            "Because it proves that populations do not evolve",
          ],
          answer: 0,
          explain:
            "It plays the part that the law of inertia plays in physics. It states what happens when nothing acts, so that a deviation can be noticed and measured.",
        },
        {
          q: "Why is selection so slow to remove a rare, harmful recessive allele?",
          choices: [
            "Recessive alleles mutate back faster than they are removed",
            "Rare alleles are protected by genetic drift",
            "Nearly all its copies are in healthy heterozygotes, where selection cannot act on them",
            "Selection only acts on dominant alleles",
          ],
          answer: 2,
          explain:
            "With q = 0.02, only 0.04 % of people are aa, but almost 4 % are carriers. The allele is hidden where it does no harm.",
        },
        {
          q: "A sample fits the Hardy–Weinberg proportions well. What can you conclude?",
          choices: [
            "No strong disturbance is visible at this gene, though weak forces may still act",
            "The population has definitely not evolved at this or any other gene for many generations",
            "The population is certain to be infinitely large",
            "The alleles of this gene have no effect on the organism",
          ],
          answer: 0,
          explain:
            "The test is a snapshot of one generation and not very sensitive. Evolution shows in allele frequencies that change over time.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "speciation",
      unitId: "u4",
      title: "Speciation: How One Becomes Two",
      subtitle:
        "A species splits when two of its populations stop exchanging genes for long enough. Find out what counts as a species, what keeps species apart, and what happens when separated populations meet again.",
      buildsOn: ["genetic-drift", "selection-in-action"],
      Theory: () => (
        <>
          <h2>What is a species?</h2>
          <p>
            The most used definition is the <strong>biological species concept</strong>, put in its
            modern form by Ernst Mayr in 1942. A species is a group of populations whose members can
            interbreed in nature and produce fertile offspring, and which is reproductively isolated
            from other such groups. Horse and donkey are separate species by this test: they can
            produce a mule, but the mule is sterile.
          </p>
          <p>
            The definition has limits, and biologists know them. It cannot be applied to organisms that
            reproduce without sex, such as bacteria, or to fossils. Many good species, plants
            especially, do hybridise now and then. And since speciation is gradual, there are pairs
            caught halfway. In practice species are also recognised by their form, their ecology and
            their DNA. That the borderline cases exist is just what one expects if species arise from
            one another.
          </p>

          <h2>Gene flow holds a species together</h2>
          <p>
            Migrants that breed in their new population carry alleles with them. This
            <strong> gene flow</strong> keeps the populations of a species similar; even a few migrants
            per generation are enough to stop them drifting far apart. Speciation therefore requires
            that gene flow be interrupted or strongly reduced.
          </p>

          <h2>Allopatric speciation: separated by geography</h2>
          <p>
            The commonest route begins with a geographic barrier: a mountain range rises, a river
            changes course, a sea level changes, a few individuals reach an island. From then on the two
            populations evolve independently. Different mutations arise, drift takes different turns,
            and selection differs if the habitats do. If the separation lasts long enough, the two can
            no longer interbreed successfully when they meet again. This is <strong>allopatric
            speciation</strong>.
          </p>
          <p>
            The Isthmus of Panama closed about three million years ago and cut the tropical sea in two.
            Snapping shrimps on the Pacific and Caribbean sides now form pairs of sister species, each
            more closely related to its counterpart across the land than to its neighbours, and members
            of a pair will hardly mate with each other in the laboratory.
          </p>

          <h2>Adaptive radiation</h2>
          <p>
            Where a founder reaches a place with many unused ways of making a living, one species can
            give rise to many in a short time. From a single ancestor that reached the Galápagos two to
            three million years ago, about eighteen species of Darwin&rsquo;s finches have evolved, with
            beaks for cracking seeds, probing cactus flowers and catching insects. Lake Victoria, which
            was dry about 15,000 years ago, holds some 500 species of cichlid fish found nowhere else.
          </p>

          <h2>Without a geographic barrier</h2>
          <p>
            Speciation within one area, <strong>sympatric speciation</strong>, is harder, because gene
            flow works against it, but it does occur. In plants it can happen at a stroke through
            <strong> polyploidy</strong>: a doubling of the chromosome set gives a plant that can no
            longer cross back with its parents. Two species of goatsbeard (<em>Tragopogon</em>) arose
            in this way in the north-western United States within the twentieth century, from European
            species introduced there. In animals, a switch to a new host can start the process: some
            North American hawthorn flies moved to apple trees in the nineteenth century, and the two
            races now breed at different times.
          </p>

          <h2>What keeps species apart</h2>
          <table>
            <thead>
              <tr>
                <th>Barrier</th>
                <th>How it works</th>
                <th>Example</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Habitat</td><td>the two never meet</td><td>one lives in the canopy, one on the ground</td></tr>
              <tr><td>Timing</td><td>they breed at different times</td><td>frogs calling in early and in late spring</td></tr>
              <tr><td>Behaviour</td><td>signals are not recognised</td><td>bird song, firefly flash patterns</td></tr>
              <tr><td>Mechanical or gametic</td><td>mating or fertilisation fails</td><td>pollen that cannot grow on a foreign stigma</td></tr>
              <tr><td>Hybrid inviability or sterility</td><td>hybrids die early or cannot reproduce</td><td>the mule</td></tr>
            </tbody>
          </table>
          <p>
            The first four act before fertilisation (prezygotic), the last one after it (postzygotic).
          </p>

          <h2>When they meet again</h2>
          <p>Three outcomes are possible when separated populations come back into contact:</p>
          <ul>
            <li><strong>Fusion.</strong> If hybrids do as well as their parents, genes flow freely and the differences fade.</li>
            <li>
              <strong>A stable hybrid zone.</strong> If hybrids do somewhat worse, a narrow belt of
              mixing can persist. The all-black carrion crow of western Europe and the grey-and-black
              hooded crow of the east meet in such a zone, which runs through Germany roughly along the
              Elbe and is nowhere more than about 150 km wide.
            </li>
            <li>
              <strong>Completed speciation.</strong> If hybrids fail, individuals that avoid mating
              with the other form leave more offspring, and selection strengthens the barriers before
              fertilisation. This is called <em>reinforcement</em>.
            </li>
          </ul>
          <div className="callout note">
            <span className="co-title">How long does it take?</span>
            <p>
              There is no fixed time. A polyploid plant species can arise in one generation; the Lake
              Victoria cichlids took at most about 15,000 years; many pairs of birds and mammals needed a
              million years or more of separation. Speciation is usually a by-product of populations
              going their separate ways. There is no drive towards it.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Apart and Together Again",
        intro: (
          <>
            <p>
              Two populations live in neighbouring valleys. A barrier holds back migrants for the time
              you choose; then it lifts. Each population&rsquo;s trait is pulled towards the optimum of
              its own valley, migrants pull the two together, and while few migrants cross, genetic
              incompatibilities accumulate, which lower the fitness of hybrids. After the barrier
              lifts, genes can flow only as well as hybrids survive. This is a toy model: every rate in
              it is invented for illustration, chosen to show how the pieces interact, and no real
              species pair is being simulated.
            </p>
            <ul>
              <li>The lab opens with a long separation, and the readout names the outcome: two species. Press the other two examples. What did each one change, and how does it end?</li>
              <li>Keep a complete barrier and a habitat difference of 3.0. How long must the separation last for the two to stay apart afterwards?</li>
              <li>With 20,000 generations apart, lower the barrier strength one step at a time. How leaky may the barrier be before speciation fails?</li>
              <li>Make the habitats identical with a complete barrier. Can the populations still become separate species? What is driving it then?</li>
              <li>A hybrid zone ends with a hybrid fitness between 0.2 and 0.8. Which habitat differences can hold one, and what would you see in the field?</li>
            </ul>
          </>
        ),
        Component: SpeciationLab,
      },
      quiz: [
        {
          q: "According to the biological species concept, what makes two populations separate species?",
          choices: [
            "They look clearly different from each other",
            "They live in different countries or on different continents altogether",
            "They do not interbreed in nature to produce fertile offspring",
            "They have different numbers of individuals",
          ],
          answer: 2,
          explain:
            "The criterion is reproductive isolation. Appearance can mislead in both directions: some species look alike, and some very different-looking forms belong to one species.",
        },
        {
          q: "Why does gene flow work against speciation?",
          choices: [
            "It introduces harmful mutations into both populations",
            "It keeps mixing the gene pools, so differences cannot build up",
            "It reduces the size of both populations",
            "It makes selection act in the same direction in every population",
          ],
          answer: 1,
          explain:
            "Migrants that breed carry alleles across. As long as enough of them do, the populations stay one gene pool.",
        },
        {
          q: "Snapping shrimps on either side of the Isthmus of Panama form pairs of sister species. What kind of speciation is this?",
          choices: [
            "Sympatric speciation by polyploidy within one shared habitat",
            "Adaptive radiation on an island",
            "Speciation by hybridisation",
            "Allopatric speciation after a geographic barrier arose",
          ],
          answer: 3,
          explain:
            "The land bridge split each ancestral population into a Pacific and a Caribbean half, which then evolved separately for about three million years.",
        },
        {
          q: "A horse and a donkey can produce a mule, which is sterile. Which kind of barrier is this?",
          choices: [
            "A postzygotic barrier: the hybrid cannot reproduce",
            "A prezygotic barrier: the two do not recognise each other",
            "A habitat barrier: the two never meet",
            "A timing barrier: the two breed in different seasons",
          ],
          answer: 0,
          explain:
            "Fertilisation succeeds and a healthy animal develops, but it cannot pass on genes. The barrier acts after the zygote has formed.",
        },
        {
          q: "Two populations meet again after a long separation, and their hybrids are just as fertile and healthy as the parents. What is the likely outcome?",
          choices: [
            "Reinforcement: the barriers to mating grow stronger",
            "A narrow, stable hybrid zone",
            "Both populations go extinct",
            "Fusion: the differences fade as genes flow freely",
          ],
          answer: 3,
          explain:
            "Without any disadvantage for hybrids nothing holds the gene pools apart. They merge, and the separation leaves no lasting trace.",
        },
      ],
    },
  ],
};

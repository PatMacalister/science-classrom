import type { UnitModule } from "./types";
import Mol, { MolRow } from "@/carbon/components/Mol";
import { MirrorLab, ProfileLab, SpectraLab } from "@/carbon/components/labs/labs-unit4";

export const unit4: UnitModule = {
  unit: {
    id: "u4",
    num: 4,
    track: "advanced",
    title: "Three Dimensions and Evidence",
    blurb:
      "Two molecules can have the same atoms joined in the same order and still be as different as a left and a right hand. Learn why that matters to your nose and to medicine, how chemists find out what a molecule looks like without ever seeing it, and what happens on the way from starting material to product.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "chirality",
      unitId: "u4",
      title: "Chirality: Left and Right Molecules",
      subtitle:
        "A carbon with four different neighbours comes in two mirror-image forms that no amount of turning makes equal. Living things can tell them apart.",
      buildsOn: ["isomers"],
      seeAlso: [{ course: "catalyst", slug: "molecular-shapes", label: { en: "Catalyst: Molecular Shapes", de: "Catalyst: Molekülgestalt" } }],
      Theory: () => (
        <>
          <h2>Hands and molecules</h2>
          <p>
            Your left hand and your right hand are built from the same parts in the same order:
            thumb, index finger, and so on. They are mirror images of each other. And yet you cannot
            lay one on top of the other so that everything matches. A left glove does not fit a
            right hand. Objects with this property are called <strong>chiral</strong>, from the
            Greek word for hand. A ball or a plain mug is not chiral: its mirror image is the same
            object again.
          </p>
          <p>
            Molecules are three-dimensional objects, and they can be chiral too.
          </p>

          <h2>The carbon with four different neighbours</h2>
          <p>
            A carbon with four single bonds sits at the centre of a tetrahedron. If all four
            neighbours are different, there are exactly two ways to arrange them in space, and the
            two arrangements are mirror images that cannot be turned into each other. Such a carbon
            is a <strong>stereocentre</strong>. If two of the four neighbours are equal, that
            carbon is not a stereocentre: swapping the two equal neighbours changes nothing, so
            its mirror image is identical to the original.
          </p>
          <MolRow>
            <Mol smiles="CC(O)CC" highlight={[1]} label="Butan-2-ol: the second carbon carries H, OH, a methyl group and an ethyl group" caption="butan-2-ol: H, OH, CH₃, C₂H₅ on one carbon: chiral" />
            <Mol smiles="CC(O)C" highlight={[1]} label="Propan-2-ol: the middle carbon carries H, OH and two methyl groups" caption="propan-2-ol: two CH₃ groups on the carbon: not chiral" />
          </MolRow>
          <p>
            The two mirror-image forms are called <strong>enantiomers</strong>. They are isomers of
            a special kind, <strong>stereoisomers</strong>: the same atoms are joined in the same
            order, and only the arrangement in space differs. To tell them apart in names, chemists
            use the letters (<em>R</em>) and (<em>S</em>), assigned by a set of priority rules. A
            1:1 mixture of both is a <strong>racemate</strong>.
          </p>

          <h2>What is the same, what is different</h2>
          <p>
            Enantiomers have the same melting point, boiling point, density and solubility. They
            react in the same way with ordinary reagents. Towards anything that is not itself
            chiral, they are indistinguishable. Two things tell them apart:
          </p>
          <ul>
            <li>
              <strong>Polarised light.</strong> A solution of one enantiomer rotates the plane of
              polarised light to the right, the other by the same angle to the left. This is where
              the old name “optical isomers” comes from.
            </li>
            <li>
              <strong>Other chiral things.</strong> A right hand feels the difference between a
              right and a left glove. In the same way, a chiral molecule interacts differently with
              the two enantiomers of another chiral molecule.
            </li>
          </ul>

          <h2>Life is one-handed</h2>
          <p>
            Here is why this is far more than a curiosity. Proteins are built from amino acids, and
            of the twenty standard amino acids nineteen are chiral. Living things use only one of
            the two forms, the one called L. Sugars are chiral as well, and living things use the D
            form. So every enzyme and every receptor in your body is itself chiral, a glove of one
            hand, and it can tell left-handed molecules from right-handed ones.
          </p>
          <p>
            Your nose proves it. The molecule carvone exists in two enantiomers. One smells of
            spearmint, the other of caraway. Same atoms, same bonds, same boiling point, and two
            different smells, because the smell receptors in your nose are chiral.
          </p>
          <div className="callout warn">
            <span className="co-title">Thalidomide</span>
            <p>
              In 1957 a sedative with the active ingredient thalidomide came on the market in West
              Germany and was also taken by pregnant women against morning sickness. It caused
              severe malformations in unborn children. More than 10,000 children were affected
              before the drug was withdrawn in 1961. Thalidomide is chiral, and its two enantiomers
              act differently. It is often said that one of them alone would have been safe. That
              is not so: in the body each form turns into the other within hours. The disaster led
              to the strict testing of medicines that is required today, including separate tests
              of enantiomers.
            </p>
          </div>

          <h2>A little history</h2>
          <p>
            In 1848 the young Louis Pasteur noticed that a salt of tartaric acid formed two kinds of
            crystals, mirror images of each other. He sorted them by hand under a magnifying glass.
            Dissolved, one kind rotated polarised light to the right and the other to the left.
            Pasteur concluded that the molecules themselves must be mirror images. Why, nobody
            could say until 1874, when Jacobus van&nbsp;’t&nbsp;Hoff and Joseph Le&nbsp;Bel
            independently proposed that the four bonds of carbon point to the corners of a
            tetrahedron.
          </p>
          <div className="callout note">
            <span className="co-title">How to find a stereocentre</span>
            <p>
              Go through the carbons one by one. Skip every carbon with a double bond and every CH₂
              and CH₃: they have two equal neighbours. For each one that is left, compare the four
              groups as wholes, not just the first atom. In butan-2-ol the CH₃ and the CH₂CH₃ both
              begin with carbon, but they are different groups.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Mirror Test",
        intro: (
          <>
            <p>
              The lab shows a molecule and its mirror image as models you can turn. Try to turn the
              mirror image so that it looks exactly like the original. Then let the lab lay one
              over the other and count how many atoms land on their twins.
            </p>
            <ul>
              <li>Start with bromochloromethane. Can you turn the mirror image into the original? How many different neighbours does the carbon have?</li>
              <li>Now bromochlorofluoromethane. Turn it any way you like. Which atoms refuse to land on their twins?</li>
              <li>Predict for butan-2-ol and 2-chloropropane before you look: chiral or not? Which carbon decides?</li>
              <li>Alanine is an amino acid. Which of its carbons is the stereocentre, and what are its four neighbours?</li>
            </ul>
          </>
        ),
        Component: MirrorLab,
      },
      quiz: [
        {
          q: "When is a carbon atom a stereocentre?",
          choices: [
            "When it is part of a double bond",
            "When it carries at least one oxygen atom",
            "When it has four different neighbours",
            "When it sits at the end of a chain",
          ],
          answer: 2,
          explain: "Four different groups on a tetrahedral carbon can be arranged in two ways that are mirror images and cannot be turned into each other.",
        },
        {
          q: "What are enantiomers?",
          choices: [
            "Two molecules that are mirror images of each other and cannot be made to coincide",
            "Two molecules with the same formula but a different order of atoms",
            "Two molecules that differ by one CH₂ group",
            "Two different drawings of the same molecule",
          ],
          answer: 0,
          explain: "Enantiomers have the same atoms joined in the same order. Only the arrangement in space differs, like left and right hand.",
        },
        {
          q: "In which property do two enantiomers differ?",
          choices: [
            "Boiling point",
            "Molar mass",
            "Solubility in water",
            "The direction in which they rotate polarised light",
          ],
          answer: 3,
          explain: "All ordinary physical properties are equal. One enantiomer rotates polarised light to the right, the other by the same angle to the left.",
        },
        {
          q: "The two enantiomers of carvone smell different: one of spearmint, one of caraway. Why can the nose tell them apart?",
          choices: [
            "The two have different boiling points, and the nose senses how fast a substance evaporates",
            "The smell receptors are chiral themselves and fit the two forms differently",
            "One of them contains more oxygen",
            "The nose measures polarised light",
          ],
          answer: 1,
          explain: "Receptors are proteins built from one-handed amino acids. A chiral receptor meets the two enantiomers as a hand meets a left and a right glove.",
        },
        {
          q: "Which of these molecules is chiral?",
          choices: [
            "Butan-2-ol, CH₃–CH(OH)–CH₂–CH₃",
            "Propan-2-ol, CH₃–CH(OH)–CH₃",
            "Ethanol, CH₃–CH₂–OH",
            "Propane, CH₃–CH₂–CH₃",
          ],
          answer: 0,
          explain: "Only in butan-2-ol does a carbon carry four different groups: H, OH, CH₃ and C₂H₅. In propan-2-ol two of them are equal.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "finding-the-structure",
      unitId: "u4",
      title: "Finding the Structure",
      subtitle:
        "Nobody can see a molecule. Mass, absorbed infrared light and the signals of its hydrogen and carbon atoms are the clues from which a structure is worked out.",
      buildsOn: ["carbonyls", "isomers"],
      Theory: () => (
        <>
          <h2>The problem</h2>
          <p>
            A chemist isolates a colourless liquid from a plant. What is it? Every structure in this
            course, every hexagon and every zigzag line, stands for something that nobody has ever
            looked at directly. Structures are conclusions drawn from evidence. Today most of that
            evidence comes from three kinds of measurement, and each answers a different question.
          </p>

          <h2>Question 1: what is it made of? Mass spectrometry</h2>
          <p>
            In a mass spectrometer the molecules are given an electric charge, accelerated and
            sorted by mass. The heaviest important signal usually belongs to the whole molecule and
            gives its molar mass. Precise instruments measure the mass to four decimal places, and
            that is enough to pin down the molecular formula. The molecule also breaks into pieces
            in the instrument, and the masses of the fragments give hints about its parts.
          </p>
          <p>
            The formula alone already says something. From lesson&nbsp;1.2 you know how to count
            rings plus double bonds:
          </p>
          <div className="formula">
            DBE = (2 · C + 2 + N − H − X) / 2
            <span className="note">rings plus double bonds from the formula; X counts halogens; oxygen does not appear</span>
          </div>
          <p>
            C₃H₆O has (6 + 2 − 6) / 2 = 1. The molecule contains one double bond or one ring. That
            rules out every saturated alcohol and ether with an open chain.
          </p>

          <h2>Question 2: which groups? Infrared spectroscopy</h2>
          <p>
            Bonds are not rigid. They stretch and bend like springs, each kind at its own frequency.
            Infrared light of exactly that frequency is absorbed. An infrared spectrum shows how much
            light gets through the sample at each frequency, given as a{" "}
            <strong>wavenumber</strong> in cm⁻¹. Each dip belongs to a kind of bond.
          </p>
          <div className="cb-scroll">
            <table className="cb-table">
              <thead>
                <tr><th>Bond</th><th>Typical range in cm⁻¹</th><th>Looks like</th></tr>
              </thead>
              <tbody>
                <tr><td>O–H of an alcohol</td><td>3200 to 3550</td><td>broad and strong</td></tr>
                <tr><td>O–H of a carboxylic acid</td><td>2500 to 3300</td><td>very broad</td></tr>
                <tr><td>C–H</td><td>2850 to 3000</td><td>sharp, in almost every organic molecule</td></tr>
                <tr><td>C=O</td><td>1680 to 1750</td><td>strong and sharp</td></tr>
                <tr><td>C–O</td><td>1000 to 1300</td><td>strong</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            An infrared spectrum is read like a checklist. Strong dip near 1700? There is a C=O.
            Broad band above 3200? There is an O–H. Neither? With one oxygen in the formula, it must
            be an ether. The O–H bands are broad because of hydrogen bonds: every molecule in the
            sample is held slightly differently by its neighbours.
          </p>

          <h2>Question 3: how are the atoms connected? NMR spectroscopy</h2>
          <p>
            The nuclei of hydrogen atoms behave like tiny magnets. In a strong magnetic field they
            absorb radio waves, and the exact frequency depends on the surroundings of each
            hydrogen in the molecule. This is <strong>nuclear magnetic resonance</strong>, NMR. It
            is the same physics as the MRI scanner in a hospital. A ¹H NMR spectrum tells four
            things:
          </p>
          <ul>
            <li><strong>The number of signals</strong> is the number of different kinds of hydrogen. Hydrogens that can be swapped by a symmetry of the molecule give one signal together.</li>
            <li><strong>The size of each signal</strong> tells how many hydrogens of that kind there are.</li>
            <li><strong>The position</strong> of a signal tells what is nearby: a hydrogen next to oxygen appears at a different place from one in a plain CH₃ group.</li>
            <li><strong>The splitting</strong> of a signal into several lines tells how many hydrogens sit on the neighbouring carbon.</li>
          </ul>
          <MolRow>
            <Mol smiles="CCO" mode="full" bond={28} label="Ethanol with all atoms drawn" caption="ethanol: 3 kinds of H, in the ratio 3 : 2 : 1" />
            <Mol smiles="COC" mode="full" bond={28} label="Dimethyl ether with all atoms drawn" caption="dimethyl ether: 1 kind of H, all six equal" />
          </MolRow>
          <p>
            Ethanol and dimethyl ether are isomers, C₂H₆O. Ethanol gives three signals in the ratio
            3&nbsp;:&nbsp;2&nbsp;:&nbsp;1, dimethyl ether a single one. One look at the spectrum
            settles the question. Carbon can be measured in the same way (¹³C NMR). There, each
            kind of carbon gives one line.
          </p>

          <h2>Putting the clues together</h2>
          <p>
            No single method is enough. The art lies in combining them: the formula limits what is
            possible, the infrared spectrum names the groups, the NMR spectra say how the pieces
            are joined. A proposed structure must fit <em>every</em> clue. If one does not fit, the
            structure is wrong, however elegant it looks. For crystals there is a fourth method,
            X-ray diffraction, which gives the positions of all atoms in space directly and can
            even tell enantiomers apart.
          </p>
        </>
      ),
      lab: {
        title: "Structure Detective",
        intro: (
          <>
            <p>
              An unknown substance, and up to four clues: its mass and formula, a sketch of its
              infrared spectrum, the kinds of hydrogen and the kinds of carbon. Below are all the
              structures that fit the formula. Find the right one with as few clues as possible.
            </p>
            <ul>
              <li>Before you open a clue, work out the rings plus double bonds from the formula. What does that rule out?</li>
              <li>In puzzle 4 both candidates have two kinds of hydrogen in the ratio 3 : 1. Which clue separates them?</li>
              <li>In puzzle 5, which candidates does the infrared spectrum remove, and which the hydrogen count?</li>
              <li>Pick a wrong candidate on purpose and read why it fails. Could you have seen that yourself?</li>
            </ul>
          </>
        ),
        Component: SpectraLab,
      },
      quiz: [
        {
          q: "What does a mass spectrum mainly tell you about an unknown compound?",
          choices: [
            "Its boiling point",
            "The mass of its molecules, and with that its formula",
            "Its colour",
            "Whether it is chiral",
          ],
          answer: 1,
          explain: "The signal of the whole molecule gives the molar mass. Measured precisely enough, it fixes the molecular formula.",
        },
        {
          q: "An infrared spectrum shows a strong, sharp dip near 1715 cm⁻¹ and no broad band above 3200 cm⁻¹. What does the molecule contain?",
          choices: [
            "An O–H group but no C=O",
            "Neither a C=O nor an O–H",
            "A C=O group but no O–H",
            "A carboxylic acid group",
          ],
          answer: 2,
          explain: "The dip near 1700 is the C=O. Without a broad O–H band, it is not an acid and not an alcohol: an aldehyde, ketone or ester.",
        },
        {
          q: "How many signals does the ¹H NMR spectrum of propanone, CH₃–CO–CH₃, show?",
          choices: ["One", "Two", "Three", "Six"],
          answer: 0,
          explain: "The two CH₃ groups are mirror images of each other within the molecule. All six hydrogens are of one kind and give one signal.",
        },
        {
          q: "Why is the O–H band of an alcohol in the infrared spectrum so broad?",
          choices: [
            "Because alcohols are heavy molecules",
            "Because the O–H bond is very long",
            "Because oxygen absorbs all infrared light, whatever the atom it happens to be bonded to in a molecule",
            "Because hydrogen bonds hold each molecule a little differently, so it absorbs over a range",
          ],
          answer: 3,
          explain: "In the liquid, each O–H is tugged at by its neighbours to a different degree. That smears the absorption over a wide range.",
        },
        {
          q: "A compound C₃H₈O shows a broad O–H band and three kinds of hydrogen in the ratio 6 : 1 : 1. Which is it?",
          choices: ["Propan-1-ol", "Methoxyethane", "Propan-2-ol", "Propanal"],
          answer: 2,
          explain: "The O–H band excludes the ether. Six equal hydrogens are the two CH₃ groups of propan-2-ol; propan-1-ol would give 3 : 2 : 2 : 1.",
        },
      ],
      problems: [
        {
          prompt: "How many rings plus double bonds does a compound with the formula C₄H₈O₂ have?",
          answer: 1,
          unit: "",
          tolerancePct: 0,
          hint: "DBE = (2 · C + 2 − H) / 2. Oxygen does not count.",
          explain: "(8 + 2 − 8) / 2 = 1: for example the C=O of an acid or an ester.",
        },
        {
          prompt: "What is the molar mass of propanone, C₃H₆O? Use C = 12.01, H = 1.008, O = 16.00 g/mol.",
          answer: 58.08,
          unit: "g/mol",
          tolerancePct: 0.5,
          hint: "Three carbons, six hydrogens, one oxygen.",
          explain: "3 · 12.01 + 6 · 1.008 + 16.00 = 36.03 + 6.05 + 16.00 = 58.08 g/mol.",
        },
        {
          prompt: "How many signals does the ¹H NMR spectrum of 2-methylpropan-2-ol, (CH₃)₃C–OH, show?",
          answer: 2,
          unit: "signals",
          tolerancePct: 0,
          hint: "Which hydrogens can be swapped by turning the molecule?",
          explain: "The nine hydrogens of the three CH₃ groups are all of one kind, and the O–H hydrogen is another: two signals, in the ratio 9 : 1.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "mechanisms",
      unitId: "u4",
      title: "Mechanisms and Energy Profiles",
      subtitle:
        "What happens between start and finish: hills, valleys, short-lived intermediates, and why the highest hill sets the pace.",
      buildsOn: ["how-reactions-happen", "addition-and-substitution"],
      seeAlso: [
        { course: "kelvin", slug: "free-energy", label: { en: "Kelvin: Free Energy", de: "Kelvin: Freie Enthalpie" } },
        { course: "catalyst", slug: "energy", label: { en: "Catalyst: Exothermic & Endothermic", de: "Catalyst: Exotherm & endotherm" } },
        { course: "helix", slug: "enzymes", label: { en: "Helix: Enzymes", de: "Helix: Enzyme" } },
      ],
      Theory: () => (
        <>
          <h2>A reaction equation hides the journey</h2>
          <p>
            An equation says what goes in and what comes out. It says nothing about the way in
            between: which bond breaks first, whether anything exists in the middle, and why one
            reaction is over in a second while another takes a week. The step-by-step account of
            that journey is the <strong>mechanism</strong>. The clearest picture of it is an{" "}
            <strong>energy profile</strong>: the energy of the reacting particles, plotted along
            the way from starting materials to products.
          </p>

          <h2>Reading an energy profile</h2>
          <ul>
            <li>
              <strong>Start and end level.</strong> If the products lie lower than the starting
              materials, the difference is given off, usually as heat: the reaction is exothermic,
              and ΔH is negative. If they lie higher, it is endothermic.
            </li>
            <li>
              <strong>The hill.</strong> Its height above the start is the{" "}
              <strong>activation energy</strong>. It decides how fast the reaction goes, and has
              nothing to do with how much energy is given off in the end.
            </li>
            <li>
              <strong>The top of the hill</strong> is the <strong>transition state</strong>: old
              bonds half broken, new ones half formed. It is not a substance. It lasts about as
              long as a single bond vibration and cannot be isolated.
            </li>
          </ul>
          <div className="formula">
            k = A · e^(−E_a / (R · T))
            <span className="note">Arrhenius equation: the rate constant k rises steeply with temperature T and falls steeply with the activation energy</span>
          </div>
          <p>
            The Arrhenius equation puts numbers on this. The factor e^(−E_a/RT) is the share of
            collisions that bring enough energy. At room temperature and an activation energy of
            50&nbsp;kJ/mol that is about two in a billion. Ten degrees more nearly doubles it. This
            is the source of the old rule of thumb that ten degrees double the rate. It holds only
            roughly, and only for activation energies in this region.
          </p>

          <h2>One step or two: two ways to substitute</h2>
          <p>
            In lesson&nbsp;3.1 hydroxide replaced the bromine of bromoethane. The same kind of
            reaction can take two different routes, depending on the carbon skeleton.
          </p>
          <MolRow>
            <Mol smiles="CCBr" label="Bromoethane: the carbon with the bromine has only one carbon neighbour" caption="bromoethane: open from the back, one step" />
            <Mol smiles="CC(C)(C)Br" label="2-Bromo-2-methylpropane: the carbon with the bromine has three carbon neighbours" caption="2-bromo-2-methylpropane: crowded, two steps" />
          </MolRow>
          <p>
            <strong>One step.</strong> With bromoethane, the OH⁻ approaches the carbon from the side
            opposite the bromine. The new bond forms as the old one breaks, all in one movement,
            and the three other groups on the carbon flip over like an umbrella in the wind. There
            is one hill and one transition state. Because both partners must meet, the rate depends
            on the concentrations of both.
          </p>
          <p>
            <strong>Two steps.</strong> In 2-bromo-2-methylpropane, three methyl groups block the
            way to the carbon. Here the bromine leaves first, on its own, and takes the bonding
            pair with it. What remains is a carbon with only three bonds and a positive charge, a{" "}
            <strong>carbocation</strong>. It is flat, extremely reactive and lives only for a
            moment, but it is a real particle in a valley of the energy profile: an{" "}
            <strong>intermediate</strong>. In a second, fast step the nucleophile bonds to it. The
            profile has two hills with a valley between.
          </p>
          <p>
            The first hill is the higher one, and it alone sets the pace: it is the{" "}
            <strong>rate-determining step</strong>. A motorway with one narrow bridge lets through
            only as many cars as the bridge allows. Since the nucleophile takes part only after
            that step, its concentration has no effect on the rate. This is how mechanisms are
            found out in practice: by measuring what the rate depends on.
          </p>
          <p>
            The same carbocation explains Markovnikov’s rule from lesson&nbsp;3.2. Carbon
            neighbours stabilise a positive carbon. A tertiary carbocation forms easily, a primary
            one hardly at all.
          </p>

          <h2>Catalysts and enzymes</h2>
          <p>
            A catalyst offers a different route with lower hills. Start and end level stay exactly
            where they were: a catalyst changes how fast a reaction goes, never how far, and never
            how much energy it gives off. Enzymes are the catalysts of living cells. They hold
            their molecules in a pocket in just the position and with just the neighbours that
            stabilise the transition state. Lowering a hill by 25&nbsp;kJ/mol sounds modest. At
            room temperature it makes a reaction about 24,000 times faster.
          </p>
          <div className="callout note">
            <span className="co-title">Transition state or intermediate?</span>
            <p>
              A transition state is the top of a hill: it cannot be caught. An intermediate is a
              valley between two hills: short-lived, but a real particle that can sometimes be
              detected, and now and then even trapped.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Energy Profile",
        intro: (
          <>
            <p>
              Set the height of the hill, the energy difference between start and products, and the
              temperature. The lab draws the profile and calculates, with the Arrhenius model, what
              share of collisions is energetic enough and how the rate compares with the starting
              settings.
            </p>
            <ul>
              <li>Raise the temperature from 25 °C to 35 °C at an activation energy of 50 kJ/mol. By what factor does the rate change? And at 100 kJ/mol?</li>
              <li>Change ΔH and leave the hill alone. What happens to the rate? What happens to the hill for the way back?</li>
              <li>Switch on the catalyst. Which levels move and which stay?</li>
              <li>Switch to two steps. Where is the intermediate, and which hill sets the pace?</li>
            </ul>
          </>
        ),
        Component: ProfileLab,
      },
      quiz: [
        {
          q: "What does the height of the hill in an energy profile decide?",
          choices: [
            "How much energy the reaction gives off in total",
            "Which products are formed",
            "Whether the reaction is exothermic",
            "How fast the reaction goes",
          ],
          answer: 3,
          explain: "The activation energy decides what share of collisions is successful. The energy given off depends only on the start and end levels.",
        },
        {
          q: "What is the difference between a transition state and an intermediate?",
          choices: [
            "There is none; they are two words for the same thing",
            "A transition state is the top of a hill; an intermediate sits in a valley and is a real, short-lived particle",
            "An intermediate has more energy than any transition state along the path, which is why it reacts onward at once",
            "A transition state only occurs with a catalyst",
          ],
          answer: 1,
          explain: "Tops are transition states, valleys are intermediates. A carbocation is an intermediate.",
        },
        {
          q: "In a two-step mechanism, which step sets the rate of the whole reaction?",
          choices: [
            "Always the first step",
            "Always the last step",
            "The step with the highest hill",
            "The step that gives off the most energy",
          ],
          answer: 2,
          explain: "The slowest step is the bottleneck. However fast the other steps are, the reaction cannot be faster than that one.",
        },
        {
          q: "What does a catalyst change in an energy profile?",
          choices: [
            "The height of the hill, but neither the start nor the end level",
            "The end level, so that more energy is given off",
            "The start level, so that the starting materials are less stable and react more readily",
            "Nothing; it only raises the temperature",
          ],
          answer: 0,
          explain: "A catalyst opens a route with a lower activation energy. Where the reaction starts and ends in energy stays the same.",
        },
        {
          q: "Why does 2-bromo-2-methylpropane react in two steps by way of a carbocation, while bromoethane reacts in one?",
          choices: [
            "Because it contains more bromine",
            "Because its C–Br bond is polar and that of bromoethane is not, so only it can be attacked at the carbon at all",
            "Because it is a gas",
            "Because three methyl groups block the way to the carbon and also stabilise a positive charge on it",
          ],
          answer: 3,
          explain: "The crowded carbon cannot be attacked from behind, but a tertiary carbocation is stable enough to form. With bromoethane it is the other way round.",
        },
      ],
      problems: [
        {
          prompt: "A reaction has an activation energy of 80 kJ/mol and gives off 30 kJ/mol (ΔH = −30 kJ/mol). How large is the activation energy of the reverse reaction?",
          answer: 110,
          unit: "kJ/mol",
          tolerancePct: 1,
          hint: "Sketch the profile. The way back starts 30 kJ/mol lower and has to reach the same top.",
          explain: "80 + 30 = 110 kJ/mol.",
        },
        {
          prompt: "By what factor does the rate rise when the temperature goes from 298 K to 308 K, at an activation energy of 50 kJ/mol? Use R = 8.314 J/(mol·K).",
          answer: 1.93,
          unit: "",
          tolerancePct: 3,
          hint: "Factor = e^(E_a / R · (1/T₁ − 1/T₂)). Put E_a in J/mol.",
          explain: "50,000 / 8.314 · (1/298 − 1/308) = 0.655, and e^0.655 = 1.93.",
        },
        {
          prompt: "A catalyst lowers the activation energy from 75 to 50 kJ/mol at 298 K. By what factor does the rate rise? Use R = 8.314 J/(mol·K).",
          answer: 24100,
          unit: "",
          tolerancePct: 5,
          hint: "Factor = e^(ΔE_a / (R · T)) with ΔE_a = 25,000 J/mol.",
          explain: "25,000 / (8.314 · 298) = 10.09, and e^10.09 ≈ 24,100.",
        },
      ],
    },
  ],
};

import type { UnitModule } from "./types";
import Mol, { MolRow } from "@/carbon/components/Mol";
import { IsomerLab, NameTrainerLab, ResonanceLab } from "@/carbon/components/labs/labs-unit1";

export const unit1: UnitModule = {
  unit: {
    id: "u1",
    num: 1,
    title: "Names and Shapes",
    blurb:
      "Millions of compounds need names that cannot be confused, and the same handful of atoms can be joined in more ways than you would guess. Learn the rules that turn a structure into a name and back, hunt down every isomer of a formula, and find out why the ring of benzene is not what its drawing says.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "naming",
      unitId: "u1",
      title: "Naming: One Name, One Structure",
      subtitle:
        "Stem, ending, numbers and side groups: the few rules by which a systematic name describes exactly one molecule, and how to read a name back into a drawing.",
      buildsOn: ["hydrocarbons"],
      Theory: () => (
        <>
          <h2>Why rules are needed</h2>
          <p>
            Early chemists named substances after where they came from: formic acid from ants (Latin
            <em> formica</em>), acetic acid from vinegar (<em>acetum</em>). Such{" "}
            <strong>trivial names</strong> are short and still in daily use, but they say nothing
            about the structure, and nobody can learn millions of them. The{" "}
            <strong>systematic names</strong> agreed by the International Union of Pure and Applied
            Chemistry (IUPAC) work the other way round: the name is built from the structure by
            rules, so that anyone who knows the rules can draw the molecule from its name.
          </p>

          <h2>The stem: count the longest chain</h2>
          <p>
            Find the longest unbroken chain of carbon atoms. Its length gives the stem of the name.
          </p>
          <div className="formula">
            1 meth- &nbsp; 2 eth- &nbsp; 3 prop- &nbsp; 4 but- &nbsp; 5 pent- &nbsp; 6 hex- &nbsp; 7 hept- &nbsp; 8 oct- &nbsp; 9 non- &nbsp; 10 dec-
            <span className="note">the stems for chains of one to ten carbon atoms</span>
          </div>
          <p>
            The longest chain is not always the one drawn in a straight line. Follow the carbons
            around corners: a chain may run through what looks like a side branch.
          </p>

          <h2>The ending: what family it is</h2>
          <p>
            The ending tells which family the molecule belongs to. So far you know three:{" "}
            <em>-ane</em> for single bonds only, <em>-ene</em> for a double bond, <em>-yne</em> for
            a triple bond. Unit&nbsp;2 will add <em>-ol</em> for alcohols, <em>-al</em> for
            aldehydes, <em>-one</em> for ketones, <em>-oic acid</em> for carboxylic acids and{" "}
            <em>-amine</em> for amines. The labs in this unit already use them, so that you can see
            the pattern.
          </p>

          <h2>The numbers: where things sit</h2>
          <p>
            Number the carbons of the main chain from one end. If the double bond or the main group
            could sit in different places, a number says where. Number from the end that gives it
            the <strong>lowest</strong> number.
          </p>
          <MolRow>
            <Mol smiles="CCC=C" label="But-1-ene: four carbons, double bond at the end" caption="but-1-ene: the double bond starts at carbon 1" />
            <Mol smiles="CC=CC" label="But-2-ene: four carbons, double bond in the middle" caption="but-2-ene: the double bond starts at carbon 2" />
            <Mol smiles="CC(O)C" label="Propan-2-ol: three carbons, OH on the middle one" caption="propan-2-ol: the OH is on carbon 2" />
          </MolRow>
          <p>
            The number stands directly in front of the part it belongs to: but-2-ene, propan-2-ol.
            Where no other position is possible, the number is left out: ethene, propene, ethanol.
          </p>

          <h2>Side groups</h2>
          <p>
            A branch is named after the alkane with the same number of carbons, with the ending{" "}
            <em>-yl</em>: CH₃ is <strong>methyl</strong>, CH₂CH₃ <strong>ethyl</strong>. Halogens
            are named as side groups too: fluoro, chloro, bromo. Each side group gets the number of
            the carbon that carries it, and stands in front of the stem.
          </p>
          <ul>
            <li>Number the chain so that the main group, and after it the side groups, get the lowest numbers.</li>
            <li>Two equal side groups become <em>di</em>, three <em>tri</em>, and every one needs its own number: 2,2-dimethyl.</li>
            <li>Different side groups are listed in alphabetical order (di and tri do not count): ethyl before methyl.</li>
            <li>Commas between numbers, hyphens between numbers and letters.</li>
          </ul>
          <MolRow>
            <Mol smiles="CC(C)CC" label="2-Methylbutane" caption="2-methylbutane (not 3-methylbutane)" />
            <Mol smiles="CC(C)CC(C)(C)C" label="2,2,4-Trimethylpentane" caption="2,2,4-trimethylpentane" />
            <Mol smiles="CCC(CC)C(C)CC" label="3-Ethyl-4-methylhexane" caption="3-ethyl-4-methylhexane" />
            <Mol smiles="CC(Cl)C" label="2-Chloropropane" caption="2-chloropropane" />
          </MolRow>

          <h2>Reading a name backwards</h2>
          <p>
            Take <strong>3-methylbutan-2-ol</strong>. Start at the back. <em>-ol</em>: an alcohol, it
            has an OH. <em>butan</em>: four carbons in the chain, single bonds only. <em>-2-</em> in
            front of ol: the OH is on carbon 2. <em>3-methyl</em>: a CH₃ on carbon 3. Draw four
            carbons in a zig-zag, number them, attach the two groups. Done.
          </p>
          <MolRow>
            <Mol smiles="CC(C)C(O)C" label="3-Methylbutan-2-ol" caption="3-methylbutan-2-ol, C₅H₁₂O" />
          </MolRow>
          <div className="callout note">
            <span className="co-title">Old names that will not go away</span>
            <p>
              Some trivial names are so common that you should recognise them: acetic acid is
              ethanoic acid, acetone is propanone, isobutane is 2-methylpropane, isooctane is
              2,2,4-trimethylpentane, ethylene and propylene are ethene and propene, acetylene is
              ethyne. This course uses the systematic name first and mentions the old one where you
              are likely to meet it on a label.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Name It, Build It",
        intro: (
          <>
            <p>
              The lab gives you a systematic name. Build the molecule with the sketcher. Below the
              drawing you always see what your molecule is called right now, so you can watch the
              name change with every atom you add.
            </p>
            <ul>
              <li>Build 2-methylbutane, then attach the methyl group to carbon 3 instead. Why does the lab still call it 2-methylbutane?</li>
              <li>Make a chain of four carbons and hang a two-carbon branch on carbon 2. What does the name say about the longest chain?</li>
              <li>For but-2-ene, pick two neighbouring atoms and set the bond between them to double. What happens to the name if you move the double bond to the end?</li>
              <li>Work through all twelve tasks. Which part of a name do you get wrong most often: stem, number or ending?</li>
            </ul>
          </>
        ),
        Component: NameTrainerLab,
      },
      quiz: [
        {
          q: "What decides the stem of a systematic name?",
          choices: [
            "The total number of carbon atoms in the molecule",
            "The number of side groups",
            "The number of carbon atoms in the longest chain",
            "The number of hydrogen atoms",
          ],
          answer: 2,
          explain: "The stem counts the longest unbroken carbon chain. Carbons outside it are named as side groups.",
        },
        {
          q: "A chain of five carbons carries one CH₃ group on the second carbon from one end. What is it called?",
          choices: ["2-Methylpentane", "4-Methylpentane", "2-Ethylbutane", "Hexane"],
          answer: 0,
          explain: "Number from the end nearer to the branch, so that it gets the lowest number: 2, not 4. The chain has five carbons: pentane.",
        },
        {
          q: "What does the “2” in propan-2-ol say?",
          choices: [
            "The molecule has two OH groups",
            "The molecule has two carbon atoms",
            "It was the second of the two isomers to be discovered and described",
            "The OH group sits on the second carbon of the chain",
          ],
          answer: 3,
          explain: "A number in a name is a position on the main chain. Two OH groups would be a diol, with two position numbers.",
        },
        {
          q: "Which name is written correctly for a pentane chain with two methyl groups on carbon 2 and one on carbon 4?",
          choices: ["2-Trimethylpentane", "2,2,4-Trimethylpentane", "2,4-Trimethylpentane", "Trimethyl-2,2,4-pentane"],
          answer: 1,
          explain: "Every side group needs its own number, even if two sit on the same carbon. Numbers are separated by commas and joined to the letters by a hyphen.",
        },
        {
          q: "Which systematic name belongs to acetone, CH₃COCH₃?",
          choices: ["Propanal", "Ethanone", "Propanone", "Propan-2-ol"],
          answer: 2,
          explain: "Three carbons (propan-) and a C=O in the middle of the chain, a ketone (-one). With three carbons the middle is the only possible place, so no number is needed.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "isomers",
      unitId: "u1",
      title: "Isomers: Same Atoms, Different Molecules",
      subtitle:
        "How many ways there are to join the same atoms, why the count explodes with size, and what a double bond that cannot rotate does to a molecule.",
      buildsOn: ["naming"],
      Theory: () => (
        <>
          <h2>One formula, several substances</h2>
          <p>
            Compounds with the same molecular formula and different structures are{" "}
            <strong>isomers</strong> (Greek: “equal parts”). You have met two pairs already: butane
            and 2-methylpropane, ethanol and dimethyl ether. Isomers are different substances. They
            have their own boiling points, their own names and often quite different chemistry.
          </p>

          <h2>Three ways to differ in connections</h2>
          <p>
            <strong>Structural isomers</strong> differ in which atom is bonded to which. There are
            three ways this can happen.
          </p>
          <ul>
            <li>
              <strong>A different carbon frame.</strong> A straight chain or a branched one: pentane,
              2-methylbutane and 2,2-dimethylpropane are all C₅H₁₂.
            </li>
            <li>
              <strong>A different position.</strong> The same group on a different carbon: propan-1-ol
              and propan-2-ol, but-1-ene and but-2-ene.
            </li>
            <li>
              <strong>A different functional group.</strong> The same atoms arranged into another
              group altogether: ethanol (an alcohol) and dimethyl ether (an ether).
            </li>
          </ul>
          <MolRow>
            <Mol smiles="CCCCC" label="Pentane" caption="pentane, boils at 36 °C" />
            <Mol smiles="CC(C)CC" label="2-Methylbutane" caption="2-methylbutane, boils at 28 °C" />
            <Mol smiles="CC(C)(C)C" label="2,2-Dimethylpropane" caption="2,2-dimethylpropane, boils at 9.5 °C" />
          </MolRow>
          <p>
            The three pentanes show the rule from unit&nbsp;0 again: the more compact the molecule,
            the lower the boiling point.
          </p>

          <h2>The count explodes</h2>
          <p>
            Methane, ethane and propane have no isomers: there is only one way to join their carbons.
            After that the number grows quickly.
          </p>
          <div className="formula">
            C₄H₁₀: 2 &nbsp;&nbsp; C₅H₁₂: 3 &nbsp;&nbsp; C₆H₁₄: 5 &nbsp;&nbsp; C₇H₁₆: 9 &nbsp;&nbsp; C₈H₁₈: 18 &nbsp;&nbsp; C₁₀H₂₂: 75 &nbsp;&nbsp; C₂₀H₄₂: 366,319
            <span className="note">the number of structural isomers of the alkanes</span>
          </div>
          <p>
            Nobody has made all 366,319 isomers of C₂₀H₄₂, but each one is a possible molecule. This
            is the real reason why there are so many organic compounds.
          </p>
          <div className="callout note">
            <span className="co-title">How to hunt without repeating yourself</span>
            <p>
              Start with the longest chain. Shorten it by one carbon and put that carbon as a methyl
              group on every position that gives something new (never on an end: that only lengthens
              the chain again). Shorten by two and place two methyls or one ethyl. Name every find:
              if two drawings get the same name, they are the same molecule.
            </p>
          </div>

          <h2>Rings and double bonds cost two hydrogens</h2>
          <p>
            An open-chain alkane has 2n + 2 hydrogens. Every double bond and every ring removes two
            of them. From a formula alone you can therefore tell how many rings and double bonds a
            molecule has in total, before you draw anything.
          </p>
          <div className="formula">
            DBE = (2 · C + 2 − H) / 2
            <span className="note">rings plus double bonds for a hydrocarbon with C carbons and H hydrogens; a triple bond counts as two. Oxygen does not change the count; each halogen counts as a hydrogen</span>
          </div>
          <p>
            C₄H₈ gives (8 + 2 − 8) / 2 = 1: one double bond or one ring. Its isomers are therefore
            butenes and small rings, never a plain chain.
          </p>

          <h2>Same connections, different arrangement in space</h2>
          <p>
            Around a single bond the two halves of a molecule rotate freely, thousands of millions
            of times per second at room temperature. Around a double bond they cannot. So if each
            carbon of the double bond carries two different groups, there are two molecules: one
            with the larger groups on the same side (<strong>cis</strong>) and one with them on
            opposite sides (<strong>trans</strong>).
          </p>
          <MolRow>
            <Mol smiles="C/C=C\C" label="cis-But-2-ene: both methyl groups on the same side of the double bond" caption="cis-but-2-ene, boils at 3.7 °C" />
            <Mol smiles="C/C=C/C" label="trans-But-2-ene: the methyl groups on opposite sides" caption="trans-but-2-ene, boils at 0.9 °C" />
          </MolRow>
          <p>
            Both are but-2-ene. Every atom has the same neighbours in both. Yet they are different
            substances, and you cannot turn one into the other without breaking the double bond.
            Isomers of this kind, with the same connections and a different arrangement in space, are
            called <strong>stereoisomers</strong>. But-1-ene has no cis and trans form: its first
            carbon carries two hydrogens, and swapping two equal things changes nothing.
          </p>
          <p>
            The difference matters most in long chains. A cis double bond puts a permanent kink in a
            carbon chain, a trans double bond leaves it nearly straight. Unit&nbsp;6 will show what
            that does to fats and oils.
          </p>
        </>
      ),
      lab: {
        title: "The Isomer Hunt",
        intro: (
          <>
            <p>
              Choose a formula and find every molecule that has it. Draw one with the sketcher and
              add it to your collection. The lab checks the formula and tells you whether you have
              found a new isomer or redrawn an old one. Each find is shown with its name and, where
              the table has it, its measured boiling point.
            </p>
            <ul>
              <li>Find all three isomers of C₅H₁₂. Then predict how many C₆H₁₄ has before you start.</li>
              <li>Draw 2-methylbutane, add it, then draw it “the other way round”. Does the lab accept it as new?</li>
              <li>C₃H₈O has three isomers. Two are alcohols. What is the third?</li>
              <li>Order your C₅H₁₂ collection by boiling point. What does the order have to do with shape?</li>
            </ul>
          </>
        ),
        Component: IsomerLab,
      },
      problems: [
        {
          prompt: "How many rings plus double bonds does a hydrocarbon with the formula C₆H₆ have?",
          answer: 4,
          unit: "",
          tolerancePct: 0,
          hint: "DBE = (2 · C + 2 − H) / 2.",
          explain: "(12 + 2 − 6) / 2 = 4. Benzene has one ring and, on paper, three double bonds.",
        },
        {
          prompt: "A hydrocarbon has 10 carbon atoms, one ring and two double bonds. How many hydrogen atoms does it have?",
          answer: 16,
          unit: "atoms",
          tolerancePct: 0,
          hint: "Start from the open-chain alkane, 2n + 2, and take off two hydrogens for every ring and every double bond.",
          explain: "2 · 10 + 2 = 22; three rings-or-double-bonds remove 6: 16. (Limonene from orange peel is such a molecule: C₁₀H₁₆.)",
        },
        {
          prompt: "How many structural isomers does C₆H₁₄ have?",
          answer: 5,
          unit: "isomers",
          tolerancePct: 0,
          hint: "One with a six-chain, two with a five-chain, two with a four-chain.",
          explain: "Hexane, 2-methylpentane, 3-methylpentane, 2,2-dimethylbutane and 2,3-dimethylbutane.",
        },
      ],
      quiz: [
        {
          q: "What are structural isomers?",
          choices: [
            "Molecules with the same structure and different formulas",
            "Two drawings of one and the same molecule, seen from different sides or turned on the page",
            "Molecules with the same formula whose atoms are joined in a different order",
            "Atoms of one element with different numbers of neutrons",
          ],
          answer: 2,
          explain: "Same atoms, different connections. (Atoms with different neutron numbers are isotopes, a different thing.)",
        },
        {
          q: "How many structural isomers does C₅H₁₂ have?",
          choices: ["Two", "Three", "Five", "Nine"],
          answer: 1,
          explain: "Pentane, 2-methylbutane and 2,2-dimethylpropane. “3-Methylbutane” is 2-methylbutane numbered from the wrong end.",
        },
        {
          q: "Why does but-2-ene exist as a cis and a trans form?",
          choices: [
            "The double bond cannot rotate, and each of its carbons carries two different groups",
            "Its single bonds are unusually stiff, so the two ends of the chain are locked in place for good",
            "It contains a ring",
            "It has two different molecular formulas",
          ],
          answer: 0,
          explain: "A double bond holds its two carbons and their four neighbours in one plane. With a CH₃ and an H on each carbon, “same side” and “opposite sides” are two different molecules.",
        },
        {
          q: "A hydrocarbon has the formula C₅H₁₀. What can you say about it without seeing a structure?",
          choices: [
            "It is an alkane",
            "It has two double bonds or one triple bond in its chain",
            "It has no isomers",
            "It has exactly one ring or one double bond",
          ],
          answer: 3,
          explain: "The alkane would be C₅H₁₂. Two hydrogens are missing, which means one ring or one double bond.",
        },
        {
          q: "Ethanol and dimethyl ether are isomers of which kind?",
          choices: [
            "cis–trans isomers",
            "The same functional group in a different position",
            "Different functional groups from the same atoms",
            "Not isomers at all",
          ],
          answer: 2,
          explain: "Both are C₂H₆O, but one has an OH group and the other an oxygen between two carbons: an alcohol and an ether.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "rings-and-benzene",
      unitId: "u1",
      title: "Rings and Benzene",
      subtitle:
        "Chains that close on themselves, a six-ring that is not flat, and a six-ring that is: why benzene's three double bonds are not double bonds.",
      buildsOn: ["isomers"],
      Theory: () => (
        <>
          <h2>Chains that bite their tail</h2>
          <p>
            Join the two ends of a carbon chain and you get a ring. Closing it costs two hydrogens,
            so a <strong>cycloalkane</strong> has the formula CₙH₂ₙ, the same as an alkene with one
            double bond. Cyclohexane, C₆H₁₂, is an isomer of the hexenes, but it has only single
            bonds and behaves like an alkane.
          </p>
          <MolRow>
            <Mol smiles="C1CC1" label="Cyclopropane: a triangle" caption="cyclopropane" />
            <Mol smiles="C1CCCC1" label="Cyclopentane: a pentagon" caption="cyclopentane" />
            <Mol smiles="C1CCCCC1" label="Cyclohexane: a hexagon" caption="cyclohexane, C₆H₁₂" />
          </MolRow>
          <p>
            In a skeletal formula a ring is a polygon, each corner a CH₂. The drawing is flat, the
            molecule mostly is not. A carbon with four single bonds wants angles of 109.5°. A flat
            hexagon would force 120°, so cyclohexane folds into a zig-zag shape called the{" "}
            <strong>chair</strong>, in which every angle is close to the ideal. Cyclopropane has no
            such way out: three atoms always lie in a plane, its angles are 60°, and the strained
            ring opens easily. Rings of five and six are the comfortable sizes, and they are by far
            the most common in nature.
          </p>

          <h2>The puzzle of benzene</h2>
          <p>
            Benzene is a liquid with the formula C₆H₆, first isolated by Michael Faraday in 1825.
            Six carbons with only six hydrogens: by the count of the last lesson that means four
            rings or double bonds. In 1865 August Kekulé proposed the structure still drawn today, a
            six-ring with alternating single and double bonds.
          </p>
          <MolRow>
            <Mol smiles="C1=CC=CC=C1" label="Benzene drawn with double bonds on three alternating sides" caption="one way to draw it" />
            <Mol smiles="C1C=CC=CC=1" label="Benzene drawn with the double bonds on the other three sides" caption="the other way" />
          </MolRow>
          <p>
            The formula fits. Three things about the real substance do not.
          </p>
          <ul>
            <li>
              <strong>Its bonds are all the same.</strong> A double bond is shorter than a single bond
              (134 against 154&nbsp;pm), so the ring should have three short and three long sides.
              Measurement finds six equal sides of 140&nbsp;pm, in between.
            </li>
            <li>
              <strong>It does not react like an alkene.</strong> Alkenes add bromine at once. Benzene
              does not. When it is made to react, a hydrogen is replaced and the ring survives.
            </li>
            <li>
              <strong>It is too stable.</strong> Adding hydrogen to the one double bond of cyclohexene
              gives off about 120&nbsp;kJ per mole. Three such bonds should give about 360. Benzene
              gives only about 208.
            </li>
          </ul>

          <h2>Six electrons for the whole ring</h2>
          <p>
            The answer is that neither drawing is right, and the molecule does not flip between
            them either. Each carbon uses three of its four outer electrons for the bonds to its two
            ring neighbours and its hydrogen. The fourth electron of each carbon, six in all, is not
            tied to one pair of atoms. These six electrons are spread evenly over the whole ring,
            above and below its plane. They are <strong>delocalised</strong>.
          </p>
          <p>
            Electrons with more room are lower in energy, and that is where the missing 150&nbsp;kJ
            per mole went: benzene is that much more stable than a ring with three ordinary double
            bonds would be. It also explains the chemistry. Adding something across one “double
            bond” would break the ring of shared electrons and give up the bonus. Replacing a
            hydrogen keeps it.
          </p>
          <p>
            Describing one real molecule by several drawings, none of which is correct alone, is
            called <strong>resonance</strong>. Chemists either draw one of the two Kekulé structures
            and remember what it means, or draw a hexagon with a circle inside. This course draws
            the alternating lines, because then every carbon visibly has its four bonds.
          </p>
          <div className="callout note">
            <span className="co-title">Why “aromatic”?</span>
            <p>
              Compounds containing such a ring are called <strong>aromatic</strong>, because the
              first ones known came from fragrant resins and oils. The word now refers to the ring
              of delocalised electrons, not to any smell. Many aromatic compounds have no odour, and
              many things that smell are not aromatic.
            </p>
          </div>

          <h2>Benzene rings everywhere</h2>
          <p>
            The benzene ring is flat, stiff and stable, and it turns up as a building block in an
            enormous number of molecules: in the amino acid phenylalanine, in vanillin, in aspirin
            and paracetamol, in polystyrene and in the plastic of drinks bottles.
          </p>
          <MolRow>
            <Mol smiles="CC1=CC=CC=C1" label="Methylbenzene (toluene): a benzene ring with a methyl group" caption="methylbenzene (toluene)" />
            <Mol smiles="OC1=CC=CC=C1" label="Phenol: a benzene ring with an OH group" caption="phenol" />
            <Mol smiles="C1=CC=C2C=CC=CC2=C1" label="Naphthalene: two benzene rings sharing one side" caption="naphthalene, C₁₀H₈" />
          </MolRow>
          <p>
            Benzene itself is a different matter. The pure liquid is toxic and causes cancer, and it
            has been removed from laboratory teaching and limited in petrol. A ring that is part of
            a larger molecule does not carry that property along: what a molecule does depends on
            the whole molecule.
          </p>
        </>
      ),
      lab: {
        title: "Two Drawings, One Molecule",
        intro: (
          <>
            <p>
              Switch between the two ways of drawing benzene and what is actually measured. Each
              side of the ring is labelled with the length that kind of bond would have. Below, the
              bars compare the heat given off when hydrogen is added.
            </p>
            <ul>
              <li>In drawing 1, which sides would be short? Switch to drawing 2. What has happened to them?</li>
              <li>Where does the measured value of 140 pm lie between a single and a double bond?</li>
              <li>Read the three bars. By how much is benzene more stable than three separate double bonds would be?</li>
              <li>The middle bar is not a measurement. Why can it not be one?</li>
            </ul>
          </>
        ),
        Component: ResonanceLab,
      },
      quiz: [
        {
          q: "What is the general formula of a cycloalkane with one ring?",
          choices: ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙHₙ"],
          answer: 1,
          explain: "Closing a ring costs two hydrogens compared with the open chain, just as a double bond does.",
        },
        {
          q: "Why is cyclohexane not a flat hexagon?",
          choices: [
            "Its double bonds push the atoms out of the plane",
            "It has too few hydrogens",
            "The ring rotates too fast for its six carbons to stay in one plane for any length of time",
            "A flat ring would force angles of 120° on carbons that prefer 109.5°",
          ],
          answer: 3,
          explain: "Cyclohexane has single bonds only, so each carbon is tetrahedral. Folding into the chair shape gives it nearly ideal angles.",
        },
        {
          q: "What do measurements show about the six carbon–carbon bonds of benzene?",
          choices: [
            "They are all equal, with a length between a single and a double bond",
            "Three are short and three are long",
            "They are all as long as single bonds",
            "They keep switching between short and long, so fast that only an average can be measured",
          ],
          answer: 0,
          explain: "All six are 140 pm. The drawing with alternating bonds is a bookkeeping device and does not show where the electrons are.",
        },
        {
          q: "What does “delocalised” mean for the electrons in benzene?",
          choices: [
            "They have left the molecule",
            "They sit on the hydrogen atoms",
            "They are shared by all six ring carbons at once",
            "They jump back and forth between two fixed places",
          ],
          answer: 2,
          explain: "Six electrons are spread over the whole ring. The molecule is one thing all the time, not two structures taking turns.",
        },
        {
          q: "How does benzene usually react, compared with an alkene?",
          choices: [
            "It adds bromine faster than an alkene",
            "It keeps its ring and swaps a hydrogen for another group",
            "It does not react with anything",
            "It opens to a chain at room temperature and then reacts like an ordinary alkene",
          ],
          answer: 1,
          explain: "Addition would destroy the ring of delocalised electrons and the stability that goes with it. Substitution keeps the ring intact.",
        },
      ],
    },
  ],
};

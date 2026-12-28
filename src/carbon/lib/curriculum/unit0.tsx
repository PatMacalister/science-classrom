import type { UnitModule } from "./types";
import Mol, { MolRow } from "@/carbon/components/Mol";
import { Build3DLab, ChainLab, NotationsLab, SketchLab } from "@/carbon/components/labs/labs-unit0";

export const unit0: UnitModule = {
  unit: {
    id: "u0",
    num: 0,
    title: "Carbon's Toolkit",
    blurb:
      "One element builds the molecules of every living thing, of fuels, plastics and medicines. Find out what makes carbon able to do this, learn to read the zig-zag drawings chemists use for its compounds, and meet the simplest family of all: molecules made of nothing but carbon and hydrogen.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "four-bonds",
      unitId: "u0",
      title: "Four Bonds: Why Carbon",
      subtitle:
        "Four electrons to share, four bonds to make, and chains that hold: why one element out of more than a hundred gets a whole branch of chemistry, and what shape its bonds give a molecule.",
      seeAlso: [
        { course: "catalyst", slug: "covalent", label: { en: "Catalyst: Covalent Bonds", de: "Catalyst: Kovalente Bindung" } },
        { course: "catalyst", slug: "molecular-shapes", label: { en: "Catalyst: Molecular Shapes", de: "Catalyst: Molekülformen" } },
      ],
      Theory: () => (
        <>
          <h2>A branch of chemistry for one element</h2>
          <p>
            Sugar, petrol, a nylon jacket, the DNA in your cells and the aspirin in the cupboard have
            one thing in common: their molecules are built on a frame of carbon atoms. The compounds
            of carbon are so many, and so alike in the way they are built, that they have their own
            branch of chemistry. It is called <strong>organic chemistry</strong>, because until the
            nineteenth century people believed that such substances could only be made by living
            organisms, with the help of a special “life force”.
          </p>
          <p>
            In 1828 Friedrich Wöhler heated ammonium cyanate, a salt with no connection to anything
            alive, and got urea, a substance until then known from urine. The same atoms had simply
            rearranged. The idea of a life force did not vanish overnight, but from then on it lost
            ground with every further compound made in a flask. The name “organic” stayed. Today it
            means nothing more than: the chemistry of carbon compounds.
          </p>

          <h2>Four electrons to share</h2>
          <p>
            A carbon atom has six electrons. Two sit close to the nucleus and take no part in
            chemistry. The other four are in the outer shell, which has room for eight. Carbon is
            exactly half full: too far from empty to give four electrons away, too far from full to
            take four. So it <strong>shares</strong>. Each shared pair of electrons is one covalent
            bond, and four shared pairs fill the shell.
          </p>
          <div className="formula">
            H: 1 bond &nbsp;&nbsp; O: 2 bonds &nbsp;&nbsp; N: 3 bonds &nbsp;&nbsp; C: 4 bonds &nbsp;&nbsp; F, Cl, Br: 1 bond
            <span className="note">the number of bonds an uncharged atom of each element makes in organic molecules</span>
          </div>
          <p>
            These five numbers are the grammar of the whole course. A drawing in which a carbon has
            five bonds or an oxygen three (without a charge) is not a rare molecule. It is a mistake.
            The labs in this course refuse to draw one.
          </p>
          <MolRow>
            <Mol smiles="C" mode="full" label="Methane: a carbon with four hydrogens" caption="methane, CH₄" />
            <Mol smiles="CC" mode="full" label="Ethane: two carbons joined by a single bond, three hydrogens on each" caption="ethane, C₂H₆" />
            <Mol smiles="CO" mode="full" label="Methanol: a carbon with three hydrogens and an OH group" caption="methanol, CH₃OH" />
          </MolRow>

          <h2>Chains that hold</h2>
          <p>
            Other elements make four bonds too. Silicon, directly below carbon in the periodic table,
            does. What sets carbon apart is how well it bonds <em>to itself</em>. A carbon–carbon bond
            is strong, nearly as strong as a carbon–hydrogen bond, and it is not attacked by water or
            air at room temperature. Carbon atoms can therefore line up in chains of any length,
            branch, and close into rings, and the result stays intact for years. Chains of silicon
            atoms are much weaker and fall apart in air and water.
          </p>
          <p>
            Add two more facts and the count of possible molecules runs away. Carbon can bond to a
            neighbour once, twice or three times (single, double and triple bonds). And into any
            chain you can build oxygen, nitrogen, sulfur or a halogen. Chemists have described many
            millions of carbon compounds so far, far more than the compounds of all other elements
            put together.
          </p>

          <h2>The shape around a carbon</h2>
          <p>
            Electron pairs repel each other, so the bonds around an atom point as far away from one
            another as they can. For a carbon the result depends only on how many neighbours it has.
          </p>
          <ul>
            <li>
              <strong>Four neighbours</strong> (four single bonds): the bonds point to the corners of
              a tetrahedron, 109.5° apart. Methane is not a flat cross.
            </li>
            <li>
              <strong>Three neighbours</strong> (one double bond): the bonds lie in one plane, 120°
              apart. The six atoms of ethene are flat like a tile.
            </li>
            <li>
              <strong>Two neighbours</strong> (a triple bond, or two double bonds): a straight line,
              180°. The four atoms of ethyne lie on one axis.
            </li>
          </ul>
          <p>
            You will meet the labels <strong>sp³</strong>, <strong>sp²</strong> and{" "}
            <strong>sp</strong> for these three cases. They come from a description of how the
            carbon’s electron clouds mix (hybridisation). For this course it is enough to read them
            as names: sp³ means tetrahedral, sp² flat, sp straight.
          </p>
          <div className="callout note">
            <span className="co-title">Shorter means stronger</span>
            <p>
              A typical carbon–carbon single bond is 154&nbsp;pm long, a double bond 134&nbsp;pm, a
              triple bond 120&nbsp;pm (1&nbsp;pm is a millionth of a millionth of a metre). More
              shared pairs pull the two atoms closer and hold them more firmly. A single bond also
              lets the two halves of the molecule rotate against each other. A double bond does not,
              and that will matter in unit&nbsp;1.
            </p>
          </div>

          <h2>Diamond and graphite</h2>
          <p>
            Carbon shows both shapes even on its own. In diamond every atom has four neighbours at
            the corners of a tetrahedron, and the network runs through the whole crystal: the hardest
            natural material. In graphite every atom has three neighbours in a flat sheet of
            hexagons, and the sheets slide over each other: pencil lead. Same element, different
            bonding pattern, opposite properties. That sentence, with “same atoms” in place of “same
            element”, is the theme of this course.
          </p>
        </>
      ),
      lab: {
        title: "Carbon in Three Dimensions",
        intro: (
          <>
            <p>
              A ball-and-stick model you can turn: drag it sideways, use the two sliders, or click
              the model and use the arrow keys. The readouts give the shape at every carbon and the
              angle between two of its bonds, measured in the model.
            </p>
            <ul>
              <li>Turn methane until one hydrogen points straight at you. What do the other three look like from there?</li>
              <li>Compare ethane, ethene and ethyne. How do the angle and the carbon–carbon distance change with the number of bonds between the carbons?</li>
              <li>Turn ethene until you look along its plane. Can you make all six atoms line up edge-on? Try the same with ethane.</li>
              <li>In propene, which carbons are flat and which is tetrahedral? Predict before you read the readouts.</li>
            </ul>
          </>
        ),
        Component: Build3DLab,
      },
      quiz: [
        {
          q: "Why does carbon form four covalent bonds?",
          choices: [
            "Its nucleus holds four protons",
            "It has four outer electrons and shares each of them to fill its shell",
            "It always takes four electrons away from its neighbours",
            "It gives up its four outer electrons and becomes an ion with a charge of four plus",
          ],
          answer: 1,
          explain:
            "Carbon has six electrons, four of them in the outer shell, which holds eight. Sharing four pairs fills it. Giving away or taking four electrons would cost far too much energy.",
        },
        {
          q: "What did Wöhler's experiment of 1828 show?",
          choices: [
            "That carbon makes four bonds",
            "That urea contains no carbon",
            "That living organisms contain a special life force which no laboratory can ever replace or imitate",
            "That a substance known from living things can be made from a salt of non-living origin",
          ],
          answer: 3,
          explain:
            "Heating ammonium cyanate gave urea. A compound thought to need a living organism came out of a flask, which undermined the idea of a life force.",
        },
        {
          q: "A carbon atom has three neighbours and one double bond. What is the shape around it?",
          choices: ["Flat, with angles of about 120°", "Tetrahedral, with angles of 109.5°", "A straight line, 180°", "A square, with angles of 90°"],
          answer: 0,
          explain: "Three neighbours spread out as far as possible in one plane: 120° apart. This is the sp² case.",
        },
        {
          q: "Silicon also makes four bonds. Why is there no comparable “silicon chemistry” of long chains?",
          choices: [
            "Silicon is too rare on Earth",
            "Silicon atoms cannot bond to hydrogen at all, so no silicon counterpart of methane can exist",
            "Bonds between silicon atoms are much weaker and are attacked by air and water",
            "Silicon makes only double bonds",
          ],
          answer: 2,
          explain:
            "Carbon–carbon bonds are strong and inert at room temperature. Silicon–silicon chains break down easily. (Silicon is in fact very common: most rock is made of its compounds with oxygen.)",
        },
        {
          q: "Which statement about carbon–carbon bonds is right?",
          choices: [
            "A triple bond is the longest of the three",
            "A double bond is shorter than a single bond",
            "All three kinds have the same length",
            "A single bond cannot rotate, a double bond can",
          ],
          answer: 1,
          explain:
            "Typical lengths are 154 pm (single), 134 pm (double) and 120 pm (triple): more shared pairs, shorter bond. And it is the single bond that rotates freely.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "drawing-molecules",
      unitId: "u0",
      title: "Drawing Molecules",
      subtitle:
        "Molecular formula, full structural formula, condensed formula and the skeletal zig-zag: four ways to write the same molecule, and how to find the hydrogens nobody drew.",
      buildsOn: ["four-bonds"],
      Theory: () => (
        <>
          <h2>A formula that says too little</h2>
          <p>
            C₂H₆O. Two carbons, six hydrogens, one oxygen. This is a <strong>molecular formula</strong>:
            a list of atoms. It tells you the mass of the molecule and nothing about how the atoms
            are joined. And there are two ways to join these nine atoms so that every one of them
            has its proper number of bonds.
          </p>
          <MolRow>
            <Mol smiles="CCO" mode="full" label="Ethanol: two carbons in a row, the second carries an OH group" caption="ethanol: liquid, boils at 78 °C" />
            <Mol smiles="COC" mode="full" label="Dimethyl ether: an oxygen between two carbons" caption="dimethyl ether: gas, boils at −24 °C" />
          </MolRow>
          <p>
            One is the alcohol in wine. The other is a gas used as a propellant in spray cans. In
            organic chemistry the formula is never enough. What matters is the{" "}
            <strong>structure</strong>: which atom is bonded to which.
          </p>

          <h2>The full structural formula</h2>
          <p>
            The drawings above show every atom as a letter and every bond as a line. That is the
            <strong> full structural formula</strong>. It hides nothing, which makes it the right
            tool for checking that each atom has its bonds: four at every C, two at every O, one at
            every H. It is also slow to draw and hard to read as soon as a molecule has more than a
            handful of atoms. Note that it is a flat map of connections. The real molecule is
            three-dimensional, as the lab of the last lesson showed.
          </p>

          <h2>The condensed formula</h2>
          <p>
            For typing, chemists write each carbon together with its hydrogens, in the order of the
            chain: CH₃CH₂OH for ethanol, CH₃OCH₃ for dimethyl ether. This is the{" "}
            <strong>condensed formula</strong>. A side group goes in brackets behind the carbon that
            carries it: CH₃CH(CH₃)CH₃ is a chain of three carbons with a CH₃ group on the middle one.
          </p>
          <div className="formula">
            CH₃ – an end of a chain &nbsp;&nbsp; CH₂ – a link in a chain &nbsp;&nbsp; CH – a branching point &nbsp;&nbsp; C – four carbon neighbours
            <span className="note">how many hydrogens a carbon with only single bonds carries, by its number of carbon neighbours</span>
          </div>

          <h2>The skeletal formula</h2>
          <p>
            The drawing that organic chemists actually use leaves out almost everything, according
            to three rules.
          </p>
          <ul>
            <li>Carbon atoms are not written. Every <strong>corner</strong> and every <strong>free end</strong> of a line is a carbon.</li>
            <li>Hydrogens on carbon are not drawn. Every carbon has as many as it needs to reach four bonds.</li>
            <li>All other atoms are written out, together with the hydrogens on them: O, OH, N, NH₂, Cl.</li>
          </ul>
          <MolRow>
            <Mol smiles="CCCC" label="Skeletal formula of butane: a zig-zag of three lines" caption="butane, C₄H₁₀: four carbons, no letters at all" />
            <Mol smiles="CC(C)C" label="Skeletal formula of 2-methylpropane: three lines meeting at one point" caption="2-methylpropane, also C₄H₁₀" />
            <Mol smiles="CCO" label="Skeletal formula of ethanol: one line and a line to OH" caption="ethanol: the O and its H are written" />
          </MolRow>
          <p>
            The chain is drawn as a zig-zag because that is roughly what it looks like: the angle at
            a tetrahedral carbon is 109.5°, not 180°. A double bond is drawn as two parallel lines, a
            triple bond as three.
          </p>

          <h2>Finding the hidden hydrogens</h2>
          <p>
            To read a skeletal formula, count the lines that meet at a carbon, with a double line
            counting twice. Subtract from four. What is left is the number of hydrogens.
          </p>
          <div className="formula">
            hydrogens on a carbon = 4 − lines that meet there
            <span className="note">a free end has 3, a corner in a chain 2, a point where three lines meet 1, a point where four meet none</span>
          </div>
          <MolRow>
            <Mol smiles="CC(C)CC(C)(C)C" label="Skeletal formula of 2,2,4-trimethylpentane" caption="2,2,4-trimethylpentane: five ends, one corner, one fork, one crossing" />
            <Mol smiles="CC(=O)C" label="Skeletal formula of propanone: three carbons, the middle one double-bonded to O" caption="propanone: the middle carbon has 4 lines and no hydrogen" />
          </MolRow>
          <p>
            Count the first one. Five ends give 5 × 3 = 15 hydrogens, the corner 2, the fork 1, the
            crossing 0: 18 hydrogens on 8 carbons, C₈H₁₈. With some practice you stop counting and
            simply see it.
          </p>
          <div className="callout note">
            <span className="co-title">A drawing may be turned, flipped and bent</span>
            <p>
              A skeletal formula records connections, not positions. The same molecule can be drawn
              with the chain running left or right, the zig-zag starting up or down, a side group
              pointing up or down. Two drawings show the same molecule if you can match them atom by
              atom with the same neighbours. They show different molecules if you cannot, however
              similar they look.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Three Ways to Write One Molecule",
        intro: (
          <>
            <p>
              Choose a molecule and see its full structural formula, its skeletal formula and its
              condensed formula side by side. Tap any atom in the skeletal drawing and the lab counts
              the lines there and tells you the hydrogens it carries.
            </p>
            <ul>
              <li>Take 2,2,4-trimethylpentane. Predict the hydrogens on each carbon before you tap it.</li>
              <li>In propanone, why does the middle carbon carry no hydrogen at all?</li>
              <li>Benzene: every corner has three lines’ worth of bonds. How many hydrogens does the ring carry in total?</li>
              <li>Compare the full and the skeletal formula of cyclohexane. How many atoms does the skeletal one leave out?</li>
            </ul>
          </>
        ),
        Component: NotationsLab,
      },
      extraLab: {
        title: "The Sketcher",
        intro: (
          <>
            <p>
              Draw a molecule of your own. Tap an atom to pick it, then press an element button to
              attach a new atom there. Pick two atoms to change the bond between them or to close a
              ring. The lab fills in the hydrogens, counts every atom, and refuses a bond that would
              break the rules of valence. You will use this tool again in later lessons.
            </p>
            <ul>
              <li>Start from ethanol and turn it into its isomer dimethyl ether. Which readouts change, which stay?</li>
              <li>Build a chain of five carbons, then turn one single bond into a double bond. How many hydrogens disappear?</li>
              <li>Pick the two ends of a six-carbon chain and join them. What happens to the formula?</li>
              <li>Try to give an oxygen three bonds. What does the lab say?</li>
            </ul>
          </>
        ),
        Component: SketchLab,
      },
      quiz: [
        {
          q: "What does a corner in a skeletal formula stand for?",
          choices: ["A hydrogen atom", "A double bond", "A carbon atom with enough hydrogens to make four bonds", "A place where the chain is free to rotate about one of its single bonds"],
          answer: 2,
          explain: "Every corner and every free line end is a carbon. Its hydrogens are not drawn: there are as many as it needs for four bonds.",
        },
        {
          q: "A carbon in a skeletal formula sits at a point where three single lines meet. How many hydrogens does it carry?",
          choices: ["One", "Two", "Three", "None"],
          answer: 0,
          explain: "Four minus three lines leaves one hydrogen. This is a CH group, a branching point.",
        },
        {
          q: "Ethanol and dimethyl ether both have the formula C₂H₆O. What does that show?",
          choices: [
            "That they are one and the same substance, sold and labelled under two different names",
            "That one of the two formulas must be wrong",
            "That oxygen can make one or three bonds",
            "That a molecular formula does not say how the atoms are joined",
          ],
          answer: 3,
          explain: "Same atoms, different connections: C–C–O–H in ethanol, C–O–C in dimethyl ether. They are different substances with different properties.",
        },
        {
          q: "Which condensed formula belongs to a chain of three carbons with a CH₃ group on the middle carbon?",
          choices: ["CH₃CH₂CH₂CH₃", "CH₃CH(CH₃)CH₃", "CH₃CH₂CH₃", "CH₂(CH₃)CH₂CH₃"],
          answer: 1,
          explain: "The side group is written in brackets behind the carbon that carries it. That carbon keeps one hydrogen: CH.",
        },
        {
          q: "Which atoms are always written out in a skeletal formula?",
          choices: [
            "Only the carbons at the two ends of the chain, because nothing else marks where it stops",
            "All hydrogens",
            "All atoms other than carbon, with the hydrogens bonded to them",
            "None: a skeletal formula has no letters",
          ],
          answer: 2,
          explain: "O, N, S and the halogens appear as letters, and a hydrogen on one of them is written too (OH, NH₂). Only carbon and the hydrogens on carbon are left out.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "hydrocarbons",
      unitId: "u0",
      title: "Hydrocarbons: Alkanes, Alkenes, Alkynes",
      subtitle:
        "Molecules of carbon and hydrogen only: three families, one general formula each, and boiling points that climb with every carbon added to the chain.",
      buildsOn: ["drawing-molecules"],
      seeAlso: [{ course: "catalyst", slug: "intermolecular", label: { en: "Catalyst: Intermolecular Forces", de: "Catalyst: Zwischenmolekulare Kräfte" } }],
      Theory: () => (
        <>
          <h2>The simplest organic molecules</h2>
          <p>
            A <strong>hydrocarbon</strong> contains carbon and hydrogen and nothing else. Natural
            gas, petrol, candle wax and polyethylene are hydrocarbons. They are the bare frames to
            which, from unit&nbsp;2 on, the more reactive groups will be attached, so it pays to
            know them first.
          </p>

          <h2>Alkanes: single bonds only</h2>
          <p>
            In an <strong>alkane</strong> every bond is a single bond. Each carbon holds as many
            hydrogens as it possibly can, which is why alkanes are called{" "}
            <strong>saturated</strong>. The first four have names of their own. From five carbons on,
            the name is a Greek number word with the ending <em>-ane</em>.
          </p>
          <MolRow>
            <Mol smiles="C" mode="full" bond={26} label="Methane" caption="methane CH₄" />
            <Mol smiles="CC" label="Ethane" caption="ethane C₂H₆" />
            <Mol smiles="CCC" label="Propane" caption="propane C₃H₈" />
            <Mol smiles="CCCC" label="Butane" caption="butane C₄H₁₀" />
            <Mol smiles="CCCCC" label="Pentane" caption="pentane C₅H₁₂" />
            <Mol smiles="CCCCCC" label="Hexane" caption="hexane C₆H₁₄" />
          </MolRow>
          <p>
            Look at the formulas. Each step adds one carbon and two hydrogens, one CH₂ link. A chain
            of n carbons has two hydrogens per carbon plus one extra at each end.
          </p>
          <div className="formula">
            alkanes: CₙH₂ₙ₊₂
            <span className="note">n is the number of carbon atoms; this holds for branched chains too, but not for rings</span>
          </div>
          <p>
            A family like this, in which every member differs from the next by one CH₂ and all share
            the same kind of bonding, is a <strong>homologous series</strong>. Its members behave
            alike chemically, and their physical properties change step by step.
          </p>

          <h2>Why longer chains boil higher</h2>
          <p>
            Methane boils at −162&nbsp;°C, butane just below 0&nbsp;°C, octane at 126&nbsp;°C. Nothing
            about the bonds inside the molecules changes along the way. What changes is the
            attraction <em>between</em> molecules. Alkane molecules have no charged ends. They
            attract each other only through the weak, short-lived forces that arise wherever electron
            clouds come close (London forces). Every CH₂ link adds a little more surface for these
            forces, and to boil the liquid all of them have to be overcome at once.
          </p>
          <p>
            That is why alkanes with one to four carbons are gases at room temperature (natural gas,
            camping gas), those with five to about sixteen are liquids (petrol, diesel), and those
            beyond about seventeen are waxy solids (candle wax). A branched molecule is more compact
            than a straight one with the same atoms, touches its neighbours over less surface and
            boils lower: butane at −0.5&nbsp;°C, its branched isomer 2-methylpropane at −12&nbsp;°C.
          </p>

          <h2>Alkenes and alkynes: fewer hydrogens</h2>
          <p>
            An <strong>alkene</strong> has one carbon–carbon double bond, an{" "}
            <strong>alkyne</strong> one triple bond. The names keep the stem and change the ending:
            ethane, eth<em>ene</em>, eth<em>yne</em>. Each extra bond between two carbons costs two
            hydrogens, so the general formulas are:
          </p>
          <div className="formula">
            alkenes: CₙH₂ₙ &nbsp;&nbsp;&nbsp; alkynes: CₙH₂ₙ₋₂
            <span className="note">for one double or one triple bond in an open chain</span>
          </div>
          <MolRow>
            <Mol smiles="C=C" mode="full" bond={28} label="Ethene: two carbons joined by a double bond, two hydrogens on each" caption="ethene C₂H₄" />
            <Mol smiles="CC=C" label="Propene in skeletal form" caption="propene C₃H₆" />
            <Mol smiles="C#C" mode="full" bond={28} label="Ethyne: two carbons joined by a triple bond, one hydrogen on each" caption="ethyne C₂H₂" />
          </MolRow>
          <p>
            Because they could take up more hydrogen, alkenes and alkynes are called{" "}
            <strong>unsaturated</strong>. The word on a margarine tub means exactly this: carbon
            chains with double bonds in them. The double bond is also where the chemistry happens.
            Alkanes react with very little. Alkenes react with a great deal, as unit&nbsp;3 will show.
          </p>

          <h2>What all hydrocarbons share</h2>
          <ul>
            <li>They do not mix with water. Water molecules attract each other strongly and a hydrocarbon has nothing to offer them (a liquid alkane floats on top, being less dense than water).</li>
            <li>They mix well with each other and with fats and oils.</li>
            <li>They burn. With enough oxygen the only products are carbon dioxide and water.</li>
          </ul>
          <div className="formula">
            CH₄ + 2 O₂ → CO₂ + 2 H₂O
            <span className="note">the complete combustion of methane; every carbon ends in CO₂, every two hydrogens in one H₂O</span>
          </div>
          <div className="callout note">
            <span className="co-title">The gas you can smell is not the gas</span>
            <p>
              Methane, propane and butane have no smell. The smell of “gas” comes from a trace of a
              sulfur compound added on purpose, so that a leak is noticed. You will meet that family,
              the thiols, on the Group Table.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Chain Grows",
        intro: (
          <>
            <p>
              Choose a family and set the number of carbon atoms. The lab draws the molecule, counts
              its atoms and marks its measured boiling point in the chart. The dashed line is room
              temperature: points below it are gases, points above it liquids.
            </p>
            <ul>
              <li>Step the alkanes from one to ten carbons. By how much does the boiling point rise per carbon at the start, and by how much at the end?</li>
              <li>Which is the first alkane that is a liquid at 20 °C?</li>
              <li>Compare propane, propene and propyne. How does the formula change, and does the boiling point change much?</li>
              <li>Watch “hydrogens per carbon” as the alkane chain grows. Which value does it approach, and why can it never reach it?</li>
            </ul>
          </>
        ),
        Component: ChainLab,
      },
      problems: [
        {
          prompt: "How many hydrogen atoms does an alkane with 12 carbon atoms have?",
          answer: 26,
          unit: "atoms",
          tolerancePct: 0,
          hint: "Use the general formula CₙH₂ₙ₊₂ with n = 12.",
          explain: "2 · 12 + 2 = 26. The alkane is dodecane, C₁₂H₂₆.",
        },
        {
          prompt: "What is the molar mass of butane, C₄H₁₀? Use C = 12.01 g/mol and H = 1.008 g/mol.",
          answer: 58.12,
          unit: "g/mol",
          tolerancePct: 0.5,
          hint: "Four carbons and ten hydrogens: add up their molar masses.",
          explain: "4 · 12.01 + 10 · 1.008 = 48.04 + 10.08 = 58.12 g/mol.",
        },
        {
          prompt: "How many molecules of O₂ are needed to burn one molecule of propane, C₃H₈, completely to CO₂ and H₂O?",
          answer: 5,
          unit: "molecules",
          tolerancePct: 0,
          hint: "Three carbons give 3 CO₂, eight hydrogens give 4 H₂O. Count the oxygen atoms on the right.",
          explain: "3 CO₂ contain 6 oxygen atoms, 4 H₂O contain 4: together 10 atoms, which is 5 O₂. C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O.",
        },
      ],
      quiz: [
        {
          q: "What is the general formula of the alkanes?",
          choices: ["CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙHₙ", "CₙH₂ₙ₊₂"],
          answer: 3,
          explain: "Two hydrogens for every carbon in the chain plus one more at each end.",
        },
        {
          q: "Why does octane boil at a much higher temperature than methane?",
          choices: [
            "Its molecules attract each other over a larger surface",
            "Its carbon–carbon bonds are stronger and have to be broken before the liquid can boil",
            "It contains more double bonds",
            "Its molecules carry electric charges",
          ],
          answer: 0,
          explain: "Boiling separates whole molecules from each other. The bonds inside them stay intact. A longer chain offers more surface for the weak attractions between molecules.",
        },
        {
          q: "What does “unsaturated” mean for a hydrocarbon?",
          choices: [
            "It dissolves in water",
            "It contains at least one double or triple bond between carbons",
            "It has a branched chain with at least one carbon that carries three other carbons",
            "It cannot burn",
          ],
          answer: 1,
          explain: "A double or triple bond means the molecule holds fewer hydrogens than it could. It can still take some up, so it is not saturated.",
        },
        {
          q: "Butane and 2-methylpropane are both C₄H₁₀. Which one boils lower, and why?",
          choices: [
            "Butane, because it is the longer chain",
            "Butane, because it has more hydrogens",
            "2-Methylpropane, because the compact molecule touches its neighbours over less surface",
            "Neither: two compounds with equal molecular formulas always have exactly equal boiling points",
          ],
          answer: 2,
          explain: "The branched molecule is more nearly a ball. Less contact between molecules means weaker attraction: −12 °C against −0.5 °C.",
        },
        {
          q: "What is formed when a hydrocarbon burns with plenty of oxygen?",
          choices: ["Carbon and hydrogen gas", "Carbon dioxide and water", "Carbon monoxide and hydrogen", "Only water"],
          answer: 1,
          explain: "Complete combustion turns every carbon into CO₂ and the hydrogens into H₂O. Carbon monoxide and soot appear only when oxygen is short.",
        },
      ],
    },
  ],
};

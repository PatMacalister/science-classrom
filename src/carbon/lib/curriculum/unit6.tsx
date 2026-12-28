import type { UnitModule } from "./types";
import Mol, { MolRow } from "@/carbon/components/Mol";
import { FattyAcidLab, PeptideLab, PocketLab, PortraitLab } from "@/carbon/components/labs/labs-unit6";

export const unit6: UnitModule = {
  unit: {
    id: "u6",
    num: 6,
    track: "advanced",
    title: "The Chemistry of Life",
    blurb:
      "Sugar, fat, protein: the words on every food label are functional groups at work. See why oil is liquid and butter is not, how twenty amino acids make every protein there is, and how the shape of a small molecule decides whether it becomes a medicine. Finish with a portrait of a molecule of your own choice.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "sugars-and-fats",
      unitId: "u6",
      title: "Sugars and Fats",
      subtitle:
        "Sugars are carbon chains covered in OH groups, fats are esters with long hydrocarbon tails. That difference explains what dissolves, what melts and what stores the most energy.",
      buildsOn: ["alcohols-and-ethers", "oxidation-and-esters"],
      seeAlso: [
        { course: "helix", slug: "respiration", label: { en: "Helix: Respiration", de: "Helix: Zellatmung" } },
        { course: "helix", slug: "membrane", label: { en: "Helix: The Cell Membrane", de: "Helix: Die Zellmembran" } },
      ],
      Theory: () => (
        <>
          <h2>Sugars: a carbonyl and many OH groups</h2>
          <p>
            Glucose, the fuel of your cells, has the formula C₆H₁₂O₆. Written as an open chain it is
            six carbons long, with an aldehyde group at one end and an OH group on each of the other
            five carbons. That makes it both an aldehyde and an alcohol five times over, and the two
            kinds of group react with each other. The OH on carbon 5 adds to the C=O of carbon 1,
            and the chain closes into a six-membered ring with one oxygen in it. In water, far more
            than 99 % of glucose molecules are in the ring form.
          </p>
          <MolRow>
            <Mol smiles="OCC(O)C(O)C(O)C(O)C=O" label="Glucose as an open chain: six carbons, an aldehyde group at one end, an OH group on each of the others" caption="glucose, open chain" />
            <Mol smiles="OCC1OC(O)C(O)C(O)C1O" label="Glucose as a ring: five carbons and one oxygen form a six-membered ring, with OH groups around it" caption="glucose, ring form" />
          </MolRow>
          <p>
            With five OH groups on six carbons, a glucose molecule forms hydrogen bonds in every
            direction. That is why sugar dissolves so well in water, why it is a solid, and why it
            chars instead of boiling. Fructose, the sugar of fruit, is an isomer of glucose with a
            ketone group in place of the aldehyde.
          </p>
          <p>
            Four of the carbons in the glucose chain are stereocentres, so sixteen stereoisomers of
            this one structure exist. Only one of them is glucose. Enzymes tell them apart without
            fail.
          </p>

          <h2>Joining sugars</h2>
          <p>
            Two sugar rings can join through an oxygen bridge, with a molecule of water split off: a
            condensation again. The link is called a <strong>glycosidic bond</strong>. Glucose and
            fructose joined in this way are sucrose, table sugar. Thousands of glucose rings in a
            row are a polymer, and which polymer depends on a detail of the link:
          </p>
          <ul>
            <li>
              In <strong>starch</strong> the links make the chain coil. Starch is the energy store
              of plants. Your enzymes cut it back into glucose, beginning in your mouth.
            </li>
            <li>
              In <strong>cellulose</strong> every second ring is flipped over. The chains are
              straight, lie side by side and are bound to each other by hydrogen bonds into tough
              fibres. Wood, cotton and paper are cellulose. Humans have no enzyme for this link, so
              for us cellulose is fibre, not food.
            </li>
          </ul>
          <p>
            Same monomer, same atoms, a different geometry at one carbon, and the result is the
            difference between a potato and a tree trunk.
          </p>

          <h2>Fats: three esters on one glycerol</h2>
          <p>
            A fat molecule is an ester three times over. The alcohol is glycerol, with its three OH
            groups. Each of them is esterified with a <strong>fatty acid</strong>, a carboxylic acid
            with a long, unbranched hydrocarbon chain, typically of 16 or 18 carbons. The result is
            a <strong>triglyceride</strong>.
          </p>
          <MolRow>
            <Mol smiles="OCC(O)CO" label="Glycerol: three carbons, each with an OH group" caption="glycerol" />
            <Mol smiles="CCCC(=O)OCC(OC(=O)CCC)COC(=O)CCC" label="A small triglyceride: glycerol with three butanoic acid chains attached through ester links" caption="a small triglyceride (three C₄ chains; real fats have C₁₆ and C₁₈)" />
          </MolRow>
          <p>
            Compare this with glucose. A fat has only six oxygen atoms among more than fifty
            carbons, no O–H at all, and three long hydrocarbon tails. It cannot form hydrogen bonds
            with water and does not dissolve in it: fats are <strong>hydrophobic</strong>.
          </p>

          <h2>Saturated and unsaturated</h2>
          <p>
            A fatty acid with only single bonds in its chain is <strong>saturated</strong>: it holds
            as much hydrogen as it can. Its chain is a straight zigzag. Straight chains pack closely
            side by side, attract each other along their whole length, and the fat is solid at room
            temperature, like butter or tallow.
          </p>
          <p>
            An <strong>unsaturated</strong> fatty acid has one or more C=C double bonds. In nature
            these are almost always <em>cis</em>, and a cis double bond puts a rigid kink into the
            chain. Kinked chains cannot pack closely. The attraction between them is weaker, and
            the fat is liquid: an oil. Stearic acid, with 18 carbons and no double bond, melts at
            69&nbsp;°C. Oleic acid, the same chain with one cis double bond, melts at about
            13&nbsp;°C.
          </p>
          <MolRow>
            <Mol smiles="CCCCCCCCCCCCCCCCCC(O)=O" bond={20} label="Stearic acid: a straight chain of 18 carbons" caption="stearic acid, 18:0" />
            <Mol smiles="CCCCCCCC/C=C\CCCCCCCC(O)=O" bond={20} label="Oleic acid: 18 carbons with a cis double bond in the middle that kinks the chain" caption="oleic acid, 18:1 cis" />
          </MolRow>
          <p>
            Adding hydrogen to the double bonds, the addition from lesson&nbsp;3.2, turns an oil
            into a solid fat. This is how margarine was made from plant oils for a century. If the
            process is stopped halfway, some of the remaining double bonds switch from cis to{" "}
            <em>trans</em>. A trans chain is nearly straight, and such <strong>trans fats</strong>{" "}
            behave like saturated fats in the pan, but in the body they raise the risk of heart
            disease. Many countries now limit them by law.
          </p>
          <div className="callout note">
            <span className="co-title">Why fat is the better energy store</span>
            <p>
              Think of the oxidation ladder. The carbons of a fat are almost all at the bottom,
              bonded only to carbon and hydrogen. The carbons of a sugar each already carry an
              oxygen: they are partly oxidised. Burning to CO₂ therefore releases more than twice
              as much energy from a gram of fat as from a gram of sugar. And fat is stored without
              water, sugar is not.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Kinks and Melting Points",
        intro: (
          <>
            <p>
              Six fatty acids with their measured melting points. First keep the chain at 18 carbons
              and change the number of double bonds, then keep the chain saturated and change its
              length.
            </p>
            <ul>
              <li>Go from three double bonds to none, as in hardening an oil. How does the drawing change, and how the melting point?</li>
              <li>Which step makes the biggest jump: 0 to 1, 1 to 2 or 2 to 3 double bonds?</li>
              <li>Which of the 18-carbon acids are liquid at 20 °C? Which would still be liquid in a refrigerator at 5 °C?</li>
              <li>In the second view, how much does the melting point rise from 12 to 18 carbons? Which has the larger effect, six more carbons or one double bond?</li>
            </ul>
          </>
        ),
        Component: FattyAcidLab,
      },
      quiz: [
        {
          q: "Why does glucose dissolve so well in water?",
          choices: [
            "Because it is a small molecule",
            "Because it contains a ring",
            "Because its many OH groups form hydrogen bonds with water",
            "Because it carries an electric charge, as the ions of a salt such as sodium chloride do",
          ],
          answer: 2,
          explain: "Five OH groups on six carbons: the molecule can give and take hydrogen bonds in every direction.",
        },
        {
          q: "What is a fat molecule, chemically?",
          choices: [
            "An ester of glycerol with three fatty acids",
            "A long chain of glucose units",
            "A hydrocarbon without any oxygen",
            "A salt of a fatty acid",
          ],
          answer: 0,
          explain: "Each of the three OH groups of glycerol is esterified with a long-chain carboxylic acid: a triglyceride.",
        },
        {
          q: "Why is olive oil liquid at room temperature while butter is solid?",
          choices: [
            "Olive oil has shorter molecules",
            "Butter contains more water",
            "Olive oil contains no ester groups, so its molecules do not attract each other",
            "The cis double bonds kink its chains, so they cannot pack closely",
          ],
          answer: 3,
          explain: "Kinked chains touch each other less and attract each other less. Straight, saturated chains pack tightly and melt higher.",
        },
        {
          q: "Starch and cellulose are both made of glucose. Why can we digest only starch?",
          choices: [
            "Cellulose molecules are too small and slip through the gut wall before any enzyme can reach them",
            "The glucose units are linked differently, and we have no enzyme for the link in cellulose",
            "Cellulose contains nitrogen",
            "Starch dissolves in fat",
          ],
          answer: 1,
          explain: "Enzymes fit one particular geometry. The link in cellulose has a different shape from the link in starch.",
        },
        {
          q: "Why does a gram of fat supply more energy than a gram of sugar?",
          choices: [
            "Fat contains more oxygen",
            "Fat molecules are lighter",
            "Fat dissolves better in blood and therefore reaches the cells faster and more completely than sugar",
            "The carbons of fat are less oxidised to begin with, so more is released on the way to CO₂",
          ],
          answer: 3,
          explain: "A sugar carbon already has a bond to oxygen. A fat carbon starts at the bottom of the oxidation ladder.",
        },
      ],
      problems: [
        {
          prompt: "Glucose and fructose (each C₆H₁₂O₆, 180.16 g/mol) join to form sucrose, and one molecule of water (18.02 g/mol) is split off. What is the molar mass of sucrose?",
          answer: 342.3,
          unit: "g/mol",
          tolerancePct: 0.5,
          hint: "Add the two sugars and take off the water.",
          explain: "180.16 + 180.16 − 18.02 = 342.30 g/mol, which is C₁₂H₂₂O₁₁.",
        },
        {
          prompt: "How many moles of H₂ are needed to turn 1 mol of linolenic acid (18 carbons, three C=C double bonds) into stearic acid?",
          answer: 3,
          unit: "mol",
          tolerancePct: 0,
          hint: "Each double bond adds one molecule of H₂.",
          explain: "Three double bonds, three H₂.",
        },
        {
          prompt: "One glycerol molecule reacts with three fatty acid molecules to form one fat molecule. How many water molecules are set free?",
          answer: 3,
          unit: "molecules",
          tolerancePct: 0,
          hint: "One water per ester link.",
          explain: "Three ester links form, each with one water molecule: three.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "amino-acids-and-proteins",
      unitId: "u6",
      title: "Amino Acids and Proteins",
      subtitle:
        "An amine and an acid on the same carbon, twenty different side chains, and the amide bond that strings them together into the molecules that do nearly everything in a cell.",
      buildsOn: ["amines-and-amides", "chirality"],
      seeAlso: [
        { course: "helix", slug: "protein-synthesis", label: { en: "Helix: The Genetic Code", de: "Helix: Der genetische Code" } },
        { course: "helix", slug: "enzymes", label: { en: "Helix: Enzymes", de: "Helix: Enzyme" } },
      ],
      Theory: () => (
        <>
          <h2>One carbon, four neighbours</h2>
          <p>
            An <strong>amino acid</strong> has an amine group and a carboxylic acid group on the same
            carbon. That carbon also carries a hydrogen and a fourth group, the{" "}
            <strong>side chain</strong>, written R. Proteins are built from twenty different amino
            acids, and they differ only in R.
          </p>
          <div className="formula">
            H₂N–CHR–COOH
            <span className="note">the general structure of an amino acid; R is the side chain</span>
          </div>
          <MolRow>
            <Mol smiles="NCC(O)=O" label="Glycine: the side chain is a single hydrogen" caption="glycine: R = H" />
            <Mol smiles="CC(N)C(O)=O" label="Alanine: the side chain is a methyl group" caption="alanine: R = CH₃" />
            <Mol smiles="OCC(N)C(O)=O" label="Serine: the side chain carries an OH group" caption="serine: R = CH₂OH" />
            <Mol smiles="NC(CC1=CC=CC=C1)C(O)=O" label="Phenylalanine: the side chain carries a benzene ring" caption="phenylalanine: R = CH₂–C₆H₅" />
          </MolRow>
          <p>
            You can read the side chains with what you know from unit&nbsp;2. A hydrocarbon side
            chain such as that of alanine, valine or phenylalanine is hydrophobic. An OH as in
            serine forms hydrogen bonds. Some side chains carry a second acid group and are
            negatively charged in the cell, others a second amine and are positively charged.
            Cysteine has an SH group that can link up with a second cysteine.
          </p>
          <p>
            Two more things follow from earlier lessons. An amine is a base and a carboxylic acid is
            an acid, so in water the acid group hands its H⁺ to the amine group of the same
            molecule. The amino acid then carries a positive and a negative charge at once. This is
            why amino acids are solids that dissolve in water and melt only at high temperatures,
            like salts. And the central carbon has four different neighbours, except in glycine:
            amino acids are chiral. Proteins contain only the form called L.
          </p>

          <h2>The peptide bond</h2>
          <p>
            The acid group of one amino acid and the amine group of the next join to form an amide,
            and water is split off. In this setting the amide link is called a{" "}
            <strong>peptide bond</strong>. The product still has a free amine at one end and a free
            acid at the other, so the chain can grow in the same way: a condensation polymer, like
            nylon, but with twenty different monomers in a fixed order.
          </p>
          <p>
            From lesson&nbsp;2.3 you know the character of this bond. It is flat, it does not
            rotate, it is not basic, it lasts, and its N–H and C=O give and take hydrogen bonds.
            All of this matters for what comes next.
          </p>

          <h2>From a chain to a shape</h2>
          <ul>
            <li>
              <strong>Sequence.</strong> The order of the amino acids is written from the end with
              the free amine to the end with the free acid. It is laid down in the genes. Insulin
              has 51 amino acids, and a typical protein has a few hundred.
            </li>
            <li>
              <strong>Helix and sheet.</strong> The N–H of one peptide bond forms a hydrogen bond to
              the C=O of another further along. Repeated regularly, this coils the chain into a
              spiral, the α-helix, or lays stretches of it side by side into a β-sheet.
            </li>
            <li>
              <strong>Folding.</strong> In water, the hydrophobic side chains gather on the inside,
              away from the water, and the polar and charged ones stay on the outside. Hydrogen
              bonds, attractions between opposite charges and S–S bridges between cysteines hold the
              fold in place. The sequence alone decides the shape.
            </li>
          </ul>
          <p>
            The shape is the function. An enzyme works because its fold creates a pocket in which
            exactly one molecule fits. A fibre protein such as the keratin of hair works because its
            chains twist round each other like a rope.
          </p>
          <p>
            The forces that hold the fold are weak, each on its own. Heat or acid can break them
            without touching a single peptide bond. The chain unfolds, tangles with its neighbours
            and the protein has lost its function: it is <strong>denatured</strong>. That is what
            happens when an egg white turns solid in the pan, or when milk curdles with lemon juice.
          </p>
          <div className="callout note">
            <span className="co-title">How many proteins are possible?</span>
            <p>
              With twenty choices at each position, a chain of n amino acids can be built in 20ⁿ
              ways. For a small protein of 100 amino acids that is about 10¹³⁰, far more than there
              are atoms in the visible universe. Life uses a vanishing fraction of the possible
              sequences.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Peptide Builder",
        intro: (
          <>
            <p>
              String up to five amino acids together. The lab forms the peptide bonds, marks them
              and keeps count of the water that leaves.
            </p>
            <ul>
              <li>Build Gly–Ala, then reverse it to Ala–Gly. Same formula? Same molecule? Which end carries the free NH₂?</li>
              <li>How many peptide bonds and how many water molecules are there for 2, 3, 4 and 5 amino acids?</li>
              <li>Build a chain with serine and phenylalanine. Which side chain would rather face water, which would rather hide from it?</li>
              <li>Watch the last readout. How fast does the number of possible chains grow with length?</li>
            </ul>
          </>
        ),
        Component: PeptideLab,
      },
      quiz: [
        {
          q: "What do the twenty amino acids of proteins have in common?",
          choices: [
            "The same side chain",
            "An amine group and a carboxylic acid group on the same carbon",
            "A benzene ring",
            "Two acid groups",
          ],
          answer: 1,
          explain: "The backbone is the same in all of them. Only the side chain R differs.",
        },
        {
          q: "What kind of link is a peptide bond?",
          choices: ["An ester link", "An ether link", "A hydrogen bond", "An amide link"],
          answer: 3,
          explain: "The acid group of one amino acid and the amine group of the next are joined with loss of water: an amide.",
        },
        {
          q: "What holds an α-helix in its shape?",
          choices: [
            "Hydrogen bonds between the N–H and C=O groups of the backbone",
            "Double bonds between the amino acids",
            "Ester links between the side chains",
            "The weight of the chain",
          ],
          answer: 0,
          explain: "Each N–H points to a C=O a few amino acids further along the chain. Many weak bonds together hold the spiral.",
        },
        {
          q: "Where do the hydrophobic side chains of a protein dissolved in water mostly end up?",
          choices: [
            "On the outside, facing the water",
            "At the two ends of the chain, as far from each other as possible",
            "On the inside of the fold, away from the water",
            "They are split off",
          ],
          answer: 2,
          explain: "Hydrocarbon side chains cannot form hydrogen bonds with water. Tucked together inside, they disturb the water least.",
        },
        {
          q: "What happens when a protein is denatured by heat?",
          choices: [
            "Its fold is lost, while the sequence of amino acids stays the same",
            "Its peptide bonds are all broken, and the free amino acids drift apart",
            "Its amino acids turn into sugars",
            "It becomes a different sequence",
          ],
          answer: 0,
          explain: "Heat breaks the weak forces that hold the shape. The covalent peptide bonds survive, but without its shape the protein no longer works.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "medicines-and-design",
      unitId: "u6",
      title: "Medicines and Molecular Design",
      subtitle:
        "A medicine is a small molecule that fits a large one. Functional groups, shape and handedness decide whether it binds, and why changing one group can change everything.",
      buildsOn: ["amino-acids-and-proteins", "chirality"],
      seeAlso: [{ course: "helix", slug: "enzymes", label: { en: "Helix: Enzymes", de: "Helix: Enzyme" } }],
      Theory: () => (
        <>
          <div className="callout warn">
            <span className="co-title">What this lesson is, and is not</span>
            <p>
              This lesson explains how medicines work at the level of molecules. It is not medical
              advice. It says nothing about which medicine to take, how much or when. Those
              questions belong to a doctor or pharmacist, and to the leaflet in the packet. Never
              take, stop or change a medicine because of something you read here.
            </p>
          </div>

          <h2>Small molecule, large target</h2>
          <p>
            Most medicines are organic molecules of modest size, a few dozen atoms. They act by
            binding to a much larger molecule in the body, nearly always a protein: an enzyme whose
            work is to be slowed, or a receptor that passes on a signal. The protein has a pocket,
            and the medicine fits into it. Sitting there, it blocks the pocket for the molecule that
            normally belongs in it, or it imitates that molecule.
          </p>
          <p>
            What holds a medicine in its pocket are the forces you know: hydrogen bonds between OH,
            NH and C=O groups, the attraction between a charged group and its opposite charge, and
            hydrophobic parts lying against hydrophobic side chains. Each is weak. A good fit needs
            several of them at once, in exactly the right places. A molecule that makes only two
            contacts out of three falls out again.
          </p>

          <h2>Three molecules from the medicine cabinet</h2>
          <MolRow>
            <Mol smiles="CC(=O)OC1=CC=CC=C1C(O)=O" label="Acetylsalicylic acid: a benzene ring with a carboxylic acid group and, next to it, an ester group" caption="acetylsalicylic acid (aspirin)" />
            <Mol smiles="CC(=O)NC1=CC=C(O)C=C1" label="Paracetamol: a benzene ring with an OH group and, opposite it, an amide group" caption="paracetamol" />
            <Mol smiles="CC(C)CC1=CC=C(C=C1)C(C)C(O)=O" label="Ibuprofen: a benzene ring with a branched hydrocarbon group on one side and a carbon carrying a methyl and a carboxylic acid group on the other" caption="ibuprofen" />
          </MolRow>
          <p>
            Read them as a chemist would. Acetylsalicylic acid: a benzene ring, a carboxylic acid,
            an ester. Paracetamol: a benzene ring, an OH on the ring, an amide. Ibuprofen: a benzene
            ring, a carboxylic acid, a hydrocarbon tail, and one stereocentre. Flat rings as a rigid
            frame, a few polar groups for hydrogen bonds, and some hydrocarbon for the oily parts of
            a pocket: you will find this pattern in a great many medicines.
          </p>

          <h2>One group makes a difference</h2>
          <p>
            Extracts of willow bark were used against fever and pain for centuries. The active
            substance in them is turned into salicylic acid in the body, and salicylic acid itself
            was used as a medicine in the nineteenth century, though it is harsh on the stomach.
          </p>
          <MolRow>
            <Mol smiles="OC(=O)C1=CC=CC=C1O" label="Salicylic acid: a benzene ring with a carboxylic acid group and an OH group side by side" caption="salicylic acid" />
            <Mol smiles="CC(=O)OC1=CC=CC=C1C(O)=O" label="Acetylsalicylic acid: the same molecule with the OH group turned into an ester" caption="acetylsalicylic acid" />
          </MolRow>
          <p>
            Compare the two structures. They differ in one group: where salicylic acid has an OH on
            the ring, acetylsalicylic acid has an ester. The compound with the ester, sold from
            1899 under the name aspirin, turned out to be better tolerated. Much later it became
            clear how it works. The molecule enters the pocket of an enzyme that makes signal
            substances for pain and inflammation, and hands a small piece of its ester group, the
            CH₃–CO part, over to the enzyme. This blocks the pocket for good. Changing a single functional group had changed
            how the molecule acts.
          </p>
          <p>
            This is the daily work of medicinal chemistry. Start from a molecule that shows some
            effect, change one group at a time, and test each variant: does it bind better, does it
            dissolve, does it stay long enough in the body, does it leave other proteins alone?
          </p>

          <h2>Handedness matters</h2>
          <p>
            Proteins are chiral, so their pockets are chiral. Two enantiomers of a medicine are, for
            the body, two different substances. Ibuprofen has one stereocentre, and only one of its
            two forms fits the target enzyme well. With thalidomide (lesson&nbsp;4.1) the
            consequences were catastrophic. Today the two enantiomers of every new chiral medicine
            must be studied separately.
          </p>

          <h2>Getting there</h2>
          <p>
            A molecule that fits its pocket perfectly is still not a medicine. It has to reach the
            pocket. Swallowed, it must dissolve in the watery contents of the gut, pass through the
            fatty membranes of cells and travel in the blood. Too many polar groups, and it never
            crosses a membrane. Too few, and it never dissolves. Medicinal chemists balance OH and
            NH groups against hydrocarbon parts with care, and often turn an amine into its salt to
            help it dissolve (lesson&nbsp;2.3). The liver then changes foreign molecules, often by
            the oxidations of lesson&nbsp;3.3, so that they can be excreted.
          </p>
          <p>
            And it must be safe. Every medicine also binds, weakly, to proteins it was not meant
            for, and that is where side effects come from. Finding out takes many years of testing,
            first in the laboratory and then in carefully controlled studies with volunteers and
            patients. Of the thousands of molecules made in a project, usually at most one becomes
            a medicine.
          </p>
        </>
      ),
      lab: {
        title: "Three-Point Fit",
        intro: (
          <>
            <p>
              A cartoon of a binding pocket with three contact points, and four molecules to try.
              Turn each molecule in the pocket and count the contacts that hold.
            </p>
            <ul>
              <li>Molecule A fits. In which position, and how many contacts hold in the other two positions?</li>
              <li>Molecule B is the mirror image of A, with the same three groups. Can you make all three contacts hold at once? What is the best you can do?</li>
              <li>Molecules C and D each lack one group. Which contact is lost in each?</li>
              <li>Why does this explain that the two enantiomers of a medicine can act differently?</li>
            </ul>
          </>
        ),
        Component: PocketLab,
      },
      quiz: [
        {
          q: "How do most medicines act in the body?",
          choices: [
            "They bind to a particular protein and change what it does",
            "They react with every molecule they meet",
            "They supply the body with energy",
            "They change the DNA of all cells",
          ],
          answer: 0,
          explain: "A medicine fits the pocket of an enzyme or receptor and blocks or imitates the molecule that normally binds there.",
        },
        {
          q: "Which forces hold a medicine in the pocket of its target protein, in most cases?",
          choices: [
            "Strong covalent bonds only, which is why a medicine never leaves its target",
            "Gravity",
            "Several weak attractions at once, such as hydrogen bonds",
            "Magnetic forces",
          ],
          answer: 2,
          explain: "Each contact is weak, so several must fit at the same time. That is why the exact shape matters so much.",
        },
        {
          q: "Salicylic acid and acetylsalicylic acid differ in one functional group. Which?",
          choices: [
            "The carboxylic acid group is missing in one of them",
            "An OH group on the ring in one is an ester group in the other",
            "One has a benzene ring, the other has not",
            "One contains nitrogen",
          ],
          answer: 1,
          explain: "Both have the ring and the carboxylic acid. Where salicylic acid carries an OH, acetylsalicylic acid carries an ester.",
        },
        {
          q: "Why can two enantiomers of a medicine act differently in the body?",
          choices: [
            "They have different molar masses",
            "They dissolve differently in water, so only one of them ever reaches the blood",
            "One of them is not organic",
            "The pockets of proteins are chiral and fit the two forms differently",
          ],
          answer: 3,
          explain: "Proteins are built from one-handed amino acids. A chiral pocket tells left from right, as a glove does.",
        },
        {
          q: "Why must a medicine that is swallowed be neither too polar nor too hydrophobic?",
          choices: [
            "Because polar molecules are always poisonous and hydrophobic ones always pass straight through the body",
            "Because it has to dissolve in water and also pass through the fatty membranes of cells",
            "Because hydrophobic molecules have no taste",
            "Because the stomach only takes up salts",
          ],
          answer: 1,
          explain: "Too polar, and it cannot cross a membrane. Too hydrophobic, and it does not dissolve in the gut or the blood.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "project-molecule-portrait",
      unitId: "u6",
      title: "Project: A Molecule Portrait",
      subtitle:
        "Pick one molecule from a label at home, draw it, read its structure like a chemist, predict how it behaves, and check your predictions against measured data.",
      buildsOn: ["medicines-and-design"],
      Theory: () => (
        <>
          <h2>The task</h2>
          <p>
            Every label in your kitchen and bathroom is a list of organic molecules: citric acid,
            vanillin, glycerol, menthol, caffeine, lactic acid, ascorbic acid, sorbitol, limonene.
            Choose one and write its portrait on a single page. A portrait is not a copied
            encyclopaedia entry. It is your own reading of the structure, with predictions that you
            then check.
          </p>
          <div className="callout warn">
            <span className="co-title">Safety</span>
            <p>
              This project needs labels, paper and a reliable source, nothing else. You read labels.
              You do not open, smell, taste or mix products for it. Choose a molecule from food or
              from a cosmetic product. If you pick an ingredient of a medicine, describe its
              structure only: the portrait is not the place for statements about taking it.
            </p>
          </div>

          <h2>Step by step</h2>
          <ol>
            <li>
              <strong>Choose.</strong> Read three labels and note every ingredient name that sounds
              like a single compound. Pick one whose structure has no more than about 25 atoms other
              than hydrogen.
            </li>
            <li>
              <strong>Find the structure.</strong> Look it up in a reliable source such as an
              encyclopaedia or a chemical database, and note the source.
            </li>
            <li>
              <strong>Draw it</strong> by hand as a skeletal formula. Then draw it in the workbench
              below, or pick it from the shelf if it is there, and compare the formula and the molar
              mass with your source. If they differ, find your mistake.
            </li>
            <li>
              <strong>Read it.</strong> Circle and name every functional group. Count rings, double
              bonds and carbons with four different neighbours.
            </li>
            <li>
              <strong>Predict</strong> before you look anything up, and give a reason from the
              structure each time. Does it dissolve better in water or in oil? Is it an acid, a
              base or neither? Solid, liquid or gas at room temperature? Can it exist as mirror
              images?
            </li>
            <li>
              <strong>Check.</strong> Look up the measured melting point, boiling point and
              solubility. Where were you right? Where not, and what in the structure did you
              overlook?
            </li>
            <li>
              <strong>Explain its job.</strong> Why is this molecule in the product: as an acid, a
              flavour, a solvent, a preservative, a moisturiser? Which functional group does that
              job?
            </li>
            <li>
              <strong>Trace its origin.</strong> Is it obtained from plants, made by microorganisms
              or made from oil? Note that the molecule is the same whatever its origin. “Natural”
              and “synthetic” describe where a molecule comes from, not what it is.
            </li>
          </ol>

          <h2>What a good portrait contains</h2>
          <ul>
            <li>the name, the formula, the molar mass and a clean skeletal drawing with the groups marked,</li>
            <li>at least three predictions with reasons, each next to the measured value,</li>
            <li>one paragraph on what the molecule does in the product and which group is responsible,</li>
            <li>one sentence on where it comes from,</li>
            <li>your sources.</li>
          </ul>
          <p>
            If a prediction turns out wrong, leave it in and explain it. A portrait with one honest
            miss and a good explanation is worth more than one in which everything was right from
            the start.
          </p>
        </>
      ),
      lab: {
        title: "Portrait Workbench",
        intro: (
          <>
            <p>
              Take a molecule from the shelf or draw your own. The workbench reports everything that
              follows from the structure: formula, molar mass, functional groups, rings,
              stereocentres and the share of each element by mass.
            </p>
            <ul>
              <li>Use it to check your hand drawing: do formula and molar mass agree with your source?</li>
              <li>Compare the groups the bench finds with the ones you circled. Did you miss one?</li>
              <li>The bench says nothing about properties. Those predictions are yours.</li>
            </ul>
          </>
        ),
        Component: PortraitLab,
      },
      checklist: [
        { id: "mp-safety", text: "Read the safety note: labels are read, nothing is opened, smelled, tasted or mixed." },
        { id: "mp-choose", text: "Read three labels and chose one molecule with no more than about 25 atoms other than hydrogen." },
        { id: "mp-source", text: "Found its structure in a reliable source and noted the source." },
        { id: "mp-draw", text: "Drew the skeletal formula by hand and checked formula and molar mass in the workbench." },
        { id: "mp-groups", text: "Circled and named every functional group and counted rings, double bonds and stereocentres." },
        { id: "mp-predict", text: "Wrote down at least three predictions with reasons before looking up any property." },
        { id: "mp-check", text: "Looked up the measured values and explained every prediction that was off." },
        { id: "mp-job", text: "Explained what the molecule does in the product, which group is responsible and where it comes from." },
        { id: "mp-page", text: "Put everything on one page with the sources." },
      ],
    },
  ],
};

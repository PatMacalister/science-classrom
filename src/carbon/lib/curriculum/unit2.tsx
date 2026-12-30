import type { UnitModule } from "./types";
import Mol, { MolRow } from "@/carbon/components/Mol";
import { AmideLab, GroupSwapLab, SpotGroupLab } from "@/carbon/components/labs/labs-unit2";

export const unit2: UnitModule = {
  unit: {
    id: "u2",
    num: 2,
    title: "Functional Groups",
    blurb:
      "A carbon chain on its own does very little. Put one oxygen or nitrogen into it and the molecule boils a hundred degrees higher, mixes with water, turns sour or smells of fruit. Meet the small groups of atoms that decide what an organic molecule does, and learn to spot each of them at a glance.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "alcohols-and-ethers",
      unitId: "u2",
      title: "Alcohols and Ethers",
      subtitle:
        "One oxygen, two ways to build it in: the OH group that makes molecules cling to each other and to water, and the ether bridge that cannot.",
      buildsOn: ["isomers"],
      seeAlso: [{ course: "catalyst", slug: "intermolecular", label: { en: "Catalyst: Intermolecular Forces", de: "Catalyst: Zwischenmolekulare Kräfte" } }],
      Theory: () => (
        <>
          <h2>What a functional group is</h2>
          <p>
            Hydrocarbon chains are the scaffolding of organic molecules. They hold everything in
            place and take part in very little. The chemistry sits in small clusters of atoms
            attached to the scaffolding or built into it: an OH, a C=O, an NH₂. Such a cluster is a{" "}
            <strong>functional group</strong>. Molecules with the same functional group behave
            alike, almost regardless of the chain that carries it. This is what makes millions of
            compounds manageable: learn a dozen groups and you can predict the behaviour of
            molecules you have never seen.
          </p>
          <div className="formula">
            R–OH
            <span className="note">an alcohol; R stands for any carbon chain, “the rest of the molecule”</span>
          </div>

          <h2>Alcohols: water with a carbon chain</h2>
          <p>
            An <strong>alcohol</strong> has an OH group, called a hydroxy group, on a carbon that
            otherwise has only single bonds. Its name ends in <em>-ol</em>.
          </p>
          <MolRow>
            <Mol smiles="CO" mode="full" bond={28} label="Methanol" caption="methanol" />
            <Mol smiles="CCO" label="Ethanol" caption="ethanol" />
            <Mol smiles="CC(O)C" label="Propan-2-ol" caption="propan-2-ol" />
            <Mol smiles="OCC(O)CO" label="Propane-1,2,3-triol (glycerol): three carbons, an OH on each" caption="propane-1,2,3-triol (glycerol)" />
          </MolRow>
          <p>
            Ethanol is “alcohol” in the everyday sense. Yeast makes it from sugar, and it is the only
            alcohol the body can deal with in any quantity. Methanol, one carbon shorter, looks and
            smells similar and is a poison: small amounts cause blindness and death. Propan-2-ol is
            the disinfectant in hand gels. Glycerol, with three OH groups, is the syrupy backbone of
            every fat. The word “alcohol” on a label does not mean something drinkable.
          </p>

          <h2>Why the OH group changes everything</h2>
          <p>
            Compare two molecules of almost the same mass: propane boils at −42&nbsp;°C, ethanol at
            78&nbsp;°C. A hundred and twenty degrees for swapping a CH₃ for an OH.
          </p>
          <p>
            Oxygen pulls shared electrons towards itself much more strongly than hydrogen or carbon
            does. In an O–H bond the electrons sit closer to the oxygen, which leaves the oxygen
            slightly negative (δ−) and the hydrogen slightly positive (δ+). The positive hydrogen of
            one molecule is attracted to the negative oxygen of the next. This attraction is a{" "}
            <strong>hydrogen bond</strong>. It is many times weaker than a bond inside a
            molecule and much stronger than the attraction between hydrocarbon chains. To boil
            ethanol, all these hydrogen bonds must be broken, and that takes a higher temperature.
          </p>
          <p>
            Water is held together in the same way, which is why alcohols and water get on. Methanol,
            ethanol and propan-1-ol mix with water in any ratio. But the carbon chain has nothing to
            offer water, and as it grows it wins: butan-1-ol dissolves only to 73&nbsp;g per litre,
            pentan-1-ol to 22. The OH end is <strong>hydrophilic</strong> (“water-loving”), the chain
            is <strong>hydrophobic</strong> (“water-fearing”), and the molecule’s behaviour is a
            tug-of-war between the two.
          </p>
          <div className="callout note">
            <span className="co-title">Primary, secondary, tertiary</span>
            <p>
              Count the carbon neighbours of the carbon that carries the OH. One: a{" "}
              <strong>primary</strong> alcohol (ethanol, propan-1-ol). Two: <strong>secondary</strong>{" "}
              (propan-2-ol). Three: <strong>tertiary</strong> (2-methylpropan-2-ol). The three kinds
              behave differently when they are oxidised, as unit&nbsp;3 will show.
            </p>
          </div>

          <h2>Ethers: the oxygen in the middle</h2>
          <p>
            Put the oxygen <em>between</em> two carbons and you have an <strong>ether</strong>.
          </p>
          <div className="formula">
            R–O–R′
            <span className="note">an ether; R and R′ are two carbon chains, equal or different</span>
          </div>
          <MolRow>
            <Mol smiles="COC" label="Dimethyl ether" caption="dimethyl ether, boils at −24 °C" />
            <Mol smiles="CCOCC" label="Diethyl ether" caption="diethyl ether, boils at 34.6 °C" />
            <Mol smiles="CCCCO" label="Butan-1-ol" caption="butan-1-ol, boils at 117.7 °C" />
          </MolRow>
          <p>
            Dimethyl ether is an isomer of ethanol, diethyl ether an isomer of butan-1-ol. Each ether
            boils some eighty to a hundred degrees lower than its alcohol twin. The reason is one
            missing bond: an ether has an oxygen, but no hydrogen on it. Its molecules cannot give
            hydrogen bonds to each other. They can still accept one from water, so small ethers
            dissolve in water to some extent, but among themselves they behave almost like alkanes.
          </p>
          <p>
            Ethers also react with very little, which makes them useful as solvents. Diethyl ether
            was one of the first anaesthetics: its public demonstration in an operation in Boston in
            1846 changed surgery. Its vapour is extremely flammable, and it has long been replaced
            by safer substances.
          </p>
        </>
      ),
      lab: {
        title: "Same Size, Different Group",
        intro: (
          <>
            <p>
              Five molecules with nearly the same molar mass and five very different boiling points.
              Pick one to see its structure and what holds its molecules together. Then switch to the
              second view and lengthen an alcohol chain carbon by carbon.
            </p>
            <ul>
              <li>Order the five molecules by boiling point. Which ones can give hydrogen bonds, which can only take them, which neither?</li>
              <li>Ethanol and dimethyl ether are isomers. How large is the gap between their boiling points?</li>
              <li>In the second view, compare each alcohol with the alkane that has as many carbons. Does the gap grow, shrink or stay the same as the chain gets longer?</li>
              <li>At which chain length does the alcohol stop mixing freely with water?</li>
            </ul>
          </>
        ),
        Component: GroupSwapLab,
      },
      quiz: [
        {
          q: "What is a functional group?",
          choices: [
            "The longest carbon chain of a molecule",
            "A group of atoms that gives a molecule its typical properties and reactions",
            "A set of isomers that share the same molecular formula and differ only in their branching",
            "Any atom that carries a charge",
          ],
          answer: 1,
          explain: "The chain is the scaffolding. The functional group, such as OH or C=O, is where the characteristic behaviour comes from.",
        },
        {
          q: "Why does ethanol boil about 120 degrees higher than propane, although both have almost the same mass?",
          choices: [
            "Ethanol molecules are much longer",
            "The C–C bond in ethanol is stronger, so more heat is needed to break it",
            "Ethanol contains more hydrogen atoms",
            "Ethanol molecules attract each other through hydrogen bonds",
          ],
          answer: 3,
          explain: "The O–H group is polar. The slightly positive hydrogen of one molecule is drawn to the slightly negative oxygen of another. Propane has nothing of the kind.",
        },
        {
          q: "Dimethyl ether has an oxygen atom too. Why does it boil far lower than its isomer ethanol?",
          choices: [
            "It has no hydrogen on its oxygen, so its molecules cannot give each other hydrogen bonds",
            "Its oxygen is not polar",
            "It is a much lighter molecule than ethanol, and lighter molecules always boil at lower temperatures",
            "It has a double bond",
          ],
          answer: 0,
          explain: "A hydrogen bond needs an H on an O or N as the giving side. In an ether both bonds of the oxygen go to carbon.",
        },
        {
          q: "How does solubility in water change along the series methanol, ethanol, propan-1-ol, butan-1-ol, pentan-1-ol?",
          choices: [
            "It rises steadily, because every extra carbon adds to the attraction for water",
            "It stays the same",
            "The first three mix freely, then it falls as the chain grows",
            "Only pentan-1-ol dissolves",
          ],
          answer: 2,
          explain: "One OH group can carry a short chain into water. From four carbons on, the water-fearing chain increasingly wins: 73 g/L for butan-1-ol, 22 g/L for pentan-1-ol.",
        },
        {
          q: "Propan-2-ol is which kind of alcohol?",
          choices: ["Primary", "Secondary", "Tertiary", "It is an ether, not an alcohol"],
          answer: 1,
          explain: "The carbon that carries the OH has two carbon neighbours: secondary.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "carbonyls",
      unitId: "u2",
      title: "The Carbonyl Family",
      subtitle:
        "One C=O, five families: aldehydes, ketones, carboxylic acids, esters and amides differ only in what else sits on the carbonyl carbon.",
      buildsOn: ["alcohols-and-ethers"],
      seeAlso: [{ course: "catalyst", slug: "acids-bases", label: { en: "Catalyst: Acids & Bases", de: "Catalyst: Säuren & Basen" } }],
      Theory: () => (
        <>
          <h2>The carbonyl group</h2>
          <p>
            A carbon double-bonded to an oxygen, C=O, is a <strong>carbonyl group</strong>. It is the
            most important piece of functionality in organic chemistry, and it comes with two
            properties built in. It is <strong>flat</strong>: the carbon has three neighbours, so
            its bonds lie in one plane at 120°. And it is strongly <strong>polar</strong>: oxygen
            pulls on the four shared electrons of the double bond, leaving itself δ− and the carbon
            δ+. A carbon that is short of electrons is an invitation to anything that has electrons
            to spare, and most reactions of this family begin right there.
          </p>
          <p>
            What kind of compound it is depends on the two other things attached to the carbonyl
            carbon.
          </p>
          <div className="cb-scroll">
            <table className="cb-table">
              <thead>
                <tr>
                  <th>On the C=O carbon</th>
                  <th>Family</th>
                  <th>Ending</th>
                  <th>Example</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>a carbon and an H</td><td>aldehyde</td><td>-al</td><td>ethanal</td></tr>
                <tr><td>two carbons</td><td>ketone</td><td>-one</td><td>propanone</td></tr>
                <tr><td>a carbon and an OH</td><td>carboxylic acid</td><td>-oic acid</td><td>ethanoic acid</td></tr>
                <tr><td>a carbon and an O–C</td><td>ester</td><td>-yl …-oate</td><td>ethyl ethanoate</td></tr>
                <tr><td>a carbon and an N</td><td>amide</td><td>-amide</td><td>ethanamide</td></tr>
              </tbody>
            </table>
          </div>

          <h2>Aldehydes and ketones</h2>
          <MolRow>
            <Mol smiles="CC=O" label="Ethanal: two carbons, C=O at the end" caption="ethanal, an aldehyde" />
            <Mol smiles="CC(C)=O" label="Propanone: three carbons, C=O in the middle" caption="propanone (acetone), a ketone" />
            <Mol smiles="O=CC1=CC=CC=C1" label="Benzaldehyde: a benzene ring with a CHO group" caption="benzaldehyde: the smell of bitter almonds" />
          </MolRow>
          <p>
            In an <strong>aldehyde</strong> the C=O is at the end of a chain, so the carbonyl carbon
            still carries a hydrogen. In a <strong>ketone</strong> it is inside the chain, between
            two carbons. Both are polar and boil higher than alkanes of the same size, but neither
            has an O–H, so they boil lower than the matching alcohols: propanal 48&nbsp;°C, propanone
            56&nbsp;°C, propan-1-ol 97&nbsp;°C. Small ones mix with water, because their oxygen can
            accept hydrogen bonds from it.
          </p>
          <p>
            Many scents and flavours are aldehydes and ketones: vanillin, the aldehyde of cinnamon,
            carvone in spearmint and caraway. Propanone, better known as acetone, is the solvent in
            nail-varnish remover. Methanal (formaldehyde), the smallest aldehyde, is toxic and was
            long used to preserve biological specimens.
          </p>

          <h2>Carboxylic acids</h2>
          <p>
            Put a C=O and an OH on the same carbon and the two change each other. The result, COOH,
            is the <strong>carboxyl group</strong>, and the compound is a{" "}
            <strong>carboxylic acid</strong>.
          </p>
          <MolRow>
            <Mol smiles="OC=O" label="Methanoic acid" caption="methanoic (formic) acid: ants, nettles" />
            <Mol smiles="CC(O)=O" label="Ethanoic acid" caption="ethanoic (acetic) acid: vinegar" />
            <Mol smiles="CCCC(O)=O" label="Butanoic acid" caption="butanoic (butyric) acid: rancid butter" />
          </MolRow>
          <p>
            In water the OH of a carboxyl group gives up its hydrogen as H⁺ far more readily than
            the OH of an alcohol does. What stays behind is a <strong>carboxylate ion</strong>, and
            its negative charge is not stuck on one oxygen. It is shared equally by both, in the
            same way as benzene’s electrons are shared by the ring. A charge that is spread out is
            more stable, so the ion forms more easily. Even so, fewer than one molecule in a hundred
            has given up its H⁺ in vinegar: carboxylic acids are <strong>weak acids</strong>. They
            still turn indicators red, taste sour and fizz with baking soda.
          </p>
          <div className="formula">
            R–COOH ⇌ R–COO⁻ + H⁺
            <span className="note">a carboxylic acid in water; the double arrow says that most molecules stay as they are</span>
          </div>
          <p>
            With both a C=O to accept hydrogen bonds and an O–H to give them, acid molecules pair up
            firmly, and their boiling points lie above those of alcohols, aldehydes, ketones and
            esters of similar size: ethanoic acid boils at 118&nbsp;°C, well above ethanol.
          </p>

          <h2>Esters</h2>
          <p>
            Replace the acid’s hydrogen with a carbon chain and you get an <strong>ester</strong>.
            The sour taste and the hydrogen bonding are gone, and something unexpected appears: many
            small esters smell of fruit. The scent of a banana or a pineapple is largely a mixture
            of esters. Fats and oils are esters too, and so is the polyester of a fleece jacket.
          </p>
          <MolRow>
            <Mol smiles="CC(=O)OCC" label="Ethyl ethanoate" caption="ethyl ethanoate" />
            <Mol smiles="CCCC(=O)OCC" label="Ethyl butanoate" caption="ethyl butanoate: pineapple" />
          </MolRow>
          <p>
            The name of an ester has two words. The first names the chain on the single-bonded
            oxygen (from the alcohol), the second the part with the C=O (from the acid), with the
            ending <em>-oate</em>. Lesson&nbsp;3.3 makes esters from their two halves. Amides, the
            fifth family, are the subject of the next lesson.
          </p>
          <div className="callout note">
            <span className="co-title">Ether, ester: one letter, two different groups</span>
            <p>
              An ether is C–O–C and nothing more. An ester is C–O–C with a C=O directly on one side.
              That neighbour makes all the difference: ethers react with almost nothing, esters are
              split by water.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Spot the Group",
        intro: (
          <>
            <p>
              Sixteen molecules, each with exactly one functional group from this unit. Decide which
              group it is. The lab then marks the atoms of the group and says how to tell.
            </p>
            <ul>
              <li>Before you answer, find every atom that is not carbon. How many oxygens are there, and are they on the same carbon?</li>
              <li>Which two groups do you confuse most often? What is the one feature that separates them?</li>
              <li>An ester and an ether both contain C–O–C. What do you check to tell them apart?</li>
              <li>Go round a second time and try to answer each one in under three seconds.</li>
            </ul>
          </>
        ),
        Component: SpotGroupLab,
      },
      quiz: [
        {
          q: "What separates an aldehyde from a ketone?",
          choices: [
            "An aldehyde has an OH group on its C=O carbon, while a ketone has two OH groups on that carbon",
            "A ketone contains nitrogen",
            "In an aldehyde the C=O carbon carries a hydrogen; in a ketone it sits between two carbons",
            "A ketone has two C=O groups",
          ],
          answer: 2,
          explain: "End of the chain: aldehyde, name ending in -al. Inside the chain: ketone, ending in -one.",
        },
        {
          q: "Why is the carbon of a C=O group a place where reactions start?",
          choices: [
            "Oxygen pulls the shared electrons towards itself, leaving the carbon slightly positive",
            "The carbon carries a full negative charge, because it takes both electron pairs from the oxygen",
            "The carbon has five bonds",
            "The double bond can rotate freely",
          ],
          answer: 0,
          explain: "The carbonyl group is strongly polar: δ− on the oxygen, δ+ on the carbon. Particles with electrons to spare are drawn to that carbon.",
        },
        {
          q: "Why does a carboxylic acid give up H⁺ more easily than an alcohol?",
          choices: [
            "Its O–H bond is longer",
            "It contains more hydrogen",
            "It boils at a higher temperature, and a higher boiling point always means a stronger acid",
            "The negative charge left behind is shared by two oxygens, which makes the ion more stable",
          ],
          answer: 3,
          explain: "In the carboxylate ion the charge is delocalised over both oxygens. An alcohol would be left with the whole charge on one oxygen.",
        },
        {
          q: "Which group does the molecule CH₃–CO–O–CH₂CH₃ contain?",
          choices: ["An ether", "An ester", "A ketone and an alcohol", "A carboxylic acid"],
          answer: 1,
          explain: "A C=O whose carbon also carries an O that leads on to another carbon: an ester, here ethyl ethanoate.",
        },
        {
          q: "Propanal, propanone and propan-1-ol are similar in size. Which boils highest, and why?",
          choices: [
            "Propanal, because its C=O is at the end",
            "Propanone, because the carbon of its C=O group has the largest number of carbon neighbours",
            "Propan-1-ol, because only it has an O–H to give hydrogen bonds",
            "All three boil at the same temperature",
          ],
          answer: 2,
          explain: "Aldehydes and ketones are polar but cannot give hydrogen bonds to each other. The alcohol can: 97 °C against 48 °C and 56 °C.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "amines-and-amides",
      unitId: "u2",
      title: "Amines and Amides",
      subtitle:
        "Nitrogen in a carbon chain: the bases that smell of fish, and the group next to a C=O that holds every protein together.",
      buildsOn: ["carbonyls"],
      Theory: () => (
        <>
          <h2>Amines: ammonia with carbon chains</h2>
          <p>
            Ammonia, NH₃, is a nitrogen with three hydrogens. Replace one, two or all three of them
            with carbon chains and you get an <strong>amine</strong>. Nitrogen makes three bonds and
            keeps one pair of outer electrons to itself, a <strong>lone pair</strong>. Almost
            everything amines do comes from that pair.
          </p>
          <MolRow>
            <Mol smiles="CN" mode="full" bond={28} label="Methylamine: nitrogen with one carbon and two hydrogens" caption="methylamine (primary)" />
            <Mol smiles="CNC" label="Dimethylamine: nitrogen with two carbons and one hydrogen" caption="dimethylamine (secondary)" />
            <Mol smiles="CN(C)C" label="Trimethylamine: nitrogen with three carbons" caption="trimethylamine (tertiary)" />
          </MolRow>
          <p>
            Amines are called primary, secondary or tertiary by the number of carbons on the{" "}
            <em>nitrogen</em>. (For alcohols the count was made on the carbon. The words are the
            same, the rule is not.) Amines with an N–H form hydrogen bonds, though weaker ones than
            alcohols, because nitrogen pulls on electrons less strongly than oxygen.
          </p>

          <h2>Amines are bases</h2>
          <p>
            The lone pair can take up an H⁺. That is the definition of a base. The product is a
            positively charged <strong>ammonium ion</strong>, and together with the negative ion of
            the acid it forms a salt.
          </p>
          <div className="formula">
            R–NH₂ + H⁺ ⇌ R–NH₃⁺
            <span className="note">an amine takes up H⁺ from an acid and becomes an ammonium ion</span>
          </div>
          <p>
            Small amines smell, and not pleasantly: trimethylamine is the smell of fish that is no
            longer fresh. This explains the slice of lemon served with fish. The acid of the juice
            turns the amine into its salt. An ion does not evaporate, and what does not reach your
            nose has no smell.
          </p>
          <p>
            The same trick is used on purpose. Very many medicines are amines, and a large, mostly
            hydrocarbon molecule dissolves poorly in water. Turned into its salt it dissolves well
            and keeps better. That is why the names of active ingredients on a packet so often end
            in “hydrochloride”.
          </p>

          <h2>Amides: nitrogen next to a C=O</h2>
          <p>
            If the nitrogen sits directly on a carbonyl carbon, the group is an{" "}
            <strong>amide</strong>, and it behaves quite differently from an amine.
          </p>
          <MolRow>
            <Mol smiles="CC(N)=O" label="Ethanamide: a C=O with an NH₂ on the same carbon" caption="ethanamide" />
            <Mol smiles="CC(=O)NC" label="N-Methylethanamide: a C=O with an NH–CH₃ on the same carbon" caption="N-methylethanamide" />
            <Mol smiles="NC(N)=O" label="Urea: a C=O with two NH₂ groups" caption="urea" />
          </MolRow>
          <ul>
            <li>
              <strong>An amide is not a base.</strong> The nitrogen’s lone pair is drawn towards the
              electron-poor carbonyl carbon and is shared with the C=O. It is no longer available
              for an H⁺.
            </li>
            <li>
              <strong>An amide is flat and stiff.</strong> Because the lone pair is shared, the bond
              between C and N is partly a double bond. It does not rotate, and the six atoms around
              it lie in one plane.
            </li>
            <li>
              <strong>Amides cling to each other.</strong> The N–H gives hydrogen bonds and the C=O
              takes them. Ethanamide, with only two carbons, is a solid at room temperature.
            </li>
            <li>
              <strong>Amides last.</strong> Water splits an amide far more slowly than an ester.
              Without acid, base or an enzyme the link survives for years.
            </li>
          </ul>
          <p>
            Stiff, flat, strongly hydrogen-bonded and durable: these are the properties of a good
            building material, and nature uses the amide link for exactly that. The bond that joins
            amino acids into proteins is an amide, there called the <strong>peptide bond</strong>.
            Chemists copied the idea in nylon. Wöhler’s urea is an amide as well.
          </p>
          <div className="callout note">
            <span className="co-title">Amine or amide? Look at the neighbour</span>
            <p>
              Find the nitrogen and look at the carbon it is attached to. If that carbon has a
              double bond to oxygen, the group is an amide: neutral, stiff, stable. If not, it is an
              amine: a base. The painkiller paracetamol contains an amide, and that is one reason it
              does not behave like a base.
            </p>
          </div>

          <h2>Making an amide</h2>
          <p>
            On paper an amide is made the same way as an ester: the acid loses its OH, the amine
            loses an H from its nitrogen, the two leave together as water, and the carbonyl carbon
            bonds to the nitrogen. A reaction in which two molecules join and a small molecule is
            set free is a <strong>condensation</strong>. In practice an acid and an amine first do
            what an acid and a base always do: they form a salt. The amide only forms on strong
            heating or by a detour. The lab below shows the bookkeeping, which is the same either
            way.
          </p>
        </>
      ),
      lab: {
        title: "Acid Plus Amine",
        intro: (
          <>
            <p>
              Choose a carboxylic acid and an amine. The lab marks the OH that leaves and the
              nitrogen that gives up a hydrogen, joins the two molecules and counts every atom before
              and after.
            </p>
            <ul>
              <li>Join ethanoic acid and methylamine. Which three atoms end up in the water molecule, and where did each come from?</li>
              <li>Check the table: for each element, do the atoms going in equal the atoms coming out?</li>
              <li>Change the amine and keep the acid. Which part of the product’s name changes?</li>
              <li>The product’s nitrogen still has one hydrogen. Could it react with a second acid molecule? What would the amine need for that?</li>
            </ul>
          </>
        ),
        Component: AmideLab,
      },
      quiz: [
        {
          q: "What makes an amine a base?",
          choices: [
            "Its nitrogen carries a negative charge that attracts positive ions from the water",
            "It contains an OH group",
            "It gives off H⁺ in water",
            "The lone pair on its nitrogen can take up an H⁺",
          ],
          answer: 3,
          explain: "Nitrogen makes three bonds and keeps one pair of electrons. That pair can bond to an H⁺, which turns the amine into an ammonium ion.",
        },
        {
          q: "Why does lemon juice take away the smell of fish?",
          choices: [
            "The acid turns the smelly amine into a salt, which does not evaporate",
            "The lemon scent is simply stronger",
            "The acid burns the amine",
            "Lemon juice dissolves the oil of the fish, and the smell is washed away together with it",
          ],
          answer: 0,
          explain: "The amine takes up H⁺ and becomes an ion. Ions stay in the liquid, so nothing reaches the nose.",
        },
        {
          q: "Trimethylamine, N(CH₃)₃, is which kind of amine?",
          choices: ["Primary", "Secondary", "Tertiary", "It is an amide"],
          answer: 2,
          explain: "For amines the carbons on the nitrogen are counted: three, so tertiary.",
        },
        {
          q: "Why is an amide not a base, although it contains nitrogen?",
          choices: [
            "Its nitrogen has no lone pair to begin with",
            "The nitrogen's lone pair is shared with the neighbouring C=O and is not free for an H⁺",
            "Amides do not dissolve in water",
            "The nitrogen in an amide makes four bonds and already carries a positive charge, like an ammonium ion",
          ],
          answer: 1,
          explain: "The carbonyl carbon is short of electrons and draws the lone pair towards itself. This also makes the C–N bond stiff and the group flat.",
        },
        {
          q: "Which bond holds the amino acids of a protein together?",
          choices: ["An ester link", "An ether link", "An amide link, called the peptide bond", "A hydrogen bond"],
          answer: 2,
          explain: "The acid group of one amino acid and the amine group of the next are joined as an amide. Hydrogen bonds then help to fold the chain, but they do not hold it together.",
        },
      ],
    },
  ],
};

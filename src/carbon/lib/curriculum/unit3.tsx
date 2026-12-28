import type { UnitModule } from "./types";
import Mol, { MolRow } from "@/carbon/components/Mol";
import { AdditionLab, EsterLab, KitchenLab, OxidationLab, PolarityLab } from "@/carbon/components/labs/labs-unit3";

export const unit3: UnitModule = {
  unit: {
    id: "u3",
    num: 3,
    title: "Reactions",
    blurb:
      "Organic reactions are not a list to memorise. Electrons go from where there are many to where there are few, and a handful of patterns covers most of what happens: adding, swapping, oxidising, joining. Follow the electrons, predict products, and finish with real experiments at the kitchen table.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "how-reactions-happen",
      unitId: "u3",
      title: "How Reactions Happen",
      subtitle:
        "Bonds break and form because electrons move. Find the electron-rich and the electron-poor place, and you know where a molecule will react.",
      buildsOn: ["carbonyls"],
      seeAlso: [
        { course: "catalyst", slug: "rates", label: { en: "Catalyst: Reaction Rates & Collisions", de: "Catalyst: Reaktionsgeschwindigkeit & Stöße" } },
        { course: "catalyst", slug: "covalent", label: { en: "Catalyst: Covalent Bonds", de: "Catalyst: Kovalente Bindung" } },
      ],
      Theory: () => (
        <>
          <h2>A reaction is a rearrangement of electrons</h2>
          <p>
            A covalent bond is a pair of electrons shared by two atoms. In a chemical reaction some
            bonds break and others form, and the atoms themselves stay what they were. So every
            reaction, however complicated it looks, comes down to electron pairs moving to new
            places. Organic chemists think about reactions in exactly this way. They do not ask
            “what does A do with B?” but “where are the electrons, and where do they want to go?”.
          </p>

          <h2>Polar bonds: unequal sharing</h2>
          <p>
            Atoms differ in how strongly they pull on shared electrons. This pull is called{" "}
            <strong>electronegativity</strong>. On the usual scale, carbon has 2.55 and hydrogen
            2.20, which is close enough for a C–H bond to count as evenly shared. Oxygen (3.44),
            nitrogen (3.04), chlorine (3.16) and bromine (2.96) pull harder than carbon. In a C–O or
            C–Br bond the electrons sit nearer the other atom. That atom becomes slightly negative,
            written δ−, and the carbon slightly positive, δ+.
          </p>
          <MolRow>
            <Mol smiles="CCBr" mode="full" bond={30} label="Bromoethane: the carbon bonded to bromine is electron-poor" caption="bromoethane: Cδ+–Brδ−" />
            <Mol smiles="CC=O" mode="full" bond={30} label="Ethanal: the carbonyl carbon is electron-poor" caption="ethanal: Cδ+=Oδ−" />
          </MolRow>
          <p>
            Hydrocarbon chains have no such places, which is the reason they react with so little.
            A functional group is, among other things, a place where the electrons are unevenly
            spread.
          </p>

          <h2>Nucleophiles and electrophiles</h2>
          <p>
            Two words describe the partners in most organic reactions.
          </p>
          <ul>
            <li>
              A <strong>nucleophile</strong> (“nucleus-loving”) has an electron pair to offer: a
              lone pair, a negative charge or the second pair of a double bond. Examples: OH⁻, water,
              ammonia and amines, the C=C of an alkene.
            </li>
            <li>
              An <strong>electrophile</strong> (“electron-loving”) is short of electrons and can
              accept a pair. Examples: H⁺, the δ+ carbon of a C=O, the δ+ carbon next to a halogen.
            </li>
          </ul>
          <p>
            The rule that organises most of organic chemistry: <strong>the nucleophile attacks the
            electrophile</strong>. An electron pair moves from the rich place to the poor place and
            becomes a new bond.
          </p>

          <h2>Curly arrows</h2>
          <p>
            To show where the electrons go, chemists draw curved arrows. An arrow starts at an
            electron pair (a lone pair or a bond) and points to where that pair ends up (an atom or
            a new bond). It shows the movement of <em>electrons</em>, never of atoms.
          </p>
          <div className="formula">
            HO⁻ + CH₃CH₂–Br → HO–CH₂CH₃ + Br⁻
            <span className="note">hydroxide attacks the δ+ carbon; the C–Br pair leaves with the bromine</span>
          </div>
          <p>
            Two arrows tell the whole story of this reaction. The first goes from a lone pair on the
            oxygen of OH⁻ to the carbon: a new O–C bond forms. Carbon cannot have five bonds, so a
            second arrow goes from the C–Br bond onto the bromine: the bond breaks and bromine
            leaves, taking both electrons with it as Br⁻. The bromide is the{" "}
            <strong>leaving group</strong>. A step-by-step account like this is a{" "}
            <strong>mechanism</strong>. Lesson&nbsp;4.3 goes further into them.
          </p>

          <h2>Why not everything reacts at once</h2>
          <p>
            Before a new bond can form, old ones have to stretch and partly break, and the molecules
            must meet with the right orientation. This costs energy up front, the{" "}
            <strong>activation energy</strong>. Only collisions that bring at least that much energy
            lead to a reaction. That is why most organic reactions need heat, and why a{" "}
            <strong>catalyst</strong> helps: it opens a route with a lower hill, without being used
            up itself. Acids are the most common catalysts in organic chemistry. An H⁺ that
            attaches to the oxygen of a C=O makes the carbon even more electron-poor and far easier
            to attack.
          </p>

          <h2>The main reaction types</h2>
          <div className="cb-scroll">
            <table className="cb-table">
              <thead>
                <tr><th>Type</th><th>What happens</th><th>Example</th></tr>
              </thead>
              <tbody>
                <tr><td>Addition</td><td>two molecules become one; a double bond becomes single</td><td>ethene + Br₂</td></tr>
                <tr><td>Substitution</td><td>one atom or group is swapped for another</td><td>bromoethane + OH⁻</td></tr>
                <tr><td>Elimination</td><td>a small molecule is split off; a double bond forms</td><td>ethanol → ethene + H₂O</td></tr>
                <tr><td>Condensation</td><td>two molecules join; a small molecule is set free</td><td>acid + alcohol → ester + H₂O</td></tr>
                <tr><td>Oxidation, reduction</td><td>a carbon gains or loses bonds to oxygen</td><td>ethanol → ethanal</td></tr>
              </tbody>
            </table>
          </div>
          <p>The next two lessons take these one at a time.</p>
        </>
      ),
      lab: {
        title: "Where Will It Attack?",
        intro: (
          <>
            <p>
              Each molecule is shown with its partial charges. A visitor is on its way: either a
              nucleophile with an electron pair to give, or an electrophile that needs one. Tap the
              atom where the new bond will form.
            </p>
            <ul>
              <li>In bromoethane, which carbon carries the δ+? Why not the other one?</li>
              <li>Compare ethanal and methyl ethanoate. In both, where does a nucleophile go?</li>
              <li>Propene has no δ marks at all. Why does an electrophile still find a place to attack?</li>
              <li>Tap the oxygen of a C=O and read its electronegativity. Why does the nucleophile not go there?</li>
            </ul>
          </>
        ),
        Component: PolarityLab,
      },
      quiz: [
        {
          q: "What does a curly arrow in a mechanism show?",
          choices: [
            "The path of an atom from one molecule to another",
            "The movement of an electron pair",
            "The direction in which heat flows",
            "Which substance is the product",
          ],
          answer: 1,
          explain: "An arrow starts at an electron pair and points to where the pair goes. Atoms follow the electrons, not the other way round.",
        },
        {
          q: "What is a nucleophile?",
          choices: [
            "A particle that is short of electrons",
            "An atom with a positive charge",
            "Any molecule containing a carbon chain that is long enough to bend back on itself",
            "A particle with an electron pair that it can use to form a new bond",
          ],
          answer: 3,
          explain: "Nucleophiles bring electrons: lone pairs, negative charges, the second pair of a double bond.",
        },
        {
          q: "Where does OH⁻ attack bromoethane, CH₃CH₂Br?",
          choices: [
            "At the carbon bonded to bromine, because it is slightly positive",
            "At the bromine, because it is slightly negative",
            "At the CH₃ carbon, because it carries the most hydrogens and so the most electrons",
            "At a hydrogen of the CH₃ group",
          ],
          answer: 0,
          explain: "Bromine pulls the shared electrons towards itself. The carbon next to it is δ+, and that is where an electron pair is welcome.",
        },
        {
          q: "Why do alkanes react with so few substances?",
          choices: [
            "Their molecules are too large to come close enough to another molecule for a reaction",
            "They contain no electrons",
            "Their C–C and C–H bonds are barely polar, so no place is rich or poor in electrons",
            "They are always solids",
          ],
          answer: 2,
          explain: "No polar bond, no lone pair, no double bond: nothing for a nucleophile or an electrophile to aim at.",
        },
        {
          q: "How does a catalyst speed up a reaction?",
          choices: [
            "It heats the mixture",
            "It is used up in place of the starting materials",
            "It makes the products more stable",
            "It opens a route with a lower activation energy",
          ],
          answer: 3,
          explain: "A lower hill means that more collisions have enough energy. The catalyst comes out unchanged at the end.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "addition-and-substitution",
      unitId: "u3",
      title: "Addition and Substitution",
      subtitle:
        "Alkenes take things on, alkanes and haloalkanes swap things over. Two patterns, one product or two, and a rule that says which carbon gets what.",
      buildsOn: ["how-reactions-happen"],
      Theory: () => (
        <>
          <h2>Addition: opening a double bond</h2>
          <p>
            The two bonds of a C=C are not equal. The first is a normal, strong single bond. The
            second lies further out, above and below the line between the atoms, and is held less
            tightly. This exposed electron pair makes an alkene a nucleophile. It can reach for an
            electrophile, and when it does, the double bond becomes a single bond and each of the
            two carbons gains one new neighbour. Two molecules become one. This is an{" "}
            <strong>addition</strong>.
          </p>
          <div className="formula">
            CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br
            <span className="note">ethene adds bromine; the product is 1,2-dibromoethane</span>
          </div>
          <ul>
            <li>
              <strong>Bromine.</strong> Bromine water is orange-brown. Shaken with an alkene it loses
              its colour within seconds, because the bromine ends up bonded to carbon. With an
              alkane nothing happens. This is the standard test for a C=C double bond.
            </li>
            <li>
              <strong>Hydrogen.</strong> With a metal catalyst, H₂ adds and the alkene becomes an
              alkane. The food industry uses this to harden plant oils (lesson&nbsp;6.1).
            </li>
            <li>
              <strong>Water.</strong> With an acid catalyst, H and OH add and the alkene becomes an
              alcohol. Ethanol that does not come from fermentation is made this way, from ethene and
              steam.
            </li>
            <li>
              <strong>Hydrogen halides.</strong> HCl and HBr add to give haloalkanes.
            </li>
          </ul>

          <h2>Which carbon gets the H?</h2>
          <p>
            Ethene is symmetrical, so it does not matter. Propene is not. Adding HBr could give
            1-bromopropane or 2-bromopropane, and in practice it gives almost only the second.
          </p>
          <MolRow>
            <Mol smiles="CC=C" label="Propene" caption="propene + HBr gives …" />
            <Mol smiles="CC(Br)C" label="2-Bromopropane" caption="2-bromopropane (main product)" />
            <Mol smiles="CCCBr" label="1-Bromopropane" caption="1-bromopropane (very little)" />
          </MolRow>
          <p>
            The Russian chemist Vladimir Markovnikov put the pattern into a rule in 1870:{" "}
            <strong>the hydrogen goes to the carbon of the double bond that already has more
            hydrogens</strong>. The reason lies in the mechanism. The reaction takes two steps.
            First the alkene picks up H⁺, which leaves the other carbon with a positive charge.
            Such a positive carbon is more stable the more carbon neighbours it has, because they
            push a little electron density towards it. So the H⁺ goes where it leaves the positive
            charge on the better-supported carbon, and the Br⁻ then attaches there.
          </p>

          <h2>Substitution: one out, one in</h2>
          <p>
            An alkane has no double bond to open. A new atom can only come in if another goes out.
            This is a <strong>substitution</strong>.
          </p>
          <div className="formula">
            CH₄ + Cl₂ → CH₃Cl + HCl
            <span className="note">methane and chlorine in ultraviolet light: one H is swapped for Cl</span>
          </div>
          <p>
            This reaction needs ultraviolet light. The light splits Cl₂ into two chlorine atoms,
            each with one unpaired electron. Such particles are <strong>radicals</strong>: extremely
            reactive, and not choosy. A chlorine atom tears a hydrogen from the methane, and the
            chain of steps that follows produces chloromethane and HCl. Because radicals attack
            whatever they meet, the result is a mixture: chloromethane reacts on to
            dichloromethane, trichloromethane and tetrachloromethane.
          </p>
          <p>
            Haloalkanes react further by a tidier kind of substitution, the one from the last
            lesson: a nucleophile attacks the δ+ carbon and the halide leaves. With OH⁻ this gives
            an alcohol, with ammonia an amine. This makes haloalkanes useful stepping stones.
          </p>

          <h2>Benzene substitutes too</h2>
          <p>
            Benzene has, on paper, three double bonds, and yet bromine water keeps its colour when
            shaken with it. An addition would destroy the ring of six shared electrons and with it
            the extra stability from lesson&nbsp;1.3. Benzene reacts by substitution instead, and
            only with a catalyst: one H is swapped, and the ring stays intact.
          </p>

          <div className="callout note">
            <span className="co-title">Counting products tells the types apart</span>
            <p>
              Addition: two starting materials, <em>one</em> product, nothing wasted. Substitution:
              two starting materials, <em>two</em> products. In industry this matters. The more of
              the starting atoms end up in the wanted product, the less waste there is to deal with.
              Chemists call this share the <strong>atom economy</strong>.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Add or Swap",
        intro: (
          <>
            <p>
              Choose an alkene and something to add, and the lab builds the product by the rules.
              Then switch to substitution and see what changes when there is no double bond.
            </p>
            <ul>
              <li>Add Br₂ to propene. Where do the two bromine atoms end up? Check that the masses add up.</li>
              <li>Add HBr to propene, then flip the switch for the other product. Which carbon gets the H in the main product?</li>
              <li>For which alkenes does the switch not appear at all? What do they have in common?</li>
              <li>Switch to substitution. How many products are there now, and what share of the starting mass ends up in the one you wanted?</li>
            </ul>
          </>
        ),
        Component: AdditionLab,
      },
      quiz: [
        {
          q: "What happens to the double bond when bromine adds to an alkene?",
          choices: [
            "It moves one position along the chain",
            "It becomes a triple bond",
            "It becomes a single bond, and each of its carbons gains a bromine",
            "It stays where it is, and bromine replaces a hydrogen on one of the neighbouring carbons",
          ],
          answer: 2,
          explain: "Addition uses up the second bond of C=C. Both carbons get one new neighbour, and there is only one product.",
        },
        {
          q: "Bromine water is shaken with an unknown liquid hydrocarbon and loses its colour at once. What does that show?",
          choices: [
            "The liquid contains a C=C double bond",
            "The liquid is an alkane",
            "The liquid contains oxygen",
            "The liquid is an acid",
          ],
          answer: 0,
          explain: "Alkenes add bromine quickly, and the coloured Br₂ is used up. Alkanes do not react without light.",
        },
        {
          q: "HBr adds to propene, CH₃–CH=CH₂. What is the main product?",
          choices: [
            "1-bromopropane",
            "1,2-dibromopropane",
            "Propane",
            "2-bromopropane",
          ],
          answer: 3,
          explain: "Markovnikov's rule: the H goes to the CH₂ end, which already has more hydrogens. The Br ends up on the middle carbon.",
        },
        {
          q: "Why does the chlorination of methane need ultraviolet light?",
          choices: [
            "The light warms the gas mixture until the molecules collide hard enough to react",
            "The light splits Cl₂ into reactive chlorine atoms that start the reaction",
            "The light makes methane polar",
            "The light removes the HCl",
          ],
          answer: 1,
          explain: "Chlorine atoms with an unpaired electron are radicals. They are reactive enough to attack even the unreactive C–H bonds of an alkane.",
        },
        {
          q: "How do you tell an addition from a substitution by counting?",
          choices: [
            "An addition gives one product, a substitution gives two",
            "An addition gives two products, a substitution one",
            "Both give two products",
            "An addition needs two catalysts",
          ],
          answer: 0,
          explain: "In an addition everything ends up in one molecule. In a substitution the atom that was swapped out leaves in a second product.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "oxidation-and-esters",
      unitId: "u3",
      title: "Oxidation and Esters",
      subtitle:
        "Up the ladder from alcohol to aldehyde to acid, and then sideways: acid plus alcohol gives an ester and water, and water can take it apart again.",
      buildsOn: ["addition-and-substitution"],
      seeAlso: [
        { course: "catalyst", slug: "redox", label: { en: "Catalyst: Redox", de: "Catalyst: Redox" } },
        { course: "catalyst", slug: "equilibrium", label: { en: "Catalyst: Equilibrium", de: "Catalyst: Gleichgewicht" } },
      ],
      Theory: () => (
        <>
          <h2>Oxidation, the organic way</h2>
          <p>
            In general chemistry, oxidation means losing electrons. For organic molecules there is a
            handier way to see it: a carbon is <strong>oxidised</strong> when it gains bonds to
            oxygen or loses bonds to hydrogen, and <strong>reduced</strong> when the opposite
            happens. Both views agree. Oxygen pulls electrons away from carbon, and hydrogen lets
            carbon have them.
          </p>

          <h2>The ladder</h2>
          <MolRow>
            <Mol smiles="CCO" label="Ethanol: one bond from the carbon to oxygen" caption="ethanol: 1 bond to O" />
            <Mol smiles="CC=O" label="Ethanal: two bonds from the carbon to oxygen" caption="ethanal: 2 bonds to O" />
            <Mol smiles="CC(O)=O" label="Ethanoic acid: three bonds from the carbon to oxygen" caption="ethanoic acid: 3 bonds to O" />
          </MolRow>
          <p>
            A <strong>primary alcohol</strong> is oxidised to an <strong>aldehyde</strong>: the
            carbon gives up one hydrogen, the oxygen gives up its hydrogen, and C–O becomes C=O. The
            aldehyde still has a hydrogen on that carbon and is oxidised further, and quite easily,
            to a <strong>carboxylic acid</strong>.
          </p>
          <p>
            A <strong>secondary alcohol</strong> has only one hydrogen on its carbon. It can take
            one step, to a <strong>ketone</strong>, and there the ladder ends. A{" "}
            <strong>tertiary alcohol</strong> has no hydrogen on that carbon at all and is not
            oxidised under these conditions. The only way further is to break the carbon skeleton,
            and at the very top stands carbon dioxide, with four bonds to oxygen. That is what
            burning does.
          </p>
          <p>
            You know this ladder from daily life. Wine left open turns into vinegar: bacteria
            oxidise the ethanol to ethanoic acid with oxygen from the air. Your liver does the same
            with an enzyme, by way of ethanal, which is toxic and is thought to contribute to a
            hangover. Methanol is so dangerous because the same enzymes turn it into methanal
            and methanoic acid, which damage the optic nerve.
          </p>

          <h2>Esters: acid plus alcohol</h2>
          <p>
            Warm a carboxylic acid with an alcohol and a little strong acid as catalyst, and the two
            join. The acid loses its OH, the alcohol the H of its OH. These leave together as water,
            and what remains is an <strong>ester</strong>. A reaction of this kind, where two
            molecules join and a small one is set free, is a <strong>condensation</strong>. When
            the product is an ester, it is also called <strong>esterification</strong>.
          </p>
          <div className="formula">
            CH₃COOH + HOCH₂CH₃ ⇌ CH₃COOCH₂CH₃ + H₂O
            <span className="note">ethanoic acid + ethanol ⇌ ethyl ethanoate + water</span>
          </div>
          <p>
            Notice the double arrow. The reaction runs in both directions: water splits the ester
            back into acid and alcohol. Starting from equal amounts of ethanoic acid and ethanol,
            the mixture settles with about two thirds converted to ester, however long you wait. To
            get more, chemists use an excess of one partner or remove the water as it forms.
          </p>

          <h2>Taking esters apart</h2>
          <p>
            The reverse reaction, splitting with water, is <strong>hydrolysis</strong>. With an acid
            catalyst it leads back to the same equilibrium. With a base such as sodium hydroxide it
            runs to completion, because the base turns the acid into its salt, which no longer
            reacts with the alcohol.
          </p>
          <p>
            People have used this for thousands of years without knowing it. Fats are esters of
            glycerol with three long-chain acids. Boiled with a base they split into glycerol and
            the salts of those acids, and such salts are <strong>soap</strong>. The process is still
            called <strong>saponification</strong>, “soap-making”.
          </p>
          <div className="callout warn">
            <span className="co-title">Not a kitchen recipe</span>
            <p>
              Making esters or soap needs concentrated acid or lye and hot flammable liquids. That
              is work for a school laboratory with a teacher, never for home. The lab below lets you
              join any acid with any alcohol safely on the screen.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Oxidation Ladder",
        intro: (
          <>
            <p>
              Pick an alcohol and oxidise it one step at a time. The lab changes the molecule by the
              rules, marks the carbon that carries the oxygen, and tells you when no further step is
              possible and why.
            </p>
            <ul>
              <li>Take ethanol up the ladder. How many bonds to oxygen does the marked carbon have at each step?</li>
              <li>Now propan-2-ol. Where does it stop, and what is missing for another step?</li>
              <li>Predict before you try: what happens with 2-methylpropan-2-ol?</li>
              <li>Compare the formulas along the ladder. What changes from alcohol to aldehyde, and what from aldehyde to acid?</li>
            </ul>
          </>
        ),
        Component: OxidationLab,
      },
      extraLab: {
        title: "Ester Builder",
        intro: (
          <>
            <p>
              Choose an acid and an alcohol. The lab removes the OH of the acid and the H of the
              alcohol, joins the rest and names the ester. For some combinations it also tells you
              what the ester is reported to smell of.
            </p>
            <ul>
              <li>Build ethyl ethanoate. Which oxygen of the ester came from the alcohol?</li>
              <li>Find the ester that smells of banana and the one that smells of pineapple. What do their names tell you about the two halves?</li>
              <li>Check the atom table for one ester: does every atom of the starting molecules turn up again?</li>
              <li>Swap acid and alcohol chain lengths: butanoic acid with methanol, then ethanoic acid with propan-1-ol. Same formula? Same molecule?</li>
            </ul>
          </>
        ),
        Component: EsterLab,
      },
      quiz: [
        {
          q: "In organic chemistry, when is a carbon atom oxidised?",
          choices: [
            "When it gains bonds to hydrogen",
            "When it forms a longer chain",
            "When it loses a neighbouring carbon and the chain becomes shorter by one",
            "When it gains bonds to oxygen or loses bonds to hydrogen",
          ],
          answer: 3,
          explain: "More bonds to oxygen means that more electrons are pulled away from the carbon: it is oxidised.",
        },
        {
          q: "What is formed when propan-2-ol is oxidised?",
          choices: ["Propanal", "Propanone", "Propanoic acid", "Propene"],
          answer: 1,
          explain: "A secondary alcohol gives a ketone. The carbon has only one hydrogen to give up, so the ladder ends there.",
        },
        {
          q: "Why can a tertiary alcohol not be oxidised to a carbonyl compound?",
          choices: [
            "Its OH group is too firmly bonded for any oxidising agent to pull it off",
            "It has too many oxygen atoms already",
            "The carbon that carries the OH has no hydrogen to give up",
            "It does not dissolve in water",
          ],
          answer: 2,
          explain: "Forming C=O needs a hydrogen to leave from the carbon. A tertiary carbon has three carbon neighbours and none.",
        },
        {
          q: "Which two molecules give ethyl ethanoate and water?",
          choices: [
            "Ethanoic acid and ethanol",
            "Ethanal and ethanol",
            "Ethane and ethanoic acid",
            "Two molecules of ethanol",
          ],
          answer: 0,
          explain: "Acid plus alcohol gives ester plus water. The “ethyl” comes from ethanol, the “ethanoate” from ethanoic acid.",
        },
        {
          q: "Why does the hydrolysis of an ester with sodium hydroxide run to completion, while with acid it stops at an equilibrium?",
          choices: [
            "The base makes the water hotter",
            "The base turns the acid formed into its salt, which cannot react back",
            "The base destroys the alcohol",
            "Sodium hydroxide is a stronger catalyst",
          ],
          answer: 1,
          explain: "A carboxylate ion does not react with an alcohol. With the way back blocked, the ester is used up completely. With fats, the salts formed are soap.",
        },
      ],
      problems: [
        {
          prompt: "What is the molar mass of ethyl ethanoate, C₄H₈O₂? Use C = 12.01, H = 1.008, O = 16.00 g/mol.",
          answer: 88.1,
          unit: "g/mol",
          tolerancePct: 1,
          hint: "Four carbons, eight hydrogens, two oxygens.",
          explain: "4 · 12.01 + 8 · 1.008 + 2 · 16.00 = 48.04 + 8.06 + 32.00 = 88.1 g/mol.",
        },
        {
          prompt: "60.05 g of ethanoic acid (1 mol) react with 1 mol of ethanol. At equilibrium two thirds of the acid have been converted. What mass of ethyl ethanoate (88.1 g/mol) has formed?",
          answer: 58.7,
          unit: "g",
          tolerancePct: 2,
          hint: "One mole of acid gives at most one mole of ester. Two thirds of that have formed.",
          explain: "2/3 mol · 88.1 g/mol = 58.7 g.",
        },
        {
          prompt: "Ethanol, C₂H₆O, is oxidised to ethanoic acid, C₂H₄O₂. By how much does the molar mass rise? Use H = 1.008 and O = 16.00 g/mol.",
          answer: 13.98,
          unit: "g/mol",
          tolerancePct: 2,
          hint: "Compare the formulas: two hydrogens fewer, one oxygen more.",
          explain: "+16.00 for the oxygen, −2 · 1.008 for the hydrogens: 13.98 g/mol.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "project-kitchen-chemistry",
      unitId: "u3",
      title: "Project: Kitchen Chemistry",
      subtitle:
        "Three real experiments with food from the cupboard: a colour-changing indicator, an emulsion and a test of what yeast accepts as sugar. Predict first, then look.",
      buildsOn: ["oxidation-and-esters"],
      seeAlso: [
        { course: "catalyst", slug: "kitchen-lab", label: { en: "Catalyst: The Kitchen Lab", de: "Catalyst: Das Küchenlabor" } },
        { course: "helix", slug: "yeast-balloon", label: { en: "Helix: The Yeast Balloon", de: "Helix: Der Hefe-Ballon" } },
        { course: "helix", slug: "enzymes", label: { en: "Helix: Enzymes", de: "Helix: Enzyme" } },
      ],
      Theory: () => (
        <>
          <h2>What this project is</h2>
          <p>
            You have met functional groups on paper and on the screen. Now you will see three of
            them at work, using only food and a few things from the sink. In every experiment you
            write down a prediction <em>before</em> you start. A prediction that turns out wrong is
            not a failure. It is the most useful result you can get, because it shows you exactly
            which idea needs repair.
          </p>
          <div className="callout warn">
            <span className="co-title">Safety first</span>
            <ul>
              <li>Use only the food-safe materials listed here. No solvents, no cleaning agents other than ordinary washing-up liquid, nothing from the garage or the medicine cabinet.</li>
              <li>Wear glasses or safety goggles when you handle vinegar, lemon juice or baking soda. A splash in the eye stings. If it happens, rinse with plenty of water.</li>
              <li>Do not taste or drink anything from the experiments, and do not sniff at the glasses closely. Pour everything down the sink afterwards and wash the glasses.</li>
              <li>Nothing here is heated on the stove. The cabbage is soaked in hot tap water. Children do the experiments with an adult.</li>
              <li>Do not close any container with yeast in it tightly. Gas must be able to escape.</li>
            </ul>
          </div>

          <h2>Experiment 1: red cabbage indicator</h2>
          <p>
            <strong>You need:</strong> a quarter of a red cabbage, hot tap water, a sieve, six small
            clear glasses, a teaspoon, and the test liquids: vinegar, lemon juice, sparkling water,
            tap water, a teaspoon of baking soda stirred into half a glass of water, and a little
            soap dissolved in water.
          </p>
          <ol>
            <li>Cut the cabbage into thin strips, cover with hot tap water and wait 15 minutes. Stir now and then. Pour the purple liquid through the sieve. This is your indicator.</li>
            <li>Put two tablespoons of indicator into each glass.</li>
            <li>Before adding anything, write down which liquids you expect to be acidic and which basic.</li>
            <li>Add one teaspoon of a test liquid to each glass, stir and note the colour.</li>
            <li>Finally, add baking-soda water to the vinegar glass, a little at a time. Watch the colour, and the bubbles.</li>
          </ol>
          <p>
            <strong>The chemistry.</strong> The cabbage dye belongs to the anthocyanins: ring
            molecules with several OH groups. In acid they hold an extra H⁺ and look red. In a basic
            solution they have given up H⁺ and look blue to green. Vinegar contains ethanoic acid,
            lemon juice citric acid: both carry the COOH group of lesson&nbsp;2.2. The bubbles in
            step&nbsp;5 are carbon dioxide, which the acid drives out of the baking soda.
          </p>

          <h2>Experiment 2: oil, water and washing-up liquid</h2>
          <p>
            <strong>You need:</strong> two small jars with lids, water, cooking oil, washing-up
            liquid.
          </p>
          <ol>
            <li>Half-fill both jars with water and add two tablespoons of oil to each. Where does the oil go?</li>
            <li>Write down your prediction: what will the jars look like one minute after shaking, without and with washing-up liquid?</li>
            <li>Add three drops of washing-up liquid to one jar only. Close both jars and shake them for ten seconds.</li>
            <li>Put them down and compare them after one minute and after ten minutes.</li>
          </ol>
          <p>
            <strong>The chemistry.</strong> Oil molecules are almost pure hydrocarbon chains. Water
            molecules hold on to each other through hydrogen bonds and have nothing to gain from
            letting a hydrocarbon chain in between, so the two liquids separate. A detergent
            molecule has a long hydrocarbon chain and a charged head. The chain dissolves in the
            oil, the head in the water. Droplets coated like this cannot merge: the mixture stays
            cloudy. A mixture of fine droplets of one liquid in another is an{" "}
            <strong>emulsion</strong>. Milk and mayonnaise are emulsions too.
          </p>

          <h2>Experiment 3: what does yeast accept as sugar?</h2>
          <p>
            <strong>You need:</strong> four equal glasses, dry yeast, lukewarm water, table sugar,
            glucose (dextrose tablets), a sweetener tablet or liquid sweetener, a teaspoon, a
            ruler.
          </p>
          <ol>
            <li>Put half a teaspoon of dry yeast and 100&nbsp;mL of lukewarm water (it should feel neither warm nor cool on your wrist) into each glass and stir.</li>
            <li>Glass 1 gets a teaspoon of sugar, glass 2 a crushed dextrose tablet, glass 3 the sweetener, glass 4 nothing.</li>
            <li>Write down which glasses you expect to foam.</li>
            <li>After 10, 20 and 30 minutes, measure the height of the foam with the ruler.</li>
          </ol>
          <p>
            <strong>The chemistry.</strong> Yeast turns sugar into ethanol and carbon dioxide, and
            the gas makes the foam. Each step is done by an enzyme whose pocket fits one particular
            molecule. A sweetener is a molecule that happens to fit the sweetness receptor on your
            tongue. Its shape and its groups are quite different from those of a sugar, and the
            enzymes of the yeast have no use for it. Shape decides. This idea returns in
            unit&nbsp;4 and again in the lesson on medicines.
          </p>

          <h2>Your report</h2>
          <p>
            For each experiment write down: your prediction, what you saw (numbers and colours, not
            “it worked”), and an explanation that names the functional group responsible. Draw at
            least one molecule for each experiment. The workbench below helps you sort the
            results.
          </p>
        </>
      ),
      lab: {
        title: "The Kitchen Bench",
        intro: (
          <>
            <p>
              A notebook for the three experiments. Enter what you predicted and what you saw. The
              bench sorts your cabbage colours into acidic, neutral and basic, and compares your
              predictions with what usually happens.
            </p>
            <ul>
              <li>Do the real experiment first. The bench is for sorting results, not for replacing them.</li>
              <li>If your result differs from “usually”, do not correct it. Find a reason, and test the reason.</li>
            </ul>
          </>
        ),
        Component: KitchenLab,
      },
      checklist: [
        { id: "kc-safety", text: "Read the safety rules: food-safe materials only, eye protection for vinegar, lemon juice and baking soda, nothing tasted, an adult present for children." },
        { id: "kc-indicator", text: "Made red cabbage indicator with hot tap water and wrote down a prediction for all six test liquids." },
        { id: "kc-colours", text: "Tested the six liquids, noted the colours and entered them in the bench." },
        { id: "kc-neutral", text: "Added baking-soda water to the vinegar glass step by step and described the colour change and the bubbles." },
        { id: "kc-oil", text: "Shook oil and water with and without washing-up liquid and compared the jars after one and after ten minutes." },
        { id: "kc-yeast", text: "Set up the four yeast glasses, wrote down a prediction and measured the foam after 10, 20 and 30 minutes." },
        { id: "kc-draw", text: "Drew one molecule for each experiment and marked its functional group." },
        { id: "kc-report", text: "Wrote a short report: prediction, observation and explanation for each of the three experiments." },
      ],
    },
  ],
};

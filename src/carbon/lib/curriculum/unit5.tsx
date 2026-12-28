import type { UnitModule } from "./types";
import Mol, { MolRow } from "@/carbon/components/Mol";
import { ChainLab, FloatSinkLab, RefineryLab } from "@/carbon/components/labs/labs-unit5";

export const unit5: UnitModule = {
  unit: {
    id: "u5",
    num: 5,
    track: "advanced",
    title: "Big Molecules",
    blurb:
      "Join ten thousand small molecules end to end and you get a material: a bag, a bottle, a rope, a non-stick pan. See how chains grow, why the same carbon backbone that makes plastics so useful makes them so hard to get rid of, and where the raw material for all of it comes from.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "polymers",
      unitId: "u5",
      title: "Polymers: Chains of Thousands",
      subtitle:
        "Two ways to grow a chain, by opening double bonds or by splitting off water, and how chain length, branches and cross-links decide what the material can do.",
      buildsOn: ["addition-and-substitution", "oxidation-and-esters"],
      Theory: () => (
        <>
          <h2>Many parts</h2>
          <p>
            A <strong>polymer</strong> (Greek for “many parts”) is a very large molecule built from
            small units that repeat, joined by covalent bonds. The small molecules it is made from
            are the <strong>monomers</strong>. A polyethylene chain in a carrier bag contains
            thousands of carbon atoms in a row. Stretched out and scaled up to the thickness of
            spaghetti, it would be many metres long.
          </p>
          <p>
            That such giant molecules exist at all was disputed for a long time. Most chemists
            thought rubber and cellulose were loose clusters of small molecules. Hermann Staudinger
            argued from 1920 that they are true chains held together by ordinary bonds, and was
            awarded the Nobel Prize for it in 1953.
          </p>

          <h2>Addition polymers: open the double bond</h2>
          <p>
            In lesson&nbsp;3.2 an alkene added a small molecule across its double bond. An alkene
            can also add to another alkene. The double bond opens, and each of its two carbons uses
            the freed bond to hold on to a neighbour. The neighbour does the same, and so on:
          </p>
          <div className="formula">
            n CH₂=CH₂ → –(CH₂–CH₂)ₙ–
            <span className="note">n ethene molecules become one polyethylene chain; the bracket holds the repeating unit</span>
          </div>
          <p>
            Nothing is split off. The polymer has exactly the composition of the monomer, and the
            number n, the <strong>degree of polymerisation</strong>, typically lies in the
            thousands. Changing what hangs on the double bond changes the material:
          </p>
          <div className="cb-scroll">
            <table className="cb-table">
              <thead>
                <tr><th>Monomer</th><th>Polymer</th><th>Known as</th></tr>
              </thead>
              <tbody>
                <tr><td>ethene</td><td>polyethylene, PE</td><td>bags, films, bottles</td></tr>
                <tr><td>propene</td><td>polypropylene, PP</td><td>tubs, caps, ropes</td></tr>
                <tr><td>chloroethene</td><td>polyvinyl chloride, PVC</td><td>pipes, window frames</td></tr>
                <tr><td>styrene</td><td>polystyrene, PS</td><td>pots, foam packaging</td></tr>
                <tr><td>tetrafluoroethene</td><td>PTFE</td><td>non-stick coating</td></tr>
              </tbody>
            </table>
          </div>
          <MolRow>
            <Mol smiles="CC=C" label="Propene, the monomer of polypropylene" caption="propene" />
            <Mol smiles="CC(C)CC(C)CC(C)CC(C)C" label="A short piece of a polypropylene chain: a methyl group on every second carbon" caption="a piece of polypropylene" />
          </MolRow>

          <h2>Condensation polymers: split off water</h2>
          <p>
            The second way uses the reactions of lesson&nbsp;3.3. An acid and an alcohol give an
            ester and water. If one monomer has an acid group at <em>both</em> ends and the other an
            OH group at both ends, the product still has two reactive ends, and the joining goes on
            and on. The result is a <strong>polyester</strong>. The best known is PET, the material
            of drinks bottles and of polyester fibres.
          </p>
          <p>
            With a diamine in place of the diol, amide links form, and the result is a{" "}
            <strong>polyamide</strong>. Nylon, developed by Wallace Carothers at DuPont in 1935, was
            the first synthetic fibre to succeed commercially. Proteins are polyamides too, as lesson&nbsp;6.2 will
            show.
          </p>
          <p>
            The difference from addition polymers matters later: a condensation polymer has ester
            or amide links in its backbone, and those can be split again by water. An addition
            polymer has a backbone of nothing but C–C bonds.
          </p>

          <h2>Why polymers behave as they do</h2>
          <ul>
            <li>
              <strong>Chain length.</strong> The attraction between two hydrocarbon chains is weak
              per atom, but it adds up along thousands of atoms. Long chains also tangle. Candle wax
              (around 25 carbons) crumbles. Polyethylene (thousands) is tough.
            </li>
            <li>
              <strong>Branches.</strong> Straight chains pack closely into ordered, crystal-like
              regions. Branched chains cannot. This is the whole difference between stiff HDPE
              (density about 0.96&nbsp;g/cm³) and soft LDPE (about 0.92&nbsp;g/cm³), which are
              chemically the same substance.
            </li>
            <li>
              <strong>Forces between chains.</strong> The amide groups of nylon form hydrogen bonds
              from chain to chain. That makes nylon fibres much stronger than polyethylene of the
              same thickness.
            </li>
            <li>
              <strong>Cross-links.</strong> If the chains are tied to each other by covalent bonds,
              the material can no longer melt.
            </li>
          </ul>
          <div className="callout note">
            <span className="co-title">Three families of plastics</span>
            <p>
              <strong>Thermoplastics</strong> consist of separate chains. They soften on heating
              and can be moulded again and again. <strong>Thermosets</strong> are cross-linked into
              one rigid network. They char instead of melting. <strong>Elastomers</strong> have only
              a few cross-links between coiled chains. They can be stretched and spring back, like
              the rubber of a tyre.
            </p>
          </div>
          <p>
            Nature had polymers long before chemists. Cellulose and starch are chains of glucose,
            proteins are chains of amino acids, and DNA is a chain of nucleotides. Natural rubber is
            a hydrocarbon polymer from the sap of a tree.
          </p>
        </>
      ),
      lab: {
        title: "Chain Grower",
        intro: (
          <>
            <p>
              Pick a monomer and add units one at a time. The lab opens the double bonds and joins
              the pieces. Then switch to condensation and build a polyester or a polyamide from two
              kinds of monomer, counting the water as you go.
            </p>
            <ul>
              <li>Grow polyethylene to eight units. How does the formula of the chain change with each unit? Where did the double bonds go?</li>
              <li>Compare polypropylene and PVC. What sits on every second carbon of the chain?</li>
              <li>Switch to condensation and build PET. How many water molecules leave for one pair, two pairs, three pairs?</li>
              <li>Look at the two ends of a condensation chain. Why can it keep growing?</li>
            </ul>
          </>
        ),
        Component: ChainLab,
      },
      quiz: [
        {
          q: "What happens to the monomers in an addition polymerisation?",
          choices: [
            "Their double bonds open, and the molecules join without anything being split off",
            "Each monomer loses a molecule of water, and the fragments that remain link up to form the chain",
            "They are oxidised by the air",
            "They dissolve in one another",
          ],
          answer: 0,
          explain: "Each double bond becomes a single bond, and the freed bonds link the units. The polymer contains every atom of the monomers.",
        },
        {
          q: "What must a monomer have in order to form a condensation polymer?",
          choices: [
            "A C=C double bond",
            "A benzene ring",
            "A reactive group at both ends",
            "At least ten carbon atoms",
          ],
          answer: 2,
          explain: "With a group at each end, the product of every joining step still has two reactive ends, so the chain can grow further.",
        },
        {
          q: "HDPE is stiffer and denser than LDPE, although both are polyethylene. Why?",
          choices: [
            "HDPE contains chlorine",
            "The chains of HDPE have hardly any branches and pack closely together",
            "HDPE has much shorter chains, and short chains leave less empty space between them",
            "LDPE is cross-linked",
          ],
          answer: 1,
          explain: "Unbranched chains lie side by side in ordered regions. Branches keep the chains of LDPE apart.",
        },
        {
          q: "Why does a thermoset not melt when it is heated?",
          choices: [
            "Its chains are too short",
            "It contains no carbon",
            "It is held together by hydrogen bonds only, and these never let go again once they have formed",
            "Its chains are joined to one another by covalent bonds into one network",
          ],
          answer: 3,
          explain: "To melt, the chains would have to slide past each other. Cross-links prevent that, so the material stays rigid until it decomposes.",
        },
        {
          q: "Which link holds the units of nylon together?",
          choices: ["An ester link", "A C=C double bond", "An amide link", "An ether link"],
          answer: 2,
          explain: "Nylon is a polyamide: acid groups and amine groups have joined, with water split off. The same link holds proteins together.",
        },
      ],
      problems: [
        {
          prompt: "A polyethylene chain consists of 5,000 ethene units (C₂H₄, 28.05 g/mol). What is its molar mass?",
          answer: 140250,
          unit: "g/mol",
          tolerancePct: 1,
          hint: "In an addition polymer nothing is split off.",
          explain: "5,000 · 28.05 g/mol = 140,250 g/mol.",
        },
        {
          prompt: "A sample of polypropylene has an average molar mass of 126,240 g/mol. The repeating unit C₃H₆ has 42.08 g/mol. What is the degree of polymerisation?",
          answer: 3000,
          unit: "",
          tolerancePct: 1,
          hint: "Divide the mass of the chain by the mass of one unit.",
          explain: "126,240 / 42.08 = 3,000 units.",
        },
        {
          prompt: "50 molecules of a diacid and 50 molecules of a diol join to form one single chain. How many water molecules are set free?",
          answer: 99,
          unit: "molecules",
          tolerancePct: 0,
          hint: "100 pieces in a row: how many joints are there between them?",
          explain: "100 monomers in one chain are held by 99 links, and each link sets one water molecule free.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "plastics-and-the-planet",
      unitId: "u5",
      title: "Plastics and the Planet",
      subtitle:
        "The stable carbon backbone that makes plastics useful is the same thing that makes them last for centuries. What can be recycled, what cannot, and why.",
      buildsOn: ["polymers"],
      seeAlso: [{ course: "biome", slug: "nutrient-cycles", label: { en: "Biome: Nutrient Cycles", de: "Biome: Stoffkreisläufe" } }],
      Theory: () => (
        <>
          <h2>A material that does not rot</h2>
          <p>
            Wood rots, iron rusts, paper falls apart. Plastics do none of this, and that was exactly
            what they were invented for. They are light, cheap, watertight and do not break. The
            world now produces several hundred million tonnes of them every year. And for the same
            reason they pile up: a plastic bottle thrown away today will still be there in a
            hundred years, in pieces perhaps, but not gone.
          </p>

          <h2>Why nothing eats polyethylene</h2>
          <p>
            Things rot because bacteria and fungi take them apart with enzymes. Enzymes need
            something to get hold of: a polar group, an ester or amide link that water can split.
            Cellulose and proteins are full of such places. The backbone of polyethylene,
            polypropylene, PVC and polystyrene is a chain of C–C bonds wrapped in C–H bonds, as
            unreactive as an alkane, and the chains are too long and too tightly packed to be taken
            into a cell. Life has had these materials around for less than a century and has no
            tools for them.
          </p>
          <p>
            Condensation polymers are different in principle. PET has an ester link in every
            repeating unit, and esters can be hydrolysed. In ordinary surroundings this is extremely
            slow, but it can be done on purpose, and bacteria with enzymes that attack PET have
            been found.
          </p>
          <p>
            Sunlight and friction do break plastic objects into smaller and smaller fragments
            without changing the molecules much. Pieces under five millimetres are called{" "}
            <strong>microplastics</strong>. They are now found in the oceans, in soil, in rain and
            in living things.
          </p>

          <h2>The number in the triangle</h2>
          <p>
            Different plastics do not mix when melted, just as oil and water do not. Recycling
            therefore starts with sorting, and the code stamped on most packaging helps.
          </p>
          <div className="cb-scroll">
            <table className="cb-table">
              <thead>
                <tr><th>Code</th><th>Plastic</th><th>Kind</th><th>Density in g/cm³</th></tr>
              </thead>
              <tbody>
                <tr><td>1</td><td>PET</td><td>polyester (condensation)</td><td>about 1.38</td></tr>
                <tr><td>2</td><td>HDPE</td><td>addition</td><td>about 0.96</td></tr>
                <tr><td>3</td><td>PVC</td><td>addition</td><td>about 1.4</td></tr>
                <tr><td>4</td><td>LDPE</td><td>addition</td><td>about 0.92</td></tr>
                <tr><td>5</td><td>PP</td><td>addition</td><td>0.90 to 0.93</td></tr>
                <tr><td>6</td><td>PS</td><td>addition</td><td>up to 1.05</td></tr>
                <tr><td>7</td><td>all others</td><td>mixed</td><td>varies</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            Sorting plants use the densities. In a tank of water, polyethylene and polypropylene
            float, and PET, PVC and solid polystyrene sink. Infrared sensors then tell the plastics
            within each group apart by their spectra, the method of lesson&nbsp;4.2 at conveyor-belt
            speed.
          </p>

          <h2>Four things that can happen to used plastic</h2>
          <ul>
            <li>
              <strong>Mechanical recycling.</strong> Sort, wash, shred, melt, mould again. This works
              for thermoplastics only, and every round of melting shortens some chains, so the
              material gets worse. A bottle often becomes a fibre, and a fibre a park bench.
            </li>
            <li>
              <strong>Chemical recycling.</strong> Take the polymer apart into its monomers and make
              fresh polymer from them. For PET this is the hydrolysis of an ester. For addition
              polymers there is no weak link to cut, and heating gives a mixture that resembles
              crude oil.
            </li>
            <li>
              <strong>Burning for energy.</strong> Plastics are hydrocarbons, more or less, and burn
              like fuel. The energy is recovered once, and the carbon ends up in the air as carbon
              dioxide. PVC also gives hydrogen chloride, which must be scrubbed from the exhaust.
            </li>
            <li>
              <strong>Landfill or litter.</strong> The plastic stays where it is put, or does not.
            </li>
          </ul>
          <p>
            So far, only a small part of all the plastic ever made has been recycled. Most of it lies
            in landfills or in the environment.
          </p>

          <h2>Are bioplastics the answer?</h2>
          <p>
            The word covers two different things that are often confused. <strong>Bio-based</strong>{" "}
            means made from plants and not from oil. Polyethylene made from sugar cane is bio-based,
            and exactly as durable as any other polyethylene. <strong>Biodegradable</strong> means
            that microorganisms can break it down. Polylactic acid, PLA, is a polyester of lactic
            acid and is both. But it breaks down within months only in an industrial composting
            plant at about 60&nbsp;°C, not in a garden or in the sea.
          </p>
          <div className="callout note">
            <span className="co-title">What chemistry suggests</span>
            <p>
              Using less and using things longer avoids the problem at its source. Packaging made
              from a single plastic can be recycled. Layered mixtures cannot. And polymers with
              links that can be cut on purpose, such as esters, are easier to return to their
              monomers than chains of C–C bonds.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Float or Sink",
        intro: (
          <>
            <p>
              Flakes of the six coded plastics in a tank. Change the density of the liquid and see
              which ones float. Pick a plastic to see what it is made of.
            </p>
            <ul>
              <li>In plain water, which plastics float and which sink?</li>
              <li>PET bottles have caps of HDPE or PP. Why is that convenient for a recycling plant?</li>
              <li>Find a liquid density that makes polystyrene float while PET and PVC still sink.</li>
              <li>Can any setting separate PET from PVC? What would a sorting plant use for that?</li>
            </ul>
          </>
        ),
        Component: FloatSinkLab,
      },
      quiz: [
        {
          q: "Why do microorganisms hardly break down polyethylene?",
          choices: [
            "Because it is poisonous to them and kills every microorganism that settles on it",
            "Because it contains chlorine",
            "Because it is too soft",
            "Because its backbone of C–C bonds offers enzymes nothing to attack",
          ],
          answer: 3,
          explain: "Enzymes split polar links such as esters and amides. A long, unreactive hydrocarbon chain has none.",
        },
        {
          q: "Why can PET be taken apart into its monomers more easily than polypropylene?",
          choices: [
            "PET has shorter chains",
            "PET has ester links in its chain, and these can be split with water",
            "PET melts at a much lower temperature, so its chains come apart in warm water",
            "Polypropylene is cross-linked",
          ],
          answer: 1,
          explain: "A condensation polymer can be un-condensed: hydrolysis of the ester links gives back the diacid and the diol.",
        },
        {
          q: "Shredded plastic waste is put into water. Which plastics float?",
          choices: [
            "Polyethylene and polypropylene",
            "PET and PVC",
            "Only PVC",
            "All of them",
          ],
          answer: 0,
          explain: "PE and PP have densities below 1 g/cm³. PET, PVC and solid polystyrene are denser than water and sink.",
        },
        {
          q: "What does “bio-based” say about a plastic?",
          choices: [
            "That it rots in the garden within a few weeks, like fallen leaves",
            "That it is edible",
            "That its raw material comes from plants, not from oil",
            "That it contains no carbon",
          ],
          answer: 2,
          explain: "Where the carbon comes from and whether the material breaks down are two separate questions. Bio-based polyethylene is as durable as any other.",
        },
        {
          q: "Why does plastic usually get worse with each round of mechanical recycling?",
          choices: [
            "It takes up water",
            "Melting and shearing shorten some of the chains",
            "The chains grow longer every time",
            "It turns into a thermoset",
          ],
          answer: 1,
          explain: "Shorter chains hold together less well. Mixed-in other plastics and additives lower the quality further.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "fuels-and-petrochemistry",
      unitId: "u5",
      title: "Fuels and Petrochemistry",
      subtitle:
        "Crude oil is sorted by boiling point, cut to size by cracking and then mostly burned. Follow the carbon from the column to the exhaust pipe.",
      buildsOn: ["hydrocarbons", "polymers"],
      seeAlso: [
        { course: "nimbus", slug: "energy-balance", label: { en: "Nimbus: Earth's Energy Balance and the Greenhouse Effect", de: "Nimbus: Die Energiebilanz der Erde und der Treibhauseffekt" } },
        { course: "nimbus", slug: "climate-change", label: { en: "Nimbus: Climate Change", de: "Nimbus: Klimawandel" } },
        { course: "catalyst", slug: "stoichiometry", label: { en: "Catalyst: Stoichiometry", de: "Catalyst: Stöchiometrie" } },
      ],
      Theory: () => (
        <>
          <h2>What crude oil is</h2>
          <p>
            Crude oil is a mixture of many thousands of different hydrocarbons, from gases dissolved
            in it to waxy solids, with small amounts of sulfur, nitrogen and oxygen compounds. It
            formed over millions of years from the remains of tiny sea organisms, buried under
            sediment and slowly cooked without air. The carbon in it was taken out of the air and
            the sea by living things, a very long time ago.
          </p>

          <h2>Sorting by boiling point</h2>
          <p>
            As a mixture, crude oil is good for nothing. The first step in a refinery is{" "}
            <strong>fractional distillation</strong>. The oil is heated to about 350 to
            400&nbsp;°C and fed as vapour into the bottom of a tall column that is hot at the bottom
            and cooler towards the top. The vapour rises, and each compound turns liquid at the
            height where the temperature has fallen to its boiling point. From unit&nbsp;0 you know
            the pattern: the longer the chain, the higher the boiling point. So the column sorts by
            chain length.
          </p>
          <div className="cb-scroll">
            <table className="cb-table">
              <thead>
                <tr><th>Fraction</th><th>Carbon atoms, roughly</th><th>Used for</th></tr>
              </thead>
              <tbody>
                <tr><td>refinery gases</td><td>1 to 4</td><td>heating, camping gas, chemical feedstock</td></tr>
                <tr><td>petrol (gasoline), naphtha</td><td>5 to 8</td><td>cars, feedstock for cracking</td></tr>
                <tr><td>kerosene, diesel</td><td>9 to 16</td><td>aircraft, lorries, heating oil</td></tr>
                <tr><td>fuel oil, lubricating oil</td><td>17 and more</td><td>ships, lubricants</td></tr>
                <tr><td>residue</td><td>about 25 and more</td><td>wax, bitumen for roads</td></tr>
              </tbody>
            </table>
          </div>
          <p>
            A fraction is still a mixture, only a narrower one. The borders are not sharp, and each
            refinery sets them a little differently.
          </p>

          <h2>Cracking: cutting chains to size</h2>
          <p>
            Distillation delivers more long chains than anyone wants and too little petrol. So long
            chains are broken. In <strong>cracking</strong>, heavy fractions are passed over a hot
            catalyst at around 500&nbsp;°C, and C–C bonds break.
          </p>
          <MolRow>
            <Mol smiles="CCCCCCCCCC" label="Decane, a chain of ten carbons" caption="decane, C₁₀H₂₂ …" />
            <Mol smiles="CCCCCCCC" label="Octane, a chain of eight carbons" caption="… gives octane, C₈H₁₈ …" />
            <Mol smiles="C=C" mode="full" bond={28} label="Ethene" caption="… and ethene, C₂H₄" />
          </MolRow>
          <p>
            Count the hydrogens: an alkane cannot be cut into two alkanes, because there are two
            hydrogens too few for the new ends. One of the pieces must be an alkene. That is no
            drawback. The ethene and propene made in this way are the starting materials for
            polyethylene, polypropylene and a large part of the chemical industry. This branch,
            chemistry based on oil and gas, is <strong>petrochemistry</strong>. Nearly every plastic
            in the last lesson begins here.
          </p>

          <h2>What makes a good petrol</h2>
          <p>
            In a petrol engine the mixture of fuel and air should burn only when the spark comes. If
            it ignites by itself under compression, the engine “knocks” and is damaged. Branched
            alkanes resist knocking much better than straight chains. The scale for this is the{" "}
            <strong>octane number</strong>: heptane, a straight chain, defines 0, and the branched
            2,2,4-trimethylpentane, known as isooctane, defines 100. Refineries therefore not only
            crack chains but also rearrange straight ones into branched ones and rings.
          </p>
          <MolRow>
            <Mol smiles="CCCCCCC" label="Heptane: a straight chain of seven carbons" caption="heptane: octane number 0" />
            <Mol smiles="CC(C)CC(C)(C)C" label="2,2,4-Trimethylpentane: a chain of five carbons with three methyl branches" caption="2,2,4-trimethylpentane: octane number 100" />
          </MolRow>

          <h2>Burning</h2>
          <p>
            With enough oxygen, a hydrocarbon burns completely to carbon dioxide and water. This is
            the top of the oxidation ladder from lesson&nbsp;3.3 for every carbon at once.
          </p>
          <div className="formula">
            2 C₈H₁₈ + 25 O₂ → 16 CO₂ + 18 H₂O
            <span className="note">complete combustion of octane</span>
          </div>
          <p>
            The mass balance is worth a look. Each carbon atom of the fuel, mass 12, leaves as CO₂,
            mass 44. One kilogram of petrol therefore gives about three kilograms of carbon
            dioxide. The extra mass is oxygen from the air. If oxygen is short, combustion is
            incomplete, and poisonous carbon monoxide and soot are formed.
          </p>
          <p>
            By far the largest part of all crude oil is burned as fuel. This puts carbon into the
            air that had been stored underground for millions of years, far faster than plants and
            oceans take it up again. Carbon dioxide absorbs infrared radiation, so the atmosphere
            holds back more heat. That is the chemical core of human-made climate change.
          </p>
          <div className="callout note">
            <span className="co-title">Fuels from plants</span>
            <p>
              Bioethanol is made by fermenting sugar or starch, biodiesel from plant oils by
              swapping the glycerol of the fat for methanol, which gives three smaller esters.
              Burning them releases carbon that the plants took from the air shortly before.
              Whether that helps the climate depends on how the plants were grown, and on what grew
              on the land before.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Refinery and Exhaust",
        intro: (
          <>
            <p>
              Choose a straight-chain alkane. The first view shows its measured boiling point and
              the refinery product it mostly ends up in. The second view burns it and weighs what
              comes out.
            </p>
            <ul>
              <li>Which alkanes are gases at room temperature? Which is the first liquid?</li>
              <li>How much does the boiling point rise from 8 to 16 carbons? Which products do the two belong to?</li>
              <li>Switch to burning. How much carbon dioxide does a kilogram of methane give, and how much a kilogram of hexadecane?</li>
              <li>Why does methane give less carbon dioxide per kilogram than the long chains? Look at the share of carbon by mass.</li>
            </ul>
          </>
        ),
        Component: RefineryLab,
      },
      quiz: [
        {
          q: "By which property does a refinery column sort the compounds of crude oil?",
          choices: ["By colour", "By boiling point", "By density alone", "By their solubility in water"],
          answer: 1,
          explain: "Each compound condenses at the height where the column has cooled to its boiling point. Since boiling point rises with chain length, the column sorts by size.",
        },
        {
          q: "Why is one of the products of cracking an alkane always an alkene?",
          choices: [
            "Because the catalyst adds carbon atoms of its own to the fragments as they form",
            "Because oxygen is present",
            "Because alkenes are heavier",
            "Because cutting the chain leaves two hydrogens too few for two alkanes",
          ],
          answer: 3,
          explain: "C₁₀H₂₂ has 22 hydrogens. Octane and ethane together would need 24. So one piece ends up with a double bond.",
        },
        {
          q: "What does an octane number of 100 mean?",
          choices: [
            "The fuel consists of 100 % octane",
            "The fuel boils at 100 °C",
            "The fuel resists knocking as well as 2,2,4-trimethylpentane",
            "The fuel has 100 carbon atoms",
          ],
          answer: 2,
          explain: "The scale compares knocking behaviour: straight-chain heptane is 0, branched isooctane is 100.",
        },
        {
          q: "Why does one kilogram of petrol give about three kilograms of carbon dioxide?",
          choices: [
            "Because each carbon atom combines with two oxygen atoms from the air",
            "Because petrol contains a lot of oxygen, which is set free and counted when it burns",
            "Because water is counted as well",
            "Because the engine compresses the gas",
          ],
          answer: 0,
          explain: "A carbon atom of mass 12 leaves as CO₂ of mass 44. The added mass comes from the oxygen of the air.",
        },
        {
          q: "What is formed when a hydrocarbon burns with too little oxygen?",
          choices: [
            "Only water",
            "Pure hydrogen",
            "More carbon dioxide than usual",
            "Carbon monoxide and soot as well",
          ],
          answer: 3,
          explain: "Without enough oxygen not every carbon reaches the top of the ladder. Carbon monoxide is poisonous, and soot is nearly pure carbon.",
        },
      ],
      problems: [
        {
          prompt: "How many moles of O₂ are needed to burn 1 mol of propane, C₃H₈, completely?",
          answer: 5,
          unit: "mol",
          tolerancePct: 0,
          hint: "C₃H₈ + ? O₂ → 3 CO₂ + 4 H₂O. Count the oxygen atoms on the right.",
          explain: "3 · 2 + 4 · 1 = 10 oxygen atoms, that is 5 O₂.",
        },
        {
          prompt: "What mass of CO₂ is formed when 1.00 kg of octane, C₈H₁₈ (114.23 g/mol), burns completely? CO₂ has 44.01 g/mol.",
          answer: 3.08,
          unit: "kg",
          tolerancePct: 2,
          hint: "1 mol of octane gives 8 mol of CO₂.",
          explain: "1000 g / 114.23 g/mol = 8.754 mol octane, times 8 = 70.03 mol CO₂, times 44.01 g/mol = 3082 g = 3.08 kg.",
        },
        {
          prompt: "A litre of petrol has a mass of about 0.75 kg. Treating it as octane, what mass of CO₂ does burning one litre give?",
          answer: 2.31,
          unit: "kg",
          tolerancePct: 3,
          hint: "Use the result of the last problem: 3.08 kg of CO₂ per kilogram.",
          explain: "0.75 kg · 3.08 = 2.31 kg of CO₂ per litre.",
        },
      ],
    },
  ],
};

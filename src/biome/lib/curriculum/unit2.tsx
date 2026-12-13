import type { UnitModule } from "./types";
import { BiomeLab, CarbonLab, SuccessionLab } from "@/biome/components/labs/labs-unit2";

export const unit2: UnitModule = {
  unit: {
    id: "u2",
    num: 2,
    title: "Cycles, Climates and Change",
    blurb:
      "Energy passes through an ecosystem once; matter goes round. Follow carbon and nitrogen through their cycles, read a climate chart to predict the vegetation, and watch bare ground turn into forest.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "nutrient-cycles",
      unitId: "u2",
      title: "Nutrient Cycles: Carbon, Nitrogen, Phosphorus",
      subtitle:
        "The atoms in your body have been in other organisms before. Trace the routes they take between air, water, rock and life, and see what happens when one flow is turned up.",
      buildsOn: ["energy-pyramids"],
      seeAlso: [
        { course: "nimbus", slug: "climate-change", label: { en: "Nimbus: Climate Change", de: "Nimbus: Klimawandel" } },
      ],
      Theory: () => (
        <>
          <h2>Energy flows, matter cycles</h2>
          <p>
            Energy enters an ecosystem as sunlight and leaves it as heat; it passes through once. The
            atoms that organisms are built from are not used up. They are passed from the air or the
            soil into a plant, on to an animal, to a decomposer and back again. To describe such a
            cycle, ecologists use two words. A <strong>reservoir</strong> (or pool) is a place where an
            element is stored: the atmosphere, the ocean, living things, the soil, rock. A
            <strong> flux</strong> is the amount that moves from one reservoir to another per year.
          </p>
          <div className="formula">
            residence time = amount in the reservoir ÷ flux through it
            <span className="note">how long an average atom stays; valid when the reservoir is roughly steady</span>
          </div>

          <h2>The carbon cycle</h2>
          <p>
            Carbon is the backbone of every organic molecule. Its fast cycle is driven by two opposite
            reactions. <strong>Photosynthesis</strong> takes carbon dioxide out of the air or the water
            and builds it into sugar. <strong>Respiration</strong>, in plants, animals and above all in
            decomposers, burns the sugar and returns the carbon dioxide. On land the two fluxes are each
            about 120 billion tonnes of carbon (gigatonnes, GtC) a year, and between ocean and air
            roughly 75 GtC a year dissolve and escape again.
          </p>
          <table>
            <thead>
              <tr>
                <th>Reservoir</th>
                <th>Carbon stored (GtC, rounded)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Atmosphere</td><td>about 890 (590 before industry)</td></tr>
              <tr><td>Land plants</td><td>about 450</td></tr>
              <tr><td>Soils, including permafrost</td><td>roughly 2,500 to 3,000</td></tr>
              <tr><td>Ocean, mostly deep water</td><td>about 38,000</td></tr>
              <tr><td>Fossil fuels in the ground</td><td>several thousand</td></tr>
              <tr><td>Limestone and other rock</td><td>tens of millions</td></tr>
            </tbody>
          </table>
          <p>
            The slow cycle runs through rock. Shells and skeletons sink and become limestone; plant
            remains buried without oxygen became coal, oil and gas over millions of years. Volcanoes and
            weathering return this carbon equally slowly, at well under 1 GtC a year.
          </p>
          <p>
            Burning fossil fuels moves carbon from the slow cycle into the fast one, at present about
            10 GtC a year, and clearing forest adds about 1 GtC more. The cycle absorbs part of this:
            plants grow somewhat faster in air with more carbon dioxide, and the ocean dissolves more.
            Averaged over recent decades a little under half of the emitted carbon has stayed in the air,
            and land and ocean have each taken up roughly a quarter. The concentration in the air has
            risen from about 280 parts per million (ppm) before 1750 to over 420 ppm. One ppm
            corresponds to 2.12 GtC.
          </p>
          <div className="callout note">
            <span className="co-title">Residence time is not recovery time</span>
            <p>
              One carbon dioxide molecule stays in the air for only about four to five years before a
              leaf or the sea takes it up. That does not mean that extra carbon dioxide disappears in
              five years, because another molecule comes back out in exchange. The <em>surplus</em> only
              shrinks as carbon is carried into the deep ocean, which takes centuries, and a share of it
              remains for thousands of years.
            </p>
          </div>

          <h2>The nitrogen cycle</h2>
          <p>
            Proteins and DNA need nitrogen. The air is 78 % nitrogen gas (N₂), but its two atoms are
            held together by a triple bond that plants and animals cannot break. Nearly all the steps
            that matter are carried out by bacteria:
          </p>
          <ul>
            <li>
              <strong>Nitrogen fixation</strong>: certain bacteria turn N₂ into ammonium. Some live free
              in soil and water; the best known, <em>Rhizobium</em>, live in the root nodules of legumes
              such as clover, peas and beans. Lightning fixes a little as well.
            </li>
            <li>
              <strong>Nitrification</strong>: other soil bacteria oxidise ammonium to nitrite and then to
              nitrate, the form most plants take up.
            </li>
            <li>
              <strong>Assimilation</strong>: plants build nitrate and ammonium into amino acids; animals
              get their nitrogen by eating.
            </li>
            <li>
              <strong>Ammonification</strong>: decomposers break down dead matter and excretions and
              release ammonium again.
            </li>
            <li>
              <strong>Denitrification</strong>: in wet soil short of oxygen, bacteria turn nitrate back
              into N₂, closing the cycle.
            </li>
          </ul>
          <p>
            Since 1913 the Haber–Bosch process has made ammonia from air industrially. Together with
            legume crops and combustion, people now fix about as much nitrogen each year as all natural
            processes on land. The fertiliser feeds roughly half of humanity, and what crops do not take
            up washes into rivers or escapes as the greenhouse gas nitrous oxide.
          </p>

          <h2>Phosphorus and eutrophication</h2>
          <p>
            Phosphorus, needed for DNA, ATP and bones, has no gas phase worth mentioning. It weathers
            slowly out of rock, cycles tightly between soil and organisms, and is finally washed to the
            sea floor. In lakes it is usually the limiting nutrient. When phosphate from sewage or
            fields reaches a lake, algae bloom; when they die and sink, decomposers use up the oxygen in
            the deep water, and fish and bottom animals suffocate. This over-fertilisation is called
            <strong> eutrophication</strong>. Lake Constance went through it in the 1960s and 1970s and
            recovered after sewage works began removing phosphate.
          </p>
        </>
      ),
      lab: {
        title: "Carbon in Five Boxes",
        intro: (
          <>
            <p>
              A model of the fast carbon cycle with five reservoirs: atmosphere, land plants, soil,
              surface ocean and deep ocean. It starts in the balanced state of about 1750. The arrows
              show the yearly fluxes, and their widths follow the numbers. Set the emissions and how
              long they last, then move the year slider through three centuries. The chart on the right
              shows where the emitted carbon has gone. The model is deliberately small: it has no
              climate feedbacks, and its numbers are of the right size rather than exact.
            </p>
            <ul>
              <li>Emit 10 GtC a year for 100 years. What share is still in the air in year 100, and in year 300?</li>
              <li>Watch the arrows in a balanced state and under emissions. Which fluxes respond?</li>
              <li>Compare the residence time in the air with the time the surplus takes to shrink after emissions end.</li>
              <li>Stop emissions after 50 years instead of 100. How much lower is the CO₂ peak?</li>
            </ul>
          </>
        ),
        Component: CarbonLab,
      },
      problems: [
        {
          prompt:
            "The atmosphere holds about 13,000 km³ of water (as vapour and droplets), and about 505,000 km³ fall as precipitation each year. What is the residence time of water in the atmosphere, in days?",
          answer: 9.4,
          unit: "days",
          tolerancePct: 2,
          hint: "Residence time = amount ÷ flux gives years. Multiply by 365 for days.",
          explain: "13,000 ÷ 505,000 = 0.0257 years, × 365 ≈ 9.4 days. A water molecule that evaporates is, on average, back on the ground in under ten days.",
        },
        {
          prompt:
            "The atmosphere holds about 880 GtC. Each year land plants take up about 120 GtC and the ocean about 75 GtC (and both return almost as much). What is the residence time of carbon in the atmosphere, in years?",
          answer: 4.5,
          unit: "years",
          tolerancePct: 2,
          hint: "Add the two fluxes that leave the atmosphere, then divide the amount by that sum.",
          explain: "880 ÷ (120 + 75) = 880 ÷ 195 ≈ 4.5 years. This is how long one molecule stays, not how long a surplus lasts.",
        },
        {
          prompt:
            "In one year 11 GtC are emitted, and 45 % of it stays in the atmosphere. One ppm of CO₂ corresponds to 2.12 GtC. By how many ppm does the concentration rise?",
          answer: 2.33,
          unit: "ppm",
          tolerancePct: 2,
          hint: "First find the GtC that stay in the air, then divide by the GtC per ppm.",
          explain: "11 × 0.45 = 4.95 GtC stay in the air; 4.95 ÷ 2.12 ≈ 2.33 ppm. Recent measured rises are close to this.",
        },
      ],
      quiz: [
        {
          q: "What is the basic difference between energy and matter in an ecosystem?",
          choices: [
            "Energy passes through once and leaves as heat; matter is cycled",
            "Energy is cycled between all the organisms; matter is lost as heat",
            "Both are cycled, but energy cycles faster than matter",
            "Both pass through once and have to be supplied by the Sun",
          ],
          answer: 0,
          explain:
            "Sunlight comes in, heat goes out. Atoms of carbon, nitrogen and phosphorus are reused again and again.",
        },
        {
          q: "Which two processes drive the fast carbon cycle on land?",
          choices: [
            "Nitrification and denitrification",
            "Weathering of rock and volcanic eruptions",
            "Photosynthesis and respiration",
            "Evaporation and precipitation",
          ],
          answer: 2,
          explain:
            "Photosynthesis moves about 120 GtC a year from the air into plants; respiration by plants, animals and decomposers returns almost exactly as much.",
        },
        {
          q: "Why can most plants not use the nitrogen gas that makes up 78 % of the air?",
          choices: [
            "Nitrogen gas cannot pass through the stomata of a leaf",
            "The N₂ molecule is too stable for them to split; only certain bacteria can",
            "Plants need no nitrogen at all, so they never evolved a way of taking it up",
            "Nitrogen gas is toxic to roots at such a concentration",
          ],
          answer: 1,
          explain:
            "The triple bond of N₂ takes a special enzyme, nitrogenase, to break. Only some bacteria have it, among them the Rhizobium of legume root nodules.",
        },
        {
          q: "A lake receives phosphate from farmland. In what order do the consequences follow?",
          choices: [
            "Fish die, then algae bloom, then the oxygen in the deep water rises again",
            "Oxygen falls, then algae bloom, then phosphate is used up",
            "Algae die back, then the water clears, then fish multiply",
            "Algae bloom, die and sink; decomposers use up the oxygen; fish suffocate",
          ],
          answer: 3,
          explain:
            "Phosphorus is the limiting nutrient in most lakes. Extra algae mean extra dead matter, and its decomposition strips the deep water of oxygen.",
        },
        {
          q: "A CO₂ molecule stays in the air for about five years. Why does extra CO₂ still linger for centuries?",
          choices: [
            "Because the five-year figure is a measuring error",
            "Because plants release more CO₂ than they take up",
            "Because molecules are exchanged, not removed; the surplus only leaves as the deep ocean takes it up",
            "Because CO₂ molecules become heavier with age and sink more slowly",
          ],
          answer: 2,
          explain:
            "Leaves and the sea surface swap carbon with the air all the time, in both directions. A swap does not lower the total. The net removal runs through slow mixing into the deep ocean.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "biomes",
      unitId: "u2",
      title: "Biomes: Climate Draws the Map",
      subtitle:
        "Tell an ecologist the temperature and the rainfall of a place, month by month, and they can tell you roughly what grows there. Learn to read a climate chart the same way.",
      buildsOn: ["ecosystems"],
      seeAlso: [
        { course: "nimbus", slug: "climate-zones-and-oceans", label: { en: "Nimbus: Climate Zones and Oceans", de: "Nimbus: Klimazonen und Ozeane" } },
      ],
      Theory: () => (
        <>
          <h2>The same vegetation in different places</h2>
          <p>
            Travel from central Europe to the eastern United States or to north-east China and you find
            forests that look alike: broad-leaved trees that drop their leaves in autumn. The species
            are different, but the climate is similar, and it has produced the same kind of vegetation.
            A <strong>biome</strong> is such a large community type, defined by the form of its dominant
            plants and found wherever the climate fits.
          </p>
          <p>
            Two measurements go a long way: the mean annual temperature and the annual precipitation.
            The American ecologist Robert Whittaker plotted the world&rsquo;s vegetation on these two axes
            and found that the biomes fall into fairly tidy regions. The lab below is built on his
            diagram.
          </p>
          <table>
            <thead>
              <tr>
                <th>Biome</th>
                <th>Climate</th>
                <th>Typical life</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Tundra</td><td>very cold, short summer, permafrost</td><td>mosses, lichens, dwarf shrubs; reindeer, lemmings</td></tr>
              <tr><td>Taiga (boreal forest)</td><td>long cold winter, short mild summer</td><td>spruce, pine, larch; moose, lynx</td></tr>
              <tr><td>Temperate deciduous forest</td><td>warm summer, cool winter, rain all year</td><td>beech, oak, maple; deer, woodpeckers</td></tr>
              <tr><td>Temperate grassland (steppe, prairie)</td><td>hot summer, cold winter, too dry for forest</td><td>grasses; bison, saiga, ground squirrels</td></tr>
              <tr><td>Mediterranean scrub</td><td>hot dry summer, mild wet winter</td><td>evergreen hard-leaved shrubs, cork oak, olive</td></tr>
              <tr><td>Desert</td><td>under about 250 mm of rain a year</td><td>succulents, drought-dodging annuals; reptiles, rodents active at night</td></tr>
              <tr><td>Savanna</td><td>hot all year, a long dry season</td><td>grasses with scattered trees; large grazing herds</td></tr>
              <tr><td>Tropical rainforest</td><td>hot and wet all year</td><td>evergreen trees in several storeys; more species than any other land biome</td></tr>
            </tbody>
          </table>

          <h2>Why the average is not enough</h2>
          <p>
            Rome and Chicago both receive between about 750 and 1,000 mm of precipitation in a year. Rome&rsquo;s falls in
            winter and its summers are dry, so its natural vegetation is evergreen scrub and oak
            woodland; around Chicago, where rain falls in the growing season, there was tall-grass
            prairie and deciduous forest. <strong>When</strong> the water arrives matters as much as how
            much.
          </p>
          <p>
            A <strong>climate chart</strong> after Heinrich Walter and Helmut Lieth shows this at a
            glance. It plots the monthly mean temperature and the monthly precipitation on scales
            chosen so that 10 °C lines up with 20 mm. Wherever the precipitation curve drops below the
            temperature curve, evaporation outruns rainfall: the month counts as
            <strong> arid</strong> (dry). Where it lies above, the month is <strong>humid</strong>. The
            rule is a rough one, but it works well enough to predict vegetation.
          </p>
          <p>
            The length of the <strong>growing season</strong>, usually counted as the months with a mean
            of 5 °C or more, is the other thing to read off. Broad-leaved trees need about four to six
            such months; conifers get by with fewer, which is why they take over towards the north.
          </p>

          <h2>Up a mountain is like a journey to the pole</h2>
          <p>
            The air cools by about 6.5 °C for every 1,000 m of altitude. Climbing a mountain therefore
            takes you through vegetation belts that resemble the biomes on the way to the pole. In the
            Alps deciduous forest gives way to conifers, then to dwarf shrubs and alpine meadows above
            the tree line, then to rock and ice. Alexander von Humboldt described these belts on the
            volcano Chimborazo in Ecuador in 1802 and drew them in a famous cross-section. The
            comparison has limits: a tropical mountain has no seasons and far stronger sunlight than
            the Arctic.
          </p>

          <h2>Similar problems, similar solutions</h2>
          <p>
            In the same biome on different continents, unrelated organisms often look alike. The cacti
            of American deserts and some spurges (<em>Euphorbia</em>) of African deserts both have
            thick, ribbed, water-storing stems and spines in place of leaves, yet their flowers show
            they belong to different plant families. Such likeness from similar selection, without
            shared descent of the feature, is <strong>convergence</strong>. You will meet it again in
            the evolution units.
          </p>
          <div className="callout note">
            <span className="co-title">Biomes are a simplification</span>
            <p>
              The borders on a biome map are drawn by people. In the field one type grades into the
              next, soils and fire shift the limits (many savannas would be forest without regular
              fires), and people have converted much of the temperate forest and grassland to farmland.
              A map of biomes shows the vegetation the climate would support, not what you will find
              today.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "From Climate to Vegetation",
        intro: (
          <>
            <p>
              On the left is a Whittaker-style diagram: mean annual temperature across, annual
              precipitation up. Drag the point or use the sliders. Altitude cools the site by 6.5 °C per
              1,000 m. On the right the lab draws the vegetation of the biome under the point and a
              climate chart for a year, with dry months marked in orange. The borders are schematic,
              and the grey corner is a combination of heat and rain that does not occur on Earth.
            </p>
            <ul>
              <li>Start at 25 °C with 3,000 mm and reduce the rain step by step. Which biomes do you pass through?</li>
              <li>Set 15 °C and 600 mm. Compare rain all year with rain in winter. How many dry months appear, and what happens to the biome?</li>
              <li>At 10 °C at sea level, raise the altitude. At what height does the forest end?</li>
              <li>Increase the summer–winter difference at a mean of 3 °C. How does the growing season change?</li>
            </ul>
          </>
        ),
        Component: BiomeLab,
      },
      quiz: [
        {
          q: "What defines a biome?",
          choices: [
            "A list of the species that occur in one country",
            "The whole of one continent with all its ecosystems",
            "A single ecosystem with sharp natural borders",
            "A type of vegetation with its animal life that recurs wherever the climate is similar",
          ],
          answer: 3,
          explain:
            "Biomes are recognised by the growth form of the dominant plants. The species differ between continents; the look and the climate are the same.",
        },
        {
          q: "In a Walter–Lieth climate chart, when does a month count as arid?",
          choices: [
            "When its mean temperature is above 20 °C",
            "When the precipitation curve lies below the temperature curve",
            "When less than 100 mm of rain falls in it",
            "When the temperature curve drops below the freezing point in winter",
          ],
          answer: 1,
          explain:
            "The scales are set so that 10 °C matches 20 mm. Precipitation under the temperature curve means more water can evaporate than falls.",
        },
        {
          q: "Two places have the same annual temperature and rainfall, but one has dry summers and wet winters. What would you expect there?",
          choices: [
            "Hard-leaved evergreen scrub that survives summer drought",
            "Exactly the same vegetation as in the other place, in every detail",
            "Tundra, because the plants cannot grow in winter",
            "Tropical rainforest, because the winters are wet",
          ],
          answer: 0,
          explain:
            "Rain that falls outside the warm season is of less use for growth. Summer drought favours small, tough evergreen leaves: the Mediterranean type.",
        },
        {
          q: "You climb 2,000 m up a mountain. By about how much does the mean temperature fall?",
          choices: ["about 2 °C", "about 6.5 °C", "about 13 °C", "about 26 °C"],
          answer: 2,
          explain:
            "About 6.5 °C per 1,000 m, so 13 °C for 2,000 m. The annual means of Munich and Longyearbyen on Spitsbergen lie about that far apart, roughly 14 °C on recent averages.",
        },
        {
          q: "Cacti in America and some spurges in Africa look much alike but belong to different plant families. This is an example of …",
          choices: [
            "succession",
            "convergence",
            "mutualism",
            "competitive exclusion",
          ],
          answer: 1,
          explain:
            "Similar selection in similar deserts has produced the same solution twice, independently: water-storing stems and spines.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "succession",
      unitId: "u2",
      title: "Succession: How Communities Change",
      subtitle:
        "Leave a field alone and it will not stay a field. Follow the sequence from bare ground to forest, and find out what fire, storm and flood have to do with diversity.",
      buildsOn: ["living-together", "biomes"],
      Theory: () => (
        <>
          <h2>Communities replace each other</h2>
          <p>
            A lava flow cools, a glacier retreats, a farmer gives up a field. In each case the first
            plants to arrive are not the ones that will be there a century later. The orderly change in
            the species of a place over time is <strong>succession</strong>.
          </p>

          <h2>Primary succession: starting from nothing</h2>
          <p>
            <strong>Primary succession</strong> starts on ground with no soil and no living remains:
            fresh lava, a new sand dune, rock exposed by a melting glacier. It is slow, because soil has
            to be made first.
          </p>
          <ul>
            <li>
              <strong>Pioneer species</strong> arrive: lichens and mosses that cling to bare rock,
              endure drying out and need almost nothing. Acids from the lichens and frost break the rock
              surface; dead pioneers add the first humus.
            </li>
            <li>
              Grasses and herbs root in the thin soil. Plants with nitrogen-fixing bacteria, such as
              alder or mountain avens, are often important early on, because new ground has almost no
              nitrogen.
            </li>
            <li>Shrubs and fast-growing, light-demanding trees (birch, willow, pine) follow.</li>
            <li>
              Under their canopy, seedlings of shade-tolerant trees (beech, fir, spruce) grow up and
              eventually replace them, because the pioneers&rsquo; own seedlings cannot grow in shade.
            </li>
          </ul>
          <p>
            At Glacier Bay in Alaska the ice has retreated about 100 km since the 1790s, and its former
            edge at various dates is known. Walking from the ice towards the mouth of the bay, you walk
            through two centuries of succession: bare gravel, mats of mountain avens, alder thicket,
            spruce forest. The volcanic island of Surtsey, which rose from the sea off Iceland in 1963,
            has been watched from its first plant, found in 1965, onwards.
          </p>

          <h2>Secondary succession: starting again</h2>
          <p>
            Where a community is destroyed but the soil remains, with its seeds, roots and soil life,
            <strong> secondary succession</strong> follows, and it is much faster. An abandoned field in
            central Europe is covered in annual weeds the first summer, perennial grasses and herbs
            within a few years, bramble, blackthorn and birch within a decade or two, and young forest
            within fifty years. The same happens after a fire, a storm or a clear-cut.
          </p>

          <h2>Why species replace each other</h2>
          <p>
            Early arrivals often change the site in ways that help the next (more soil, more nitrogen,
            shade and shelter); this is <strong>facilitation</strong>. Sometimes they do the opposite,
            and a dense grass sward keeps tree seedlings out for decades (<strong>inhibition</strong>).
            Often it is simply a matter of life history: pioneers spread far and grow fast but need
            light, while late species spread slowly, grow slowly, tolerate shade and live long.
          </p>

          <h2>Is there an end point?</h2>
          <p>
            In the early twentieth century the American botanist Frederic Clements held that succession leads to a single
            stable final community fixed by the climate, the <strong>climax</strong>, and he compared
            the community to an organism that grows up. His contemporary Henry Gleason objected that
            each species responds to conditions on its own, and that communities are looser
            assemblies. Ecologists today side mostly with Gleason. The climax is a useful
            simplification, &ldquo;what would grow here if nothing interfered&rdquo;, but something
            always does interfere.
          </p>
          <p>
            Storms, fires, floods, insect outbreaks and falling old trees are
            <strong> disturbances</strong>, and they keep resetting patches of a landscape. A natural
            forest is therefore a mosaic of patches of different ages. Many species need the early
            stages. Some ecosystems depend on disturbance outright: the lodgepole pines of Yellowstone
            carry cones sealed with resin that open in the heat of a fire, and after the great fires of
            1988 seedlings came up by the thousand on the burnt ground.
          </p>
          <div className="callout note">
            <span className="co-title">&ldquo;The balance of nature&rdquo;</span>
            <p>
              The phrase suggests that an undisturbed ecosystem stays as it is. Long records show
              otherwise: populations fluctuate, climates shift, species arrive and vanish. What persists
              is usually the pattern, with losses in one patch made up by regrowth in another, and not a
              fixed state. A related idea, that diversity is highest at intermediate levels of
              disturbance, fits some communities well (it was first proposed for tropical forests and
              coral reefs) and others not at all, so treat it as a hypothesis to test rather than a law.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Three Hundred Years on One Plot",
        intro: (
          <>
            <p>
              A plot of 400 cells. Each cell carries one stage, from bare rock to late forest, and each
              year it moves on to the next stage with a fixed probability: high for soil being covered
              by herbs, low for pioneer trees giving way to late forest, very low for rock growing a
              soil. Fires arrive at random with the average interval you choose and reset a strip of the
              plot to bare soil. The chart shows the share of each stage through time. &ldquo;New
              run&rdquo; draws a new random history; the same run number always replays the same one.
            </p>
            <ul>
              <li>Start after a fire with no further fires. In which year is late forest first the most widespread stage?</li>
              <li>Start from bare rock instead. How much later does the forest arrive, and which stage causes the delay?</li>
              <li>Set a fire about every 50 years, then every 10. What happens to the late forest?</li>
              <li>At which fire interval do the most stages cover 5 % or more of the plot at once?</li>
            </ul>
          </>
        ),
        Component: SuccessionLab,
      },
      quiz: [
        {
          q: "What distinguishes primary from secondary succession?",
          choices: [
            "Primary succession is faster because nothing is in the way",
            "Primary succession starts without soil; secondary succession starts with soil left in place",
            "Primary succession involves plants; secondary succession involves animals",
            "Primary succession happens on land; secondary succession happens in water",
          ],
          answer: 1,
          explain:
            "On lava or glacial gravel, soil must be built first, which can take centuries. After a fire or on an abandoned field the soil, seeds and roots are still there.",
        },
        {
          q: "Which properties make a good pioneer species?",
          choices: [
            "Shade-tolerant seedlings, slow growth, a long life",
            "Large seeds that fall close to the parent plant",
            "Light, far-travelling seeds or spores, fast growth, tolerance of harsh conditions",
            "A need for deep, nitrogen-rich soil and steady moisture",
          ],
          answer: 2,
          explain:
            "Pioneers must get there first and cope with bare, exposed ground. They pay for it with a need for light, which is why they are later replaced.",
        },
        {
          q: "Why do alder and other plants with nitrogen-fixing bacteria often appear early on new ground?",
          choices: [
            "They can grow without any water",
            "They need more shade than other plants",
            "They only germinate after a fire has passed and cleared the ground of rivals",
            "New ground holds almost no nitrogen, and they bring their own supply",
          ],
          answer: 3,
          explain:
            "Rock and gravel contain mineral nutrients but hardly any nitrogen. Plants with fixing partners are independent of the soil for it, and enrich it for those that follow.",
        },
        {
          q: "How do most ecologists regard the idea of a climax community today?",
          choices: [
            "As a useful simplification; disturbances keep landscapes a mosaic of stages",
            "As a law of nature that every ecosystem obeys exactly",
            "As a state that is reached within about ten years everywhere, in any climate",
            "As proof that communities behave like single organisms",
          ],
          answer: 0,
          explain:
            "The climax describes where succession would head without interference. Real landscapes are reset in patches again and again, and climates themselves change.",
        },
        {
          q: "Lodgepole pines carry cones that open only in the heat of a fire. What does this suggest?",
          choices: [
            "Fire has been a regular part of their environment for a very long time",
            "Fire is always a catastrophe from which such forests do not recover at all",
            "The pines started the fires in order to spread their seeds",
            "Fires in that region began only with modern forestry",
          ],
          answer: 0,
          explain:
            "Such an adaptation only pays if fires recur reliably over many generations. For these forests fire is part of the cycle; it restarts succession.",
        },
      ],
    },
  ],
};

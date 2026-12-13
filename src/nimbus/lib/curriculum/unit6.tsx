import type { UnitModule } from "./types";
import { ClimateGraphLab, EmissionsLab, OneLayerPlanetLab, ScoreSheetLab } from "@/nimbus/components/labs/labs-unit6";

export const unit6: UnitModule = {
  unit: {
    id: "u6",
    num: 6,
    track: "advanced",
    title: "Climate",
    blurb:
      "Climate is the weather you expect over decades. The planet's energy balance, climate zones and ocean currents, and the measured warming of the last century and a half — then the forecast challenge to finish.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "energy-balance",
      unitId: "u6",
      title: "Earth's Energy Balance and the Greenhouse Effect",
      subtitle:
        "A planet's temperature settles where the sunlight it absorbs equals the infrared it sends back to space. Albedo sets the first; greenhouse gases throttle the second.",
      buildsOn: ["sunlight-and-heat"],
      seeAlso: [
        {
          course: "orbit",
          slug: "habitable-zones",
          label: { en: "Orbit: the same energy balance for planets around other stars", de: "Orbit: dieselbe Energiebilanz für Planeten um andere Sterne" },
        },
        {
          course: "vector",
          slug: "heat",
          label: { en: "Vector: heat, temperature and thermal radiation", de: "Vector: Wärme, Temperatur und Wärmestrahlung" },
        },
      ],
      Theory: () => (
        <>
          <h2>Light in, heat out</h2>
          <p>
            Earth is surrounded by the vacuum of space, so it can exchange energy only by radiation. It
            receives sunlight and sends out infrared. If it absorbs more than it emits, it warms; if it emits
            more, it cools. Its temperature settles where the two balance — the same bookkeeping as for a
            pot on a stove, at the scale of a planet.
          </p>
          <p>
            <strong>In:</strong> the solar constant S₀ = 1361 W/m² falls on Earth&rsquo;s disc, but is spread
            over the whole sphere, four times the area of the disc, so the average is 340 W/m². A fraction
            α ≈ 0.30, the planetary <strong>albedo</strong>, is reflected by clouds, ice, deserts and the air
            itself. What is absorbed is
          </p>
          <div className="formula">
            absorbed = S₀ × (1 − α) ÷ 4 ≈ 240 W/m²
          </div>
          <p>
            <strong>Out:</strong> every object radiates according to its temperature. A perfect emitter at
            absolute temperature T sends out σT⁴ watts per square metre (the Stefan–Boltzmann law, with
            σ = 5.67 × 10⁻⁸ W/(m²·K⁴)), at wavelengths set by T: about 0.5 µm for the 5800 K Sun, about
            10 µm — thermal infrared — for Earth.
          </p>

          <h2>A planet without a greenhouse would be frozen</h2>
          <p>Set the two equal and solve for the temperature at which Earth would balance as a bare rock:</p>
          <div className="formula">
            Tₑ = [S₀ (1 − α) ÷ (4σ)]^¼ ≈ 255 K = −18 °C
            <span className="note">the effective radiating temperature: what Earth looks like from space</span>
          </div>
          <p>
            But the average surface temperature is about +15 °C (288 K). The 33 °C difference is the
            <strong> greenhouse effect</strong>, and it is natural: without it there would be no liquid oceans
            and very probably no life.
          </p>

          <h2>How the greenhouse effect works</h2>
          <p>
            The main gases of the air, nitrogen and oxygen, are transparent to both sunlight and infrared.
            Molecules with three or more atoms — water vapour, carbon dioxide, methane, nitrous oxide and
            ozone — can be set vibrating by infrared light, and so absorb it at particular wavelengths and
            emit it again in every direction. Sunlight passes through them largely unhindered; the planet&rsquo;s
            outgoing infrared does not. Part of the energy they absorb is radiated back down, so the surface
            receives sunshine <em>and</em> infrared from the sky, and must be warmer to get rid of it all.
          </p>
          <p>
            The simplest model is a single layer of atmosphere, transparent to sunlight, that absorbs a
            fraction ε of the infrared from the surface. Balancing the energy of the layer and the surface
            gives
          </p>
          <div className="formula">
            Tₛ = Tₑ × [2 ÷ (2 − ε)]^¼
            <span className="note">ε = 0 gives Tₛ = Tₑ; ε = 0.78 gives about 288 K, Earth&rsquo;s actual average</span>
          </div>
          <p>
            A more faithful picture: Earth radiates to space not from the ground but, on average, from a
            height of about 5–6 km, where the air is about 255 K. Adding greenhouse gas makes the air more
            opaque, so the level from which infrared escapes moves higher, where it is colder and radiates
            less. The planet then sends out less than it absorbs, and warms until the new, higher emission
            level is back at 255 K — which, with the lapse rate of 6.5 °C/km unchanged, means a warmer surface.
          </p>

          <h2>The budget in detail</h2>
          <table>
            <thead>
              <tr>
                <th>Flow (global average)</th>
                <th>W/m²</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Sunlight arriving at the top of the atmosphere</td><td>340</td></tr>
              <tr><td>Reflected back to space (clouds, surface, air)</td><td>100</td></tr>
              <tr><td>Absorbed by the atmosphere / by the surface</td><td>80 / 160</td></tr>
              <tr><td>Infrared emitted by the surface</td><td>about 398</td></tr>
              <tr><td>Infrared from the atmosphere back down to the surface</td><td>about 342</td></tr>
              <tr><td>Heat carried up by evaporation / by warm air</td><td>about 82 / 20</td></tr>
              <tr><td>Infrared leaving to space</td><td>about 239</td></tr>
            </tbody>
          </table>
          <p>
            In and out nearly balance, but not quite: satellites and the rising heat content of the oceans
            show Earth currently absorbing about 1 W/m² more than it emits. That imbalance is the
            planet warming.
          </p>
          <div className="callout note">
            <span className="co-title">Water vapour: the biggest greenhouse gas, but not the control knob</span>
            <p>
              Water vapour contributes the largest share of the natural greenhouse effect. But its amount is
              set by temperature (lesson 1.1): excess vapour rains out within days. CO₂ stays in the
              atmosphere for centuries, so it sets the temperature, and the water vapour follows and
              amplifies the change — the water-vapour feedback of lesson 6.3.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "A One-Layer Planet",
        intro: (
          <>
            <p>
              A planet with a surface and a single layer of atmosphere. Set the albedo (how much sunlight it
              reflects), the greenhouse strength ε (how much of the surface&rsquo;s infrared the layer
              absorbs) and the sunlight. The arrows show the energy flows in W/m²; the planet warms or cools
              until what leaves to space equals what is absorbed, with a heat capacity that makes the
              adjustment take a few simulated decades. A single layer is the simplest model that shows the
              greenhouse effect; it cannot reproduce everything (it tops out at about 303 K, while Venus&rsquo;s
              thick atmosphere reaches 737 K).
            </p>
            <ul>
              <li>Set ε = 0. What temperature does a bare Earth reach?</li>
              <li>Find the ε that gives today&rsquo;s 15 °C. Then raise it by 0.02. How much does the planet warm?</li>
              <li>Raise the albedo to 0.6, as if Earth were covered in ice. What happens?</li>
              <li>While it adjusts, watch the outgoing infrared: is the planet gaining or losing energy?</li>
            </ul>
          </>
        ),
        Component: OneLayerPlanetLab,
      },
      problems: [
        {
          prompt: "The solar constant is 1361 W/m² and Earth's albedo is 0.30. How much sunlight does Earth absorb, averaged over its whole surface, in W/m²?",
          answer: 238.2,
          unit: "W/m²",
          tolerancePct: 2,
          hint: "S₀ × (1 − α) ÷ 4.",
          explain: "1361 × 0.70 ÷ 4 = 238.2 W/m². The factor 4 is the ratio of a sphere's surface to the disc it presents to the Sun.",
        },
        {
          prompt: "What temperature, in kelvin, must a perfect emitter have to radiate 238.2 W/m²? Use σ = 5.67 × 10⁻⁸ W/(m²·K⁴).",
          answer: 254.6,
          unit: "K",
          tolerancePct: 1,
          hint: "T = (238.2 ÷ σ)^¼. Take the square root twice.",
          explain: "238.2 ÷ 5.67 × 10⁻⁸ = 4.20 × 10⁹, whose fourth root is 254.6 K, or about −18.6 °C. That is Earth seen from space.",
        },
        {
          prompt: "In the one-layer model, Tₛ = Tₑ × [2 ÷ (2 − ε)]^¼. With Tₑ = 255 K and ε = 0.78, what is the surface temperature in kelvin?",
          answer: 288.6,
          unit: "K",
          tolerancePct: 1,
          hint: "2 ÷ (2 − 0.78) = 1.639; take its fourth root and multiply by 255.",
          explain: "1.639^¼ = 1.1316, and 255 × 1.1316 ≈ 288.6 K, about 15 °C — Earth's average surface temperature.",
        },
      ],
      quiz: [
        {
          q: "Why does Earth's average absorbed sunlight involve dividing the solar constant by 4?",
          choices: [
            "Because only a quarter of sunlight is visible",
            "Because sunlight falls on a disc but is spread over a sphere with four times the disc's area",
            "Because the Sun shines for only a quarter of the day",
            "Because the atmosphere absorbs three quarters",
          ],
          answer: 1,
          explain:
            "Earth intercepts sunlight with its cross-section, πR², but has a surface of 4πR² to spread it over, day and night.",
        },
        {
          q: "Without any greenhouse effect, Earth's average temperature would be about…",
          choices: ["+15 °C", "0 °C", "−18 °C", "−100 °C"],
          answer: 2,
          explain:
            "Balancing absorbed sunlight with σT⁴ gives about 255 K, −18 °C. The natural greenhouse effect makes the difference to +15 °C.",
        },
        {
          q: "Why are nitrogen and oxygen not greenhouse gases?",
          choices: [
            "Their two-atom molecules hardly absorb thermal infrared, so it passes through them",
            "They are too rare in the atmosphere",
            "They absorb sunlight instead",
            "They are only found near the ground",
          ],
          answer: 0,
          explain:
            "Absorbing infrared requires molecular vibrations that change the molecule's charge distribution. Molecules like H₂O, CO₂ and CH₄ have them; N₂ and O₂ do not.",
        },
        {
          q: "Adding CO₂ raises the height from which Earth radiates to space. Why does that warm the surface?",
          choices: [
            "Higher air is closer to the Sun",
            "CO₂ reflects sunlight downward",
            "CO₂ produces heat chemically",
            "The higher level is colder and radiates less, so the planet absorbs more than it emits until it warms",
          ],
          answer: 3,
          explain:
            "With less infrared escaping, the budget runs a surplus. The whole troposphere warms until the new emission level radiates as much as is absorbed.",
        },
        {
          q: "Water vapour is the largest contributor to the natural greenhouse effect. Why is CO₂ still called the 'control knob'?",
          choices: [
            "CO₂ is a stronger absorber per molecule than everything else",
            "Water vapour's amount is set by temperature and rains out in days, while CO₂ lasts for centuries and sets the temperature",
            "There is more CO₂ than water vapour",
            "Water vapour does not absorb infrared",
          ],
          answer: 1,
          explain:
            "Water vapour responds to temperature and amplifies changes. Long-lived gases like CO₂ decide where the temperature goes.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "climate-zones-and-oceans",
      unitId: "u6",
      title: "Climate Zones and the Oceans",
      subtitle:
        "Latitude, the sea, mountains and prevailing winds decide whether a place gets mild drizzle all year or scorching summers and bitter winters. The oceans carry heat around the globe — and sometimes slosh, as in El Niño.",
      buildsOn: ["energy-balance", "global-circulation"],
      seeAlso: [
        {
          course: "strata",
          slug: "glaciers-and-ice-ages",
          label: { en: "Strata: ice ages and how climate shaped the land", de: "Strata: Eiszeiten und wie das Klima das Land formte" },
        },
      ],
      Theory: () => (
        <>
          <h2>Weather versus climate</h2>
          <p>
            Weather is what happens on a given day. <strong>Climate</strong> is the statistics of weather
            over a long period, by convention 30 years: the averages, the typical ranges, and how often the
            extremes occur. &ldquo;Climate is what you expect, weather is what you get.&rdquo; A cold week says
            nothing about climate; thirty years of temperatures do.
          </p>
          <p>
            The classic way to show a place&rsquo;s climate is a <strong>climate graph</strong>: the mean
            temperature of each month as a line and the mean precipitation of each month as bars. Around 1900 the
            Russian-born German climatologist Wladimir Köppen used such data to sort the world into five main groups, still
            in use: <strong>A</strong> tropical (every month above 18 °C), <strong>B</strong> dry (more
            evaporation than rain), <strong>C</strong> temperate (mild winters), <strong>D</strong> continental
            (cold winters), <strong>E</strong> polar (even the warmest month below 10 °C).
          </p>

          <h2>What sets a climate</h2>
          <ul>
            <li>
              <strong>Latitude</strong> sets the sunshine and the length of the seasons (lesson 0.2), and puts
              a place in one of the wind belts of lesson 2.3: wet under the ITCZ, dry under the subtropical
              highs, changeable in the westerlies.
            </li>
            <li>
              <strong>Distance from the sea</strong> sets the range. Water warms and cools slowly, so coastal
              places have mild winters and cool summers (a <em>maritime</em> climate) while continental
              interiors swing wildly. Brest in Brittany has an annual range of only about 10 °C between its
              coldest and warmest months; Berlin about 19 °C; Yakutsk in eastern Siberia, at about the latitude of
              the Shetland Islands, nearly 60 °C, from −39 °C in January to +19 °C in July.
            </li>
            <li>
              <strong>Prevailing wind</strong> decides whether the sea&rsquo;s influence comes ashore. Western
              Europe gets the Atlantic on the westerlies; the east coasts of continents at the same latitude
              get air from the land and are far more continental.
            </li>
            <li><strong>Height</strong>: about 6.5 °C colder for every kilometre up (lesson 0.1).</li>
            <li>
              <strong>Mountains</strong> wring rain out of air on their windward side and leave a dry
              <em> rain shadow</em> beyond — with the föhn of the Cloud Atlas as the warm, dry wind coming down.
            </li>
          </ul>

          <h2>The oceans as heat conveyors</h2>
          <p>
            The oceans store far more heat than the air — the top 3 m of the sea hold as much as the whole
            atmosphere — and their currents carry it across the globe. Wind-driven gyres circle each ocean
            basin: warm currents flow poleward along the western edges of the oceans (the Gulf Stream, the
            Kuroshio), cold ones equatorward along the eastern edges (the Canary, the Humboldt off Peru, the
            Benguela off south-west Africa). Beneath them, cold, salty water sinks in the North Atlantic and
            around Antarctica and spreads through the deep ocean in a slow overturning circulation that takes
            centuries to complete.
          </p>
          <p>
            The Gulf Stream and its extension, the North Atlantic Drift, together with the westerlies that
            bring the ocean&rsquo;s warmth ashore, make north-west Europe far milder than eastern Canada at the
            same latitude: Bergen&rsquo;s harbour stays ice-free while the Labrador coast freezes. Cold
            currents do the opposite: they cool the air above them from below, making it stable, so coasts
            beside them are foggy but extremely dry — the Atacama and the Namib are coastal deserts.
          </p>

          <h2>El Niño: the ocean sloshes</h2>
          <p>
            Normally the trade winds push warm surface water west across the tropical Pacific, piling it up
            near Indonesia, where it feeds heavy rain, while cold water wells up off Peru. Every two to seven
            years the trades weaken, the warm water sloshes back east, and the rain follows it: an
            <strong> El Niño</strong>. It brings floods to coastal Peru and Ecuador, drought to Indonesia and
            eastern Australia, and shifts weather patterns as far away as North America. Because the
            tropical Pacific releases extra heat to the air, the global average temperature typically rises
            by around 0.1–0.2 °C in the year after a strong El Niño. The opposite phase, with stronger trades
            and a colder eastern Pacific, is <strong>La Niña</strong>. Together they form the El Niño–Southern
            Oscillation (ENSO), the largest year-to-year swing in Earth&rsquo;s climate, and it can be forecast
            several months ahead.
          </p>
        </>
      ),
      lab: {
        title: "Place a Town",
        intro: (
          <>
            <p>
              Put a town somewhere on an imaginary continent: choose its latitude (south of the equator works
              too), its distance from the western coast, whether the prevailing wind blows in from the sea or
              out from the land, its height, and the ocean current along the coast. The climate graph shows
              its monthly temperatures and rainfall, with the Köppen group. The model is a set of simple rules
              distilled from real climate data — the right shape and roughly the right size, not an
              atlas. The presets are modelled on real towns.
            </p>
            <ul>
              <li>Start with the Brest-like coast, then move the same town 2000 km inland. What happens to the range?</li>
              <li>Put a town at 25° beside a cold current. Why is it a desert?</li>
              <li>Move a town from 50° N to 50° S. Which month is warmest now?</li>
              <li>Raise a tropical town to 2500 m. Which climate group does it fall into?</li>
            </ul>
          </>
        ),
        Component: ClimateGraphLab,
      },
      quiz: [
        {
          q: "What is the difference between weather and climate?",
          choices: [
            "Weather is about temperature, climate about rain",
            "Climate is the long-term statistics of weather, usually over 30 years",
            "Climate is the weather forecast for next year",
            "There is no difference",
          ],
          answer: 1,
          explain: "Weather is a single day; climate is the averages, ranges and extremes over decades.",
        },
        {
          q: "Why does Yakutsk in Siberia have an annual temperature range of nearly 60 °C, while Brest on the Atlantic coast has only about 10 °C?",
          choices: [
            "Yakutsk is much higher",
            "Brest is closer to the equator",
            "Yakutsk lies deep in a continent far from the moderating sea, while Brest gets Atlantic air on the westerlies",
            "Siberia has a different Sun angle",
          ],
          answer: 2,
          explain:
            "Land heats and cools quickly; water slowly. Far from the sea, and with winds off the land, winters become bitter and summers hot.",
        },
        {
          q: "Why are the Atacama and Namib deserts right on the coast?",
          choices: [
            "Cold ocean currents cool the air from below, making it stable so rain clouds cannot form",
            "They lie under the ITCZ",
            "The sea there is too salty to evaporate",
            "They are in the rain shadow of the ocean",
          ],
          answer: 0,
          explain:
            "The Humboldt and Benguela currents chill the lowest air. Cool air under warm air is stable: fog, but almost no rain.",
        },
        {
          q: "What happens during an El Niño?",
          choices: [
            "The trade winds strengthen and Peru gets colder",
            "The Gulf Stream stops",
            "Monsoon rains move to Europe",
            "The trade winds weaken and warm water spreads east across the tropical Pacific, shifting the rain belts",
          ],
          answer: 3,
          explain:
            "With weaker trades, the warm pool sloshes east: rain moves to the central and eastern Pacific, Indonesia and Australia dry out, and global temperature gets a temporary boost.",
        },
        {
          q: "In Köppen's classification, what does a 'C' climate mean?",
          choices: ["Polar", "Temperate, with mild winters", "Continental, with cold winters", "Dry"],
          answer: 1,
          explain: "C climates have mild winters (the coldest month above about −3 °C or 0 °C, depending on the convention). Germany is mostly C, with the east drifting towards D.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "climate-change",
      unitId: "u6",
      title: "Climate Change: Evidence, Cause and Projections",
      subtitle:
        "CO₂ in the air has risen by half since 1850 and the planet has warmed by more than 1.2 °C. How that is measured, how we know the cause, what feedbacks do, and what projections can and cannot tell us.",
      buildsOn: ["energy-balance", "forecast-models"],
      Theory: () => (
        <>
          <h2>What has been measured</h2>
          <p>
            <strong>Carbon dioxide.</strong> Continuous measurements at Mauna Loa in Hawaii began in 1958 at
            about 315 parts per million (ppm). The annual mean passed 420 ppm in 2023 and is still climbing by
            2–3 ppm a year. Air bubbles trapped in Antarctic ice show that for at least 800,000 years before
            industrialisation, CO₂ swung between about 180 ppm in ice ages and 300 ppm in warm periods; in 1850
            it stood at about 280 ppm. Today&rsquo;s level is about 50 % higher.
          </p>
          <p>
            <strong>Temperature.</strong> Thousands of weather stations, ships and buoys, assembled
            independently by several research groups, show the global average surface temperature in the
            decade 2015–2024 about 1.2–1.3 °C above the 1850–1900 average. 2024 was, on the
            World Meteorological Organization&rsquo;s estimate of about 1.55 °C, the first calendar year more
            than 1.5 °C above it. Each of the last four decades has been warmer than any decade before it.
          </p>
          <p>
            <strong>Everything else agrees.</strong> The oceans hold most of the extra heat and their heat
            content rises year after year; global sea level rose about 20 cm between 1901 and 2018 and is now
            rising by around 4 mm a year as water expands and ice melts; mountain glaciers are retreating almost
            everywhere; Arctic sea ice in late summer covers far less than in the 1980s.
          </p>

          <h2>How we know the cause</h2>
          <ul>
            <li>
              <strong>The physics is old and measured.</strong> John Tyndall showed in 1859 that CO₂ and water
              vapour absorb infrared; Svante Arrhenius calculated in 1896 that doubling CO₂ would warm the
              planet by several degrees. Satellites now measure the outgoing infrared dimming at exactly CO₂&rsquo;s
              absorption wavelengths, and instruments on the ground measure the extra infrared coming down.
            </li>
            <li>
              <strong>The extra CO₂ is ours.</strong> Burning fossil fuels and clearing forests releases about
              40 billion tonnes of CO₂ a year, roughly twice what is needed to explain the observed rise; the
              ocean and land plants take up the rest. Fossil carbon carries a distinctive isotope signature
              (less carbon-13, no carbon-14) that is showing up in the atmosphere, and the oxygen content of the
              air is falling as the carbon burns.
            </li>
            <li>
              <strong>The fingerprints fit greenhouse warming, not the alternatives.</strong> The Sun&rsquo;s
              output, measured from space since 1978, has not risen. The lower atmosphere is warming while the
              stratosphere cools — the pattern expected from more greenhouse gas, the opposite of what a brighter
              Sun would do. Nights are warming faster than days.
            </li>
            <li>
              <strong>Models with only natural causes cannot reproduce it.</strong> Climate models run with
              solar and volcanic changes alone miss the warming since the 1950s; with human emissions included
              they match it.
            </li>
          </ul>
          <p>
            The Intergovernmental Panel on Climate Change (IPCC), which assesses the published research, stated
            in 2021 that it is <em>unequivocal</em> that human influence has warmed the atmosphere, ocean and
            land, and that the best estimate of human-caused warming equals essentially all of the observed
            warming.
          </p>

          <h2>Forcing and feedbacks</h2>
          <p>
            A change that pushes the energy budget out of balance is a <strong>radiative forcing</strong>,
            measured in W/m². For CO₂ it grows with the logarithm of the concentration:
          </p>
          <div className="formula">
            ΔF ≈ 5.35 × ln(C ÷ C₀) W/m²
            <span className="note">doubling CO₂ gives about 3.7–3.9 W/m²; from 280 to 420 ppm about 2.2 W/m²</span>
          </div>
          <p>
            On its own, that forcing would warm the planet by a little over 1 °C per doubling. But the
            climate system answers with <strong>feedbacks</strong>:
          </p>
          <ul>
            <li><strong>Water vapour</strong> (amplifying, strong): warmer air holds about 7 % more vapour per °C, a greenhouse gas in its own right.</li>
            <li><strong>Ice and snow</strong> (amplifying): melting exposes darker sea and land, lowering the albedo.</li>
            <li><strong>Clouds</strong> (most likely amplifying overall, and the largest source of uncertainty).</li>
            <li><strong>Lapse rate</strong> (damping): the upper troposphere warms more than the surface and radiates more.</li>
            <li><strong>Planck response</strong> (the basic damping): a warmer planet radiates more, σT⁴.</li>
          </ul>
          <p>
            The net result is summed up in the <strong>equilibrium climate sensitivity</strong>, the eventual
            warming for a doubling of CO₂. The IPCC&rsquo;s 2021 assessment gives a best estimate of 3 °C, likely
            between 2.5 and 4 °C, and very likely between 2 and 5 °C. The range is narrower than in earlier
            reports, but not zero, mostly because of clouds.
          </p>

          <h2>Emissions add up</h2>
          <p>
            A useful finding: global warming rises almost in proportion to the <strong>total</strong> CO₂
            emitted since industrialisation, about 0.45 °C per 1000 billion tonnes of CO₂ (likely
            0.27–0.63 °C). It follows that warming stops rising, roughly, when net CO₂ emissions reach zero —
            and that every tonne emitted before then adds to the final level.
          </p>

          <h2>What projections say — and what they do not</h2>
          <table>
            <thead>
              <tr>
                <th>Emissions scenario (IPCC 2021)</th>
                <th>Warming 2081–2100 vs. 1850–1900: best estimate (very likely range)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>very low: net zero CO₂ around 2050</td><td>1.4 °C (1.0–1.8)</td></tr>
              <tr><td>low: net zero CO₂ around 2075</td><td>1.8 °C (1.3–2.4)</td></tr>
              <tr><td>intermediate: emissions near today&rsquo;s until mid-century</td><td>2.7 °C (2.1–3.5)</td></tr>
              <tr><td>high: emissions doubling by 2100</td><td>3.6 °C (2.8–4.6)</td></tr>
              <tr><td>very high</td><td>4.4 °C (3.3–5.7)</td></tr>
            </tbody>
          </table>
          <p>
            Projections are not forecasts of what will happen: they are &ldquo;if–then&rdquo; statements. Which
            row applies depends on emissions, which depend on human choices no physical model can predict. The
            ranges within each row come from what remains uncertain in the physics, above all climate
            sensitivity. Projections are more confident for global temperature than for regional rainfall, more
            confident about heat extremes than about storms, and cannot rule out low-probability, high-impact
            changes such as an abrupt weakening of the Atlantic overturning circulation. Some changes are slow to
            reverse: sea level will keep rising for centuries even after temperatures stabilise.
          </p>
          <div className="callout note">
            <span className="co-title">Climate change and weather</span>
            <p>
              No single weather event is &ldquo;caused&rdquo; by climate change, but attribution studies
              compare how likely an event is in today&rsquo;s climate with how likely it would have been without
              human warming. For heatwaves the shift is large and well established; for heavy rainfall it is
              clear in many regions, consistent with the 7 % more water vapour per degree; for other events,
              such as tornadoes, the evidence is still weak. That is the same honest reasoning about
              probabilities as in lesson 5.3.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "From Emissions to Warming",
        intro: (
          <>
            <p>
              Choose a path for global CO₂ emissions from 2025 to 2100 — when they peak, and when, if ever,
              they reach net zero — and follow it through three linked steps. A simple carbon box model turns
              emissions into CO₂ concentration (part of each year&rsquo;s emissions stays in the air, while the
              ocean and land take up a share of the excess); the logarithmic formula turns concentration into
              CO₂ forcing; and the proportionality between total emissions and warming gives the temperature,
              with its likely range shaded. It leaves out methane and other gases and the slow, centuries-long
              responses; it is tuned to reproduce today&rsquo;s values roughly, not to replace the IPCC models.
            </p>
            <ul>
              <li>Keep emissions flat at today&rsquo;s level. Where is the temperature in 2100?</li>
              <li>Reach net zero in 2050. What happens to the warming after that year?</li>
              <li>Compare net zero in 2050 and in 2080. How much extra warming do the 30 years cost?</li>
              <li>Watch the CO₂ concentration after net zero. Why does it fall slowly while the temperature stays put?</li>
            </ul>
          </>
        ),
        Component: EmissionsLab,
      },
      problems: [
        {
          prompt: "Using ΔF = 5.35 × ln(C ÷ C₀), what is the radiative forcing from raising CO₂ from 280 to 420 ppm, in W/m²?",
          answer: 2.17,
          unit: "W/m²",
          tolerancePct: 2,
          hint: "420 ÷ 280 = 1.5; ln 1.5 ≈ 0.405.",
          explain: "5.35 × ln(1.5) = 5.35 × 0.405 ≈ 2.17 W/m². Other gases and aerosols add and subtract further forcing.",
        },
        {
          prompt:
            "A doubling of CO₂ gives a forcing of 3.7 W/m². With a climate sensitivity parameter of 0.8 °C per W/m², what is the eventual warming, in °C?",
          answer: 2.96,
          unit: "°C",
          tolerancePct: 3,
          hint: "ΔT = λ × ΔF.",
          explain: "0.8 × 3.7 = 2.96 °C — the IPCC's best-estimate equilibrium climate sensitivity of about 3 °C.",
        },
        {
          prompt:
            "Warming rises by about 0.45 °C per 1000 billion tonnes of CO₂ emitted. How much additional warming would 25 more years at 40 billion tonnes per year cause, in °C?",
          answer: 0.45,
          unit: "°C",
          tolerancePct: 2,
          hint: "25 × 40 = 1000 billion tonnes.",
          explain: "25 years × 40 Gt = 1000 Gt of CO₂, which adds about 0.45 °C (likely 0.27–0.63 °C) on top of today's warming.",
        },
      ],
      quiz: [
        {
          q: "How do scientists know that the CO₂ added to the atmosphere comes mainly from burning fossil fuels?",
          choices: [
            "From satellite photographs of factories",
            "The atmosphere's carbon isotope signature is shifting towards that of fossil carbon, and the air's oxygen is falling as carbon burns",
            "Volcanoes have become less active",
            "CO₂ is only found over cities",
          ],
          answer: 1,
          explain:
            "Fossil carbon is depleted in carbon-13 and has no carbon-14; the atmosphere is changing in exactly that direction, and the decline in O₂ matches combustion.",
        },
        {
          q: "Which observation argues against the Sun as the cause of recent warming?",
          choices: [
            "The oceans are warming",
            "Glaciers are melting",
            "The stratosphere is cooling while the lower atmosphere warms",
            "Summers are warmer than winters",
          ],
          answer: 2,
          explain:
            "A brighter Sun would warm the whole atmosphere. More greenhouse gas warms below and cools the stratosphere — which is what is observed. Measured solar output has also not risen since 1978.",
        },
        {
          q: "Why is water vapour an amplifying feedback?",
          choices: [
            "Warmer air holds more water vapour, itself a greenhouse gas, which adds to the warming",
            "Water vapour reflects sunlight",
            "Water vapour reduces CO₂",
            "Clouds always cool the planet",
          ],
          answer: 0,
          explain: "About 7 % more vapour per °C of warming roughly doubles the direct effect of CO₂ on its own.",
        },
        {
          q: "The IPCC's best estimate of equilibrium climate sensitivity (warming for doubled CO₂) is…",
          choices: ["about 0.5 °C", "about 1 °C", "about 8 °C", "about 3 °C, likely 2.5–4 °C"],
          answer: 3,
          explain: "The 2021 assessment: best estimate 3 °C, likely 2.5–4 °C, very likely 2–5 °C. Clouds are the main source of the remaining uncertainty.",
        },
        {
          q: "What is a climate projection?",
          choices: [
            "A prediction of the weather on a particular day in 2080",
            "An 'if–then' statement: the climate that follows if emissions follow a given path",
            "A guess with no physical basis",
            "The same as a seasonal forecast",
          ],
          answer: 1,
          explain:
            "Projections are conditional on emissions scenarios, which depend on human choices. The spread within a scenario reflects uncertainty in the physics.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "forecast-challenge",
      unitId: "u6",
      title: "Capstone: The Forecast Challenge",
      subtitle:
        "Ten days of forecasting tomorrow from your own observations, before looking at anyone else's — then an honest score against what happened, against 'same as today' and against the professionals.",
      buildsOn: ["reading-forecasts", "weather-station"],
      Theory: () => (
        <>
          <h2>The challenge</h2>
          <p>
            For ten days, every evening at the same time, forecast two things for tomorrow at your home: the
            <strong> maximum temperature</strong> and whether there will be <strong>rain</strong> (at least
            0.2 mm in your gauge), as a probability. Make the forecast from your own observations and
            reasoning first and write it down. Only then look at the official forecast and note it too. The
            next evening, read your instruments and record what happened. At the end, score all three
            forecasters: you, persistence and the professionals.
          </p>

          <h2>Your toolkit</h2>
          <ul>
            <li><strong>Persistence</strong> as a starting point: tomorrow&rsquo;s maximum is often close to today&rsquo;s.</li>
            <li>
              <strong>The barometer</strong> (lesson 3.1): a fall of several hPa since the morning suggests an
              approaching low or front — raise the rain probability; a steady rise suggests fair weather.
            </li>
            <li>
              <strong>The sky</strong>: thickening cirrus and a halo in the west point to a warm front within a
              day; towering cumulus by late morning to afternoon showers; a clear evening with a small dew-point
              spread to fog and a cool start.
            </li>
            <li>
              <strong>The wind</strong>: a shift to the west or north-west behind a cold front brings cooler air
              (in the southern hemisphere the cool change comes from the south-west or south); a south-easterly
              in summer in Central Europe often brings warmer, drier air.
            </li>
            <li>
              <strong>Clouds at night</strong>: a clear night lets the ground cool fast; a cloudy night stays mild.
              Morning cloud or fog that is slow to clear holds the maximum down.
            </li>
            <li><strong>Climatology</strong>: for your town and month, what are the average maximum and the usual chance of rain?</li>
          </ul>

          <h2>Scoring</h2>
          <p>
            For temperature, compute each forecaster&rsquo;s <strong>mean absolute error</strong>: the average of
            the misses, ignoring sign. Then your skill against persistence:
          </p>
          <div className="formula">
            skill = 1 − MAE(you) ÷ MAE(persistence)
            <span className="note">above 0 you beat &ldquo;same as today&rdquo;; the official forecast typically scores around 0.4–0.6</span>
          </div>
          <p>
            For rain, compute your Brier score (lesson 5.3) over the ten days, and the Brier score of a
            persistence forecaster who says 100 % if it rained today and 0 % if not. With only ten days the
            scores are noisy, so judge them in that light — and look at the days you missed: what did the sky,
            the barometer or the wind say that you overlooked?
          </p>
          <div className="callout warn">
            <span className="co-title">Observe safely</span>
            <p>
              This challenge never requires you to be outside in bad weather. Read instruments before or after
              a storm, never during one; wait 30 minutes after the last thunder. Do not travel to watch severe
              weather. And never look directly at the Sun.
            </p>
          </div>
          <p>
            Finish with a short report: your three scores, your best and worst forecast and why, and one thing
            the professionals clearly knew that you could not see from your garden. That gap is the whole
            observing system and the models of unit 5, working on your behalf every day.
          </p>
        </>
      ),
      lab: {
        title: "Score Sheet Practice",
        intro: (
          <>
            <p>
              Practise the scoring on a sample of ten days. The actual maximum temperatures and rain, and an
              official forecast, are filled in; persistence is worked out automatically from the day before.
              Pick a day and enter your own forecast for it with the sliders. The chart shows each
              forecaster&rsquo;s error day by day, and the meters give the mean absolute errors and your skill
              against persistence.
            </p>
            <ul>
              <li>Leave your forecasts equal to persistence. What is your skill?</li>
              <li>Day 4 followed a cold front. What should a forecaster who saw the barometer rise and the wind veer have said?</li>
              <li>Can you beat the official forecast over all ten days?</li>
            </ul>
          </>
        ),
        Component: ScoreSheetLab,
      },
      checklist: [
        { id: "climatology", text: "Look up the average maximum temperature and the usual number of rain days for your town in the month of the challenge." },
        { id: "routine", text: "Choose a fixed evening time and keep to it for all ten days, reading your thermometer, rain gauge and barometer and noting sky and wind." },
        { id: "own-forecast", text: "Each evening, write tomorrow's maximum temperature and your probability of rain, with one line of reasoning, before looking at any forecast." },
        { id: "official", text: "After writing your own, note the official forecast for your town (for example from the national weather service) for the same day." },
        { id: "verify", text: "Record the actual maximum temperature and whether at least 0.2 mm of rain fell, for all ten days." },
        { id: "safety", text: "Take no readings during thunderstorms, wait 30 minutes after the last thunder, travel nowhere to watch severe weather, and never look at the Sun." },
        { id: "scores", text: "Compute the mean absolute temperature error of you, persistence and the official forecast, and your skill against persistence." },
        { id: "rain-score", text: "Compute the Brier score of your rain probabilities and of the persistence forecast." },
        { id: "report", text: "Write a short report: the scores, your best and worst forecasts and why, and what the professionals knew that you could not see." },
      ],
    },
  ],
};

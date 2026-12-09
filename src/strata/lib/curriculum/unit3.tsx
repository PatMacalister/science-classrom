import type { UnitModule } from "./types";
import { EpicentreLab, FieldKeyLab, PlateLab, VolcanoLab } from "@/strata/components/labs/labs-unit3";

export const unit3: UnitModule = {
  unit: {
    id: "u3",
    num: 3,
    title: "A Restless Crust",
    blurb:
      "The ground under you is moving, about as fast as your fingernails grow. Learn how plates drive earthquakes and volcanoes, locate an earthquake from three seismograms — then go outside and hunt for rocks of your own.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "plate-tectonics",
      unitId: "u3",
      title: "Plate Tectonics: The Moving Surface",
      subtitle:
        "South America and Africa fit together like torn paper. It took fifty years, a war-time sonar and a magnetic barcode on the sea floor to prove why.",
      buildsOn: ["earth-layers", "the-rock-cycle"],
      Theory: () => (
        <>
          <h2>Continental drift</h2>
          <p>
            In 1912 the German meteorologist Alfred Wegener proposed that the continents had once
            been joined in a single supercontinent, which he later called <em>Pangaea</em>, and had
            since drifted apart. His evidence was good:
          </p>
          <ul>
            <li>the coastlines of South America and Africa fit — even better if you match the edges of the continental shelves;</li>
            <li>identical fossils, such as the small freshwater reptile <em>Mesosaurus</em>, appear on both sides of the South Atlantic, which it could never have swum;</li>
            <li>mountain belts and rock types line up across oceans, like lines of print across a torn page;</li>
            <li>traces of ancient glaciers are found in today’s tropics — India, Africa, South America — which only makes sense if those lands were once near the South Pole.</li>
          </ul>
          <p>
            Most geologists rejected the idea for decades. The objection was not the evidence but
            the mechanism: Wegener could not explain what force could plough continents through
            solid ocean floor.
          </p>

          <h2>The evidence from the sea floor</h2>
          <p>
            The answer came from the ocean. After the Second World War, echo sounders mapped the
            sea floor in detail. Marie Tharp, plotting the soundings with Bruce Heezen, found a
            valley running down the crest of the Mid-Atlantic Ridge — a rift, where the sea floor
            was being pulled apart. Then magnetometers towed behind ships found stripes of
            alternately normal and reversed magnetism on the sea floor, running parallel to the
            ridges and mirror-symmetric on either side. In 1963 Fred Vine and Drummond Matthews
            explained them: new basalt forms at the ridge, records the direction of Earth’s
            magnetic field as it cools, and moves away to both sides. Every reversal of the field
            adds a new stripe — a barcode that is written at the ridge and carried outward.
          </p>
          <p>
            Drilling confirmed the prediction: the sea floor is youngest at the ridges and older
            with distance from them. Nowhere is it older than about 200 million years — compared
            with 4 billion years for the oldest continental rocks. Old ocean floor must be
            disappearing somewhere.
          </p>

          <h2>Plates and their boundaries</h2>
          <p>
            Earth’s outer shell, the rigid <strong>lithosphere</strong> (crust plus the uppermost
            mantle, roughly 100 km thick), is broken into about fifteen large plates and many
            smaller ones. They glide over the hotter, slowly flowing <strong>asthenosphere</strong>{" "}
            at 2 to 10 centimetres a year. Almost all the action happens where plates meet:
          </p>
          <table>
            <thead>
              <tr>
                <th>boundary</th>
                <th>motion</th>
                <th>what forms</th>
                <th>example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>divergent</td>
                <td>apart</td>
                <td>mid-ocean ridge; on land, a rift valley</td>
                <td>Mid-Atlantic Ridge, Iceland; East African Rift</td>
              </tr>
              <tr>
                <td>convergent: subduction</td>
                <td>together; ocean floor sinks</td>
                <td>deep trench, volcanic arc, deep earthquakes</td>
                <td>Andes, Japan</td>
              </tr>
              <tr>
                <td>convergent: collision</td>
                <td>together; two continents</td>
                <td>high mountains, thick crust</td>
                <td>Himalaya, Alps</td>
              </tr>
              <tr>
                <td>transform</td>
                <td>sliding past</td>
                <td>strike-slip fault, shallow earthquakes</td>
                <td>San Andreas Fault</td>
              </tr>
            </tbody>
          </table>
          <p>
            In a <strong>subduction zone</strong> the denser plate — always an oceanic one — bends
            down and sinks into the mantle. That is where old ocean floor goes. Continental crust
            is too light to sink far, so when two continents meet, neither subducts: they crumple
            and stack up into mountains. India has been ramming into Asia for about 50 million
            years, and the Himalaya are still rising.
          </p>

          <h2>What drives the plates</h2>
          <p>
            Plates are the cold top of a convecting mantle. The biggest single force is{" "}
            <strong>slab pull</strong>: old ocean lithosphere is colder and denser than the mantle
            beneath, so where it sinks at a subduction zone it drags the rest of the plate after
            it. The fastest plates, like the Pacific plate, are the ones with long subducting
            edges. The elevated ridges add a smaller <em>ridge push</em>.
          </p>
          <div className="callout note">
            <span className="co-title">Hotspots: a conveyor-belt record</span>
            <p>
              Some volcanoes sit far from any boundary, above a plume of hot mantle. As the plate
              moves over the plume, a chain of volcanoes forms, each older than the next. In
              Hawaiʻi nearly all the activity is on the Big Island; the islands to the north-west are steadily
              older — Kauaʻi about 5 million years — and the chain continues under water for
              thousands of kilometres. Divide distance by age and you have the plate’s speed.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Where Plates Meet",
        intro: (
          <>
            <p>Two plates in cross-section. Choose what each is made of and how they move; the lab draws the boundary that results. (Schematic and not to scale: real plates are a hundred kilometres thick and thousands wide.)</p>
            <ul>
              <li>Push ocean floor into a continent. Where are the trench, the volcanoes and the deepest earthquakes?</li>
              <li>Now push two continents together. Why are there no volcanoes this time?</li>
              <li>Pull two oceanic plates apart and watch the stripes. Then try sliding the plates past each other — what happens to the stream?</li>
            </ul>
          </>
        ),
        Component: PlateLab,
      },
      problems: [
        {
          prompt: "The Atlantic Ocean widens by about 2.5 cm per year. By how many kilometres does it widen in one million years?",
          answer: 25,
          unit: "km",
          hint: "1 km = 100,000 cm.",
          explain: "2.5 cm × 1,000,000 = 2,500,000 cm = 25 km. Over the age of the Atlantic, that adds up to an ocean.",
        },
        {
          prompt:
            "A sample of sea-floor basalt is taken 300 km from the axis of a ridge. Its plate moves away from the ridge at 3 cm per year. How old is the basalt, in millions of years?",
          answer: 10,
          unit: "million years",
          hint: "Time = distance ÷ speed. Convert 300 km to centimetres first.",
          explain: "300 km = 30,000,000 cm; 30,000,000 ÷ 3 = 10,000,000 years.",
        },
        {
          prompt: "The Pacific plate moves over the Hawaiian hotspot at about 7 cm per year. How far does it carry a volcano in 5 million years, in kilometres?",
          answer: 350,
          unit: "km",
          hint: "Distance = speed × time; then convert centimetres to kilometres.",
          explain: "7 cm × 5,000,000 = 35,000,000 cm = 350 km — the right order of magnitude: Kauaʻi, about 5 million years old, lies roughly 500 km from the Big Island’s active volcanoes.",
        },
        {
          prompt:
            "The central Atlantic, between North America and north-west Africa, is about 5,000 km wide and has opened at an average of about 2.5 cm per year. Roughly how long ago did it start to open, in millions of years?",
          answer: 200,
          unit: "million years",
          tolerancePct: 3,
          hint: "Convert 5,000 km to centimetres, then divide by the speed.",
          explain: "5,000 km = 500,000,000 cm; ÷ 2.5 = 200,000,000 years — close to the age of the oldest Atlantic sea floor.",
        },
      ],
      quiz: [
        {
          q: "Why did most geologists reject Wegener’s continental drift for decades?",
          choices: [
            "He had no fossil evidence",
            "The continents did not fit together",
            "He could not explain what force could move the continents",
            "Nobody had mapped the coastlines",
          ],
          answer: 2,
          explain:
            "His evidence was strong; his mechanism was not. The sea-floor discoveries of the 1950s and 60s supplied one: the ocean floor itself moves.",
        },
        {
          q: "Why do the magnetic stripes on the sea floor form a mirror image on either side of a ridge?",
          choices: [
            "New crust forms at the ridge, records Earth’s magnetic field as it cools, and moves away to both sides as the field flips",
            "The ridge is a giant magnet",
            "Sediment settles in stripes",
            "Iron meteorites fell in lines",
          ],
          answer: 0,
          explain:
            "Each stripe is crust that cooled during one period of normal or reversed polarity. Spreading carries the pairs apart symmetrically.",
        },
        {
          q: "What kind of boundary built the Himalaya?",
          choices: ["A divergent boundary", "A collision of two continents at a convergent boundary", "A transform boundary", "A hotspot"],
          answer: 1,
          explain:
            "India collided with Asia. Continental crust is too buoyant to subduct, so it crumpled and thickened into the highest mountains on Earth.",
        },
        {
          q: "Why is no ocean floor older than about 200 million years?",
          choices: [
            "Older ocean floor has been eroded away by currents",
            "The oceans formed only 200 million years ago",
            "Ocean floor slowly dissolves in seawater",
            "Old, cold, dense ocean floor sinks back into the mantle at subduction zones",
          ],
          answer: 3,
          explain:
            "Sea floor is made at ridges and destroyed at trenches. Continents, too light to sink, keep rocks billions of years old.",
        },
        {
          q: "What is the largest single force driving the plates?",
          choices: [
            "Earth’s rotation",
            "Slab pull: cold, dense lithosphere sinking at subduction zones drags its plate along",
            "The tides",
            "Earth’s magnetic field",
          ],
          answer: 1,
          explain:
            "Plates with long subducting edges, like the Pacific plate, are the fastest. Ridge push adds a smaller shove.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "earthquakes",
      unitId: "u3",
      title: "Earthquakes: Locating the Break",
      subtitle:
        "A fault locks, bends and suddenly snaps. Three seismographs and one subtraction tell you where — because the slow wave always arrives late.",
      buildsOn: ["plate-tectonics", "earth-layers"],
      Theory: () => (
        <>
          <h2>Elastic rebound</h2>
          <p>
            After the San Francisco earthquake of 1906, Harry Fielding Reid compared surveys made
            before and after and found that fences and roads had been offset by up to six metres
            along the San Andreas Fault. His explanation still stands. The plates on either side
            of a fault keep moving, but friction locks the fault itself. The rock near it bends,
            storing energy like a drawn bow — for decades or centuries — until the strain exceeds
            the strength of the fault. Then it slips in seconds and the bent rock snaps back:{" "}
            <strong>elastic rebound</strong>. The stored energy radiates as seismic waves.
          </p>
          <p>
            The point underground where the slip begins is the <strong>focus</strong> or{" "}
            <em>hypocentre</em>; the point on the surface directly above it is the{" "}
            <strong>epicentre</strong>. Most earthquakes are shallower than 70 km; the deepest, in
            sinking slabs, reach about 700 km.
          </p>

          <h2>Three kinds of wave</h2>
          <ul>
            <li>
              <strong>P waves</strong> (primary) push and pull the rock along their direction of
              travel, like a sound wave. They are fastest — around 6 km/s in the crust — and travel
              through solids, liquids and gases.
            </li>
            <li>
              <strong>S waves</strong> (secondary) shake the rock sideways. They are slower — about
              3.5 km/s in the crust — and cannot cross a liquid, which is how the liquid outer core
              was discovered.
            </li>
            <li>
              <strong>Surface waves</strong> arrive last, roll along the surface like ripples on a
              pond, and do most of the damage.
            </li>
          </ul>

          <h2>Finding the epicentre</h2>
          <p>
            Because P waves outrun S waves, the gap between their arrivals — the{" "}
            <strong>S–P lag</strong> — grows with distance, like the gap between lightning and
            thunder. In time <em>t</em> a wave covers <em>d</em> = <em>v</em>·<em>t</em>, so at
            distance <em>d</em> the lag is <em>d</em>/<em>v</em><sub>S</sub> − <em>d</em>/
            <em>v</em><sub>P</sub>. With 6 and 3.5 km/s:
          </p>
          <div className="formula">
            d = Δt ÷ (1/3.5 − 1/6) ≈ 8.4 km × Δt (in seconds)
            <span className="note">A 10-second lag means the earthquake was about 84 km away</span>
          </div>
          <p>
            One station gives a distance but not a direction: the epicentre lies somewhere on a
            circle around it. A second station narrows it to the two points where two circles
            cross; a third picks one of them. This is <strong>triangulation</strong> — strictly,
            trilateration — and seismologists still use the same idea, with many more stations and
            computers instead of compasses.
          </p>

          <h2>Magnitude and intensity</h2>
          <p>
            <strong>Magnitude</strong> measures the size of the earthquake itself. Charles Richter’s
            original 1935 scale used the amplitude of the trace on a standard seismograph: each
            step up is ten times the amplitude. Seismologists now use the <em>moment
            magnitude</em>, based on the area of the fault and how far it slipped, which agrees with
            Richter’s for moderate quakes. Each whole step releases about 32 times more energy; two
            steps, about 1,000 times. The largest ever recorded, in Chile in 1960, was magnitude 9.5.
          </p>
          <p>
            <strong>Intensity</strong> describes what the shaking did at one place — from “felt by
            a few” to “total destruction” — and is graded on scales such as the European
            Macroseismic Scale. One earthquake has one magnitude but many intensities.
          </p>
          <div className="callout note">
            <span className="co-title">Earthquakes near home</span>
            <p>
              Germany is far from a plate boundary but not quiet. Stresses from the Alpine collision
              reach the Upper Rhine Graben, the Swabian Jura and the Lower Rhine Embayment. The
              Albstadt earthquake of 1978 (magnitude 5.7) and the Roermond earthquake of 1992 (5.4,
              just across the Dutch border) damaged thousands of buildings. Earthquakes cannot be
              predicted to the day; hazard maps, building codes and “drop, cover, hold on” save
              lives — it is falling buildings, not shaking ground, that kill.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Find the Epicentre",
        intro: (
          <>
            <p>An earthquake has struck somewhere on this 600-km map. Three stations recorded it; their seismograms show the P and S arrivals. Work out each station’s distance from the S–P lag, set the circles, and mark where they cross. (A flat map and constant wave speeds — real locations also correct for depth and for the varied rocks the waves cross.)</p>
            <ul>
              <li>Read the P and S times for station A. Subtract, multiply by 8.4 and set A’s circle.</li>
              <li>Do the same for B and C. Where do all three circles cross? Click there, then reveal the epicentre.</li>
              <li>Start a new earthquake. Which station hears it first — and is that always the closest?</li>
            </ul>
          </>
        ),
        Component: EpicentreLab,
      },
      problems: [
        {
          prompt: "A station records the S wave 25 seconds after the P wave. Using 8.4 km per second of lag, how far away was the earthquake, in kilometres?",
          answer: 210,
          unit: "km",
          hint: "Distance ≈ 8.4 × the S–P lag in seconds.",
          explain: "8.4 × 25 = 210 km.",
        },
        {
          prompt: "A station is 420 km from an earthquake. What S–P lag should it record, in seconds?",
          answer: 50,
          unit: "s",
          hint: "Turn the rule around: lag = distance ÷ 8.4.",
          explain: "420 ÷ 8.4 = 50 s.",
        },
        {
          prompt: "Each whole step of magnitude releases about 32 times more energy. How many times more energy does a magnitude 8 earthquake release than a magnitude 6?",
          answer: 1000,
          unit: "times",
          tolerancePct: 3,
          hint: "Two steps: multiply by 32 twice. (Exactly, each step is 10^1.5.)",
          explain: "32 × 32 ≈ 1,000 (exactly 10³). Two steps of magnitude are a thousandfold in energy.",
        },
        {
          prompt:
            "At the same distance, the trace of earthquake X on a standard seismograph is 100 times taller than the trace of earthquake Y. By how many steps of magnitude do they differ?",
          answer: 2,
          unit: "steps",
          hint: "Each step of Richter magnitude is ten times the amplitude.",
          explain: "100 = 10 × 10: two steps of magnitude.",
        },
      ],
      quiz: [
        {
          q: "What is elastic rebound?",
          choices: [
            "The bounce of a seismograph needle",
            "Molten rock pushing up through a fault",
            "The way S waves reflect off the core",
            "Rock beside a locked fault bends as stress builds, then the fault slips suddenly and the rock snaps back",
          ],
          answer: 3,
          explain:
            "Reid’s 1906 idea: energy is stored slowly as bending and released in seconds as slip. The released energy travels away as seismic waves.",
        },
        {
          q: "Why can S waves not pass through Earth’s outer core?",
          choices: [
            "The outer core is too hot for any wave",
            "S waves are shear waves, and the liquid outer core cannot be sheared",
            "The outer core is made of iron, which absorbs all waves",
            "S waves are too slow to get there",
          ],
          answer: 1,
          explain:
            "A liquid flows instead of springing back when sheared, so it carries no S waves. The S-wave shadow revealed the liquid core.",
        },
        {
          q: "Why does the P wave always arrive before the S wave?",
          choices: [
            "P waves travel faster through rock",
            "P waves start earlier",
            "S waves take a longer path",
            "The seismograph detects P waves first by design",
          ],
          answer: 0,
          explain:
            "Both leave the focus together. The P wave, at about 6 km/s against 3.5 km/s, wins the race — and the margin grows with distance.",
        },
        {
          q: "One station records an S–P lag of 10 s, another of 40 s. Which is closer to the epicentre?",
          choices: [
            "The one with the 40-second lag",
            "They are equally far",
            "The one with the 10-second lag",
            "You cannot tell without a third station",
          ],
          answer: 2,
          explain:
            "The lag grows with distance: 10 s is about 84 km, 40 s about 336 km. A third station is needed for the location, not for this.",
        },
        {
          q: "How much more energy does a magnitude 7 earthquake release than a magnitude 5?",
          choices: ["About 1,000 times", "2 times", "20 times", "100 times"],
          answer: 0,
          explain: "Each step is about 32 times the energy; two steps are about 32 × 32 ≈ 1,000.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "volcanoes",
      unitId: "u3",
      title: "Volcanoes: Ooze or Explode",
      subtitle:
        "Kīlauea pours out rivers of lava; Vesuvius buried two cities in ash. The difference is not heat or size, but how sticky the magma is and how much gas it holds.",
      buildsOn: ["igneous-rocks", "plate-tectonics"],
      Theory: () => (
        <>
          <h2>Where volcanoes are</h2>
          <p>
            Volcanoes are not scattered at random. About three-quarters of the active volcanoes on
            land ring the Pacific above subduction zones — the <em>Ring of Fire</em>. Most of
            Earth’s lava, though, erupts unseen along the mid-ocean ridges. The rest sit on
            continental rifts and above hotspots such as Hawaiʻi and Iceland (which is both a ridge
            and a hotspot).
          </p>

          <h2>Why magma rises — and what it carries</h2>
          <p>
            Magma is less dense than the rock around it, so it rises, collecting in chambers a few
            kilometres down. It carries dissolved gas — mostly water vapour, with carbon dioxide and
            sulphur dioxide. Deep down, under high pressure, the gas stays in solution. As the magma
            rises and the pressure drops, the gas comes out as bubbles, exactly like the fizz that
            appears when you open a bottle of sparkling water.
          </p>

          <h2>Viscosity decides the style</h2>
          <p>
            <strong>Viscosity</strong> is a liquid’s resistance to flow — honey is more viscous
            than water. Magma viscosity depends mostly on silica: silica tetrahedra link into chains
            and networks that make the melt stiff. Silica-rich magma is also cooler, which stiffens
            it further.
          </p>
          <table>
            <thead>
              <tr>
                <th>magma</th>
                <th>silica</th>
                <th>temperature</th>
                <th>viscosity</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>basaltic</td>
                <td>≈ 50%</td>
                <td>1,100–1,200 °C</td>
                <td>like thick syrup to peanut butter</td>
              </tr>
              <tr>
                <td>andesitic</td>
                <td>≈ 60%</td>
                <td>≈ 1,000 °C</td>
                <td>a thousand to a million times stiffer</td>
              </tr>
              <tr>
                <td>rhyolitic</td>
                <td>≈ 70–75%</td>
                <td>750–850 °C</td>
                <td>stiffer still — barely flows at all</td>
              </tr>
            </tbody>
          </table>
          <p>
            In runny basaltic magma, bubbles rise and escape easily: the gas leaves gently and lava
            pours out — an <strong>effusive</strong> eruption. In sticky, silica-rich magma the
            bubbles cannot escape. They grow as the magma rises until the froth tears itself apart
            into fragments of glass and pumice — <em>fragmentation</em> — and the gas blasts them
            out of the vent: an <strong>explosive</strong> eruption. With little gas, the same
            sticky magma simply squeezes out and piles up as a <em>lava dome</em>.
          </p>

          <h2>Shapes and styles</h2>
          <ul>
            <li><strong>Shield volcanoes</strong> — broad, gentle domes of runny basalt lava. Mauna Loa rises 9 km from the sea floor but has slopes you could cycle up.</li>
            <li><strong>Stratovolcanoes</strong> — steep cones of alternating lava and ash: Fuji, Vesuvius, Mount St Helens.</li>
            <li><strong>Cinder cones</strong> and <strong>maars</strong> — small, often from a single eruption; a maar is the crater left when rising magma meets groundwater and explodes.</li>
          </ul>
          <p>
            Eruptions are named after famous examples: <em>Hawaiian</em> (fountains and flows),{" "}
            <em>Strombolian</em> (rhythmic bursts of glowing bombs), <em>Vulcanian</em> (short,
            cannon-like blasts) and <em>Plinian</em> — after Pliny the Younger, who described the
            column of ash that rose over Vesuvius in AD 79. The <strong>Volcanic Explosivity
            Index</strong> (VEI) runs from 0 to 8; each step means roughly ten times more material
            erupted.
          </p>
          <div className="callout note">
            <span className="co-title">The real dangers</span>
            <p>
              Lava flows rarely kill — you can usually walk away from them. Far deadlier are{" "}
              <strong>pyroclastic flows</strong>: avalanches of hot gas, ash and rock racing
              downhill at over 100 km/h, which destroyed Saint-Pierre on Martinique in 1902. Mudflows
              called <em>lahars</em>, from ash mixed with meltwater or rain, buried the town of
              Armero in Colombia in 1985. Germany has volcanoes too: the Laacher See in the Eifel
              erupted about 13,000 years ago with a VEI of 6, and the Eifel’s maars are its
              craters.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Ooze or Explode",
        intro: (
          <>
            <p>A volcano fed by a magma whose silica and dissolved gas you set. Viscosity follows from the silica; the eruption style follows from viscosity and gas together. (A simplified model: real viscosity also depends on temperature, crystals and water content, and real eruptions change style as they go.)</p>
            <ul>
              <li>Start with basalt and little gas. Raise the gas. Does the volcano explode, or just fountain?</li>
              <li>Now raise the silica to rhyolite with little gas. What does the lava do instead of flowing?</li>
              <li>Give rhyolite plenty of gas. How high does the column reach, and which famous eruption does it resemble?</li>
            </ul>
          </>
        ),
        Component: VolcanoLab,
      },
      quiz: [
        {
          q: "Why do some volcanoes erupt explosively?",
          choices: [
            "They are taller than other volcanoes",
            "Sticky, silica-rich magma traps gas until the bubbles tear the magma apart",
            "Their magma is hotter",
            "Seawater leaks into every one of them",
          ],
          answer: 1,
          explain:
            "Gas cannot escape from stiff magma, so pressure builds until fragmentation. In runny magma the bubbles simply rise and leave.",
        },
        {
          q: "Which magma is the least viscous?",
          choices: ["Rhyolitic", "Dacitic", "Andesitic", "Basaltic"],
          answer: 3,
          explain: "Basaltic magma has the least silica and the highest temperature, so it flows most easily.",
        },
        {
          q: "Why are Hawaiʻi’s volcanoes broad shields rather than steep cones?",
          choices: [
            "They are much older than other volcanoes",
            "They are built of ash",
            "Runny basalt lava flows a long way before it solidifies, building gentle slopes",
            "They are made of granite",
          ],
          answer: 2,
          explain:
            "Layer upon layer of fluid lava spreads far from the vent. Sticky lava piles up close by and builds steep cones and domes.",
        },
        {
          q: "Which hazard kills most people near explosive volcanoes?",
          choices: [
            "Pyroclastic flows: avalanches of hot gas and ash moving at over 100 km/h",
            "Lava flows",
            "The noise of the eruption",
            "Acid rain",
          ],
          answer: 0,
          explain:
            "Pyroclastic flows are too fast to outrun and hot enough to kill instantly. Lava flows are usually slow enough to walk away from.",
        },
        {
          q: "Why does gas come out of magma as it rises?",
          choices: [
            "The magma heats up",
            "The magma reacts with air",
            "The pressure drops, so dissolved gas comes out of solution — like opening a fizzy drink",
            "Rainwater boils in the vent",
          ],
          answer: 2,
          explain:
            "Gas solubility falls with pressure. Bubbles appear as the magma rises; what they do next depends on the viscosity.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "rock-hunt",
      unitId: "u3",
      title: "Field Task: The Rock Hunt",
      subtitle:
        "Five rocks from near your home, a nail, a coin and a splash of vinegar. Test them, sort them and log them in a notebook — the way geologists have worked for two centuries.",
      buildsOn: ["identifying-minerals", "the-rock-cycle", "volcanoes"],
      Theory: () => (
        <>
          <h2>Where to look</h2>
          <p>
            You do not need mountains. The best place for variety is a river’s gravel bar or a
            pebble beach: the water has brought you rocks from the whole catchment, already broken
            out and rounded. Field edges, the spoil from a building site (with permission), and
            the pebbles in a park path also work. Every pebble came from bedrock somewhere upstream
            — part of the rock cycle, caught in transport.
          </p>

          <h2>Safely and legally</h2>
          <ul>
            <li><strong>Permission.</strong> Collect only where it is allowed: on public land with no ban, or on private land with the owner’s permission.</li>
            <li><strong>Protected places.</strong> Take nothing from nature reserves, national parks, geological monuments or other protected sites — in Germany, collecting is generally forbidden in a <em>Naturschutzgebiet</em>.</li>
            <li><strong>Distance from danger.</strong> Keep well away from cliffs, unstable rock faces, steep riverbanks and active quarries. Pick up loose pieces; never hammer at a face or climb one.</li>
            <li><strong>Company.</strong> Go with someone, tell people where you are going, and stay out of fast or high water.</li>
          </ul>

          <h2>Your kit</h2>
          <ul>
            <li>a notebook and pencil (pencil survives rain), and a phone for photos and the map position;</li>
            <li>small bags and a marker to number each rock;</li>
            <li>a <strong>steel nail</strong> (hardness ≈ 5.5) and a <strong>copper coin</strong> (≈ 3.5) — your fingernail is ≈ 2.5;</li>
            <li>a <strong>streak plate</strong>: the unglazed back of a bathroom or kitchen tile;</li>
            <li>a little white <strong>vinegar</strong> and a dropper or spoon;</li>
            <li>a hand lens or a magnifying glass, if you have one.</li>
          </ul>

          <h2>The tests</h2>
          <p>
            Rocks are mixtures, so tests on a rock are rougher than tests on a single mineral — but
            they still sort rocks well. Always work on a <em>fresh</em> surface: a weathered skin
            hides the real colour and is softer than the rock beneath.
          </p>
          <ul>
            <li><strong>Grain size and texture.</strong> Can you see crystals? Are they interlocking (igneous or metamorphic) or grains stuck together (sedimentary)? Is there layering, banding or a sheet-like split?</li>
            <li><strong>Scratch.</strong> Try fingernail, coin, nail, in that order. Rub away the mark: a scratch stays, metal smears wipe off.</li>
            <li><strong>Streak.</strong> Rub firmly on the tile. Most rocks leave a white or grey streak; a red-brown one means hematite, black may mean magnetite.</li>
            <li><strong>Vinegar.</strong> Vinegar is a weak acid, so the reaction is gentle: scrape a little powder from the rock with the nail, add a few drops and watch closely, ideally with the lens. Steady bubbles mean calcite — limestone, chalk or marble.</li>
          </ul>

          <h2>The field notebook</h2>
          <p>
            For each specimen record: its number; date and place; a sketch about life size with a
            scale bar; colour, grain size and texture; the result of each test; and your verdict —
            igneous, sedimentary or metamorphic — with the clue that decided it. The lab below is a{" "}
            <em>field key</em> that walks you through that decision with yes-or-no questions.
            Practise on its specimens first. A geologist’s notebook is evidence; write what you
            saw, not what you hoped to see, and mark guesses with a question mark.
          </p>
        </>
      ),
      lab: {
        title: "The Field Key",
        intro: (
          <>
            <p>A dichotomous key: each yes-or-no question splits the possibilities until one is left. Practise on the thirteen specimens until the key agrees with you every time, then take it outside and use it on your own rocks. (A key gives a likely answer, not a certain one: weathering, very fine grains and unusual rocks can fool it. Professionals confirm with a microscope and chemistry.)</p>
            <ul>
              <li>Run specimens A to M through the key. Which question decided each one?</li>
              <li>Find two specimens that fizz in vinegar. What separates them — and why is one sedimentary and the other metamorphic?</li>
              <li>Switch to “my own rock” and key out each of your five rocks. Write the deciding clue in your notebook.</li>
            </ul>
          </>
        ),
        Component: FieldKeyLab,
      },
      checklist: [
        {
          id: "permission",
          text: "Choose a place where collecting is allowed: public land with no ban, or private land with the owner’s permission — never a nature reserve, national park or other protected site.",
        },
        {
          id: "stay-safe",
          text: "Stay well away from cliffs, unstable faces, steep banks and active quarries. Pick up loose pieces only, go with someone, and tell people where you are going.",
        },
        { id: "five-rocks", text: "Collect five rocks that look different from each other, no bigger than an egg, and number them 1 to 5." },
        {
          id: "notebook",
          text: "For each rock, write the date and place, and draw a sketch with a scale bar and notes on colour, grain size and texture.",
        },
        {
          id: "tests",
          text: "Test each rock on a fresh surface: scratch it with fingernail, copper coin and steel nail; streak it on an unglazed tile; and try a few drops of vinegar on scraped powder. Record every result.",
        },
        {
          id: "sort",
          text: "Sort each rock into igneous, sedimentary or metamorphic with the field key, and write down the clue that decided it.",
        },
        { id: "tidy", text: "Wash your hands after the vinegar test, put back what you do not keep, and leave no holes or litter behind." },
      ],
    },
  ],
};

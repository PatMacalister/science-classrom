import type { UnitModule } from "./types";
import { FoldFaultLab, GeoMapLab, StrikeDipLab } from "@/strata/components/labs/labs-unit6";

export const unit6: UnitModule = {
  unit: {
    id: "u6",
    num: 6,
    title: "Structure and Maps",
    blurb:
      "Layers that were laid down flat end up bent, broken and standing on end. Learn to read folds and faults, to turn a geological map into a slice through the ground — and then go and read a real outcrop yourself.",
    track: "advanced",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "folds-and-faults",
      unitId: "u6",
      title: "Folds and Faults: Rock Under Stress",
      subtitle:
        "The same squeeze that crumples rock into folds kilometres down snaps it along faults near the surface. Which one happens depends on heat, pressure and time.",
      buildsOn: ["plate-tectonics", "earthquakes", "stratigraphy"],
      Theory: () => (
        <>
          <h2>Stress and strain</h2>
          <p>
            Moving plates push, pull and drag the rock between them. The force acting on each
            square metre of rock is <strong>stress</strong>; the change of shape it causes is{" "}
            <strong>strain</strong>. There are three kinds of stress:
          </p>
          <ul>
            <li><strong>Compression</strong> squeezes rock and shortens it — typical where plates collide.</li>
            <li><strong>Tension</strong> pulls rock apart and lengthens it — typical where plates diverge or crust is stretched.</li>
            <li><strong>Shear</strong> pushes one part of a rock sideways past another — typical where plates slide past each other.</li>
          </ul>

          <h2>Bend or break?</h2>
          <p>
            Near the surface, rock is cold and under little pressure. It behaves in a{" "}
            <strong>brittle</strong> way: it stays rigid until it snaps, like a biscuit. Deep in the
            crust, where it is hot and the pressure is high, the same rock is{" "}
            <strong>ductile</strong>: it bends and flows slowly without breaking, like warm
            modelling clay. Slow strain also favours bending; sudden strain favours breaking. So a
            mountain belt has folds at depth and faults near the surface — and erosion eventually
            exposes both.
          </p>

          <h2>Folds</h2>
          <p>
            Compressed ductile layers buckle into <strong>folds</strong>. An upward arch is an{" "}
            <strong>anticline</strong>; a downward trough is a <strong>syncline</strong>. The two
            sides of a fold are its <em>limbs</em>, and the line of sharpest curvature is its{" "}
            <em>hinge</em>.
          </p>
          <p>
            Once erosion has planed a fold flat, the clue is the age pattern. In an anticline the{" "}
            <em>oldest</em> rocks lie in the middle, with younger ones on either side and the beds
            dipping away from the centre. In a syncline the <em>youngest</em> rocks lie in the
            middle and the beds dip towards it.
          </p>

          <h2>Faults</h2>
          <p>
            A <strong>fault</strong> is a fracture along which the rock on either side has moved.
            For a sloping fault, the block above the fault plane is the{" "}
            <strong>hanging wall</strong> and the block below is the <strong>footwall</strong> —
            names from miners, who hung their lamps on one and stood on the other.
          </p>
          <table>
            <thead>
              <tr>
                <th>Fault</th>
                <th>Stress</th>
                <th>Movement</th>
                <th>Example</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Normal</td>
                <td>tension</td>
                <td>hanging wall slides down; the crust lengthens</td>
                <td>the Upper Rhine Graben, the East African Rift</td>
              </tr>
              <tr>
                <td>Reverse (a thrust, if gently dipping)</td>
                <td>compression</td>
                <td>hanging wall is pushed up; the crust shortens and older rock can end up on top of younger</td>
                <td>the Alps, the Himalaya</td>
              </tr>
              <tr>
                <td>Strike-slip</td>
                <td>shear</td>
                <td>the blocks slide sideways past each other</td>
                <td>the San Andreas Fault, the North Anatolian Fault</td>
              </tr>
            </tbody>
          </table>
          <p>
            Where two normal faults face each other, the block between them drops to form a long
            valley, a <em>graben</em>; the raised blocks either side are <em>horsts</em>. The Rhine
            between Basel and Frankfurt flows along a graben. Every fault that moves suddenly
            causes an earthquake — the elastic rebound you met in the earthquakes lesson.
          </p>

          <h2>Strike and dip</h2>
          <p>To record how a tilted layer or a fault lies, geologists measure two things:</p>
          <ul>
            <li>
              <strong>Strike</strong> — the compass direction of a horizontal line on the surface
              of the layer. Imagine the line where the layer would meet the calm surface of a lake.
            </li>
            <li>
              <strong>Dip</strong> — the angle between the layer and the horizontal, measured
              downwards at right angles to the strike, together with the direction it slopes down.
              It is the way a marble would roll.
            </li>
          </ul>
          <p>
            A common notation is strike/dip using the <em>right-hand rule</em>: face along the
            strike so that the layer slopes down to your right. “030/25” then means a strike of
            030° and a dip of 25° towards the south-east. On a map it is drawn as a long line along
            the strike, a short tick pointing down-dip, and the dip angle.
          </p>
        </>
      ),
      lab: {
        title: "Squeeze, Stretch, Shear",
        intro: (
          <>
            <p>
              A block of layered rock. Choose the kind of stress, whether the rock is deep and hot
              or cold and shallow, and how much strain to apply. (Schematic: real folds and faults
              are rarely this regular, and a real block would show folds and faults together.)
            </p>
            <ul>
              <li>Squeeze ductile rock. Where are the anticlines and synclines? How much has the block shortened?</li>
              <li>Now make the rock brittle. Which way does the hanging wall move — and is the crust shorter or longer afterwards?</li>
              <li>Stretch brittle rock, then shear it. Which kind of fault does each make?</li>
            </ul>
          </>
        ),
        Component: FoldFaultLab,
      },
      quiz: [
        {
          q: "Why does the same rock fold at depth but break near the surface?",
          choices: [
            "Deep rock is a different mineral",
            "Gravity is stronger at depth",
            "At depth it is hot and under high pressure, so it deforms in a ductile way",
            "Rock near the surface is wetter",
          ],
          answer: 2,
          explain: "Heat, confining pressure and slow strain let rock flow; cold rock at low pressure snaps.",
        },
        {
          q: "In a normal fault, what does the hanging wall do?",
          choices: [
            "It is pushed up over the footwall",
            "It slides sideways",
            "It stays still while the footwall drops",
            "It slides down relative to the footwall, lengthening the crust",
          ],
          answer: 3,
          explain: "Normal faults form under tension — rifts, grabens, mid-ocean ridges.",
        },
        {
          q: "A geological map shows the oldest rocks in a central band, with younger rocks on both sides and beds dipping away from the centre. What is the structure?",
          choices: ["An anticline", "A syncline", "A strike-slip fault", "Flat-lying layers"],
          answer: 0,
          explain: "Erosion has cut into the arch and exposed its core of old rock.",
        },
        {
          q: "Which kind of stress makes reverse and thrust faults?",
          choices: ["Tension", "Compression", "Shear", "None: they form by erosion"],
          answer: 1,
          explain: "Compression shortens the crust by pushing the hanging wall up — sometimes stacking older rock over younger.",
        },
        {
          q: "What is the strike of a tilted bed?",
          choices: [
            "The angle of the bed below horizontal",
            "The thickness of the bed",
            "The direction a marble would roll down it",
            "The compass direction of a horizontal line on its surface",
          ],
          answer: 3,
          explain: "The dip is the angle and the downhill direction, at right angles to the strike.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "geologic-maps",
      unitId: "u6",
      title: "Geological Maps: Seeing Into the Ground",
      subtitle:
        "A geological map shows which rock lies at the surface, everywhere. With a few rules and some dip symbols, you can use it to draw what lies a kilometre below.",
      buildsOn: ["folds-and-faults", "stratigraphy"],
      Theory: () => (
        <>
          <h2>What a geological map shows</h2>
          <p>
            A geological map shows which rock unit lies directly beneath the soil at every point —
            as if all the soil, plants and buildings were stripped away. Each unit gets a colour
            and a code, and the <em>key</em> lists them in age order, the oldest at the bottom,
            just as they would lie in an undisturbed pile.
          </p>
          <p>The map also carries symbols:</p>
          <ul>
            <li><strong>contacts</strong> — the lines where one unit meets the next;</li>
            <li><strong>faults</strong> — usually heavier lines, sometimes with ticks or arrows showing which side moved;</li>
            <li><strong>strike and dip symbols</strong> — a long line along the strike, a short tick on the down-dip side and the dip angle;</li>
            <li><strong>fold axes</strong> — lines with arrows showing anticlines and synclines.</li>
          </ul>
          <p>
            William Smith published the first geological map of a whole country, England and
            Wales, in 1815. Today every country has a geological survey — in Germany the state
            geological services and the Federal Institute for Geosciences and Natural Resources (BGR), in Britain the
            British Geological Survey — and many of their maps can be viewed online for free.
          </p>

          <h2>Reading the pattern</h2>
          <p>On flat ground, the pattern of colours tells you the structure:</p>
          <table>
            <thead>
              <tr>
                <th>Map pattern</th>
                <th>What lies below</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>one unit everywhere</td><td>flat-lying layers</td></tr>
              <tr><td>parallel bands getting younger in one direction</td><td>layers tilted, dipping towards the younger side</td></tr>
              <tr><td>a band repeated on either side of an older core</td><td>an anticline</td></tr>
              <tr><td>a band repeated on either side of a younger core</td><td>a syncline</td></tr>
              <tr><td>bands that stop and jump sideways along a line</td><td>a fault</td></tr>
            </tbody>
          </table>
          <p>
            The width of a band also tells you something. A layer of a given thickness makes a
            narrow band on the map where it dips steeply and a wide one where it dips gently: the
            outcrop width equals the true thickness divided by the sine of the dip. A vertical
            layer crops out at its true thickness.
          </p>
          <div className="formula">
            outcrop width = thickness ÷ sin(dip)
            <span className="note">on flat ground, measured at right angles to the strike</span>
          </div>

          <h2>From map to cross-section</h2>
          <p>
            A <strong>cross-section</strong> is a vertical slice through the ground along a line on
            the map. To draw one:
          </p>
          <ol>
            <li>Draw the line A–B on the map, ideally at right angles to the strike.</li>
            <li>Lay a strip of paper along it and mark where each contact and fault crosses.</li>
            <li>Transfer the marks to the top of the section — the ground surface.</li>
            <li>At each mark, draw the contact going down at its dip angle, in the direction the nearest dip symbol shows.</li>
            <li>Join the contacts up, following the age order of the key, so that each layer keeps its thickness. In a fold, curve the layers smoothly round the hinge.</li>
          </ol>
          <p>
            A section is an interpretation: below the surface you are inferring, not seeing.
            Boreholes, mines and seismic surveys test it — and geologists revise their sections
            when the evidence says so.
          </p>
          <div className="callout note">
            <span className="co-title">Hills change the pattern</span>
            <p>
              Real landscapes are not flat. Where a gently dipping contact crosses a valley, its
              outcrop bends into a V, and the V points in the direction the layer dips — except
              where the layer dips more gently than the valley floor. Horizontal contacts follow the
              contour lines exactly. In this lesson the ground is flat, so the bands are straight.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "From Map to Section",
        intro: (
          <>
            <p>
              A geological map of flat ground, with strike and dip symbols and the line A–B. Build
              the cross-section beneath it by choosing the structure and the dip, then check. When
              you check, the real contacts appear as white lines. (The layers are all the same
              thickness and the ground is flat, so the patterns are simpler than on real maps.)
            </p>
            <ul>
              <li>On each map, find the oldest unit first. Is it in the middle, at one edge, or on both sides?</li>
              <li>Which way do the dip ticks point — towards the middle, away from it, or all the same way?</li>
              <li>Compare two maps with the same structure but different dips. How do the band widths differ?</li>
            </ul>
          </>
        ),
        Component: GeoMapLab,
      },
      quiz: [
        {
          q: "On a geological map, how are the units in the key usually ordered?",
          choices: ["Alphabetically", "By age, with the oldest at the bottom", "By colour", "By how much area they cover"],
          answer: 1,
          explain: "The key mirrors an undisturbed pile of layers: oldest at the bottom, youngest at the top.",
        },
        {
          q: "On flat ground, the map shows parallel bands that get younger towards the west. Which way do the layers dip?",
          choices: ["East", "North", "West", "They are vertical"],
          answer: 2,
          explain: "Going down-dip you meet higher, younger layers at the surface.",
        },
        {
          q: "The same layer makes a narrow band in one area and a wide band in another. On flat ground, where does it dip more steeply?",
          choices: ["Where the band is wide", "It dips the same everywhere", "You cannot tell from a map", "Where the band is narrow"],
          answer: 3,
          explain: "Outcrop width = thickness ÷ sin(dip): the steeper the dip, the narrower the band.",
        },
        {
          q: "What is a geological cross-section?",
          choices: [
            "A vertical slice through the ground along a line on the map, showing the structure at depth",
            "A photograph of a cliff",
            "A map of the soil",
            "A list of the rocks in a borehole",
          ],
          answer: 0,
          explain: "It is built from the map's contacts and dips — and it is an interpretation that boreholes and surveys test.",
        },
        {
          q: "A map shows the youngest rocks in a central band, with older rocks on both sides and dips pointing towards the centre. What will the cross-section show?",
          choices: ["An anticline", "Flat layers", "A syncline", "A single tilted layer"],
          answer: 2,
          explain: "The layers sag into a trough; erosion leaves the youngest in the middle.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "read-an-outcrop",
      unitId: "u6",
      title: "Field Task: Read an Outcrop",
      subtitle:
        "Find the geological map of where you live, visit one real rock face safely and legally, measure it, sketch it and write the story it tells.",
      buildsOn: ["geologic-maps", "folds-and-faults", "rock-hunt"],
      Theory: () => (
        <>
          <h2>What an outcrop is</h2>
          <p>
            An <strong>outcrop</strong> is a place where bedrock shows at the surface instead of
            hiding under soil. Natural outcrops are river banks, crags and coastal platforms;
            artificial ones are road cuts, railway cuttings, old quarries and building
            foundations. In many lowland areas outcrops are rare — which is exactly why geologists
            treasure every one.
          </p>

          <h2>Before you go: the map</h2>
          <p>
            Look up the geological map of your area. In Germany, each state’s geological survey
            publishes maps online, and the Federal Institute for Geosciences and Natural Resources (BGR) has a nationwide
            viewer; in Britain, the British Geological Survey’s <em>Geology Viewer</em> is free;
            most other countries have a national survey with an online map. Find which units should
            crop out near you, what they are made of, and how old they are. Then pick one outcrop
            that is safe to reach and that you are allowed to visit.
          </p>

          <h2>Safely and legally</h2>
          <ul>
            <li><strong>Permission.</strong> Never enter private land, a working quarry or a construction site without the owner’s permission. Many quarries run supervised open days.</li>
            <li><strong>Protected sites.</strong> Do not hammer or collect where it is prohibited — nature reserves, national parks, geological monuments and designated sites. Look and photograph instead.</li>
            <li><strong>Stay away from danger.</strong> Keep clear of unstable faces, overhangs, cliff edges and the foot of cliffs, where rocks fall. Never climb a face. Keep well away from active quarries and from road traffic at road cuts.</li>
            <li><strong>Company and weather.</strong> Go with someone, tell people where you are going, wear sturdy shoes, and check the tides on a coast.</li>
          </ul>

          <h2>Measuring strike and dip with a phone</h2>
          <p>
            Many free phone apps work as a compass and clinometer, and some read strike and dip
            directly. Without one, use the phone’s compass and spirit level separately:
          </p>
          <ol>
            <li>Find a clean, flat bedding surface — or hold a notebook flat against it to even out the bumps.</li>
            <li><strong>Strike:</strong> hold the phone’s long edge level against the surface (check with the level) and read the compass bearing it points along.</li>
            <li><strong>Dip:</strong> turn the phone at right angles to the strike, lay its edge down the steepest slope, and read the angle from horizontal.</li>
            <li>Note which way the surface slopes down, and write the result with the right-hand rule, for example 030/25.</li>
            <li>Take three readings at different spots and average them. Keep the phone away from steel fences, cars and hammers, which upset the compass.</li>
          </ol>

          <h2>Sketch, identify, interpret</h2>
          <p>
            Sketch the outcrop as a whole: its shape, the layers, any folds, faults or cracks, and
            a scale (a person or a rucksack in the photo works too). Note the rock type of each
            layer with the tests from the rock hunt, and look for clues to how it formed: grain
            size, cross-bedding, ripple marks, fossils, baked contacts. Compare what you see with
            the map. Then write the story in a paragraph: what was laid down first, what happened
            to it, and what that tells you about the place where you live — for example, “a
            shallow sea covered this valley, the sediment was buried and turned to limestone, and
            later the layers were tilted to dip 25° to the south-east.”
          </p>
        </>
      ),
      lab: {
        title: "Strike and Dip Trainer",
        intro: (
          <>
            <p>
              A tilted bed above a compass. Set your strike and dip until the green outline lies on
              the bed, then check; the map symbol for your reading builds on the right. Switch the
              helper lines on to see the strike line and the dip arrow, and off to practise without
              them. (Readings within 10° of strike and 5° of dip count as correct — about the
              precision of a phone in the field.)
            </p>
            <ul>
              <li>Find the strike first: which horizontal line lies on the bed? Then set the dip.</li>
              <li>Try a strike 180° away from the right one. Why does the right-hand rule reject it?</li>
              <li>Work through all seven outcrops with the helper lines hidden.</li>
            </ul>
          </>
        ),
        Component: StrikeDipLab,
      },
      checklist: [
        {
          id: "map",
          text: "Find the published geological map of your home area online. Note which rock units crop out near you, what they are and how old they are.",
        },
        {
          id: "permission",
          text: "Choose one outcrop, road cut or quarry face that you may legally visit: public land, or private land with the owner’s permission — never a working quarry without permission, and no hammering or collecting where it is prohibited.",
        },
        {
          id: "safety",
          text: "Visit it safely: go with someone and tell people where you are going; keep clear of unstable faces, overhangs, cliff edges and active quarries; never climb; watch for traffic and tides.",
        },
        { id: "sketch", text: "Sketch the outcrop with a scale, showing its layers and any folds, faults or cracks, and take a photo." },
        {
          id: "rock-type",
          text: "Identify the rock type of each layer from its texture and simple tests, and note any fossils or sedimentary structures you see.",
        },
        {
          id: "strike-dip",
          text: "Measure the strike and dip of a bedding surface with a phone compass and clinometer: three readings, averaged, written with the right-hand rule.",
        },
        {
          id: "story",
          text: "Compare your observations with the map, then write a paragraph telling the story the rocks record — what formed first, what happened to it, and what that says about your area.",
        },
      ],
    },
  ],
};

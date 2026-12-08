import type { UnitModule } from "./types";
import { ActsLab, ShapesLab, TensionLab } from "@/saga/components/labs/labs-unit2";

export const unit2: UnitModule = {
  unit: {
    id: "u2",
    num: 2,
    title: "Structure",
    blurb:
      "Where the pressure rises and where it lets go. Tension as a curve a reader rides, the three-act skeleton and its honest arithmetic, and the handful of shapes that stories keep making.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "tension",
      unitId: "u2",
      title: "Tension: Rising Action and Release",
      subtitle:
        "Readers don't follow a story because it is loud; they follow it because it keeps changing. Tension rises in steps, breathes after each peak, and saves its highest point for last.",
      buildsOn: ["but-and-therefore", "stakes"],
      Theory: () => (
        <>
          <h2>Tension is an unanswered question under pressure</h2>
          <p>
            <strong>Tension</strong> is what a reader feels when a question they care about is open
            and the answer keeps getting harder to predict. It needs the ingredients from the
            first two units: a want (the question), stakes (the reason to care), and obstacles
            joined by &ldquo;but&rdquo; and &ldquo;therefore&rdquo; (the pressure). Each complication
            tightens the screw; each partial answer loosens it a little, only for the next
            complication to tighten it further.
          </p>

          <h2>Rising action: the staircase, not the ramp</h2>
          <p>
            The middle of most stories is <strong>rising action</strong>: a sequence of
            complications, each more serious than the last. Drawn as a graph, good rising action
            looks less like a straight ramp and more like a <em>staircase with landings</em>:
            tension jumps, holds or dips briefly, then jumps higher. The dips matter. A reader
            cannot feel a rise without a lower point to measure it against, and cannot sustain
            maximum alarm for two hundred pages any more than a listener can enjoy a song played
            entirely at full volume.
          </p>
          <div className="formula">
            complication ↑ · breath ↓ · bigger complication ↑↑ · breath ↓ · climax ↑↑↑ · resolution ↓
            <span className="note">tension as a rhythm: rises separated by short releases, the highest peak near the end</span>
          </div>

          <h2>Release: why the breath is not a pause</h2>
          <p>
            After a peak, good stories <strong>release</strong>: a quiet scene, a joke, a moment of
            tenderness, a character absorbing what just happened. Releases are where the reader
            processes the peak and where the character reacts and decides — Unit 5 calls these
            <em> sequels</em>. They are not dead time; they are the contrast that makes the next rise
            readable. What readers do not forgive is a <em>drop that nothing earned</em>: a story that
            goes slack without having first climbed.
          </p>

          <h2>Two ways to lose a reader</h2>
          <p>
            Tension fails in two opposite directions, and both look the same on the reader&rsquo;s
            face:
          </p>
          <ul>
            <li>
              <strong>Flatness</strong> — the same level of tension, beat after beat. Nothing changes,
              so nothing is new; attention leaks away.
            </li>
            <li>
              <strong>Numbness</strong> — maximum tension, beat after beat. Constant explosions,
              chases and screaming become their own kind of flatness. Readers adapt to any level of
              alarm; only <em>change</em> registers.
            </li>
          </ul>
          <p>
            A third, subtler failure: putting the <strong>highest peak too early</strong>. If the
            most intense moment of the story is at the midpoint, everything after it feels like a
            come-down, however well written.
          </p>

          <div className="callout note">
            <span className="co-title">Suspense versus surprise</span>
            <p>
              Surprise is a jolt — a bomb goes off and the reader jumps. Suspense is the reader
              knowing the bomb is under the table while the characters chat. Surprise gives you a
              second of tension; suspense gives you the whole scene. When you can, let the reader
              know more than the characters do.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Tension Curve",
        intro: (
          <>
            <p>Nine beats and a simulated reader. Drag the pink beats to shape the tension; the blue curve is the reader&rsquo;s attention, which rewards change and punishes sameness.</p>
            <ul>
              <li>Load &ldquo;flat&rdquo;, then &ldquo;all action&rdquo;. Both lose the reader — find out at which beat, and why the notes differ.</li>
              <li>Load &ldquo;rising with releases&rdquo; and see the reader stay. Now drag beat 4 to the top: what happens to the ending?</li>
              <li>Build your own: can you keep the reader with only small rises, if every one is followed by a breath?</li>
            </ul>
          </>
        ),
        Component: TensionLab,
      },
      quiz: [
        {
          q: "Why does a story that is 'all action' at maximum tension still lose readers?",
          choices: [
            "Action scenes are always badly written",
            "Readers adapt to any constant level; only change in tension registers",
            "Readers dislike violence",
            "Action scenes are too short",
          ],
          answer: 1,
          explain:
            "Constant maximum alarm is its own kind of flatness. Tension is felt as change, so peaks need lower points around them.",
        },
        {
          q: "What does a release (a quiet beat after a peak) do?",
          choices: [
            "It wastes time and should be cut",
            "It ends the story early",
            "It gives contrast and lets the character react, so the next rise can be felt",
            "It replaces the climax",
          ],
          answer: 2,
          explain:
            "Releases are where the peak is absorbed and new decisions are made. They make the staircase readable.",
        },
        {
          q: "Where should the highest point of tension usually fall?",
          choices: [
            "Near the end, at the climax",
            "In the first chapter, to hook the reader",
            "Exactly at the midpoint",
            "It doesn't matter",
          ],
          answer: 0,
          explain:
            "If the biggest moment comes early, everything after it feels like a come-down. Save the highest peak for the climax.",
        },
        {
          q: "The reader knows there is a bomb under the table; the characters don't. This creates…",
          choices: [
            "surprise",
            "a flashback",
            "a plot hole",
            "suspense",
          ],
          answer: 3,
          explain:
            "Knowing more than the characters creates suspense, which lasts the whole scene. Surprise is a one-second jolt.",
        },
        {
          q: "Good rising action is best pictured as…",
          choices: [
            "a flat line at high tension",
            "a straight ramp from start to end",
            "a staircase with landings — rises, brief dips, higher rises",
            "a single spike in the middle",
          ],
          answer: 2,
          explain:
            "Complications escalate in steps, separated by short releases, so each new rise is measured against a lower point.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "three-acts",
      unitId: "u2",
      title: "Three Acts: Setup, Confrontation, Resolution",
      subtitle:
        "The oldest skeleton in the trade — and an honest bit of arithmetic. Roughly a quarter to set up, half to struggle, a quarter to resolve, with the hinges placed where the story turns.",
      buildsOn: ["tension"],
      Theory: () => (
        <>
          <h2>Beginning, middle and end — with jobs</h2>
          <p>
            Aristotle observed that a plot has a beginning, a middle and an end, which sounds too
            obvious to need saying until you notice how many drafts have two of the three. The
            three-act structure gives each part a <em>job</em>:
          </p>
          <ul>
            <li>
              <strong>Act I — setup.</strong> Introduce the character in their ordinary world, show
              what they want and what is wrong, and end with an event that locks them into the
              story: the <em>first turning point</em>. After it, they cannot go back to how things were.
            </li>
            <li>
              <strong>Act II — confrontation.</strong> The long struggle. Obstacles escalate, plans
              fail, the stakes rise. Somewhere in the middle comes a <em>midpoint</em> turn that
              changes the game; near the end comes the low point, and a <em>second turning point</em>{" "}
              that launches the finale.
            </li>
            <li>
              <strong>Act III — resolution.</strong> The climax, where the central question is
              answered, and a short aftermath showing what has changed.
            </li>
          </ul>

          <h2>The proportions</h2>
          <p>
            In practice, the acts are not equal. The classic split, used by screenwriters for
            decades and visible in a great many novels, is roughly:
          </p>
          <div className="formula">
            Act I ≈ 25 % · Act II ≈ 50 % · Act III ≈ 25 %
            <span className="note">act break 1 at about a quarter of the running time, act break 2 at about three quarters</span>
          </div>
          <p>
            Because they are fractions, you can turn them into minutes or pages. A 120-minute film
            reaches its first turning point around minute 30 and its second around minute 90. A
            320-page novel turns into Act II around page 80, hits its midpoint around page 160, and
            enters Act III around page 240. A five-minute story told aloud has about 75 seconds to
            set itself up.
          </p>
          <p>
            The numbers are a <em>diagnostic</em>, not a law. Many great stories bend them — a long
            first act in a quiet literary novel, a compressed third act in a thriller. But when a
            draft feels wrong, measuring the acts often shows why.
          </p>

          <h2>What goes wrong at each hinge</h2>
          <ul>
            <li><strong>Act I too long</strong> — the reader is still waiting for the story to start. Often the &ldquo;real&rdquo; beginning is the first turning point, and chapters of preamble can go.</li>
            <li><strong>Act I too short</strong> — trouble arrives before we know or care about the person it happens to.</li>
            <li><strong>Act II thin or saggy</strong> — too little struggle to earn the change, or the same struggle repeated without escalation. Unit 5 is devoted to the middle.</li>
            <li><strong>Act III too short</strong> — a rushed climax with no room to land; too long — a story that keeps ending.</li>
          </ul>

          <div className="callout note">
            <span className="co-title">Five acts, eight sequences, four quarters</span>
            <p>
              You will meet other schemes: Shakespeare&rsquo;s five acts, the eight-sequence film
              model, beat sheets with fifteen named beats. Most of them are the three-act skeleton
              with the long middle divided further. Learn this one first; the others will make
              sense as refinements.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Act-Break Timeline",
        intro: (
          <>
            <p>A timeline split into three acts by two draggable breaks. Choose a medium and a length, and read the proportions in percent and in minutes or pages.</p>
            <ul>
              <li>The breaks start in an unbalanced place. Drag them until the diagnosis says &ldquo;classic proportions&rdquo;, then compare with the 25 % and 75 % marks.</li>
              <li>Switch to a 320-page novel: on which page does Act III begin? Where is the midpoint?</li>
              <li>Try a five-minute story told aloud: how many seconds does the setup get? That number matters for the capstone.</li>
            </ul>
          </>
        ),
        Component: ActsLab,
      },
      problems: [
        {
          prompt: "A feature film runs 120 minutes. Using the 25/50/25 split, at roughly which minute should Act II begin?",
          answer: 30,
          unit: "minutes",
          hint: "Act I takes the first quarter of the running time.",
          explain: "25 % of 120 = 30. The first turning point lands about half an hour in.",
        },
        {
          prompt: "A novel is 320 pages long. On roughly which page should Act III begin?",
          answer: 240,
          unit: "pages",
          hint: "Act III starts after 25 % + 50 % = 75 % of the book.",
          explain: "75 % of 320 = 240. The last quarter — about 80 pages — belongs to the climax and its aftermath.",
        },
        {
          prompt: "You will tell a story aloud in 5 minutes. How many seconds does the classic split give your setup?",
          answer: 75,
          unit: "seconds",
          hint: "5 minutes = 300 seconds; take a quarter.",
          explain: "300 × 0.25 = 75 seconds. That is tight: one or two sentences of ordinary world, then the want and the trouble.",
        },
      ],
      quiz: [
        {
          q: "What is the job of the first turning point at the end of Act I?",
          choices: [
            "To introduce the villain's backstory",
            "To lock the character into the story so they cannot go back to how things were",
            "To resolve the central question",
            "To summarise the setup",
          ],
          answer: 1,
          explain:
            "The first turning point commits the hero. After it, the ordinary world is gone and the confrontation begins.",
        },
        {
          q: "In the classic proportions, roughly how much of the running time does Act II take?",
          choices: [
            "A quarter",
            "A third",
            "Three quarters",
            "Half",
          ],
          answer: 3,
          explain:
            "About 25 % setup, 50 % confrontation, 25 % resolution. The middle is the longest act by far.",
        },
        {
          q: "Readers of your draft say 'it took ages to get going'. Measured, Act I is 40 % of the book. What is a likely fix?",
          choices: [
            "Start later — much of the preamble before the first turning point can go",
            "Add a prologue",
            "Lengthen Act III to match",
            "Move the climax to the middle",
          ],
          answer: 0,
          explain:
            "An overlong Act I usually means the real beginning is the first turning point. Cut toward it.",
        },
        {
          q: "What usually happens near the end of Act II?",
          choices: [
            "The character's ordinary world is introduced",
            "The story ends",
            "A low point and a second turning point that launches the finale",
            "Nothing — Act II ends quietly",
          ],
          answer: 2,
          explain:
            "Act II climbs to a low point (often called the dark moment) and a turn that propels the story into the climax.",
        },
        {
          q: "How should a writer treat the 25/50/25 proportions?",
          choices: [
            "As a law every story must obey exactly",
            "As useless — structure kills creativity",
            "As a rule that only applies to films",
            "As a diagnostic that often explains why a draft feels wrong",
          ],
          answer: 3,
          explain:
            "Great stories bend the numbers, but measuring the acts is a quick way to find a slow start or a rushed ending.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "story-shapes",
      unitId: "u2",
      title: "Story Shapes: The Arcs Stories Keep Making",
      subtitle:
        "Plot the hero's fortune from beginning to end and the line is rarely random. A handful of shapes — the rise, the fall, the hole you climb out of — cover a surprising share of the stories ever told.",
      buildsOn: ["three-acts"],
      Theory: () => (
        <>
          <h2>Fortune over time</h2>
          <p>
            Take any story and draw a simple graph: time along the bottom, the main character&rsquo;s
            <strong> fortune</strong> up the side — how well things are going for them, from misery to
            bliss. The novelist Kurt Vonnegut liked to draw these on a blackboard and claimed that
            the shapes repeat. Decades later, researchers tested the idea by measuring the
            emotional tone of the words, section by section, across more than a thousand books. The
            arcs clustered into a small family of basic shapes.
          </p>

          <h2>The six basic shapes</h2>
          <ul>
            <li><strong>Rags to riches</strong> — a steady rise. The underdog climbs.</li>
            <li><strong>Tragedy</strong> (riches to rags) — a steady fall. The slow ruin.</li>
            <li><strong>Man in a hole</strong> — fall, then climb out, usually higher than before. Trouble arrives and is overcome. This is probably the most common shape of all, from fairy tales to buddy comedies.</li>
            <li><strong>Icarus</strong> — rise, then fall. Success that carries the seed of its own ruin.</li>
            <li><strong>Cinderella</strong> — rise, cruel setback, then a greater rise. The fairy tale is the textbook case: the ball, midnight, the slipper.</li>
            <li><strong>Oedipus</strong> — fall, a rise of false hope, then a deeper fall.</li>
          </ul>
          <div className="formula">
            rise · fall · fall–rise · rise–fall · rise–fall–rise · fall–rise–fall
            <span className="note">the six shapes, written as their sequence of turns</span>
          </div>

          <h2>Why shapes are useful</h2>
          <p>
            A shape is not a formula to fill in; it is a promise about <em>emotional rhythm</em>. Once
            a story has fallen into a hole, the reader expects a climb; once it has risen too
            easily, they sense a coming fall. Knowing the shape you are building lets you:
          </p>
          <ul>
            <li><strong>place the turns</strong> — a Cinderella story needs its cruel setback late enough that the final rise is the climax;</li>
            <li><strong>check the ending</strong> — an Icarus story that ends on a rise has quietly turned into something else;</li>
            <li><strong>play against expectation</strong> — let the reader expect a climb out of the hole, then deliver an Oedipus.</li>
          </ul>

          <h2>Shapes inside shapes</h2>
          <p>
            Real stories are rarely one pure curve. Subplots carry their own shapes; the outer story
            can rise while the inner story falls (the hollow victory from Unit 1 is exactly that);
            a novel can be a man-in-a-hole made of smaller man-in-a-hole chapters. The six shapes
            are a vocabulary for talking about the big swing — not a cage.
          </p>

          <div className="callout note">
            <span className="co-title">Flat is not a shape</span>
            <p>
              A story in which the hero&rsquo;s fortune barely moves has no arc to classify, and
              readers feel that as &ldquo;nothing happens&rdquo;. Even quiet literary fiction moves
              its characters&rsquo; fortunes — the swings are internal and small, but they are
              there.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Fortune Plotter",
        intro: (
          <>
            <p>Seven moments of a story and the hero&rsquo;s fortune at each. Drag the points; the classifier compares your curve with the six classic shapes and ghosts the closest one behind it.</p>
            <ul>
              <li>Draw a story you know — a film you saw recently — from memory. Which shape does it come out as?</li>
              <li>Load &ldquo;man in a hole&rdquo;, then drag the last two points down. At what point does it become Oedipus?</li>
              <li>Flatten everything to the middle line and read what the classifier says.</li>
            </ul>
          </>
        ),
        Component: ShapesLab,
      },
      quiz: [
        {
          q: "Trouble arrives, the hero sinks, then climbs out higher than before. Which shape is this?",
          choices: [
            "Icarus",
            "Tragedy",
            "Man in a hole",
            "Oedipus",
          ],
          answer: 2,
          explain:
            "Fall, then rise: the man in a hole, probably the most common shape in storytelling.",
        },
        {
          q: "Which shape is 'rise, cruel setback, greater rise'?",
          choices: [
            "Cinderella",
            "Rags to riches",
            "Icarus",
            "Oedipus",
          ],
          answer: 0,
          explain:
            "The ball, midnight, the slipper: rise, fall, triumph.",
        },
        {
          q: "A rise of success that carries the seed of its own ruin and ends in a fall is…",
          choices: [
            "Cinderella",
            "Man in a hole",
            "Rags to riches",
            "Icarus",
          ],
          answer: 3,
          explain:
            "Rise then fall — named after the boy who flew too close to the sun.",
        },
        {
          q: "What is the main practical use of knowing your story's shape?",
          choices: [
            "It tells you how many chapters to write",
            "It sets expectations about emotional rhythm, so you can place turns or deliberately play against them",
            "It guarantees the book will sell",
            "It replaces the need for character arcs",
          ],
          answer: 1,
          explain:
            "A shape is a promise about rhythm. Knowing it helps you place the turns and check the ending — or subvert expectations on purpose.",
        },
        {
          q: "The hero's fortune barely changes from start to finish. What will readers most likely feel?",
          choices: [
            "That it is a tragedy",
            "That it is a perfect Cinderella story",
            "That nothing happens",
            "That the ending is a surprise",
          ],
          answer: 2,
          explain:
            "Flat fortune has no shape. Even quiet stories move their characters' fortunes, if only internally.",
        },
      ],
    },
  ],
};

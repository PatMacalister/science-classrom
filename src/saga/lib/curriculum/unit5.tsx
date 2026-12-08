import type { UnitModule } from "./types";
import { BeatLab, EscalationLab, ExpositionLab, SceneChainLab } from "@/saga/components/labs/labs-unit5";

export const unit5: UnitModule = {
  unit: {
    id: "u5",
    num: 5,
    title: "Architecture",
    blurb:
      "How a novel holds its shape over three hundred pages: where the big turns fall, how scenes hand momentum to one another, how to survive the middle, and how to build a world without stopping the story to explain it.",
    track: "advanced",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "outlining",
      unitId: "u5",
      title: "Outlining: Planners, Discoverers and Beat Sheets",
      subtitle:
        "Some writers plan every chapter; others find the story by writing it. Both end up needing the same thing — a sense of where the big turns fall in a manuscript of eighty thousand words.",
      buildsOn: ["three-acts", "novel-premise"],
      Theory: () => (
        <>
          <h2>Planners and discoverers</h2>
          <p>
            Writers sort themselves, loosely, into two camps. <strong>Planners</strong> (or
            &ldquo;plotters&rdquo;) outline before drafting: chapter lists, index cards, spreadsheets.
            <strong> Discovery writers</strong> (&ldquo;pantsers&rdquo;, from writing by the seat of
            one&rsquo;s pants) start with a character and a situation and find the plot by writing
            it. Both camps produce great books, and most writers sit somewhere between them.
          </p>
          <p>
            Each has a typical failure. Planners can outline a story so tightly that the draft feels
            like filling in a form and the characters never surprise anyone. Discoverers can write
            eighty thousand words that wander, then face a revision so large it amounts to a second
            novel. The practical middle path: know your <strong>premise</strong>, your{" "}
            <strong>ending</strong> (or a guess at it) and a handful of <strong>big turns</strong> —
            then discover everything between them.
          </p>

          <h2>Beat sheets</h2>
          <p>
            A <strong>beat sheet</strong> lists the major turning points of a story and where they
            usually fall, as a percentage of the whole. Different teachers name and count them
            differently, but nearly all agree on a core that grows out of the three-act structure:
          </p>
          <ul>
            <li><strong>Inciting incident</strong> — around 10 %. Something disturbs the ordinary world.</li>
            <li><strong>First plot point</strong> — around 25 %. The protagonist commits; there is no going back. Act II begins.</li>
            <li><strong>Midpoint</strong> — around 50 %. A revelation or reversal changes the game; the hero often turns from reacting to acting.</li>
            <li><strong>Second plot point</strong> — around 75 %. The darkest moment, or a final piece of information, launches the endgame. Act III begins.</li>
            <li><strong>Climax</strong> — around 90 %. The want is decided, one way or the other.</li>
          </ul>
          <div className="formula">
            position in words = percentage × manuscript length
            <span className="note">page ≈ word position ÷ 250 · e.g. the midpoint of 80,000 words is about word 40,000, page 160</span>
          </div>
          <p>
            Treat the percentages as a <strong>diagnostic</strong>, not a template. If your first
            plot point arrives at 40 %, the opening is probably slow; if the climax comes at 70 %,
            the ending is probably long. Many good books break the pattern on purpose — but their
            authors know they are breaking it.
          </p>

          <h2>How much outline?</h2>
          <p>
            A useful outline for a first novel can fit on <strong>one page</strong>: the premise
            sentence, a paragraph per act, and one line for each of the five beats. Some writers then
            expand it to a line per chapter. Keep it in pencil: the draft will teach you things the
            outline did not know, and an outline that cannot change is a cage, not a map.
          </p>
          <div className="callout note">
            <span className="co-title">The reverse outline</span>
            <p>
              Discovery writers can outline <em>after</em> the draft: one line per chapter saying
              what happens and what changes. The reverse outline shows, at a glance, chapters where
              nothing changes, threads that vanish and beats that arrive at the wrong time — the raw
              material for revision.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Beat Placer",
        intro: (
          <>
            <p>Five beats on a manuscript of eighty thousand words, scattered. Drag each one into place and read its position in words and pages.</p>
            <ul>
              <li>Move the first plot point into its window. On which page does Act II begin in an 80,000-word novel?</li>
              <li>Change the manuscript length to 120,000 words. The percentages stay; what happens to the pages?</li>
              <li>Put the second plot point before the midpoint and read the verdict.</li>
            </ul>
          </>
        ),
        Component: BeatLab,
      },
      problems: [
        {
          prompt: "Your novel will be 80,000 words. At roughly which word should the midpoint fall?",
          answer: 40000,
          unit: "words",
          hint: "The midpoint sits at about 50 % of the manuscript.",
          explain: "50 % of 80,000 = 40,000 words.",
        },
        {
          prompt: "A 90,000-word thriller. At roughly which word should the first plot point fall?",
          answer: 22500,
          unit: "words",
          hint: "The first plot point sits at about 25 %.",
          explain: "25 % of 90,000 = 22,500 words.",
        },
        {
          prompt: "Your inciting incident happens at word 20,000. At 250 words per page, on which page is that?",
          answer: 80,
          unit: "pages",
          hint: "Divide the word position by the words per page.",
          explain: "20,000 ÷ 250 = page 80 — a quarter of the way into an 80,000-word book, which is late for an inciting incident.",
        },
      ],
      quiz: [
        {
          q: "What is a discovery writer?",
          choices: [
            "A writer who researches facts before writing",
            "A writer who finds the plot by writing it, rather than outlining first",
            "A writer who only writes mysteries",
            "A writer who revises every chapter before moving on",
          ],
          answer: 1,
          explain:
            "Discovery writers start with a character and a situation and find the story in the drafting. Planners outline first.",
        },
        {
          q: "Around what percentage of a manuscript does the first plot point usually fall?",
          choices: [
            "About 5 %",
            "About 50 %",
            "About 90 %",
            "About 25 %",
          ],
          answer: 3,
          explain:
            "The first plot point ends Act I at roughly a quarter of the way through: the hero commits, and there is no going back.",
        },
        {
          q: "What typically happens at the midpoint?",
          choices: [
            "A revelation or reversal changes the game, often turning the hero from reacting to acting",
            "The story ends",
            "The ordinary world is introduced",
            "A new protagonist takes over",
          ],
          answer: 0,
          explain:
            "The midpoint turn keeps the long middle from repeating itself.",
        },
        {
          q: "Your first plot point falls at 40 %. What does the beat sheet suggest?",
          choices: [
            "The climax is too early",
            "Nothing — percentages don't matter",
            "The opening is probably slow",
            "The book is too short",
          ],
          answer: 2,
          explain:
            "Used as a diagnostic, a late first plot point points to a long setup before the story's real question arrives.",
        },
        {
          q: "What is a reverse outline?",
          choices: [
            "An outline written from the ending backwards",
            "An outline written after the draft, one line per chapter, to see its shape",
            "A summary of the book for the back cover",
            "An outline of the antagonist's plan",
          ],
          answer: 1,
          explain:
            "One line per finished chapter — what happens, what changes — reveals dead chapters, vanished threads and mistimed beats.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "scene-and-sequel",
      unitId: "u5",
      title: "Scene and Sequel: The Engine of a Chapter",
      subtitle:
        "Big beats give a novel its shape; scenes give it motion. A scene asks a question and answers it badly; a sequel lets the character feel the blow and decide what to do next — which becomes the next scene's goal.",
      buildsOn: ["but-and-therefore", "tension"],
      Theory: () => (
        <>
          <h2>Two units of motion</h2>
          <p>
            A pattern popularised by writing teachers in the mid-twentieth century describes most
            commercial fiction as an alternation of two units:
          </p>
          <ul>
            <li>
              <strong>Scene</strong> — action in story time: <strong>goal</strong> (the viewpoint
              character wants something specific, now), <strong>conflict</strong> (something opposes
              it), <strong>disaster</strong> (the scene ends worse than it began — the goal is
              blocked, or achieved at a terrible price, or a new problem appears).
            </li>
            <li>
              <strong>Sequel</strong> — the aftermath: <strong>reaction</strong> (the character feels
              the blow), <strong>dilemma</strong> (they weigh bad options), <strong>decision</strong>{" "}
              (they choose one). The decision becomes the goal of the next scene.
            </li>
          </ul>
          <div className="formula">
            goal → conflict → disaster → reaction → dilemma → decision → (new) goal → …
            <span className="note">the &ldquo;but&rdquo; and &ldquo;therefore&rdquo; of unit 0, at the scale of a chapter</span>
          </div>

          <h2>Why disaster?</h2>
          <p>
            A scene that ends with the character simply getting what they wanted answers the
            reader&rsquo;s question and releases the tension; the reader can put the book down. A scene
            that ends with &ldquo;no&rdquo; or &ldquo;yes, but&rdquo; or &ldquo;no, and furthermore&rdquo; raises a new
            question. Clean wins belong at the end of the book, or occasionally as a brief breather
            before a larger loss.
          </p>

          <h2>Why sequels?</h2>
          <p>
            Without sequels, a novel becomes a string of action with no room to feel it — readers grow
            numb, and characters seem to act without thinking. Sequels are where readers bond with
            the character: they see the hurt, the weighing, the choice. But a sequel without a
            preceding disaster has nothing to react to, and two sequels in a row are brooding. Sequels
            can be a paragraph or a chapter; in fast genres they shrink, in literary fiction they
            grow.
          </p>
          <div className="callout note">
            <span className="co-title">Checking a chapter</span>
            <p>
              For each scene in a draft, ask: <em>What does the viewpoint character want in this
              scene? What stops them? How is the end worse than the beginning?</em> A scene with no
              answer to the first question is usually a scene where &ldquo;things just happen&rdquo; — the
              most common reason a chapter feels slow even when it is busy.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Scene Chain",
        intro: (
          <>
            <p>Six cards in a chain, each a scene or a sequel. Click a card to change it and follow the momentum trace underneath, link by link.</p>
            <ul>
              <li>The starting chain stalls. Read the note under each card and fix it one link at a time.</li>
              <li>Try &ldquo;all action&rdquo;. Why does momentum fall after the third disaster in a row?</li>
              <li>Build the alternating chain yourself, then put a clean win in the middle. What happens to the trace?</li>
            </ul>
          </>
        ),
        Component: SceneChainLab,
      },
      quiz: [
        {
          q: "What are the three parts of a scene in the scene–sequel model?",
          choices: [
            "Reaction, dilemma, decision",
            "Beginning, middle, end",
            "Setting, character, dialogue",
            "Goal, conflict, disaster",
          ],
          answer: 3,
          explain:
            "The viewpoint character wants something now, something opposes it, and the scene ends worse than it began.",
        },
        {
          q: "Why should most scenes end in some kind of disaster rather than a clean win?",
          choices: [
            "A clean win answers the reader's question and releases the tension",
            "Readers dislike happy characters",
            "Disasters are easier to write",
            "Publishers require it",
          ],
          answer: 0,
          explain:
            "“No” or “yes, but” raises a new question that pulls the reader into the next scene.",
        },
        {
          q: "What does the decision at the end of a sequel become?",
          choices: [
            "The climax of the novel",
            "The goal of the next scene",
            "The theme of the book",
            "The title of the chapter",
          ],
          answer: 1,
          explain:
            "The chain closes: the choice the character makes becomes what they pursue in the next scene.",
        },
        {
          q: "A draft runs one action scene after another with no pauses. What is the likely effect?",
          choices: [
            "Ever-rising excitement",
            "The book becomes shorter",
            "Readers go numb, and characters seem to act without thinking",
            "The point of view becomes unclear",
          ],
          answer: 2,
          explain:
            "Sequels give readers room to feel the blows and to watch the character decide — that is where they bond with them.",
        },
        {
          q: "A chapter is busy but feels slow. Which question most often finds the problem?",
          choices: [
            "Is the chapter long enough?",
            "What does the viewpoint character want in this scene?",
            "Is there enough description?",
            "Is the chapter in the right tense?",
          ],
          answer: 1,
          explain:
            "Without a scene goal, events just happen to the character; there is nothing for the conflict to oppose.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "the-middle",
      unitId: "u5",
      title: "The Middle: Midpoint, Try–Fail Cycles and Escalation",
      subtitle:
        "The middle is half the book and the place most novels die. It survives on attempts that fail and cost more each time, and on a midpoint that changes the game halfway through.",
      buildsOn: ["three-acts", "stakes", "scene-and-sequel"],
      Theory: () => (
        <>
          <h2>Why middles sag</h2>
          <p>
            Beginnings have novelty and endings have payoff; the middle has neither for free. A
            sagging middle almost always has one of three causes: the protagonist is{" "}
            <strong>waiting</strong> instead of trying, the attempts <strong>repeat</strong> at the
            same level, or nothing <strong>changes the game</strong> between the first plot point and
            the second.
          </p>

          <h2>Try–fail cycles</h2>
          <p>
            The engine of a middle is a series of <strong>try–fail cycles</strong>: the protagonist
            tries to get what they want, fails (or succeeds in a way that makes things worse), learns
            something and tries again with a different, bolder approach. Each cycle is one or more
            scene–sequel chains. The essential rule is <strong>escalation</strong>: every attempt
            should cost more than the last — more money, more risk, more relationships, more of the
            character&rsquo;s self-image. A ladder whose rungs stay level is a treadmill.
          </p>
          <div className="formula">
            cost(attempt n+1) &gt; cost(attempt n)
            <span className="note">and each failure should teach the character something that shapes the next attempt</span>
          </div>
          <p>
            Failures come in useful varieties: <strong>&ldquo;no&rdquo;</strong> (the attempt simply fails),{" "}
            <strong>&ldquo;yes, but&rdquo;</strong> (it works, at a price), and <strong>&ldquo;no, and
            furthermore&rdquo;</strong> (it fails and creates a new problem). Varying them keeps the
            cycles from feeling mechanical.
          </p>

          <h2>The midpoint turn</h2>
          <p>
            Halfway through, something should change the nature of the struggle. Common midpoint
            turns: a <strong>revelation</strong> (the protagonist learns what is really going on), a{" "}
            <strong>reversal</strong> (a false victory or a false defeat), a <strong>commitment</strong>{" "}
            (the hero stops reacting and starts acting — chooses to go on the attack). After the
            midpoint, attempts are aimed differently, and that new aim carries the second half of the
            middle to the second plot point.
          </p>
          <div className="callout note">
            <span className="co-title">Pinch points</span>
            <p>
              Some beat sheets add two <em>pinch points</em>, around 37 % and 62 %: moments that
              remind the reader of the antagonist&rsquo;s strength. They are handy when the opposition
              has been offstage for too long — another way of not letting a thread rest.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Escalation Ladder",
        intro: (
          <>
            <p>A bookseller tries to save her shop, five times. Drag each bar to set what the attempt costs her; the ladder flags any rung that doesn&rsquo;t climb.</p>
            <ul>
              <li>The second and fourth attempts don&rsquo;t escalate. Raise them so each costs more than the one before.</li>
              <li>Switch on the midpoint turn. How does the third attempt change — and why does that make the fourth attempt possible?</li>
              <li>Show the escalating middle, then lower the last rung. Why does the climax now feel smaller than the middle?</li>
            </ul>
          </>
        ),
        Component: EscalationLab,
      },
      quiz: [
        {
          q: "Which of these is a common cause of a sagging middle?",
          choices: [
            "Too many chapters in Act I",
            "A first-person narrator",
            "The protagonist waits instead of trying",
            "An inciting incident at 10 %",
          ],
          answer: 2,
          explain:
            "A waiting hero produces a waiting reader. The middle runs on attempts.",
        },
        {
          q: "What is the essential rule of try–fail cycles?",
          choices: [
            "Each attempt should cost more than the last",
            "Each attempt should be the same, to build a pattern",
            "The hero should succeed on the second try",
            "Attempts should be told in summary",
          ],
          answer: 0,
          explain:
            "Escalation: more risk, more loss, more of the self. Level rungs make a treadmill.",
        },
        {
          q: "The hero's plan works — but costs her the trust of her sister. Which kind of failure is this?",
          choices: [
            "“No”",
            "“No, and furthermore”",
            "A clean win",
            "“Yes, but”",
          ],
          answer: 3,
          explain:
            "The attempt succeeds at a price — a classic way to keep a success from releasing all the tension.",
        },
        {
          q: "Which of these is a typical midpoint turn?",
          choices: [
            "The protagonist is introduced",
            "The hero stops reacting and chooses to go on the attack",
            "The story's world is described in detail",
            "The epilogue begins",
          ],
          answer: 1,
          explain:
            "Revelations, reversals and commitments change the nature of the struggle and carry the second half of the middle.",
        },
        {
          q: "The antagonist has been offstage for a third of the book. What do some beat sheets suggest?",
          choices: [
            "A pinch point that reminds the reader of the opposition's strength",
            "Cutting the antagonist",
            "Moving the climax earlier",
            "Switching to omniscient narration",
          ],
          answer: 0,
          explain:
            "Pinch points around 37 % and 62 % keep the opposition present — the same logic as not letting a thread rest too long.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "worldbuilding",
      unitId: "u5",
      title: "Worldbuilding and Exposition: The Iceberg",
      subtitle:
        "Every novel has a world — a fantasy kingdom or a dentist's office in Leeds — and the reader needs to know enough of it to follow the story, but never at the cost of stopping the story to explain.",
      buildsOn: ["show-and-tell", "point-of-view"],
      Theory: () => (
        <>
          <h2>The iceberg</h2>
          <p>
            Ernest Hemingway described his method as an iceberg: the dignity of its movement comes
            from the seven-eighths underwater. For worldbuilding the principle is the same:{" "}
            <strong>know far more than you show</strong>. The history of the city, the rules of the
            magic, how the hospital&rsquo;s rota works — you need it to write with confidence; the reader
            needs a small, well-chosen fraction of it, at the moment it matters.
          </p>
          <p>
            &ldquo;World&rdquo; is not only for fantasy. A legal thriller has the world of the courts, a
            campus novel the world of the university, a family saga the world of one family&rsquo;s
            unwritten rules. Each needs the same handling.
          </p>

          <h2>Exposition and how it goes wrong</h2>
          <p>
            <strong>Exposition</strong> is information the reader needs that isn&rsquo;t happening on
            the page: background, history, how things work. It goes wrong in two classic ways:
          </p>
          <ul>
            <li><strong>The info-dump</strong> — pages of history before or in the middle of the action. The story stops; the reader is asked to study.</li>
            <li><strong>&ldquo;As you know, Bob&rdquo;</strong> — characters telling each other things they both already know, purely so the reader can overhear. Readers notice; it sounds like nobody talks.</li>
          </ul>
          <p>
            The opposite failure is real too: so little exposition that the reader cannot picture
            where they are or why anything matters. The aim is a <strong>dose</strong>, not a
            ban.
          </p>

          <h2>Feeding it in</h2>
          <ul>
            <li><strong>Need before knowledge.</strong> Explain a thing when the reader wants to know it — ideally just after they have become curious about it.</li>
            <li><strong>Through action.</strong> Show the rule working (she pays for bread with a memory) before or instead of stating it.</li>
            <li><strong>Through the viewpoint.</strong> A character notices what is unusual <em>to them</em>; a local doesn&rsquo;t explain their own street. An outsider character (a newcomer, an apprentice) can legitimately ask.</li>
            <li><strong>Through conflict.</strong> Information delivered in an argument carries tension; information delivered in a lecture carries none.</li>
            <li><strong>In small pieces.</strong> A sentence here, a clause there. Readers assemble worlds with remarkable skill from fragments.</li>
          </ul>
          <div className="formula">
            show the rule working → let the reader wonder → explain only what the next scene needs
          </div>
          <div className="callout note">
            <span className="co-title">A test for every paragraph of exposition</span>
            <p>
              Ask: <em>Does the reader need this to understand the next scene?</em> If not, it can
              almost always wait — and often, by the time it would be needed, the story has already
              shown it.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Exposition Dose",
        intro: (
          <>
            <p>A city where memories are money. Set how much world-building each page carries and how it is delivered; watch reader patience and reader orientation over the first thirty pages.</p>
            <ul>
              <li>Start with a heavy info-dump. When does patience collapse?</li>
              <li>Drop the dose to zero. The reader is patient — but are they oriented?</li>
              <li>Switch to woven into action and raise the dose. Why can woven exposition carry far more world before patience suffers?</li>
            </ul>
          </>
        ),
        Component: ExpositionLab,
      },
      quiz: [
        {
          q: "What does the iceberg principle mean for worldbuilding?",
          choices: [
            "Only cold settings work in fiction",
            "Put all the world's history in the first chapter",
            "Know far more about the world than you show on the page",
            "Never describe the setting",
          ],
          answer: 2,
          explain:
            "Your knowledge makes the writing confident; the reader gets a small, well-chosen fraction.",
        },
        {
          q: "Two characters explain to each other how the city's currency works, though both have lived there all their lives. What is this called?",
          choices: [
            "Free indirect speech",
            "Foreshadowing",
            "A sequel",
            "“As you know, Bob” dialogue",
          ],
          answer: 3,
          explain:
            "Characters telling each other what they both know, so the reader can overhear — readers notice the artifice.",
        },
        {
          q: "When is the best moment to explain something about the world?",
          choices: [
            "When the reader has become curious about it and needs it for what comes next",
            "In a prologue, before the story begins",
            "In an appendix",
            "Whenever the author thinks of it",
          ],
          answer: 0,
          explain:
            "Need before knowledge: explanation lands when it answers a question the reader is already asking.",
        },
        {
          q: "Why is an outsider character (a newcomer, an apprentice) useful for exposition?",
          choices: [
            "They can narrate in omniscient",
            "They can legitimately ask questions a local never would",
            "They make the book longer",
            "They are always the villain",
          ],
          answer: 1,
          explain:
            "A local doesn't explain their own street; a newcomer has every reason to ask.",
        },
        {
          q: "You cut nearly all exposition from your opening. What is the risk?",
          choices: [
            "None — less is always better",
            "The book will be too long",
            "The point of view will slip",
            "Readers can't picture where they are or why anything matters",
          ],
          answer: 3,
          explain:
            "The aim is a dose, not a ban. Too little leaves readers disoriented.",
        },
      ],
    },
  ],
};

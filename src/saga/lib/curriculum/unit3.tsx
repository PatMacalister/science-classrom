import type { UnitModule } from "./types";
import { ListenerLogLab, PlantsLab, ShowTellLab } from "@/saga/components/labs/labs-unit3";

export const unit3: UnitModule = {
  unit: {
    id: "u3",
    num: 3,
    title: "Telling",
    blurb:
      "From the skeleton to the skin: when to slow down into a scene and when to sweep through in summary, how to plant what you will pay off — and then the real test, a story told aloud to a person.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "show-and-tell",
      unitId: "u3",
      title: "Show and Tell: Scene, Summary and the Telling Detail",
      subtitle:
        "“Show, don't tell” is half a rule. Every story both shows and tells; the craft is choosing which stretch of time gets a whole page and which gets a sentence — and letting details carry the feeling.",
      buildsOn: ["tension"],
      Theory: () => (
        <>
          <h2>Two speeds of storytelling</h2>
          <p>
            Every passage of a story covers some amount of <strong>story time</strong> — the time
            that passes for the characters — in some amount of <strong>page time</strong>, the words
            it takes to read. The ratio between them is the story&rsquo;s speed, and there are two
            basic gears:
          </p>
          <ul>
            <li>
              <strong>Summary</strong> covers a lot of story time in few words: <em>&ldquo;For three
              years he visited her every Sunday.&rdquo;</em> It is fast, efficient and distant — the
              narrator stands back and reports.
            </li>
            <li>
              <strong>Scene</strong> plays story time out at roughly the speed it happens: dialogue,
              gesture, moment by moment. It is slow, vivid and close — the reader stands in the room.
            </li>
          </ul>
          <p>
            Between them lie half-scenes (an afternoon in a paragraph), and beyond scene lies{" "}
            <strong>slow motion</strong>, where a few seconds are stretched over a page because they
            matter more than whole years.
          </p>
          <div className="formula">
            speed = story time ÷ words
            <span className="note">summary: years per paragraph · scene: minutes per paragraph · slow motion: seconds per paragraph</span>
          </div>

          <h2>Dramatise the turns, summarise the stretches</h2>
          <p>
            The rule of thumb is simple: <strong>use scene where things change</strong> — the
            decisions, confrontations and revelations, the moments where the story turns — and{" "}
            <strong>use summary to get between them</strong>. A writer who dramatises everything
            produces a draft that is slow and shapeless, because no moment is more vivid than any
            other. A writer who summarises everything produces a synopsis. The reader learns what
            matters from where the story slows down.
          </p>

          <h2>Showing feelings: the telling detail</h2>
          <p>
            The famous advice &ldquo;show, don&rsquo;t tell&rdquo; is mostly about <em>emotion</em>.
            <em> &ldquo;He was overwhelmed with grief&rdquo;</em> informs the reader; it does not make
            them feel anything. Showing means giving the reader the evidence — what the character
            does, says, notices, fails to say — and letting them infer the feeling themselves. The
            inference is what makes it felt.
          </p>
          <p>
            The best evidence is the <strong>telling detail</strong>: one specific, slightly
            surprising concrete thing that implies a whole picture. Not &ldquo;she was poor&rdquo; but
            the cardboard in her shoe. Not &ldquo;he loved the house&rdquo; but the height marks on the
            pantry door. One precise detail beats a paragraph of adjectives, because the reader builds
            the rest — and believes it, since they built it.
          </p>

          <div className="callout note">
            <span className="co-title">When telling is right</span>
            <p>
              Telling is not a crime. Summary is the right tool for transitions, background and
              anything the reader needs to know but not experience. A single told sentence can also
              land hard <em>after</em> a shown scene — the reader has already felt it; the narrator
              naming it can be a quiet release. What fails is telling <em>instead of</em> showing at
              the moments that matter.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Scene/Summary Dial",
        intro: (
          <>
            <p>One family story told at five speeds — from three years in a paragraph to eight seconds in a paragraph — and a switch between a feeling that is told and one that is shown.</p>
            <ul>
              <li>Turn the dial from left to right with the feeling &ldquo;told&rdquo;. Watch story time per word fall from days to fractions of a second.</li>
              <li>Now switch to &ldquo;shown&rdquo; at each stop. Which details carry the feeling without naming it?</li>
              <li>Where in this story would <em>you</em> spend the page time? Which stops would you summarise?</li>
            </ul>
          </>
        ),
        Component: ShowTellLab,
      },
      quiz: [
        {
          q: "“For three years he visited her every Sunday.” What mode is this?",
          choices: [
            "Summary — a lot of story time in few words",
            "Scene",
            "Slow motion",
            "Dialogue",
          ],
          answer: 0,
          explain:
            "Three years in one sentence: summary, the fast and distant gear.",
        },
        {
          q: "Where should a story usually switch into full scene?",
          choices: [
            "Everywhere, for maximum vividness",
            "During travel and transitions",
            "When background information is needed",
            "At the moments where the story turns — decisions, confrontations, revelations",
          ],
          answer: 3,
          explain:
            "Dramatise the turns, summarise the stretches. The reader learns what matters from where the story slows down.",
        },
        {
          q: "Why does “He was overwhelmed with grief” usually land weaker than a shown version?",
          choices: [
            "Grief is not a suitable subject",
            "The sentence is too short",
            "It informs the reader of the feeling instead of giving evidence they infer it from",
            "It is written in the past tense",
          ],
          answer: 2,
          explain:
            "Feelings are felt when the reader infers them from evidence — actions, details, silences — rather than being told them.",
        },
        {
          q: "Which is the best example of a telling detail?",
          choices: [
            "She was a very poor woman",
            "She folded a piece of cardboard into her shoe before going out",
            "She had many difficulties in life",
            "Poverty was a big part of her existence",
          ],
          answer: 1,
          explain:
            "One concrete, specific, slightly surprising detail implies the whole picture — and the reader builds the rest.",
        },
        {
          q: "When is summary (telling) the right choice?",
          choices: [
            "For transitions and background the reader needs to know but not experience",
            "Never — always show",
            "Only for the climax",
            "Only in dialogue",
          ],
          answer: 0,
          explain:
            "Summary is efficient and right for stretches between the turns. What fails is telling instead of showing at the moments that matter.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "setup-and-payoff",
      unitId: "u3",
      title: "Setup and Payoff: Endings That Feel Earned",
      subtitle:
        "A satisfying ending feels both surprising and inevitable. The trick is planted earlier: details placed in plain sight that the climax will need — and nothing on the wall that never fires.",
      buildsOn: ["but-and-therefore", "show-and-tell"],
      Theory: () => (
        <>
          <h2>Plant early, pay off late</h2>
          <p>
            A <strong>setup</strong> (or <em>plant</em>) is a detail, skill, object or fact introduced
            early in a story. A <strong>payoff</strong> is the later moment where it turns out to
            matter. The grandmother who hides spare keys in the flour tin in chapter one; the locked
            cellar in chapter twenty. When the payoff comes, the reader feels two things at once —
            surprise (&ldquo;I didn&rsquo;t see that coming&rdquo;) and rightness (&ldquo;but of course&rdquo;).
            That double feeling is what people mean when they call an ending <em>earned</em>.
          </p>
          <div className="formula">
            earned ending = surprising + inevitable
            <span className="note">the payoff surprises; the plant, remembered, makes it inevitable</span>
          </div>

          <h2>Chekhov&rsquo;s gun, in both directions</h2>
          <p>
            Anton Chekhov is credited with the advice that a gun hanging on the wall in the first act
            must go off by the last. It works in both directions:
          </p>
          <ul>
            <li>
              <strong>Every payoff needs a plant.</strong> If the heroes are saved at the climax by a
              helicopter nobody mentioned before, the ending is unearned — the Greek theatre&rsquo;s{" "}
              <em>deus ex machina</em>, a god lowered by crane to sort things out. Plant the cousin who
              flies coastguard helicopters in act one and the same rescue becomes satisfying.
            </li>
            <li>
              <strong>Every prominent plant needs a payoff.</strong> A detail the story lingers on —
              the cracked bell nobody rings — creates an expectation. If it never matters, the reader
              feels cheated, or at least distracted. Either pay it off or cut it.
            </li>
          </ul>

          <h2>Hiding the plant in plain sight</h2>
          <p>
            A plant that is too obvious gives the ending away; a plant that is invisible doesn&rsquo;t
            count. The craft is to make the plant <em>do another job</em> when it first appears, so
            the reader files it under something else:
          </p>
          <ul>
            <li>Use it to characterise: the keys in the flour tin first tell us Gran is eccentric and secretive.</li>
            <li>Use it for humour or atmosphere: the dog that barks at everyone is a running joke.</li>
            <li>Bury it in a list, or put it just before a bigger distraction.</li>
            <li>Show it more than once in small ways (the rule of three), so it is in the reader&rsquo;s memory without being in their spotlight.</li>
          </ul>

          <h2>Payoffs that turn the plant around</h2>
          <p>
            The richest payoffs don&rsquo;t just use the plant; they <em>reinterpret</em> it. The dog
            that barks at every stranger pays off when it <em>doesn&rsquo;t</em> bark — so the thief was
            no stranger. The reader&rsquo;s understanding of the whole story shifts. Mystery writers
            live on this kind of payoff, and it works just as well for emotional revelations: the
            mother&rsquo;s habit of saving every receipt, which looked like stinginess, turns out to have
            been how she kept track of the debt she was quietly paying off for her son.
          </p>
          <div className="callout note">
            <span className="co-title">Plants are often added in revision</span>
            <p>
              Writers rarely plant everything on the first pass. More often the ending arrives in the
              draft and then the writer goes back to plant what it needs. If your climax depends on
              a skill, a key or a person, search the first act for where it should first appear.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Plants and Payoffs",
        intro: (
          <>
            <p>A small coastal mystery, cut into setups from act one and payoffs from act three. Connect each payoff to the plant that earns it — and then revise act one to fix what is left over.</p>
            <ul>
              <li>Click a plant, then a payoff, to draw a link. Green links hold; red ones don&rsquo;t fit.</li>
              <li>Two problems remain however you connect: an unfired gun and a payoff from nowhere. Find them.</li>
              <li>Use the two act-one revisions below the board to get every gun firing and every payoff earned.</li>
            </ul>
          </>
        ),
        Component: PlantsLab,
      },
      quiz: [
        {
          q: "What two feelings does an earned payoff create at once?",
          choices: [
            "Fear and relief",
            "Surprise and a sense of inevitability",
            "Confusion and curiosity",
            "Boredom and recognition",
          ],
          answer: 1,
          explain:
            "The payoff surprises, and the remembered plant makes it feel inevitable: 'I didn't see that coming — but of course.'",
        },
        {
          q: "The heroes are rescued at the climax by a helicopter that was never mentioned before. What is the problem?",
          choices: [
            "Helicopters are a cliché",
            "The rescue is too fast",
            "The payoff has no plant, so it feels unearned — a deus ex machina",
            "The climax should be in the middle",
          ],
          answer: 2,
          explain:
            "A payoff with no setup is a god lowered by crane. Plant the means of rescue earlier and the same moment satisfies.",
        },
        {
          q: "Your first act lingers on a cracked church bell that never matters later. What should you do?",
          choices: [
            "Leave it — readers won't notice",
            "Mention it more often",
            "Explain in the last chapter that it didn't matter",
            "Either pay it off or cut it",
          ],
          answer: 3,
          explain:
            "Chekhov's gun cuts both ways: a prominent plant creates an expectation that must be honoured or removed.",
        },
        {
          q: "What is the best way to hide a plant in plain sight?",
          choices: [
            "Give it another job when it first appears — characterisation, humour or atmosphere",
            "Put it in bold",
            "Mention it only once, at the climax",
            "Have a character announce that it will be important later",
          ],
          answer: 0,
          explain:
            "A plant that seems to be doing something else gets filed away by the reader — and remembered when it pays off.",
        },
        {
          q: "The dog that barks at every stranger stays silent on the night of the theft. Why is this an especially strong payoff?",
          choices: [
            "Dogs are popular with readers",
            "It reinterprets the plant, changing how the reader understands the story",
            "It adds a new character",
            "It replaces the climax",
          ],
          answer: 1,
          explain:
            "The richest payoffs turn the plant around: the silence means the thief was someone the dog knew.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "tell-a-story",
      unitId: "u3",
      title: "Capstone: Tell a Story to a Real Listener",
      subtitle:
        "Everything so far, in one honest test: a story of about five hundred words, told aloud to a person in under five minutes. Watch their face — it is the most precise instrument a storyteller will ever own.",
      buildsOn: ["what-is-a-story", "three-acts", "setup-and-payoff"],
      Theory: () => (
        <>
          <h2>Why aloud, why to a person</h2>
          <p>
            Stories were spoken long before they were written, and the spoken version is still the
            fastest teacher there is. On the page, a slack paragraph hides; told aloud, it shows up
            instantly on the listener&rsquo;s face — eyes drifting to the window, a polite nod that
            comes a beat too late. Equally, when you hit something that works, you will see them lean
            in, go still, laugh, wince. No feedback form is as precise.
          </p>

          <h2>Choosing the story</h2>
          <p>
            Pick something small and true-ish: an afternoon, a mistake, a night something went
            wrong. Five hundred words is roughly three and a half minutes of relaxed speech. Before
            writing, answer the three questions from Unit 0 in one line each:
          </p>
          <div className="formula">
            WANT: who wants what? · OBSTACLE: what stands in the way? · CHANGE: what is different at the end?
            <span className="note">if any line is empty, choose another story or find the missing ingredient before writing</span>
          </div>
          <p>
            Then check the chain (Unit 0): can you join the beats with &ldquo;but&rdquo; and
            &ldquo;therefore&rdquo;? Check the stakes (Unit 1): will the listener know early what could
            be lost? Check the shape (Unit 2): where is the low point, and is the highest moment near
            the end? Check the telling (Unit 3): which moment deserves slow motion — and is there one
            plant that the ending pays off?
          </p>

          <h2>Telling it</h2>
          <ul>
            <li><strong>Don&rsquo;t read it; tell it.</strong> Know the beats, not the sentences. Eye contact is half of oral storytelling.</li>
            <li><strong>Start close to the trouble.</strong> In a five-minute story the setup gets about 75 seconds (you calculated it in Unit 2). Begin with the want.</li>
            <li><strong>Slow down at the turn.</strong> Spoken slow motion is literally slower speech and more detail. Speed up through the stretches.</li>
            <li><strong>Land the ending and stop.</strong> The most common oral mistake is explaining the story after telling it. Say the last line and be quiet.</li>
          </ul>

          <h2>Watching and revising</h2>
          <p>
            While you tell, keep half an eye on your listener and remember two or three moments when
            they leaned in and two or three when they drifted. Immediately afterwards, log them in
            the lab below, while you still remember. The deepest dip is where to revise first — cut
            it, speed it up, or give it a stake. Then revise the written version once and, if you
            can, tell it again to someone new. The second telling is almost always better, and
            you&rsquo;ll be able to say exactly why.
          </p>
          <div className="callout note">
            <span className="co-title">Ask one question, not ten</span>
            <p>
              Afterwards, don&rsquo;t ask &ldquo;Did you like it?&rdquo; — people are kind. Ask
              &ldquo;Where did you start wanting to know what happened?&rdquo; and &ldquo;Was there a
              bit where your mind wandered?&rdquo; Specific questions get honest answers.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Listener Log",
        intro: (
          <>
            <p>A timeline of your telling. Right after you have told your story, click to log where the listener leaned in and where they drifted; the trace shows where to revise first.</p>
            <ul>
              <li>Not told it yet? Load the example log to see how it reads, then clear it.</li>
              <li>Set how long you actually talked. Anything past five minutes is shaded: cut before you retell.</li>
              <li>The checklist below is the real exercise; tick each step as you do it, and the lesson completes.</li>
            </ul>
          </>
        ),
        Component: ListenerLogLab,
      },
      checklist: [
        { id: "three-lines", text: "Write the three lines — WANT, OBSTACLE, CHANGE — for a small story you know, one sentence each." },
        { id: "draft", text: "Draft the story in about 500 words, joining every beat with an honest 'but' or 'therefore', with one plant the ending pays off." },
        { id: "tell", text: "Tell it aloud — not read — to a real listener, in under five minutes." },
        { id: "observe", text: "Note at least two moments where they leaned in and two where they drifted, and log them in the lab." },
        { id: "ask", text: "Ask one specific question afterwards: 'Where did you start wanting to know what happened?'" },
        { id: "revise", text: "Revise the written story once, starting at the deepest dip — cut it, speed it up or give it a stake." },
      ],
    },
  ],
};

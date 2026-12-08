import type { UnitModule } from "./types";
import { PovLab, PremiseLab, WeaveLab } from "@/saga/components/labs/labs-unit4";

export const unit4: UnitModule = {
  unit: {
    id: "u4",
    num: 4,
    title: "From Story to Novel",
    blurb:
      "A novel is not a long story; it is a story with room in it. Find an idea big enough to fill the room, choose the camera that will film it, and fill it with people who want things of their own.",
    track: "advanced",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "novel-premise",
      unitId: "u4",
      title: "The Novel-Sized Idea: Premise and Length",
      subtitle:
        "Most failed novels fail at the idea: too small to sustain three hundred pages, or too vague to write the first one. A one-sentence premise tests the idea before you spend a year on it.",
      buildsOn: ["what-is-a-story", "stakes"],
      Theory: () => (
        <>
          <h2>What makes an idea novel-sized</h2>
          <p>
            Everything in the storytelling core applies to novels — want, obstacle, change, cause,
            tension. What changes is <strong>capacity</strong>. A short story can live on one
            situation and one turn. A novel needs an idea with enough room in it to sustain many
            turns: a want that can be attacked from several directions, a cast whose own wants
            collide, a world or situation that keeps producing complications. Ideas lack this room in
            two typical ways:
          </p>
          <ul>
            <li><strong>Too small</strong> — one problem, one solution. You will finish the plot by chapter six and pad the rest.</li>
            <li><strong>Too vague</strong> — a setting or a theme without a want: &ldquo;a novel about grief&rdquo;, &ldquo;a novel set in a lighthouse&rdquo;. There is nothing yet to write the first scene about.</li>
          </ul>

          <h2>The one-sentence premise</h2>
          <p>
            Before outlining, compress the idea into a single sentence that names a{" "}
            <strong>specific protagonist</strong>, their <strong>want</strong>, the main{" "}
            <strong>obstacle</strong> and the <strong>stakes</strong>:
          </p>
          <div className="formula">
            [protagonist] must [want], but [obstacle] — or [stakes]
            <span className="note">aim for 25–40 words; if it needs a second sentence, the idea is probably not clear yet</span>
          </div>
          <p>
            <em>A retired midwife must find a child born in secret forty years ago, but the only record
            burned with the old hospital — or an innocent man hangs for someone else&rsquo;s crime.</em>{" "}
            Notice how much the sentence already tells you: the genre (crime), the cast (the midwife,
            the child, the accused, whoever hid the birth), the engine of complication (no records,
            so every answer must come from a person who has a reason to lie), and a ticking clock.
          </p>
          <p>
            The premise is a tool, not a pitch. Use it to test whether the idea has the four parts,
            to check every later plot decision against (&ldquo;does this scene serve the
            want?&rdquo;), and to explain the book to yourself on the bad days in the middle.
          </p>

          <h2>How long is a novel?</h2>
          <p>
            Manuscripts are measured in <strong>words</strong>, not pages, because page counts depend
            on typesetting. As a rough guide, publishers&rsquo; expectations for adult fiction by
            genre are often quoted in these bands:
          </p>
          <ul>
            <li>Romance, crime: about 70,000–90,000 words</li>
            <li>Thriller: about 80,000–100,000</li>
            <li>Literary fiction: about 70,000–100,000</li>
            <li>Fantasy and science fiction: about 100,000–130,000 (worlds take words)</li>
            <li>Below about 40,000 words a story is usually called a <em>novella</em>; below about 17,500, a <em>short story</em> (the exact thresholds vary by organisation)</li>
          </ul>
          <p>
            These bands are not laws, and they matter more for a first book than for an established
            author. But they help you size the idea. At roughly 250 words to a printed page, 80,000
            words is about 320 pages; split into chapters of 3,000–4,000 words, it is twenty to
            twenty-five chapters.
          </p>

          <div className="callout note">
            <span className="co-title">What makes an idea bigger</span>
            <p>
              Scope grows with three things: the <strong>cast</strong> (each character with their own
              want can carry a subplot), the <strong>world</strong> (an invented world or unfamiliar
              setting costs words to show) and the number of <strong>threads</strong> the stakes can
              support. A small idea can be grown by adding a second point of view or a subplot that
              pressures the main one — not by padding.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Premise Builder",
        intro: (
          <>
            <p>Assemble a premise from four parts. Each part brings weight — cast, world, subplot threads — and the gauge estimates how many words the idea naturally wants, against the genre&rsquo;s usual band.</p>
            <ul>
              <li>Swap only the stakes from the family farm to two kingdoms at war. Watch the scope jump.</li>
              <li>Find a combination that is too small for a novel. Then grow it by changing one part — which part does the most?</li>
              <li>Switch genres with the same premise. Is it a fantasy-sized idea or a crime-sized one?</li>
            </ul>
          </>
        ),
        Component: PremiseLab,
      },
      problems: [
        {
          prompt: "A crime novel is planned at 85,000 words. At roughly 250 words per printed page, how many pages is that?",
          answer: 340,
          unit: "pages",
          hint: "Divide the word count by the words per page.",
          explain: "85,000 ÷ 250 = 340 pages.",
        },
        {
          prompt: "An 80,000-word manuscript is split into chapters of about 3,200 words. How many chapters is that?",
          answer: 25,
          unit: "chapters",
          hint: "Total words ÷ words per chapter.",
          explain: "80,000 ÷ 3,200 = 25 chapters.",
        },
        {
          prompt: "Your fantasy draft is 64,000 words, and the genre's usual band starts at 100,000. How many more words would bring it to the bottom of the band?",
          answer: 36000,
          unit: "words",
          hint: "Subtract what you have from the target.",
          explain: "100,000 − 64,000 = 36,000 words — about a third more book. Grow it with a subplot or a second viewpoint, not padding.",
        },
      ],
      quiz: [
        {
          q: "What are the four parts of a working one-sentence premise in this lesson?",
          choices: [
            "Setting, theme, genre and title",
            "Beginning, middle, end and epilogue",
            "Protagonist, want, obstacle and stakes",
            "Narrator, tense, length and audience",
          ],
          answer: 2,
          explain:
            "A specific protagonist, what they must do, what stands in the way and what is lost if they fail.",
        },
        {
          q: "“A novel about grief, set in a lighthouse.” What is the main problem with this idea as it stands?",
          choices: [
            "Lighthouses are overused",
            "It has a theme and a setting but no want, so there is nothing to write the first scene about",
            "Grief is too sad for a novel",
            "It is too long for a premise",
          ],
          answer: 1,
          explain:
            "A theme and a place are not yet a story. Someone has to want something, and something has to be in the way.",
        },
        {
          q: "Why are manuscripts measured in words rather than pages?",
          choices: [
            "Page counts depend on typesetting; word counts don't",
            "Words are easier to count by hand",
            "Publishers pay per word",
            "Pages are only used for poetry",
          ],
          answer: 0,
          explain:
            "The same text can fill 250 or 400 pages depending on font and layout. Words are a stable measure.",
        },
        {
          q: "Which genre usually runs longest, according to common industry guidance?",
          choices: [
            "Romance",
            "Crime",
            "Literary fiction",
            "Fantasy",
          ],
          answer: 3,
          explain:
            "Fantasy and science fiction often run 100,000–130,000 words: invented worlds take words to show.",
        },
        {
          q: "Your idea feels too small for a novel. What is the best way to grow it?",
          choices: [
            "Add descriptions to every scene",
            "Add a subplot or second viewpoint that puts pressure on the main plot",
            "Repeat the climax twice",
            "Make every chapter longer",
          ],
          answer: 1,
          explain:
            "Scope grows with cast, world and threads. A subplot that complicates the main want adds story, not padding.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "point-of-view",
      unitId: "u4",
      title: "Point of View: Choosing the Camera",
      subtitle:
        "Before the first sentence of a novel, you decide whose eyes we look through and how close we stand. That choice decides what the book can know, what it must hide, and how intimate it can ever be.",
      buildsOn: ["voice"],
      Theory: () => (
        <>
          <h2>The camera and the head</h2>
          <p>
            <strong>Point of view</strong> (POV) is two decisions at once: <em>whose</em> perspective
            the story is told from, and <em>how close</em> the narration stands to that person&rsquo;s
            mind. Every POV opens some doors and locks others. The novelist&rsquo;s job is to pick the
            one whose locked doors help the story — mysteries need some doors locked.
          </p>

          <h2>The main options</h2>
          <ul>
            <li>
              <strong>First person</strong> — &ldquo;I watched the wine spread across the cloth.&rdquo; The
              narrator is a character. Maximum intimacy and voice; strictly limited to what that
              person perceives, remembers or guesses. Readers cannot see into anyone else&rsquo;s head.
            </li>
            <li>
              <strong>Close third person</strong> — &ldquo;She watched the wine spread. Of course it
              was Ben.&rdquo; Uses &ldquo;he&rdquo; or &ldquo;she&rdquo; but sits inside one character at a
              time, often slipping into their thoughts without &ldquo;she thought&rdquo; (free indirect
              speech). Nearly as intimate as first person, but lets the author switch to another
              viewpoint character at a chapter or scene break.
            </li>
            <li>
              <strong>Omniscient</strong> — a narrator who knows everything: every mind, what happens
              offstage, even the future. Wide, wise and flexible, at the cost of closeness; the risk
              is &ldquo;head-hopping&rdquo;, jumping between minds so quickly the reader belongs nowhere.
            </li>
            <li>
              <strong>Objective</strong> (camera eye) — only what could be filmed: actions and
              dialogue, no thoughts. Cool and mysterious; readers must infer every feeling from
              behaviour.
            </li>
          </ul>

          <h2>Tense is part of the camera</h2>
          <p>
            <strong>Past tense</strong> is the default of storytelling and feels invisible to most
            readers. In first person it also implies a narrator looking back — who therefore
            <em> may</em> know how it all ends: &ldquo;I didn&rsquo;t know yet that it was the last dinner
            we would ever share.&rdquo; That hindsight is a powerful tool for foreshadowing. <strong>Present
            tense</strong> gives immediacy — nobody knows how it ends, not even the narrator — and is
            common in contemporary and young-adult fiction. Neither is better; mixing them by
            accident is worse than either.
          </p>
          <div className="formula">
            what the reader can know = what the viewpoint can know
            <span className="note">first and close third: only what this person perceives or thinks · objective: only what is visible · omniscient: everything</span>
          </div>

          <h2>Choosing</h2>
          <p>
            Ask: <em>Whose story is this — who changes most?</em> That person is the natural viewpoint.
            <em> What must the reader not know until the end?</em> A viewpoint who knows it can&rsquo;t be
            used without cheating. <em>How big is the world?</em> Epic stories with armies and courts
            often need several close-third viewpoints, one per chapter. Then hold to your choice: a
            POV that slips (one paragraph in Ada&rsquo;s head in a chapter that belongs to Ben) is one
            of the most common reasons editors put a manuscript down.
          </p>
          <div className="callout note">
            <span className="co-title">Multiple viewpoints, one per scene</span>
            <p>
              Many novels use two to four close-third viewpoint characters. The house rule most
              writers follow: <strong>one head per scene</strong>, and a visible break (a chapter or a
              line space) before switching. Each viewpoint character should want something different,
              or the extra heads add pages without adding story.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Viewpoint Camera",
        intro: (
          <>
            <p>One dinner, four diners, eight pieces of information. Choose a viewpoint, click a diner to step into their head, and see what the page can and cannot say.</p>
            <ul>
              <li>Start in close third with Ada. Then click Dev: who saw Clara take the fork?</li>
              <li>Switch to first person and toggle the tense. Which piece of information appears only in the past tense — and why?</li>
              <li>Go objective, then omniscient. What does the mystery gain or lose?</li>
            </ul>
          </>
        ),
        Component: PovLab,
      },
      quiz: [
        {
          q: "In close third person, what can the narration reveal?",
          choices: [
            "Everything any character thinks",
            "Only dialogue and actions",
            "The thoughts and perceptions of the current viewpoint character",
            "The future of every character",
          ],
          answer: 2,
          explain:
            "Close third sits inside one character at a time: what they see, think and feel — nobody else's mind.",
        },
        {
          q: "A first-person narrator says: 'I didn't know yet that it was our last dinner.' What makes this possible?",
          choices: [
            "Past tense implies a narrator looking back who can know how it ended",
            "First person always knows the future",
            "Present tense allows hindsight",
            "It is a point-of-view error",
          ],
          answer: 0,
          explain:
            "A retrospective first-person narrator tells the story after the fact, so hindsight and foreshadowing are available.",
        },
        {
          q: "What is 'head-hopping'?",
          choices: [
            "Switching chapters between two viewpoint characters",
            "Using first person in a sequel",
            "Writing in present tense",
            "Jumping between characters' minds within a scene, so the reader belongs nowhere",
          ],
          answer: 3,
          explain:
            "Rapid unannounced switches between minds are the classic risk of omniscient narration. Most writers keep one head per scene.",
        },
        {
          q: "Your mystery depends on the reader not knowing who the thief is. Which viewpoint is hardest to use without cheating?",
          choices: [
            "An objective camera",
            "The thief's own close-third or first-person viewpoint",
            "The detective's close third",
            "An innocent bystander's first person",
          ],
          answer: 1,
          explain:
            "A viewpoint who knows the secret must either reveal it or hide their own thoughts — which readers experience as a cheat.",
        },
        {
          q: "What does the objective (camera-eye) viewpoint leave out?",
          choices: [
            "All thoughts — readers infer feelings from behaviour and dialogue",
            "All dialogue",
            "All description of the setting",
            "All actions",
          ],
          answer: 0,
          explain:
            "The camera records only what could be filmed. It is cool and mysterious; every feeling must be read from outside.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "cast-and-subplots",
      unitId: "u4",
      title: "Cast and Subplots: Weaving the A, B and C Plots",
      subtitle:
        "A novel's supporting characters are not furniture; each one wants something, and their wants make subplots. Woven well, the threads cross, pressure one another and all come home at the end.",
      buildsOn: ["want-and-need", "novel-premise"],
      Theory: () => (
        <>
          <h2>Everybody wants something</h2>
          <p>
            In a short story, minor characters can be functions — the waiter, the neighbour. A novel
            has room for them to be people, and readers notice when they aren&rsquo;t. The simplest test
            for any significant supporting character: <strong>what do they want, and how does it get in
            the protagonist&rsquo;s way or help them?</strong> A best friend who wants the protagonist to
            stay home, a rival who wants the same prize, a mentor hiding something — each want is a
            potential subplot.
          </p>
          <p>
            Useful roles recur across stories: the <strong>foil</strong> whose contrast makes the
            protagonist&rsquo;s traits visible, the <strong>mentor</strong> who gives knowledge and then
            must leave, the <strong>antagonist</strong> whose want directly opposes the hero&rsquo;s, the{" "}
            <strong>ally</strong> with a different method. Roles are a starting point; a character
            becomes real when their want surprises you.
          </p>

          <h2>A, B and C plots</h2>
          <p>
            Writers often label the threads of a novel by importance:
          </p>
          <ul>
            <li><strong>A plot</strong> — the main story: the protagonist&rsquo;s want and the central obstacle. It appears in most chapters and starts in the first.</li>
            <li><strong>B plot</strong> — usually a relationship (love, friendship, family) that carries the inner story; it often delivers the theme or the lesson the A plot needs.</li>
            <li><strong>C plot</strong> — a smaller thread, often a supporting character&rsquo;s own want, that adds texture and complication.</li>
          </ul>
          <p>
            Subplots earn their place by <strong>touching the main plot</strong>. The love story makes
            the heist harder (she can&rsquo;t leave town); the mentor&rsquo;s secret turns out to be the
            missing piece of the A plot&rsquo;s puzzle. A subplot that never touches the A plot reads as a
            second novel interrupting the first.
          </p>

          <h2>Weaving: rhythm and memory</h2>
          <p>
            Threads need to be <strong>woven</strong>, not stacked. Three practical rules:
          </p>
          <ul>
            <li><strong>Don&rsquo;t leave a thread alone too long.</strong> Readers forget a subplot that disappears for a third of the book; when it returns, it feels like an interruption rather than a reunion. Many writers aim to touch every active thread every few chapters.</li>
            <li><strong>Start subplots early enough.</strong> A thread introduced after the midpoint has no room to develop; it feels like an afterthought.</li>
            <li><strong>Bring every thread home.</strong> Each subplot needs its own resolution, ideally in the last quarter and ideally colliding with the A plot&rsquo;s climax.</li>
          </ul>
          <div className="formula">
            a subplot earns its pages when it touches the A plot, keeps appearing, and resolves
            <span className="note">otherwise: cut it, or merge its character into another</span>
          </div>

          <div className="callout note">
            <span className="co-title">Merge characters</span>
            <p>
              First drafts often have too many characters doing similar jobs. Two friends who both
              offer advice can become one friend with more to do — and a stronger want. Fewer,
              fuller characters almost always beat more, thinner ones.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Thread Weave",
        intro: (
          <>
            <p>Three threads — the main plot, a love story and a mentor&rsquo;s secret — across twenty-four chapters. Click cells to weave a thread into a chapter; the loom outlines anything a reader would lose track of.</p>
            <ul>
              <li>The neglected draft has several problems. Read the flags, then fix them one click at a time.</li>
              <li>Lower the reader-memory slider to three chapters: how often must each thread now reappear?</li>
              <li>Load the woven draft and compare. Notice that no chapter carries all three threads at once — they alternate.</li>
            </ul>
          </>
        ),
        Component: WeaveLab,
      },
      quiz: [
        {
          q: "What is the simplest test for whether a supporting character is more than furniture?",
          choices: [
            "Whether they have a name",
            "Whether they appear in the first chapter",
            "Whether they want something that helps or hinders the protagonist",
            "Whether they have a physical description",
          ],
          answer: 2,
          explain:
            "A want gives a character agency — and creates a potential subplot that presses on the main story.",
        },
        {
          q: "What usually distinguishes the B plot from the A plot?",
          choices: [
            "The B plot is often a relationship that carries the inner story or theme",
            "The B plot is always set in the past",
            "The B plot is told by a different narrator",
            "The B plot is resolved first",
          ],
          answer: 0,
          explain:
            "The A plot is the outer want; the B plot is frequently the love, friendship or family thread through which the protagonist learns what they need.",
        },
        {
          q: "A subplot disappears for nine chapters and then returns. What is the risk?",
          choices: [
            "None — readers enjoy the surprise",
            "The chapter count goes up",
            "The point of view changes",
            "Readers have forgotten it, so its return feels like an interruption",
          ],
          answer: 3,
          explain:
            "Threads left alone too long fall out of the reader's memory. Touch every active thread every few chapters.",
        },
        {
          q: "When does a subplot earn its pages?",
          choices: [
            "When it is longer than the A plot",
            "When it touches the A plot, keeps appearing and resolves",
            "When it introduces many new characters",
            "When it has its own narrator",
          ],
          answer: 1,
          explain:
            "A subplot that never affects the main plot reads like a second novel interrupting the first.",
        },
        {
          q: "Your draft has two friends who both give the protagonist advice and little else. What is a common fix?",
          choices: [
            "Merge them into one fuller character with a want of their own",
            "Add a third friend",
            "Give each of them a chapter in first person",
            "Cut all dialogue with them",
          ],
          answer: 0,
          explain:
            "Fewer, fuller characters almost always beat more, thinner ones.",
        },
      ],
    },
  ],
};

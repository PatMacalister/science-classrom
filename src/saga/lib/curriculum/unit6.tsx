import type { UnitModule } from "./types";
import { DraftCalendarLab, FirstPageLab, RevisionOrderLab } from "@/saga/components/labs/labs-unit6";

export const unit6: UnitModule = {
  unit: {
    id: "u6",
    num: 6,
    title: "Draft and Revise",
    blurb:
      "The unglamorous part that makes a novel exist: writing it a little at a time until it is done, then fixing it in the right order — and, finally, starting your own.",
    track: "advanced",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "drafting",
      unitId: "u6",
      title: "Drafting: Daily Targets and Finishing",
      subtitle:
        "Novels are not written in bursts of inspiration; they are written at a few hundred to a couple of thousand words a session, on ordinary days. The maths is simple — and the habit is everything.",
      buildsOn: ["outlining"],
      Theory: () => (
        <>
          <h2>The arithmetic of a novel</h2>
          <p>
            An 80,000-word novel sounds enormous. Broken down, it is not: at 1,000 words a session —
            about four printed pages, an hour or two for most people — it is 80 writing days. Five
            sessions a week makes 16 weeks. Even at 500 words a day, a full draft takes well under a
            year. The draft gets written by the number of sessions, not by their brilliance.
          </p>
          <div className="formula">
            writing days = target words ÷ words per session · weeks = writing days ÷ sessions per week
            <span className="note">e.g. 80,000 ÷ 1,000 = 80 days; 80 ÷ 5 = 16 weeks</span>
          </div>

          <h2>Setting a target you will keep</h2>
          <ul>
            <li><strong>Small and regular beats big and rare.</strong> A target you hit five days a week outruns one you hit once a fortnight. Many writers start at 300–500 words and let it grow.</li>
            <li><strong>Plan the misses.</strong> Illness, family, work: you will miss days. Build them into the schedule, so a missed day is a plan working, not a plan failing.</li>
            <li><strong>Measure output, not time.</strong> &ldquo;Two hours at the desk&rdquo; can be two hours of research and email. Words or scenes finished are honest.</li>
            <li><strong>Protect the slot.</strong> Same time, same place, phone elsewhere. Habit does the work that willpower cannot sustain for months.</li>
          </ul>

          <h2>Momentum and the messy draft</h2>
          <p>
            A first draft&rsquo;s only job is to <strong>exist</strong>. Revising chapter one again
            and again before chapter two exists is the most common way first novels die. When you
            notice a problem in earlier chapters, write a note (&ldquo;make her sister older; plant the
            key in ch. 3&rdquo;) and carry on <em>as if it were already fixed</em>. When you don&rsquo;t
            know a detail, leave a marker such as [NAME] or [CHECK] and keep going.
          </p>
          <p>
            Stop each session in the middle of something you know how to continue — a scene half
            written, the next line in your head. Starting tomorrow will be easier. Ernest Hemingway
            gave a version of this advice; many writers swear by it.
          </p>
          <div className="callout note">
            <span className="co-title">Finishing is a skill</span>
            <p>
              The last quarter of a draft is often the hardest: the ending is unclear, and the early
              chapters already look wrong. Push through anyway. A finished, flawed draft can be
              revised; a perfect half-draft cannot. Most published novelists will tell you their first
              drafts are bad — the difference is that they finish them.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Draft Calendar",
        intro: (
          <>
            <p>A target length, a daily word count, the days you write and the days life takes. The calendar fills day by day; the curve shows when the draft is done.</p>
            <ul>
              <li>Keep 1,000 words a session and five days a week, and set missed days to zero. When are you done?</li>
              <li>Now drop to 500 words a session but write seven days a week. Which finishes first?</li>
              <li>Add four missed days a month. How much does real life cost — and does it change whether you finish within a year?</li>
            </ul>
          </>
        ),
        Component: DraftCalendarLab,
      },
      problems: [
        {
          prompt: "You write 1,000 words per session. How many writing sessions does an 80,000-word draft take?",
          answer: 80,
          unit: "days",
          hint: "Target ÷ words per session.",
          explain: "80,000 ÷ 1,000 = 80 writing days.",
        },
        {
          prompt: "Those 80 sessions happen five days a week. How many weeks is that?",
          answer: 16,
          unit: "weeks",
          hint: "Writing days ÷ sessions per week.",
          explain: "80 ÷ 5 = 16 weeks — about four months.",
        },
        {
          prompt: "You want a 90,000-word draft in 120 writing days. How many words per session do you need?",
          answer: 750,
          unit: "words",
          hint: "Target ÷ number of sessions.",
          explain: "90,000 ÷ 120 = 750 words per session — about three pages.",
        },
      ],
      quiz: [
        {
          q: "At 1,000 words a session, five sessions a week, how long does an 80,000-word draft take?",
          choices: [
            "About 16 weeks",
            "About 80 weeks",
            "About 5 weeks",
            "About 2 years",
          ],
          answer: 0,
          explain:
            "80,000 ÷ 1,000 = 80 sessions; 80 ÷ 5 = 16 weeks.",
        },
        {
          q: "Which target is most likely to get a draft finished?",
          choices: [
            "5,000 words every second weekend",
            "Writing whenever inspiration strikes",
            "A modest target hit most days of the week",
            "Ten hours at the desk on holidays",
          ],
          answer: 2,
          explain:
            "Small and regular beats big and rare: the draft is written by the number of sessions.",
        },
        {
          q: "You notice a problem in chapter two while drafting chapter twelve. What does this lesson suggest?",
          choices: [
            "Go back and fix chapter two before writing more",
            "Start the novel again",
            "Delete chapter two",
            "Write a note and carry on as if it were already fixed",
          ],
          answer: 3,
          explain:
            "Revising early chapters before the draft exists is the most common way first novels die. Note it and keep moving.",
        },
        {
          q: "Why stop a session in the middle of something you know how to continue?",
          choices: [
            "It makes chapters shorter",
            "Starting the next session is easier",
            "It counts as a missed day",
            "Editors prefer it",
          ],
          answer: 1,
          explain:
            "You sit down tomorrow already knowing the next line — the hardest part of a session, starting, is already done.",
        },
        {
          q: "What is the only job of a first draft, according to this lesson?",
          choices: [
            "To be ready for an agent",
            "To be perfect in its first chapter",
            "To exist — finished, even if flawed",
            "To be shorter than the final book",
          ],
          answer: 2,
          explain:
            "A finished, flawed draft can be revised; a perfect half-draft cannot.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "revision",
      unitId: "u6",
      title: "Revision: Big to Small",
      subtitle:
        "Revision is not polishing. It is re-seeing the book — and the order of the passes decides whether your work survives. Fix the structure before the scenes, the scenes before the sentences.",
      buildsOn: ["drafting", "outlining", "scene-and-sequel"],
      Theory: () => (
        <>
          <h2>Re-vision</h2>
          <p>
            The word says it: revision is <em>seeing again</em>. Before changing anything, let the
            draft rest — weeks, if you can — so you read it more like a stranger. Then read it through
            in as few sittings as possible, taking notes but not fixing. You are looking for the
            shape, not the commas.
          </p>

          <h2>The three passes, in order</h2>
          <ol>
            <li>
              <strong>Structure</strong> — the big questions. Is the premise delivered? Are the beats
              where they should be (the reverse outline from Unit 5 helps)? Does every thread come
              home? Which chapters can go, which are missing, which are in the wrong place?
            </li>
            <li>
              <strong>Scene</strong> — each scene in turn. Does it have a goal, conflict and a
              turn? Does it start late and end early? Is the point of view clean? Is the exposition
              dosed?
            </li>
            <li>
              <strong>Line</strong> — the sentences. Rhythm, word choice, repetition, clichés,
              dialogue tags, typos.
            </li>
          </ol>
          <p>
            The order matters because <strong>later, bigger passes throw away earlier, finer
            work</strong>. A beautifully polished paragraph in a chapter the structural pass cuts is
            wasted hours — and worse, polished prose is hard to cut, so writers keep chapters they
            should lose. Work from big to small, and you only polish what survives.
          </p>
          <div className="formula">
            structure → scene → line
            <span className="note">never polish a sentence in a scene you may cut</span>
          </div>

          <h2>Cutting</h2>
          <p>
            Most first drafts are too long in the wrong places. A common guideline is that a second
            draft should be noticeably shorter than the first. Candidates for cutting: scenes where
            nothing changes, a second scene that makes the same point as the first, exposition the
            story already shows, the warm-up paragraphs at the start of chapters, and the
            explanation after a moment that already landed. Keep a &ldquo;cuts&rdquo; file — knowing
            nothing is lost forever makes cutting easier.
          </p>
          <div className="callout note">
            <span className="co-title">Readers come after structure</span>
            <p>
              Outside readers (beta readers, a writing group) are most useful after your own
              structural pass, when the book is whole but before you have polished it. Ask them
              specific questions — where they got bored, what confused them, which character they
              cared about — and look for the places where several readers agree.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Revision Order",
        intro: (
          <>
            <p>Three revision passes on a draft of twenty-four chapters. Click a pass to swap it with its neighbour; red bars show the hours a later pass throws away.</p>
            <ul>
              <li>Start with &ldquo;polish first&rdquo;. How many hours are wasted, and on which pass?</li>
              <li>Swap until nothing is wasted. Is there more than one order that works?</li>
              <li>Raise the chapter count. The waste grows — why does it matter more for a long book?</li>
            </ul>
          </>
        ),
        Component: RevisionOrderLab,
      },
      quiz: [
        {
          q: "Why let a draft rest before revising it?",
          choices: [
            "So you read it more like a stranger would",
            "So the word count grows",
            "Because revision is only allowed after a month",
            "So you forget the plot",
          ],
          answer: 0,
          explain:
            "Distance turns the writer into a reader; problems that were invisible become obvious.",
        },
        {
          q: "In which order should the revision passes usually run?",
          choices: [
            "Line, scene, structure",
            "Scene, line, structure",
            "Structure, line, scene",
            "Structure, scene, line",
          ],
          answer: 3,
          explain:
            "Big to small: fix the shape, then the scenes, then the sentences — so you only polish what survives.",
        },
        {
          q: "Why is polishing sentences first a waste?",
          choices: [
            "Polished sentences are too short",
            "Later structural and scene changes throw away polished work",
            "Readers do not notice good sentences",
            "Line editing takes no time",
          ],
          answer: 1,
          explain:
            "A paragraph polished in a chapter that gets cut is lost hours — and polished prose tempts you to keep what should go.",
        },
        {
          q: "Which of these is a typical candidate for cutting?",
          choices: [
            "The climax",
            "The inciting incident",
            "A second scene that makes the same point as the first",
            "The first plot point",
          ],
          answer: 2,
          explain:
            "Repetition, scenes where nothing changes, warm-ups and explanations after the moment has landed are the usual cuts.",
        },
        {
          q: "When are beta readers usually most useful?",
          choices: [
            "Before the first chapter is written",
            "After your own structural pass, before polishing",
            "Only after publication",
            "Only for the final proofread",
          ],
          answer: 1,
          explain:
            "The book is whole, so they can judge its shape — and you haven't yet sunk polishing hours into parts that may change.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "start-your-novel",
      unitId: "u6",
      title: "Capstone: Start Your Novel",
      subtitle:
        "Not a lesson to read but a month to live. Put the whole branch to work on your own book: a premise, an outline, a cast, a first chapter, a plan — and one real reader.",
      buildsOn: ["novel-premise", "outlining", "cast-and-subplots", "drafting"],
      Theory: () => (
        <>
          <h2>What this capstone is</h2>
          <p>
            Nobody finishes a novel in a course. What a course can do is get one properly{" "}
            <strong>started</strong> — with the foundations that make finishing likely. This
            capstone asks for six things, each built on a lesson in this branch. Together they are
            what many writers wish they had had before their first attempt stalled at chapter three.
          </p>

          <h2>The six pieces</h2>
          <ul>
            <li>
              <strong>The premise</strong> (Unit 4): one sentence, protagonist, want, obstacle,
              stakes. If you cannot write it, you are not ready to outline; keep playing with the
              idea.
            </li>
            <li>
              <strong>A one-page outline</strong> (Unit 5): a paragraph per act and a line for each
              of the five beats. In pencil. Discovery writers: the five beats only, plus your best
              guess at the ending.
            </li>
            <li>
              <strong>A cast sheet</strong> (Unit 4): for the protagonist and three to five
              supporting characters — name, want, what they fear, how they help or hinder the
              protagonist. Mark which subplot each one carries.
            </li>
            <li>
              <strong>A first chapter of about 2,000 words</strong> (Units 3–5): start close to the
              trouble; one specific character, one problem, now. Use the gauge below to check your
              first page.
            </li>
            <li>
              <strong>A 30-day drafting plan</strong> (Unit 6): a daily target, the days you write,
              the slot you protect and the misses you expect. Use the draft calendar from the
              drafting lesson.
            </li>
            <li>
              <strong>One reader&rsquo;s reaction</strong>: give the first chapter to one person and
              ask two specific questions — &ldquo;Where did you want to keep reading?&rdquo; and
              &ldquo;Where did you lose interest?&rdquo; Note the answers; don&rsquo;t argue with them.
            </li>
          </ul>

          <h2>The first page</h2>
          <p>
            The first page of a novel has one job: to make the reader turn to the second. The classic
            weak openings are well known — the weather, the alarm clock, a paragraph of backstory —
            not because they are forbidden but because they delay the moment the story begins. The
            strong ingredients are equally well known: a <strong>specific character</strong>, a{" "}
            <strong>problem now</strong>, and <strong>something out of the ordinary</strong> that
            raises a question. Many first drafts find their real first line a page or two in; often
            the fix is simply to delete the warm-up.
          </p>
          <div className="callout note">
            <span className="co-title">After the thirty days</span>
            <p>
              Keep going at the same pace, and the draft calendar tells you roughly when you will be
              done. Read the revision lesson again when you are. And whatever happens in the middle —
              it will sag; every middle does — finish.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The First-Page Gauge",
        intro: (
          <>
            <p>Six candidate sentences for the opening of a novel — three classic warm-ups and three strong ingredients. Switch them on and off and watch five simulated readers decide whether to turn the page.</p>
            <ul>
              <li>The page starts with all three warm-ups. How many readers stay?</li>
              <li>Add the strong lines one by one, then cut the warm-ups. Which single change helps most?</li>
              <li>Now look at your own first page the same way: which of its sentences is the real first line?</li>
            </ul>
          </>
        ),
        Component: FirstPageLab,
      },
      checklist: [
        { id: "premise", text: "Write your novel's premise in one sentence: protagonist, want, obstacle and stakes." },
        { id: "outline", text: "Write a one-page outline: a paragraph per act and one line for each of the five beats." },
        { id: "cast", text: "Make a cast sheet for the protagonist and three to five supporting characters: name, want, fear, and how each helps or hinders." },
        { id: "chapter-one", text: "Draft a first chapter of about 2,000 words that starts close to the trouble." },
        { id: "plan", text: "Write a 30-day drafting plan: daily target, writing days, protected time slot and expected missed days." },
        { id: "reader", text: "Give the first chapter to one reader, ask where they wanted to keep reading and where they lost interest, and note the answers." },
      ],
    },
  ],
};

import type { UnitModule } from "./types";
import { CausalityLab, StorySwitchLab } from "@/saga/components/labs/labs-unit0";

export const unit0: UnitModule = {
  unit: {
    id: "u0",
    num: 0,
    title: "What a Story Is",
    blurb:
      "Before craft, a definition. Somebody wants something, something stands in the way, and the struggle leaves a mark — and every event is chained to the next by cause, not by clock.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "what-is-a-story",
      unitId: "u0",
      title: "Want, Obstacle, Change: The Smallest Story",
      subtitle:
        "“I went to the shop and bought milk” is true, but nobody leans in. Three ingredients turn a report into a story — and you can switch each one on and off to feel what it does.",
      Theory: () => (
        <>
          <h2>An anecdote is not yet a story</h2>
          <p>
            Ask a friend how their weekend was and you may hear: <em>&ldquo;We drove to the coast,
            had lunch at a little place by the harbour, walked on the beach and came back on
            Sunday.&rdquo;</em> Every word is true, the weekend was lovely, and your attention is
            already somewhere else. Nothing is wrong with the events. What is missing is a{" "}
            <strong>question</strong> — something the listener wants answered and cannot yet
            answer.
          </p>
          <p>
            Now try: <em>&ldquo;We drove to the coast because my brother wanted to scatter Dad&rsquo;s
            ashes at the harbour — and the harbour master wouldn&rsquo;t let us on the pier.&rdquo;</em>{" "}
            Same trip, same weekend. Suddenly you want to know what happened next. Three things
            arrived in that sentence, and they are the whole machinery of storytelling in
            miniature:
          </p>
          <div className="formula">
            WANT + OBSTACLE → struggle → CHANGE
            <span className="note">someone wants something, something stands in the way, and the struggle leaves the person or their world different</span>
          </div>

          <h2>Ingredient one: a want</h2>
          <p>
            A story needs a character who <strong>wants</strong> something specific enough to
            picture: not &ldquo;happiness&rdquo; but <em>this job</em>, <em>that person&rsquo;s
            forgiveness</em>, <em>to get home before the storm</em>. A want points the story in a
            direction, and the moment it is stated, the listener starts asking the oldest question
            there is: <em>will they get it?</em> Everything that follows is measured against that
            question. Events that move the character toward or away from the want feel important;
            events that do neither feel like padding.
          </p>
          <p>
            The want does not have to be noble or large. A child who wants the last biscuit can
            carry a perfectly good story. What it must be is <em>wanted</em> — the character has to
            care, visibly, or the listener won&rsquo;t.
          </p>

          <h2>Ingredient two: an obstacle</h2>
          <p>
            A want that is simply granted is a wish, not a story. The <strong>obstacle</strong> is
            whatever makes the want hard: another person with an opposing want, a force of nature,
            a rule, a deadline — or the character&rsquo;s own fear, pride or habit. Obstacles are
            where attention comes from. Every time the character pushes and the world pushes back,
            the question &ldquo;will they get it?&rdquo; becomes harder to answer, and that
            uncertainty is what the listener feels as suspense.
          </p>
          <div className="callout note">
            <span className="co-title">Conflict is not a fight</span>
            <p>
              Writers talk about <em>conflict</em>, which sounds like shouting. It only means
              want meeting resistance. A woman trying to say something difficult to her mother over
              dinner, and failing three times, is high conflict with nobody raising their voice.
            </p>
          </div>

          <h2>Ingredient three: change</h2>
          <p>
            The struggle has to cost or teach something. By the end, the character — or at least
            their situation — is <strong>different</strong> from how it began: they won and lost
            something on the way, they learned the want was the wrong one, they gave up and are
            freer for it. Change is what makes a story <em>mean</em> something; it is the answer to
            the listener&rsquo;s unspoken question, &ldquo;why did you tell me this?&rdquo;
          </p>
          <p>
            Change has to be <em>earned</em> by the struggle. A character who walks home and
            &ldquo;suddenly realises&rdquo; a life lesson that nothing in the story pushed them
            toward is not changed; the author has merely announced it.
          </p>

          <h2>Missing one ingredient</h2>
          <p>
            It is useful to know what each partial combination feels like, because drafts usually
            fail by leaving one out:
          </p>
          <ul>
            <li><strong>Want, no obstacle</strong> — a wish granted. Pleasant, flat, forgettable.</li>
            <li><strong>Obstacle, no want</strong> — a mishap. Bad things happen to someone who wasn&rsquo;t trying to do anything; it feels like weather.</li>
            <li><strong>Want and obstacle, no change</strong> — a plot. Gripping while it lasts, then oddly empty: the struggle led nowhere.</li>
            <li><strong>Change, nothing before it</strong> — a non sequitur or a sermon: an ending with nothing to resolve.</li>
          </ul>
          <p>
            The lab lets you switch the three ingredients on and off over one baker&rsquo;s ordinary
            day. Watch which beats rewrite themselves — and where the listener&rsquo;s interest
            rises and sags.
          </p>
        </>
      ),
      lab: {
        title: "The Story Switchboard",
        intro: (
          <>
            <p>Five beats from a baker&rsquo;s day at the village fair, and three switches: want, obstacle, change. Each switch rewrites the beats it touches; the curve shows how a listener&rsquo;s interest follows.</p>
            <ul>
              <li>Start with everything off and read the beats: true, harmless, forgettable. That is an anecdote.</li>
              <li>Switch on only the obstacle, then only the want. Which one raises a question? Which one just makes trouble?</li>
              <li>Turn on want and obstacle and read the ending — then add change. Notice that the same change with nothing before it barely moves the curve.</li>
            </ul>
          </>
        ),
        Component: StorySwitchLab,
      },
      quiz: [
        {
          q: "Why does “We drove to the coast, had lunch and walked on the beach” fail as a story?",
          choices: [
            "It is told in the past tense",
            "Nobody wants anything, so the listener has no question to follow",
            "It has too few characters",
            "It does not end with a moral",
          ],
          answer: 1,
          explain:
            "The events are fine; what is missing is a want meeting an obstacle. Without that, there is no 'will they get it?' for the listener to hold on to.",
        },
        {
          q: "A character wants to win a race and simply wins it. What is the story missing?",
          choices: [
            "A villain",
            "A twist ending",
            "An obstacle that makes the outcome uncertain",
            "A second point of view",
          ],
          answer: 2,
          explain:
            "A granted want is a wish, not a story. The obstacle is what turns 'will they?' into a real question — it need not be a villain; it can be weather, a rule or their own fear.",
        },
        {
          q: "In storytelling, 'conflict' means…",
          choices: [
            "a want running into resistance of any kind",
            "a physical fight between characters",
            "two narrators who disagree",
            "an argument that ends with shouting",
          ],
          answer: 0,
          explain:
            "Conflict is want meeting resistance. A quiet dinner where someone fails three times to say something difficult is full of it.",
        },
        {
          q: "A story's ending has the hero 'suddenly realise' a life lesson that nothing in the plot pushed her toward. What is wrong?",
          choices: [
            "Endings should never contain realisations",
            "The lesson should be stated earlier",
            "Nothing — any change counts",
            "The change is announced rather than earned by the struggle",
          ],
          answer: 3,
          explain:
            "Change has to be caused by what the character went through. If the struggle didn't push her there, the reader feels the author's hand instead of the character's growth.",
        },
        {
          q: "Want and obstacle are present and the reader is gripped — but at the end the character is exactly as before. What usually results?",
          choices: [
            "A perfect story: change is optional decoration",
            "A tragedy",
            "A plot that feels oddly empty once it is over",
            "An anecdote",
          ],
          answer: 2,
          explain:
            "Want plus obstacle produces suspense; change produces meaning. Without it, the struggle led nowhere and the reader wonders why they were told.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "but-and-therefore",
      unitId: "u0",
      title: "But and Therefore: Stories Run on Cause",
      subtitle:
        "If you can put “and then” between your scenes, you have a list. If you can only put “but” or “therefore”, you have a story — every event pushing the next one into being.",
      buildsOn: ["what-is-a-story"],
      Theory: () => (
        <>
          <h2>The two-word test</h2>
          <p>
            Write the events of a story as a list of short sentences, one per beat. Now look at the
            joints between them. If the natural word to glue two beats together is{" "}
            <strong>&ldquo;and then&rdquo;</strong>, the second beat merely comes after the first. If the
            natural word is <strong>&ldquo;but&rdquo;</strong> or <strong>&ldquo;therefore&rdquo;</strong>,
            the second beat comes <em>because of</em> the first. That difference — sequence versus
            causality — is the difference between a chronicle and a story.
          </p>
          <div className="formula">
            and then → and then → and then = a list
            <br />
            but → therefore → but → therefore = a story
            <span className="note">a rule of thumb many screenwriters use to test an outline: every joint should be a “but” or a “therefore”</span>
          </div>

          <h2>“Therefore”: consequence</h2>
          <p>
            A <strong>therefore</strong> joint means the second event is the result of the first —
            usually of a choice the character made. <em>She finds the letter in his coat;
            therefore she cancels the wedding.</em> Consequences make the world feel solid: actions
            have weight, decisions echo. They also make characters feel like agents rather than
            passengers, because the plot moves when <em>they</em> move.
          </p>

          <h2>“But”: complication</h2>
          <p>
            A <strong>but</strong> joint means the second event cuts against the first — the plan
            meets resistance, the hope meets a fact. <em>She cancels the wedding, but the letter
            turns out to be his brother&rsquo;s.</em> Complications are where obstacles live; each
            one re-asks the story&rsquo;s question and pushes the answer further away. A story of
            nothing but &ldquo;therefores&rdquo; runs smoothly downhill; the &ldquo;buts&rdquo; are
            what make it climb.
          </p>
          <p>
            The strongest chains alternate: a choice leads to a consequence, the consequence runs
            into a complication, the complication forces a new choice. Notice that this is the
            want-and-obstacle engine from the previous lesson, turning over and over.
          </p>

          <h2>Why causality feels inevitable</h2>
          <p>
            Readers are pattern-seekers. When event B follows from event A, they feel they
            understand the world of the story, and that understanding lets them anticipate —
            &ldquo;if she does that, then surely…&rdquo; — which is exactly what keeps them
            reading. Coincidence breaks the spell. A useful rule: <em>coincidence may get a
            character into trouble, but never out of it.</em> A chance meeting that causes a
            disaster feels like life; a chance rescue feels like cheating.
          </p>
          <div className="callout note">
            <span className="co-title">Honest links only</span>
            <p>
              Gluing &ldquo;therefore&rdquo; onto two events doesn&rsquo;t make one cause the
              other. If the reader can&rsquo;t see <em>why</em> B follows from A, the word is a
              lie and the chain is broken. Fix it in the events, not in the connectives: add the
              missing decision, or reorder the beats so the cause comes first.
            </p>
          </div>

          <h2>Using it when you revise</h2>
          <p>
            The test is a diagnostic, not a style rule — nobody writes &ldquo;therefore&rdquo; in
            the actual prose. When a draft feels slack, list its scenes, try the joints, and look
            hard at every &ldquo;and then&rdquo;. Often the scene can be cut; sometimes it needs a
            decision that makes it a consequence; sometimes moving it earlier turns it into a
            complication. The lab gives you six events from one bad afternoon and lets you try.
          </p>
        </>
      ),
      lab: {
        title: "The Causality Chain",
        intro: (
          <>
            <p>Six event cards from one bad afternoon, shuffled, and glued together with &ldquo;and then&rdquo;. Your job: reorder them and relink every joint with an honest &ldquo;but&rdquo; or &ldquo;therefore&rdquo;.</p>
            <ul>
              <li>Click a card, then another, to swap them. Click a link to cycle it through <em>and then → but → therefore</em>.</li>
              <li>Green links hold. Red ones either use the wrong word or claim a cause that isn&rsquo;t there.</li>
              <li>Get the meter to 5 / 5. Then read the chain aloud and compare it with the shuffled version you started from.</li>
            </ul>
          </>
        ),
        Component: CausalityLab,
      },
      quiz: [
        {
          q: "You can put 'and then' between every pair of scenes in your outline. What does that suggest?",
          choices: [
            "The pacing is perfect",
            "The scenes follow each other in time but don't cause one another",
            "The story needs more characters",
            "The scenes are too short",
          ],
          answer: 1,
          explain:
            "'And then' means mere sequence. A story's beats should be joined by 'but' (complication) or 'therefore' (consequence).",
        },
        {
          q: "“He misses the last train; therefore he walks home through the woods.” What kind of joint is this?",
          choices: [
            "A coincidence",
            "A complication",
            "A flashback",
            "A consequence",
          ],
          answer: 3,
          explain:
            "'Therefore' marks a consequence: the second event follows from the first, here via the character's choice.",
        },
        {
          q: "What does a 'but' joint add that a 'therefore' joint does not?",
          choices: [
            "Resistance — the plan or hope runs into something that pushes back",
            "A change of narrator",
            "A time jump",
            "A happy ending",
          ],
          answer: 0,
          explain:
            "'But' is complication: the obstacle re-asserting itself. Chains of only 'therefores' run smoothly downhill; the 'buts' make them climb.",
        },
        {
          q: "Which use of coincidence is most likely to feel like cheating?",
          choices: [
            "A chance meeting that starts the trouble",
            "A wrong number that sets the plot in motion",
            "A stranger who happens to arrive just in time to save the hero at the climax",
            "Bad weather that delays the hero on the way",
          ],
          answer: 2,
          explain:
            "Coincidence may get a character into trouble, but never out of it. A lucky rescue robs the hero of the struggle the story was about.",
        },
        {
          q: "In a draft, you join two unrelated scenes with 'therefore', but readers can't see why one causes the other. What is the right fix?",
          choices: [
            "Keep the word; readers will accept it",
            "Change the events — add the missing decision or reorder the beats",
            "Replace 'therefore' with 'meanwhile'",
            "Add a flashback explaining the author's intention",
          ],
          answer: 1,
          explain:
            "The connective is a test, not decoration. If the cause isn't on the page, put it there — usually a choice the character makes — or move the beat.",
        },
      ],
    },
  ],
};

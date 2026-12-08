import type { UnitModule } from "./types";
import { ArcLab, StakesLab, VoiceLab } from "@/saga/components/labs/labs-unit1";

export const unit1: UnitModule = {
  unit: {
    id: "u1",
    num: 1,
    title: "Character",
    blurb:
      "Plots are what happen; characters are why we care. A want and a deeper need pulling in different directions, a loss the reader can feel, and a voice that sounds like nobody else.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "want-and-need",
      unitId: "u1",
      title: "Want and Need: The Two Stories in Every Hero",
      subtitle:
        "What a character chases and what they actually need are rarely the same thing. The gap between them — held open by a flaw and a lie they believe — is where character arcs come from.",
      buildsOn: ["what-is-a-story"],
      Theory: () => (
        <>
          <h2>The outer story and the inner story</h2>
          <p>
            In the first unit a story was a want meeting an obstacle. That want is the{" "}
            <strong>outer story</strong>: the visible goal the plot is organised around — win the
            final, catch the killer, get the house back. Most memorable characters also carry an{" "}
            <strong>inner story</strong>, and it runs on a different fuel: not what they want, but
            what they <strong>need</strong>. A swimmer wants the national title; what she needs is
            to believe she would be worth loving without it.
          </p>
          <p>
            The two stories are not decorations of each other. The richest arcs happen when they{" "}
            <em>pull against each other</em>: chasing the want makes the need more urgent, and the
            climax forces a choice between them.
          </p>

          <h2>The flaw and the lie</h2>
          <p>
            Why doesn&rsquo;t the character simply see what they need? Because something in them is
            protecting a <strong>lie</strong> — a false belief about themselves or the world, usually
            born of an old hurt (writers call it the <em>wound</em> or <em>ghost</em>). &ldquo;If I
            stop winning, they&rsquo;ll stop loving me.&rdquo; &ldquo;Trusting people gets you
            hurt.&rdquo; &ldquo;I am the sensible one; I don&rsquo;t get to be happy.&rdquo; The
            lie shows up on the page as a <strong>flaw</strong>: the behaviour that keeps it alive —
            the ruthlessness, the coldness, the self-sacrifice that is really fear.
          </p>
          <div className="formula">
            wound → lie → flaw → (pressure of the plot) → truth, or the fall
            <span className="note">the classic shape of a change arc: the plot squeezes the flaw until the lie cracks — or until it wins</span>
          </div>
          <p>
            The strength of the flaw matters dramatically. A lie that the character drops at the
            first gentle nudge was never really held, and overcoming it costs nothing. A lie held
            hard, one that the character <em>doubles down on</em> as the pressure mounts, makes the
            eventual turn — usually near the end, after a dark moment where the lie has led them
            into disaster — feel like an earthquake.
          </p>

          <h2>Four endings, four arcs</h2>
          <p>
            Cross the two stories and you get the four basic arc shapes:
          </p>
          <ul>
            <li><strong>Gets the want, learns the need</strong> — the positive change arc. Satisfying, and the default of most popular fiction.</li>
            <li><strong>Gets the want, misses the need</strong> — the hollow victory. The hero wins and is emptier for it; chilling when deliberate.</li>
            <li><strong>Loses the want, learns the need</strong> — the bittersweet arc. The race is lost, the person is found.</li>
            <li><strong>Loses both</strong> — the tragic fall. The flaw wins; the lie is held to the end.</li>
          </ul>
          <p>
            There is also a fifth shape, the <strong>flat arc</strong>: the hero already knows the
            truth at the start and stays true to it under pressure, and it is the people and the
            world around them that change. Many adventure heroes and detectives work this way.
          </p>

          <div className="callout note">
            <span className="co-title">Want must stay strong</span>
            <p>
              A rich inner story does not excuse a weak outer one. If the character doesn&rsquo;t
              actively chase something, scenes have no direction and the inner story has nothing to
              push against. Inner change is <em>revealed by</em> outer choices: we see the swimmer
              has changed when, in the final, she does something winning would forbid.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Arc Shaper",
        intro: (
          <>
            <p>Two curves over the length of a story: the outer story (progress toward the want) and the inner story (from the lie toward the truth). Shape the character with the sliders and choose an ending.</p>
            <ul>
              <li>Set a big lie–truth gap and a strong flaw grip, then try all four endings. Watch the inner curve sink into the dark moment before it turns — or doesn&rsquo;t.</li>
              <li>Drop the flaw grip to near zero with a positive ending: the diagnosis calls it too easy. Why?</li>
              <li>Pull the want strength down: whatever the inner story does, the outer one stalls.</li>
            </ul>
          </>
        ),
        Component: ArcLab,
      },
      quiz: [
        {
          q: "A detective wants to catch the killer; what she needs is to stop shutting out her family. Which is the inner story?",
          choices: [
            "Catching the killer",
            "The murder investigation",
            "Learning to stop shutting out her family",
            "The killer's motive",
          ],
          answer: 2,
          explain:
            "The want (catch the killer) drives the outer plot; the need (let people in) is the inner story the plot puts under pressure.",
        },
        {
          q: "What is a character's 'lie' in the sense of this lesson?",
          choices: [
            "A false belief about themselves or the world that their flaw protects",
            "A lie they tell another character in a scene",
            "A plot hole the author hopes nobody notices",
            "The secret the villain hides",
          ],
          answer: 0,
          explain:
            "The lie is an inner misbelief — 'I am only worth what I win' — usually born of a wound and kept alive by the flaw.",
        },
        {
          q: "Why does a strong flaw make a change arc more powerful?",
          choices: [
            "Strong flaws make characters more likeable",
            "Readers prefer characters who never change",
            "It allows the story to skip the dark moment",
            "A lie that is held hard costs something real to give up, so the turn feels earned",
          ],
          answer: 3,
          explain:
            "If the character drops the lie at the first nudge, nothing was overcome. The harder it is held, the bigger the earthquake when it cracks.",
        },
        {
          q: "The hero wins the championship but ends lonelier and colder than she began. Which arc is this?",
          choices: [
            "Positive change arc",
            "Hollow victory",
            "Flat arc",
            "Bittersweet arc",
          ],
          answer: 1,
          explain:
            "She got the want and missed the need: a hollow victory.",
        },
        {
          q: "In a flat arc…",
          choices: [
            "the hero already holds the truth and the world around them changes instead",
            "nothing happens in the plot",
            "the hero has no want",
            "the story has no climax",
          ],
          answer: 0,
          explain:
            "Flat-arc heroes don't need to change their belief; they hold it under pressure and change others. Many detectives and adventure heroes work this way.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "stakes",
      unitId: "u1",
      title: "Stakes: What Is Lost If They Fail",
      subtitle:
        "The end of the world can leave a reader cold while a lost dog breaks their heart. Stakes are not a body count — they are what this person, whom we know, cannot get back.",
      buildsOn: ["want-and-need"],
      Theory: () => (
        <>
          <h2>Stakes answer “so what?”</h2>
          <p>
            Every want invites a quiet challenge from the reader: <em>so what if they don&rsquo;t get
            it?</em> The answer is the <strong>stakes</strong> — what will be lost on failure. Without
            stakes, the struggle is a game; with them, every scene in which the character is blocked
            becomes a scene in which something precious slips a little further away.
          </p>
          <p>
            Stakes need to be <strong>stated or shown early</strong>. A reader who learns on page 200
            that the farm will be seized if the harvest fails has spent 200 pages watching someone
            harvest. A reader who learns it on page 5 watches every storm cloud.
          </p>

          <h2>Felt stakes are not counted stakes</h2>
          <p>
            Here is the paradox beginners trip over. Raising the <em>number</em> of people at risk —
            the town, the country, the planet — often <em>lowers</em> what the reader feels. A
            planet is an abstraction; a face is not. What actually makes stakes felt is a
            combination of three things:
          </p>
          <div className="formula">
            felt stakes ≈ how much we care about who is at risk × how lasting the loss × how personal it is to the hero
            <span className="note">a working model, not a law: any factor near zero drags the whole product down</span>
          </div>
          <ul>
            <li>
              <strong>Empathy</strong> — the reader must have spent time with the person at risk and
              come to care. That means pages: scenes that show them wanting, being funny, being kind,
              being stubborn.
            </li>
            <li>
              <strong>Irreversibility</strong> — embarrassment fades, a setback can be recovered,
              a death or a betrayal cannot be undone. The more permanent the loss, the heavier it
              weighs.
            </li>
            <li>
              <strong>Personal stakes</strong> — even when the danger is public, tie it to something
              the hero privately cares about: not &ldquo;the city will flood&rdquo; but &ldquo;the city
              will flood, and her daughter is in the hospital by the river.&rdquo;
            </li>
          </ul>

          <h2>Public and personal, layered</h2>
          <p>
            Big stories usually stack both kinds. The public stakes give scale — the war, the
            epidemic, the company going under. The personal stakes give heat — the friendship
            that will not survive the war, the mother who is one of the sick, the job that is the
            last thing keeping the hero from going home defeated. Well-built climaxes make the hero
            choose between them, or win one at the price of the other.
          </p>

          <div className="callout note">
            <span className="co-title">Small stakes, treated seriously</span>
            <p>
              Stakes don&rsquo;t have to be large to work. A child afraid of being laughed at in the
              school play is facing something that, to her, is everything. The reader&rsquo;s sense
              of stakes comes from <em>the character&rsquo;s</em> sense of them — if she treats it as
              life and death, and we know her, so will we.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Stakes Meter",
        intro: (
          <>
            <p>Two bars: how many people the plot puts at risk, and how much the reader actually feels. Move the dials and watch them part ways.</p>
            <ul>
              <li>Start with the whole world at risk and only two pages with the hero. Huge number, small feeling.</li>
              <li>Switch to &ldquo;someone the hero loves&rdquo;, give the reader 15 pages with them, and make the loss permanent.</li>
              <li>Go back to the whole world and tie it to the hero&rsquo;s own want. That is the trick big stories use.</li>
            </ul>
          </>
        ),
        Component: StakesLab,
      },
      quiz: [
        {
          q: "What do a story's stakes answer?",
          choices: [
            "Where the story takes place",
            "Who the narrator is",
            "How long the story will be",
            "What will be lost if the character fails",
          ],
          answer: 3,
          explain:
            "Stakes answer the reader's 'so what?' — what slips away every time the character is blocked.",
        },
        {
          q: "Why can 'the whole world will end' feel weaker than 'her dog is lost'?",
          choices: [
            "Readers dislike science fiction",
            "Felt stakes depend on caring about a specific someone, not on the number at risk",
            "Dogs are always more interesting than people",
            "World-ending stakes are forbidden in literary fiction",
          ],
          answer: 1,
          explain:
            "A planet is an abstraction; a face is not. Empathy and personal connection drive felt stakes far more than scale.",
        },
        {
          q: "Which loss carries the highest stakes, all else being equal?",
          choices: [
            "An embarrassing moment at a party",
            "A missed bus",
            "A friendship destroyed by a betrayal that cannot be taken back",
            "A delayed exam result",
          ],
          answer: 2,
          explain:
            "Irreversibility weighs heavily: what can be recovered later costs less than what is gone for good.",
        },
        {
          q: "A thriller's public stakes are a city-wide blackout. How do you make them felt?",
          choices: [
            "Tie them to something the hero personally cares about inside the city",
            "Increase the number of affected cities",
            "Explain the electrical grid in more detail",
            "Remove the hero from the city",
          ],
          answer: 0,
          explain:
            "Layer personal stakes onto public ones: the blackout matters because her father is on a ventilator in a hospital with no generator.",
        },
        {
          q: "Where should the stakes usually be established?",
          choices: [
            "At the climax, as a surprise",
            "Only in the final chapter",
            "Never explicitly",
            "Early, so every later obstacle threatens something the reader already knows about",
          ],
          answer: 3,
          explain:
            "Stakes learned late can't retroactively charge the scenes before them. Learned early, they make every storm cloud count.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "voice",
      unitId: "u1",
      title: "Voice: How a Character Sounds",
      subtitle:
        "Give two characters the same flooded kitchen and they will tell it differently — different words, different breath, different attitude. Voice is that difference, repeated until it becomes a person.",
      buildsOn: ["want-and-need"],
      Theory: () => (
        <>
          <h2>Voice is a set of repeated choices</h2>
          <p>
            Readers say a book has &ldquo;a great voice&rdquo; as if it were magic. It isn&rsquo;t.
            Voice is the sum of small choices made <em>consistently</em>: which words a speaker
            reaches for, how long they breathe before stopping, what attitude colours everything
            they notice. Change those choices and the same event becomes a different person&rsquo;s
            story. Three dials do most of the work:
          </p>
          <ul>
            <li><strong>Diction</strong> — word choice. Plain or ornate, technical or folksy, formal or slangy, Latinate (&ldquo;commence&rdquo;) or Anglo-Saxon (&ldquo;start&rdquo;).</li>
            <li><strong>Rhythm</strong> — sentence length and shape. Clipped. Fragmentary. Or long, rolling, clause-on-clause, a sentence that keeps going because the speaker can&rsquo;t stop.</li>
            <li><strong>Attitude</strong> — the emotional stance toward what is described: warm, wry, bitter, frightened, smug.</li>
          </ul>

          <h2>Voice is what the character notices</h2>
          <p>
            Diction and rhythm are on the surface; underneath is <strong>selection</strong>. A
            plumber walking into a flooded kitchen sees a compression fitting; a poet sees a sheet of
            trembling light; a tenant three months behind on rent sees the landlord&rsquo;s face.
            What a voice <em>notices</em> — and what it pointedly ignores — tells the reader who is
            speaking before any adjective does. This is why voice is a character lesson, not a style
            lesson: the voice is the character&rsquo;s mind, made audible.
          </p>

          <h2>Dialogue voices</h2>
          <p>
            In dialogue, distinct voices let readers follow a conversation without tags. A useful
            test: cover the names and read only the lines. If you can&rsquo;t tell who is speaking,
            the characters share one voice — yours. Give each a habit: one speaks in questions,
            one never finishes a sentence, one uses the full name of everyone, one answers questions
            nobody asked. Habits are cheap and they work.
          </p>
          <div className="callout note">
            <span className="co-title">Dialect with a light hand</span>
            <p>
              Spelling out an accent phonetically (&ldquo;Ah wuz goin&rsquo;&rdquo;) tires readers
              fast and can read as mockery. Signal a regional or social voice through word choice,
              word order and rhythm instead, with an occasional spelled-out word at most.
            </p>
          </div>

          <h2>The narrator has a voice too</h2>
          <p>
            Even a third-person narrator who never says &ldquo;I&rdquo; has diction, rhythm and
            attitude. A wry narrator lets the reader in on a joke the characters don&rsquo;t share; a
            plain, quiet one lets terrible events speak for themselves. Choose it as deliberately as
            you would a character&rsquo;s — and keep it consistent, because a narrator whose voice
            wobbles reads as an author who hasn&rsquo;t decided.
          </p>
          <p>
            Notice one more lever in the lab: tense. The slangy voices tell the story in the
            present (&ldquo;so I get home…&rdquo;), the way people actually tell anecdotes aloud.
            Tense is part of how a voice sounds.
          </p>
        </>
      ),
      lab: {
        title: "The Voice Mixer",
        intro: (
          <>
            <p>One moment — coming home late to a flooded kitchen — told by nine different people. Pick the diction and the attitude, then set the rhythm, and watch the fingerprint measure what you hear.</p>
            <ul>
              <li>Keep the attitude fixed and switch diction: what does &ldquo;ornate&rdquo; do to the letters per word?</li>
              <li>Keep the words fixed and move the rhythm from clipped to one long breath. Which feels calmer? Which feels more frantic?</li>
              <li>Compare what each voice <em>notices</em>: the cat, the landlord, the colour of the evening. That selection is character.</li>
            </ul>
          </>
        ),
        Component: VoiceLab,
      },
      quiz: [
        {
          q: "Which three dials make up most of a voice in this lesson's model?",
          choices: [
            "Plot, setting and theme",
            "Diction, rhythm and attitude",
            "Tense, person and chapter length",
            "Dialogue, description and action",
          ],
          answer: 1,
          explain:
            "Word choice, sentence shape and emotional stance — repeated consistently — are what readers hear as a voice.",
        },
        {
          q: "A plumber, a poet and a worried tenant walk into the same flooded kitchen. What most reveals who is speaking?",
          choices: [
            "The length of the paragraph",
            "Whether the text uses past or present tense",
            "The number of adjectives",
            "What each of them notices",
          ],
          answer: 3,
          explain:
            "Selection comes before style: the fitting, the light on the water, the landlord's face. What a voice notices is the character's mind made audible.",
        },
        {
          q: "You cover the speaker names in a dialogue and can't tell who says what. What does that suggest?",
          choices: [
            "The characters share one voice — the author's",
            "The dialogue is well balanced",
            "The scene needs more dialogue tags",
            "The scene is too short",
          ],
          answer: 0,
          explain:
            "Distinct characters sound distinct. Give each speaking habits and a way of seeing so the lines identify them.",
        },
        {
          q: "What is the usual advice on writing a regional accent?",
          choices: [
            "Spell every word phonetically for authenticity",
            "Avoid regional characters entirely",
            "Signal it mainly through word choice, word order and rhythm, with very little phonetic spelling",
            "Put the accent only in the narration",
          ],
          answer: 2,
          explain:
            "Heavy phonetic spelling tires readers and can read as mockery. Vocabulary and syntax carry a voice more gracefully.",
        },
        {
          q: "Does a third-person narrator who never says 'I' have a voice?",
          choices: [
            "No — voice only belongs to first-person narrators",
            "Only in dialogue",
            "Only if the narrator is a character in the story",
            "Yes — diction, rhythm and attitude still shape every sentence",
          ],
          answer: 3,
          explain:
            "Every narration makes choices. A wry or a quiet narrator colours the same events differently — and should do so consistently.",
        },
      ],
    },
  ],
};

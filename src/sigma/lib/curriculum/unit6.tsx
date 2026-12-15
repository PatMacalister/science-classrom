import type { UnitModule } from "./types";
import { BayesCoinLab, HeadlinesLab, StudyLab } from "@/sigma/components/labs/labs-unit6";

export const unit6: UnitModule = {
  unit: {
    id: "u6",
    num: 6,
    title: "Judging Evidence",
    track: "advanced",
    blurb:
      "Statistics as a habit of mind. Update a belief step by step as the evidence comes in, take five headlines apart to find the numbers behind them, and then run a small study of your own from the question to an honest report.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "bayesian-thinking",
      unitId: "u6",
      title: "Bayesian Thinking",
      subtitle:
        "Bayes’ rule as a recipe for learning from evidence: prior, likelihood and posterior, credible intervals, and how the Bayesian and the classical view differ.",
      buildsOn: ["conditional-probability", "confidence-intervals"],
      Theory: () => (
        <>
          <h2>Turning a conditional probability around</h2>
          <p>
            The lesson on conditional probability ended with a table of a thousand people. It gave
            P(sick | positive) from the three numbers that are actually known: how common the illness
            is, and how the test behaves for sick and for healthy people. The table is a special case
            of a rule that connects the two directions of a conditional probability:
          </p>
          <div className="formula">
            P(H | D) = P(D | H) · P(H) / P(D)
            <span className="note">H: a hypothesis · D: the data observed</span>
          </div>
          <p>
            This is <strong>Bayes’ rule</strong>. It is named after Thomas Bayes, an English minister
            whose essay on the subject was published in 1763, two years after his death, by his
            friend Richard Price. Pierre-Simon Laplace found the rule independently and made it a
            working tool.
          </p>

          <h2>Prior, likelihood, posterior</h2>
          <p>Each piece of the formula has a name and a job.</p>
          <ul>
            <li>P(H) is the <strong>prior</strong>: how plausible the hypothesis was before these data. In the test example, the base rate.</li>
            <li>P(D | H) is the <strong>likelihood</strong>: how well the hypothesis predicts the data that were seen.</li>
            <li>P(H | D) is the <strong>posterior</strong>: how plausible the hypothesis is afterwards.</li>
          </ul>
          <p>
            The denominator P(D) only makes the posteriors of all competing hypotheses add up to 1.
            In words: <em>posterior is proportional to prior times likelihood</em>. Evidence shifts
            belief towards the hypotheses that predicted it well. A hypothesis that was very
            implausible to begin with needs strong evidence, which is the base-rate lesson again.
          </p>
          <p>
            And the process repeats. Today’s posterior is tomorrow’s prior. Belief is updated
            piece by piece as data arrive, and the order in which they arrive does not matter.
          </p>

          <h2>A coin of unknown bias</h2>
          <p>
            Someone hands you a coin that may be bent. Its chance of heads could be anything from 0
            to 1. Instead of two hypotheses there is now a whole range, and the prior is a curve over
            that range. A flat curve says “no idea”; a hump around 0.5 says “probably an ordinary
            coin”.
          </p>
          <p>
            Each flip reshapes the curve. Heads multiplies it by the chance of heads, pushing weight
            to the right; tails pushes to the left. After a handful of flips the curve is broad and
            still remembers the prior. After hundreds it is a narrow peak near the observed share of
            heads, and people who started from very different priors end up agreeing. With little
            data the prior matters; with much data the data win.
          </p>
          <p>
            For a flat prior the posterior mean after h heads in n flips is (h + 1) / (n + 2).
            After three heads in three flips that is 0.8, not 1: a sensible reluctance to declare
            certainty from three flips.
          </p>

          <h2>Credible intervals</h2>
          <p>
            The interval that holds the middle 95 % of the posterior curve is a
            <strong> credible interval</strong>. For it the sentence that was forbidden for
            confidence intervals is correct: given the prior and the data, the chance of heads lies
            in this interval with 95 % probability.
          </p>
          <table>
            <thead>
              <tr><th></th><th>Classical (frequentist)</th><th>Bayesian</th></tr>
            </thead>
            <tbody>
              <tr><td>The unknown value is</td><td>fixed; only data are random</td><td>described by a probability curve</td></tr>
              <tr><td>Probability means</td><td>long-run frequency</td><td>degree of belief</td></tr>
              <tr><td>Needs a prior</td><td>no</td><td>yes</td></tr>
              <tr><td>95 % refers to</td><td>the method over many repetitions</td><td>this interval, given prior and data</td></tr>
            </tbody>
          </table>
          <p>
            The price of the direct statement is the prior. Two people with different priors get
            different posteriors from the same data, and critics call that subjective. Defenders
            answer that the assumptions are at least on the table, and that a good analysis shows how
            much the conclusion depends on them. With plenty of data both schools usually reach
            nearly the same numbers. Both are in everyday use, the Bayesian one for example in spam
            filters and in the evaluation of medical tests.
          </p>
          <div className="callout note">
            <span className="co-title">A habit worth keeping</span>
            <p>
              Even without any calculation, Bayes’ rule is a good discipline. Before judging new
              evidence, ask: how plausible was this beforehand? How much more likely is this evidence
              if the claim is true than if it is false? Surprising claims need evidence that would be
              hard to get by other routes.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "A Coin of Unknown Bias",
        intro: (
          <>
            <p>
              The dashed curve is the belief about the coin’s chance of heads before any flip, the
              solid curve the belief after the flips so far, with its middle 95 % shaded. The green
              line is the coin’s real chance, which you can set and the “observer” does not know.
            </p>
            <ul>
              <li>Flat prior: flip once, and again, and watch the curve after each of the first five flips.</li>
              <li>Go to 100 and then to 1,000 flips. How does the width of the credible interval change?</li>
              <li>Go back to 0, choose “Probably fair” and flip 10 times. How does the curve differ from the flat start? And after 1,000?</li>
              <li>Is the real value inside the 95 % interval? Try several new series of flips.</li>
            </ul>
          </>
        ),
        Component: BayesCoinLab,
      },
      quiz: [
        {
          q: "What is the prior in Bayes’ rule?",
          choices: [
            "The probability of the data if the hypothesis is true",
            "The plausibility of the hypothesis before the new data",
            "The plausibility of the hypothesis after the new data",
            "The probability of the data under all hypotheses together",
          ],
          answer: 1,
          explain: "Prior: before. Likelihood: how well the hypothesis predicts the data. Posterior: after.",
        },
        {
          q: "Two observers start from very different priors and then see the same 1,000 coin flips. What happens to their posteriors?",
          choices: [
            "They stay as far apart as the priors were",
            "They move further apart",
            "They become nearly the same",
            "They become flat",
          ],
          answer: 2,
          explain: "With much data the likelihood dominates and the prior hardly matters any more.",
        },
        {
          q: "A coin with a flat prior shows heads three times in three flips. What is the posterior mean for its chance of heads?",
          choices: ["0.8", "1", "0.5", "0.75"],
          answer: 0,
          explain: "(h + 1) / (n + 2) = 4 / 5 = 0.8.",
        },
        {
          q: "Which statement about a 95 % credible interval is correct?",
          choices: [
            "It contains 95 % of the data",
            "It is always narrower than a confidence interval computed from the same data",
            "It needs no assumptions",
            "Given prior and data, the unknown value lies in it with 95 % probability",
          ],
          answer: 3,
          explain: "This direct statement is what the Bayesian approach offers, at the price of having to state a prior.",
        },
        {
          q: "A study reports weak evidence for a claim that contradicts well-tested knowledge. What does Bayesian thinking advise?",
          choices: [
            "Accept the claim, since evidence is evidence",
            "Ignore the study, since priors never change",
            "Shift belief a little; a very implausible claim needs strong evidence",
            "Wait until the p-value falls below 0.05",
          ],
          answer: 2,
          explain: "The posterior combines prior and likelihood. Weak evidence moves a strong prior only slightly.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "reading-statistics",
      unitId: "u6",
      title: "Reading Statistics in the Wild",
      subtitle:
        "A toolkit of questions for numbers in the news: compared with what, out of how many, who was counted, how sure, and what else could explain it.",
      buildsOn: ["honest-graphs", "categorical-data", "experiments-and-causation"],
      Theory: () => (
        <>
          <h2>Numbers with a message</h2>
          <p>
            Most statistics you will ever meet arrive in a sentence written by someone who wants you
            to think something. That is no accusation. Journalists need a story, press offices want
            attention, campaigners have a cause, and each selects. Outright false numbers are rare.
            The usual problem is a true number in a misleading frame. This lesson gathers the
            questions that open such frames. Everything in it was prepared in earlier lessons.
          </p>

          <h2>1. Compared with what?</h2>
          <p>
            A number alone says nothing. “300 accidents” is many or few depending on last year, on
            other towns, on how much traffic there is. “Doubles the risk” needs its starting point:
            from 2 in 10,000 to 4 in 10,000 is a doubling and a difference of two people. Ask for the
            <strong> absolute</strong> numbers behind every relative one, and note the difference
            between per cent and percentage points.
          </p>

          <h2>2. Out of how many?</h2>
          <p>
            Counts need a <strong>denominator</strong>. Half as many accidents again with twice as many
            kilometres cycled is a falling risk per kilometre. More cases of an illness may mean more illness, more
            testing, or more people. Big cities lead every list of absolute numbers, of crimes as of
            good deeds. Rates per person, per kilometre or per attempt are what can be compared.
          </p>

          <h2>3. Which average?</h2>
          <p>
            For skewed quantities, mean and median tell different stories, and whoever reports can
            choose. “Average” pay rises when the owner’s salary rises. Ask which average was used,
            and how the values spread around it.
          </p>

          <h2>4. Who was counted, and who is missing?</h2>
          <p>
            Was there a random sample, or did the participants select themselves? Who never got into
            the data? Success stories interview the survivors: the founders who made it, the
            investors who beat the market, the old people who smoked all their lives. The
            failures that followed the same recipe are not available for interviews.
          </p>

          <h2>5. How sure is this?</h2>
          <p>
            Every figure from a sample has a margin of error, whether it is printed or not. With
            1,000 respondents it is about three percentage points for a share; with 100 it is about
            ten. Changes smaller than the margin are noise. For studies: how many participants? Is
            there an interval? One small study with a surprising result is a lead. Several
            independent studies that agree are knowledge.
          </p>

          <h2>6. What else could explain it?</h2>
          <p>
            For every “X linked to Y”, run through the alternatives: confounders, reversed direction,
            chance, regression to the mean. Was it an experiment with random assignment? If the
            study was in mice or in a test tube, the headline about humans is a hope, not a finding.
          </p>

          <h2>7. How many things were tried?</h2>
          <p>
            A study that examined fifty foods and found one “linked to” an illness has found what
            chance promises. Ask whether the result was the question the study set out to answer, or
            the most striking of many comparisons. The same goes for charts that begin in a
            suspiciously convenient year.
          </p>

          <h2>8. Who says so, and where is the source?</h2>
          <p>
            Who paid for the study, and who is quoting it? That does not settle whether it is right,
            but it tells you where to look closely. Can the original be found, and does it say what
            the headline says? Very often the paper is far more cautious than the press release, and
            the press release more cautious than the headline.
          </p>
          <div className="callout note">
            <span className="co-title">Doubt in both directions</span>
            <p>
              The aim is not to believe nothing. Someone who dismisses every statistic is as easily
              led as someone who believes them all, since they can no longer tell good evidence from
              bad. Apply the questions with the same rigour to numbers you like as to those you do
              not. That last part is the hard one.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Behind the Headline",
        intro: (
          <>
            <p>
              Five invented headlines of kinds you meet every week. For each, first decide what you
              would want to know. Then reveal the table behind it and choose the sentence that
              reports the numbers most fairly. The lab tells you why.
            </p>
            <ul>
              <li>Before revealing a table: which of the eight questions from the lesson fits this headline?</li>
              <li>The bars draw the numbers to one honest scale. How does the picture compare with the headline?</li>
              <li>Look at the two sentences that are not the fairest. One overstates. What does the other do?</li>
              <li>Rewrite each headline so that it is true and still worth printing.</li>
            </ul>
          </>
        ),
        Component: HeadlinesLab,
      },
      quiz: [
        {
          q: "“Eating product X raises the risk of illness Y by 20 %.” Which piece of information is needed most to judge this?",
          choices: [
            "How large the risk is without product X",
            "Who makes product X",
            "How product X tastes",
            "In which country the study was carried out",
          ],
          answer: 0,
          explain: "20 % more than a tiny risk is still tiny. The absolute numbers decide whether it matters.",
        },
        {
          q: "A town reports 15 % more bicycle accidents than five years ago. Which information could turn the message around?",
          choices: [
            "The names of the streets concerned",
            "The weather on the day the report was published by the town",
            "The colour of the bicycles involved",
            "That bicycle traffic has grown by 60 % in the same time",
          ],
          answer: 3,
          explain: "With far more cycling, the risk per kilometre has fallen. Counts need a denominator.",
        },
        {
          q: "A magazine portrays ten people who became rich with a risky investment strategy. What is the flaw?",
          choices: [
            "Ten people are too many",
            "Those who lost money with the same strategy do not appear",
            "Rich people give unreliable answers",
            "The strategy is not described in enough detail to be copied",
          ],
          answer: 1,
          explain: "Survivorship bias: only the winners are visible, however many losers there were.",
        },
        {
          q: "In two polls of 1,000 people each, a party goes from 24 % to 25 %. What can be said?",
          choices: [
            "The party has gained voters",
            "The party has gained about 4 % more voters",
            "One of the two polls must be wrong",
            "The change is within the margin of error; nothing can be read from it",
          ],
          answer: 3,
          explain: "The margin for 1,000 respondents is about three points. One point is noise.",
        },
        {
          q: "A study examined 40 foods and reports that one of them is “significantly linked” with better sleep. Why is caution called for?",
          choices: [
            "Because sleep cannot be measured",
            "Because significant results are always wrong",
            "Because 40 foods are too few",
            "Because with 40 tests a few significant results are expected by chance alone",
          ],
          answer: 3,
          explain: "At α = 0.05 about two of 40 tests of nothing come out significant. The finding needs replication.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "own-study",
      unitId: "u6",
      title: "Capstone: A Study of Your Own",
      subtitle:
        "From a question to an honest report: plan a small study, collect at least thirty observations, describe them, put an interval around the result, and name its weaknesses.",
      buildsOn: ["sampling", "confidence-intervals", "comparing-groups", "reading-statistics"],
      Theory: () => (
        <>
          <h2>The project</h2>
          <p>
            You have taken other people’s numbers apart. Now produce your own. The study will be
            small, and that is the point: on a small scale every decision of a real study has to be
            made by you, and you will see how many there are.
          </p>

          <h2>Step 1: a question that numbers can answer</h2>
          <p>
            Choose something you can measure or count yourself, at least thirty times, without
            special equipment and without bothering anyone. Some possibilities:
          </p>
          <ul>
            <li>How many minutes late is my bus in the morning?</li>
            <li>How long are the sentences in my favourite book (words per sentence)?</li>
            <li>How many cars pass the window in five minutes?</li>
            <li>How many seconds can people in my family stand on one leg with closed eyes?</li>
            <li>How much does a “500 g” pack of something really weigh?</li>
          </ul>
          <p>
            Make the question precise. “Is the bus late?” becomes “By how many minutes does the 7:42
            bus leave my stop late on school days?”. Decide what exactly is measured, in which unit,
            and how: which clock, from when to when.
          </p>

          <h2>Step 2: plan before you look</h2>
          <p>
            Write down, before collecting anything: What is the population (all sentences of the
            book; all school-day mornings of this term)? How is the sample chosen? For the book,
            random page numbers from a random-number generator and the first complete sentence on
            each page are better than “pages that look typical”. What do you expect to find?
            And what will you do with unusual values? Deciding that afterwards is how results get
            bent.
          </p>
          <p>
            If people are involved, ask them first, record no names, and measure nothing that could
            embarrass anyone.
          </p>

          <h2>Step 3: collect</h2>
          <p>
            Keep a log with date and time, the value, and remarks (“roadworks”, “stopwatch started
            late”). Record every observation, including the inconvenient ones. If a measurement
            fails, note it as failed and do not quietly replace it. Thirty is the minimum; fifty is
            better.
          </p>

          <h2>Step 4: describe</h2>
          <p>
            Enter the values in the workbench below. Look at the dot plot first. One hump or two?
            Skewed? Outliers? Then choose the summary that suits the shape: mean and standard
            deviation for a roughly symmetric hump, median and interquartile range otherwise. For an
            outlier, go back to the log. A typing error is corrected; a real value stays in, however
            awkward.
          </p>

          <h2>Step 5: how sure?</h2>
          <p>
            Your thirty values are a sample. The workbench puts a 95 % bootstrap interval around the
            mean or the median, and the classical t interval next to it for comparison. State the
            result with the interval: “The bus left 3.6 minutes late on average (95 % interval 2.4 to
            5.0, n = 32)”. Remember what the interval covers, sampling error, and what it does not:
            everything that was wrong with the sample.
          </p>

          <h2>Step 6: the honest report</h2>
          <p>One page with these parts:</p>
          <ol>
            <li><strong>Question</strong> and what you expected.</li>
            <li><strong>Method</strong>: what was measured, how, when, how the sample was chosen.</li>
            <li><strong>Result</strong>: one chart, centre and spread, the interval.</li>
            <li><strong>Limits</strong>: for whom or what do the results hold? What could have biased them? Only mornings? Only one season? Only people who agreed?</li>
            <li><strong>Next</strong>: what would you do differently with more time?</li>
          </ol>
          <div className="callout note">
            <span className="co-title">The limits section is the mark of quality</span>
            <p>
              A report that lists its own weaknesses is not a weak report. It is one that can be
              trusted, because the reader sees that the author looked for the holes. This is the
              habit that separates statistics from persuasion.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Study Workbench",
        intro: (
          <>
            <p>
              Type or paste your observations, separated by spaces or line breaks; decimal points
              and decimal commas are both accepted. The workbench draws them, summarises them and
              puts a bootstrap interval around the mean or the median. An invented example of 32
              bus delays can be loaded to try it out.
            </p>
            <ul>
              <li>Load the example. What shape has the distribution, and which summary suits it?</li>
              <li>Compare the intervals for the mean and for the median. Which is more affected by the two largest values?</li>
              <li>Delete the largest value and watch mean, median and both intervals. Would deleting it be justified?</li>
              <li>Then clear the field and enter your own data.</li>
            </ul>
          </>
        ),
        Component: StudyLab,
      },
      checklist: [
        { id: "os-question", text: "Chose a question I can answer by measuring or counting something at least thirty times, and wrote it down precisely." },
        { id: "os-measure", text: "Fixed what exactly is measured, in which unit and with which tool." },
        { id: "os-plan", text: "Wrote down the population, how the sample is chosen and what I expect, before collecting anything." },
        { id: "os-consent", text: "If people are involved: asked them first and recorded no names." },
        { id: "os-collect", text: "Collected at least thirty observations and logged every one with date and remarks, leaving none out." },
        { id: "os-plot", text: "Entered the data in the workbench and described the shape of the distribution in words." },
        { id: "os-summary", text: "Chose centre and spread to suit the shape and gave a reason for the choice." },
        { id: "os-outliers", text: "Checked unusual values against the log and decided, with reasons, what to do with each." },
        { id: "os-interval", text: "Stated the result with a 95 % interval and the number of observations." },
        { id: "os-limits", text: "Named at least two things that could have biased the result and said for whom or what it holds." },
        { id: "os-report", text: "Wrote the one-page report: question, method, result with a chart, limits, next steps." },
      ],
    },
  ],
};

import type { UnitModule } from "./types";
import { IntervalsLab, NoiseTestsLab, PermutationLab, PowerLab } from "@/sigma/components/labs/labs-unit4";

export const unit4: UnitModule = {
  unit: {
    id: "u4",
    num: 4,
    title: "Inference",
    track: "advanced",
    blurb:
      "How to say something about the world from one sample, and how sure to be. Build confidence intervals and find out what the 95 % really promises, test a claim by shuffling labels, and learn why twenty tests of nothing usually find something.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "confidence-intervals",
      unitId: "u4",
      title: "Confidence Intervals",
      subtitle:
        "An estimate with its margin of error, the t multiplier for small samples, and the precise meaning of “95 % confidence”, which is not the one most people assume.",
      buildsOn: ["central-limit-theorem"],
      Theory: () => (
        <>
          <h2>An estimate needs a margin</h2>
          <p>
            A sample of 25 light bulbs lasts 1,180 hours on average. How long do the factory’s bulbs
            last? “1,180 hours” is the best single guess, a <strong>point estimate</strong>, and it is
            almost certainly not exactly right. A useful answer says how far off it may be:
            1,180 hours, give or take 40. That range is a <strong>confidence interval</strong>.
          </p>

          <h2>Building the interval</h2>
          <p>
            The central limit theorem says that sample means scatter around the true mean μ roughly
            normally, with standard error σ/√n. In about 95 % of all samples, x̄ therefore lands
            within two standard errors of μ. Turn that sentence around: in about 95 % of all samples,
            μ lies within two standard errors of x̄.
          </p>
          <div className="formula">
            x̄ ± t* · s / √n
            <span className="note">estimate ± multiplier × standard error; the part after ± is the margin of error</span>
          </div>
          <p>
            Two practical details. Nobody knows σ, so the sample’s own s takes its place. That
            introduces extra uncertainty, especially in small samples, and the multiplier has to be
            somewhat larger than the 1.96 of the normal curve. The right multiplier t* comes from the
            <strong> t distribution</strong> with n − 1 degrees of freedom: 2.78 for n = 5, 2.26 for
            n = 10, 2.05 for n = 30, and it approaches 1.96 as n grows.
          </p>
          <p>
            The t distribution was published in 1908 by William Sealy Gosset, a chemist at the
            Guinness brewery in Dublin, who had to draw conclusions from small samples, for example of barley. His
            employer did not allow staff to publish under their own names, so he signed as “Student”.
          </p>

          <h2>What the 95 % means</h2>
          <p>
            Here care is needed. The true mean μ is a fixed number. A particular interval, say 1,140
            to 1,220, either contains it or does not. What is random is the sample, and with it the
            interval. The 95 % describes the <strong>method</strong>:
          </p>
          <div className="callout note">
            <span className="co-title">The promise of a confidence interval</span>
            <p>
              If the same procedure were repeated with new samples again and again, about 95 % of
              the intervals it produces would contain the true value. You have one of those
              intervals and do not know whether it is one of the 95 or one of the 5.
            </p>
          </div>
          <p>
            The tempting sentence “there is a 95 % probability that the true mean lies between 1,140
            and 1,220” says something else, namely a probability about μ after seeing the data. The
            method does not deliver that; a statement of that kind needs the Bayesian approach of
            Unit 6. In everyday practice the two readings often lead to similar decisions, but they
            are different claims, and exam questions as well as careful papers keep them apart.
          </p>
          <p>Further common misreadings:</p>
          <ul>
            <li>The interval does not contain 95 % of the <em>data</em>. It is about the mean, and it is much narrower than the data.</li>
            <li>It does not say that 95 % of future sample means fall inside it.</li>
            <li>It covers sampling error only. Bias from a bad sample is not included, and no formula will find it.</li>
          </ul>

          <h2>Width</h2>
          <p>
            Three things set the width. More spread in the data: wider. Larger samples: narrower, but
            only with √n, so four times the data for half the width. Higher confidence: wider. A 99 %
            interval has to be longer than a 95 % one, since it must miss less often. Certainty and
            precision are traded against each other; a statement like “between 0 and 100,000 hours”
            is very safe and useless.
          </p>

          <h2>Intervals for shares</h2>
          <p>
            For a share from a poll the same pattern applies with standard error √(p̂(1 − p̂)/n). For
            shares near one half that gives a 95 % margin of roughly 1/√n: about ± 3 percentage points
            for 1,000 respondents. A lead of one point in such a poll is no lead.
          </p>
          <p>
            The method assumes a random sample and, for small n, data that are not strongly skewed.
            The lab shows what happens to the promise when the second assumption fails.
          </p>
        </>
      ),
      lab: {
        title: "A Hundred Intervals",
        intro: (
          <>
            <p>
              Each vertical line is a confidence interval from its own random sample. The horizontal
              line is the true mean, which the lab knows and a researcher would not. Intervals that
              miss it are red. Every press of the button draws 100 new samples and adds them to the
              running count.
            </p>
            <ul>
              <li>Bell-shaped population, 95 %: how many of 100 intervals miss? Draw new batches until the running share settles.</li>
              <li>Can you tell from an interval’s look whether it is one of those that miss?</li>
              <li>Change the level to 80 % and to 99 %. What happens to the width and to the number of misses?</li>
              <li>Now the skewed population with n = 5. Does the method keep its promise? And with n = 100?</li>
            </ul>
          </>
        ),
        Component: IntervalsLab,
      },
      quiz: [
        {
          q: "What does “95 % confidence” state about a confidence interval?",
          choices: [
            "95 % of the data lie in the interval",
            "The true value lies in this interval with 95 % probability",
            "The method yields intervals that contain the true value in about 95 % of repetitions",
            "95 % of future sample means will fall in the interval",
          ],
          answer: 2,
          explain: "The percentage belongs to the procedure. A single interval either contains the true value or not.",
        },
        {
          q: "A sample is made four times as large; everything else stays. What happens to the width of the interval?",
          choices: ["It is roughly halved", "It shrinks to a quarter", "It stays the same", "It doubles"],
          answer: 0,
          explain: "The standard error falls with √n, and √4 = 2.",
        },
        {
          q: "Why is the multiplier t* larger than 1.96 for small samples?",
          choices: [
            "Because small samples are always biased to one side",
            "Because the population is smaller",
            "Because the mean is harder to compute",
            "Because s is only an uncertain estimate of σ",
          ],
          answer: 3,
          explain: "Replacing σ by s adds uncertainty; the t distribution compensates with a larger multiplier.",
        },
        {
          q: "From the same data a 99 % and a 95 % interval are computed. Which is true?",
          choices: [
            "Both have the same width",
            "The 99 % interval is wider",
            "The 99 % interval is narrower",
            "It depends on the mean",
          ],
          answer: 1,
          explain: "To miss less often, the interval has to cover more ground.",
        },
        {
          q: "A poll of 1,000 randomly chosen people gives party A 31 % and party B 30 %. What is the sensible reading?",
          choices: [
            "A is ahead",
            "B will catch up",
            "With a margin of about ± 3 points the poll cannot say who is ahead",
            "The poll must be invalid because the two shares do not add up to 100 %",
          ],
          answer: 2,
          explain: "The margin for n = 1,000 is about 3 percentage points; a gap of 1 point is well inside it.",
        },
      ],
      problems: [
        {
          prompt: "A sample of n = 25 has mean 50 and standard deviation s = 10. With t* = 2.064, what is the margin of error of the 95 % interval?",
          answer: 4.128,
          unit: "",
          tolerancePct: 1,
          hint: "Margin = t* · s / √n.",
          explain: "2.064 · 10 / 5 = 4.128. The interval is 50 ± 4.13.",
        },
        {
          prompt: "In a random poll of n = 600, 40 % say yes. What is the 95 % margin of error as a decimal? Use 1.96 · √(p̂(1 − p̂)/n).",
          answer: 0.0392,
          unit: "",
          tolerancePct: 2,
          hint: "0.4 · 0.6 / 600 = 0.0004, and its root is 0.02.",
          explain: "1.96 · 0.02 = 0.0392, about ± 3.9 percentage points.",
        },
        {
          prompt: "A study with n = 100 has a margin of error of 6. How large must n be for a margin of 3, all else equal?",
          answer: 400,
          unit: "",
          hint: "Half the margin needs four times the sample.",
          explain: "The margin falls with √n: 100 · 4 = 400.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "hypothesis-tests",
      unitId: "u4",
      title: "Hypothesis Tests and the p-Value",
      subtitle:
        "Assume nothing is going on, ask how surprising the data would then be, and learn exactly what a p-value is, what it is not, and where 0.05 comes from.",
      buildsOn: ["confidence-intervals", "random-variables"],
      Theory: () => (
        <>
          <h2>Could it be chance?</h2>
          <p>
            Ten people learn a list of words and take a nap; ten others stay awake. An hour later
            the nap group remembers 4.9 words more on average. Does napping help memory? Before
            answering, a duller explanation has to be dealt with: people differ, and if you split
            twenty people into two groups at random, the group means will differ somewhat even if
            nobody naps at all.
          </p>
          <p>
            A hypothesis test turns this worry into a calculation. It has the logic of a proof by
            contradiction, softened by probability.
          </p>
          <ol>
            <li>State the <strong>null hypothesis</strong> H₀: nothing is going on. The nap makes no difference; the observed gap is chance.</li>
            <li>Work out what differences chance alone would produce if H₀ were true.</li>
            <li>See where the observed difference falls among them.</li>
          </ol>

          <h2>Shuffling the labels</h2>
          <p>
            Step 2 needs no formula. If the nap does nothing, the labels “nap” and “no nap” are
            arbitrary stickers on twenty scores. So write the twenty scores on cards, shuffle, deal
            ten into each pile, and note the difference of the means. Repeat a few thousand times.
            The result is a picture of a world in which H₀ holds: the differences pile up around
            zero, and large ones are rare. This is a <strong>permutation test</strong>.
          </p>

          <h2>The p-value</h2>
          <div className="formula">
            p = P( a result at least as extreme as the observed one | H₀ is true )
          </div>
          <p>
            In the shuffling picture, the <strong>p-value</strong> is simply the share of shuffles
            whose difference is at least as large as the real one. A small p says: if nothing were
            going on, data like these would be rare. That speaks against H₀. A large p says the data
            are the kind chance produces all the time.
          </p>
          <p>
            Classical tests such as the t test reach the same number by a formula instead of by
            shuffling: they divide the observed difference by its standard error and look the result
            up in the t distribution. The lab shows both side by side.
          </p>
          <div className="callout warn">
            <span className="co-title">What a p-value is not</span>
            <p>
              It is <strong>not</strong> the probability that the null hypothesis is true, and
              1 − p is not the probability that the effect is real. The p-value is computed
              <em> assuming</em> H₀; it cannot at the same time tell you how likely H₀ is. That
              would be P(H₀ | data), and the p-value is a statement of the kind P(data | H₀): the
              probability of data at least this extreme if H₀ holds. The lesson on conditional probability showed
              how different two such numbers can be.
            </p>
          </div>
          <p>Nor does p measure the size or importance of an effect, and a large p does not prove there is no effect. Absence of evidence is not evidence of absence, least of all in a small study.</p>

          <h2>The threshold 0.05</h2>
          <p>
            Often a threshold α is fixed in advance, and a result with p below α is called
            <strong> statistically significant</strong>. The usual choice is α = 0.05. It is a
            convention with no deeper justification. Ronald Fisher suggested one in twenty as a
            convenient limit in a handbook for researchers in 1925, and the suggestion hardened into
            a habit. (Fisher shaped modern statistics like few others; he was also a committed
            eugenicist.) Fields that can afford it use much stricter thresholds: particle physics
            asks for five standard deviations before announcing a discovery.
          </p>
          <p>
            “Significant” is a technical word here. It means “data this extreme would be rare if H₀
            were true”, not “large” and not “important”. p = 0.049 and p = 0.051 are practically the same
            evidence, and no sensible conclusion should flip between them. A good report gives the
            estimated size of the effect with a confidence interval and the p-value, not a bare
            verdict. In 2016 the American Statistical Association felt it necessary to publish a
            statement reminding researchers of exactly these points.
          </p>

          <h2>Tests and intervals</h2>
          <p>
            The two tools agree. If the 95 % confidence interval for a difference does not contain 0,
            the test of “no difference” gives p &lt; 0.05, and the other way round. The interval tells
            more: it shows which effect sizes are compatible with the data.
          </p>
        </>
      ),
      lab: {
        title: "Shuffle the Labels",
        intro: (
          <>
            <p>
              An invented experiment: words remembered by ten people with a nap and ten without.
              Each shuffle deals the same twenty scores into two new groups at random and adds the
              difference of their means to the histogram on the right.
            </p>
            <ul>
              <li>Shuffle once, several times, and watch the lower rows. How large are the differences that chance produces?</li>
              <li>Shuffle 1,000 times. How many shuffles are at least as extreme as the real experiment?</li>
              <li>Compare your p-value with the one from the t test.</li>
              <li>Switch to “No real difference” and draw new data several times. How often do you get a p-value below 0.05 all the same?</li>
            </ul>
          </>
        ),
        Component: PermutationLab,
      },
      quiz: [
        {
          q: "What does the null hypothesis usually state?",
          choices: [
            "That the researcher’s idea is correct and the effect is real",
            "That there is no effect and any difference is chance",
            "That the sample is too small",
            "That the effect is at least 5 %",
          ],
          answer: 1,
          explain: "H₀ is the dull explanation the data have to argue against.",
        },
        {
          q: "A study reports p = 0.03. What does that mean?",
          choices: [
            "The null hypothesis is true with 3 % probability",
            "The effect is real with 97 % probability",
            "The effect is 3 % in size",
            "If there were no effect, data at least this extreme would occur in about 3 % of studies",
          ],
          answer: 3,
          explain: "The p-value is computed under the assumption that H₀ holds. It is not the probability of H₀.",
        },
        {
          q: "In a permutation test, what is done repeatedly?",
          choices: [
            "The group labels are dealt at random over the observed values",
            "New people are recruited and the whole experiment is carried out again",
            "Outliers are removed",
            "The observed difference is doubled",
          ],
          answer: 0,
          explain: "If H₀ is true the labels are arbitrary, so reshuffling them shows what chance alone produces.",
        },
        {
          q: "Where does the threshold of 0.05 come from?",
          choices: [
            "It follows from the central limit theorem",
            "It is the smallest p-value that can be computed from a sample",
            "It is a convention that goes back to a suggestion by Fisher",
            "It is fixed by law for medical studies",
          ],
          answer: 2,
          explain: "One in twenty was proposed as a convenient limit and stuck. Other fields use other thresholds.",
        },
        {
          q: "A small study finds p = 0.40 for a new teaching method. What may be concluded?",
          choices: [
            "The data are compatible with no effect, but an effect has not been ruled out",
            "The method works with 60 % probability",
            "The method has been shown not to work",
            "The study was carried out incorrectly",
          ],
          answer: 0,
          explain: "A large p means the data do not speak against H₀. A small study can easily miss a real effect.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "power-and-pitfalls",
      unitId: "u4",
      title: "Errors, Power and Pitfalls",
      subtitle:
        "The two ways a test can be wrong, how sample size buys power, why many tests of nothing find something, and why significant is not the same as important.",
      buildsOn: ["hypothesis-tests"],
      Theory: () => (
        <>
          <h2>Two kinds of error</h2>
          <p>A test ends with a decision, and a decision can be wrong in two ways.</p>
          <table>
            <thead>
              <tr><th></th><th>In truth: no effect</th><th>In truth: an effect</th></tr>
            </thead>
            <tbody>
              <tr><td>Test says “significant”</td><td><strong>Type I error</strong> (false alarm)</td><td>correct</td></tr>
              <tr><td>Test says “not significant”</td><td>correct</td><td><strong>Type II error</strong> (a miss)</td></tr>
            </tbody>
          </table>
          <p>
            The probability of a type I error, given that there is no effect, is the threshold α you
            chose: with α = 0.05, one test in twenty of a non-existent effect comes out “significant”.
            The probability of a type II error is called β. This way of thinking about tests, as
            decisions with two error rates, was developed by Jerzy Neyman and Egon Pearson around
            1930.
          </p>
          <p>
            The two errors pull against each other. A stricter α means fewer false alarms and more
            misses, like a smoke detector turned less sensitive. Which error is worse depends on the
            case: missing a dangerous side effect, or raising alarm over a harmless one?
          </p>

          <h2>Power</h2>
          <p>
            The <strong>power</strong> of a test is the probability that it detects an effect that
            really exists: 1 − β. It depends on three things.
          </p>
          <ul>
            <li>The <strong>effect size</strong>. Large effects are easy to see. A common scale is Cohen’s d, the difference of the two means divided by the standard deviation.</li>
            <li>The <strong>sample size</strong>. More data means a smaller standard error, so the same effect stands out more clearly.</li>
            <li>The threshold α. A stricter threshold costs power.</li>
          </ul>
          <p>
            By convention a study is planned for a power of 80 %. For a medium effect of d = 0.5 at
            α = 0.05 that takes about 64 people per group; for a small effect of d = 0.2 about 400
            per group. Many published studies are far smaller. An underpowered study is a poor
            gamble: it will probably miss a real effect, and when it does report a significant one,
            the estimate is usually exaggerated, because in a small study only an unusually large
            chance result clears the threshold.
          </p>

          <h2>Many tests</h2>
          <p>
            One test of a non-existent effect gives a false alarm with probability 0.05. Twenty such
            tests give at least one false alarm with probability 1 − 0.95²⁰ ≈ 0.64. Test enough
            things and something will be “significant”.
          </p>
          <p>
            This happens openly, when a study measures twenty outcomes, and covertly, when a
            researcher tries different subgroups, different outlier rules and different stopping
            points and reports the version that worked. The second is called
            <strong> p-hacking</strong>, and it rarely feels like cheating to the person doing it.
            Together with the habit of journals to publish significant results and leave the rest in
            the drawer (<strong>publication bias</strong>), it is a main reason why many striking
            findings have failed to reappear when other teams repeated the studies.
          </p>
          <p>Remedies exist. Write down the hypothesis and the analysis before collecting data (preregistration). Correct for the number of tests, most simply by dividing α by that number (the Bonferroni correction). Treat a single surprising result as a lead until it has been replicated.</p>

          <h2>Significant is not important</h2>
          <p>
            With a large enough sample, any difference that is not exactly zero becomes
            significant. A study of 200,000 people may find, with p &lt; 0.001, that a diet lowers
            weight by 80 grams. The effect is real and irrelevant. In the other direction, a small
            study may fail to reach significance for an effect that would matter greatly.
          </p>
          <div className="callout note">
            <span className="co-title">Three questions for every result</span>
            <p>
              How large is the effect, in units that mean something? How precisely is it known
              (the confidence interval)? And how many other comparisons were made along the way?
              The p-value answers none of them on its own.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Twenty Tests of Nothing",
        intro: (
          <>
            <p>
              Each tile is one test comparing two groups drawn from the same population, so every
              null hypothesis here is true and every “significant” result is a false alarm. Each
              press of the button runs 20 new tests and adds them to the totals.
            </p>
            <ul>
              <li>Run ten batches. In how many of them is at least one tile significant?</li>
              <li>What share of all single tests is significant? Which number does it approach?</li>
              <li>Switch to 0.05 shared among 20 tests. What happens to the batches with a discovery?</li>
              <li>What would this correction cost if one of the twenty effects were real?</li>
            </ul>
          </>
        ),
        Component: NoiseTestsLab,
      },
      extraLab: {
        title: "A Thousand Experiments",
        intro: (
          <>
            <p>
              This time there is a real effect of a size you set. A thousand experiments are
              simulated; the histogram shows their p-values, the curve the power for each group
              size.
            </p>
            <ul>
              <li>With d = 0.5 and 64 per group: what share of experiments finds the effect?</li>
              <li>Reduce the groups to 20. How many experiments now miss an effect that is really there?</li>
              <li>Set d to 0. What shape has the histogram of p-values, and what share is below α?</li>
              <li>How many people per group does d = 0.2 need for 80 % power? Is the slider long enough?</li>
            </ul>
          </>
        ),
        Component: PowerLab,
      },
      quiz: [
        {
          q: "What is a type I error?",
          choices: [
            "Calling an effect significant although there is none",
            "Missing an effect that exists because the study was too small",
            "Using too small a sample",
            "Computing the p-value incorrectly",
          ],
          answer: 0,
          explain: "The false alarm. Its probability, when there is no effect, is α.",
        },
        {
          q: "What does a power of 80 % mean?",
          choices: [
            "80 % of significant results are true",
            "The null hypothesis is false with 80 % probability",
            "The effect explains 80 % of the variation",
            "If the assumed effect exists, the study detects it with 80 % probability",
          ],
          answer: 3,
          explain: "Power is P(significant | effect exists) = 1 − β.",
        },
        {
          q: "A study tests 20 unrelated outcomes at α = 0.05, and in truth nothing has any effect. How likely is at least one significant result?",
          choices: ["About 5 %", "About 64 %", "About 20 %", "Exactly 100 %"],
          answer: 1,
          explain: "1 − 0.95²⁰ ≈ 0.64.",
        },
        {
          q: "A study of 200,000 people finds a highly significant effect (p < 0.001). What does that say about the size of the effect?",
          choices: [
            "It must be large",
            "It must be medically important, or it would not have been detected so clearly",
            "Nothing; with so many people even a tiny effect becomes significant",
            "It is exactly 0.1 %",
          ],
          answer: 2,
          explain: "Significance reflects effect size and sample size together. Always ask for the effect size itself.",
        },
        {
          q: "Which measure increases the power of a planned study without raising the false-alarm rate?",
          choices: [
            "Raising α from 0.05 to 0.10",
            "Enlarging the sample",
            "Testing more outcomes",
            "Stopping as soon as p falls below 0.05",
          ],
          answer: 1,
          explain: "More data shrink the standard error. The other choices buy apparent success with more false alarms.",
        },
      ],
    },
  ],
};

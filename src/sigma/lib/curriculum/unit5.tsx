import type { UnitModule } from "./types";
import { BootstrapLab, RandomiseLab, SimpsonLab, TableLab } from "@/sigma/components/labs/labs-unit5";

export const unit5: UnitModule = {
  unit: {
    id: "u5",
    num: 5,
    title: "Comparing and Explaining",
    track: "advanced",
    blurb:
      "Most questions compare: before and after, treated and untreated, one group and another. Estimate a difference by resampling your own data, test whether two categories are related, and see why only a coin toss can separate a cause from its company.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "comparing-groups",
      unitId: "u5",
      title: "Comparing Two Groups",
      subtitle:
        "The difference of two means with its interval, paired against independent designs, effect size, and the bootstrap: inference by resampling your own data.",
      buildsOn: ["confidence-intervals", "hypothesis-tests"],
      Theory: () => (
        <>
          <h2>The quantity of interest is a difference</h2>
          <p>
            Does a warm-up shorten reaction times? Do plants grow taller with fertiliser? The answer
            is a <strong>difference of two means</strong>, and like every estimate it needs a margin
            of error. The pattern is the familiar one, estimate ± multiplier × standard error, with a
            standard error that combines the uncertainty of both groups:
          </p>
          <div className="formula">
            (x̄₁ − x̄₂) ± t* · √( s₁²/n₁ + s₂²/n₂ )
          </div>
          <p>
            The variances add, even though the means are subtracted: two uncertain numbers make a
            difference that is more uncertain than either. If the interval excludes 0, the matching
            test, the <strong>two-sample t test</strong>, gives p below 0.05. Report the interval. It
            says how large the difference might be, which the bare verdict does not.
          </p>

          <h2>Two designs</h2>
          <p>
            There are two ways to collect such data, and they call for different analyses.
          </p>
          <p>
            <strong>Independent groups.</strong> Twelve people react without a warm-up, twelve
            <em> other</em> people with one. The difference between the groups has to stand out
            against the full variation between people, and people differ a great deal.
          </p>
          <p>
            <strong>Paired data.</strong> The same twelve people are measured twice, once without and
            once with the warm-up. Now compute each person’s own difference and analyse those twelve
            numbers as a single sample. Whether someone is generally fast or slow cancels out of
            their difference. What remains is far less noisy, and the interval can be several times
            narrower for the same number of measurements.
          </p>
          <div className="callout note">
            <span className="co-title">The design decides the analysis</span>
            <p>
              Treating paired data as two independent groups wastes most of their information.
              Treating independent groups as paired is simply wrong, since there is nothing that
              pairs person 3 of one group with person 3 of the other. Pairing has its own trap:
              the order of the two measurements (practice, tiredness) must be varied or randomised.
            </p>
          </div>

          <h2>How large is the difference?</h2>
          <p>
            A difference of 3 hundredths of a second: is that much? An <strong>effect size</strong>
            puts it in proportion. Cohen’s d divides the difference of the means by the standard
            deviation of the single values:
          </p>
          <div className="formula">
            d = (x̄₁ − x̄₂) / s
          </div>
          <p>
            Rough landmarks are 0.2 for a small, 0.5 for a medium and 0.8 for a large effect. They
            are crutches, proposed for a field without better yardsticks. Where the unit means
            something (minutes, euros, millimetres of mercury) the plain difference with its interval
            is usually the more useful report.
          </p>

          <h2>The bootstrap</h2>
          <p>
            The formulas above rest on the t distribution and on means. What about the median, or a
            ratio, or data too skewed for comfort? In 1979 the American statistician Bradley Efron
            proposed a method that replaces the formula by computing power.
          </p>
          <p>
            The idea: the sample is the best picture of the population you have. So let the sample
            stand in for the population and draw from it. A <strong>bootstrap resample</strong> is a
            sample of the same size n drawn from your own data <em>with replacement</em>, so some
            values appear twice or three times and others not at all. Compute the statistic for the
            resample. Repeat two thousand times. The spread of the two thousand results shows how
            much the statistic varies from sample to sample, and the middle 95 % of them is a
            confidence interval.
          </p>
          <p>
            For paired data, resample the per-person differences. For two groups, resample each group
            separately. The procedure is the same for a mean, a median or anything else you can
            compute.
          </p>
          <p>
            The bootstrap is no magic. It cannot repair a biased sample, since it copies the bias
            faithfully, and with very small samples (below ten or so) the data are too coarse a
            picture of the population for it to be trusted. The name comes from the phrase about
            pulling oneself up by one’s own bootstraps.
          </p>
        </>
      ),
      lab: {
        title: "With and Without a Warm-up",
        intro: (
          <>
            <p>
              Invented reaction times in hundredths of a second: twelve without and twelve with a
              warm-up. The histogram shows the difference of the means in 2,000 bootstrap resamples;
              its middle 95 % is the interval. The same numbers can be read as two separate groups or
              as the same twelve people measured twice.
            </p>
            <ul>
              <li>Two separate groups: does the interval contain 0? What would you conclude?</li>
              <li>Now tell the lab that the rows are the same twelve people. What happens to the width of the interval, and why does the difference itself not change?</li>
              <li>Compare the bootstrap interval with the t interval in both views.</li>
              <li>Draw new data several times. How often do the two designs disagree about whether 0 is inside?</li>
            </ul>
          </>
        ),
        Component: BootstrapLab,
      },
      quiz: [
        {
          q: "Twelve runners are timed over 100 m in old and in new shoes. How should the data be analysed?",
          choices: [
            "As two independent groups of twelve runners each",
            "As one sample of 24 times",
            "By comparing the two fastest times",
            "As twelve paired differences, one per runner",
          ],
          answer: 3,
          explain: "Each runner is their own comparison. The differences remove the large variation between runners.",
        },
        {
          q: "Why is the interval for paired data often much narrower?",
          choices: [
            "Because paired data contain more measurements",
            "Because the differences between people cancel out of each pair",
            "Because a smaller multiplier is used",
            "Because paired data are always normally distributed around their mean",
          ],
          answer: 1,
          explain: "Only the variation within a person remains, and that is usually far smaller.",
        },
        {
          q: "How is a bootstrap resample drawn?",
          choices: [
            "n values from the sample itself, with replacement",
            "n new values from the population",
            "Half of the sample, without replacement",
            "n values from a normal distribution with the same mean",
          ],
          answer: 0,
          explain: "The sample stands in for the population. Drawing with replacement makes each resample different.",
        },
        {
          q: "The 95 % interval for the difference of two means runs from −1.2 to 6.8. What follows?",
          choices: [
            "The difference is certainly positive",
            "There is certainly no difference",
            "The data are compatible with no difference, and also with a sizeable positive one",
            "The study must be repeated with paired data",
          ],
          answer: 2,
          explain: "0 is inside, so “no difference” cannot be ruled out, but neither can a difference of 6.",
        },
        {
          q: "What does Cohen’s d = 0.5 say?",
          choices: [
            "The p-value is 0.5",
            "Half of the people improved",
            "The means differ by half a standard deviation",
            "The correlation between the two groups is exactly 0.5",
          ],
          answer: 2,
          explain: "d expresses the difference of the means in units of the standard deviation of single values.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "categorical-data",
      unitId: "u5",
      title: "Categorical Data and Chi-Square",
      subtitle:
        "Two-way tables, expected counts under “no relationship”, the chi-square statistic, and the difference between relative and absolute risk.",
      buildsOn: ["conditional-probability", "hypothesis-tests"],
      Theory: () => (
        <>
          <h2>Counts in a table</h2>
          <p>
            When both variables are categories, there are no means to compare. The data are counts
            in a <strong>two-way table</strong> (a contingency table). An invented example: 100
            pupils are asked whether they have a pet and whether they prefer the mountains or the
            sea.
          </p>
          <table>
            <thead>
              <tr><th></th><th>Mountains</th><th>Sea</th><th>Total</th></tr>
            </thead>
            <tbody>
              <tr><td>Pet</td><td>30</td><td>20</td><td>50</td></tr>
              <tr><td>No pet</td><td>20</td><td>30</td><td>50</td></tr>
              <tr><td>Total</td><td>50</td><td>50</td><td>100</td></tr>
            </tbody>
          </table>
          <p>
            Compare <strong>shares within rows</strong>, not raw counts: 60 % of pet owners prefer the
            mountains, 40 % of the others. Is that a relationship, or what chance does with 100
            pupils?
          </p>

          <h2>What would “no relationship” look like?</h2>
          <p>
            If the two variables were independent, each row would split in the same proportions as
            the whole table. Half of all pupils prefer the mountains, so half of each row should:
            25 in every cell. In general the <strong>expected count</strong> of a cell is
          </p>
          <div className="formula">
            E = row total · column total / grand total
          </div>
          <p>
            This is the multiplication rule for independent events from Unit 1, written in counts.
          </p>

          <h2>The chi-square statistic</h2>
          <p>
            Now measure how far the observed counts O are from the expected ones:
          </p>
          <div className="formula">
            χ² = Σ (O − E)² / E
            <span className="note">summed over all cells</span>
          </div>
          <p>
            Squaring makes every deviation count as positive; dividing by E puts it in proportion, as
            a deviation of 5 is a lot next to an expected 10 and little next to an expected 1,000.
            In the example each cell is off by 5: χ² = 4 · 25/25 = 4.
          </p>
          <p>
            Is 4 large? If the variables are unrelated, χ² follows the
            <strong> chi-square distribution</strong>, whose shape depends on the
            <strong> degrees of freedom</strong>: (rows − 1) · (columns − 1). That is the number of
            cells you can fill in freely before the totals fix the rest; in a 2 × 2 table, one. For
            one degree of freedom, values above 3.84 occur in 5 % of cases. So χ² = 4 gives a p-value
            just under 0.05. The test was introduced by Karl Pearson in 1900.
          </p>
          <p>
            The chi-square curve is an approximation that works when the counts are not too small.
            The usual rule: every expected count should be at least 5. For smaller tables, shuffling
            (as in the permutation test) gives the honest answer, and the lab shows both. In small
            tables the two can differ noticeably, because only a few distinct tables are possible
            and the smooth curve cannot follow the steps.
          </p>
          <p>
            A significant χ² speaks for some relationship. It does not say where in the
            table, how strong, or in which direction. For that, go back to the row shares.
          </p>

          <h2>Relative and absolute risk</h2>
          <p>
            In medicine a 2 × 2 table often has rows “treated” and “not treated” and columns “ill”
            and “not ill”. Its message can be put in two ways. Suppose (invented numbers) that 2 in
            1,000 untreated and 1 in 1,000 treated people fall ill.
          </p>
          <ul>
            <li><strong>Relative risk</strong>: the treatment halves the risk; a reduction of 50 %.</li>
            <li><strong>Absolute risk reduction</strong>: the risk falls by one in a thousand; 0.1 percentage points.</li>
          </ul>
          <p>
            Both statements are true. The first sounds like a breakthrough, the second like a
            footnote, and headlines regularly choose the first. The absolute number answers the
            practical question: a thousand people must be treated for one of them to benefit. When
            you meet “doubles the risk” or “cuts the risk by half”, always ask: from what to what?
          </p>
          <div className="callout note">
            <span className="co-title">Percent and percentage points</span>
            <p>
              A rise from 10 % to 12 % is a rise of 2 <em>percentage points</em> and of 20 <em>per
              cent</em>. Confusing the two is one of the most common errors in reporting on numbers.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Is the Table Just Chance?",
        intro: (
          <>
            <p>
              Type counts into a table of two or three groups and outcomes. Below each count stands
              the count expected if groups and outcomes were unrelated. The histogram shows the
              chi-square values of 2,000 shuffled tables with the same totals, the line the value of
              your table.
            </p>
            <ul>
              <li>Start with the given 2 × 2 table. Check one expected count and the chi-square value by hand.</li>
              <li>Compare the p-value from the curve with the share from shuffling. Why do they differ in so small a table?</li>
              <li>Multiply every count by 4. The row shares stay the same. What happens to chi-square and to p?</li>
              <li>Enter a table with relative risk 2 and an absolute difference of less than one percentage point.</li>
            </ul>
          </>
        ),
        Component: TableLab,
      },
      quiz: [
        {
          q: "A table has row total 40, column total 30 and grand total 120. What is the expected count of that cell if the variables are unrelated?",
          choices: ["10", "30", "40", "12"],
          answer: 0,
          explain: "40 · 30 / 120 = 10.",
        },
        {
          q: "How many degrees of freedom has the chi-square test for a table with 3 rows and 4 columns?",
          choices: ["12", "7", "6", "11"],
          answer: 2,
          explain: "(3 − 1) · (4 − 1) = 6.",
        },
        {
          q: "A chi-square test of a large table gives p = 0.001. What has been shown?",
          choices: [
            "The relationship is strong",
            "The data speak clearly against “no relationship”; strength and direction need the shares",
            "One variable causes the other",
            "All cells differ from their expected counts",
          ],
          answer: 1,
          explain: "The test only says that such a pattern would be rare if there were no relationship. With many cases even a weak relationship gives a tiny p.",
        },
        {
          q: "A drug lowers the risk of an illness from 4 in 10,000 to 2 in 10,000. Which statement is correct?",
          choices: [
            "The relative risk falls by 2 % and the absolute risk by 50 %",
            "Relative and absolute risk both fall by 50 %",
            "Relative risk and absolute risk both fall by the same amount, 0.02 percentage points",
            "The relative risk falls by 50 % and the absolute risk by 0.02 percentage points",
          ],
          answer: 3,
          explain: "Half the risk in relative terms; in absolute terms 2 in 10,000, which is 0.02 percentage points.",
        },
        {
          q: "When is the chi-square curve an unreliable approximation?",
          choices: [
            "When the table has more than four cells or more than two rows",
            "When the p-value is small",
            "When the rows have different totals",
            "When expected counts are small, for instance below 5",
          ],
          answer: 3,
          explain: "With small expected counts the statistic takes only a few distinct values and the smooth curve fits badly.",
        },
      ],
      problems: [
        {
          prompt: "Rows: 80 girls and 120 boys. Columns: 50 pupils play chess, 150 do not. How many girls would be expected to play chess if sex and chess were unrelated?",
          answer: 20,
          unit: "",
          hint: "Row total · column total / grand total.",
          explain: "80 · 50 / 200 = 20.",
        },
        {
          prompt: "A 2 × 2 table has the observed counts 30, 20 (first row) and 20, 30 (second row). All expected counts are 25. What is χ²?",
          answer: 4,
          unit: "",
          hint: "Each cell contributes (O − E)² / E = 25 / 25.",
          explain: "Four cells with 1 each: χ² = 4.",
        },
        {
          prompt: "Of 400 treated people 12 fall ill, of 400 untreated people 30. What is the relative risk of the treated compared with the untreated?",
          answer: 0.4,
          unit: "",
          hint: "Divide the two shares: 12/400 by 30/400.",
          explain: "0.03 / 0.075 = 0.4. The treated have 40 % of the risk of the untreated.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "experiments-and-causation",
      unitId: "u5",
      title: "Experiments and Causation",
      subtitle:
        "Confounding variables, Simpson’s paradox, and why assigning treatments by coin toss is the strongest tool statistics has for finding causes.",
      buildsOn: ["correlation", "comparing-groups", "sampling"],
      Theory: () => (
        <>
          <h2>Observing and intervening</h2>
          <p>
            People who take vitamin tablets are healthier on average than people who do not. Do the
            tablets work? In an <strong>observational study</strong> the researcher only watches who
            does what. The people who choose tablets also tend to exercise more, smoke less and have
            more money. Any of these may be the reason for their health.
          </p>
          <p>
            A variable that is connected both with the supposed cause and with the outcome is a
            <strong> confounder</strong> (a lurking variable). It mixes its own effect into the
            comparison, and the data alone cannot pull the two apart.
          </p>

          <h2>Simpson’s paradox</h2>
          <p>
            Confounding can do more than exaggerate. It can reverse a result. A well-known
            example comes from a study of kidney-stone treatments published in the British Medical
            Journal in 1986 (Charig, Webb, Payne and Wickham). Treatment A, open surgery, was better
            for small stones, the mild cases (93 % of patients were treated successfully against
            87 %), and better for large stones, the severe cases (73 % against 69 %). Yet in the
            totals treatment B, a less invasive procedure, looked better: 83 % against 78 %. How?
          </p>
          <p>
            Doctors gave the stronger treatment A mostly to severe cases and B mostly to mild ones.
            A’s overall rate is dominated by patients who were unlikely to recover anyway, B’s by
            patients who were likely to. The totals compare not A with B but severe cases with mild
            ones. The severity of the case is the confounder.
          </p>
          <p>
            The reversal is named after the British statistician Edward Simpson, who described it in
            1951; others had noticed it before him. It teaches that a table can change its message
            when it is split by a third variable, and that no rule of arithmetic says which version
            to believe. That takes knowledge of how the data came about. Here severity influences
            both the choice of treatment and the recovery, so the split tables are the ones to trust.
          </p>

          <h2>The coin toss</h2>
          <p>
            One could try to list all confounders and adjust for each. But the list is never
            complete; the important one may be something nobody measured. There is a way around the
            whole problem. In a <strong>randomised experiment</strong> the researcher decides who gets
            the treatment, and decides by chance.
          </p>
          <p>
            If a coin assigns the treatment, nothing about a person can influence which group they
            land in: not fitness, not wealth, not anything unknown. The two groups are then alike on
            average in every respect, measured or not, and differ systematically in one thing only,
            the treatment. A difference in outcome beyond what chance explains can be attributed to
            it. Random assignment also makes the size of “what chance explains” calculable; this is
            precisely the logic of the permutation test.
          </p>
          <p>
            The idea was developed by Fisher in the 1920s for agricultural field trials. In medicine
            a trial of streptomycin against tuberculosis, published in Britain in 1948, is usually
            named as the first modern randomised controlled trial.
          </p>
          <p>Good experiments add further safeguards:</p>
          <ul>
            <li>a <strong>control group</strong>, since without comparison, regression to the mean and natural recovery pass for an effect;</li>
            <li>a <strong>placebo</strong>, so that the expectation of being treated is the same in both groups;</li>
            <li><strong>blinding</strong>: neither participants nor those who assess the outcome know who received what (double-blind);</li>
            <li>enough participants, as random assignment balances groups only on average and small groups can be unlucky.</li>
          </ul>

          <h2>When no experiment is possible</h2>
          <p>
            Nobody may be assigned by coin toss to smoke for thirty years. Much important knowledge
            rests on observational data all the same. That smoking causes lung cancer was established
            from the 1950s on without a randomised experiment in humans, by evidence that fitted
            together: a very strong association, found again and again in different populations; more
            smoking, more risk; the cause preceding the effect; risk falling after quitting; a
            plausible biological mechanism; and the failure of every proposed confounder to explain
            the pattern away.
          </p>
          <div className="callout note">
            <span className="co-title">Questions for a causal claim</span>
            <p>
              Was it an experiment or an observation? If an observation: what else distinguishes the
              groups? Could the effect be causing the “cause”? Does more of the cause go with more of
              the effect? Has anyone found the same in other data?
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Better in Every Group, Worse Overall",
        intro: (
          <>
            <p>
              Two treatments with 400 patients each. The four recovery rates are those of the
              kidney-stone study in the lesson, and they never change: A has the higher rate among
              mild cases and among severe cases. The patient numbers are made up. You decide how
              many severe cases each treatment gets.
            </p>
            <ul>
              <li>Start with equal shares of severe cases. Which treatment looks better overall?</li>
              <li>Give A mostly severe cases and B mostly mild ones. At what point does the overall picture flip?</li>
              <li>Can you make A look better overall by more than it is within either kind of case?</li>
              <li>Which comparison would a random assignment of patients produce?</li>
            </ul>
          </>
        ),
        Component: SimpsonLab,
      },
      extraLab: {
        title: "Who Gets the Treatment?",
        intro: (
          <>
            <p>
              An invented study with 200 people and a treatment whose true effect you set. Half of
              the people are fit to begin with and score higher whatever happens. Either a coin
              decides who is treated, or people choose for themselves.
            </p>
            <ul>
              <li>Coin, several new studies: how close does the observed difference come to the true effect?</li>
              <li>Let people choose. By how much is the study off now? Reveal the hidden variable to see why.</li>
              <li>Set the true effect to 0 and let people choose. What would a newspaper report?</li>
              <li>Does the coin make the two groups exactly equal in fitness, or only roughly?</li>
            </ul>
          </>
        ),
        Component: RandomiseLab,
      },
      quiz: [
        {
          q: "What is a confounder?",
          choices: [
            "A variable that is related both to the supposed cause and to the outcome",
            "A measurement error in the outcome",
            "A participant who drops out of the study",
            "A variable that is unrelated to everything else",
          ],
          answer: 0,
          explain: "Because it travels with the supposed cause and affects the outcome, its influence is mistaken for the cause’s.",
        },
        {
          q: "Why does random assignment allow a causal conclusion?",
          choices: [
            "Because it enlarges the sample",
            "Because it removes measurement error",
            "Because it makes the groups alike on average in everything except the treatment",
            "Because it guarantees a significant result",
          ],
          answer: 2,
          explain: "Chance cannot be influenced by any property of the participants, known or unknown.",
        },
        {
          q: "Treatment A has the higher success rate both for mild and for severe cases, but the lower one overall. How is that possible?",
          choices: [
            "It is a calculation error; with correct numbers this cannot happen",
            "A was given mostly to severe cases, whose chances are worse anyway",
            "The sample is too small",
            "The success rates were rounded",
          ],
          answer: 1,
          explain: "Simpson’s paradox: the totals mix the effect of the treatment with the unequal make-up of the groups.",
        },
        {
          q: "What is the purpose of a placebo group?",
          choices: [
            "To save medication",
            "To make the sample larger",
            "To give all participants at least some benefit from taking part",
            "To make the expectation of being treated equal in both groups",
          ],
          answer: 3,
          explain: "People often feel better merely because they are treated. The placebo keeps that equal, so the difference is the drug’s.",
        },
        {
          q: "An observational study finds that people who eat breakfast have better marks. What is the most careful conclusion?",
          choices: [
            "The two go together; whether breakfast is the cause, the data cannot say",
            "Good marks make people hungry in the morning",
            "Breakfast improves marks",
            "The correlation is meaningless",
          ],
          answer: 0,
          explain: "Families that provide a regular breakfast may differ in many other ways. It is a lead worth testing, not a proof.",
        },
      ],
    },
  ],
};

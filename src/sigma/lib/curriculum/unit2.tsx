import type { UnitModule } from "./types";
import { CltLab, NormalLab, SamplingLab } from "@/sigma/components/labs/labs-unit2";

export const unit2: UnitModule = {
  unit: {
    id: "u2",
    num: 2,
    title: "From Sample to World",
    blurb:
      "You never see the whole population, only a sample of it. Meet the bell curve and the rule of 68, 95 and 99.7, find out what makes a sample trustworthy and what ruins it, and watch averages of almost anything arrange themselves into the same shape.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "normal-distribution",
      unitId: "u2",
      title: "The Normal Distribution",
      subtitle:
        "The bell curve, its two parameters, z-scores, the 68–95–99.7 rule, and the reminder that it is a model which some data fit and others do not.",
      buildsOn: ["centre-and-spread", "random-variables"],
      Theory: () => (
        <>
          <h2>A curve instead of bars</h2>
          <p>
            Measure something many times, the length of a table or the time of a pendulum swing, and
            the histogram of the results tends to take a familiar form: a single hump in the middle,
            symmetric, thinning out quickly on both sides. As the number of values grows and the bins
            narrow, the staircase of bars approaches a smooth curve.
          </p>
          <p>
            For a continuous quantity a <strong>density curve</strong> replaces the list of
            probabilities. The probability is no longer the height of a bar but the
            <strong> area</strong> under the curve over an interval; the total area is 1. The
            probability of any single exact value is zero, which is no paradox: nobody is exactly
            170.000… cm tall.
          </p>

          <h2>The bell curve</h2>
          <p>
            The most important density curve is the <strong>normal distribution</strong>. It is fixed
            by two numbers: the mean μ, where the peak sits, and the standard deviation σ, which sets
            the width. Change μ and the bell slides sideways; change σ and it becomes wide and low or
            narrow and tall.
          </p>
          <p>
            Abraham de Moivre found the curve in 1733 as an approximation for the binomial
            distribution with many trials. Carl Friedrich Gauss used it in 1809 to describe the
            errors of astronomical measurements, which is why it is also called the Gaussian
            distribution. Why this particular curve turns up so often is explained by the central
            limit theorem two lessons from now.
          </p>

          <h2>z-scores: one ruler for all bells</h2>
          <p>
            All normal distributions are the same curve drawn at different scales. To compare values
            from different bells, express each as its distance from the mean in standard deviations:
          </p>
          <div className="formula">
            z = (x − μ) / σ
            <span className="note">z = 2 means “two standard deviations above the mean”</span>
          </div>
          <p>
            A score of 130 on a test with mean 100 and standard deviation 15 has z = 2. A height of
            186 cm in a group with mean 170 cm and standard deviation 8 cm also has z = 2. In their
            respective groups the two are equally unusual.
          </p>

          <h2>68, 95, 99.7</h2>
          <p>In every normal distribution</p>
          <ul>
            <li>about <strong>68 %</strong> of the values lie within one standard deviation of the mean,</li>
            <li>about <strong>95 %</strong> within two (more exactly: within 1.96),</li>
            <li>about <strong>99.7 %</strong> within three.</li>
          </ul>
          <p>
            By symmetry, about 2.5 % lie more than two standard deviations above the mean and as many
            below. Values beyond three standard deviations occur about three times in a thousand.
            This <strong>empirical rule</strong> is enough for most estimates; exact areas for any z
            come from a table or from the lab below.
          </p>

          <h2>A model, not a law</h2>
          <p>
            The word “normal” is unlucky: it suggests that data ought to look like this. Many do not.
            Incomes, waiting times, the sizes of cities and the strengths of earthquakes are strongly
            skewed. Reaction times cannot be negative. In such data, values “five standard deviations
            out” that the normal model calls practically impossible happen regularly.
          </p>
          <div className="callout warn">
            <span className="co-title">Look before you model</span>
            <p>
              Before using the 68–95–99.7 rule on data, draw the histogram. One hump, roughly
              symmetric, no long tail? Then the rule is a good approximation. Otherwise it gives
              confident wrong answers, and the errors are largest in the tails, exactly where rare
              and costly events live.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Area Under the Bell",
        intro: (
          <>
            <p>
              Choose two limits in z and read off the area between them. The same interval is also
              given as a test score with mean 100 and standard deviation 15. A histogram of 500
              invented values can be put behind the curve to compare model and data.
            </p>
            <ul>
              <li>Use the quick intervals ± 1, ± 2 and ± 3. Do you get 68, 95 and 99.7 %?</li>
              <li>Which z has roughly 5 % of the area above it? And roughly 2.5 %?</li>
              <li>Put “Measurement errors” behind the curve. How well does the share in ± 2 match the model?</li>
              <li>Now “Waiting times”. Compare model and data above z = 2. Which is larger, and by what factor?</li>
            </ul>
          </>
        ),
        Component: NormalLab,
      },
      quiz: [
        {
          q: "Which two numbers fix a normal distribution completely?",
          choices: ["Minimum and maximum", "Mean and standard deviation", "Median and range", "Sample size and mean"],
          answer: 1,
          explain: "μ places the bell, σ sets its width. Everything else follows.",
        },
        {
          q: "A test has mean 100 and standard deviation 15. What z-score belongs to a result of 85?",
          choices: ["−1", "−15", "0.85", "1"],
          answer: 0,
          explain: "z = (85 − 100) / 15 = −1: one standard deviation below the mean.",
        },
        {
          q: "About what share of values in a normal distribution lies within two standard deviations of the mean?",
          choices: ["50 %", "68 %", "99.7 %", "95 %"],
          answer: 3,
          explain: "The middle step of the 68–95–99.7 rule.",
        },
        {
          q: "For a continuous quantity, how is the probability of an interval read from a density curve?",
          choices: [
            "As the height of the curve at the middle of the interval",
            "As the width of the interval",
            "As the area under the curve over the interval",
            "As the steepness of the curve",
          ],
          answer: 2,
          explain: "Probability is area. The total area under a density curve is 1.",
        },
        {
          q: "Why should household incomes not be described with the 68–95–99.7 rule?",
          choices: [
            "Because incomes are categorical data",
            "Because their distribution is strongly skewed, not bell-shaped",
            "Because incomes have no mean",
            "Because the rule only holds for samples of fewer than 30 households",
          ],
          answer: 1,
          explain: "The rule belongs to the normal model. Incomes have a long right tail that the model does not have.",
        },
      ],
      problems: [
        {
          prompt: "Heights in a group are roughly normal with mean 170 cm and standard deviation 8 cm. What is the z-score of 186 cm?",
          answer: 2,
          unit: "",
          hint: "z = (x − μ) / σ.",
          explain: "(186 − 170) / 8 = 2.",
        },
        {
          prompt: "Same group (mean 170 cm, SD 8 cm). By the empirical rule, what share of people is between 162 cm and 178 cm? Give a decimal.",
          answer: 0.68,
          unit: "",
          tolerancePct: 2,
          hint: "162 and 178 are one standard deviation either side of the mean.",
          explain: "Within ± 1 σ lie about 68 %, so 0.68.",
        },
        {
          prompt: "A test has mean 500 and standard deviation 100. Which score has z = −1.5?",
          answer: 350,
          unit: "",
          hint: "x = μ + z · σ.",
          explain: "500 − 1.5 · 100 = 350.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "sampling",
      unitId: "u2",
      title: "Samples and Bias",
      subtitle:
        "Population and sample, why random selection works, the difference between scatter and bias, and why a huge biased sample is worse than a small fair one.",
      buildsOn: ["centre-and-spread", "probability"],
      seeAlso: [
        { course: "biome", slug: "measuring-biodiversity", label: { en: "Biome: Measuring Biodiversity", de: "Biome: Biodiversität messen" } },
      ],
      Theory: () => (
        <>
          <h2>The part and the whole</h2>
          <p>
            Almost every statistical question is about a group too large to examine: all voters, all
            trees in a forest, all light bulbs a factory will ever make. This group is the
            <strong> population</strong>. What you can examine is a <strong>sample</strong>, a part
            of it. A number that describes the population (its mean μ, the share p of voters for a
            party) is a <strong>parameter</strong>. It is fixed and unknown. The matching number
            computed from the sample (x̄, the share in the poll) is a <strong>statistic</strong>. It
            is known, and it would come out differently with another sample.
          </p>
          <p>
            Inference, the subject of the rest of this course, is the art of saying something about
            the parameter from the statistic, including how wrong one might be.
          </p>

          <h2>Two ways to miss</h2>
          <p>
            Picture archers shooting at a target. One group’s arrows are scattered widely but centred
            on the bull’s-eye. Another group’s arrows sit tightly together, a hand’s width to the
            left. The first has <strong>scatter</strong> (sampling variability) and no bias. The
            second has little scatter and a <strong>bias</strong>: a systematic error in one
            direction.
          </p>
          <p>
            The two behave very differently. Scatter shrinks when the sample grows. Bias does not
            care about the sample size at all: asking ten times as many people at the sports ground
            how much sport they do gives a more precise wrong answer.
          </p>

          <h2>Why random?</h2>
          <p>
            In a <strong>simple random sample</strong> every member of the population has the same
            chance of being chosen, and a chance device makes the choice, not a person. This has two
            consequences. No property of the people, known or unknown, can steer who gets in, so
            there is no bias from selection. And because the only source of error is chance, the
            size of that error can be calculated with the tools of Unit 1.
          </p>
          <p>
            “Random” does not mean “haphazard”. People who stop passers-by “at random” in fact choose
            those who look approachable and are not in a hurry.
          </p>

          <h2>How samples go wrong</h2>
          <ul>
            <li><strong>Convenience samples</strong>: whoever is easy to reach. Friends, classmates, visitors of one website.</li>
            <li><strong>Self-selection</strong>: people decide themselves whether to take part. Online polls and product reviews are answered by those with strong opinions.</li>
            <li><strong>Non-response</strong>: a proper random sample was drawn, but many do not answer, and those who do differ from those who do not.</li>
            <li><strong>Undercoverage</strong>: part of the population cannot get into the sample, such as people without a phone in a phone survey.</li>
            <li><strong>Survivorship</strong>: only those who made it are visible. Studying successful companies to find the recipe for success ignores the failed ones that followed the same recipe.</li>
          </ul>
          <p>
            A famous case is the poll of the American magazine Literary Digest before the
            presidential election of 1936. More than two million people sent back their ballots, and
            the magazine predicted a clear win for Alf Landon. Franklin Roosevelt won by a landslide.
            The addresses had come from the magazine’s own readers, telephone directories and car
            registrations, lists which in the Depression leaned towards the better off, and only a minority of those asked had
            replied. George Gallup, with a far smaller sample chosen more carefully, called the
            winner correctly.
          </p>
          <div className="callout note">
            <span className="co-title">The size of the population hardly matters</span>
            <p>
              The precision of a random sample depends on the size of the sample, not on what
              fraction of the population it is. A thousand randomly chosen people describe a country
              of 80 million about as precisely as a town of 80,000. You do not need to drink the
              whole pot to taste the soup, provided it is well stirred.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Asking a Town",
        intro: (
          <>
            <p>
              An invented town of 400 people; the colour of each dot is that person’s weekly hours
              of sport. You draw samples and collect their means in the pile on the right. The green
              line is the true mean, which in real life nobody knows.
            </p>
            <ul>
              <li>Draw single random samples of 10. How far from the truth can one sample be?</li>
              <li>Draw 200 of them. Where is the centre of the pile? Then raise the sample size to 40 and compare the scatter.</li>
              <li>Now ask “whoever is at the sports ground”. What happens to bias and scatter?</li>
              <li>Does a larger sample at the sports ground repair the answer?</li>
            </ul>
          </>
        ),
        Component: SamplingLab,
      },
      quiz: [
        {
          q: "A survey asks 1,200 randomly chosen adults of a country about their sleep. What is the population?",
          choices: ["The 1,200 people asked", "The people who answered", "The average hours of sleep", "All adults of the country"],
          answer: 3,
          explain: "The population is the whole group the question is about. The 1,200 are the sample.",
        },
        {
          q: "What happens to the bias of a convenience sample when the sample is made ten times larger?",
          choices: [
            "It stays; only the scatter shrinks",
            "It shrinks to about a third",
            "It shrinks to a tenth",
            "It turns into scatter",
          ],
          answer: 0,
          explain: "Bias is systematic. More of the same wrong selection gives a more precise wrong answer.",
        },
        {
          q: "A website asks its visitors: “Should the town build a new skate park?” 84 % click yes. What is the main problem?",
          choices: [
            "The participants selected themselves",
            "84 % is too large to be true",
            "The question has only two answers",
            "Online clicks cannot be counted precisely",
          ],
          answer: 0,
          explain: "Those who care strongly (and visit that site) take part. Their share says little about the town.",
        },
        {
          q: "What is the defining property of a simple random sample?",
          choices: [
            "It contains at least 1,000 members",
            "Every member of the population has the same chance of being chosen",
            "The interviewer carefully picks members who look typical of the population",
            "It contains the same number of men and women",
          ],
          answer: 1,
          explain: "Chance makes the choice, with equal chances for all. That removes selection bias and makes the error calculable.",
        },
        {
          q: "A random sample of 1,000 describes a country of 80 million about as well as a town of 80,000. Why?",
          choices: [
            "Because the people of a whole country are more uniform than those of a single town",
            "Because 1,000 is always 1 % of the population",
            "Because large populations have less spread",
            "Because precision depends on the sample size, not on the fraction sampled",
          ],
          answer: 3,
          explain: "As long as the sample is a small part of the population, only its own size counts.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "central-limit-theorem",
      unitId: "u2",
      title: "The Central Limit Theorem",
      subtitle:
        "The distribution of sample means, the standard error σ/√n, why averages are bell-shaped even when the data are not, and where the theorem stops.",
      buildsOn: ["normal-distribution", "sampling"],
      seeAlso: [
        { course: "vector", slug: "measure-g", label: { en: "Vector: Capstone: Measure g with a String", de: "Vector: Abschluss: Miss g mit einer Schnur" } },
      ],
      Theory: () => (
        <>
          <h2>A distribution you never see</h2>
          <p>
            Draw a random sample of 25 and compute its mean. Draw another 25: a slightly different
            mean. Imagine doing this thousands of times and making a histogram of all the means.
            That histogram is the <strong>sampling distribution</strong> of the mean. In practice you
            have one sample and one mean, so you never see it. But knowing its shape tells you how
            far your one mean is likely to be from the truth, and that is the whole basis of
            inference.
          </p>

          <h2>Its centre and its width</h2>
          <p>
            Two facts hold for random samples from any population with mean μ and standard
            deviation σ. First, the sample means are centred on μ: the sample mean is unbiased.
            Second, their standard deviation is
          </p>
          <div className="formula">
            SE = σ / √n
            <span className="note">the standard error of the mean</span>
          </div>
          <p>
            The <strong>standard error</strong> is a standard deviation, only not of data but of a
            statistic. Averaging lets high and low values cancel, so means scatter less than single
            values. The square root sets the price: to halve the standard error you need four times
            the sample, for a tenth you need a hundred times. Precision gets expensive quickly.
          </p>

          <h2>The theorem</h2>
          <p>
            The third fact is the surprising one. Whatever the shape of the population (flat, skewed,
            two-humped), the sampling distribution of the mean approaches a normal distribution as n
            grows. This is the <strong>central limit theorem</strong>. It goes back to de Moivre’s
            work on coin flips and was put in general form by Pierre-Simon Laplace around 1810.
          </p>
          <p>
            It explains why the bell curve is so common in nature. A body height, a measurement
            error or a harvest is the sum of very many small independent influences, and sums behave
            like means.
          </p>
          <p>
            How large must n be? It depends on the population. For symmetric data a handful is
            enough. For strongly skewed data the means stay visibly skewed at n = 10 and are close to
            a bell by n = 30 to 100. The often-quoted “n ≥ 30” is a rule of thumb, not a boundary.
          </p>

          <h2>Where it stops</h2>
          <p>
            The theorem needs independent values and a population with a finite standard deviation.
            There are <strong>heavy-tailed</strong> distributions in which extreme values are so
            frequent that no such number exists. For those, one huge value can dominate any average, and averaging helps
            less than σ/√n promises. In the most extreme cases, such as the Cauchy distribution
            behind the “Heavy tails” setting of the lab, the mean of a hundred values scatters just
            as widely as a single value. Sizes of
            financial losses or of natural disasters come uncomfortably close to this behaviour.
            Averaging does not tame everything.
          </p>
          <div className="callout note">
            <span className="co-title">Three different spreads</span>
            <p>
              Keep them apart. σ is the spread of single values in the population. s is the spread
              of the values in your sample, your estimate of σ. The standard error σ/√n is the
              spread of the sample mean. A larger sample leaves σ where it is, pins s down more
              firmly, and shrinks the standard error.
            </p>
          </div>
          <p>
            The Vector capstone, measuring g with a pendulum, is a place to use this: averaging
            repeated timings narrows the uncertainty of the result with the root of their number.
          </p>
        </>
      ),
      lab: {
        title: "Means of Means",
        intro: (
          <>
            <p>
              The upper curve is the distribution single values come from. Below, a histogram of the
              means of many samples of size n, with the normal curve the theorem predicts. The
              readouts set the measured spread of the means against σ/√n.
            </p>
            <ul>
              <li>Skewed data: step n through 1, 2, 5, 10, 30. From which n on would you call the histogram a bell?</li>
              <li>From n = 10 to n = 100 the sample is ten times as large. By what factor does the spread of the means shrink?</li>
              <li>Try the two-humped data with n = 2. Where does the third hump in the middle come from?</li>
              <li>Now “Heavy tails”. Compare the middle half of the means at n = 1 and n = 100. What has averaging achieved?</li>
            </ul>
          </>
        ),
        Component: CltLab,
      },
      quiz: [
        {
          q: "What is the sampling distribution of the mean?",
          choices: [
            "The distribution of the single values inside one particular sample",
            "The distribution of the values in the population",
            "The distribution of the means of many samples of the same size",
            "The distribution of the sample sizes",
          ],
          answer: 2,
          explain: "It describes how the statistic varies from sample to sample.",
        },
        {
          q: "A population has σ = 12. How large is the standard error of the mean for samples of n = 36?",
          choices: ["2", "12", "0.33", "6"],
          answer: 0,
          explain: "12 / √36 = 12 / 6 = 2.",
        },
        {
          q: "By what factor must a sample grow to halve the standard error?",
          choices: ["By 2", "By 4", "By 8", "By √2"],
          answer: 1,
          explain: "The standard error falls with √n, and √4 = 2.",
        },
        {
          q: "What does the central limit theorem state?",
          choices: [
            "Large samples make the data themselves normally distributed",
            "Every population is approximately normal",
            "The sample mean equals the population mean for large n",
            "Means of large random samples are approximately normally distributed, whatever the population’s shape",
          ],
          answer: 3,
          explain: "It is about the means, not the data. Skewed data stay skewed however many you collect.",
        },
        {
          q: "For which data can averaging fail to reduce the scatter at all?",
          choices: [
            "For skewed data",
            "For two-humped data",
            "For data from a distribution with such heavy tails that it has no finite standard deviation",
            "For data with a mean of zero",
          ],
          answer: 2,
          explain: "The theorem needs a finite σ. With extremely heavy tails single values can dominate every average; for the Cauchy distribution the mean of n values scatters like one value.",
        },
      ],
    },
  ],
};

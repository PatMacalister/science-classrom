import type { UnitModule } from "./types";
import { CorrelationLab, RegressionLab, RtmLab, TallyLab } from "@/sigma/components/labs/labs-unit3";

export const unit3: UnitModule = {
  unit: {
    id: "u3",
    num: 3,
    title: "Two Variables",
    blurb:
      "When two things are measured on the same cases, the question becomes how they move together. Read scatter plots, learn what the correlation coefficient can and cannot see, fit a line by least squares, and finish the core course with two dice and a tally sheet.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "correlation",
      unitId: "u3",
      title: "Scatter Plots and Correlation",
      subtitle:
        "Two measurements per case, the cloud of points, the coefficient r from −1 to 1, and four pictures with the same r that have nothing else in common.",
      buildsOn: ["centre-and-spread", "normal-distribution"],
      Theory: () => (
        <>
          <h2>Two numbers per case</h2>
          <p>
            So far each case carried one number. Now measure two things on every case: height and
            arm span of each pupil, hours of sunshine and ice-cream sales of each day. The picture
            for such data is the <strong>scatter plot</strong>: one point per case, one variable
            along each axis.
          </p>
          <p>Three things can be read from the cloud of points.</p>
          <ul>
            <li><strong>Direction.</strong> Rising from left to right: large values go with large values, a <em>positive</em> relationship. Falling: a <em>negative</em> one.</li>
            <li><strong>Form.</strong> Do the points follow a straight band, a curve, or nothing recognisable?</li>
            <li><strong>Strength.</strong> How tightly do they hug that form?</li>
          </ul>
          <p>And, as always, look for points that stand apart from the rest.</p>

          <h2>One number for a straight-line relationship</h2>
          <p>
            The <strong>correlation coefficient</strong> r measures direction and strength of a
            <em> linear</em> relationship. Turn both variables into z-scores, multiply the two
            z-scores of every case, and average the products (dividing by n − 1):
          </p>
          <div className="formula">
            r = Σ( z_x · z_y ) / (n − 1)
          </div>
          <p>
            A case that is above average in both variables, or below in both, contributes a positive
            product. A case that is high in one and low in the other contributes a negative one. If
            positives dominate, r is positive.
          </p>
          <ul>
            <li>r always lies between −1 and 1.</li>
            <li>r = 1 or r = −1 means all points lie exactly on a rising or falling straight line.</li>
            <li>r near 0 means no <em>straight-line</em> trend.</li>
            <li>r has no unit and does not change if centimetres are replaced by inches.</li>
            <li>r is not a slope: r = 0.9 says the points lie close to some line, not how steep it is.</li>
          </ul>
          <p>
            The coefficient was worked out in the 1890s by Karl Pearson, building on ideas of Francis
            Galton; it is often called Pearson’s r. Both men were also leading promoters of eugenics,
            a doctrine that did great harm and that their statistics did not support.
          </p>

          <h2>What r cannot see</h2>
          <p>
            A single number cannot replace the picture. In 1973 the statistician Francis Anscombe
            published four small data sets with practically identical means, standard deviations and
            correlations, whose scatter plots look completely different. The lab below follows his
            idea with four invented sets that all have r = 0.70:
          </p>
          <ul>
            <li>an even cloud, for which r is a fair summary;</li>
            <li>a clean curve, a perfect relationship that r undervalues because it is not straight;</li>
            <li>a shapeless clump plus <strong>one far point</strong> that creates the whole correlation on its own;</li>
            <li>two separate groups with no trend inside either.</li>
          </ul>
          <p>
            Because r is built from means and standard deviations, it inherits their sensitivity to
            outliers. And r = 0 does not mean “unrelated”: points on a perfect U have r = 0.
          </p>

          <h2>Correlation and causation</h2>
          <p>
            A correlation between X and Y is compatible with several stories. X may cause Y. Y may
            cause X. A third variable may drive both: ice-cream sales and bathing accidents rise
            together because both follow the summer. Or the pattern may be chance in a small sample.
          </p>
          <div className="callout note">
            <span className="co-title">A clue, not a proof</span>
            <p>
              “Correlation is not causation” is true, but it is not the end of the conversation.
              A correlation is often the first sign of a real cause, and much of science started
              with one. It is evidence that needs further work: ruling out the other stories, best
              of all with an experiment. Unit 5 shows how.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Same r, Four Pictures",
        intro: (
          <>
            <p>
              Four invented sets of points, each with r = 0.70. Drag any point (or select it and use
              the sliders or arrow keys), add points or remove them, and r is recomputed at once.
            </p>
            <ul>
              <li>Look at all four sets first. For which is “r = 0.70” an honest summary?</li>
              <li>“One far point”: remove the far point. What is left of the correlation?</li>
              <li>“Even cloud”: drag a single point into the far corner. How far can one point move r?</li>
              <li>Build a picture with a clear pattern and r close to 0.</li>
            </ul>
          </>
        ),
        Component: CorrelationLab,
      },
      quiz: [
        {
          q: "What does a correlation coefficient of r = −0.9 say?",
          choices: [
            "There is almost no relationship",
            "The points lie close to a falling straight line",
            "Y falls by exactly 0.9 units for every unit of X",
            "90 % of the points lie on a line",
          ],
          answer: 1,
          explain: "The sign gives the direction, the size the closeness to a line. r is neither a slope nor a share.",
        },
        {
          q: "Heights are converted from centimetres to inches. What happens to the correlation between height and weight?",
          choices: ["It is divided by 2.54", "It is multiplied by 2.54", "It changes sign", "It stays the same"],
          answer: 3,
          explain: "r is computed from z-scores, and z-scores do not depend on the unit.",
        },
        {
          q: "Points lie exactly on a U-shaped curve. What is r, roughly?",
          choices: ["About 0", "About 1", "About −1", "About 0.5"],
          answer: 0,
          explain: "The falling and the rising half cancel. r only sees straight-line trends, so always look at the plot.",
        },
        {
          q: "Across towns, the number of fire engines sent to a fire correlates with the damage. What is the sensible explanation?",
          choices: [
            "Fire engines cause damage",
            "Damage attracts fire engines afterwards",
            "The size of the fire drives both",
            "The correlation must be a calculation error",
          ],
          answer: 2,
          explain: "A third variable: big fires need more engines and do more damage.",
        },
        {
          q: "A scatter plot shows a shapeless clump and one point far away at the upper right. r = 0.7. What should you do?",
          choices: [
            "Report r = 0.7 as a strong relationship between the two",
            "Delete the far point without comment",
            "Check the far point and report r with and without it",
            "Replace r by the mean of both variables",
          ],
          answer: 2,
          explain: "A single point is carrying the correlation. It may be an error or a real, interesting case; either way the reader must know.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "regression",
      unitId: "u3",
      title: "The Regression Line",
      subtitle:
        "Fitting a line by least squares, reading slope and intercept, residuals and r², the danger of extrapolation, and regression to the mean.",
      buildsOn: ["correlation"],
      Theory: () => (
        <>
          <h2>A line for predicting</h2>
          <p>
            If the points of a scatter plot follow a straight band, a line through the band lets you
            predict y from x. Which line? By eye, ten people draw ten lines. A rule is needed.
          </p>
          <p>
            For any candidate line, each point has a <strong>residual</strong>: the vertical distance
            between the observed y and the value ŷ the line predicts.
          </p>
          <div className="formula">
            residual = y − ŷ
            <span className="note">ŷ is read “y hat”: the predicted value</span>
          </div>
          <p>
            The <strong>least-squares line</strong> is the one line that makes the sum of the squared
            residuals as small as possible. Squaring treats points above and below alike and
            punishes large misses heavily. The method was published by Adrien-Marie Legendre in 1805
            and by Gauss, who said he had used it earlier, in 1809.
          </p>

          <h2>Slope and intercept</h2>
          <div className="formula">
            ŷ = a + b · x        b = r · s_y / s_x        a = ȳ − b · x̄
          </div>
          <p>
            The <strong>slope</strong> b says by how much the prediction changes when x grows by one
            unit. It has a unit: euros per hour, centimetres per year. The <strong>intercept</strong>
            a is the prediction for x = 0, which often has no practical meaning (nobody has a height
            of 0 cm). The line always passes through the point of means (x̄ | ȳ).
          </p>
          <p>
            Notice the factor r in the slope. In z-scores the line is simply ẑ_y = r · z_x. For a case
            two standard deviations above the mean in x, the line predicts only r · 2 standard
            deviations above the mean in y. Unless r is ±1, predictions are less extreme than the
            values they start from.
          </p>

          <h2>How good is the fit?</h2>
          <p>
            The square of the correlation, <strong>r²</strong>, is the share of the variation in y
            that the line accounts for. With r = 0.7, r² = 0.49: about half of the ups and downs of y
            go along with x, half remain. A <strong>residual plot</strong> (residuals against x)
            should look like a shapeless band. A curve in it means a straight line was the wrong
            model.
          </p>
          <div className="callout warn">
            <span className="co-title">Do not extrapolate</span>
            <p>
              The line describes the data in the range where there were data. A line fitted to
              children aged 4 to 12 predicts a height of well over three metres at age 40. Nothing
              in the calculation warns you; only knowledge of the subject does.
            </p>
          </div>

          <h2>Regression to the mean</h2>
          <p>
            The less-extreme predictions have a striking consequence. Take the best tenth of a class
            in a first test and look at their second test: on average they are still good, but not
            as good. The worst tenth does better the second time. Nothing has happened to anyone.
            A score is part ability and part luck, and an extreme score is likely to have had luck
            pointing the same way. The ability stays; the luck is drawn afresh.
          </p>
          <p>
            Galton observed this in the 1880s in the heights of parents and their grown children and
            called it “regression towards mediocrity”; that is where the method got its odd name.
          </p>
          <p>
            Regression to the mean fools people constantly. A sports team that had a record season
            does worse the next year (“the curse of success”). Patients seek treatment when their
            symptoms are at their worst and feel better afterwards, whatever the treatment. Speed
            cameras are placed where accidents just peaked, and accidents then fall. In each case
            some of the change would have come without any cause at all, which is one reason
            experiments need a comparison group.
          </p>
        </>
      ),
      lab: {
        title: "Your Line Against Least Squares",
        intro: (
          <>
            <p>
              Fourteen invented points and a line with a handle at each end. Each point’s residual is
              drawn as a square; the bar on the right shows their total area. Make it as small as
              you can, then reveal the least-squares line.
            </p>
            <ul>
              <li>Fit the line by eye first. By how many per cent are you above the minimum?</li>
              <li>Tilt the line around its middle. Which squares grow fastest?</li>
              <li>Reveal the least-squares line. Through which point of the cloud does it pass?</li>
              <li>Draw new data and try again. Does your eye fit improve?</li>
            </ul>
          </>
        ),
        Component: RegressionLab,
      },
      extraLab: {
        title: "Two Tests, No Cause",
        intro: (
          <>
            <p>
              Two hundred invented people take two tests. Each score is ability plus luck, and
              nothing changes between the tests. The best and the worst tenth of the first test are
              followed into the second.
            </p>
            <ul>
              <li>With no luck at all, what do the two groups do in the second test?</li>
              <li>Raise the share of luck. How do the correlation and the fall of the best tenth change together?</li>
              <li>Suppose the worst tenth had received extra tutoring between the tests. What would their improvement seem to prove?</li>
            </ul>
          </>
        ),
        Component: RtmLab,
      },
      quiz: [
        {
          q: "What does the least-squares line minimise?",
          choices: [
            "The sum of the squared vertical distances of the points from the line",
            "The number of points that are not on the line",
            "The largest single distance of a point from the line",
            "The sum of the squared horizontal distances of the points from the line",
          ],
          answer: 0,
          explain: "Vertical, because y is being predicted; squared, so that signs do not cancel and large misses weigh heavily.",
        },
        {
          q: "A line for weekly pocket money (euros) against age (years) is ŷ = 1 + 0.8 · x. What does 0.8 mean?",
          choices: [
            "A newborn child gets 0.80 euros a week, and the amount then stays fixed",
            "80 % of children get pocket money",
            "The correlation is 0.8",
            "On average 0.80 euros more per week for each additional year",
          ],
          answer: 3,
          explain: "The slope is the change in the prediction per unit of x, in euros per year.",
        },
        {
          q: "r = 0.6 between two variables. What share of the variation in y does the regression line account for?",
          choices: ["60 %", "36 %", "40 %", "77 %"],
          answer: 1,
          explain: "r² = 0.6² = 0.36.",
        },
        {
          q: "The 20 pupils with the worst results in a test receive a motivational talk. In the next test they are better on average. What follows?",
          choices: [
            "The talk worked",
            "The second test was easier",
            "Nothing certain: some improvement was to be expected from regression to the mean",
            "The first test was marked wrongly",
          ],
          answer: 2,
          explain: "An extreme group moves towards the mean on remeasurement even without any intervention. A comparison group is needed.",
        },
        {
          q: "A line fitted to data from children aged 4 to 12 is used to predict the height of a 40-year-old. What is this error called?",
          choices: ["Extrapolation", "Regression to the mean", "Selection bias", "An outlier"],
          answer: 0,
          explain: "Using the line far outside the range of the data. The relationship there may be entirely different.",
        },
      ],
      problems: [
        {
          prompt: "A regression line is ŷ = 20 + 0.5 · x. What does it predict for x = 60?",
          answer: 50,
          unit: "",
          hint: "Insert x = 60.",
          explain: "20 + 0.5 · 60 = 50.",
        },
        {
          prompt: "For the same line ŷ = 20 + 0.5 · x a case has x = 60 and an observed y = 58. What is its residual?",
          answer: 8,
          unit: "",
          hint: "Residual = observed − predicted.",
          explain: "58 − 50 = 8. The point lies 8 above the line.",
        },
        {
          prompt: "r = 0.6, the standard deviation of x is 5 and that of y is 10. What is the slope of the least-squares line?",
          answer: 1.2,
          unit: "",
          hint: "b = r · s_y / s_x.",
          explain: "0.6 · 10 / 5 = 1.2.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "kitchen-table-chance",
      unitId: "u3",
      title: "Capstone: Chance at the Kitchen Table",
      subtitle:
        "Two dice, 200 rolls and a tally sheet: predict a distribution, collect your own data, and compare the two honestly.",
      buildsOn: ["probability", "random-variables", "honest-graphs"],
      Theory: () => (
        <>
          <h2>The project</h2>
          <p>
            Everything in the core course can be tested with two dice and a pencil. You will predict
            how the sum of two dice is distributed, roll 200 times, and compare what happened with
            what should happen. The interesting part is not that theory and data agree. It is how
            closely they agree, and learning what an ordinary amount of disagreement looks like.
          </p>
          <h2>What you need</h2>
          <ul>
            <li>Two dice (if you have only one, roll it twice for each trial).</li>
            <li>A cup for shaking and a tray or box lid so that the dice do not escape.</li>
            <li>Paper and pencil for a tally sheet, about 30 minutes, and ideally a partner: one rolls, one records.</li>
          </ul>

          <h2>Step 1: predict before you roll</h2>
          <p>
            Write down the 36 equally likely pairs and count how many give each sum. You should find
            1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 ways for the sums 2 to 12. From that, the expected counts
            in 200 rolls: 200 · 6/36 ≈ 33.3 sevens, and only 200/36 ≈ 5.6 twos. Also write down a
            guess: how many sevens do you think you will actually get, at least and at most? Writing
            the prediction down first matters. Afterwards everything looks as if you had expected it.
          </p>

          <h2>Step 2: roll and tally</h2>
          <p>
            Prepare a sheet with a row for each sum from 2 to 12. Roll in <strong>blocks of 20</strong>.
            After each roll make a stroke in the row of the sum; after each block draw a line across
            the sheet and note how many sevens the block contained. Shake properly each time and count
            every roll, including the ones that look “wrong”. A die that falls off the table is rolled
            again; a result you dislike is not.
          </p>

          <h2>Step 3: compare</h2>
          <p>
            Enter your counts in the tally sheet below. It draws your shares against the theoretical
            ones and the running share of sevens after each block. Then answer for yourself:
          </p>
          <ul>
            <li>Has your histogram the triangle shape? Where does it deviate most?</li>
            <li>How many sevens did the single blocks contain? The expected value is 3.3 per block, but anything from 1 to 6 is perfectly ordinary.</li>
            <li>How did the running share of sevens behave: wild at first, calmer later?</li>
            <li>Was your own guess for the number of sevens right? A standard deviation of √(200 · 1/6 · 5/6) ≈ 5.3 means that results between about 23 and 44 are unremarkable.</li>
          </ul>

          <h2>Step 4: is something wrong with the dice?</h2>
          <p>
            Suppose you counted 41 sevens instead of 33. A loaded die? That is 1.4 standard deviations
            above the expectation, something that happens in roughly one series out of twelve with
            perfectly fair dice. Not evidence. With 60 sevens (five standard deviations) the matter
            would be different. Deciding where “ordinary” ends is exactly what hypothesis tests in
            Unit 4 make precise.
          </p>
          <div className="callout note">
            <span className="co-title">No dice at hand?</span>
            <p>
              The sheet can fill itself with 200 simulated rolls, so that you can see what it does.
              For the capstone, roll real dice. Simulated rolls are marked as such in the readout.
            </p>
          </div>
          <h2>Write it up</h2>
          <p>
            Half a page is enough: what you predicted, what you got, one chart, and two sentences on
            whether the differences are larger than chance alone would explain. State how many rolls
            you made and how. That is already the skeleton of every statistical report.
          </p>
        </>
      ),
      lab: {
        title: "The Tally Sheet",
        intro: (
          <>
            <p>
              Enter how often each sum came up in your 200 rolls and how many sevens each block of
              20 contained. The left chart sets your shares against theory; the right one follows
              the share of sevens block by block.
            </p>
            <ul>
              <li>Fill in the counts of all eleven sums; the readout tells you when they add up to 200.</li>
              <li>Which sum is furthest from its theoretical share, and by how many percentage points?</li>
              <li>How large was the share of sevens after the first block, and after the tenth?</li>
              <li>For comparison, clear the sheet and let it fill in simulated rolls a few times. Are your own data more irregular than the simulated ones, or less?</li>
            </ul>
          </>
        ),
        Component: TallyLab,
      },
      checklist: [
        { id: "ktc-pairs", text: "Wrote down the 36 pairs of two dice and counted the ways to reach each sum from 2 to 12." },
        { id: "ktc-predict", text: "Worked out the expected counts for 200 rolls and wrote down a guess for the smallest and largest number of sevens I would believe." },
        { id: "ktc-sheet", text: "Prepared a tally sheet with a row for each sum and room for ten blocks of 20 rolls." },
        { id: "ktc-roll", text: "Rolled two dice 200 times, shaking each time, and tallied every roll without leaving any out." },
        { id: "ktc-blocks", text: "Noted the number of sevens in each block of 20." },
        { id: "ktc-enter", text: "Entered the counts in the tally sheet and checked that they add up to 200." },
        { id: "ktc-shape", text: "Compared my shares with the theoretical ones and named the sum with the largest gap." },
        { id: "ktc-running", text: "Described how the running share of sevens behaved from the first block to the last." },
        { id: "ktc-judge", text: "Worked out how many standard deviations my number of sevens was from 33.3 and judged whether that is unusual." },
        { id: "ktc-report", text: "Wrote half a page: prediction, result, one chart, and whether the differences are more than chance." },
      ],
    },
  ],
};

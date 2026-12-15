import type { UnitModule } from "./types";
import { CentreSpreadLab, DistributionLab, HonestGraphLab } from "@/sigma/components/labs/labs-unit0";

export const unit0: UnitModule = {
  unit: {
    id: "u0",
    num: 0,
    title: "Describing Data",
    blurb:
      "Before any formula comes a picture. Turn a list of numbers into dots and bars, find its centre and its spread with measures that fit its shape, and learn the handful of drawing tricks that make honest numbers tell a dishonest story.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "data-and-distributions",
      unitId: "u0",
      title: "Data and Distributions",
      subtitle:
        "Kinds of variables, dot plots and histograms, the words for the shape of a distribution, and why the width of the bins can change the story.",
      Theory: () => (
        <>
          <h2>A table is not yet a picture</h2>
          <p>
            Statistics begins with a table: one row for each thing that was observed, one column for
            each property that was recorded. The rows are called <strong>cases</strong> (people, days,
            plants, matches), the columns <strong>variables</strong>. A single cell is one
            <strong> value</strong>. A table of 120 rows is already too long to take in by reading.
            The first job is to make it visible.
          </p>

          <h2>Two kinds of variable</h2>
          <p>
            A <strong>categorical</strong> variable sorts cases into groups: eye colour, means of
            transport, yes or no. You can count how many cases fall into each group, but you cannot
            average the groups. A <strong>numerical</strong> variable is a number you could do
            arithmetic with: height, waiting time, the number of siblings. Numerical variables are
            <strong> discrete</strong> if they come in steps (siblings) and <strong>continuous</strong>
            if any value in a range is possible (height).
          </p>
          <p>
            The kind decides the picture. Categories get a <strong>bar chart</strong>, one bar per
            group. Numbers get a dot plot or a histogram, and those are the subject of this lesson.
            Beware of numbers that are really labels: a postcode or a jersey number is categorical,
            however many digits it has.
          </p>

          <h2>Dot plots and histograms</h2>
          <p>
            A <strong>dot plot</strong> draws a number line and puts one dot above it for every value;
            equal values stack up. Nothing is lost: you could read every value back from the picture.
            That works for a hundred values. For ten thousand the dots merge into a smear.
          </p>
          <p>
            A <strong>histogram</strong> cuts the number line into intervals of equal width, the
            <strong> bins</strong>, and draws a bar over each bin whose height is the number of values
            inside it. The single values are gone, and what remains is the
            <strong> distribution</strong>: which values are common, which are rare, and where the data
            end.
          </p>
          <div className="callout note">
            <span className="co-title">A histogram is not a bar chart</span>
            <p>
              The two look alike and mean different things. In a bar chart the bars stand for
              separate categories, the order is often arbitrary and there are gaps between them. In a
              histogram the horizontal axis is a number line, the bars touch because the bins touch,
              and the order cannot be changed.
            </p>
          </div>

          <h2>The words for shape</h2>
          <ul>
            <li><strong>Symmetric</strong>: the left half mirrors the right. Many measurement errors look like this.</li>
            <li><strong>Skewed to the right</strong>: a long tail towards large values. Incomes, waiting times and the sizes of towns look like this. (The skew is named after the side of the tail, not the side of the hump.)</li>
            <li><strong>Bimodal</strong>: two humps. This usually means two different groups have been mixed, for example the heights of children and adults in one list.</li>
            <li><strong>Outliers</strong>: single values far from all the others. They may be errors, or the most interesting cases in the data. Look before deleting.</li>
          </ul>

          <h2>The bin width is a choice</h2>
          <p>
            Nothing in the data says how wide the bins should be, and the choice matters. Bins that
            are too wide swallow the shape: two humps can melt into one bar. Bins that are too narrow
            turn random gaps into apparent structure, with a peak wherever three values happen to
            fall together. There is no single correct width. A sound habit is to try several and
            trust only the features that survive: a second hump that appears at one width and vanishes
            at the next was probably never there.
          </p>
          <p>
            Where the first bin starts matters too, for the same reason. A histogram is a summary
            someone chose, and a careful reader asks what another choice would have shown.
          </p>
        </>
      ),
      lab: {
        title: "One Data Set, Many Histograms",
        intro: (
          <>
            <p>
              The upper row shows 120 invented values as dots, the lower one the same values as a
              histogram. Change the bin width and only the lower picture changes. The readouts count
              the bins and the peaks the histogram seems to show.
            </p>
            <ul>
              <li>Start with the symmetric data and go from the widest bins to the narrowest. At which widths would you call the shape “one hump”?</li>
              <li>Switch to “Two groups”. Which bin widths hide the second hump completely?</li>
              <li>With bin width 1, how many peaks does the readout count? Draw new data: are the peaks in the same places?</li>
              <li>For the skewed data, compare mean and median. Which one is pulled towards the long tail?</li>
            </ul>
          </>
        ),
        Component: DistributionLab,
      },
      quiz: [
        {
          q: "Which of these is a categorical variable?",
          choices: ["Body height, measured in centimetres", "The postcode of a home address", "Time taken to run 100 metres", "Number of goals in a match"],
          answer: 1,
          explain: "A postcode is a label made of digits. Averaging postcodes means nothing, so it is categorical.",
        },
        {
          q: "What does the height of a bar in a histogram show?",
          choices: [
            "The largest value in that bin",
            "The mean of the values in that bin",
            "How wide the bin is",
            "How many values fall into that bin",
          ],
          answer: 3,
          explain: "A histogram counts: each bar is the number of values in its interval.",
        },
        {
          q: "A histogram of monthly incomes has a hump on the left and a long thin tail to the right. What is this shape called?",
          choices: ["Skewed to the right", "Skewed to the left", "Symmetric", "Bimodal"],
          answer: 0,
          explain: "Skew is named after the side of the long tail. Incomes typically have their tail on the right.",
        },
        {
          q: "A histogram shows two clear humps. What is the most likely explanation?",
          choices: [
            "The bins are too wide",
            "The same calculation error was made twice in the data",
            "Two different groups are mixed in the data",
            "The sample is too large",
          ],
          answer: 2,
          explain: "Two humps usually mean two populations in one list. Wide bins hide humps; they do not create them.",
        },
        {
          q: "With very narrow bins a histogram shows nine small peaks. With new data from the same source the peaks are in other places. What follows?",
          choices: [
            "The source really has nine typical values to report",
            "The peaks are random gaps, not real structure",
            "Narrow bins are always the honest choice",
            "The histogram was drawn incorrectly",
          ],
          answer: 1,
          explain: "A feature that does not survive a change of bin width or a new sample is noise.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "centre-and-spread",
      unitId: "u0",
      title: "Centre and Spread",
      subtitle:
        "Mean, median and mode; range, interquartile range and standard deviation; what an outlier does to each of them, and which pair to report.",
      buildsOn: ["data-and-distributions"],
      Theory: () => (
        <>
          <h2>Two numbers for a whole distribution</h2>
          <p>
            A histogram shows everything, but it cannot be put into a sentence. To compare two
            classes, two years or two treatments you want a number for where the data sit, the
            <strong> centre</strong>, and a number for how far they scatter around it, the
            <strong> spread</strong>. There are several candidates for each, and they do not behave
            alike.
          </p>

          <h2>Three kinds of centre</h2>
          <p>
            The <strong>mean</strong> is what most people call the average: add all values, divide by
            how many there are.
          </p>
          <div className="formula">
            x̄ = (x₁ + x₂ + … + xₙ) / n
            <span className="note">x̄ is read “x bar”</span>
          </div>
          <p>
            Picture the values as equal weights on a ruler: the mean is the point where the ruler
            balances. That image explains its weakness. Move one weight far out and the balance
            point follows.
          </p>
          <p>
            The <strong>median</strong> is the middle value once the data are sorted. With an even
            number of values it is the mean of the two in the middle. Half the data lie below it and
            half above. It only cares about order, so the largest value may be 60 or 60,000 and the
            median does not move. Measures with this property are called <strong>robust</strong> or
            resistant.
          </p>
          <p>
            The <strong>mode</strong> is the most frequent value. It is the only centre available for
            categories, and for numbers it tells you where the hump is.
          </p>
          <p>
            In a symmetric distribution mean and median agree. In a skewed one the mean is dragged
            towards the tail. That is why reports on income or house prices use the median: a few
            very rich households lift the mean well above what a typical household has.
          </p>

          <h2>Three kinds of spread</h2>
          <p>
            The <strong>range</strong> is the largest value minus the smallest. It is easy and
            fragile, since it is decided by the two most unusual values in the data.
          </p>
          <p>
            The <strong>quartiles</strong> cut the sorted data into four equal parts: a quarter of the
            values lie below the first quartile Q1, half below the median, three quarters below Q3.
            The <strong>interquartile range</strong> is the width of the middle half.
          </p>
          <div className="formula">
            IQR = Q3 − Q1
          </div>
          <p>
            Like the median it is robust. (Textbooks and programs use slightly different rules for
            quartiles of small data sets. The differences are small, but do not be alarmed if two
            tools disagree in the first decimal.)
          </p>
          <p>
            The <strong>standard deviation</strong> answers the question “how far from the mean is a
            typical value?”. Take each value’s distance from the mean, square it, average the squares
            (dividing by n − 1 for a sample), and take the square root:
          </p>
          <div className="formula">
            s = √( Σ(x − x̄)² / (n − 1) )
            <span className="note">the quantity under the root is the variance s²</span>
          </div>
          <p>
            Squaring stops positive and negative distances from cancelling, and the root brings the
            unit back from square centimetres to centimetres. Because of the squares, far-out values
            count heavily: the standard deviation is even more sensitive to outliers than the mean.
            The division by n − 1 instead of n corrects for the fact that the mean was computed from
            the same data, which makes the distances a little too small on average.
          </p>

          <h2>Which pair to report</h2>
          <table>
            <thead>
              <tr><th>Shape of the data</th><th>Centre</th><th>Spread</th></tr>
            </thead>
            <tbody>
              <tr><td>Roughly symmetric, no outliers</td><td>mean</td><td>standard deviation</td></tr>
              <tr><td>Skewed or with outliers</td><td>median</td><td>interquartile range</td></tr>
              <tr><td>Categories</td><td>mode</td><td>(a table of shares)</td></tr>
            </tbody>
          </table>
          <div className="callout warn">
            <span className="co-title">An average is not a person</span>
            <p>
              A mean of 1.6 children per family describes no family. A centre without a spread hides
              whether everyone is close to it or nobody is. Always ask for both, and for the picture.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Drag a Point, Watch the Summary",
        intro: (
          <>
            <p>
              Nine values sit on a number line. Drag any of them (or select one and use the slider or
              the arrow keys) and the mean, the median, the standard deviation and the box plot are
              recomputed at once.
            </p>
            <ul>
              <li>Send the largest point to 100. By how much does the mean move, and by how much the median?</li>
              <li>Which changes more in per cent: the standard deviation or the interquartile range?</li>
              <li>Arrange the points so that mean and median are equal but the spread is as large as you can make it.</li>
              <li>Can you move one point so that the median changes and the mean does not? Why not?</li>
            </ul>
          </>
        ),
        Component: CentreSpreadLab,
      },
      quiz: [
        {
          q: "Five friends have 2, 3, 3, 4 and 38 euros in their pockets. Which statement is true?",
          choices: [
            "Mean and median are both 3",
            "The mean is 3 and the median is 10",
            "The mean is 10 and the median is 3",
            "Mean and median are both 10",
          ],
          answer: 2,
          explain: "The sum is 50, so the mean is 10. The middle value of the sorted list is 3. One rich friend moves the mean only.",
        },
        {
          q: "Why do reports on household income usually give the median rather than the mean?",
          choices: [
            "A few very high incomes pull the mean above what is typical",
            "The median is much easier to compute for very large data sets",
            "The mean cannot be computed for money",
            "The median is always larger than the mean",
          ],
          answer: 0,
          explain: "Income is skewed to the right. The mean follows the tail; the median stays with the typical household.",
        },
        {
          q: "What does the interquartile range measure?",
          choices: [
            "The distance between the smallest and the largest value",
            "The typical distance of a value from the mean",
            "The number of values between the quartiles",
            "The width of the middle half of the data",
          ],
          answer: 3,
          explain: "IQR = Q3 − Q1: the interval that holds the central 50 % of the values.",
        },
        {
          q: "Every value in a data set is increased by 10. What happens to the standard deviation?",
          choices: ["It grows by 10", "It stays the same", "It is multiplied by 10", "It grows by √10"],
          answer: 1,
          explain: "Shifting all values moves the mean by 10 as well, so every distance from the mean is unchanged.",
        },
        {
          q: "Which pair of measures is the better choice for data with a long right tail and a few extreme values?",
          choices: [
            "Median and interquartile range",
            "Mean and range",
            "Mean and standard deviation",
            "Mode and standard deviation",
          ],
          answer: 0,
          explain: "Median and IQR depend on the order of the values, not on how extreme the extremes are.",
        },
      ],
      problems: [
        {
          prompt: "The values 4, 8, 6, 5, 7 are given. What is their mean?",
          answer: 6,
          unit: "",
          hint: "Add the five values and divide by 5.",
          explain: "4 + 8 + 6 + 5 + 7 = 30, and 30 / 5 = 6.",
        },
        {
          prompt: "For the same values 4, 8, 6, 5, 7: what is the sample standard deviation (dividing by n − 1)? Give two decimals.",
          answer: 1.58,
          unit: "",
          tolerancePct: 1,
          hint: "The distances from the mean 6 are −2, 2, 0, −1, 1. Square them, add, divide by 4, take the root.",
          explain: "Squares: 4 + 4 + 0 + 1 + 1 = 10. Variance 10 / 4 = 2.5. Root: √2.5 ≈ 1.58.",
        },
        {
          prompt: "Eight values, sorted: 3, 5, 6, 8, 10, 11, 15, 40. What is the median?",
          answer: 9,
          unit: "",
          hint: "With eight values the median is the mean of the fourth and the fifth.",
          explain: "(8 + 10) / 2 = 9. The 40 has no influence on it.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "honest-graphs",
      unitId: "u0",
      title: "Honest Graphs",
      subtitle:
        "Box plots for comparing groups, and the standard ways a chart can mislead: cut-off axes, stretched shapes, cherry-picked ranges and pictures that grow in two directions.",
      buildsOn: ["centre-and-spread"],
      Theory: () => (
        <>
          <h2>Five numbers in one drawing</h2>
          <p>
            To compare several groups side by side, histograms take too much room. The
            <strong> box plot</strong>, introduced by the American statistician John Tukey in the
            1970s, squeezes a distribution into five numbers: the smallest value, the first quartile,
            the median, the third quartile and the largest value.
          </p>
          <ul>
            <li>The <strong>box</strong> runs from Q1 to Q3, so it holds the middle half of the data. Its length is the interquartile range.</li>
            <li>A line inside the box marks the <strong>median</strong>.</li>
            <li>The <strong>whiskers</strong> reach out to the most extreme values that are still within 1.5 times the IQR of the box.</li>
            <li>Values beyond that are drawn one by one as possible <strong>outliers</strong>.</li>
          </ul>
          <p>
            The 1.5 × IQR rule is a convention for flagging values worth a second look, not a law
            about which data are wrong. A box plot also has a blind spot: it cannot show two humps.
            A bimodal and a flat distribution can have the same box. Use it for comparing, and a
            histogram for looking closely.
          </p>

          <h2>Comparing groups</h2>
          <p>
            When two box plots sit on one axis, ask three things. Are the medians different? Is the
            difference large compared with the length of the boxes? Do the boxes overlap? Two groups
            whose medians differ by two points while their boxes are twenty points long mostly
            overlap: knowing the group tells you little about a single case.
          </p>

          <h2>How a chart misleads without lying</h2>
          <p>
            Every number in a misleading chart can be correct. The deception is in the drawing. Four
            tricks account for most cases.
          </p>
          <p>
            <strong>The cut-off axis.</strong> A bar says “my length is my value”. If the value axis
            starts at 80 instead of 0, a bar for 86 is three times as long as a bar for 82, and a
            difference of five per cent looks like a landslide. For bar charts the rule is strict:
            the axis starts at zero. For line charts of quantities with no natural zero (temperature
            in °C, an index) a cut-off axis is acceptable, provided it is clearly marked and the
            reader is not invited to compare heights.
          </p>
          <p>
            <strong>The stretched shape.</strong> The same line looks dramatic in a tall narrow frame
            and sleepy in a wide flat one. The slope on paper is not a property of the data.
          </p>
          <p>
            <strong>The cherry-picked range.</strong> Almost any wobbling series contains a stretch
            that rises and a stretch that falls. Showing only the months that support the claim is
            the oldest trick of all. Ask what happened before the chart begins.
          </p>
          <p>
            <strong>The growing picture.</strong> If a harvest doubles and the drawing of the apple is
            made twice as tall and twice as wide, it covers four times the area, and the eye reads
            area. Pictures should grow in area, or better, be replaced by bars.
          </p>
          <div className="callout note">
            <span className="co-title">A checklist for any chart</span>
            <p>
              Where does each axis start? What are the units? What range was chosen, and what lies
              outside it? Who made the chart, and what would they like me to conclude? What would
              the same numbers look like drawn another way?
            </p>
          </div>

          <h2>Other things to watch</h2>
          <p>
            Two vertical axes with different scales can make any two lines cross, touch or run in
            parallel at the designer’s will. Three-dimensional pie charts enlarge the slices at the
            front. And a chart of counts where shares were needed (more accidents in a larger town)
            misleads before anyone picks up a pen. None of this needs bad intent: default settings of
            chart software produce cut-off axes all the time.
          </p>
        </>
      ),
      lab: {
        title: "Same Numbers, Two Stories",
        intro: (
          <>
            <p>
              Three small charts of invented data. Each can be drawn honestly or with one of the
              classic distortions switched on. The readouts set what the numbers say against what
              the drawing shows.
            </p>
            <ul>
              <li>Two bars: cut the axis off at 80 %. How much taller does bar B look, and how much larger is its value really?</li>
              <li>Trend line: show only months 14 to 19. What would a reader conclude about the two years as a whole?</li>
              <li>Keep all 24 months and switch between the wide and the tall plot. Which readout changes, and which does not?</li>
              <li>Pictures: let the apple grow by height and width. Why does the area readout say × 4 for a harvest that doubled?</li>
            </ul>
          </>
        ),
        Component: HonestGraphLab,
      },
      quiz: [
        {
          q: "What does the box of a box plot contain?",
          choices: ["All values except the outliers", "The values within one standard deviation of the mean", "The smallest quarter of the data", "The middle half of the data"],
          answer: 3,
          explain: "The box runs from the first to the third quartile: the central 50 %.",
        },
        {
          q: "A bar chart compares 82 % and 86 %, and its value axis starts at 80 %. How do the bar lengths compare?",
          choices: [
            "The second bar is only about 5 % longer",
            "The second bar is three times as long",
            "The second bar is twice as long",
            "Both bars are the same length",
          ],
          answer: 1,
          explain: "The drawn lengths are 2 and 6 units: a ratio of 3 for a real difference of about 5 %.",
        },
        {
          q: "Which feature of a distribution can a box plot NOT show?",
          choices: ["The median", "The interquartile range", "Whether there are two humps", "Possible outliers"],
          answer: 2,
          explain: "A box plot reduces the data to five numbers. Two humps and one flat hill can give the same five.",
        },
        {
          q: "A value doubles, and an icon is drawn twice as tall and twice as wide. What impression does the reader get?",
          choices: ["That the value quadrupled", "That the value doubled", "That the value grew by half", "That the value stayed the same"],
          answer: 0,
          explain: "Doubling both height and width multiplies the area by four, and the eye judges area.",
        },
        {
          q: "A chart shows sales rising steeply over the last six months. What is the most useful question to ask?",
          choices: [
            "Which colour was used for the line",
            "What the sales were in the months before the chart begins",
            "Whether the line was drawn with a ruler",
            "How many separate data points the line in the chart is made of",
          ],
          answer: 1,
          explain: "A short range may have been picked because it rises. The longer series can tell a different story.",
        },
      ],
    },
  ],
};

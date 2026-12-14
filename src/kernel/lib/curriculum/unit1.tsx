import type { UnitModule } from "./types";
import { SearchLab, SortLab, TraceLab } from "@/kernel/components/labs/labs-unit1";

export const unit1: UnitModule = {
  unit: {
    id: "u1",
    num: 1,
    title: "Algorithms",
    blurb:
      "A program is a recipe precise enough for a machine. Learn to read one line by line, then meet the two oldest jobs in computing, finding and sorting, and count how much work each method really does.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "algorithms",
      unitId: "u1",
      title: "What an Algorithm Is",
      subtitle:
        "Sequence, selection and repetition; variables and state; how to trace a program by hand; and why being correct and being fast are two separate questions.",
      Theory: () => (
        <>
          <h2>A recipe with no room for interpretation</h2>
          <p>
            An <strong>algorithm</strong> is a finite list of precise steps that turns an input into
            an output. A cake recipe is almost one, but &ldquo;bake until golden&rdquo; leaves a
            judgement to the cook. An algorithm leaves none: every step must be so clear that someone
            who does not understand the purpose, or a machine, can carry it out. And it must
            <em> stop</em> after a finite number of steps.
          </p>
          <p>
            The word comes from the name of the Persian mathematician al-Khwarizmi, who wrote a book
            on calculating with Indian numerals in the ninth century. The idea is older still. The
            method Euclid described around 300 BC for finding the greatest common divisor of two
            numbers is an algorithm in the full modern sense, and it is still in use.
          </p>

          <h2>Three building blocks</h2>
          <p>Every algorithm, however large, is put together from three kinds of structure:</p>
          <ul>
            <li><strong>Sequence</strong>: do this, then this, then this, in order.</li>
            <li><strong>Selection</strong>: <em>if</em> a condition holds, do one thing, otherwise another.</li>
            <li><strong>Repetition</strong>: do something again and again <em>while</em> a condition holds, or once for each item of a list. Such a repeated block is a <strong>loop</strong>.</li>
          </ul>
          <p>
            This course writes algorithms in <strong>pseudocode</strong>: structured half-English that
            ignores the grammar of any particular programming language. Indentation shows which steps
            belong inside a loop or a selection.
          </p>

          <h2>Variables and state</h2>
          <p>
            A <strong>variable</strong> is a named box that holds one value. The arrow in
            <code> a ← b</code> is an <strong>assignment</strong>: work out the right-hand side, then put
            the result into the box on the left, replacing what was there. It is an action, not a
            statement of fact; <code>n ← n + 1</code> makes perfect sense and means &ldquo;make n one
            larger&rdquo;.
          </p>
          <p>
            The values of all variables at one moment are the <strong>state</strong> of the program.
            Running a program means moving from state to state, one step at a time. Nothing else
            happens. If you know the state and the next line, you know exactly what comes next.
          </p>

          <h2>Tracing by hand</h2>
          <p>
            The most useful skill in programming is to play computer: go through the lines one by one
            and write the state down after each. Here is Euclid&rsquo;s algorithm and its
            <strong> trace table</strong> for the inputs 48 and 18:
          </p>
          <pre>{`1  input a, b
2  while b ≠ 0
3      r ← a mod b
4      a ← b
5      b ← r
6  output a`}</pre>
          <table>
            <thead>
              <tr><th>after line</th><th>a</th><th>b</th><th>r</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>48</td><td>18</td><td>–</td></tr>
              <tr><td>3, 4, 5</td><td>18</td><td>12</td><td>12</td></tr>
              <tr><td>3, 4, 5</td><td>12</td><td>6</td><td>6</td></tr>
              <tr><td>3, 4, 5</td><td>6</td><td>0</td><td>0</td></tr>
              <tr><td>6</td><td colSpan={3}>output: 6</td></tr>
            </tbody>
          </table>
          <p>
            Here <code>a mod b</code> is the remainder when a is divided by b. A trace catches most
            mistakes long before a computer is involved, and it is how you will check your own
            programs in the capstone of this course.
          </p>

          <h2>Correct first, fast second</h2>
          <p>
            Two questions can be asked of any algorithm. Is it <strong>correct</strong>: does it give
            the right output for <em>every</em> allowed input, and does it always stop? And how much
            work does it take? The questions are independent. A method can be right and hopelessly
            slow, or fast and wrong for one input in a million.
          </p>
          <p>
            Testing helps with the first question but cannot settle it. Trying ten inputs shows the
            algorithm works for those ten. As the computer scientist Edsger Dijkstra put it, testing
            can show that errors are present, never that they are absent. For certainty you need an
            argument. For Euclid: the remainder r is always smaller than b, so b shrinks in every
            round and must reach 0, and the common divisors of a and b are the same as those of b and
            r, so the answer is never lost on the way.
          </p>
          <div className="callout note">
            <span className="co-title">The first published program</span>
            <p>
              In 1843 Ada Lovelace published notes on Charles Babbage&rsquo;s planned Analytical
              Engine. They include a step-by-step plan for making the machine compute a sequence
              called the Bernoulli numbers, with a table of how its variables change, which is often
              described as the first published computer program. The machine itself was never
              finished.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Play Computer",
        intro: (
          <>
            <p>
              Three short programs in numbered pseudocode. Step through one and the current line is
              marked in the listing, the trace table grows by one row for every line executed, and the
              picture below shows the variables. The tracer runs the real algorithm, so any input you
              choose gives a true trace.
            </p>
            <ul>
              <li>Before each step of Euclid&rsquo;s algorithm, say what a, b and r will be. Start with 48 and 18.</li>
              <li>Find two inputs below 200 for which Euclid needs as many rounds as possible. What do such pairs have in common?</li>
              <li>In &ldquo;largest number&rdquo;, how often is line 5 executed for a list that is already in rising order? In falling order?</li>
              <li>How many lines does the prime test execute for 97, and how many for 98? Why is it enough to try divisors up to the square root?</li>
            </ul>
          </>
        ),
        Component: TraceLab,
      },
      quiz: [
        {
          q: "Which of these is NOT required of an algorithm?",
          choices: [
            "Every step is precise enough to be carried out without judgement",
            "It is written in a programming language",
            "It stops after a finite number of steps",
            "It produces an output from its input",
          ],
          answer: 1,
          explain: "An algorithm is the method, not its wording. Euclid's was written in Greek prose more than two thousand years before any programming language.",
        },
        {
          q: "What does the line n ← n + 1 do?",
          choices: [
            "It states an equation that can never be true, so it is an error",
            "It compares n with n + 1 and gives “false”",
            "It creates a second variable called n + 1",
            "It works out n + 1 and stores the result back in n",
          ],
          answer: 3,
          explain: "The arrow is an assignment: evaluate the right-hand side with the old value, then replace the contents of n.",
        },
        {
          q: "Euclid's algorithm starts with a = 30 and b = 12. What are a and b after the first round of the loop?",
          choices: ["a = 12, b = 6", "a = 18, b = 12", "a = 6, b = 0", "a = 12, b = 30"],
          answer: 0,
          explain: "r = 30 mod 12 = 6; then a takes the old b (12) and b takes r (6).",
        },
        {
          q: "“Repeat while the list is not sorted” is an example of which building block?",
          choices: ["Sequence", "Selection", "Repetition", "Assignment"],
          answer: 2,
          explain: "A block that is carried out again and again as long as a condition holds is a loop: repetition.",
        },
        {
          q: "A program gives the right answer for all twenty inputs you tested. What do you know?",
          choices: [
            "That it is correct for every input of the same kind",
            "That it is correct for those twenty inputs, and nothing certain about the rest",
            "That it is fast as well as correct",
            "That it will stop for every possible input",
          ],
          answer: 1,
          explain: "Tests show what happens for the inputs tested. Correctness for all inputs needs an argument, not only examples.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "searching",
      unitId: "u1",
      title: "Searching",
      subtitle:
        "Looking through everything versus halving the problem: linear search, binary search and the logarithm that makes a million items feel like twenty.",
      buildsOn: ["algorithms"],
      Theory: () => (
        <>
          <h2>The simplest way: look at everything</h2>
          <p>
            You have a list and want to know whether a particular item, the <strong>target</strong>, is
            in it, and where. <strong>Linear search</strong> does the obvious thing:
          </p>
          <pre>{`for i from 0 to n − 1
    if L[i] = target
        output i and stop
output "not found"`}</pre>
          <p>
            It works on any list, in any order. Its cost is easy to state. If the target is the first
            item, one comparison is enough. If it is the last, or missing, all n items are compared.
            On average, for a target that is somewhere in the list, about half of them:
            (n + 1) / 2.
          </p>

          <h2>A better way, if the list is sorted</h2>
          <p>
            Think of the guessing game &ldquo;I am thinking of a number between 1 and 100&rdquo; with
            the answers &ldquo;higher&rdquo; and &ldquo;lower&rdquo;. Nobody guesses 1, 2, 3… You guess
            50, and whatever the answer, half the numbers are ruled out. <strong>Binary search</strong>
            applies this to a sorted list:
          </p>
          <pre>{`lo ← 0, hi ← n − 1
while lo ≤ hi
    mid ← (lo + hi) div 2
    if L[mid] = target: output mid and stop
    if L[mid] < target: lo ← mid + 1
    else:               hi ← mid − 1
output "not found"`}</pre>
          <p>
            The variables lo and hi mark the part of the list in which the target could still be. Each
            comparison with the middle item either finds the target or cuts that part in half.
          </p>
          <div className="callout warn">
            <span className="co-title">The precondition</span>
            <p>
              Binary search is only correct on a <strong>sorted</strong> list. The step &ldquo;the
              middle item is too small, so the target must be to the right&rdquo; is a conclusion
              drawn from the order. On an unsorted list the algorithm still runs, still stops, and
              may report &ldquo;not found&rdquo; for an item that is there.
            </p>
          </div>

          <h2>Halving and logarithms</h2>
          <p>
            How often can you halve n before only one item is left? That number is the
            <strong> logarithm to base 2</strong> of n, written log₂ n. It is the inverse of doubling:
            2¹⁰ = 1,024, so log₂ 1,024 = 10. Logarithms grow extremely slowly. Doubling the list adds
            just one more step.
          </p>
          <div className="formula">
            most comparisons binary search can need = ⌊log₂ n⌋ + 1
            <span className="note">⌊ ⌋ means: round down to a whole number</span>
          </div>
          <table>
            <thead>
              <tr><th>Items n</th><th>Linear search, worst case</th><th>Binary search, worst case</th></tr>
            </thead>
            <tbody>
              <tr><td>16</td><td>16</td><td>5</td></tr>
              <tr><td>1,000</td><td>1,000</td><td>10</td></tr>
              <tr><td>1,000,000</td><td>1,000,000</td><td>20</td></tr>
              <tr><td>1,000,000,000</td><td>1,000,000,000</td><td>30</td></tr>
            </tbody>
          </table>
          <p>
            A thousand times more data costs binary search ten more comparisons. This is the first
            example in this course of something that returns again and again: the choice of algorithm
            can matter far more than the speed of the machine.
          </p>

          <h2>Is sorting first worth it?</h2>
          <p>
            Binary search is not free, because someone has to sort the list and keep it sorted. For a
            single search in an unsorted list, linear search is the right tool. If the same list is
            searched many times, sorting once pays for itself quickly. That is why dictionaries,
            phone books and the index at the back of a book are in alphabetical order, and why
            databases keep sorted indexes of their tables.
          </p>
        </>
      ),
      lab: {
        title: "Find the Card",
        intro: (
          <>
            <p>
              A sorted row of cards lies face down. Choose a target and a method, then turn cards over
              one comparison at a time. For binary search the part of the row that has been ruled out
              goes dark. Both methods are the real algorithms; the readouts count the comparisons and
              give the worst case for the current size.
            </p>
            <ul>
              <li>With 16 cards, which target position makes linear search work hardest? Which makes binary search work hardest?</li>
              <li>Search for a missing target with both methods. How many comparisons does each need to be sure it is absent?</li>
              <li>Go from 16 to 32, 64 and 128 cards. How does each worst case change at every doubling?</li>
              <li>Is binary search ever slower than linear search? Find a target for which it is.</li>
            </ul>
          </>
        ),
        Component: SearchLab,
      },
      quiz: [
        {
          q: "A list of 200 items is searched with linear search for a target that is not in it. How many items are compared?",
          choices: ["100", "8", "200", "1"],
          answer: 2,
          explain: "To be sure the target is absent, linear search must look at every item.",
        },
        {
          q: "What must be true of a list before binary search may be used on it?",
          choices: [
            "It must be sorted",
            "Its length must be a power of two",
            "It must contain no item twice",
            "It must contain the target",
          ],
          answer: 0,
          explain: "Each step throws away half the list on the strength of the order. Without the order, that conclusion is wrong.",
        },
        {
          q: "What is log₂ 64?",
          choices: ["8", "32", "128", "6"],
          answer: 3,
          explain: "64 = 2⁶: halving 64 six times gives 1.",
        },
        {
          q: "A sorted list grows from 1,000 to 2,000 items. How does the worst case of binary search change?",
          choices: [
            "It doubles as well, from 10 to 20 comparisons",
            "It grows by one comparison, from 10 to 11",
            "It stays exactly the same",
            "It grows by a thousand comparisons",
          ],
          answer: 1,
          explain: "One extra halving deals with a list twice as long: ⌊log₂ 2000⌋ + 1 = 11.",
        },
        {
          q: "You need to look up one name, once, in an unsorted list of 500 names. What is the sensible method?",
          choices: [
            "Sort the list, then use binary search",
            "Binary search directly, since it needs at most 9 comparisons",
            "Linear search: sorting first would cost more than it saves",
            "It cannot be done without sorting",
          ],
          answer: 2,
          explain: "Sorting 500 names takes thousands of comparisons; a single linear search takes at most 500. Sorting pays only when you search often.",
        },
      ],
      problems: [
        {
          prompt: "What is the largest number of comparisons binary search can need on a sorted list of 1,000 items?",
          answer: 10,
          unit: "comparisons",
          tolerancePct: 0.1,
          hint: "⌊log₂ n⌋ + 1. Which power of two is the largest that does not exceed 1,000?",
          explain: "2⁹ = 512 ≤ 1,000 < 1,024 = 2¹⁰, so ⌊log₂ 1,000⌋ = 9, and 9 + 1 = 10.",
        },
        {
          prompt: "And on a sorted list of 1,000,000 items?",
          answer: 20,
          unit: "comparisons",
          tolerancePct: 0.1,
          hint: "2²⁰ = 1,048,576.",
          explain: "2¹⁹ = 524,288 ≤ 1,000,000 < 2²⁰, so ⌊log₂ n⌋ = 19 and the answer is 20.",
        },
        {
          prompt: "A target is known to be somewhere in an unsorted list of 500 items, each position equally likely. How many comparisons does linear search need on average?",
          answer: 250.5,
          unit: "comparisons",
          tolerancePct: 1,
          hint: "The average of 1, 2, 3, …, n is (n + 1) / 2.",
          explain: "(500 + 1) / 2 = 250.5.",
        },
        {
          prompt: "What is log₂ 4,096?",
          answer: 12,
          unit: "",
          tolerancePct: 0.1,
          hint: "Keep halving 4,096 and count, or remember 2¹⁰ = 1,024.",
          explain: "1,024 × 4 = 4,096, so 4,096 = 2¹⁰ × 2² = 2¹².",
        },
        {
          prompt: "A computer makes 10 million comparisons per second. How many seconds does a worst-case linear search through 1 billion items take?",
          answer: 100,
          unit: "s",
          tolerancePct: 1,
          hint: "Divide the number of comparisons by the comparisons per second.",
          explain: "1,000,000,000 / 10,000,000 = 100 seconds. Binary search on the same data, if it is sorted, needs 30 comparisons: three millionths of a second.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "sorting",
      unitId: "u1",
      title: "Sorting",
      subtitle:
        "Five ways to put a list in order, why three of them slow down so badly on long lists, and what “stable” and “worst case” mean.",
      buildsOn: ["searching"],
      Theory: () => (
        <>
          <h2>Why sorting gets a lesson of its own</h2>
          <p>
            Sorted data can be searched by halving, duplicates end up next to each other, and the
            largest and smallest items are found at once. Sorting is therefore one of the most
            frequent jobs a computer does. It is also the classic place to see that different
            algorithms for the same task differ enormously in the work they do. All five methods below
            are built from two operations: <strong>compare</strong> two items, and <strong>move</strong>
            items.
          </p>

          <h2>Three simple methods</h2>
          <p>
            <strong>Bubble sort</strong> goes through the list and swaps every pair of neighbours that
            is in the wrong order. After one pass the largest item has drifted to the end; after the
            next, the second largest; and so on. If a pass makes no swap at all, the list is sorted
            and the algorithm can stop.
          </p>
          <p>
            <strong>Insertion sort</strong> is how most people sort a hand of cards. Keep the left part
            sorted. Take the next item and move it left, past every larger item, until it sits in its
            place. On a list that is already nearly in order each item moves hardly at all, and the
            method is very fast.
          </p>
          <p>
            <strong>Selection sort</strong> searches the unsorted part for its smallest item and swaps
            it to the front; then it does the same for the rest. It makes very few swaps, at most
            n − 1, but it always makes the same number of comparisons, n(n − 1)/2, even if the list
            was sorted to begin with.
          </p>
          <p>
            For all three, the number of comparisons on a shuffled list grows with the
            <em> square</em> of n. Ten times as many items mean about a hundred times as much work.
          </p>

          <h2>Two fast methods</h2>
          <p>
            <strong>Merge sort</strong> rests on one observation: two lists that are already sorted can
            be merged into one sorted list in a single pass, by always taking the smaller of the two
            front items. So: split the list in half, sort each half (by the same method, splitting
            again), and merge. A list of n items can be halved log₂ n times, and each level of
            halving costs about n comparisons for merging, about n · log₂ n in all. This holds for
            every input. The price is a second array of the same size to merge into.
          </p>
          <p>
            <strong>Quicksort</strong>, invented by Tony Hoare around 1960, picks one item as the
            <strong> pivot</strong>, moves everything smaller to its left and everything larger to its
            right, and then sorts the two sides in the same way. If the pivots split the list roughly
            in half, the work is again about n · log₂ n, and in practice quicksort is often the
            fastest of all, because it moves items within the list and needs no second array. But the
            pivot can be badly chosen. The version in the lab always takes the last item of the range
            as pivot; on a list that is already sorted that is the largest item every time, one side
            is empty, and the work rises to n²/2. Real libraries choose pivots more carefully, for
            example the median of three items or a random one.
          </p>

          <h2>Best, average and worst case</h2>
          <table>
            <thead>
              <tr><th>Method</th><th>Best case</th><th>Average</th><th>Worst case</th><th>Stable?</th></tr>
            </thead>
            <tbody>
              <tr><td>Bubble sort</td><td>n (already sorted)</td><td>n²</td><td>n²</td><td>yes</td></tr>
              <tr><td>Insertion sort</td><td>n (already sorted)</td><td>n²</td><td>n² (reversed)</td><td>yes</td></tr>
              <tr><td>Selection sort</td><td>n²</td><td>n²</td><td>n²</td><td>no</td></tr>
              <tr><td>Merge sort</td><td>n log n</td><td>n log n</td><td>n log n</td><td>yes</td></tr>
              <tr><td>Quicksort</td><td>n log n</td><td>n log n</td><td>n² (bad pivots)</td><td>no</td></tr>
            </tbody>
          </table>
          <p>
            The table gives growth rates, not exact counts: &ldquo;n²&rdquo; stands for &ldquo;grows
            like n²&rdquo;, whether the precise number is n²/2 or n²/4. A later lesson makes this
            notation exact. Always ask which case a claim refers to. &ldquo;Quicksort is n log n&rdquo;
            is true on average, not in the worst case.
          </p>

          <h2>Stability</h2>
          <p>
            A sorting method is <strong>stable</strong> if items with equal keys keep the order they
            had before. This matters when records are sorted by one field after another. Sort a table
            of pupils by name, then by class with a stable method: inside each class the names are
            still in alphabetical order. With an unstable method they may be scrambled.
          </p>
          <div className="callout note">
            <span className="co-title">Can it be done faster than n log n?</span>
            <p>
              Not by comparing. A method that learns about the order only by comparing pairs of items
              must make on the order of n · log₂ n comparisons in the worst case, because n items have
              n! possible orders and every comparison can at best halve the possibilities still open.
              Merge sort is therefore as good as such a method can be, up to a constant factor.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "The Sorting Bench",
        intro: (
          <>
            <p>
              Bars stand for the items; their height is the value. Choose an algorithm and an input,
              then step. Every comparison lights two bars amber, every swap red, and the counters keep
              score. Each algorithm really runs and its operations are replayed, so the counts are
              exact. &ldquo;New shuffle&rdquo; gives another random order; the shuffle number lets you
              return to one.
            </p>
            <ul>
              <li>Sort the same 16 shuffled items with all five methods and note the comparisons. Then do it with 32. Which counts roughly double, and which roughly quadruple?</li>
              <li>Give insertion sort an already sorted list, then a reversed one. Compare with selection sort on the same two inputs.</li>
              <li>Find the input that is worst for the lab&rsquo;s quicksort. Why is it the one you might least expect?</li>
              <li>Choose &ldquo;few different values&rdquo; with 16 items. The small letters mark equal values in their original order. Which methods keep the letters in order?</li>
            </ul>
          </>
        ),
        Component: SortLab,
      },
      quiz: [
        {
          q: "Which method always makes the same number of comparisons, whatever the order of the input?",
          choices: ["Bubble sort", "Insertion sort", "Quicksort", "Selection sort"],
          answer: 3,
          explain: "Selection sort searches the whole unsorted part for the minimum every time: n(n − 1)/2 comparisons, sorted input or not.",
        },
        {
          q: "A list is already almost sorted, with a few items slightly out of place. Which simple method deals with it fastest?",
          choices: [
            "Insertion sort, because each item only moves a short way",
            "Selection sort, because it makes few swaps",
            "Selection sort, because it ignores the input order",
            "None: all the simple methods need about n² comparisons here",
          ],
          answer: 0,
          explain: "Insertion sort does work in proportion to how far items are from their place. On nearly sorted input it needs only about n comparisons.",
        },
        {
          q: "What does it mean that a sorting method is stable?",
          choices: [
            "It never needs more than n log n comparisons",
            "It gives exactly the same result every time it is run",
            "Items with equal keys keep their original order",
            "It needs no extra memory",
          ],
          answer: 2,
          explain: "Stability is about ties: equal keys come out in the order they went in. It has nothing to do with speed or memory.",
        },
        {
          q: "“Quicksort needs about n · log₂ n comparisons.” Which case does this describe?",
          choices: [
            "Every case",
            "The average case; with unlucky pivots it needs about n²",
            "Only the best case; on average it needs about n² comparisons",
            "Only lists that are already sorted",
          ],
          answer: 1,
          explain: "On average and with reasonable pivots quicksort is n log n. Its worst case, when every pivot is the largest or smallest item, is n².",
        },
        {
          q: "Sorting 1,000 items with bubble sort takes about 500,000 comparisons. Roughly how many for 10,000 items?",
          choices: ["5,000,000", "1,000,000", "500,000,000", "50,000,000"],
          answer: 3,
          explain: "The work grows with n². Ten times the items means a hundred times the comparisons: about 50 million.",
        },
      ],
    },
  ],
};

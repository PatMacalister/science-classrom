import type { UnitModule } from "./types";
import { BigOLab, MachineLab, StackLab } from "@/kernel/components/labs/labs-unit2";

export const unit2: UnitModule = {
  unit: {
    id: "u2",
    num: 2,
    title: "How Programs Run",
    blurb:
      "Under every program is a machine that fetches one numbered instruction after another. Program a tiny one, watch functions stack up and unwind, and learn the notation that says how an algorithm's work grows.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "the-machine",
      unitId: "u2",
      title: "The Machine Underneath",
      subtitle:
        "Memory as numbered cells, a program counter, an accumulator and ten instructions: the fetch–decode–execute cycle on a machine small enough to follow completely.",
      buildsOn: ["algorithms"],
      seeAlso: [
        { course: "spark", slug: "instruction-set", label: { en: "Spark: Fetch, Decode, Execute", de: "Spark: Fetch, Decode, Execute" } },
        { course: "spark", slug: "build-cpu", label: { en: "Spark: Capstone: Run Your CPU", de: "Spark: Abschluss: Deine CPU läuft" } },
      ],
      Theory: () => (
        <>
          <h2>Memory: a row of numbered cells</h2>
          <p>
            Take the lid off any computer, in thought, and the working memory is a very long row of
            cells. Each cell has a number, its <strong>address</strong>, and holds one value. The
            machine can do exactly two things with a cell: read the value at an address, or write a
            new value there. That is all memory is.
          </p>
          <p>
            The decisive idea is that the <em>program itself</em> lies in the same memory, as numbers.
            An instruction such as &ldquo;add the contents of cell 14&rdquo; is stored as a number;
            which number means which instruction is fixed by the design of the processor. This is the
            <strong> stored-program</strong> principle. Because a program is data, a computer can
            load a different program in a moment, and programs (compilers, for instance) can write
            other programs.
          </p>
          <div className="callout note">
            <span className="co-title">Whose idea?</span>
            <p>
              The design is usually called the <strong>von Neumann architecture</strong>, after a
              1945 report by John von Neumann describing the planned EDVAC computer. The name is a
              convenient label rather than a fair account: the report grew out of the work of a
              whole group, among them J. Presper Eckert and John Mauchly, and Alan Turing had
              described a universal machine that reads its program as data in 1936.
            </p>
          </div>

          <h2>The processor: two registers and a cycle</h2>
          <p>
            The processor has a few storage places of its own, called <strong>registers</strong>. The
            tiny machine of this course has two that matter:
          </p>
          <ul>
            <li>the <strong>program counter</strong> (PC), which holds the address of the next instruction;</li>
            <li>the <strong>accumulator</strong>, which holds the number currently being worked on.</li>
          </ul>
          <p>The processor then repeats three steps, for as long as it is switched on:</p>
          <ol>
            <li><strong>Fetch</strong>: read the cell the program counter points at, and add 1 to the program counter.</li>
            <li><strong>Decode</strong>: split the number fetched into an operation and an address.</li>
            <li><strong>Execute</strong>: carry the operation out.</li>
          </ol>
          <p>
            This is the <strong>fetch–decode–execute cycle</strong>. A modern processor runs through
            it billions of times a second, with many refinements, but in the same order.
          </p>

          <h2>Ten instructions</h2>
          <p>
            The tiny machine has 32 memory cells and ten instructions. Each instruction is stored as
            the number <em>code × 100 + address</em>, so <code>3 14</code> → 314 means &ldquo;add cell
            14&rdquo;.
          </p>
          <table>
            <thead>
              <tr><th>Code</th><th>Instruction</th><th>Effect</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td>LOAD a</td><td>copy cell a into the accumulator</td></tr>
              <tr><td>2</td><td>STORE a</td><td>copy the accumulator into cell a</td></tr>
              <tr><td>3</td><td>ADD a</td><td>add cell a to the accumulator</td></tr>
              <tr><td>4</td><td>SUB a</td><td>subtract cell a from the accumulator</td></tr>
              <tr><td>5</td><td>JUMP a</td><td>set the program counter to a</td></tr>
              <tr><td>6</td><td>JZ a</td><td>jump to a if the accumulator is zero</td></tr>
              <tr><td>7</td><td>JNEG a</td><td>jump to a if the accumulator is negative</td></tr>
              <tr><td>8</td><td>IN</td><td>read the next input value into the accumulator</td></tr>
              <tr><td>9</td><td>OUT</td><td>write the accumulator to the output</td></tr>
              <tr><td>0</td><td>HALT</td><td>stop</td></tr>
            </tbody>
          </table>
          <p>
            Writing the numbers directly is <strong>machine code</strong>. Writing the short names,
            and names instead of addresses, is <strong>assembly language</strong>; the program that
            translates it into numbers is an <strong>assembler</strong>. A line such as
            <code> one: DAT 1</code> is not an instruction: it reserves a cell containing 1 and gives
            its address the name <code>one</code>.
          </p>

          <h2>Jumps make loops and decisions</h2>
          <p>
            Normally the program counter just counts up, which gives <em>sequence</em>. A jump writes
            a new address into it. A jump backwards makes the machine repeat instructions: a loop. A
            <strong> conditional jump</strong> (JZ, JNEG) happens only if the accumulator passes a
            test: a selection. Sequence, selection, repetition: the three building blocks of the
            last unit are all here, made from nothing but a counter that can be overwritten.
          </p>
          <pre>{`        IN          ; read a number
loop:   OUT         ; print it
        JZ done     ; zero? then finish
        SUB one     ; otherwise subtract 1
        JUMP loop   ; and go round again
done:   HALT
one:    DAT 1`}</pre>
          <p>
            Everything a high-level language offers, such as <code>while</code>, <code>if</code>,
            variables with names, is translated in the end into instructions of this kind.
          </p>

          <h2>Nothing separates program and data</h2>
          <p>
            Since instructions and data share one memory, the machine cannot tell them apart. If the
            program counter runs into a cell meant as data, the processor will try to execute it.
            Leave out the HALT and that is exactly what happens. In the tiny machine this is only a
            puzzle. In real systems, tricking a processor into executing data has been one of the
            most common sources of security holes, and modern processors and operating systems mark
            regions of memory as &ldquo;data, never execute&rdquo; to guard against it.
          </p>
          <p>
            The numbers in this machine are 16-bit two&rsquo;s-complement values, from −32,768 to
            32,767, and they wrap round at the ends exactly as in the first lesson.
          </p>
        </>
      ),
      lab: {
        title: "The Tiny Machine",
        intro: (
          <>
            <p>
              A complete computer with 32 memory cells. The editor holds an assembly program; it is
              assembled into the numbers you see in memory as you type. Each step is one
              fetch–decode–execute cycle of a real interpreter. The cell the program counter points at
              is outlined in rose, a cell just read in blue, a cell just written in amber.
            </p>
            <ul>
              <li>Step through &ldquo;Countdown&rdquo; with input 5. Before every cycle, predict the program counter and the accumulator.</li>
              <li>Load &ldquo;Multiply&rdquo; with inputs 6 and 7. How many cycles does it need? And for 7 and 6? Why are the two different?</li>
              <li>Delete the HALT line of the countdown program. What does the machine do next, and why?</li>
              <li>Multiply 200 by 200. Explain the result with what you know about 16-bit numbers.</li>
              <li>Change the countdown so that it counts down in steps of 2. What happens with an odd input?</li>
            </ul>
          </>
        ),
        Component: MachineLab,
      },
      quiz: [
        {
          q: "What does the program counter hold?",
          choices: [
            "The address of the next instruction to fetch",
            "The number of instructions executed since the start",
            "The result of the last calculation",
            "The number of memory cells still free",
          ],
          answer: 0,
          explain: "The program counter points at the next instruction. Fetching increases it by 1; a jump overwrites it.",
        },
        {
          q: "In the tiny machine, what does the number 314 mean when it is fetched as an instruction?",
          choices: ["Load the contents of cell 3 and add the number 14", "Jump to cell 314", "Add the contents of cell 14 to the accumulator", "Store 3 in cell 14"],
          answer: 2,
          explain: "Code 3 is ADD, and the last two digits are the address: add cell 14.",
        },
        {
          q: "How does a machine with only these ten instructions repeat a block of instructions?",
          choices: [
            "It has a hidden eleventh instruction for loops",
            "A jump writes an earlier address into the program counter",
            "The assembler copies the block into memory as often as it is needed",
            "The accumulator counts the repetitions on its own",
          ],
          answer: 1,
          explain: "A loop is a jump backwards. A conditional jump then decides when to leave it.",
        },
        {
          q: "What is the stored-program principle?",
          choices: [
            "Programs are stored on a disk and data in memory",
            "Each program is wired permanently into the processor when it is built",
            "Programs must be saved before they can be run",
            "Instructions are kept as numbers in the same memory as the data",
          ],
          answer: 3,
          explain: "Program and data share one memory, and instructions are just numbers. That is why a computer can load any program.",
        },
        {
          q: "A program has no HALT, and the program counter reaches a cell that was meant as data. What happens?",
          choices: [
            "The processor tries to execute the data as an instruction",
            "The processor notices that it is data and stops with a warning",
            "The processor skips the cell and carries on",
            "The program starts again from cell 0",
          ],
          answer: 0,
          explain: "The processor cannot tell data from instructions. It decodes whatever the program counter points at.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "functions-and-the-stack",
      unitId: "u2",
      title: "Functions and the Call Stack",
      subtitle:
        "How a program calls a named piece of itself and finds its way back, why recursion works, and what a stack overflow really is.",
      buildsOn: ["the-machine"],
      Theory: () => (
        <>
          <h2>Naming a piece of a program</h2>
          <p>
            A <strong>function</strong> is a piece of program with a name. It takes inputs, its
            <strong> parameters</strong>, does its work, and hands back a result, its
            <strong> return value</strong>. Once <code>gcd(a, b)</code> has been written, the rest of
            the program can use it without thinking about how it works, as often as it likes.
            Functions are the main tool for keeping large programs understandable.
          </p>
          <p>
            Using a function is a <strong>call</strong>. For the machine a call is a jump to the
            function&rsquo;s first instruction. But there is a difficulty: a function can be called
            from many places, so when it has finished, where should the machine continue?
          </p>

          <h2>The call stack</h2>
          <p>
            The answer is to write down the way back before jumping. On every call the machine sets
            up a <strong>stack frame</strong>: a block of memory holding the <strong>return
            address</strong> (where to continue afterwards), the parameters, and the function&rsquo;s
            <strong> local variables</strong>. When the function returns, its frame is thrown away
            and the machine jumps to the return address.
          </p>
          <p>
            If a function calls another function, a second frame is placed on top of the first, and
            so on. The frames form a <strong>stack</strong>: like plates, the last one put on is the
            first one taken off. That order is exactly right, because the function called last is
            always the one that finishes first.
          </p>
          <p>
            Each call has its own frame and therefore its own copies of the local variables. Two
            functions may both use a variable called <code>i</code> without disturbing each other.
          </p>

          <h2>Recursion: a function that calls itself</h2>
          <p>
            Nothing forbids a function from calling <em>itself</em>. This is <strong>recursion</strong>,
            and it is the natural way to write down any problem that contains a smaller copy of
            itself. The factorial n! = n · (n − 1) · … · 1 is the standard example, because
            n! = n · (n − 1)!:
          </p>
          <pre>{`function fact(n)
    if n ≤ 1
        return 1
    return n · fact(n − 1)`}</pre>
          <p>A recursive function needs two things:</p>
          <ul>
            <li>a <strong>base case</strong> that is answered directly, without another call;</li>
            <li>a <strong>recursive case</strong> that calls the function with a <em>smaller</em> problem, so that the base case is reached in the end.</li>
          </ul>
          <p>
            For fact(4) the stack grows to four frames: fact(4) waits for fact(3), which waits for
            fact(2), which waits for fact(1). Then the answers come back in reverse: 1, 2, 6, 24. The
            multiplications are done <em>on the way back</em>, and each frame has remembered its own
            n in the meantime.
          </p>

          <h2>Stack overflow</h2>
          <p>
            The stack lives in a region of memory of limited size. If the base case is missing, or is
            never reached, the function calls itself for ever, frame is piled on frame, and the
            region is used up. The program is then stopped with a <strong>stack overflow</strong>.
            The same happens with correct recursion that simply goes too deep, for example a
            recursive walk along a list with ten million elements.
          </p>

          <h2>When recursion repeats itself</h2>
          <p>
            The Fibonacci numbers 0, 1, 1, 2, 3, 5, 8, 13, … start with fib(0) = 0 and fib(1) = 1;
            after that fib(n) = fib(n − 1) + fib(n − 2). Written down directly, this gives a function that calls itself twice:
          </p>
          <pre>{`function fib(n)
    if n ≤ 1
        return n
    return fib(n − 1) + fib(n − 2)`}</pre>
          <p>
            It is correct, and badly wasteful. fib(5) calls fib(4) and fib(3); fib(4) calls fib(3)
            again, and so on: the same small problems are solved over and over. The number of calls
            grows about as fast as the Fibonacci numbers themselves. fib(25) takes 242,785 calls;
            fib(50) would take about 40 thousand million.
          </p>
          <p>
            Note that the stack never gets deep here, only n frames at most. The cost is time, not
            memory. And the cure is simple: remember each result the first time it is computed. Then
            every fib(k) is worked out once, and the number of calls drops to 2n − 1. The lesson on
            dynamic programming in the advanced part builds a whole method on that idea.
          </p>
          <div className="callout note">
            <span className="co-title">Recursion or loop?</span>
            <p>
              Anything written with recursion can be written with a loop and an explicit stack, and
              the other way round. The choice is about clarity. For structures that are themselves
              recursive, such as trees, the recursive form is usually much shorter and easier to
              get right.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Watch the Stack",
        intro: (
          <>
            <p>
              The two functions from the text really run, and every call and return is recorded. The
              lab opens at step 1, with the first call already on the stack. Step through the rest of
              the record: on the left a frame is pushed for each call and popped at each return; on the right the tree of calls made so far grows. Calls still waiting on the
              stack are rose, finished ones green. The last slider and the two readouts next to it
              count calls for larger Fibonacci numbers without drawing them.
            </p>
            <ul>
              <li>Step through fact(4). At which step is the first multiplication actually carried out?</li>
              <li>For fact(n), how do the number of calls and the deepest stack depend on n?</li>
              <li>Step through fib(5). How often is fib(3) computed? How often fib(2)?</li>
              <li>For fib(6) the tree has 25 calls, but how many frames are on the stack at most? Why so few?</li>
              <li>Raise the call counter from 10 to 20 in steps of 1. By what factor does the number of plain calls grow each time?</li>
            </ul>
          </>
        ),
        Component: StackLab,
      },
      quiz: [
        {
          q: "What is stored in a stack frame?",
          choices: [
            "The whole program, so that it can be restarted",
            "Only the result of the function",
            "A complete copy of the contents of every memory cell at the time of the call",
            "The return address, the parameters and the local variables of one call",
          ],
          answer: 3,
          explain: "One frame per call: where to go back to, what was passed in, and the call's own variables.",
        },
        {
          q: "Function A calls B, and B calls C. In which order do the three finish?",
          choices: ["A, then B, then C", "C, then B, then A", "B, then C, then A", "All three at the same moment"],
          answer: 1,
          explain: "Last in, first out: C was called last and returns first, then B can continue, then A.",
        },
        {
          q: "What does every correct recursive function need?",
          choices: [
            "At least two calls of itself",
            "A loop around the recursive call",
            "A base case that is reached without a further call",
            "A parameter that grows by one with every further call",
          ],
          answer: 2,
          explain: "Without a base case that is eventually reached the calls never end. The recursive case must move towards it.",
        },
        {
          q: "A recursive function has no base case. What happens when it is called?",
          choices: [
            "The frames pile up until the stack's memory is used up: a stack overflow",
            "It returns 0 after the first call",
            "The processor notices the mistake before running it and refuses to start",
            "It runs for ever without using more memory",
          ],
          answer: 0,
          explain: "Every call adds a frame and none is ever removed. The stack region is finite, so the program is stopped.",
        },
        {
          q: "Why is the plain recursive fib(n) so slow for large n?",
          choices: [
            "Because addition is a slow operation",
            "Because the stack becomes extremely deep",
            "Because recursion is always much slower than a loop, whatever it computes",
            "Because it computes the same small values again and again",
          ],
          answer: 3,
          explain: "The stack is at most n deep. The cost is the huge number of repeated calls, which remembering results removes.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "big-o",
      unitId: "u2",
      title: "Counting Steps: Big-O",
      subtitle:
        "How the work of an algorithm grows with the size of its input, the notation for it, and why an exponential algorithm cannot be rescued by a faster computer.",
      buildsOn: ["sorting"],
      Theory: () => (
        <>
          <h2>Count steps, not seconds</h2>
          <p>
            How long does a program take? In seconds, that depends on the computer, the programming
            language and what else the machine is doing. Those numbers are out of date within a
            year. What stays true is how the amount of work <em>grows</em> when the input grows. So
            we count basic steps, such as comparisons, as a function of the input size n, and ask:
            what happens to that count when n doubles, or becomes a thousand times larger?
          </p>

          <h2>Only the growth matters</h2>
          <p>
            Selection sort makes n(n − 1)/2 = ½n² − ½n comparisons. For large n the term ½n² dwarfs
            the term ½n: at n = 1,000 they are 500,000 and 500. And the factor ½ does not change what
            happens on doubling: four times the work, either way. So we keep the fastest-growing
            term, drop its constant factor, and write
          </p>
          <div className="formula">
            ½n² − ½n is O(n²)
            <span className="note">read: &ldquo;of order n squared&rdquo; or &ldquo;big O of n squared&rdquo;</span>
          </div>
          <p>
            Precisely, &ldquo;the step count is O(n²)&rdquo; means: from some size onwards it is at
            most a constant times n². Big-O is an <strong>upper bound on growth</strong>.
          </p>

          <h2>The common classes</h2>
          <table>
            <thead>
              <tr><th>Class</th><th>Name</th><th>Example</th><th>When n doubles</th></tr>
            </thead>
            <tbody>
              <tr><td>O(1)</td><td>constant</td><td>read one array element</td><td>unchanged</td></tr>
              <tr><td>O(log n)</td><td>logarithmic</td><td>binary search</td><td>one step more</td></tr>
              <tr><td>O(n)</td><td>linear</td><td>linear search</td><td>twice the work</td></tr>
              <tr><td>O(n log n)</td><td>&ldquo;n log n&rdquo;</td><td>merge sort</td><td>a little more than twice</td></tr>
              <tr><td>O(n²)</td><td>quadratic</td><td>bubble sort</td><td>four times</td></tr>
              <tr><td>O(2ⁿ)</td><td>exponential</td><td>try every subset of n things</td><td>the work is squared</td></tr>
            </tbody>
          </table>
          <p>
            At one nanosecond per step and n = 1,000,000: log₂ n takes 20 nanoseconds, n takes a
            millisecond, n log₂ n takes 20 milliseconds, and n² takes almost 17 minutes. For 2ⁿ, even
            n = 100 would take about 4 × 10¹³ years, thousands of times the age of the universe.
          </p>

          <h2>What big-O does not say</h2>
          <div className="callout warn">
            <span className="co-title">Growth is not speed</span>
            <p>
              Big-O hides constant factors and says nothing about small inputs. An O(n²) method can
              beat an O(n log n) method on short lists: insertion sort is faster than merge sort for
              a dozen items, and real sorting libraries switch to it for small pieces. Big-O tells
              you which method wins <em>eventually</em>, and how badly the other one loses.
            </p>
          </div>
          <p>
            A statement in big-O should also say which case it describes. Quicksort is O(n log n) on
            average and O(n²) in the worst case; both statements are true and they answer different
            questions. Unless something else is said, big-O usually refers to the worst case.
          </p>
          <p>
            And time is not the only resource. The same notation describes memory: merge sort needs
            O(n) extra space, quicksort only O(log n) for its stack. Often one can be traded for the
            other.
          </p>

          <h2>Why a faster computer is not the answer</h2>
          <p>
            Suppose a program can deal with inputs up to size N in an hour, and you buy a computer a
            thousand times faster. What size can it now manage in the same hour?
          </p>
          <ul>
            <li>O(n): a thousand times larger, 1,000 · N.</li>
            <li>O(n²): about 32 times larger, because 32² ≈ 1,000.</li>
            <li>O(2ⁿ): N + 10. Ten more items, because 2¹⁰ ≈ 1,000.</li>
          </ul>
          <p>
            For exponential algorithms hardware makes almost no difference. Whether a
            <strong> polynomial</strong> algorithm (O(n), O(n²), O(n³), …) exists for a problem
            decides whether large cases of it can be solved at all. The last unit of this course
            returns to that question, which contains one of the great unsolved problems of
            mathematics.
          </p>
        </>
      ),
      lab: {
        title: "Growth, Measured",
        intro: (
          <>
            <p>
              The curves are not formulas. They are step counts recorded while running this
              course&rsquo;s own searching and sorting code, and the plain recursive Fibonacci function,
              on inputs of size n. The table below the readouts then uses the pure growth laws to
              estimate times for sizes far too large to run here.
            </p>
            <ul>
              <li>On logarithmic axes, which curves are straight lines? Compare the slopes of linear search and bubble sort.</li>
              <li>Switch to linear axes. Which curves can still be told apart from the bottom edge?</li>
              <li>Move n from 64 to 128 to 256. By what factor does each count grow per doubling? Match each to a class in the table of the text.</li>
              <li>At which n is bubble sort ten times as much work as merge sort? A hundred times?</li>
              <li>Set the time table to a million and then a thousand million. Which rows change from &ldquo;no time at all&rdquo; to &ldquo;not in a lifetime&rdquo;?</li>
            </ul>
          </>
        ),
        Component: BigOLab,
      },
      quiz: [
        {
          q: "An algorithm needs 3n² + 20n + 500 steps. What is that in big-O notation?",
          choices: ["O(3n² + 20n)", "O(n)", "O(n²)", "O(500)"],
          answer: 2,
          explain: "Keep the fastest-growing term and drop its constant factor: n².",
        },
        {
          q: "An O(n²) algorithm takes 2 seconds for 10,000 items. Roughly how long for 30,000 items?",
          choices: ["18 seconds", "6 seconds", "4 seconds", "60 seconds"],
          answer: 0,
          explain: "Three times the input means 3² = 9 times the work: about 18 seconds.",
        },
        {
          q: "Algorithm A is O(n log n), algorithm B is O(n²). Which statement is certainly true?",
          choices: [
            "A is faster than B for every input",
            "From some input size onwards, A needs fewer steps than B's worst growth",
            "B is never the better choice",
            "A uses less memory than B",
          ],
          answer: 1,
          explain: "Big-O compares growth for large n. For small inputs the hidden constants can make B faster, and memory is a separate question.",
        },
        {
          q: "What does O(1) mean?",
          choices: [
            "The algorithm takes exactly one step",
            "The algorithm only works for inputs of size 1",
            "The work grows by one step each time n doubles",
            "The work does not grow with the input size",
          ],
          answer: 3,
          explain: "Constant: some fixed number of steps, whether there are ten items or ten million.",
        },
        {
          q: "An O(2ⁿ) program copes with n = 40 in an hour. On a computer 1,000 times faster, what n can it manage in an hour?",
          choices: ["About 50", "About 40,000", "About 1,300", "About 80"],
          answer: 0,
          explain: "2¹⁰ ≈ 1,000, so a thousandfold speed-up buys ten more items: n ≈ 50.",
        },
      ],
      problems: [
        {
          prompt: "How many comparisons does selection sort make on a list of 2,000 items? (It always makes n(n − 1)/2.)",
          answer: 1999000,
          unit: "comparisons",
          tolerancePct: 0.1,
          hint: "2,000 × 1,999 / 2.",
          explain: "2,000 × 1,999 / 2 = 1,999,000: close to two million.",
        },
        {
          prompt: "An O(n²) algorithm takes 0.5 s for 4,000 items. Estimate its time for 20,000 items.",
          answer: 12.5,
          unit: "s",
          tolerancePct: 2,
          hint: "The input is 5 times larger. What happens to n²?",
          explain: "5² = 25 times the work: 0.5 s × 25 = 12.5 s.",
        },
        {
          prompt: "At one nanosecond per step, how many seconds do n² steps take for n = 100,000?",
          answer: 10,
          unit: "s",
          tolerancePct: 1,
          hint: "n² = 10¹⁰ steps, and 10⁹ nanoseconds make a second.",
          explain: "(10⁵)² = 10¹⁰ steps × 10⁻⁹ s = 10 s.",
        },
        {
          prompt: "And how many seconds do n · log₂ n steps take for the same n = 100,000 (log₂ 100,000 ≈ 16.6)? Give the answer in seconds.",
          answer: 0.00166,
          unit: "s",
          tolerancePct: 3,
          hint: "100,000 × 16.6 steps, each 10⁻⁹ s.",
          explain: "1.66 × 10⁶ steps × 10⁻⁹ s = 0.00166 s, about 1.7 milliseconds: six thousand times faster than n².",
        },
        {
          prompt: "A program must try all 2ⁿ subsets of n items and can check 1,000,000 subsets per second. What is the largest n it can finish within one hour?",
          answer: 31,
          unit: "",
          tolerancePct: 0.1,
          hint: "An hour allows 3.6 × 10⁹ checks. Compare with 2³¹ ≈ 2.15 × 10⁹ and 2³² ≈ 4.29 × 10⁹.",
          explain: "3,600 s × 10⁶ = 3.6 × 10⁹ checks. 2³¹ ≈ 2.15 × 10⁹ fits, 2³² ≈ 4.29 × 10⁹ does not: n = 31.",
        },
      ],
    },
  ],
};

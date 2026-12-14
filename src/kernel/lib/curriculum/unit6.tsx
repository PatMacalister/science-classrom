import type { UnitModule } from "./types";
import { MachineProjectLab } from "@/kernel/components/labs/labs-unit2";
import { ThreadsLab, TspLab } from "@/kernel/components/labs/labs-unit6";

export const unit6: UnitModule = {
  unit: {
    id: "u6",
    num: 6,
    title: "Limits and a Machine of Your Own",
    blurb:
      "What goes wrong when two things happen at once, which problems no computer can solve quickly or at all, and a final project: your own programs for the tiny machine, traced and tested.",
    track: "advanced",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "concurrency",
      unitId: "u6",
      title: "Concurrency",
      subtitle:
        "Several threads of work at once: why counter = counter + 1 can lose updates, how locks repair it, and how locks themselves can bring everything to a standstill.",
      buildsOn: ["the-machine", "functions-and-the-stack"],
      Theory: () => (
        <>
          <h2>Many things at once</h2>
          <p>
            A computer plays music, loads a page and checks for messages, apparently all at the same
            time. Running programs are called <strong>processes</strong>; within one process there
            can be several <strong>threads</strong>, independent sequences of instructions that share
            the same memory. The part of the operating system that decides who runs when is the
            <strong> scheduler</strong>.
          </p>
          <p>
            With one processor core, the scheduler lets each thread run for a few milliseconds and
            then switches to the next, so quickly that it looks simultaneous. With several cores,
            which became usual in PCs in the second half of the 2000s and reached phones in 2011,
            threads really do run at the same instant. For the programmer both cases pose the same difficulty. Between any two
            instructions of one thread, another thread may get its turn, and nobody can predict
            where. A program whose parts may overlap in time like this is <strong>concurrent</strong>.
          </p>

          <h2>One line, three steps</h2>
          <p>
            Take the most harmless statement imaginable: <code>counter ← counter + 1</code>. On the
            machine of unit 2 it is not one step but three:
          </p>
          <pre>{`r ← counter      (load the value into a register)
r ← r + 1        (add one)
counter ← r      (store the result back)`}</pre>
          <p>
            Now let two threads A and B each run these three steps once, with the counter at 0. If A
            finishes before B starts, the result is 2. But consider this order:
          </p>
          <table>
            <thead>
              <tr><th>Step</th><th>A&rsquo;s register</th><th>B&rsquo;s register</th><th>counter</th></tr>
            </thead>
            <tbody>
              <tr><td>A loads</td><td>0</td><td>–</td><td>0</td></tr>
              <tr><td>B loads</td><td>0</td><td>0</td><td>0</td></tr>
              <tr><td>A adds, stores</td><td>1</td><td>0</td><td>1</td></tr>
              <tr><td>B adds, stores</td><td>1</td><td>1</td><td>1</td></tr>
            </tbody>
          </table>
          <p>
            Two increments, and the counter says 1. B read the old value before A had written the new
            one, and then overwrote A&rsquo;s result: a <strong>lost update</strong>. Of the 20
            possible orders of these six steps, only 2 give the right answer.
          </p>

          <h2>Race conditions</h2>
          <p>
            A <strong>race condition</strong> is a fault whose appearance depends on the timing of
            the threads. This makes it the most unpleasant kind of bug. The program may pass a
            thousand tests, because on the test machine the unlucky order happens not to occur, and
            then fail once a month for a customer. Running it again does not reproduce the fault.
            Looking at it closely, with a debugger that slows one thread down, may make it vanish.
          </p>
          <p>
            Testing is therefore even weaker here than usual. Concurrent programs have to be
            <em> reasoned</em> correct: for every shared piece of data, one must be able to say why
            no harmful overlap is possible.
          </p>

          <h2>Locks</h2>
          <p>
            The three steps belong together. A stretch of code that must not be interleaved with
            another thread&rsquo;s use of the same data is a <strong>critical section</strong>. The
            standard protection is a <strong>lock</strong> (or mutex, for &ldquo;mutual
            exclusion&rdquo;). A lock is held by at most one thread at a time. A thread takes the
            lock before the critical section and releases it afterwards; any other thread that wants
            the same lock in the meantime must wait.
          </p>
          <pre>{`lock L
r ← counter
r ← r + 1
counter ← r
unlock L`}</pre>
          <p>
            The scheduler may still switch threads anywhere, but the other thread cannot get into
            its own critical section until the first has left. The three steps have become
            <strong> atomic</strong>: from outside they look like one indivisible step. The price is
            that threads now sometimes wait, so too much locking throws away the benefit of having
            several cores.
          </p>

          <h2>Deadlock</h2>
          <p>
            Locks bring a danger of their own. Suppose thread A needs locks X and Y and takes X
            first, while thread B needs the same two and takes Y first. If A holds X and B holds Y,
            each waits for the lock the other has. Neither can continue, and neither will ever let
            go. This is a <strong>deadlock</strong>. Nothing crashes and no error is reported; the
            program just stops moving.
          </p>
          <p>
            A deadlock needs a circle of waiting. The simplest way to rule it out is a rule that
            every thread obeys: <strong>always take locks in the same fixed order</strong>, say X
            before Y. Then nobody can hold Y while waiting for X, and no circle can form.
          </p>
          <div className="callout note">
            <span className="co-title">Not only inside one computer</span>
            <p>
              The same problems appear wherever several parties change shared data: two people
              booking the last seat on a flight, two cash machines drawing on one account, two
              editors saving the same document. Databases solve them with <em>transactions</em>,
              groups of changes that take effect completely or not at all, built on the ideas of
              this lesson.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "You Are the Scheduler",
        intro: (
          <>
            <p>
              Two threads, A and B, each with a short list of steps, and a counter they share. You
              decide which thread takes its next step. The state is the result of running your
              schedule through a real step function, and the readouts report on
              <em> every</em> possible schedule, counted by trying them all.
            </p>
            <ul>
              <li>In the first scenario each thread increments twice, so the counter should end at 4. Run A to the end, then B. Then alternate strictly. What do you get?</li>
              <li>Find a schedule that ends at 2. How many of all possible schedules give the right result?</li>
              <li>Switch to the scenario with one lock. Try to produce a wrong result. What happens when you step a thread that wants the lock while the other holds it?</li>
              <li>In &ldquo;two locks in opposite order&rdquo;, find the two steps that lead to deadlock. How many schedules avoid it?</li>
              <li>Compare with &ldquo;two locks in the same order&rdquo;. Why is a deadlock impossible there?</li>
            </ul>
          </>
        ),
        Component: ThreadsLab,
      },
      quiz: [
        {
          q: "Why is counter ← counter + 1 dangerous when two threads execute it?",
          choices: [
            "Because addition is not exact on a computer",
            "Because only one thread may ever read a variable",
            "Because the counter could overflow",
            "Because it is really load, add and store, and another thread can run in between",
          ],
          answer: 3,
          explain: "Three machine steps. If both threads load before either stores, one increment is lost.",
        },
        {
          q: "What is a race condition?",
          choices: [
            "Two threads compete to finish first, and the faster one is correct",
            "A fault that appears or not depending on the timing of the threads",
            "A program that runs faster on several cores",
            "A loop that never ends",
          ],
          answer: 1,
          explain: "The outcome depends on an order of events that the program does not control.",
        },
        {
          q: "What does a lock guarantee?",
          choices: [
            "That at most one thread at a time is inside the section it protects",
            "That the threads always run one after another in alphabetical order",
            "That the program runs faster",
            "That no thread ever has to wait",
          ],
          answer: 0,
          explain: "Mutual exclusion. Other threads that want the same lock wait until it is released.",
        },
        {
          q: "Thread A holds lock X and waits for Y. Thread B holds Y and waits for X. What is this called, and what happens?",
          choices: [
            "A race condition; one of the two wins",
            "A stack overflow; the program is stopped",
            "A deadlock; both wait for ever",
            "A lost update; the counter is too small",
          ],
          answer: 2,
          explain: "Each holds what the other needs. Neither can proceed and neither releases: deadlock.",
        },
        {
          q: "Which rule prevents the deadlock of the previous question?",
          choices: [
            "Use more threads",
            "Every thread holds each lock for as long as possible",
            "Never use more than one variable",
            "All threads take the locks in the same fixed order",
          ],
          answer: 3,
          explain: "With one agreed order nobody can hold Y while waiting for X, so no circle of waiting can arise.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "limits-of-computing",
      unitId: "u6",
      title: "The Limits of Computing",
      subtitle:
        "Problems that are easy to check but, as far as anyone knows, hard to solve; the open question P versus NP; and a problem no program can ever solve.",
      buildsOn: ["big-o", "graphs-and-paths"],
      Theory: () => (
        <>
          <h2>Tractable and intractable</h2>
          <p>
            The lesson on big-O ended with a dividing line. Algorithms whose running time is bounded
            by a polynomial in the input size, such as n, n log n or n³, can be used on large inputs.
            Algorithms that need exponential time, such as 2ⁿ, cannot, whatever the hardware. So the
            important question about a <em>problem</em> is whether it has a polynomial-time
            algorithm at all. Sorting does. Shortest paths do. For a large family of everyday
            problems, nobody knows.
          </p>

          <h2>The travelling salesman</h2>
          <p>
            A salesman must visit n cities once each and return home. Which round trip is the
            shortest? The obvious method is to try them all. From the home city there are
            (n − 1)! orders for the rest, and each round trip is counted twice, once in each
            direction:
          </p>
          <div className="formula">
            number of different round trips = (n − 1)! / 2
          </div>
          <p>
            For 10 cities that is 181,440. For 20 cities it is about 6 × 10¹⁶, which at a million
            routes a second takes nearly two thousand years. For 30 cities the age of the universe
            is not nearly enough. Cleverer exact methods exist, but every one known still needs
            exponential time in the worst case.
          </p>

          <h2>P and NP</h2>
          <p>
            To compare problems precisely, they are put as yes-or-no questions (<em>decision
            problems</em>). For the salesman: &ldquo;is there a round trip of length at most
            L?&rdquo;
          </p>
          <ul>
            <li>
              <strong>P</strong> is the class of decision problems that can be <em>solved</em> in
              polynomial time.
            </li>
            <li>
              <strong>NP</strong> is the class of decision problems for which a proposed solution
              can be <em>checked</em> in polynomial time. If someone hands you a round trip, adding
              up its length and comparing with L is quick, however hard it was to find.
            </li>
          </ul>
          <div className="callout warn">
            <span className="co-title">A common misreading</span>
            <p>
              NP does <em>not</em> stand for &ldquo;not polynomial&rdquo;. It stands for
              &ldquo;nondeterministic polynomial time&rdquo;, a technical way of saying &ldquo;quick
              to check&rdquo;. Every problem in P is also in NP: what can be solved quickly can
              certainly be checked quickly. NP is not the class of hard problems; it contains the
              easy ones too.
            </p>
          </div>
          <p>
            The question is whether NP contains anything that is <em>not</em> in P. Is finding a
            solution sometimes fundamentally harder than checking one? Experience says yes: a
            completed sudoku is checked in a minute, and solving it takes longer. But nobody has
            proved it. <strong>P versus NP</strong> has been open since Stephen Cook stated it in
            1971 (Leonid Levin reached the same ideas independently), and it is one of the seven
            Millennium Prize Problems for which the Clay Mathematics Institute offered a million
            dollars each in 2000. Most researchers expect that P ≠ NP. That is a belief, not a
            theorem.
          </p>

          <h2>The hardest problems in NP</h2>
          <p>
            Cook&rsquo;s result was stronger than a question. Some problems in NP are
            <strong> NP-complete</strong>: every other problem in NP can be translated into them in
            polynomial time. A fast algorithm for any single one of them would therefore be a fast
            algorithm for all of NP. The decision version of the travelling salesman problem is
            NP-complete. So are thousands of others: packing a rucksack to a given value, colouring
            a map with three colours, building a timetable without clashes, generalised sudoku.
            Either all of them have polynomial-time algorithms or none has, and in more than fifty
            years no one has found one or shown that there is none.
          </p>

          <h2>Living with hard problems</h2>
          <p>
            Parcels are delivered and timetables are made all the same. &ldquo;Hard&rdquo; refers to
            finding the <em>guaranteed best</em> answer for <em>every</em> possible input. In
            practice one gives up a little of that:
          </p>
          <ul>
            <li>A <strong>heuristic</strong> is a rule of thumb that is fast and usually good, without a guarantee. For the salesman: always travel to the nearest city not yet visited.</li>
            <li><strong>Local improvement</strong> takes any route and repairs it. The method called 2-opt removes two legs that cross and reconnects the route without the crossing, as long as that makes it shorter.</li>
            <li><strong>Approximation algorithms</strong> come with a proof that the answer is at most a certain factor worse than the best.</li>
          </ul>
          <p>
            Routes within a few per cent of the best possible are found for many thousands of cities
            in this way. And cryptography turns the situation around: it relies on certain
            problems being hard, so that a key cannot be found by anyone who does not already know
            it.
          </p>

          <h2>What no program can do</h2>
          <p>
            There is a harder limit still. In 1936, before electronic computers existed, Alan Turing
            asked whether a program could examine any other program together with its input and
            decide whether it will eventually stop or run for ever. This is the
            <strong> halting problem</strong>, and Turing proved that no such program can exist.
          </p>
          <p>
            The argument is short. Suppose a function <code>halts(P, x)</code> did exist that always
            answers correctly. Build a program Q that takes a program P as input, asks
            <code> halts(P, P)</code>, and then does the opposite: if the answer is &ldquo;stops&rdquo;,
            Q loops for ever; if it is &ldquo;runs for ever&rdquo;, Q stops. Now run Q on itself. If
            Q stops, then by its own construction it loops for ever. If it loops for ever, it stops.
            Both are impossible, so <code>halts</code> cannot exist.
          </p>
          <p>
            The halting problem is <strong>undecidable</strong>: not slow, but unsolvable by any
            algorithm, on any machine, in any amount of time. The result is about a method that
            works for <em>all</em> programs. For many particular programs the question is easy, and
            tools that find some endless loops are useful and widespread. What cannot exist is a
            tool that is always right. The same holds for almost every interesting question about
            what a program will do, which is why software cannot simply be checked for errors by
            other software.
          </p>
        </>
      ),
      lab: {
        title: "The Travelling Salesman",
        intro: (
          <>
            <p>
              A map with a handful of cities, which you can drag with the mouse or a finger. With the
              keyboard, move the focus onto the map: the arrow keys move the selected city (with
              Shift in small steps), N or Enter selects the next city and P the previous one. The
              same can be done with the controls below the map, where you can also add a city or
              remove the selected one. For up to nine cities the lab
              really tries every round trip and shows the best. For any number it runs two real
              heuristics: nearest neighbour, and 2-opt applied to its result. The readouts give the
              lengths, the number of round trips that exist, and how long trying them all would take
              at a million per second.
            </p>
            <ul>
              <li>With 7 cities, compare the three routes. By what percentage does nearest neighbour miss the best? Try several maps.</li>
              <li>Move cities until the nearest-neighbour route crosses itself. What does 2-opt do with the crossing?</li>
              <li>Can you find a map with nine cities on which 2-opt does not reach the best route?</li>
              <li>Raise the number of cities one at a time from 9 to 14. Write down the number of round trips and the time to try them all.</li>
              <li>The heuristics still answer at once for 14 cities. What have you given up in exchange for that speed?</li>
            </ul>
          </>
        ),
        Component: TspLab,
      },
      quiz: [
        {
          q: "What does it mean that a decision problem is in NP?",
          choices: [
            "It has been proved impossible to solve in polynomial time",
            "It cannot be solved by any algorithm",
            "A proposed solution can be checked in polynomial time",
            "It needs a quantum computer",
          ],
          answer: 2,
          explain: "NP is about checking. It says nothing against the problem also being quick to solve; P is part of NP.",
        },
        {
          q: "What is the current state of the question “P versus NP”?",
          choices: [
            "It is open: nobody has proved P = NP or P ≠ NP",
            "It was proved in 1971 that P ≠ NP",
            "It was proved in 2000 that P = NP",
            "It has been shown to be a meaningless question to ask",
          ],
          answer: 0,
          explain: "Most researchers expect P ≠ NP, but there is no proof either way. It is a Millennium Prize Problem.",
        },
        {
          q: "How many different round trips are there through 6 cities, by the formula (n − 1)! / 2?",
          choices: ["720", "60", "120", "15"],
          answer: 1,
          explain: "5! = 120, and each round trip is counted in both directions: 120 / 2 = 60.",
        },
        {
          q: "What do you give up when you use a heuristic such as “nearest neighbour” for the travelling salesman problem?",
          choices: [
            "The route no longer visits every city",
            "The method stops working as soon as there are more than ten cities",
            "The result changes every time it is run",
            "The guarantee that the route found is the shortest possible",
          ],
          answer: 3,
          explain: "A heuristic is fast and usually good, with no guarantee of the best answer.",
        },
        {
          q: "What exactly did Turing prove about the halting problem?",
          choices: [
            "No program can ever tell whether any other program stops",
            "No single program can decide correctly for every program and input whether it stops",
            "Deciding whether a program stops takes exponential time",
            "Every program stops eventually if one waits long enough",
          ],
          answer: 1,
          explain: "The impossibility is about a general method that is always right. Many particular cases are easy to decide.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "machine-program",
      unitId: "u6",
      title: "Capstone: Programs for the Tiny Machine",
      subtitle:
        "Design, trace, test and measure your own programs on a machine with 32 cells and ten instructions, up to a program that rewrites itself.",
      buildsOn: ["the-machine", "algorithms", "big-o"],
      seeAlso: [
        { course: "spark", slug: "build-cpu", label: { en: "Spark: Capstone: Run Your CPU", de: "Spark: Abschluss: Deine CPU läuft" } },
      ],
      Theory: () => (
        <>
          <h2>The project</h2>
          <p>
            In unit 2 you stepped through programs that were given to you. Now the editor is empty.
            You will write four programs of growing difficulty for the tiny machine, and treat each
            one as a programmer should: plan it in pseudocode, trace it by hand before running it,
            test it with inputs chosen to break it, and count what it costs. Everything from the
            course comes together here: algorithms, tracing, number representation, the machine and
            the counting of steps.
          </p>

          <h2>What the machine gives you</h2>
          <p>
            32 memory cells, one accumulator, and the ten instructions listed under the lab. There
            is no multiplication, no comparison of two numbers and no variable names except the
            labels you define. Three patterns cover almost everything:
          </p>
          <pre>{`; compare a and b: subtract and look at the sign
        LOAD a
        SUB b
        JNEG less     ; a − b < 0, so a < b
        JZ equal      ; a − b = 0, so a = b
        ...           ; otherwise a > b

; loop while x is not zero
loop:   LOAD x
        JZ done
        ...           ; body, which must change x
        JUMP loop
done:   ...

; a variable is a labelled cell
x:      DAT 0`}</pre>
          <p>
            A reliable way of working is the one compilers use: write the algorithm in pseudocode
            first, then translate it line by line with these patterns, and only then worry about
            making it shorter.
          </p>

          <h2>The four programs</h2>
          <ol>
            <li>
              <strong>Sum to zero.</strong> Read input values one after another and add them up. When
              the value 0 is read, output the sum and halt.
            </li>
            <li>
              <strong>Division with remainder.</strong> Read two positive numbers a and b. Output the
              quotient and then the remainder of a divided by b, by subtracting b repeatedly and
              counting.
            </li>
            <li>
              <strong>Euclid on the machine.</strong> Read two positive numbers and output their
              greatest common divisor. The version with remainders needs your division; there is
              also a version that only subtracts: while a ≠ b, replace the larger by the
              difference.
            </li>
            <li>
              <strong>A program that rewrites itself.</strong> Put five numbers into memory with DAT
              and output their sum using a loop, without writing five ADD instructions.
            </li>
          </ol>

          <h2>The trick behind the fourth program</h2>
          <p>
            The machine has no instruction for &ldquo;add the cell whose address is in another
            cell&rdquo;, which is what stepping through a list needs. But remember what the first
            lesson on the machine said: instructions are numbers in memory, and the program can
            write to memory. <code>ADD 20</code> is stored as 320. Load that cell, add 1, store it
            back, and the instruction has become 321: <code>ADD 21</code>.
          </p>
          <pre>{`step:   ADD first     ; this instruction will be changed
        ...
        LOAD step     ; fetch the instruction as a number
        ADD one       ; next address
        STORE step    ; write it back`}</pre>
          <p>
            This is <strong>self-modifying code</strong>, and early computers really were programmed
            like this to work through arrays, until processors were given index registers and
            indirect addressing. It is also a vivid demonstration of the stored-program principle,
            and of why mixing code and data is dangerous: the program is one wrong STORE away from
            destroying itself.
          </p>

          <h2>Testing as an attempt to break it</h2>
          <p>
            A test that you expect to pass teaches little. Choose inputs at the edges: zero, equal
            values, the smallest and the largest sensible numbers, an empty list. For the division:
            what if a is smaller than b? What if they are equal? What should happen if b is 0, and
            what does your program actually do? An honest note &ldquo;does not stop for b = 0&rdquo;
            is a better result than an untested claim that it works.
          </p>
          <div className="callout note">
            <span className="co-title">Counting cycles</span>
            <p>
              The readout &ldquo;cycles done&rdquo; is this machine&rsquo;s measure of time. For a
              loop it grows in a regular way with the input. The multiplication program of unit 2,
              for example, needs 8 · b + 9 cycles to multiply by b: linear in the <em>value</em> of
              b. Since a number with k bits can be as large as 2ᵏ, that is exponential in the length
              of the input, which is why real processors do not multiply this way.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Your Workbench",
        intro: (
          <>
            <p>
              The tiny machine with an empty editor. Type a program; it is assembled as you type and
              mistakes are reported with their line number. Give the input values, then step or run.
              The table of instructions is under the readouts. Your programs are not saved by the
              page, so keep a copy of each on paper or in a text file.
            </p>
          </>
        ),
        Component: MachineProjectLab,
      },
      checklist: [
        { id: "mp-warmup", text: "Wrote a warm-up program from an empty editor that reads two numbers and outputs their sum, and ran it." },
        { id: "mp-sum", text: "Wrote “sum to zero” in pseudocode, translated it, and traced it by hand for the inputs 4, 7, 0 before running it." },
        { id: "mp-sum-test", text: "Tested “sum to zero” with a 0 as the very first input, with negative values, and with no 0 at all, and noted what happens each time." },
        { id: "mp-div", text: "Wrote the division program and checked that 17 and 5 give quotient 3 and remainder 2." },
        { id: "mp-div-edge", text: "Tested the division with a < b, with a = b and with b = 0, and wrote down what the program does in each case." },
        { id: "mp-gcd", text: "Wrote a program for the greatest common divisor and confirmed that 48 and 18 give 6 and that 17 and 5 give 1." },
        { id: "mp-cycles", text: "Recorded the cycles one program needs for at least four inputs of growing size and described how the count grows." },
        { id: "mp-self", text: "Wrote the program that sums five DAT values in a loop by changing its own ADD instruction, and watched the instruction change in memory." },
        { id: "mp-limit", text: "Found out what goes wrong if the self-modifying loop runs one round too many, and explained it." },
        { id: "mp-own", text: "Designed, wrote and tested one more program of my own choice within the 32 cells, and saved the listings of all programs." },
      ],
    },
  ],
};

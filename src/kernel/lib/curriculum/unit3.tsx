import type { UnitModule } from "./types";
import { CardRaceLab, HashLab, ListsLab } from "@/kernel/components/labs/labs-unit3";

export const unit3: UnitModule = {
  unit: {
    id: "u3",
    num: 3,
    title: "Data Structures",
    blurb:
      "The same data can be arranged in memory in different ways, and each arrangement makes some operations cheap and others expensive. Compare arrays, linked lists, stacks, queues and hash tables, then race three sorting methods with a deck of cards.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "arrays-and-lists",
      unitId: "u3",
      title: "Arrays and Linked Lists",
      subtitle:
        "Two ways to keep items in order, what each one makes cheap, and the two restricted lists that turn up everywhere: the stack and the queue.",
      buildsOn: ["big-o"],
      Theory: () => (
        <>
          <h2>What a data structure is</h2>
          <p>
            A <strong>data structure</strong> is a way of arranging data in memory together with the
            operations it supports. The choice matters as much as the choice of algorithm, because no
            arrangement is good at everything. The question to ask is always the same: which
            operations will the program perform most often, and what does each of them cost here?
          </p>

          <h2>The array</h2>
          <p>
            An <strong>array</strong> stores its items in neighbouring memory cells, one after the
            other. Each item is found by its <strong>index</strong>, its position counted from 0. If
            the array starts at address 1,000 and every item takes 4 bytes, item i lies at address
            1,000 + 4 · i. One multiplication and one addition lead straight to any item, however
            long the array is. That is <strong>random access</strong> in O(1), and it is the great
            strength of the array.
          </p>
          <p>
            The weakness comes from the same property. The items must stay next to each other, so
            inserting a new item at the front means moving every other item one cell along: O(n).
            Deleting leaves a gap that must be closed in the same way. Only at the end is adding or
            removing cheap.
          </p>

          <h2>When the array is full</h2>
          <p>
            An array has a fixed size, because the cells behind it may belong to something else. A
            <strong> dynamic array</strong>, which is what most languages give you under the name
            &ldquo;list&rdquo; or &ldquo;vector&rdquo;, reserves more cells than it currently needs.
            When they run out, it asks for a new block <em>twice</em> the size, copies everything
            across and releases the old block.
          </p>
          <p>
            A single such copy costs O(n). But because the size doubles each time, copies become
            rarer and rarer: while n items are appended one by one, fewer than 2n items are copied
            altogether. Averaged over all the appends, the cost per append is a constant. This is
            called <strong>amortised</strong> O(1): occasionally expensive, cheap on average.
          </p>

          <h2>The linked list</h2>
          <p>
            A <strong>linked list</strong> gives up the idea of neighbours. Each item sits in its own
            small block, a <strong>node</strong>, anywhere in memory, and the node also stores a
            <strong> pointer</strong>: the address of the next node. The list is held together only
            by these pointers; the last one points nowhere.
          </p>
          <p>
            Inserting is now a matter of changing two pointers, without moving anything: O(1), once
            you are at the right place. But getting to that place is the catch. There is no formula
            for the address of the 500th node; the only way is to start at the first and follow 500
            pointers. Access by position is O(n), and binary search is impossible.
          </p>
          <table>
            <thead>
              <tr><th>Operation</th><th>Array</th><th>Linked list</th></tr>
            </thead>
            <tbody>
              <tr><td>read item number i</td><td>O(1)</td><td>O(n)</td></tr>
              <tr><td>insert or delete at the front</td><td>O(n)</td><td>O(1)</td></tr>
              <tr><td>insert or delete in the middle</td><td>O(n) shifting</td><td>O(n) walking, then O(1)</td></tr>
              <tr><td>append at the end</td><td>O(1) amortised</td><td>O(1) with a pointer to the last node</td></tr>
              <tr><td>extra memory per item</td><td>none</td><td>one pointer</td></tr>
            </tbody>
          </table>
          <div className="callout note">
            <span className="co-title">What the table hides</span>
            <p>
              On real machines arrays are often faster than the table suggests. Processors keep
              recently used stretches of memory in a small, very fast store, the cache, and an array
              that lies in one piece makes good use of it. The scattered nodes of a linked list do
              not. Big-O counts steps, not how long each step takes.
            </p>
          </div>

          <h2>Stack and queue</h2>
          <p>
            Two of the most useful structures are lists on which only a few operations are allowed.
          </p>
          <ul>
            <li>
              A <strong>stack</strong> allows adding (<em>push</em>) and removing (<em>pop</em>) at one
              end only, the top. The last item in is the first out: <strong>LIFO</strong>. The call
              stack of the last unit is one; so is the &ldquo;undo&rdquo; history of an editor.
            </li>
            <li>
              A <strong>queue</strong> adds at the back (<em>enqueue</em>) and removes at the front
              (<em>dequeue</em>). The first item in is the first out: <strong>FIFO</strong>. Print
              jobs, network packets waiting at a router and key presses waiting to be handled are
              all kept in queues.
            </li>
          </ul>
          <p>
            Both can be built from an array or from a linked list so that every operation is O(1).
            The restriction is the point: a structure that can do less is easier to reason about,
            and the order in which things come out is guaranteed.
          </p>
        </>
      ),
      lab: {
        title: "Two Ways to Keep a List",
        intro: (
          <>
            <p>
              The same items are held as an array (top) and as a linked list (bottom). Choose a
              position and insert or delete: the array shows in amber every cell it had to shift, the
              linked list shows in blue every node it had to walk past. The readouts keep the totals.
              The second view feeds the same numbers to a stack and a queue.
            </p>
            <ul>
              <li>Insert at position 0 several times. Which structure pays, and how does the price change as the list grows?</li>
              <li>Now always insert at the end. Which structure pays now?</li>
              <li>Append until the array is full. What happens at the next insert, and what is the new capacity?</li>
              <li>Reset, then append eleven items. Add up all the items copied because the array was full, and compare with the number of items.</li>
              <li>In the second view, add the numbers up to 6 and then empty both. In what order do they come out of each?</li>
            </ul>
          </>
        ),
        Component: ListsLab,
      },
      quiz: [
        {
          q: "Why can an array reach item number i in constant time?",
          choices: [
            "Because it keeps its items sorted",
            "Because the address of the item can be calculated from i",
            "Because every item stores a pointer to each of the other items",
            "Because arrays are always small",
          ],
          answer: 1,
          explain: "The items lie side by side, so address = start + i × item size. No searching is needed.",
        },
        {
          q: "An array holds 1,000 items. A new item is inserted at the very front. How many existing items must be moved?",
          choices: ["None", "1", "500", "1,000"],
          answer: 3,
          explain: "Every existing item has to move one cell along to make room at index 0.",
        },
        {
          q: "What does a node of a linked list contain?",
          choices: [
            "An item and the address of the next node",
            "An item and its index",
            "Only the address of the next node",
            "All items of the list from that position on",
          ],
          answer: 0,
          explain: "Value plus pointer. The index is not stored anywhere, which is why finding the i-th node means walking.",
        },
        {
          q: "The numbers 1, 2, 3 are pushed onto a stack in this order and then all popped. In what order do they come out?",
          choices: ["1, 2, 3", "2, 1, 3", "3, 2, 1", "3, 1, 2"],
          answer: 2,
          explain: "Last in, first out: 3 was pushed last and is popped first.",
        },
        {
          q: "A full dynamic array doubles its capacity when one more item is appended. What does “amortised O(1)” say about appending?",
          choices: [
            "Every single append takes the same short time",
            "Averaged over many appends the cost per append is constant, although a few are expensive",
            "Appending costs O(n) on average",
            "The array never has to copy its items",
          ],
          answer: 1,
          explain: "The rare O(n) copies are spread over the many cheap appends between them; the average stays constant.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "hash-tables",
      unitId: "u3",
      title: "Hash Tables",
      subtitle:
        "Turning a key straight into an address: hash functions, collisions, the load factor, and why “constant time” comes with small print.",
      buildsOn: ["arrays-and-lists"],
      Theory: () => (
        <>
          <h2>Looking things up by name</h2>
          <p>
            Very often a program wants to store values under a <strong>key</strong> and find them
            again by that key: a phone number under a name, a price under an article number, the
            meaning of a word under the word. A structure that does this is called a dictionary or
            map. With an unsorted list a lookup costs O(n), with a sorted array and binary search
            O(log n). A <strong>hash table</strong> does it, on average, in O(1): the time does not
            grow with the number of entries.
          </p>

          <h2>The idea: calculate the address</h2>
          <p>
            An array finds item i at once because the address follows from i. A hash table plays the
            same trick with keys that are not numbers. A <strong>hash function</strong> turns any key
            into a number, which looks arbitrary but is always the same for the same key. That
            number, reduced to the range of the table, is the index of the slot where the entry is
            stored:
          </p>
          <div className="formula">
            index = hash(key) mod m
            <span className="note">m is the number of slots in the table</span>
          </div>
          <p>
            To look a key up later, compute the same hash and go straight to that slot. No searching,
            no comparing with other keys along the way.
          </p>

          <h2>Collisions are unavoidable</h2>
          <p>
            There are far more possible keys than slots, so two different keys will sometimes get the
            same index. That is a <strong>collision</strong>, and it happens much sooner than
            intuition suggests. In a group of only 23 people the chance that two share a birthday is
            already above one half, although there are 365 &ldquo;slots&rdquo;. A hash table must
            therefore have a plan. There are two common ones:
          </p>
          <ul>
            <li>
              <strong>Chaining</strong>: each slot holds a short list of all the entries that landed
              there. A lookup goes to the slot and searches that list.
            </li>
            <li>
              <strong>Open addressing</strong>, in its simplest form <strong>linear probing</strong>:
              if the slot is taken, try the next one, and the next, until a free one is found. A
              lookup follows the same trail.
            </li>
          </ul>

          <h2>What makes a good hash function</h2>
          <p>
            A hash function must be fast, must always give the same result for the same key, and
            should spread the keys evenly over the slots. The last point is where poor functions
            fail. &ldquo;Length of the word&rdquo; is a valid hash function, but most words have
            between three and eight letters, so nearly everything piles up in a few slots.
            &ldquo;Sum of the character codes&rdquo; is better, yet it gives the same value to all
            words made of the same letters, such as <em>lemon</em> and <em>melon</em>. A function
            that multiplies the running value by a number such as 31 before adding each character
            makes the position of every letter count.
          </p>

          <h2>The load factor</h2>
          <p>
            How well a table performs depends on how full it is. The <strong>load factor</strong> is
          </p>
          <div className="formula">
            α = n / m
            <span className="note">n entries stored in m slots</span>
          </div>
          <p>
            With chaining and a good hash function, a successful lookup examines about 1 + α/2
            entries on average: 1.25 at α = 0.5. With linear probing the full slots clump together
            into long runs, and the cost rises steeply as the table fills: about 1.5 at α = 0.5, but
            5.5 at α = 0.9. Real hash tables therefore watch their load factor. When it passes a
            threshold, often around 0.7, they create a table twice the size and re-insert every
            entry: <strong>rehashing</strong>, expensive once, and amortised over many insertions
            just like the doubling of a dynamic array.
          </p>

          <div className="callout warn">
            <span className="co-title">The small print on O(1)</span>
            <p>
              &ldquo;Hash tables are O(1)&rdquo; is a statement about the <strong>average</strong>,
              and it assumes a hash function that spreads the keys well. In the worst case every key
              lands in the same slot and a lookup degenerates into a linear search: O(n). With a bad
              hash function, or with keys chosen on purpose to collide, that worst case is real.
            </p>
          </div>

          <h2>What a hash table cannot do</h2>
          <p>
            The hash function scatters the keys deliberately, so the order of the entries in the
            table means nothing. Questions about order (the smallest key, all keys between
            &ldquo;A&rdquo; and &ldquo;F&rdquo;, the entries in alphabetical order) cannot be answered
            without looking at everything. For those, a sorted array or a search tree is the right
            structure; the advanced part of this course begins with trees.
          </p>
        </>
      ),
      lab: {
        title: "Fill a Hash Table",
        intro: (
          <>
            <p>
              Twelve words are inserted one per step into a real hash table. The panel on the right
              shows the calculation for the last key: its hash value, the remainder that gives its
              home slot, and whether that slot was free. You choose the table size, one of three hash
              functions and how collisions are handled, and can add a key of your own.
            </p>
            <ul>
              <li>Use &ldquo;length of the key&rdquo; with 7 slots. How many slots stay empty, and how long is the longest chain?</li>
              <li>Switch to the sum of the character codes and add &ldquo;mit&rdquo; as a key of your own. Where does it land compared with &ldquo;tim&rdquo;, whatever the table size, and why? Then try the polynomial function.</li>
              <li>Compare the polynomial function at sizes 8 and 7, and 16 and 13. Does the size change the number of collisions much?</li>
              <li>Choose linear probing with 13 slots and insert all twelve keys. Watch the readout &ldquo;entries examined per lookup&rdquo; as the load factor rises. Then try 16 slots.</li>
              <li>With probing and 11 slots, what happens to the twelfth key?</li>
            </ul>
          </>
        ),
        Component: HashLab,
      },
      quiz: [
        {
          q: "What does a hash function do in a hash table?",
          choices: [
            "It sorts the keys so that binary search can be used on the table",
            "It encrypts the keys so that nobody can read them",
            "It turns a key into a number from which the slot is calculated",
            "It counts how many keys the table holds",
          ],
          answer: 2,
          explain: "Key → number → index. The same key always gives the same number, so the entry can be found again directly.",
        },
        {
          q: "What is a collision?",
          choices: [
            "Two different keys are sent to the same slot",
            "The same key is inserted twice",
            "The table has more slots than keys",
            "The hash function gives two different results for one key",
          ],
          answer: 0,
          explain: "Different keys, same index. With more possible keys than slots this cannot be avoided, only handled.",
        },
        {
          q: "A table with 200 slots holds 150 entries. What is its load factor?",
          choices: ["1.33", "50", "0.25", "0.75"],
          answer: 3,
          explain: "α = n / m = 150 / 200 = 0.75.",
        },
        {
          q: "Which statement about the speed of a lookup in a hash table is correct?",
          choices: [
            "It is O(1) in every case",
            "It is O(1) on average with a good hash function, and O(n) in the worst case",
            "It is O(log n), like binary search",
            "It is O(n) on average",
          ],
          answer: 1,
          explain: "Constant time is the average under good spreading. If all keys collide, the lookup becomes a linear search.",
        },
        {
          q: "For which task is a hash table a poor choice?",
          choices: [
            "Checking whether one particular user name has already been taken or not",
            "Counting how often each word occurs in a text",
            "Listing all entries with keys between two given values, in order",
            "Looking up the price for an article number",
          ],
          answer: 2,
          explain: "A hash table scatters its keys; it has no useful order. Range and order questions need a sorted structure.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "card-sort-race",
      unitId: "u3",
      title: "Capstone: The Card-Sort Race",
      subtitle:
        "Sort real playing cards by three methods, count every comparison, and see with your own hands how n² and n log n pull apart.",
      buildsOn: ["sorting", "big-o"],
      Theory: () => (
        <>
          <h2>The project</h2>
          <p>
            You have met five sorting methods on the screen and a notation for how their work grows.
            In this capstone you become the computer. With one deck of playing cards you sort 8, 16
            and 32 cards by three methods, count every comparison, and check whether your counts grow
            the way the theory says. Nothing but a deck of cards, paper and a pencil is needed; a
            stopwatch and a second person to keep the tally are useful.
          </p>

          <h2>The rules of the machine</h2>
          <p>
            A computer cannot glance at a hand of cards and see the smallest one. It can look at two
            values at a time and say which is larger. To find out what the methods really cost, you
            must work under the same restriction:
          </p>
          <ul>
            <li>Lay the cards face down in a row. You may turn over <strong>two</strong> cards at a time, compare them, and turn them back.</li>
            <li>Every such look is one <strong>comparison</strong>. Make a tally mark for each one.</li>
            <li>Then you may swap or move cards as the method says. Moves are not counted here.</li>
          </ul>
          <p>
            Use one suit after another so that no two cards are equal: for 8 cards the ace to 8 of
            one suit; for 16 cards add the ace to 8 of a second suit and agree that the second suit
            ranks above the first; for 32 cards use ace to 8 of all four suits, with a fixed order of
            the suits. Shuffle well before every run.
          </p>

          <h2>The three methods, for cards</h2>
          <p>
            <strong>Selection sort.</strong> Put a coin on the first card as &ldquo;smallest so
            far&rdquo;. Compare it with each of the other cards in turn; whenever the other card is
            smaller, move the coin to it. At the end of the row, swap the coin&rsquo;s card with the
            first card. Repeat for the rest of the row, starting at the second card, and so on.
          </p>
          <p>
            <strong>Insertion sort.</strong> The first card is a sorted row of length 1. Take the next
            card and compare it with its left neighbour. If it is smaller, swap the two and compare
            again with the new left neighbour. Stop as soon as it is not smaller, or it has reached
            the front. Then take the next card.
          </p>
          <p>
            <strong>Merge sort.</strong> Treat each card as a sorted pile of one. Merge the piles in
            pairs: compare the two top cards (the smallest of each pile), move the smaller to the new
            pile, and repeat until one pile is empty; then add the rest without comparing. 8 piles of
            one become 4 piles of two, then 2 piles of four, then one pile of eight.
          </p>

          <h2>What to expect</h2>
          <table>
            <thead>
              <tr><th>Cards</th><th>Selection sort (always)</th><th>Insertion sort (about)</th><th>Merge sort (about)</th></tr>
            </thead>
            <tbody>
              <tr><td>8</td><td>28</td><td>19</td><td>16</td></tr>
              <tr><td>16</td><td>120</td><td>73</td><td>46</td></tr>
              <tr><td>32</td><td>496</td><td>276</td><td>121</td></tr>
            </tbody>
          </table>
          <p>
            Selection sort&rsquo;s numbers are exact: n(n − 1)/2. The others depend on the shuffle;
            the table gives averages over many shuffles, and a single run may easily differ by a
            fifth. What should show clearly is the <em>growth</em>. For the two quadratic methods the
            count roughly quadruples from 16 to 32 cards. For merge sort it grows only by a factor of
            about 2.6.
          </p>
          <div className="callout note">
            <span className="co-title">If the count is off</span>
            <p>
              If your selection-sort count is not exactly 28 for 8 cards, a comparison was missed or
              counted twice. That is the point of having an exact number: it tests the counting
              before you trust the other results. Real experiments use the same trick.
            </p>
          </div>

          <h2>Time is a different measurement</h2>
          <p>
            If you also stop the time, you will probably find that merge sort is not as far ahead in
            seconds as it is in comparisons, and may even lose with 8 cards: handling piles takes
            longer than swapping neighbours. That is the constant factor that big-O leaves out. Your
            hands are a machine on which moving is expensive. Note it; it is a real result.
          </p>
        </>
      ),
      lab: {
        title: "Tally Sheet",
        intro: (
          <>
            <p>
              Enter the comparisons you counted for each method and deck size. The chart plots your
              counts as dots and, as dashed lines, the mean of 200 shuffled runs of this
              course&rsquo;s own implementations of the same three methods. The readouts give the
              factor by which each of your counts grew from 16 to 32 cards. Switch the tally to
              seconds to record times as well.
            </p>
          </>
        ),
        Component: CardRaceLab,
      },
      checklist: [
        { id: "csr-deck", text: "Prepared the cards: 8, 16 and 32 cards with no two equal, and a fixed order of the suits written down." },
        { id: "csr-rules", text: "Practised the rule “turn over only two cards at a time” with 8 cards until counting comparisons felt reliable." },
        { id: "csr-selection", text: "Sorted 8, 16 and 32 shuffled cards by selection sort and counted the comparisons each time." },
        { id: "csr-check", text: "Checked the selection-sort counts against n(n − 1)/2 = 28, 120 and 496, and recounted where they differed." },
        { id: "csr-insertion", text: "Sorted 8, 16 and 32 shuffled cards by insertion sort and counted the comparisons." },
        { id: "csr-merge", text: "Sorted 8, 16 and 32 shuffled cards by merge sort and counted the comparisons." },
        { id: "csr-tally", text: "Entered all nine counts in the tally sheet and compared them with the dashed lines." },
        { id: "csr-growth", text: "Worked out by what factor each method's count grew from 16 to 32 cards, and matched each factor to n² or n log n." },
        { id: "csr-special", text: "Ran insertion sort once on 16 cards that were already sorted and once on 16 in reverse order, and explained the two counts." },
        { id: "csr-time", text: "Timed at least one method at all three sizes and wrote down why seconds and comparisons do not tell quite the same story." },
      ],
    },
  ],
};

import type { UnitModule } from "./types";
import { EditLab, GridLab, TreeLab } from "@/kernel/components/labs/labs-unit4";

export const unit4: UnitModule = {
  unit: {
    id: "u4",
    num: 4,
    title: "Trees, Graphs and Clever Tables",
    blurb:
      "Data with branches and with connections. Keep a search tree in balance, find the cheapest route through a map with four different searches, and turn an impossibly slow recursion into a small table.",
    track: "advanced",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "trees",
      unitId: "u4",
      title: "Trees",
      subtitle:
        "Binary search trees: sorted data that can still grow, why their shape decides everything, how rotations keep them balanced, and four ways to visit every node.",
      buildsOn: ["arrays-and-lists", "functions-and-the-stack"],
      Theory: () => (
        <>
          <h2>Data with branches</h2>
          <p>
            A <strong>tree</strong> is made of <strong>nodes</strong> joined by links. One node, the
            <strong> root</strong>, is at the top (computer scientists draw trees upside down). Each
            node may have <strong>children</strong> below it, and each node except the root has
            exactly one <strong>parent</strong>. A node without children is a <strong>leaf</strong>.
            The folders on a disk form a tree; so do the elements of a web page and the calls of a
            recursive function.
          </p>
          <p>
            In a <strong>binary tree</strong> every node has at most two children, a left and a right
            one. The <strong>height</strong> of a tree is the number of levels from the root down to
            the deepest leaf.
          </p>

          <h2>The binary search tree</h2>
          <p>
            A <strong>binary search tree</strong> (BST) keeps its keys in order by one rule, which
            holds at every node:
          </p>
          <div className="formula">
            everything in the left subtree &lt; the node&rsquo;s key &lt; everything in the right subtree
          </div>
          <p>
            Looking for a key is then binary search in the shape of a tree. Start at the root. If the
            key you want is smaller, go left; if larger, go right; if equal, you have found it. If
            you fall off the bottom, the key is not there. Inserting works the same way: walk down
            as if searching, and attach the new key as a leaf at the place where you fall off.
          </p>
          <p>
            This solves the problem the sorted array had. A sorted array can be searched in
            O(log n), but inserting costs O(n) because of the shifting. A linked list inserts in
            O(1) but cannot be searched quickly. A search tree does both in a time proportional to
            its height.
          </p>

          <h2>The shape decides</h2>
          <p>
            And the height depends on the order in which the keys arrived. A tree with n nodes can be
            as low as ⌊log₂ n⌋ + 1 levels: 1,000,000 keys in 20 levels. But insert the keys in
            sorted order, 5, 10, 15, 20, …, and every new key is larger than all before it and goes
            to the right of the last one. The result is a single long branch of height n. It is a
            linked list drawn at an angle, and searching it is O(n).
          </p>
          <div className="callout warn">
            <span className="co-title">The worst case is an ordinary case</span>
            <p>
              Data that arrives already sorted is not rare bad luck. Names from an alphabetical
              file, timestamps, rising invoice numbers: it is among the most common inputs there
              are. A plain binary search tree is O(log n) only on average, for keys in random order.
            </p>
          </div>

          <h2>Balanced trees</h2>
          <p>
            A <strong>self-balancing</strong> tree repairs its shape after every insertion. The
            oldest kind, the <strong>AVL tree</strong> (published in 1962 by Adelson-Velsky and
            Landis), keeps this rule: at every node, the heights of the left and the right subtree
            differ by at most one. When an insertion breaks the rule, the tree is put right by one
            or two <strong>rotations</strong>. A rotation lifts a child into its parent&rsquo;s place
            and hands one subtree across, changing only a few pointers and never disturbing the
            left–right order of the keys.
          </p>
          <p>
            With this rule the height can never exceed about 1.44 · log₂ n, so searching, inserting
            and deleting are O(log n) in the <em>worst</em> case, whatever the order of the input.
            Other balanced trees work by different rules to the same end: red-black trees inside
            many programming languages&rsquo; sorted maps, B-trees with hundreds of children per
            node inside databases and file systems.
          </p>

          <h2>Visiting every node</h2>
          <p>
            A <strong>traversal</strong> visits every node once. Because a tree is made of smaller
            trees, the natural way to write one is recursive, and the three classic orders differ
            only in when the node itself is dealt with:
          </p>
          <ul>
            <li><strong>In-order</strong>: left subtree, then the node, then the right subtree. On a search tree this gives the keys in sorted order.</li>
            <li><strong>Pre-order</strong>: the node first, then left, then right. Useful for copying a tree: parents come before their children.</li>
            <li><strong>Post-order</strong>: left, right, and the node last. Useful when children must be finished first, as when working out the size of a folder.</li>
          </ul>
          <p>
            A fourth order, <strong>level by level</strong> from the top, is not recursive. It uses a
            queue: take a node from the front, put its children at the back. You will meet the same
            idea again in the next lesson under the name breadth-first search.
          </p>
        </>
      ),
      lab: {
        title: "Grow a Search Tree",
        intro: (
          <>
            <p>
              Insert keys one at a time and watch where each one goes. The tree is a real binary
              search tree; with the switch on it is a real AVL tree that rotates after every insert.
              The amber nodes are those compared when looking for the key on the slider. The stepper
              walks through the tree in the chosen order.
            </p>
            <ul>
              <li>Empty the tree and insert 50, 30, 70, 20, 40 by hand. Predict the place of each before you press the button.</li>
              <li>Press &ldquo;Insert 5, 10, 15 … in order&rdquo; without rebalancing. What is the height, and how many comparisons does an average lookup take?</li>
              <li>Now switch rebalancing on for the same keys. Compare height, average comparisons and the number of rotations.</li>
              <li>Insert the same keys shuffled, several times, without rebalancing. How close does chance get to the smallest possible height?</li>
              <li>Step through an in-order traversal of any tree. What do you notice about the sequence? Then predict the first five nodes of a pre-order traversal.</li>
            </ul>
          </>
        ),
        Component: TreeLab,
      },
      quiz: [
        {
          q: "Which rule defines a binary search tree?",
          choices: [
            "At every node, all keys in the left subtree are smaller and all keys in the right subtree are larger",
            "Every node has exactly two children",
            "The root holds the smallest key",
            "All leaves are on the same level",
          ],
          answer: 0,
          explain: "The ordering rule at every node is what makes searching by going left or right correct.",
        },
        {
          q: "The keys 1, 2, 3, …, 100 are inserted in this order into a binary search tree without balancing. What is its height?",
          choices: ["7", "50", "100", "10"],
          answer: 2,
          explain: "Each key is larger than all earlier ones and becomes the right child of the previous key: one branch of 100 levels.",
        },
        {
          q: "What does a rotation in a balanced tree do?",
          choices: [
            "It sorts the keys again from scratch",
            "It deletes the deepest leaf",
            "It swaps the left and right subtree of the root",
            "It changes a few links so that the tree gets lower while the order of the keys stays valid",
          ],
          answer: 3,
          explain: "A rotation is a local rearrangement of pointers. The left–right order of all keys is preserved.",
        },
        {
          q: "Which traversal of a binary search tree gives the keys in sorted order?",
          choices: ["Pre-order", "In-order", "Post-order", "Level by level"],
          answer: 1,
          explain: "Left subtree (all smaller), then the node, then the right subtree (all larger): in-order.",
        },
        {
          q: "A balanced search tree holds one million keys. About how many comparisons does a lookup need at most?",
          choices: ["About 1,000", "About half a million", "About 20 to 30", "Exactly 2"],
          answer: 2,
          explain: "The height is close to log₂ of a million, which is about 20; an AVL tree is at most about 1.44 times higher.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "graphs-and-paths",
      unitId: "u4",
      title: "Graphs and Shortest Paths",
      subtitle:
        "Things and the connections between them: breadth-first and depth-first search, Dijkstra's algorithm for weighted routes, and how A* uses an estimate to search less.",
      buildsOn: ["trees"],
      seeAlso: [
        { course: "servo", slug: "path-planning", label: { en: "Servo: Path Planning: A* and the Inflated Map", de: "Servo: Pfadplanung: A* und die aufgeblähte Karte" } },
      ],
      Theory: () => (
        <>
          <h2>Nodes and edges</h2>
          <p>
            A <strong>graph</strong> consists of <strong>nodes</strong> (also called vertices) and
            <strong> edges</strong> that join pairs of nodes. Towns and roads, people and
            friendships, web pages and links, the squares of a game board and the moves between
            them: whenever the question is &ldquo;what is connected to what&rdquo;, the data is a
            graph. A tree is a special graph with no closed loops. An edge may have a
            <strong> weight</strong>: a length, a time, a price. A <strong>path</strong> is a
            sequence of edges leading from one node to another.
          </p>
          <p>
            In the computer a graph is usually stored as an <strong>adjacency list</strong>: for
            every node, the list of its neighbours. The lab uses a grid of squares in which each
            square is a node joined to its up to four neighbours.
          </p>

          <h2>Two ways to explore</h2>
          <p>
            To find out what can be reached from a starting node, a program must visit nodes
            systematically and remember which it has already seen, or it will go round in circles
            for ever. There are two basic orders, and the only difference between them is the data
            structure that holds the nodes still waiting to be visited.
          </p>
          <ul>
            <li>
              <strong>Breadth-first search</strong> (BFS) keeps them in a <em>queue</em>. It visits
              all nodes one step from the start, then all nodes two steps away, and so on, like a
              ripple spreading in water. The first time it reaches a node, it has found a route
              there with the fewest possible edges.
            </li>
            <li>
              <strong>Depth-first search</strong> (DFS) keeps them in a <em>stack</em>, or simply uses
              recursion. It follows one route as far as it will go and turns back only at a dead
              end. It finds <em>a</em> route if there is one, but usually not a short one. It is the
              right tool for other questions: is there a loop, which parts hang together, in what
              order must tasks be done.
            </li>
          </ul>
          <p>Both visit every node and every edge at most once: O(V + E) for V nodes and E edges.</p>

          <h2>When steps cost different amounts</h2>
          <p>
            Fewest edges is not the same as cheapest. A route over three motorway sections can be
            faster than one over two mountain tracks. For weighted graphs the classic method is
            <strong> Dijkstra&rsquo;s algorithm</strong>, published by Edsger Dijkstra in 1959:
          </p>
          <ol>
            <li>Give the start the distance 0 and every other node the distance &ldquo;unknown&rdquo; (infinite).</li>
            <li>Among the nodes not yet finished, take the one with the smallest distance. Its distance is now final.</li>
            <li>For each of its neighbours, check whether going through this node gives a shorter distance than the neighbour has so far. If so, write the smaller value down and remember which node it came from.</li>
            <li>Repeat from step 2 until the goal is finished.</li>
          </ol>
          <p>
            Step 2 is the heart of it. The nearest unfinished node cannot be reached more cheaply by
            a detour through nodes that are farther away, <em>provided no edge has a negative
            weight</em>. With negative weights the argument fails and other methods are needed.
            &ldquo;Take the smallest&rdquo; is done with a priority queue, usually a heap, which
            gives a running time of O((V + E) · log V).
          </p>

          <h2>A*: searching with a sense of direction</h2>
          <p>
            Dijkstra&rsquo;s algorithm spreads out evenly in all directions, including directly away
            from the goal. If something is known about where the goal lies, that is wasted effort.
            <strong> A*</strong> (&ldquo;A star&rdquo;, published in 1968 by Hart, Nilsson and
            Raphael) orders the waiting nodes not by the distance g covered so far, but by
          </p>
          <div className="formula">
            f = g + h
            <span className="note">g: cost from the start to this node · h: estimated cost from here to the goal</span>
          </div>
          <p>
            The estimate h is called a <strong>heuristic</strong>. On a grid with moves in four
            directions, a natural choice is the <strong>Manhattan distance</strong>: the number of
            columns plus the number of rows still to go, ignoring every obstacle.
          </p>
          <div className="callout note">
            <span className="co-title">The condition that keeps A* honest</span>
            <p>
              A* is guaranteed to find a cheapest route if the heuristic never
              <em> overestimates</em> the true remaining cost. Such a heuristic is called
              <strong> admissible</strong>. The Manhattan distance is admissible as long as every
              step costs at least 1. With h = 0 everywhere, A* is exactly Dijkstra&rsquo;s algorithm.
              A heuristic that overestimates often makes the search faster still, but the route
              it returns may no longer be the best.
            </p>
          </div>
          <p>
            Route planners, robots and the characters in computer games all find their way with
            relatives of these four searches.
          </p>
        </>
      ),
      lab: {
        title: "Four Searches, One Map",
        intro: (
          <>
            <p>
              A grid with a start S and a goal G. Walls cannot be entered; entering a square of mud
              costs 5 instead of 1. Draw on the map with the pointer or a finger, or load a
              ready-made one. All four searches really run on the map as drawn; the stepper replays
              the order in which the chosen one finished its squares, and the table underneath
              compares all four.
            </p>
            <p>
              With the keyboard: move the focus onto the map, then the arrow keys move a white frame
              from square to square. Space or Enter builds a wall on the framed square or removes it,
              M changes the ground from free to mud to wall and back, E erases, S puts the start there
              and G the goal. The readout &ldquo;Cursor square&rdquo; says where the frame is and what
              lies there.
            </p>
            <ul>
              <li>On the open field, step through breadth-first search and then A*. Describe the two shapes. How many squares does each finish?</li>
              <li>On &ldquo;Wall with one gap&rdquo;, compare the route of depth-first search with the others. Is it a route? Is it a good one?</li>
              <li>Load &ldquo;Mud in the way&rdquo;. Breadth-first search and Dijkstra now disagree. Which route has fewer steps, which costs less, and why?</li>
              <li>Find a map on which A* finishes almost as many squares as Dijkstra. What makes the heuristic useless there?</li>
              <li>Wall the goal in completely. What does each search report, and how many squares did it need to be sure?</li>
            </ul>
          </>
        ),
        Component: GridLab,
      },
      quiz: [
        {
          q: "Which data structure holds the waiting nodes in breadth-first search?",
          choices: ["A stack", "A hash table", "A sorted array", "A queue"],
          answer: 3,
          explain: "First in, first out: nodes are visited in the order in which they were discovered, which gives the ripple pattern.",
        },
        {
          q: "All edges of a graph have the same weight. Which search is guaranteed to find a route with the fewest edges?",
          choices: [
            "Depth-first search",
            "Breadth-first search",
            "Neither; that needs Dijkstra's algorithm",
            "Whichever is started first",
          ],
          answer: 1,
          explain: "BFS reaches the nodes in order of their number of steps from the start, so the first route to the goal is a shortest one.",
        },
        {
          q: "For which graphs can Dijkstra's algorithm give wrong answers?",
          choices: [
            "Graphs with negative edge weights",
            "Graphs with more than a thousand nodes",
            "Graphs that contain loops",
            "Graphs in which all weights are equal",
          ],
          answer: 0,
          explain: "The algorithm treats the nearest unfinished node as final. A negative edge could later make it cheaper, which breaks that reasoning.",
        },
        {
          q: "What does A* add to Dijkstra's algorithm?",
          choices: [
            "It ignores the weights of the edges",
            "It searches from the goal and from the start at the same time and meets in the middle",
            "An estimate of the remaining cost to the goal, added to the cost so far",
            "It visits the nodes in random order",
          ],
          answer: 2,
          explain: "A* orders nodes by f = g + h. The estimate h pulls the search towards the goal.",
        },
        {
          q: "When is a heuristic for A* called admissible?",
          choices: [
            "When it is quick to compute",
            "When it never overestimates the true remaining cost",
            "When it is always exactly right",
            "When it never underestimates the true remaining cost",
          ],
          answer: 1,
          explain: "Never too high. Then A* cannot be lured away from a cheapest route, and its answer is optimal.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "dynamic-programming",
      unitId: "u4",
      title: "Dynamic Programming",
      subtitle:
        "When a recursion keeps solving the same subproblems, solve each one once and write it in a table. The edit distance between two words as a worked example.",
      buildsOn: ["functions-and-the-stack", "big-o"],
      Theory: () => (
        <>
          <h2>The same work, again and again</h2>
          <p>
            The plain recursive Fibonacci function made a quarter of a million calls for fib(25),
            although there are only 26 different values to compute, fib(0) to fib(25). The same
            small problems were being solved thousands of times. Problems with this property are
            said to have <strong>overlapping subproblems</strong>, and they are common: wherever a
            large problem is put together from the answers to smaller ones, and the same smaller
            ones are needed in many places.
          </p>
          <p>
            <strong>Dynamic programming</strong> is the cure: solve every subproblem exactly once and
            keep the answer. It can be done in two ways.
          </p>
          <ul>
            <li><strong>Top-down (memoisation)</strong>: keep the recursive function, but let it look in a table first. If the answer is there, return it; if not, compute it and write it down.</li>
            <li><strong>Bottom-up (tabulation)</strong>: drop the recursion. Fill in the table in an order in which everything a cell needs is already there, starting from the smallest subproblems.</li>
          </ul>
          <p>
            The name, by the way, describes nothing. The mathematician Richard Bellman chose it in
            the 1950s, by his own account partly because it sounded impressive; &ldquo;programming&rdquo;
            meant planning, not writing code.
          </p>

          <h2>A real problem: how different are two words?</h2>
          <p>
            A spelling checker has to decide which dictionary word is closest to what was typed. A
            common measure is the <strong>edit distance</strong> (Levenshtein distance, after
            Vladimir Levenshtein, 1965): the smallest number of single-letter edits that turn one
            word into the other. Three edits are allowed: <strong>insert</strong> a letter,
            <strong> delete</strong> a letter, <strong>replace</strong> a letter by another. From
            &ldquo;kitten&rdquo; to &ldquo;sitting&rdquo; it is 3: replace k by s, replace e by i,
            insert g.
          </p>

          <h2>Finding the recurrence</h2>
          <p>
            Let d(i, j) be the edit distance between the first i letters of word A and the first j
            letters of word B. Look at the last letters of these two pieces. Whatever the best
            sequence of edits is, it ends in one of three ways:
          </p>
          <ul>
            <li>the last letter of A&rsquo;s piece is <strong>deleted</strong>: cost d(i − 1, j) + 1;</li>
            <li>the last letter of B&rsquo;s piece is <strong>inserted</strong>: cost d(i, j − 1) + 1;</li>
            <li>the two last letters are <strong>matched up</strong>: cost d(i − 1, j − 1), plus 1 if they differ (a replacement) and plus 0 if they are the same.</li>
          </ul>
          <div className="formula">
            d(i, j) = the smallest of these three
            <span className="note">with d(i, 0) = i and d(0, j) = j: emptying or building a piece costs one edit per letter</span>
          </div>
          <p>
            This works because of a property called <strong>optimal substructure</strong>: the best
            solution of the whole problem contains best solutions of its subproblems. If the route
            to d(i, j) passes through d(i − 1, j), it must use a best way of getting there; a worse
            one could be swapped for a better one.
          </p>

          <h2>From recursion to a table</h2>
          <p>
            Written as a plain recursive function, each call makes three more. For two words of ten
            letters that is many millions of calls. But there are only 11 × 11 = 121 different pairs
            (i, j). So make a table with one row for each i and one column for each j, fill in row 0
            and column 0 directly, and then fill the rest row by row. Each cell needs only its
            neighbours above, to the left and diagonally above-left, and those are already there.
          </p>
          <p>
            The answer is in the bottom-right corner. The work is one constant-time step per cell:
            O(m · n) for words of lengths m and n, instead of exponential. That is the entire
            trick, and it is one of the most powerful in the subject.
          </p>

          <h2>Reading off the edits</h2>
          <p>
            The table holds more than the number. Start in the bottom-right corner and step back,
            each time to the neighbour the cell&rsquo;s value came from: diagonally (match or
            replace), up (delete) or left (insert). The steps, read in reverse, are a shortest
            sequence of edits, and they show how the two words line up against each other.
          </p>
          <div className="callout note">
            <span className="co-title">The same table elsewhere</span>
            <p>
              The comparison of two versions of a file (&ldquo;diff&rdquo;), the alignment of two DNA
              sequences in biology, and the shortest-path method for graphs with negative weights
              are all dynamic programming over a table of subproblems. Learning to see the
              subproblems is the skill; the table follows.
            </p>
          </div>
        </>
      ),
      lab: {
        title: "Fill the Edit Table",
        intro: (
          <>
            <p>
              Type two words of up to nine letters. The table is the real dynamic-programming table
              for them, revealed one cell per step. For the current cell the panel on the right shows
              the three candidates and which is smallest, and the sentence under the table spells the
              same step out in words. After the last cell the route is traced back and the two words
              are shown aligned.
            </p>
            <ul>
              <li>Before stepping, work out the first row of inner cells for &ldquo;kitten&rdquo; and &ldquo;sitting&rdquo; by hand, then check.</li>
              <li>Compare the readouts &ldquo;cells in the whole table&rdquo; and &ldquo;calls the plain recursion would make&rdquo;. Lengthen both words letter by letter and watch the two numbers.</li>
              <li>Try a word and the same word with one letter missing in the middle. Which edit does the alignment show?</li>
              <li>What is the edit distance between a word and its reverse, for example &ldquo;stressed&rdquo; and &ldquo;desserts&rdquo;? Can you say why it cannot be more than the length?</li>
              <li>Find two words of five letters with edit distance 5. What must be true of them?</li>
            </ul>
          </>
        ),
        Component: EditLab,
      },
      quiz: [
        {
          q: "Which property of a problem makes dynamic programming worthwhile?",
          choices: [
            "Its input is sorted",
            "It has no recursive description",
            "The same subproblems occur again and again",
            "It can only be solved approximately, never exactly",
          ],
          answer: 2,
          explain: "Overlapping subproblems: solving each once and storing the answer removes the repeated work.",
        },
        {
          q: "What is memoisation?",
          choices: [
            "Storing the result of each subproblem the first time it is computed, and reusing it afterwards",
            "Learning an algorithm by heart",
            "Replacing a table by a recursive function",
            "Sorting the subproblems by size",
          ],
          answer: 0,
          explain: "Top-down dynamic programming: the recursion stays, but each answer is computed only once.",
        },
        {
          q: "What is the edit distance between “cat” and “cart”?",
          choices: ["0", "2", "4", "1"],
          answer: 3,
          explain: "One insertion (the r) turns “cat” into “cart”.",
        },
        {
          q: "Two words have 8 and 6 letters. How many cells does the edit-distance table have, including row 0 and column 0?",
          choices: ["48", "63", "14", "56"],
          answer: 1,
          explain: "(8 + 1) × (6 + 1) = 63.",
        },
        {
          q: "In the edit-distance table, which cells does one inner cell depend on?",
          choices: [
            "All cells of the row above",
            "Only the single cell directly to its left in the same row",
            "Every cell filled in so far",
            "The cells above, to the left, and diagonally above-left",
          ],
          answer: 3,
          explain: "Delete (above), insert (left), match or replace (diagonal): three neighbours, so each cell costs constant time.",
        },
      ],
    },
  ],
};

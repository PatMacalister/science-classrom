import type { UnitModule } from "./types";
import { BaseRateLab, BinomialLab, CoinLab, GameLab, MontyLab } from "@/sigma/components/labs/labs-unit1";

export const unit1: UnitModule = {
  unit: {
    id: "u1",
    num: 1,
    title: "Chance",
    blurb:
      "Probability is the arithmetic of what happens in the long run. Flip ten thousand coins, find out why a positive test is not a diagnosis, change doors when the host offers, and work out what a game of chance is worth before you pay for it.",
  },
  lessons: [
    /* ================================================================ */
    {
      slug: "probability",
      unitId: "u1",
      title: "Probability",
      subtitle:
        "Outcomes and events, the long-run share of hits, the rules for “not”, “or” and “and”, and why a coin has no memory.",
      buildsOn: ["data-and-distributions"],
      seeAlso: [
        { course: "helix", slug: "mendel", label: { en: "Helix: Mendel: Traits Come in Units", de: "Helix: Mendel: Merkmale kommen als Einheiten" } },
        { course: "kernel", slug: "hash-tables", label: { en: "Kernel: Hash Tables", de: "Kernel: Hashtabellen" } },
      ],
      Theory: () => (
        <>
          <h2>A number between 0 and 1</h2>
          <p>
            Nobody can say how the next coin flip will land. Yet everybody can say that out of ten
            thousand flips roughly half will be heads. Single events are unpredictable, large numbers
            of them are remarkably regular, and <strong>probability</strong> is the language for that
            regularity.
          </p>
          <p>
            A random experiment has a set of possible <strong>outcomes</strong>, the
            <strong> sample space</strong>. For a die it is 1, 2, 3, 4, 5, 6. An <strong>event</strong> is
            any collection of outcomes: “an even number” is the event made of 2, 4 and 6. The
            probability of an event A, written P(A), is a number from 0 (never happens) to 1 (always
            happens). It is often given in per cent.
          </p>
          <p>
            If all outcomes are equally likely, counting is enough:
          </p>
          <div className="formula">
            P(A) = outcomes in A / all outcomes
            <span className="note">an even number on a die: 3 / 6 = 0.5</span>
          </div>
          <p>
            “Equally likely” is an assumption about the die, and it has to be earned. Two dice give
            eleven possible sums from 2 to 12, but those are far from equally likely: there is one way
            to roll a 2 and six ways to roll a 7. Count the 36 equally likely pairs, not the sums.
          </p>

          <h2>The long run</h2>
          <p>
            What does P = 1/6 claim about a real die? Not that six rolls contain exactly one six. The
            claim is about the share of sixes in a long series: it settles ever closer to 1/6 as the
            series grows. This is the <strong>law of large numbers</strong>, first proved by the Swiss
            mathematician Jacob Bernoulli; it was published in 1713, after his death.
          </p>
          <p>
            The law is a statement about the <em>share</em>, not the <em>count</em>. After 10,000
            flips the share of heads is typically within one percentage point of 50 %, yet the number
            of heads is typically some fifty away from 5,000. The gap in the count grows, only more
            slowly than the number of flips, so the share shrinks.
          </p>
          <div className="callout warn">
            <span className="co-title">The coin has no memory</span>
            <p>
              After four heads in a row, tails is not “due”. The coin is the same coin, and the fifth
              flip is heads with probability one half. The law of large numbers works by swamping an
              early surplus with a flood of later flips, not by compensating for it. Believing in
              compensation is called the gambler’s fallacy.
            </p>
          </div>

          <h2>Three rules</h2>
          <p>
            <strong>Not.</strong> An event either happens or it does not, so
          </p>
          <div className="formula">P(not A) = 1 − P(A)</div>
          <p>
            This is the most useful trick in probability. “At least one six in four rolls” is hard to
            count directly, but its opposite is “no six four times in a row”.
          </p>
          <p>
            <strong>Or.</strong> If A and B cannot both happen (they are mutually exclusive), the
            probabilities add. If they can overlap, the overlap would be counted twice and has to be
            removed once:
          </p>
          <div className="formula">P(A or B) = P(A) + P(B) − P(A and B)</div>
          <p>
            <strong>And.</strong> Two events are <strong>independent</strong> if knowing that one
            happened tells you nothing about the other, as with two separate rolls. Then
          </p>
          <div className="formula">
            P(A and B) = P(A) · P(B)
            <span className="note">only for independent events</span>
          </div>
          <p>
            So four rolls without a six have probability (5/6)⁴ ≈ 0.482, and at least one six has
            1 − 0.482 = 0.518: slightly better than even. What to do when events are not independent
            is the subject of the next lesson.
          </p>

          <h2>Where probabilities come from</h2>
          <p>
            Sometimes from symmetry (a fair die), sometimes from long records (the share of rainy
            days in June), and sometimes they are a considered degree of belief (the chance that a
            bridge holds). The rules above are the same in all three cases. How genetics uses the
            counting rule is shown in the Helix lesson on Mendel, and a famous surprise of counting,
            the birthday problem, appears in the Kernel lesson on hash tables.
          </p>
        </>
      ),
      lab: {
        title: "Ten Thousand Flips",
        intro: (
          <>
            <p>
              A simulated coin or die is thrown up to 10,000 times. The curve follows the share of
              hits so far; the dashed band marks where, at any given
              number of throws, about 95 of 100 such runs lie. The horizontal
              scale is stretched so that the first ten throws get as much room as the last nine
              thousand.
            </p>
            <ul>
              <li>Start with 10 flips and draw several new runs. How far from 0.5 can the share be?</li>
              <li>Go up to 10,000. What happens to the gap in the share, and what to the gap in the count?</li>
              <li>Find the readout for what followed four heads in a row. Is tails “due”?</li>
              <li>Switch to two dice. What is the longest streak of sevens you can find in 10,000 rolls?</li>
            </ul>
          </>
        ),
        Component: CoinLab,
      },
      quiz: [
        {
          q: "Two fair dice are rolled. What is the probability that the sum is 7?",
          choices: ["1/11", "1/12", "1/6", "1/7"],
          answer: 2,
          explain: "Six of the 36 equally likely pairs give 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1). 6/36 = 1/6.",
        },
        {
          q: "A fair coin has landed heads five times in a row. What is the probability of heads on the next flip?",
          choices: ["1/2", "Less than 1/2, because tails is due", "More than 1/2, because the coin is on a streak", "1/64"],
          answer: 0,
          explain: "Flips are independent. The coin does not know its history.",
        },
        {
          q: "What does the law of large numbers say?",
          choices: [
            "After many trials the numbers of heads and tails become exactly equal",
            "A long streak makes the opposite outcome more likely",
            "Rare events never happen in long series",
            "The share of hits approaches the probability as trials increase",
          ],
          answer: 3,
          explain: "It concerns the share. The difference in counts typically even grows, only more slowly than the number of trials.",
        },
        {
          q: "The probability of rain tomorrow is 0.3. What is the probability that it stays dry?",
          choices: ["0.3", "0.7", "0.5", "1.3"],
          answer: 1,
          explain: "The complement rule: 1 − 0.3 = 0.7.",
        },
        {
          q: "When may P(A and B) be computed as P(A) · P(B)?",
          choices: [
            "Always",
            "When A and B cannot both happen",
            "When A and B are independent",
            "When A and B have the same probability",
          ],
          answer: 2,
          explain: "The simple product needs independence. Events that cannot both happen have P(A and B) = 0.",
        },
      ],
      problems: [
        {
          prompt: "A fair die is rolled once. What is the probability of a number greater than 4? Give a decimal.",
          answer: 0.3333,
          unit: "",
          tolerancePct: 2,
          hint: "Which outcomes are greater than 4?",
          explain: "5 and 6: two of six outcomes, 2/6 ≈ 0.333.",
        },
        {
          prompt: "A fair coin is flipped three times. What is the probability of at least one head?",
          answer: 0.875,
          unit: "",
          hint: "Compute the opposite first: no head at all.",
          explain: "P(three tails) = 0.5³ = 0.125, so P(at least one head) = 1 − 0.125 = 0.875.",
        },
        {
          prompt: "In a class 60 % play an instrument, 50 % play a sport, and 30 % do both. What is the probability that a randomly chosen pupil does at least one of the two?",
          answer: 0.8,
          unit: "",
          hint: "Addition rule: subtract the overlap once.",
          explain: "0.6 + 0.5 − 0.3 = 0.8.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "conditional-probability",
      unitId: "u1",
      title: "Conditional Probability",
      subtitle:
        "How a probability changes when you learn something, why a positive test is not a diagnosis, and why you should switch doors.",
      buildsOn: ["probability"],
      seeAlso: [
        { course: "nimbus", slug: "reading-forecasts", label: { en: "Nimbus: Reading and Scoring Forecasts", de: "Nimbus: Vorhersagen lesen und bewerten" } },
      ],
      Theory: () => (
        <>
          <h2>Probability given what you know</h2>
          <p>
            Draw a card from a deck of 52. The probability that it is a king is 4/52. Now someone
            tells you the card is a face card (jack, queen or king). There are twelve of those, four
            of them kings, so the probability is now 4/12. Nothing happened to the card. Your
            information changed, and with it the set of cases that are still possible.
          </p>
          <p>
            This is a <strong>conditional probability</strong>, written P(A | B) and read “the
            probability of A given B”:
          </p>
          <div className="formula">
            P(A | B) = P(A and B) / P(B)
            <span className="note">among the cases where B holds, the share where A holds too</span>
          </div>
          <p>
            Turned around, it gives the general multiplication rule, valid for any two events:
            P(A and B) = P(B) · P(A | B). Independence is the special case in which the condition
            makes no difference, P(A | B) = P(A).
          </p>

          <h2>The two directions are different</h2>
          <p>
            P(A | B) and P(B | A) are different numbers, and confusing them is the most common error
            in everyday reasoning about chance. Nearly every professional basketball player is tall;
            hardly any tall person is a professional basketball player. The first is
            P(tall | player), the second P(player | tall).
          </p>

          <h2>A positive test</h2>
          <p>
            A test for an illness is described by two numbers. Its <strong>sensitivity</strong> is the
            share of sick people it flags: P(positive | sick). Its <strong>specificity</strong> is the
            share of healthy people it clears: P(negative | healthy). What a patient with a positive
            result wants to know is neither. It is P(sick | positive).
          </p>
          <p>
            Take an invented test with sensitivity 90 % and specificity 91 %, and an illness that 1 %
            of people have. Do not juggle percentages; count 1,000 people instead.
          </p>
          <table>
            <thead>
              <tr><th></th><th>Test positive</th><th>Test negative</th><th>Sum</th></tr>
            </thead>
            <tbody>
              <tr><td>Sick</td><td>9</td><td>1</td><td>10</td></tr>
              <tr><td>Healthy</td><td>89</td><td>901</td><td>990</td></tr>
              <tr><td>Sum</td><td>98</td><td>902</td><td>1,000</td></tr>
            </tbody>
          </table>
          <p>
            Of the 98 people with a positive result only 9 are sick: about 9 %. The test is good, and
            still most alarms are false, because the healthy are so many that even a small share of
            them outnumbers the sick. The share of sick people in the group tested, the
            <strong> base rate</strong>, matters as much as the quality of the test. If the same test
            is used on people of whom every fifth is sick, most positives are correct.
          </p>
          <div className="callout note">
            <span className="co-title">Count people, not per cent</span>
            <p>
              Almost every conditional-probability puzzle becomes easy when it is rewritten as counts
              of imagined people in a table like the one above. This is not a beginner’s crutch; it
              is how careful people avoid mistakes.
            </p>
          </div>

          <h2>Three doors</h2>
          <p>
            A game show: behind one of three doors is a car, behind the others goats. You choose a
            door. The host, who knows where the car is, opens one of the other two doors and always
            shows a goat. Then he offers you the chance to switch to the remaining closed door.
            Should you?
          </p>
          <p>
            Most people say it does not matter: two doors, so one half each. But your first choice
            was right with probability 1/3, and the host’s action does not change that, since he can
            always show a goat whatever you chose. In the other two thirds of all games the car is
            behind one of the other doors, and the host has just removed the wrong one of those for
            you. Switching wins with probability 2/3.
          </p>
          <p>
            The puzzle is named after Monty Hall, the host of an American television show, and became
            famous in 1990 through a magazine column by Marilyn vos Savant, whose correct answer drew
            thousands of letters of protest. The condition is essential: if the host opened a door at
            random and merely happened to show a goat, switching would not help.
          </p>
        </>
      ),
      lab: {
        title: "A Thousand People and a Test",
        intro: (
          <>
            <p>
              A thousand dots, one per person, sorted into the four cells of the table. Filled dots
              tested positive. Set how common the illness is and how good the test is; the readouts
              give the probability that a person with a positive test is really sick. All figures are
              invented.
            </p>
            <ul>
              <li>The lab starts with every fifth person sick. What share of the positive tests is correct?</li>
              <li>Now lower the share of sick people step by step to 1 % and then 0.1 %. Watch the same readout.</li>
              <li>At 1 %, which helps more: raising the sensitivity to 100 % or raising the specificity to 99 %?</li>
              <li>What does a negative test tell you in each of these settings?</li>
            </ul>
          </>
        ),
        Component: BaseRateLab,
      },
      extraLab: {
        title: "Three Doors",
        intro: (
          <>
            <p>
              The door game played many times over. Each game is scored twice on the same doors: once
              for a player who stays and once for one who switches.
            </p>
            <ul>
              <li>Go back to 0 and play single games. In each one, check: when does staying win?</li>
              <li>Play 1,000 games. Which fractions do the two bars approach?</li>
              <li>Start a new series. Can you find one in which staying is ahead after 100 games?</li>
            </ul>
          </>
        ),
        Component: MontyLab,
      },
      quiz: [
        {
          q: "What does P(A | B) mean?",
          choices: [
            "The probability that A and B both happen",
            "The probability of A among the cases in which B holds",
            "The probability of B among the cases in which A holds",
            "The probability that A or B happens",
          ],
          answer: 1,
          explain: "The condition stands behind the bar: B is known, A is asked about.",
        },
        {
          q: "An illness affects 1 % of people. A good test comes back positive for a randomly chosen person. Why is the person still probably healthy?",
          choices: [
            "Because tests are wrong most of the time",
            "Because sensitivity and specificity always add up to exactly one hundred per cent",
            "Because a positive result means the test failed",
            "Because the few false alarms among the many healthy outnumber the sick",
          ],
          answer: 3,
          explain: "A small share of a very large group can be more people than a large share of a very small group.",
        },
        {
          q: "A test has a sensitivity of 90 %. What does that say?",
          choices: [
            "90 % of sick people test positive",
            "90 % of positive tests belong to sick people",
            "90 % of healthy people test negative",
            "90 % of all results are correct",
          ],
          answer: 0,
          explain: "Sensitivity is P(positive | sick). The second choice is P(sick | positive), a different number.",
        },
        {
          q: "In the three-door game with a host who knowingly shows a goat, what is the probability of winning by switching?",
          choices: ["1/3", "1/2", "2/3", "3/4"],
          answer: 2,
          explain: "The first choice is right in 1/3 of games; in the other 2/3 switching gets the car.",
        },
        {
          q: "From a deck of 52 cards one card is drawn and it is known to be a heart. What is the probability that it is the ace of hearts?",
          choices: ["1/52", "1/13", "1/4", "4/13"],
          answer: 1,
          explain: "There are 13 hearts, and one of them is the ace.",
        },
      ],
      problems: [
        {
          prompt: "Of 1,000 people, 20 are sick. The test finds 18 of the 20 and gives a false alarm for 49 of the 980 healthy people. What is P(sick | positive)? Give a decimal.",
          answer: 0.2687,
          unit: "",
          tolerancePct: 1.5,
          hint: "How many positive tests are there in all, and how many of them belong to sick people?",
          explain: "18 + 49 = 67 positive tests, 18 of them correct: 18 / 67 ≈ 0.269.",
        },
        {
          prompt: "A bag holds 3 red and 2 blue marbles. Two are drawn without putting the first back. What is the probability that both are red?",
          answer: 0.3,
          unit: "",
          hint: "P(first red) times P(second red | first red).",
          explain: "3/5 · 2/4 = 6/20 = 0.3.",
        },
        {
          prompt: "In a school, 40 % of pupils come by bus. Of those, 25 % are late at least once a month; of the others, 10 %. What share of all pupils is late at least once a month?",
          answer: 0.16,
          unit: "",
          hint: "Add up the two groups: 0.4 · 0.25 and 0.6 · 0.10.",
          explain: "0.10 + 0.06 = 0.16, that is 16 %.",
        },
      ],
    },

    /* ================================================================ */
    {
      slug: "random-variables",
      unitId: "u1",
      title: "Random Variables and Expected Value",
      subtitle:
        "Numbers that depend on chance, their long-run average, the binomial distribution for counting successes, and what a game is worth.",
      buildsOn: ["probability", "centre-and-spread"],
      seeAlso: [
        { course: "vector", slug: "half-life", label: { en: "Vector: Half-Life: Perfect Clocks from Pure Chance", de: "Vector: Halbwertszeit: Perfekte Uhren aus reinem Zufall" } },
      ],
      Theory: () => (
        <>
          <h2>A number that depends on chance</h2>
          <p>
            A <strong>random variable</strong> is a number whose value is decided by a random
            experiment: the sum of two dice, the number of heads in ten flips, the win in a lottery.
            Its <strong>distribution</strong> lists every possible value with its probability. That
            is the theoretical twin of the histogram from Unit 0: the histogram shows what did
            happen, the distribution what happens in the long run.
          </p>

          <h2>Expected value</h2>
          <p>
            The <strong>expected value</strong> of a random variable X is the average you would get
            over very many repetitions. Multiply each value by its probability and add:
          </p>
          <div className="formula">
            E(X) = x₁ · p₁ + x₂ · p₂ + … + xₖ · pₖ
            <span className="note">for one die: (1 + 2 + 3 + 4 + 5 + 6) / 6 = 3.5</span>
          </div>
          <p>
            The name is unfortunate. Nobody expects a die to show 3.5. The expected value is a
            long-run mean, and it need not be a possible outcome at all.
          </p>

          <h2>What a game is worth</h2>
          <p>
            A game of chance is <strong>fair</strong> if the expected win equals the stake. In
            European roulette the wheel has 37 pockets. A bet of 1 on a single number returns 36 (the
            stake plus 35) if it comes up. The expected return is 36 · 1/37 ≈ 0.973, so each bet of 1
            loses 2.7 cents on average. No single evening shows this, because the spread of a single
            bet is large; a casino sees it reliably, because it plays millions of rounds. The law of
            large numbers is its business model.
          </p>
          <p>
            Insurance runs the same arithmetic in reverse: the buyer accepts a small certain loss,
            the premium, to be rid of a small chance of a ruinous one. A negative expected value can
            be a sensible purchase when the spread is what hurts.
          </p>

          <h2>Counting successes: the binomial distribution</h2>
          <p>
            Many questions have the same skeleton. A fixed number n of trials, each either a success
            or not, all with the same success probability p, none influencing another. The number of
            successes X then follows the <strong>binomial distribution</strong>:
          </p>
          <div className="formula">
            P(X = k) = C(n, k) · pᵏ · (1 − p)ⁿ⁻ᵏ
            <span className="note">C(n, k) = n! / (k! · (n − k)!) counts the ways to place k successes among n trials</span>
          </div>
          <p>
            The formula reads from right to left: one particular sequence with k successes and n − k
            failures has probability pᵏ · (1 − p)ⁿ⁻ᵏ, and there are C(n, k) such sequences. For three
            heads in five flips: C(5, 3) = 10 sequences, each with probability 1/32, in all
            10/32 ≈ 0.31.
          </p>
          <p>Its centre and spread have short formulas:</p>
          <div className="formula">
            E(X) = n · p        σ = √( n · p · (1 − p) )
          </div>
          <p>
            In 100 flips you expect 50 heads, give or take about 5. Note how the spread grows with
            the root of n only: four times as many trials, twice the spread. That root will return
            throughout the course.
          </p>
          <div className="callout note">
            <span className="co-title">Check the four conditions</span>
            <p>
              Fixed number of trials, two outcomes, same probability each time, independent trials.
              Drawing cards without putting them back breaks the third and fourth. Counting rainy
              days in a week breaks the fourth, since rain tends to come on consecutive days.
            </p>
          </div>
          <p>
            Radioactive decay is the grandest example of this lesson: each nucleus has the same
            fixed chance of decaying in the next second, and the regular half-life emerges from
            enormous numbers. See the Vector lesson on half-life.
          </p>
        </>
      ),
      lab: {
        title: "Counting Successes",
        intro: (
          <>
            <p>
              The bars give the exact binomial probability of each number of successes. The dots
              show how often each number actually came up in 1,000 simulated rounds of n trials.
            </p>
            <ul>
              <li>With n = 20 and p = 0.5: how likely are exactly 10 successes? Is the “expected” result even the likely one?</li>
              <li>Move p towards 0.1. How does the shape change?</li>
              <li>Raise n from 10 to 40 with p = 0.5 and watch the standard deviation. Does it quadruple?</li>
              <li>Draw a new simulation several times. How far do the dots stray from the bars?</li>
            </ul>
          </>
        ),
        Component: BinomialLab,
      },
      extraLab: {
        title: "What a Game Is Worth",
        intro: (
          <>
            <p>
              A player’s balance over a series of plays. The straight line is the expected value
              times the number of plays; the dashed band is where, after any given
              number of plays, about 95 of 100 series lie. The
              scratch card and its prizes are invented.
            </p>
            <ul>
              <li>Roulette, 10 plays, several new series: how often does the player end in profit?</li>
              <li>Now 10,000 plays. Where is the balance compared with the expected line?</li>
              <li>Build your own game with a 25 % chance of winning. Which payout makes it fair?</li>
              <li>Compare the standard deviation per play of the coin game and the scratch card. What does a large value mean for the player?</li>
            </ul>
          </>
        ),
        Component: GameLab,
      },
      quiz: [
        {
          q: "What is the expected value of a random variable?",
          choices: [
            "The most likely single value",
            "The value that will occur next",
            "The middle of the possible values",
            "The long-run average over many repetitions",
          ],
          answer: 3,
          explain: "It is a probability-weighted mean. It need not be likely, or even possible.",
        },
        {
          q: "A game costs 2 euros. With probability 1/10 it pays 15 euros, otherwise nothing. What is the expected result per play?",
          choices: ["A loss of 0.50 euros", "A gain of 0.50 euros", "A loss of 2 euros", "Exactly zero: the game is fair"],
          answer: 0,
          explain: "Expected payout 15 · 0.1 = 1.50, minus the stake of 2: −0.50.",
        },
        {
          q: "Which situation fits the binomial distribution?",
          choices: [
            "The number of aces among five cards drawn without replacement",
            "The number of sixes in ten rolls of a die",
            "The number of rolls until the first six appears",
            "The body height of ten randomly chosen people",
          ],
          answer: 1,
          explain: "Fixed number of trials, success or not, same probability, independent. Drawing without replacement changes the probability.",
        },
        {
          q: "A fair coin is flipped 400 times. About how large is the standard deviation of the number of heads?",
          choices: ["100", "200", "10", "20"],
          answer: 2,
          explain: "√(400 · 0.5 · 0.5) = √100 = 10.",
        },
        {
          q: "Why does a casino earn reliably from roulette although single players often win?",
          choices: [
            "Because the wheel is manipulated",
            "Because players who win several times in a row are politely asked to leave",
            "Because the small negative expected value adds up over very many plays",
            "Because the house wins every other round",
          ],
          answer: 2,
          explain: "The law of large numbers: over millions of bets the average result is very close to the expected value.",
        },
      ],
      problems: [
        {
          prompt: "A raffle ticket costs 1 euro. One ticket in 100 wins 50 euros, the rest nothing. What is the expected result per ticket in euros (negative for a loss)?",
          answer: -0.5,
          unit: "€",
          hint: "Expected payout minus the price.",
          explain: "50 · 0.01 = 0.50 expected payout; 0.50 − 1 = −0.50.",
        },
        {
          prompt: "A fair coin is flipped 5 times. What is the probability of exactly 2 heads?",
          answer: 0.3125,
          unit: "",
          hint: "C(5, 2) = 10 sequences, each with probability 1/32.",
          explain: "10 / 32 = 0.3125.",
        },
        {
          prompt: "A basketball player makes each free throw with probability 0.8. What is the standard deviation of the number made in 100 throws?",
          answer: 4,
          unit: "",
          hint: "σ = √(n · p · (1 − p)).",
          explain: "√(100 · 0.8 · 0.2) = √16 = 4.",
        },
      ],
    },
  ],
};

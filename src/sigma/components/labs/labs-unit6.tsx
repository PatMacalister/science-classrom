"use client";

import { useState } from "react";
import { Actions, Controls, DataArea, Readout, Readouts, Segmented, Slider, T, useTl } from "@/sigma/components/controls";
import { LabCanvas, SeedBar, SeedReadout, backdrop, boxPlot, dotStack, useSeed, type Region } from "@/sigma/components/labs/common";
import { fiveNumbers, histogram, mean, median, sd } from "@/sigma/lib/stats/describe";
import { betaI, betaPdf, tCrit } from "@/sigma/lib/stats/dist";
import { bootstrap, credible95, headsAfter, percentileInterval } from "@/sigma/lib/stats/sims";
import { fmtInt, fmtNum, fmtPct, niceTicks } from "@/sigma/lib/sim/helpers";
import { tl as ctl } from "@/sigma/lib/labStrings";
import * as D from "@/sigma/lib/sim/draw";
import * as P from "@/sigma/lib/sim/plot";

/* The phone layouts of this unit's labs: the parts of the 900 × 440 design that LabCanvas stacks (see Region in common.tsx). */
const R_BAYES: Region[] = [{ x: 80, y: 20, w: 780, h: 386, padL: 22, padR: 22 }];
const R_HEADLINES: Region[] = [{ x: 50, y: 14, w: 800, h: 476, padL: 8, padR: 8 }];
const R_STUDY: Region[] = [{ x: 70, y: 10, w: 780, h: 440, padL: 16, padR: 16 }];

/* =====================================================================
 * Lab 6.1 — A coin of unknown bias. A prior belief about the chance of
 * heads is updated flip by flip (beta prior, binomial data).
 * ===================================================================== */

type PriorId = "flat" | "fair" | "heads";
const PRIORS: Record<PriorId, [number, number]> = { flat: [1, 1], fair: [20, 20], heads: [8, 2] };

export function BayesCoinLab() {
  const s = useSeed();
  const [prior, setPrior] = useState<PriorId>("flat");
  const [truth, setTruth] = useState(0.7);
  const [n, setN] = useState(20);
  const [a0, b0] = PRIORS[prior];
  const heads = headsAfter(truth, n, s.seed);
  const a = a0 + heads;
  const b = b0 + n - heads;
  const [lo, hi] = credible95(a, b);
  const above = 1 - betaI(0.5, a, b);

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    let top = 0;
    for (let i = 1; i < 200; i++) top = Math.max(top, betaPdf(i / 200, a, b), betaPdf(i / 200, a0, b0));
    const f: P.Frame = { x: 80, y: 56, w: 780, h: 300, x0: 0, x1: 1, y0: 0, y1: top * 1.12 };
    P.axes(ctx, f, { xTicks: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1], fmtX: (v) => v.toFixed(1), xLabel: "chance of heads of this coin", title: "how plausible each chance of heads is", grid: false });
    P.fillUnder(ctx, f, (x) => betaPdf(x, a, b), 0.001, 0.999, D.alpha(D.COL.accent, 0.18), 200);
    P.fillUnder(ctx, f, (x) => betaPdf(x, a, b), lo, hi, D.alpha(D.COL.accent, 0.4), 120);
    P.curveOf(ctx, f, (x) => betaPdf(Math.min(0.999, Math.max(0.001, x)), a0, b0), D.COL.s1, 2, [6, 4], 240);
    P.curveOf(ctx, f, (x) => betaPdf(Math.min(0.999, Math.max(0.001, x)), a, b), D.COL.accent, 3, undefined, 400);
    P.vline(ctx, f, truth, D.COL.good, "real chance");
    P.legend(ctx, 90, 412, [
      [D.COL.s1, "before the flips (prior)"],
      [D.COL.accent, "after the flips (posterior)"],
      [D.COL.good, "the coin's real chance of heads"],
    ]);
  };

  const add = (m: number) => setN(Math.min(1000, n + m));
  return (
    <>
      <LabCanvas
        regions={R_BAYES}
        draw={draw}
        label="Two curves over the possible chances of heads of a coin from 0 to 1: a dashed one for the belief before any flip and a solid one for the belief after the flips so far, with its middle 95 per cent shaded and a line at the coin's real chance"
      />
      <Controls>
        <Segmented
          label="Belief before the first flip"
          options={[
            { value: "flat", label: "No idea (flat)" },
            { value: "fair", label: "Probably fair" },
            { value: "heads", label: "Probably favours heads" },
          ]}
          value={prior}
          onChange={setPrior}
        />
        <Actions
          label="Flip the coin"
          actions={[
            { label: "Once", onClick: () => add(1), disabled: n >= 1000 },
            { label: "10 times", onClick: () => add(10), disabled: n >= 1000 },
            { label: "100 times", onClick: () => add(100), disabled: n >= 1000 },
            { label: "↺ Back to 0", onClick: () => setN(0), disabled: n === 0 },
          ]}
        />
        <Slider label="The coin's real chance of heads" min={0.05} max={0.95} step={0.05} value={truth} onChange={setTruth} fmt={(v) => v.toFixed(2)} />
        <SeedBar s={s} label="New flips" />
      </Controls>
      <Readouts>
        <Readout label="Flips" value={fmtInt(n)} />
        <Readout label="Heads" value={n ? `${heads} = ${fmtPct(heads / n, 0)}` : "–"} />
        <Readout label="Posterior mean" value={(a / (a + b)).toFixed(3)} tone="amber" />
        <Readout label="95 % credible interval" value={`${lo.toFixed(3)} … ${hi.toFixed(3)}`} tone="amber" />
        <Readout label="P(chance of heads above 0.5)" value={fmtPct(above)} />
        <Readout label="Real chance of heads" value={truth.toFixed(2)} tone="good" />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.2 — Behind the headline. Five invented headlines; each reveals
 * the table it was made from, and the learner picks the fairest way to
 * say what the numbers show.
 * ===================================================================== */

interface Story {
  headline: string;
  cols: string[];
  rows: string[][];
  /** Bars for the picture: a label, a share of the full width and the text at the bar. */
  bars: Array<[string, number, string]>;
  scale: string;
  choices: [string, string, string];
  fair: number;
  why: string;
}

const STORIES: Story[] = [
  {
    headline: "New pill doubles the risk of blood clots!",
    cols: ["", "Women per year", "With a clot"],
    rows: [["Without the pill", "10,000", "2"], ["With the pill", "10,000", "4"]],
    bars: [["without the pill", 2 / 10000, "2 of 10,000"], ["with the pill", 4 / 10000, "4 of 10,000"]],
    scale: "the full width of the picture is 10,000 women",
    choices: [
      "The pill doubles the risk, so it is twice as dangerous as before.",
      "The pill is harmless: four in ten thousand is as good as nothing.",
      "With the pill, 4 instead of 2 women in 10,000 get a clot each year: 2 more.",
    ],
    fair: 2,
    why: "“Doubles” is true and says little without the starting point. The fair statement gives the risk with and without and the difference in people: 2 more in 10,000. Whether that matters is then a judgement, not a trick of wording.",
  },
  {
    headline: "Bicycle accidents up 50 % in five years: cycling ever more dangerous",
    cols: ["", "Five years ago", "Now"],
    rows: [["Accidents", "200", "300"], ["Kilometres cycled", "20 million", "40 million"], ["Accidents per million km", "10", "7.5"]],
    bars: [["per million km, five years ago", 10 / 12, "10"], ["per million km, now", 7.5 / 12, "7.5"]],
    scale: "accidents per million kilometres cycled",
    choices: [
      "Accidents rose by half while cycling doubled: per kilometre the risk fell by a quarter.",
      "Accidents rose by half, so each ride is now half again as risky as before.",
      "The number of accidents says nothing at all and should not be reported.",
    ],
    fair: 0,
    why: "A count needs its denominator. 300 accidents instead of 200 is a real burden for the hospitals, but the risk of one kilometre fell from 10 to 7.5 per million. Both numbers belong in the report.",
  },
  {
    headline: "Average pay at the firm climbs to 4,000 a month",
    cols: ["", "Last year", "This year"],
    rows: [["Nine employees, each", "2,500", "2,500"], ["The owner", "9,500", "17,500"], ["Mean of all ten", "3,200", "4,000"], ["Median of all ten", "2,500", "2,500"]],
    bars: [["mean this year", 4000 / 5000, "4,000"], ["median this year", 2500 / 5000, "2,500"], ["nine of the ten earn", 2500 / 5000, "2,500"]],
    scale: "pay per month",
    choices: [
      "Pay at the firm rose by a quarter, so the employees are clearly better off.",
      "The typical employee earns 2,500 as before; the mean rose because one salary rose.",
      "The mean is always a lie and should never be used for pay.",
    ],
    fair: 1,
    why: "The mean follows the one large salary, the median stays with the nine. For skewed quantities such as pay, the median describes the typical person; the mean describes the total divided up evenly, which nobody received.",
  },
  {
    headline: "40 of 50 star founders dropped out of university: quitting is the road to success",
    cols: ["Founders who", "All of them", "Successful", "Share"],
    rows: [["dropped out", "4,000", "40", "1 %"], ["finished their degree", "500", "10", "2 %"]],
    bars: [["dropped out: successful", 0.01 * 20, "1 %"], ["finished: successful", 0.02 * 20, "2 %"]],
    scale: "the full width of the picture is 5 %",
    choices: [
      "Four in five star founders dropped out, so dropping out raises your chances fourfold.",
      "Success has nothing to do with education either way.",
      "Counting the failures too, founders who finished succeeded twice as often: 2 % against 1 %.",
    ],
    fair: 2,
    why: "The story looked only at the survivors. Among the winners dropouts are in the majority because far more dropouts tried. The question “who succeeds?” needs everyone who started, including the 4,450 nobody interviewed.",
  },
  {
    headline: "Party A overtakes Party B: 31 % to 30 %",
    cols: ["Poll of 1,000 people", "Last month", "This month", "Margin of error"],
    rows: [["Party A", "30 %", "31 %", "± 3 points"], ["Party B", "31 %", "30 %", "± 3 points"]],
    bars: [["Party A this month", 0.31, "31 % ± 3"], ["Party B this month", 0.3, "30 % ± 3"]],
    scale: "the full width of the picture is 100 %",
    choices: [
      "A has overtaken B; the voters have changed their minds.",
      "A and B are level within the margin of error of about 3 points; no change can be read from this.",
      "Polls of 1,000 people are worthless.",
    ],
    fair: 1,
    why: "A sample of 1,000 pins a share of about 30 % down to roughly ± 3 points. A swing of one point each way is well inside what two samples from an unchanged population would show. The fair headline is “no measurable change”.",
  },
];

export function HeadlinesLab() {
  const tl = useTl();
  const [i, setI] = useState(0);
  const [open, setOpen] = useState<boolean[]>(() => STORIES.map(() => false));
  const [picked, setPicked] = useState<number[]>(() => STORIES.map(() => -1));
  const story = STORIES[i];
  const shown = open[i];
  const choice = picked[i];
  const solved = picked.filter((c, k) => c === STORIES[k].fair).length;

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    D.label(ctx, `${ctl("headline")} ${i + 1} / ${STORIES.length} (${ctl("invented")})`, 450, 34, { size: 12, color: D.COL.muted, maxW: 800 });
    // phone layout: the headline runs over more lines, so its panel is taller and the rest moves down;
    // the value of a bar stands at the right end of its track instead of beside it
    const phone = !!D.narrow();
    const down = phone ? 44 : 0;
    D.panel(ctx, 50, 54, 800, 96 + down, "#f1ead9");
    D.wrapText(ctx, story.headline, 450, phone ? 78 : 88, 740, 30, { size: 23, bold: true, color: "#1a1a1a", align: "center" });
    if (!shown) {
      D.label(ctx, "What do you think the numbers behind it look like?", 450, 250 + down, { size: 15, color: D.COL.muted, maxW: 800 });
      D.label(ctx, "Reveal the table below.", 450, 280 + down + (phone ? 16 : 0), { size: 13, color: D.COL.muted, maxW: 800 });
      return;
    }
    D.label(ctx, "the numbers, drawn to one honest scale", 450, 184 + down, { size: 13, bold: true, maxW: 800 });
    story.bars.forEach(([name, share, text], k) => {
      const yy = 214 + down + k * 58;
      D.label(ctx, name, 60, yy, { size: 13, align: "left", maxW: 760 });
      ctx.fillStyle = D.COL.cell;
      ctx.fillRect(60, yy + 12, 700, 22);
      ctx.fillStyle = k === 0 ? D.COL.s1 : k === 1 ? D.COL.accent : D.COL.s3;
      ctx.fillRect(60, yy + 12, Math.max(2, 700 * share), 22);
      if (phone) D.label(ctx, text, 754, yy + 23, { size: 13, bold: true, mono: true, align: "right", plate: D.COL.cell });
      else D.label(ctx, text, 772, yy + 23, { size: 13, bold: true, mono: true, align: "left", maxW: 110 });
    });
    D.label(ctx, story.scale, 450, 412 + down, { size: 12, color: D.COL.muted, maxW: 800 });
  };

  return (
    <>
      <Controls>
        <Segmented
          label="Headline"
          options={STORIES.map((_, k) => ({ value: String(k), label: String(k + 1) }))}
          value={String(i)}
          onChange={(v) => setI(Number(v))}
        />
      </Controls>
      <LabCanvas
        regions={R_HEADLINES}
        draw={draw}
        label="An invented newspaper headline and, once its table has been revealed, bars that draw the numbers behind it to one honest scale"
      />
      <p className="sg-say" role="note">
        <b>{tl(story.headline)}</b>
      </p>
      {!shown ? (
        <Controls>
          <Actions actions={[{ label: "Show the numbers behind the headline", onClick: () => setOpen(open.map((v, k) => (k === i ? true : v))) }]} />
        </Controls>
      ) : (
        <>
          <div className="sg-scroll">
            <table className="sg-tally">
              <thead>
                <tr>{story.cols.map((c, k) => <th key={k}>{tl(c)}</th>)}</tr>
              </thead>
              <tbody>
                {story.rows.map((row, r) => (
                  <tr key={r}>{row.map((c, k) => <td key={k}>{tl(c)}</td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="sg-note"><T s="Which sentence says most fairly what these numbers show?" /></p>
          <div className="sg-choices">
            {story.choices.map((c, k) => (
              <button
                key={k}
                type="button"
                className={choice === k ? (k === story.fair ? "right" : "wrong") : ""}
                aria-pressed={choice === k}
                onClick={() => setPicked(picked.map((v, j) => (j === i ? k : v)))}
              >
                {choice === k ? (k === story.fair ? "✓ " : "✗ ") : ""}
                {tl(c)}
              </button>
            ))}
          </div>
          {choice >= 0 ? (
            <p className={`sg-say ${choice === story.fair ? "good" : "warn"}`} role="status">
              {choice === story.fair ? null : <><T s="Not the fairest one." />{" "}</>}
              {tl(story.why)}
            </p>
          ) : null}
        </>
      )}
      <Readouts>
        <Readout label="Headline" value={`${i + 1} / ${STORIES.length}`} />
        <Readout label="Table" value={shown ? "revealed" : "hidden"} />
        <Readout label="Fairest sentence found" value={`${solved} / ${STORIES.length}`} tone={solved === STORIES.length ? "good" : undefined} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.3 — The study calculator. The learner's own observations: a dot
 * plot and box plot, centre and spread, and a bootstrap interval for the
 * mean or the median.
 * ===================================================================== */

/** Invented example: minutes a bus was late on 32 mornings. */
const EXAMPLE = "3 0 5 2 1 7 4 2 0 12 3 1 2 6 4 0 1 3 9 2 5 1 0 4 2 3 18 1 2 6 3 4";

/** Numbers from free text: separated by spaces, line breaks or semicolons; a comma inside a number is a decimal comma. */
function parseData(text: string): { values: number[]; bad: number } {
  const values: number[] = [];
  let bad = 0;
  for (const token of text.split(/[\s;]+/)) {
    if (!token) continue;
    const v = Number(token.replace(",", "."));
    if (Number.isFinite(v)) values.push(v);
    else bad++;
  }
  return { values, bad };
}

export function StudyLab() {
  const s = useSeed();
  const [text, setText] = useState("");
  const [stat, setStat] = useState<"mean" | "median">("mean");
  const { values, bad } = parseData(text);
  const n = values.length;
  const ok = n >= 3 && Math.max(...values) > Math.min(...values);
  const five = ok ? fiveNumbers(values) : null;
  const boots = ok ? bootstrap(values, stat === "mean" ? mean : median, 2000, s.seed) : [];
  const [lo, hi] = ok ? percentileInterval(boots) : [NaN, NaN];
  const tHalf = ok ? (tCrit(n - 1, 0.95) * sd(values)) / Math.sqrt(n) : NaN;

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    if (!five) {
      D.label(ctx, "Enter at least three observations that are not all the same.", 450, 200, { size: 15, color: D.COL.muted, maxW: 800 });
      D.label(ctx, "Or load the invented example to see what the calculator does.", 450, D.narrow() ? 250 : 230, { size: 13, color: D.COL.muted, maxW: 800 });
      return;
    }
    const pad = (five.max - five.min) * 0.06;
    const ticks = niceTicks(five.min - pad, five.max + pad, 7);
    const x0 = Math.min(five.min - pad, ticks[0]);
    const x1 = Math.max(five.max + pad, ticks[ticks.length - 1]);
    const ax = (v: number) => 70 + ((v - x0) / (x1 - x0)) * 780;
    D.label(ctx, "your observations", 70, 30, { size: 13, bold: true, align: "left", maxW: 400 });
    const step = (x1 - x0) / 120;
    dotStack(ctx, values, ax, 150, { step, r: 4.5, color: D.COL.s1, maxH: 100 });
    D.wire(ctx, [[70, 152], [850, 152]], D.COL.line, 1.5);
    ticks.forEach((t) => {
      D.wire(ctx, [[ax(t), 152], [ax(t), 158]], D.COL.line, 1.5);
      D.label(ctx, String(t), ax(t), 170, { size: 12, color: D.COL.muted, mono: true });
    });
    boxPlot(ctx, five, ax, 200, 26, D.COL.s3);
    // the interval for the chosen statistic, on the same axis
    D.wire(ctx, [[ax(lo), 238], [ax(hi), 238]], D.COL.accent, 5);
    D.wire(ctx, [[ax(lo), 230], [ax(lo), 246]], D.COL.accent, 2);
    D.wire(ctx, [[ax(hi), 230], [ax(hi), 246]], D.COL.accent, 2);
    const centre = stat === "mean" ? mean(values) : five.median;
    D.dot(ctx, ax(centre), 238, 6, D.COL.accent);
    D.label(ctx, stat === "mean" ? "mean with its 95 % bootstrap interval" : "median with its 95 % bootstrap interval", 70, 262, { size: 12, color: D.COL.accent, align: "left", maxW: 600 });
    // the bootstrap distribution
    const bLo = Math.min(...boots);
    const bHi = Math.max(...boots);
    const span = bHi - bLo || 1;
    const binW = span / 40;
    const counts = histogram(boots, bLo, binW, 40);
    // phone layout: the title of the lower chart takes two lines, so the chart starts lower
    const f: P.Frame = { x: 70, y: D.narrow() ? 322 : 300, w: 780, h: 90, x0: bLo, x1: bHi, y0: 0, y1: Math.max(...counts) * 1.1 };
    P.axes(ctx, f, { xTicks: niceTicks(bLo, bHi, 6), title: stat === "mean" ? "the mean in 2,000 resamples of your data" : "the median in 2,000 resamples of your data", grid: false });
    P.bars(ctx, f, counts, bLo, binW, D.alpha(D.COL.s3, 0.8), 1);
    P.vline(ctx, f, lo, D.COL.accent);
    P.vline(ctx, f, hi, D.COL.accent);
  };

  return (
    <>
      <DataArea label="Your observations: numbers separated by spaces or line breaks" value={text} onChange={setText} rows={4} />
      <LabCanvas
        regions={R_STUDY}
        draw={draw}
        label="The observations entered as stacked dots over an axis with a box plot beneath, the chosen statistic with its bootstrap interval, and a histogram of that statistic in 2,000 resamples"
      />
      <Controls>
        <Segmented
          label="Interval for the"
          options={[
            { value: "mean", label: "Mean" },
            { value: "median", label: "Median" },
          ]}
          value={stat}
          onChange={setStat}
        />
        <Actions
          label="Data"
          actions={[
            { label: "Load the invented example", onClick: () => setText(EXAMPLE) },
            { label: "Clear", onClick: () => setText(""), disabled: text === "" },
          ]}
        />
        <SeedBar s={s} label="New resamples" />
      </Controls>
      <Readouts>
        <Readout label="Observations" value={String(n)} tone={n >= 30 ? "good" : n > 0 ? "warn" : undefined} />
        <Readout label="Mean" value={ok ? fmtNum(mean(values), 2) : "–"} />
        <Readout label="Median" value={five ? fmtNum(five.median, 2) : "–"} />
        <Readout label="Standard deviation" value={ok ? fmtNum(sd(values), 2) : "–"} />
        <Readout label="Interquartile range" value={five ? fmtNum(five.iqr, 2) : "–"} />
        <Readout label="Bootstrap 95 % interval" value={ok ? `${fmtNum(lo, 2)} … ${fmtNum(hi, 2)}` : "–"} tone="amber" />
        <Readout label="t interval for the mean" value={ok ? `${fmtNum(mean(values) - tHalf, 2)} … ${fmtNum(mean(values) + tHalf, 2)}` : "–"} />
        {bad > 0 ? <Readout label="Entries that are not numbers" value={String(bad)} tone="warn" /> : null}
        <SeedReadout s={s} />
      </Readouts>
      {n > 0 && n < 30 ? (
        <p className="sg-note" role="note">
          <T s="The project asks for at least 30 observations." />
        </p>
      ) : null}
    </>
  );
}

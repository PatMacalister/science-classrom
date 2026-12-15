"use client";

import { useState } from "react";
import { Controls, Readout, Readouts, Segmented, Slider, T, Toggle, useTl } from "@/sigma/components/controls";
import { LabCanvas, SeedBar, SeedReadout, backdrop, useSeed, type Region } from "@/sigma/components/labs/common";
import { histogram, mean, sd, variance } from "@/sigma/lib/stats/describe";
import { chiSquareTail, lnGamma, tCrit } from "@/sigma/lib/stats/dist";
import { assign, bootstrap, bootstrapDiff, nullChiSquares, pairedData, percentileInterval, tableStats } from "@/sigma/lib/stats/sims";
import { fmtInt, fmtNum, fmtP, fmtPct, fmtSigned } from "@/sigma/lib/sim/helpers";
import { tl as ctl } from "@/sigma/lib/labStrings";
import * as D from "@/sigma/lib/sim/draw";
import * as P from "@/sigma/lib/sim/plot";

/* The phone layouts of this unit's labs: the parts of the 900 × 440 design that LabCanvas stacks (see Region in common.tsx). */
const R_BOOTSTRAP: Region[] = [
  { x: 20, y: 14, w: 440, h: 426 },
  { x: 540, y: 26, w: 320, h: 406, padL: 20, padR: 20, sy: 0.92 },
];
const R_TABLE: Region[] = [{ x: 90, y: 0, w: 760, h: 400, padL: 16, padR: 18 }];
const R_SIMPSON: Region[] = [{ x: 90, y: 6, w: 760, h: 464, padL: 46, padR: 8 }];
const R_RANDOMISE: Region[] = [{ x: 30, y: 26, w: 820, h: 414, padL: 8, padR: 8 }];

/* =====================================================================
 * Lab 5.1 — Resample the groups. Twelve invented people measured without
 * and with a warm-up. The bootstrap gives an interval for the difference,
 * once treating the two rows as separate groups and once as pairs.
 * ===================================================================== */

export function BootstrapLab() {
  const s = useSeed();
  const [paired, setPaired] = useState(false);
  const { before, after } = pairedData(s.seed);
  const perPerson = after.map((v, i) => v - before[i]);
  const diff = mean(after) - mean(before);
  const boots = paired ? bootstrap(perPerson, mean, 2000, s.seed) : bootstrapDiff(after, before, 2000, s.seed);
  const [lo, hi] = percentileInterval(boots);
  // the classical interval for comparison
  const se = paired ? sd(perPerson) / Math.sqrt(12) : Math.sqrt(variance(after) / 12 + variance(before) / 12);
  const df = paired ? 11 : (variance(after) / 12 + variance(before) / 12) ** 2 / ((variance(after) / 12) ** 2 / 11 + (variance(before) / 12) ** 2 / 11);
  const tHalf = tCrit(df, 0.95) * se;
  const binW = 0.5;
  const counts = histogram(boots, -12, binW, 36);

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const ax = (v: number) => 120 + ((v - 20) / 45) * 300;
    D.label(ctx, "reaction time in hundredths of a second (invented)", 260, 34, { size: 13, bold: true, maxW: 400 });
    const yB = 120;
    const yA = 250;
    D.wire(ctx, [[ax(20), yB], [ax(65), yB]], D.COL.line, 1);
    D.wire(ctx, [[ax(20), yA], [ax(65), yA]], D.COL.line, 1);
    D.label(ctx, "without warm-up", 30, yB - 24, { size: 12, align: "left", color: D.COL.s1, maxW: 200 });
    D.label(ctx, "with warm-up", 30, yA + 24, { size: 12, align: "left", color: D.COL.accent, maxW: 200 });
    if (paired) before.forEach((v, i) => D.wire(ctx, [[ax(v), yB], [ax(after[i]), yA]], D.alpha(D.COL.text, 0.35), 1.5));
    before.forEach((v) => D.dot(ctx, ax(v), yB, 6, D.COL.s1));
    after.forEach((v) => D.dot(ctx, ax(v), yA, 6, D.COL.accent));
    D.poly(ctx, [[ax(mean(before)), yB - 10], [ax(mean(before)) - 6, yB - 22], [ax(mean(before)) + 6, yB - 22]], D.COL.text);
    D.poly(ctx, [[ax(mean(after)), yA + 10], [ax(mean(after)) - 6, yA + 22], [ax(mean(after)) + 6, yA + 22]], D.COL.text);
    for (let v = 20; v <= 60; v += 10) D.label(ctx, String(v), ax(v), 300, { size: 12, color: D.COL.muted, mono: true });
    D.wrapText(ctx, paired ? "Each line joins the two times of one person. The resampling draws whole people." : "The two rows are treated as two separate groups of twelve. Each row is resampled on its own.", 30, 340, 420, 18, { size: 12, color: D.COL.muted });
    const f: P.Frame = { x: 540, y: 60, w: 320, h: 290, x0: -12, x1: 6, y0: 0, y1: Math.max(10, ...counts) * 1.12 };
    P.axes(ctx, f, { xTicks: [-12, -9, -6, -3, 0, 3, 6], fmtX: (v) => String(v).replace("-", "−"), xLabel: "difference of the means (with − without)", title: "2,000 resamples", grid: false });
    const inside = counts.map((c, i) => (-12 + (i + 0.5) * binW >= lo && -12 + (i + 0.5) * binW <= hi ? c : 0));
    P.bars(ctx, f, counts, -12, binW, D.alpha(D.COL.s3, 0.5), 1);
    P.bars(ctx, f, inside, -12, binW, D.COL.s3, 1);
    P.vline(ctx, f, 0, D.COL.text, "0");
    P.vline(ctx, f, diff, D.COL.good);
    D.label(ctx, "middle 95 % of the resamples in bright colour", 700, 412, { size: 12, color: D.COL.muted, maxW: 330 });
  };

  return (
    <>
      <LabCanvas
        regions={R_BOOTSTRAP}
        draw={draw}
        label="On the left the reaction times of twelve people without and with a warm-up as two rows of dots, joined pair by pair in the paired view; on the right a histogram of the difference of the means in 2,000 bootstrap resamples with its middle 95 per cent picked out"
      />
      <Controls>
        <Toggle label="The two rows are" value={paired} onChange={setPaired} on="the same twelve people (paired)" off="two separate groups" />
        <SeedBar s={s} label="New data" />
      </Controls>
      <Readouts>
        <Readout label="Mean without warm-up" value={fmtNum(mean(before), 2)} />
        <Readout label="Mean with warm-up" value={fmtNum(mean(after), 2)} />
        <Readout label="Difference" value={fmtSigned(diff, 2)} tone="good" />
        <Readout label="Bootstrap 95 % interval" value={`${fmtNum(lo, 2)} … ${fmtNum(hi, 2)}`} tone="amber" />
        <Readout label="Width of the interval" value={fmtNum(hi - lo, 2)} />
        <Readout label="Is 0 inside the interval?" value={lo <= 0 && hi >= 0 ? "yes" : "no"} />
        <Readout label="For comparison: t interval" value={`${fmtNum(diff - tHalf, 2)} … ${fmtNum(diff + tHalf, 2)}`} />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.2 — A table of counts. The learner edits a two-way table; the
 * expected counts, chi-square and its p-value follow, next to a null
 * distribution simulated by shuffling.
 * ===================================================================== */

type Size = "2x2" | "2x3" | "3x3";
const SIZE_DIM: Record<Size, [number, number]> = { "2x2": [2, 2], "2x3": [2, 3], "3x3": [3, 3] };
const TABLE_START = [
  ["30", "20", "25"],
  ["20", "30", "25"],
  ["25", "25", "30"],
];

function chiPdf(x: number, df: number): number {
  if (x <= 0) return 0;
  return Math.exp((df / 2 - 1) * Math.log(x) - x / 2 - (df / 2) * Math.LN2 - lnGamma(df / 2));
}

export function TableLab() {
  const s = useSeed();
  const tl = useTl();
  const [size, setSize] = useState<Size>("2x2");
  const [cells, setCells] = useState<string[][]>(TABLE_START);
  const [nr, nc] = SIZE_DIM[size];
  const table = cells.slice(0, nr).map((row) => row.slice(0, nc).map((v) => Math.min(999, Math.max(0, Math.floor(Number(v) || 0)))));
  const st = tableStats(table);
  const usable = st.total > 0 && st.rowTotals.every((v) => v > 0) && st.colTotals.every((v) => v > 0);
  const nulls = usable ? nullChiSquares(table, 2000, s.seed) : [];
  const simP = nulls.length ? nulls.filter((v) => v >= st.chi2 - 1e-9).length / nulls.length : NaN;
  const p = usable ? chiSquareTail(st.chi2, st.df) : NaN;
  const minE = usable ? Math.min(...st.expected.flat()) : NaN;
  const xMax = Math.max(st.df === 1 ? 10 : st.df * 4 + 6, Math.ceil(st.chi2 * 1.15));
  const binW = xMax / 40;
  const counts = histogram(nulls, 0, binW, 40);
  const risk = table.map((row, i) => (st.rowTotals[i] ? row[0] / st.rowTotals[i] : NaN));

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const top = Math.max(10, ...counts.slice(st.df === 1 ? 1 : 0)) * 1.15;
    const f: P.Frame = { x: 90, y: 60, w: 760, h: 290, x0: 0, x1: xMax, y0: 0, y1: top };
    const step = xMax > 40 ? 10 : xMax > 16 ? 5 : 2;
    const xTicks: number[] = [];
    for (let v = 0; v <= xMax; v += step) xTicks.push(v);
    P.axes(ctx, f, { xTicks, xLabel: "chi-square", title: "chi-square of 2,000 tables in which rows and columns are unrelated", grid: false });
    if (!usable) {
      D.label(ctx, "every row and every column needs at least one count", 470, 200, { size: 14, color: D.COL.bad, maxW: 700 });
      return;
    }
    const far = counts.map((c, i) => ((i + 1) * binW > st.chi2 ? c : 0));
    P.bars(ctx, f, counts, 0, binW, D.alpha(D.COL.s3, 0.7), 1);
    P.bars(ctx, f, far, 0, binW, D.COL.bad, 1);
    P.curveOf(ctx, f, (x) => 2000 * binW * chiPdf(Math.max(x, binW / 4), st.df), D.COL.text, 2, [6, 4]);
    P.vline(ctx, f, st.chi2, D.COL.good, `${ctl("your table:")} ${fmtNum(st.chi2, 2)}`);
    P.legend(ctx, 100, 412, [
      [D.COL.s3, "shuffled tables"],
      [D.COL.bad, "at least as far from expected as yours"],
      [D.COL.text, "chi-square curve"],
    ]);
  };

  const names = (i: number, kind: "row" | "col") => `${tl(kind === "row" ? "Group" : "Outcome")} ${kind === "row" ? "ABC"[i] : i + 1}`;
  return (
    <>
      <Controls>
        <Segmented
          label="Size of the table"
          options={[
            { value: "2x2", label: "2 × 2" },
            { value: "2x3", label: "2 × 3" },
            { value: "3x3", label: "3 × 3" },
          ]}
          value={size}
          onChange={setSize}
        />
      </Controls>
      <div className="sg-scroll">
        <table className="sg-tally">
          <thead>
            <tr>
              <th><T s="Observed (expected)" /></th>
              {Array.from({ length: nc }, (_, j) => <th key={j}>{names(j, "col")}</th>)}
              <th><T s="Total" /></th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: nr }, (_, i) => (
              <tr key={i}>
                <td>{names(i, "row")}</td>
                {Array.from({ length: nc }, (_, j) => (
                  <td key={j}>
                    <input
                      type="text"
                      inputMode="numeric"
                      className="sg-field"
                      aria-label={`${names(i, "row")}, ${names(j, "col")}`}
                      value={cells[i][j]}
                      onChange={(e) => setCells(cells.map((row, a) => row.map((v, b) => (a === i && b === j ? e.target.value.replace(/[^0-9]/g, "").slice(0, 3) : v))))}
                    />
                    <br />
                    <small>({usable ? tl(st.expected[i][j].toFixed(1)) : "–"})</small>
                  </td>
                ))}
                <td>{st.rowTotals[i]}</td>
              </tr>
            ))}
            <tr>
              <td><T s="Total" /></td>
              {st.colTotals.map((v, j) => <td key={j}>{v}</td>)}
              <td>{st.total}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <LabCanvas
        regions={R_TABLE}
        draw={draw}
        label="A histogram of the chi-square values of 2,000 tables with the same totals in which rows and columns are unrelated, with the chi-square curve over it and a line at the value of the table entered"
      />
      <Controls>
        <SeedBar s={s} label="New shuffles" />
      </Controls>
      <Readouts>
        <Readout label="Chi-square" value={usable ? fmtNum(st.chi2, 2) : "–"} tone="good" />
        <Readout label="Degrees of freedom" value={String(st.df)} />
        <Readout label="p-value from the chi-square curve" value={fmtP(p)} tone="amber" />
        <Readout label="Share of shuffled tables at least as extreme" value={fmtP(simP)} tone="amber" />
        <Readout label="Smallest expected count" value={usable ? fmtNum(minE, 1) : "–"} tone={minE < 5 ? "warn" : undefined} />
        {size === "2x2" && usable ? (
          <>
            <Readout label="Outcome 1 in group A / in group B" value={`${fmtPct(risk[0])} / ${fmtPct(risk[1])}`} />
            <Readout label="Relative risk (A to B)" value={risk[1] > 0 ? `× ${fmtNum(risk[0] / risk[1], 2)}` : "–"} />
            <Readout label="Absolute difference (percentage points)" value={fmtSigned(100 * (risk[0] - risk[1]), 1)} />
            <Readout label="Odds ratio" value={table[0][1] * table[1][0] > 0 ? fmtNum((table[0][0] * table[1][1]) / (table[0][1] * table[1][0]), 2) : "–"} />
          </>
        ) : null}
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.3 — Simpson's paradox. Two treatments, two kinds of patients
 * (rates from the kidney-stone study of Charig et al., BMJ 1986; patient
 * counts invented). The success rates within each kind are fixed;
 * who gets which treatment is not.
 * ===================================================================== */

/** Success rates of the 1986 kidney-stone study (small / large stones): A beats B in both. */
const RATE = { A: { mild: 0.93, severe: 0.73 }, B: { mild: 0.87, severe: 0.69 } };

export function SimpsonLab() {
  const [sevA, setSevA] = useState(50);
  const [sevB, setSevB] = useState(50);
  const group = (share: number, rate: { mild: number; severe: number }) => {
    const severe = Math.round((400 * share) / 100);
    const mild = 400 - severe;
    const okSevere = Math.round(severe * rate.severe);
    const okMild = Math.round(mild * rate.mild);
    return { mild, severe, okMild, okSevere, overall: (okMild + okSevere) / 400 };
  };
  const a = group(sevA, RATE.A);
  const b = group(sevB, RATE.B);
  const paradox = b.overall > a.overall + 1e-9;

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    D.label(ctx, "share of patients who recover (rates from the 1986 study)", 450, 34, { size: 14, bold: true, maxW: 800 });
    const f: P.Frame = { x: 90, y: 60, w: 760, h: 270, x0: 0, x1: 3, y0: 0.5, y1: 1 };
    P.axes(ctx, f, { yTicks: [0.5, 0.6, 0.7, 0.8, 0.9, 1], fmtY: (v) => `${Math.round(v * 100)} %` });
    const blocks: Array<[string, number, number, string, string]> = [
      ["mild cases", a.mild ? a.okMild / a.mild : NaN, b.mild ? b.okMild / b.mild : NaN, `${a.okMild} / ${a.mild}`, `${b.okMild} / ${b.mild}`],
      ["severe cases", a.severe ? a.okSevere / a.severe : NaN, b.severe ? b.okSevere / b.severe : NaN, `${a.okSevere} / ${a.severe}`, `${b.okSevere} / ${b.severe}`],
      ["all patients together", a.overall, b.overall, `${a.okMild + a.okSevere} / 400`, `${b.okMild + b.okSevere} / 400`],
    ];
    // phone layout: the bars are narrow, so the per cent sign is left to the axis and the counts take two lines
    const phone = !!D.narrow();
    const below = f.y + f.h;
    blocks.forEach(([name, ra, rb, na, nb], i) => {
      const bars: Array<[number, string, string, string]> = [
        [ra, D.COL.accent, "A", na],
        [rb, D.COL.s1, "B", nb],
      ];
      bars.forEach(([rate, color, letter, count], j) => {
        const x = P.px(f, i + 0.14 + j * 0.38);
        const w = P.px(f, i + 0.46 + j * 0.38) - x;
        if (isFinite(rate)) {
          ctx.fillStyle = color;
          ctx.fillRect(x, P.py(f, rate), w, P.py(f, 0.5) - P.py(f, rate));
          D.label(ctx, phone ? fmtPct(rate, 1).replace(" %", "") : fmtPct(rate, 1), x + w / 2, P.py(f, rate) - 11, { size: 13, bold: true, mono: true, maxW: w + 20 });
        } else {
          if (phone) {
            // the slot of a missing bar is narrower than the words: they run up it
            ctx.save();
            ctx.translate(x + w / 2, P.py(f, 0.7));
            ctx.rotate(-Math.PI / 2);
            D.label(ctx, "no patients", 0, 0, { size: 12, color: D.COL.muted, maxW: 200 });
            ctx.restore();
          } else {
            D.label(ctx, "no patients", x + w / 2, P.py(f, 0.55), { size: 12, color: D.COL.muted, maxW: w });
          }
        }
        D.label(ctx, letter, x + w / 2, below + 14, { size: 14, bold: true, color });
        if (phone) {
          const [ok, of] = count.split(" / ");
          D.label(ctx, ok, x + w / 2, below + 34, { size: 12, color: D.COL.muted, mono: true });
          D.label(ctx, `/${of}`, x + w / 2, below + 49, { size: 12, color: D.COL.muted, mono: true });
        } else {
          D.label(ctx, count, x + w / 2, below + 32, { size: 12, color: D.COL.muted, mono: true, maxW: w + 16 });
        }
      });
      D.label(ctx, name, P.px(f, i + 0.5), below + (phone ? 72 : 54), { size: 13, bold: i === 2, maxW: 230, grow: "down" });
      if (i === 2) D.dashed(ctx, [[P.px(f, 2), f.y], [P.px(f, 2), below + (phone ? 96 : 60)]], D.COL.line, 1.5, [4, 4]);
    });
    D.label(ctx, paradox ? "A is better in both kinds of case and still looks worse overall" : "the value axis starts at 50 %", 450, phone ? 446 : 414, { size: 13, color: paradox ? D.COL.bad : D.COL.muted, bold: paradox, maxW: 800 });
  };

  return (
    <>
      <LabCanvas
        regions={R_SIMPSON}
        draw={draw}
        label="Three pairs of bars for the recovery rates of treatment A and treatment B: among mild cases, among severe cases and among all patients together, with the counts under each bar"
      />
      <Controls>
        <Slider label="Treatment A: share of severe cases among its 400 patients" min={0} max={100} step={5} value={sevA} onChange={setSevA} fmt={(v) => `${v} %`} />
        <Slider label="Treatment B: share of severe cases among its 400 patients" min={0} max={100} step={5} value={sevB} onChange={setSevB} fmt={(v) => `${v} %`} />
      </Controls>
      <Readouts>
        <Readout label="Mild cases: A / B" value={`${fmtPct(RATE.A.mild, 0)} / ${fmtPct(RATE.B.mild, 0)}`} />
        <Readout label="Severe cases: A / B" value={`${fmtPct(RATE.A.severe, 0)} / ${fmtPct(RATE.B.severe, 0)}`} />
        <Readout label="All patients: A" value={fmtPct(a.overall)} />
        <Readout label="All patients: B" value={fmtPct(b.overall)} />
        <Readout label="Better within each kind of case" value="A" tone="good" />
        <Readout label="Looks better overall" value={Math.abs(a.overall - b.overall) < 1e-9 ? "neither" : paradox ? "B" : "A"} tone={paradox ? "warn" : "good"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.3b — Let a coin decide. 200 invented people, half of them fit to
 * begin with. The treatment is handed out by a coin or chosen by the
 * people themselves; the observed difference is set against the true
 * effect.
 * ===================================================================== */

export function RandomiseLab() {
  const s = useSeed();
  const [method, setMethod] = useState<"coin" | "choice">("coin");
  const [effect, setEffect] = useState(3);
  const [reveal, setReveal] = useState(false);
  const people = assign(method, effect, s.seed);
  const treated = people.filter((p) => p.treated);
  const control = people.filter((p) => !p.treated);
  const mT = mean(treated.map((p) => p.outcome));
  const mC = mean(control.map((p) => p.outcome));
  const fitT = treated.filter((p) => p.fit).length / Math.max(1, treated.length);
  const fitC = control.filter((p) => p.fit).length / Math.max(1, control.length);

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const ax = (v: number) => 150 + ((v - 30) / 50) * 690;
    // phone layout: the captions of a strip stand higher, clear of the piles that the squeeze moves under them
    const up = D.narrow() ? 64 : 0;
    const strip = (grp: typeof people, y: number, name: string, m: number, fitShare: number) => {
      D.label(ctx, name, 30, y - 60 - up, { size: 13, bold: true, align: "left", maxW: 230 });
      D.label(ctx, `n = ${grp.length}`, 30, y - 40 - up, { size: 12, color: D.COL.muted, align: "left", mono: true });
      if (reveal) D.label(ctx, `${ctl("fit to begin with:")} ${fmtPct(fitShare, 0)}`, 30, y - 20 - up, { size: 12, color: D.COL.good, align: "left", maxW: 200, grow: "down" });
      D.wire(ctx, [[ax(30), y], [ax(80), y]], D.COL.line, 1.5);
      const piles = new Map<number, number>();
      grp.forEach((p) => {
        const k = Math.round(p.outcome);
        const level = piles.get(k) ?? 0;
        piles.set(k, level + 1);
        if (k < 30 || k > 80) return;
        D.dot(ctx, ax(k), y - 6 - level * 8.5, 4, reveal ? (p.fit ? D.COL.good : D.COL.s3) : D.COL.s1);
      });
      D.poly(ctx, [[ax(m), y + 3], [ax(m) - 7, y + 16], [ax(m) + 7, y + 16]], D.COL.text);
      D.label(ctx, fmtNum(m, 1), ax(m), y + 28, { size: 13, bold: true, mono: true });
    };
    strip(treated, 170, "treated", mT, fitT);
    strip(control, 350, "not treated", mC, fitC);
    for (let v = 30; v <= 80; v += 10) D.label(ctx, String(v), ax(v), 406, { size: 12, color: D.COL.muted, mono: true });
    D.label(ctx, "score after the study (invented)", 495, 424, { size: 12, color: D.COL.muted, maxW: 500 });
    if (reveal) {
      P.legend(ctx, 560, 30, [
        [D.COL.good, "fit to begin with"],
        [D.COL.s3, "not fit"],
      ]);
    }
  };

  return (
    <>
      <LabCanvas
        regions={R_RANDOMISE}
        draw={draw}
        label="Two rows of stacked dots for the scores of the treated and the untreated people of an invented study, each with a marker at its mean; when the hidden variable is revealed, the dots are coloured by whether the person was fit to begin with"
      />
      <Controls>
        <Segmented
          label="Who gets the treatment"
          options={[
            { value: "coin", label: "A coin decides" },
            { value: "choice", label: "People choose themselves" },
          ]}
          value={method}
          onChange={setMethod}
        />
        <Slider label="True effect of the treatment (points)" min={0} max={10} step={1} value={effect} onChange={setEffect} />
        <Toggle label="Hidden variable: fitness at the start" value={reveal} onChange={setReveal} on="revealed" off="hidden" />
        <SeedBar s={s} label="New study" />
      </Controls>
      <Readouts>
        <Readout label="Treated / not treated" value={`${treated.length} / ${control.length}`} />
        <Readout label="Observed difference of the means" value={fmtSigned(mT - mC, 2)} tone="amber" />
        <Readout label="True effect" value={fmtSigned(effect, 2)} tone="good" />
        <Readout label="The study is off by" value={fmtSigned(mT - mC - effect, 2)} tone={Math.abs(mT - mC - effect) > 2.5 ? "warn" : undefined} />
        <Readout label="Fit at the start: treated / not treated" value={reveal ? `${fmtPct(fitT, 0)} / ${fmtPct(fitC, 0)}` : "hidden"} />
        <Readout label="People" value={fmtInt(people.length)} />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

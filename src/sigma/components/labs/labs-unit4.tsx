"use client";

import { useState } from "react";
import { Actions, Controls, PickSlider, Readout, Readouts, Segmented, Slider } from "@/sigma/components/controls";
import { LabCanvas, SeedBar, SeedReadout, backdrop, useSeed, type Region } from "@/sigma/components/labs/common";
import { histogram, mean } from "@/sigma/lib/stats/describe";
import { tCrit } from "@/sigma/lib/stats/dist";
import { POP_MEAN, experimentData, intervalBatch, pValues, powerApprox, shuffleDiffs, shuffleOnce, welch, type Population } from "@/sigma/lib/stats/sims";
import { fmtInt, fmtNum, fmtP, fmtPct, fmtSigned } from "@/sigma/lib/sim/helpers";
import { tl as ctl } from "@/sigma/lib/labStrings";
import * as D from "@/sigma/lib/sim/draw";
import * as P from "@/sigma/lib/sim/plot";

/* The phone layouts of this unit's labs: the parts of the 900 × 440 design that LabCanvas stacks (see Region in common.tsx). */
const R_INTERVALS: Region[] = [{ x: 80, y: 16, w: 780, h: 386, padL: 50, padR: 10 }];
const R_PERMUTATION: Region[] = [
  { x: 6, y: 14, w: 504, h: 446 },
  { x: 520, y: 26, w: 340, h: 380, padL: 20, padR: 20, sy: 0.8 },
];
const R_NOISE: Region[] = [{ x: 34, y: 0, w: 832, h: 524, padL: 2, padR: 2 }];
const R_POWER: Region[] = [
  { x: 80, y: 20, w: 360, h: 386, padL: 22, padR: 22, sy: 0.8 },
  { x: 540, y: 20, w: 310, h: 386, padL: 44, padR: 20, sy: 0.8 },
];

/* =====================================================================
 * Lab 4.1 — A hundred intervals. 100 samples from a population whose mean
 * is known to the lab; each gives a confidence interval, and the ones
 * that miss the true mean are counted.
 * ===================================================================== */

const CI_SIZES = [5, 10, 20, 30, 50, 100];
const CI_LEVELS = [0.8, 0.9, 0.95, 0.99];

export function IntervalsLab() {
  const s = useSeed();
  const [pop, setPop] = useState<Population>("bell");
  const [ni, setNi] = useState(3);
  const [li, setLi] = useState(2);
  const n = CI_SIZES[ni];
  const conf = CI_LEVELS[li];
  const batch = intervalBatch(pop, n, conf, 100, s.seed);
  const covered = batch.filter((i) => i.covers).length;
  // every batch drawn so far with these settings
  let allCovered = 0;
  for (let k = s.home; k <= s.seed; k++) allCovered += k === s.seed ? covered : intervalBatch(pop, n, conf, 100, k).filter((i) => i.covers).length;
  const all = 100 * (s.seed - s.home + 1);
  const width = mean(batch.map((i) => i.hi - i.lo));
  const half = Math.min(32, Math.max(6, (2.4 * tCrit(n - 1, conf) * 10) / Math.sqrt(n)));

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const f: P.Frame = { x: 80, y: 50, w: 780, h: 310, x0: 0, x1: 100, y0: POP_MEAN - half, y1: POP_MEAN + half };
    const step = half > 20 ? 10 : half > 10 ? 5 : 2;
    const yTicks: number[] = [];
    for (let v = Math.ceil((POP_MEAN - half) / step) * step; v <= POP_MEAN + half; v += step) yTicks.push(v);
    P.axes(ctx, f, { yTicks, xLabel: "100 samples, each with its interval", yLabel: "value", title: `${fmtPct(conf, 0)} ${ctl("confidence intervals for the mean")}` });
    ctx.save();
    ctx.beginPath();
    ctx.rect(f.x, f.y, f.w, f.h);
    ctx.clip();
    batch.forEach((iv, i) => {
      const x = P.px(f, i + 0.5);
      const color = iv.covers ? D.alpha(D.COL.s1, 0.85) : D.COL.bad;
      D.wire(ctx, [[x, P.py(f, iv.lo)], [x, P.py(f, iv.hi)]], color, iv.covers ? 2.5 : 4);
      D.dot(ctx, x, P.py(f, iv.mean), 2.5, iv.covers ? D.COL.text : D.COL.bad);
    });
    ctx.restore();
    P.hline(ctx, f, POP_MEAN, D.COL.good);
    P.legend(ctx, 90, 412, [
      [D.COL.good, "true mean"],
      [D.COL.s1, "interval contains the true mean"],
      [D.COL.bad, "interval misses it"],
    ]);
  };

  return (
    <>
      <LabCanvas
        regions={R_INTERVALS}
        draw={draw}
        label="One hundred confidence intervals as vertical lines, each from its own random sample, with a level line at the true mean; intervals that do not reach the line are drawn in red"
      />
      <Controls>
        <Segmented
          label="Population"
          options={[
            { value: "bell", label: "Bell-shaped" },
            { value: "skewed", label: "Skewed" },
          ]}
          value={pop}
          onChange={setPop}
        />
        <PickSlider label="Sample size n" values={CI_SIZES} index={ni} onChange={setNi} fmt={(v) => String(v)} />
        <PickSlider label="Confidence level" values={CI_LEVELS} index={li} onChange={setLi} fmt={(v) => fmtPct(v, 0)} />
        <SeedBar s={s} label="100 new samples" />
      </Controls>
      <Readouts>
        <Readout label="These 100 intervals: contain the true mean" value={`${covered} / 100`} tone={covered < 100 * conf - 6 ? "warn" : "good"} />
        <Readout label="All batches so far" value={`${fmtInt(allCovered)} / ${fmtInt(all)} = ${fmtPct(allCovered / all)}`} tone="amber" />
        <Readout label="Promised by the method" value={fmtPct(conf, 0)} />
        <Readout label="Average width of an interval" value={fmtNum(width, 2)} />
        <Readout label="Multiplier t*" value={fmtNum(tCrit(n - 1, conf), 3)} />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.2 — Shuffle the labels. A permutation test run one shuffle at a
 * time: the null distribution of the difference grows, and the observed
 * difference is located in it.
 * ===================================================================== */

type Effect = "clear" | "small" | "none";

export function PermutationLab() {
  const s = useSeed();
  const [effect, setEffect] = useState<Effect>("clear");
  const [k, setK] = useState(0);
  const { a, b } = experimentData(effect, s.seed);
  const pooled = [...a, ...b];
  const obs = mean(a) - mean(b);
  const diffs = shuffleDiffs(a, b, s.seed, k);
  const extreme = diffs.filter((d) => Math.abs(d) >= Math.abs(obs) - 1e-9).length;
  const last = k > 0 ? shuffleOnce(a, b, s.seed, k - 1) : null;
  const binW = 0.5;
  const counts = histogram(diffs, -10, binW, 40);

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const ax = (v: number) => 110 + (v / 30) * 290;
    // one row of dots: stacked where values repeat
    const row = (values: number[], fromA: boolean[], y: number, name: string, m: number) => {
      D.label(ctx, name, 100, y - 8, { size: 12, align: "right", maxW: 76 });
      D.wire(ctx, [[ax(0), y], [ax(30), y]], D.COL.line, 1);
      const seen = new Map<number, number>();
      values.forEach((v, i) => {
        const level = seen.get(v) ?? 0;
        seen.set(v, level + 1);
        D.dot(ctx, ax(v), y - 7 - level * 11, 5, fromA[i] ? D.COL.accent : D.COL.s1);
      });
      D.poly(ctx, [[ax(m), y + 2], [ax(m) - 6, y + 13], [ax(m) + 6, y + 13]], D.COL.text);
    };
    D.label(ctx, "the experiment (invented data)", 250, 34, { size: 13, bold: true, maxW: 380 });
    row(a, a.map(() => true), 100, "with nap", mean(a));
    row(b, b.map(() => false), 160, "without", mean(b));
    D.label(ctx, `${ctl("difference of the means:")} ${fmtSigned(obs, 2)}`, 250, 190, { size: 13, color: D.COL.good, maxW: 380 });
    if (last) {
      D.label(ctx, `${ctl("shuffle")} ${fmtInt(k)}: ${ctl("the same 20 scores, labels dealt at random")}`, 250, 232, { size: 13, bold: true, maxW: 400 });
      const ga = last.order.slice(0, a.length);
      const gb = last.order.slice(a.length);
      row(ga.map((i) => pooled[i]), ga.map((i) => i < a.length), 300, "“nap”", mean(ga.map((i) => pooled[i])));
      row(gb.map((i) => pooled[i]), gb.map((i) => i < a.length), 360, "“none”", mean(gb.map((i) => pooled[i])));
      D.label(ctx, `${ctl("difference of the means:")} ${fmtSigned(last.diff, 2)}`, 250, 390, { size: 13, color: D.COL.amber, maxW: 380 });
    } else {
      D.wrapText(ctx, "If the nap did nothing, the labels would be arbitrary. Shuffle them and see what differences chance alone produces.", 60, 260, 380, 20, { size: 13, color: D.COL.muted });
    }
    for (let v = 0; v <= 30; v += 10) D.label(ctx, String(v), ax(v), 414, { size: 12, color: D.COL.muted, mono: true });
    if (D.narrow()) D.label(ctx, "words remembered", 250, 438, { size: 12, color: D.COL.muted, maxW: 380 });
    else D.label(ctx, "words remembered", 418, 414, { size: 12, color: D.COL.muted, align: "left", maxW: 110 });
    // the null distribution
    const f: P.Frame = { x: 520, y: 60, w: 340, h: 290, x0: -10, x1: 10, y0: 0, y1: Math.max(5, ...counts) * 1.12 };
    P.axes(ctx, f, { xTicks: [-10, -5, 0, 5, 10], fmtX: (v) => String(v).replace("-", "−"), xLabel: "difference after shuffling", title: "what chance alone produces", grid: false });
    const far = counts.map((c, i) => (Math.abs(-10 + (i + 0.5) * binW) >= Math.abs(obs) - binW / 2 ? c : 0));
    P.bars(ctx, f, counts, -10, binW, D.alpha(D.COL.s3, 0.75), 1);
    P.bars(ctx, f, far, -10, binW, D.COL.bad, 1);
    P.vline(ctx, f, obs, D.COL.good, "observed");
    P.vline(ctx, f, -obs, D.alpha(D.COL.good, 0.6));
  };

  const add = (m: number) => setK(Math.min(5000, k + m));
  return (
    <>
      <LabCanvas
        regions={R_PERMUTATION}
        draw={draw}
        label="On the left the scores of the two groups of an experiment as dots and, below them, the same scores with the group labels shuffled; on the right a histogram of the differences produced by all shuffles so far, with the observed difference marked"
      />
      <Controls>
        <Segmented
          label="The data"
          options={[
            { value: "clear", label: "Clear difference" },
            { value: "small", label: "Small difference" },
            { value: "none", label: "No real difference" },
          ]}
          value={effect}
          onChange={(v) => {
            setEffect(v);
            setK(0);
          }}
        />
        <Actions
          label="Shuffle the labels"
          actions={[
            { label: "Once", onClick: () => add(1), disabled: k >= 5000 },
            { label: "100 times", onClick: () => add(100), disabled: k >= 5000 },
            { label: "1,000 times", onClick: () => add(1000), disabled: k >= 5000 },
            { label: "↺ Back to 0", onClick: () => setK(0), disabled: k === 0 },
          ]}
        />
        <SeedBar s={s} label="New data" />
      </Controls>
      <Readouts>
        <Readout label="Observed difference" value={fmtSigned(obs, 2)} tone="good" />
        <Readout label="Shuffles so far" value={fmtInt(k)} />
        <Readout label="Latest shuffled difference" value={last ? fmtSigned(last.diff, 2) : "–"} />
        <Readout label="Shuffles at least as extreme as observed" value={k ? fmtInt(extreme) : "–"} />
        <Readout label="p-value (their share)" value={k ? fmtP(extreme / k) : "–"} tone="amber" />
        <Readout label="For comparison: t test" value={`p = ${fmtP(welch(a, b).p)}`} />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.3 — Twenty tests on nothing. Every test compares two groups
 * drawn from the same population, so every "discovery" is a false alarm.
 * ===================================================================== */

type Rule = "a05" | "a01" | "bonf";
const RULE_ALPHA: Record<Rule, number> = { a05: 0.05, a01: 0.01, bonf: 0.05 / 20 };

export function NoiseTestsLab() {
  const s = useSeed();
  const [rule, setRule] = useState<Rule>("a05");
  const alpha = RULE_ALPHA[rule];
  const ps = pValues(20, 20, 0, s.seed);
  const found = ps.filter((p) => p < alpha).length;
  let allFound = 0;
  let batchesWith = 0;
  const batches = s.seed - s.home + 1;
  for (let k = s.home; k <= s.seed; k++) {
    const c = (k === s.seed ? ps : pValues(20, 20, 0, k)).filter((p) => p < alpha).length;
    allFound += c;
    if (c > 0) batchesWith++;
  }

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    D.label(ctx, "20 comparisons of two groups that do not differ at all", 450, 34, { size: 14, bold: true, maxW: 800 });
    // five tiles to a row on a desktop, four in the phone layout (a tile has to hold "p = 0.123" at a legible size)
    const cols = D.narrow() ? 4 : 5;
    const pitch = 830 / cols;
    const w = pitch - 12;
    ps.forEach((p, i) => {
      const x = 40 + (i % cols) * pitch;
      const y = 60 + Math.floor(i / cols) * 84;
      const hit = p < alpha;
      D.cell(ctx, x, y, w, 72, "", { fill: hit ? D.alpha(D.COL.bad, 0.28) : D.COL.cell, stroke: hit ? D.COL.bad : D.COL.line, width: hit ? 3 : 1.5 });
      D.label(ctx, `${ctl("test")} ${i + 1}`, x + w / 2, y + 16, { size: 12, color: D.COL.muted, maxW: w - 14 });
      D.label(ctx, `p = ${fmtP(p)}`, x + w / 2, y + 38, { size: 16, bold: true, mono: true, color: hit ? D.COL.text : D.COL.muted, maxW: w - (D.narrow() ? 30 : 14) });
      D.label(ctx, hit ? "“significant”" : "", x + w / 2, y + 58, { size: 12, color: D.COL.bad, bold: true, maxW: w - 14 });
    });
    D.label(ctx, `${ctl("counted as a discovery when p is below")} ${alpha < 0.01 ? alpha.toFixed(4) : alpha.toFixed(2)}`, 450, 414 + (20 / cols - 4) * 84, { size: 13, color: D.COL.muted, maxW: 800 });
  };

  return (
    <>
      <LabCanvas
        regions={R_NOISE}
        draw={draw}
        label="Twenty tiles, one for each test comparing two groups drawn from the same population, each showing its p-value; tiles whose p-value is below the chosen threshold are marked as significant"
      />
      <Controls>
        <Segmented
          label="Threshold for “significant”"
          options={[
            { value: "a05", label: "0.05" },
            { value: "a01", label: "0.01" },
            { value: "bonf", label: "0.05 shared among 20 tests" },
          ]}
          value={rule}
          onChange={setRule}
        />
        <SeedBar s={s} label="20 new tests" />
      </Controls>
      <Readouts>
        <Readout label="False discoveries in these 20 tests" value={String(found)} tone={found ? "warn" : "good"} />
        <Readout label="Smallest p-value here" value={fmtP(Math.min(...ps))} />
        <Readout label="All tests so far: share “significant”" value={`${allFound} / ${fmtInt(20 * batches)} = ${fmtPct(allFound / (20 * batches))}`} tone="amber" />
        <Readout label="Batches of 20 with at least one discovery" value={`${batchesWith} / ${batches} = ${fmtPct(batchesWith / batches, 0)}`} tone="amber" />
        <Readout label="Expected share of such batches" value={fmtPct(1 - Math.pow(1 - alpha, 20))} />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.3b — Power. 1,000 simulated experiments with a real effect of a
 * chosen size and n people per group; the share that reaches
 * significance is the power.
 * ===================================================================== */

const POWER_SIZES = [5, 10, 20, 30, 50, 64, 100, 200];
const ALPHAS = [0.01, 0.05, 0.1];

export function PowerLab() {
  const s = useSeed();
  const [d, setD] = useState(0.5);
  const [ni, setNi] = useState(5);
  const [ai, setAi] = useState(1);
  const n = POWER_SIZES[ni];
  const alpha = ALPHAS[ai];
  const ps = pValues(1000, n, d, s.seed);
  const hits = ps.filter((p) => p < alpha).length;
  const counts = histogram(ps, 0, 0.05, 20);

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const f: P.Frame = { x: 80, y: 60, w: 360, h: 290, x0: 0, x1: 1, y0: 0, y1: Math.max(100, ...counts) * 1.1 };
    P.axes(ctx, f, { xTicks: [0, 0.2, 0.4, 0.6, 0.8, 1], fmtX: (v) => v.toFixed(1), xLabel: "p-value", title: "p-values of 1,000 experiments", grid: false });
    P.bars(ctx, f, counts, 0, 0.05, D.alpha(D.COL.s3, 0.8), 2);
    // the significant part: p below alpha
    ctx.fillStyle = D.COL.accent;
    const xa = P.px(f, 0);
    const xb = P.px(f, alpha);
    const topY = P.py(f, hits);
    ctx.fillRect(xa + 1, topY, Math.max(2, xb - xa - 2), P.py(f, 0) - topY);
    P.vline(ctx, f, alpha, D.COL.text, `α = ${alpha.toFixed(2)}`);
    // power against sample size
    const g: P.Frame = { x: 540, y: 60, w: 310, h: 290, x0: 4, x1: 250, y0: 0, y1: 1, logX: true };
    P.axes(ctx, g, { xTicks: [5, 10, 20, 50, 100, 200], yTicks: [0, 0.2, 0.4, 0.6, 0.8, 1], fmtY: (v) => v.toFixed(1), xLabel: "people per group", title: "power for this effect size" });
    const curve: Array<[number, number]> = [];
    for (let m = 4; m <= 250; m += m < 30 ? 1 : 5) curve.push([m, powerApprox(d, m, alpha)]);
    P.line(ctx, g, curve, D.COL.good, 2.5);
    P.hline(ctx, g, 0.8, D.COL.muted, "0.8");
    P.mark(ctx, g, n, hits / 1000, D.COL.accent, 6);
    P.legend(ctx, 90, 412, [
      [D.COL.accent, "significant experiments"],
      [D.COL.good, "power by the formula"],
    ]);
  };

  return (
    <>
      <LabCanvas
        regions={R_POWER}
        draw={draw}
        label="On the left a histogram of the p-values of 1,000 simulated experiments with the part below the threshold picked out; on the right a curve of power against the number of people per group, with a dot for the simulated value"
      />
      <Controls>
        <Slider label="True effect size d (in standard deviations)" min={0} max={1.2} step={0.1} value={d} onChange={setD} fmt={(v) => v.toFixed(1)} />
        <PickSlider label="People per group" values={POWER_SIZES} index={ni} onChange={setNi} fmt={(v) => String(v)} />
        <PickSlider label="Threshold α" values={ALPHAS} index={ai} onChange={setAi} fmt={(v) => v.toFixed(2)} />
        <SeedBar s={s} label="1,000 new experiments" />
      </Controls>
      <Readouts>
        <Readout label={d === 0 ? "No real effect: false alarms" : "Experiments that found the effect"} value={`${hits} / 1,000`} />
        <Readout label={d === 0 ? "False-alarm rate (simulated)" : "Power (simulated)"} value={fmtPct(hits / 1000)} tone={d === 0 ? "warn" : hits >= 800 ? "good" : "amber"} />
        <Readout label="By the formula" value={fmtPct(powerApprox(d, n, alpha))} />
        <Readout label={d === 0 ? "Correctly found nothing" : "Experiments that missed it"} value={fmtPct(1 - hits / 1000)} />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

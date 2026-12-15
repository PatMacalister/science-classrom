"use client";

import { useState } from "react";
import { Actions, Controls, PickSlider, Readout, Readouts, Segmented, Slider, Toggle } from "@/sigma/components/controls";
import { LabCanvas, SeedBar, SeedReadout, backdrop, dotStack, useSeed, type Region } from "@/sigma/components/labs/common";
import { histogram, mean, quantile, sd } from "@/sigma/lib/stats/describe";
import { normalCdf, normalPdf } from "@/sigma/lib/stats/dist";
import { randExp, randNormal, stream } from "@/sigma/lib/stats/rng";
import { PARENT_MOMENTS, drawSample, parentPdf, sampleMeans, town, type Parent } from "@/sigma/lib/stats/sims";
import { fmtInt, fmtNum, fmtPct, fmtSigned } from "@/sigma/lib/sim/helpers";
import { tl as ctl } from "@/sigma/lib/labStrings";
import * as D from "@/sigma/lib/sim/draw";
import * as P from "@/sigma/lib/sim/plot";

/* The phone layouts of this unit's labs: the parts of the 900 × 440 design that LabCanvas stacks (see Region in common.tsx). */
const R_NORMAL: Region[] = [{ x: 80, y: 36, w: 770, h: 420, padL: 20, padR: 20 }];
const R_SAMPLING: Region[] = [
  { x: 18, y: 12, w: 396, h: 426, square: true },
  { x: 470, y: 12, w: 390, h: 398, padL: 16, padR: 16, sy: 0.7 },
];
const R_CLT: Region[] = [{ x: 90, y: 0, w: 760, h: 414, padL: 16, padR: 18 }];

/* =====================================================================
 * Lab 2.1 — Area under the bell. An interval in standard deviations is
 * shaded and its probability read off; invented data can be laid over the
 * curve to see where the model fits and where it does not.
 * ===================================================================== */

type Overlay = "none" | "bell" | "waiting";

/** 500 invented values in standard units (own mean 0, own standard deviation 1). */
function standardised(kind: "bell" | "waiting", seed: number): number[] {
  const r = stream(seed, kind === "bell" ? 201 : 202);
  const raw = Array.from({ length: 500 }, () => (kind === "bell" ? randNormal(r) : randExp(r)));
  const m = mean(raw);
  const s = sd(raw);
  return raw.map((v) => (v - m) / s);
}

export function NormalLab() {
  const s = useSeed();
  const [a, setA] = useState(-1);
  const [b, setB] = useState(1);
  const [overlay, setOverlay] = useState<Overlay>("none");
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const prob = normalCdf(hi) - normalCdf(lo);
  const data = overlay === "none" ? [] : standardised(overlay, s.seed);
  const inside = data.filter((z) => z >= lo && z <= hi).length;
  const binW = 0.25;
  const counts = histogram(data, -4, binW, 32);

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const dens = counts.map((c) => c / (500 * binW));
    const f: P.Frame = { x: 80, y: 50, w: 770, h: 300, x0: -4, x1: 4, y0: 0, y1: Math.max(0.45, ...dens.map((d) => d * 1.22)) };
    P.axes(ctx, f, { xTicks: [-4, -3, -2, -1, 0, 1, 2, 3, 4], fmtX: (v) => String(v).replace("-", "−"), xLabel: "standard deviations from the mean (z)", grid: false });
    if (data.length) P.bars(ctx, f, dens, -4, binW, D.alpha(D.COL.s1, 0.55), 1);
    P.fillUnder(ctx, f, (x) => normalPdf(x), lo, hi, D.alpha(D.COL.accent, 0.45));
    P.curveOf(ctx, f, (x) => normalPdf(x), D.COL.accent, 3);
    P.vline(ctx, f, lo, D.COL.text);
    P.vline(ctx, f, hi, D.COL.text);
    // the probability stands above the curve, and above the histogram bars behind it where they are taller;
    // where there is no room above them it gets a backing, so that it never sits on the bars
    const mid = (lo + hi) / 2;
    const half = D.textWidth(ctx, fmtPct(prob), { size: 16, bold: true, mono: true }) / 2 + 6;
    let clearY = P.py(f, normalPdf(mid));
    dens.forEach((d, i) => {
      const xa = P.px(f, -4 + i * binW);
      if (d > 0 && xa + P.px(f, -4 + binW) - f.x > P.px(f, mid) - half && xa < P.px(f, mid) + half) clearY = Math.min(clearY, P.py(f, d));
    });
    D.label(ctx, fmtPct(prob), P.px(f, mid), Math.max(f.y + 16, clearY - 18), {
      size: 16,
      bold: true,
      mono: true,
      plate: data.length || P.px(f, hi) - P.px(f, lo) < 2 * half ? "rgba(11,17,25,0.9)" : undefined,
    });
    // the same axis as a test score with mean 100 and standard deviation 15
    for (let z = -4; z <= 4; z++) D.label(ctx, String(100 + 15 * z), P.px(f, z), f.y + f.h + 52, { size: 12, color: D.COL.amber, mono: true });
    D.label(ctx, "as a score with mean 100 and standard deviation 15", 465, f.y + f.h + 72, { size: 12, color: D.COL.amber, maxW: 700, grow: "down" });
    if (data.length) {
      P.legend(ctx, 90, 30, [
        [D.COL.accent, "normal model"],
        [D.COL.s1, overlay === "bell" ? "500 invented measurement errors" : "500 invented waiting times"],
      ]);
    }
  };

  return (
    <>
      <LabCanvas
        regions={R_NORMAL}
        draw={draw}
        label="The bell curve of the normal distribution with the area between two chosen limits shaded and its probability written in it, optionally with a histogram of 500 invented values behind it"
      />
      <Controls>
        <Slider label="From (z)" min={-4} max={4} step={0.1} value={a} onChange={setA} fmt={(v) => fmtNum(v, 1)} />
        <Slider label="To (z)" min={-4} max={4} step={0.1} value={b} onChange={setB} fmt={(v) => fmtNum(v, 1)} />
        <Actions
          label="Quick intervals"
          actions={[1, 2, 3].map((k) => ({
            label: `± ${k}`,
            onClick: () => {
              setA(-k);
              setB(k);
            },
          }))}
        />
        <Segmented
          label="Data behind the curve"
          options={[
            { value: "none", label: "none" },
            { value: "bell", label: "Measurement errors" },
            { value: "waiting", label: "Waiting times" },
          ]}
          value={overlay}
          onChange={setOverlay}
        />
        {overlay !== "none" ? <SeedBar s={s} label="New data" /> : null}
      </Controls>
      <Readouts>
        <Readout label="Interval in z" value={`${fmtNum(lo, 1)} … ${fmtNum(hi, 1)}`} />
        <Readout label="As a score (mean 100, SD 15)" value={`${fmtNum(100 + 15 * lo, 1)} … ${fmtNum(100 + 15 * hi, 1)}`} />
        <Readout label="Normal model: probability" value={fmtPct(prob, 2)} tone="amber" />
        <Readout label="Below the interval" value={fmtPct(normalCdf(lo), 2)} />
        <Readout label="Above the interval" value={fmtPct(1 - normalCdf(hi), 2)} />
        {data.length ? (
          <Readout label="Data: share in the interval" value={`${inside} / 500 = ${fmtPct(inside / 500)}`} tone={Math.abs(inside / 500 - prob) > 0.04 ? "warn" : "good"} />
        ) : null}
        {data.length ? <SeedReadout s={s} /> : null}
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 2.2 — A town to sample. 400 invented people on a map; samples are
 * drawn at random or at the gate of the sports ground, and the sample
 * means pile up next to the true mean.
 * ===================================================================== */

const SAMPLE_SIZES = [5, 10, 20, 40];
const TOWN = town(1);
const TOWN_VALUES = TOWN.map((p) => p.value);
const TOWN_MEAN = mean(TOWN_VALUES);

/** Colour for hours of sport a week: blue (none) to orange (ten or more). */
function hoursColor(v: number): string {
  const t = Math.max(0, Math.min(1, v / 9));
  const c = (lo: number, hi: number) => Math.round(lo + (hi - lo) * t);
  return `rgb(${c(60, 249)},${c(120, 150)},${c(200, 40)})`;
}

export function SamplingLab() {
  const s = useSeed();
  const [method, setMethod] = useState<"random" | "convenience">("random");
  const [ni, setNi] = useState(1);
  const [count, setCount] = useState(30);
  const n = SAMPLE_SIZES[ni];
  const means: number[] = [];
  let lastIdx: number[] = [];
  for (let k = 0; k < count; k++) {
    lastIdx = drawSample(TOWN, n, method, s.seed, k);
    means.push(mean(lastIdx.map((i) => TOWN_VALUES[i])));
  }
  const latest = means.length ? means[means.length - 1] : NaN;
  const centre = mean(means);

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    // the town: 20 × 20 blocks
    const mx = (x: number) => 40 + x * 18;
    const my = (y: number) => 44 + y * 18;
    D.label(ctx, "the town: 400 people (invented)", 220, 28, { size: 13, color: D.COL.muted, maxW: 360 });
    const chosen = new Set(lastIdx);
    TOWN.forEach((p, i) => {
      D.dot(ctx, mx(p.x), my(p.y), chosen.has(i) ? 6 : 4, hoursColor(p.value));
      if (chosen.has(i)) D.ring(ctx, mx(p.x), my(p.y), 8, D.COL.text, 2);
    });
    D.label(ctx, "sports ground ▸", 330, 420, { size: 12, color: D.COL.amber, maxW: 160 });
    // colour key
    for (let v = 0; v <= 8; v += 2) {
      D.dot(ctx, 44 + v * 14, 420, 5, hoursColor(v));
    }
    D.label(ctx, "0 … 8+ h", 196, 420, { size: 12, color: D.COL.muted, maxW: 90 });
    // sample means
    const ax = (v: number) => 470 + (v / 10) * 390;
    D.label(ctx, "means of the samples drawn so far", 665, 28, { size: 13, color: D.COL.muted, maxW: 400 });
    D.wire(ctx, [[470, 350], [860, 350]], D.COL.line, 1.5);
    for (let v = 0; v <= 10; v += 2) {
      D.wire(ctx, [[ax(v), 350], [ax(v), 356]], D.COL.line, 1.5);
      D.label(ctx, String(v), ax(v), 368, { size: 12, color: D.COL.muted, mono: true });
    }
    D.label(ctx, "hours of sport a week", 665, 392, { size: 12, color: D.COL.muted, maxW: 380 });
    dotStack(ctx, means, ax, 348, { step: 0.1, r: 3.5, color: method === "random" ? D.COL.s1 : D.COL.accent, maxH: 270 });
    D.dashed(ctx, [[ax(TOWN_MEAN), 50], [ax(TOWN_MEAN), 350]], D.COL.good, 2, [6, 4]);
    D.label(ctx, "true mean of the town", ax(TOWN_MEAN) + 8, 60, { size: 12, color: D.COL.good, align: "left", maxW: 210 });
    if (means.length) {
      D.poly(ctx, [[ax(latest), 352], [ax(latest) - 7, 340], [ax(latest) + 7, 340]], D.COL.text);
    }
  };

  return (
    <>
      <LabCanvas
        regions={R_SAMPLING}
        draw={draw}
        label="A map of a town of 400 people coloured by their hours of sport a week, with the latest sample ringed, and beside it a pile of dots for the means of all samples drawn so far against the true mean of the town"
      />
      <Controls>
        <Segmented
          label="How the sample is chosen"
          options={[
            { value: "random", label: "At random from the whole town" },
            { value: "convenience", label: "Whoever is at the sports ground" },
          ]}
          value={method}
          onChange={setMethod}
        />
        <PickSlider label="Sample size" values={SAMPLE_SIZES} index={ni} onChange={setNi} fmt={(v) => String(v)} />
        <Actions
          label="Draw"
          actions={[
            { label: "1 sample", onClick: () => setCount(count + 1), disabled: count >= 500 },
            { label: "50 samples", onClick: () => setCount(Math.min(500, count + 50)), disabled: count >= 500 },
            { label: "↺ Back to 0", onClick: () => setCount(0), disabled: count === 0 },
          ]}
        />
        <SeedBar s={s} label="New series" />
      </Controls>
      <Readouts>
        <Readout label="True mean of the town" value={`${fmtNum(TOWN_MEAN, 2)} h`} tone="good" />
        <Readout label="Latest sample mean" value={count ? `${fmtNum(latest, 2)} h` : "–"} />
        <Readout label="Samples drawn" value={String(count)} />
        <Readout label="Mean of the sample means" value={count ? `${fmtNum(centre, 2)} h` : "–"} />
        <Readout label="Off target on average (bias)" value={count ? `${fmtSigned(centre - TOWN_MEAN, 2)} h` : "–"} tone={count && Math.abs(centre - TOWN_MEAN) > 0.5 ? "warn" : undefined} />
        <Readout label="Scatter of the sample means (SD)" value={count > 1 ? `${fmtNum(sd(means), 2)} h` : "–"} />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 2.3 — The central limit theorem. Many samples of size n from a
 * chosen parent distribution; the histogram of their means is set
 * against the normal curve with standard deviation σ/√n.
 * ===================================================================== */

const CLT_SIZES = [1, 2, 5, 10, 30, 100];
const CLT_REPS = [100, 1000, 10000];

export function CltLab() {
  const s = useSeed();
  const [parent, setParent] = useState<Parent>("skewed");
  const [ni, setNi] = useState(4);
  const [ri, setRi] = useState(1);
  const [zoom, setZoom] = useState(false);
  const n = CLT_SIZES[ni];
  const reps = CLT_REPS[ri];
  const means = Array.from(sampleMeans(parent, n, reps, s.seed));
  const mo = PARENT_MOMENTS[parent];
  const se = mo.sigma / Math.sqrt(n);
  const heavy = parent === "heavy";
  const lo = zoom && !heavy ? mo.mu - 4.5 * se : 0;
  const hi = zoom && !heavy ? mo.mu + 4.5 * se : 10;
  const bins = 50;
  const binW = (hi - lo) / bins;
  const counts = histogram(means, lo, binW, bins);
  const outside = means.filter((v) => v < lo || v > hi).length;
  const iqr = quantile(means, 0.75) - quantile(means, 0.25);

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    // the parent distribution
    const pf: P.Frame = { x: 90, y: 44, w: 760, h: 92, x0: 0, x1: 10, y0: 0, y1: parent === "skewed" ? 0.55 : parent === "uniform" ? 0.16 : 0.36 };
    P.axes(ctx, pf, { xTicks: [0, 2, 4, 6, 8, 10], title: "one value: the distribution the data come from", grid: false });
    P.fillUnder(ctx, pf, (x) => parentPdf(parent, x), 0, 10, D.alpha(D.COL.s1, 0.35));
    P.curveOf(ctx, pf, (x) => parentPdf(parent, x), D.COL.s1, 2.5);
    // the means
    // heavy tails: headroom for the note that stands where the other views have their curve
    const top = Math.max(4, ...counts) * (heavy ? 1.5 : 1.12);
    const f: P.Frame = { x: 90, y: 200, w: 760, h: 170, x0: lo, x1: hi, y0: 0, y1: top };
    const ticks = zoom && !heavy ? [-4, -2, 0, 2, 4].map((k) => mo.mu + k * se) : [0, 2, 4, 6, 8, 10];
    P.axes(ctx, f, { xTicks: ticks, fmtX: (v) => (zoom && !heavy ? v.toFixed(2) : String(v)), xLabel: "mean of one sample", grid: false });
    D.label(ctx, `${ctl("means of")} ${fmtInt(reps)} ${ctl("samples of size")} ${n}`, 470, 186, { size: 13, bold: true, maxW: 740 });
    P.bars(ctx, f, counts, lo, binW, D.COL.accent, 1);
    if (!heavy) P.curveOf(ctx, f, (x) => reps * binW * normalPdf(x, mo.mu, se), D.COL.text, 2, [6, 4]);
    else D.label(ctx, "no normal curve: this distribution has no finite variance", 470, 214, { size: 12, color: D.COL.bad, maxW: 700 });
    if (!heavy) {
      P.legend(ctx, 100, 420, [
        [D.COL.accent, "means of the samples"],
        [D.COL.text, "normal curve with σ/√n"],
      ]);
    }
  };

  return (
    <>
      <LabCanvas
        regions={R_CLT}
        draw={draw}
        label="Above, the distribution single values are drawn from; below, a histogram of the means of many samples of size n from it, with the normal curve the central limit theorem predicts"
      />
      <Controls>
        <Segmented
          label="The data come from"
          options={[
            { value: "uniform", label: "Uniform" },
            { value: "skewed", label: "Skewed" },
            { value: "bimodal", label: "Two humps" },
            { value: "heavy", label: "Heavy tails" },
          ]}
          value={parent}
          onChange={setParent}
        />
        <PickSlider label="Sample size n" values={CLT_SIZES} index={ni} onChange={setNi} fmt={(v) => String(v)} />
        <PickSlider label="Number of samples" values={CLT_REPS} index={ri} onChange={setRi} fmt={(v) => fmtInt(v)} />
        <Toggle label="Horizontal axis" value={zoom} onChange={setZoom} on="zoomed in on the means" off="same as above" />
        <SeedBar s={s} label="New samples" />
      </Controls>
      <Readouts>
        <Readout label="Mean of the distribution" value={heavy ? "none" : fmtNum(mo.mu, 2)} />
        <Readout label="Mean of the sample means" value={fmtNum(mean(means), heavy ? 1 : 3)} />
        <Readout label="SD of the sample means" value={heavy ? "–" : sd(means).toFixed(3)} tone="amber" />
        <Readout label="Predicted: σ / √n" value={heavy ? "none" : se.toFixed(3)} tone="good" />
        <Readout label="Middle half of the means (IQR)" value={iqr.toFixed(3)} tone={heavy ? "warn" : undefined} />
        <Readout label="Means outside the picture" value={fmtInt(outside)} tone={outside > reps / 50 ? "warn" : undefined} />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

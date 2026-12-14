"use client";

import { useState } from "react";
import SimCanvas, { type PointerInfo } from "@/shared/SimCanvas";
import { Actions, Controls, Readout, Readouts, Segmented, Slider, useTl } from "@/biome/components/controls";
import { clamp, fmtInt, gauss, rng } from "@/biome/lib/sim/helpers";
import * as D from "@/biome/lib/sim/draw";
import * as P from "@/biome/lib/sim/plot";

/* =====================================================================
 * Lab 6.1 — Sampling a virtual meadow with quadrats. Two sites hold the
 * same eight species and the same number of plants; at site A the species
 * are equally common, at site B one dominates. The lab counts what falls
 * inside the quadrats you throw and computes richness, Simpson's index
 * 1 − Σ n(n − 1)/N(N − 1), Shannon's H′ = −Σ p ln p and evenness
 * J′ = H′ / ln S.
 * ===================================================================== */

const QD_SPECIES = 8;
const QD_COUNTS: Record<"A" | "B", number[]> = {
  A: [150, 150, 150, 150, 150, 150, 150, 150],
  B: [780, 180, 90, 60, 36, 24, 18, 12],
};
const QD_COLORS = ["#e6ecf3", "#f6b26b", "#c792ea", "#f26d6d", "#4cc9f0", "#fde047", "#ff8fc7", "#7f9cff"];
const QD_X = 20;
const QD_Y = 20;
const QD_W = 540;
const QD_H = 400;
const PX_PER_M = 27; // the meadow is 20 m by about 15 m

interface Plant {
  x: number;
  y: number;
  k: number;
}

function meadow(site: "A" | "B"): Plant[] {
  const rand = rng(site === "A" ? 4211 : 9133);
  const out: Plant[] = [];
  QD_COUNTS[site].forEach((n, k) => {
    for (let i = 0; i < n; i++) out.push({ x: QD_X + rand() * QD_W, y: QD_Y + rand() * QD_H, k });
  });
  return out;
}
const MEADOWS = { A: meadow("A"), B: meadow("B") };

function indices(counts: number[]) {
  const N = counts.reduce((s, v) => s + v, 0);
  const found = counts.filter((v) => v > 0).length;
  const simpson = N > 1 ? 1 - counts.reduce((s, n) => s + n * (n - 1), 0) / (N * (N - 1)) : NaN;
  const shannon = N > 0 ? -counts.reduce((s, n) => s + (n > 0 ? (n / N) * Math.log(n / N) : 0), 0) : NaN;
  const evenness = found > 1 ? shannon / Math.log(found) : NaN;
  return { N, found, simpson, shannon, evenness };
}

function tally(site: "A" | "B", quads: Array<[number, number]>, half: number): number[] {
  const counts = Array<number>(QD_SPECIES).fill(0);
  for (const [qx, qy] of quads) {
    for (const p of MEADOWS[site]) if (Math.abs(p.x - qx) <= half && Math.abs(p.y - qy) <= half) counts[p.k]++;
  }
  return counts;
}

function drawPlant(ctx: CanvasRenderingContext2D, p: Plant, r: number) {
  ctx.fillStyle = QD_COLORS[p.k];
  ctx.beginPath();
  // three shapes, so that the species do not differ by colour alone
  if (p.k % 3 === 0) ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
  else if (p.k % 3 === 1) ctx.rect(p.x - r, p.y - r, 2 * r, 2 * r);
  else {
    ctx.moveTo(p.x, p.y - r * 1.3);
    ctx.lineTo(p.x + r * 1.2, p.y + r);
    ctx.lineTo(p.x - r * 1.2, p.y + r);
    ctx.closePath();
  }
  ctx.fill();
}

const QD_BARS: P.Frame = { x: 640, y: 50, w: 230, h: 130, x0: 0, x1: 8, y0: 0, y1: 1 };
const QD_ACC: P.Frame = { x: 640, y: 260, w: 230, h: 110, x0: 0, x1: 20, y0: 0, y1: 8 };

export function QuadratLab() {
  const [site, setSite] = useState<"A" | "B">("A");
  const [side, setSide] = useState(1);
  const [quads, setQuads] = useState<Record<"A" | "B", Array<[number, number]>>>({ A: [], B: [] });

  const half = (side * PX_PER_M) / 2;
  const mine = quads[site];
  const counts = tally(site, mine, half);
  const now = indices(counts);
  const whole = indices(QD_COUNTS[site]);
  /** Species found after each quadrat, for a site. */
  const accumulation = (s: "A" | "B") => quads[s].map((_, i) => indices(tally(s, quads[s].slice(0, i + 1), half)).found);

  const add = (s: "A" | "B", x: number, y: number) => {
    const q: [number, number] = [clamp(x, QD_X + half, QD_X + QD_W - half), clamp(y, QD_Y + half, QD_Y + QD_H - half)];
    setQuads((prev) => ({ ...prev, [s]: [...prev[s], q] }));
  };
  /** Random throws come from a seeded sequence, so the nth throw at a site always lands in the same place. */
  const throwRandom = (n: number) => {
    const rand = rng((site === "A" ? 17 : 29) * 1000 + mine.length);
    for (let i = 0; i < n; i++) add(site, QD_X + rand() * QD_W, QD_Y + rand() * QD_H);
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    ctx.fillStyle = "#1a2a14";
    ctx.beginPath();
    ctx.roundRect(QD_X - 10, QD_Y - 10, QD_W + 20, QD_H + 20, 8);
    ctx.fill();
    for (const p of MEADOWS[site]) drawPlant(ctx, p, 3);
    for (const [qx, qy] of mine) {
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.fillRect(qx - half, qy - half, 2 * half, 2 * half);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.strokeRect(qx - half, qy - half, 2 * half, 2 * half);
    }

    D.panel(ctx, 580, 10, 310, 420);
    const top = Math.max(4, Math.ceil(Math.max(...counts) / 4) * 4);
    const bars = { ...QD_BARS, y1: top };
    P.axes(ctx, bars, { yTicks: [0, top / 2, top], title: "plants counted, by species" });
    counts.forEach((n, k) => {
      const t = P.py(bars, n);
      ctx.fillStyle = QD_COLORS[k];
      ctx.fillRect(P.px(bars, k + 0.15), t, (bars.w / 8) * 0.7, P.py(bars, 0) - t);
      drawPlant(ctx, { x: P.px(bars, k + 0.5), y: bars.y + bars.h + 13, k }, 5);
    });
    P.axes(ctx, QD_ACC, { xTicks: [0, 10, 20], yTicks: [0, 4, 8], xLabel: "quadrats thrown", title: "species found so far" });
    for (const s of ["A", "B"] as const) {
      const acc = accumulation(s);
      P.line(ctx, QD_ACC, [[0, 0], ...acc.map((v, i): [number, number] => [i + 1, v])], s === "A" ? D.COL.s1 : D.COL.s2, 2.5);
    }
    P.legend(ctx, 592, 416, [[D.COL.s1, "site A"], [D.COL.s2, "site B"]]);
  };

  const fix = (v: number, d = 2) => (isNaN(v) ? "—" : v.toFixed(d));
  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onClick={(p: PointerInfo) => {
          if (p.x >= QD_X - 10 && p.x <= QD_X + QD_W + 10 && p.y >= QD_Y - 10 && p.y <= QD_Y + QD_H + 10) add(site, p.x, p.y);
        }}
        label="A meadow of eight plant species seen from above with the quadrats thrown so far, a bar chart of the plants counted by species, and the number of species found against the number of quadrats for two sites"
      />
      <Controls>
        <Segmented
          label="Site"
          options={[
            { value: "A", label: "Site A" },
            { value: "B", label: "Site B" },
          ]}
          value={site}
          onChange={setSite}
        />
        <Segmented
          label="Quadrat"
          options={[
            { value: "1", label: "1 m × 1 m" },
            { value: "2", label: "2 m × 2 m" },
          ]}
          value={String(side)}
          onChange={(v) => {
            setSide(Number(v));
            setQuads({ A: [], B: [] });
          }}
        />
        <Actions
          actions={[
            { label: "Throw a quadrat", onClick: () => throwRandom(1) },
            { label: "Throw five", onClick: () => throwRandom(5) },
            { label: "Clear this site", onClick: () => setQuads({ ...quads, [site]: [] }) },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Quadrats thrown" value={String(mine.length)} />
        <Readout label="Plants counted" value={String(now.N)} />
        <Readout label="Species found" value={`${now.found} / ${QD_SPECIES}`} tone={now.found === QD_SPECIES ? "good" : "amber"} />
        <Readout label="Simpson's index 1 − D" value={fix(now.simpson)} tone="good" />
        <Readout label="Shannon index H′" value={fix(now.shannon)} />
        <Readout label="Evenness J′" value={fix(now.evenness)} />
        <Readout label="Whole meadow: 1 − D · H′" value={`${whole.simpson.toFixed(2)} · ${whole.shannon.toFixed(2)}`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.2 — Harvesting a fish stock that grows logistically:
 * dB/dt = rB(1 − B/K)·(good or bad year) − catch. A fixed quota takes the
 * same tonnage every year; a fixed effort takes the same share of whatever
 * stock there is. Year-to-year luck is drawn from a seeded generator, and
 * twenty further runs with the same settings show how often the stock
 * collapses.
 * ===================================================================== */

const FI_K = 1000;
const FI_R = 0.4;
const FI_YEARS = 100;
const FI_SUB = 20;
const FI_MSY = (FI_R * FI_K) / 4;

interface FishRun {
  stock: number[];
  catches: number[];
  collapse: number;
  low: number;
}

function fishRun(seed: number, rule: "quota" | "effort", quota: number, effort: number, noise: number): FishRun {
  const rand = rng(seed * 5501 + 11);
  let B = FI_K;
  const stock = [B];
  const catches: number[] = [];
  let collapse = -1;
  let low = B;
  for (let y = 1; y <= FI_YEARS; y++) {
    const luck = Math.exp(noise * gauss(rand) - (noise * noise) / 2);
    let caught = 0;
    for (let s = 0; s < FI_SUB; s++) {
      const dt = 1 / FI_SUB;
      const want = rule === "quota" ? quota * dt : effort * B * dt;
      const take = Math.min(want, B);
      B += dt * FI_R * B * (1 - B / FI_K) * luck - take;
      B = Math.max(0, B);
      caught += take;
    }
    stock.push(B);
    catches.push(caught);
    low = Math.min(low, B);
    if (collapse < 0 && B < 0.05 * FI_K) collapse = y;
  }
  return { stock, catches, collapse, low };
}

const FI_TIME: P.Frame = { x: 70, y: 50, w: 430, h: 310, x0: 0, x1: FI_YEARS, y0: 0, y1: 1200 };
const FI_PROD: P.Frame = { x: 610, y: 50, w: 260, h: 310, x0: 0, x1: FI_K, y0: 0, y1: 160 };

export function FisheryLab() {
  const tl = useTl();
  const [seed, setSeed] = useState(1);
  const [rule, setRule] = useState<"quota" | "effort">("quota");
  const [quota, setQuota] = useState(80);
  const [effort, setEffort] = useState(0.2);
  const [noise, setNoise] = useState(0.2);

  const run = fishRun(seed, rule, quota, effort, noise);
  let collapsed = 0;
  for (let k = 1; k <= 20; k++) if (fishRun(seed * 100 + k, rule, quota, effort, noise).collapse > 0) collapsed++;
  const total = run.catches.reduce((s, v) => s + v, 0);

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 510, 420);
    P.axes(ctx, FI_TIME, { xTicks: [0, 25, 50, 75, 100], yTicks: [0, 300, 600, 900, 1200], fmtY: (v) => fmtInt(v), xLabel: "years", title: "stock and catch (thousand tonnes)" });
    P.hline(ctx, FI_TIME, FI_K / 2, "rgba(143,160,179,0.6)", "K/2");
    P.line(ctx, FI_TIME, run.stock.map((v, y) => [y, v]), D.COL.s1, 2.5);
    P.line(ctx, FI_TIME, run.catches.map((v, y) => [y + 1, v]), D.COL.s2, 2.5);
    if (run.collapse > 0) P.vline(ctx, FI_TIME, run.collapse, D.COL.bad, "collapse");
    P.legend(ctx, 80, 412, [[D.COL.s1, "stock"], [D.COL.s2, "catch per year"]]);

    D.panel(ctx, 530, 10, 360, 420);
    P.axes(ctx, FI_PROD, { xTicks: [0, 500, 1000], yTicks: [0, 50, 100, 150], fmtX: (v) => fmtInt(v), xLabel: "stock", title: "yearly growth and catch" });
    const para: Array<[number, number]> = [];
    for (let b = 0; b <= FI_K; b += 10) para.push([b, FI_R * b * (1 - b / FI_K)]);
    P.line(ctx, FI_PROD, para, D.COL.s5, 2.5);
    if (rule === "quota") P.line(ctx, FI_PROD, [[0, quota], [FI_K, quota]], D.COL.s2, 2.5);
    else P.line(ctx, FI_PROD, [[0, 0], [FI_K, effort * FI_K]], D.COL.s2, 2.5);
    P.mark(ctx, FI_PROD, run.stock[FI_YEARS], FI_R * run.stock[FI_YEARS] * (1 - run.stock[FI_YEARS] / FI_K), D.COL.s1, 5);
    D.label(ctx, `MSY = ${FI_MSY}`, P.px(FI_PROD, FI_K / 2), P.py(FI_PROD, FI_MSY) - 14, { size: 12, color: D.COL.s5 });
    P.legend(ctx, 540, 412, [[D.COL.s5, "growth"], [D.COL.s2, "catch"]]);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A fish stock and the yearly catch over a hundred years under a fixed quota or a fixed fishing effort, and the stock's yearly growth curve with the catch drawn against it"
      />
      <Controls>
        <Segmented
          label="Harvest rule"
          options={[
            { value: "quota", label: "fixed quota (tonnes)" },
            { value: "effort", label: "fixed effort (share of stock)" },
          ]}
          value={rule}
          onChange={setRule}
        />
        {rule === "quota" ? (
          <Slider label="Quota" min={0} max={150} step={5} value={quota} onChange={setQuota} fmt={(v) => `${v} ${tl("kt per year")}`} />
        ) : (
          <Slider label="Effort" min={0} max={0.5} step={0.01} value={effort} onChange={setEffort} fmt={(v) => `${Math.round(v * 100)} % ${tl("of the stock per year")}`} />
        )}
        <Slider label="Good and bad years" min={0} max={0.5} step={0.05} value={noise} onChange={setNoise} fmt={(v) => `± ${Math.round(v * 100)} %`} />
        <Actions actions={[{ label: "New run", onClick: () => setSeed(seed + 1) }]} />
      </Controls>
      <Readouts>
        <Readout label="Maximum sustainable yield" value={`${FI_MSY} kt`} />
        <Readout label="Mean catch per year" value={`${(total / FI_YEARS).toFixed(0)} kt`} tone="amber" />
        <Readout label="Stock after 100 years" value={`${run.stock[FI_YEARS].toFixed(0)} kt`} tone={run.stock[FI_YEARS] < 50 ? "warn" : "good"} />
        <Readout label="Lowest stock" value={`${run.low.toFixed(0)} kt`} />
        <Readout label="Collapse (below 5 % of K)" value={run.collapse > 0 ? `${tl("in year")} ${run.collapse}` : "none"} tone={run.collapse > 0 ? "warn" : "good"} />
        <Readout label="Collapses in 20 further runs" value={`${collapsed} / 20`} tone={collapsed > 0 ? "warn" : "good"} />
        <Readout label="Run number" value={String(seed)} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.3 — A dry run of the camouflage game. A hundred paper dots of four
 * colours lie on a cloth; the predator removes fifty, taking each dot with
 * a chance that grows with how much its colour stands out; every survivor
 * then leaves two offspring of its own colour. Five generations, drawn
 * from a seeded generator, so a run can be repeated and compared with a
 * new one.
 * ===================================================================== */

const TA_COLOURS = [
  { name: "Green", css: "#4f9a3f" },
  { name: "Brown", css: "#8a5a34" },
  { name: "Yellow", css: "#f2d04a" },
  { name: "Red", css: "#e0483e" },
];
/** How strongly each colour stands out on each cloth (0 hidden … 1 glaring). */
const TA_CONTRAST: Record<"green" | "brown", number[]> = {
  green: [0.15, 0.5, 0.75, 0.95],
  brown: [0.5, 0.15, 0.9, 0.7],
};
const TA_GENS = 5;

function tallyRun(seed: number, cloth: "green" | "brown", bySight: boolean): number[][] {
  const rand = rng(seed * 3313 + (cloth === "green" ? 1 : 2));
  let counts = [25, 25, 25, 25];
  const out = [counts];
  for (let g = 0; g < TA_GENS; g++) {
    const left = counts.slice();
    for (let pick = 0; pick < 50; pick++) {
      const weights = left.map((n, k) => n * (bySight ? 0.3 + TA_CONTRAST[cloth][k] : 1));
      const sum = weights.reduce((s, v) => s + v, 0);
      let x = rand() * sum;
      let k = 0;
      while (k < 3 && x >= weights[k]) {
        x -= weights[k];
        k++;
      }
      if (left[k] <= 0) k = left.findIndex((n) => n > 0); // rounding at the upper end of the range
      left[k]--;
    }
    counts = left.map((n) => n * 2);
    out.push(counts);
  }
  return out;
}

const TA_FRAME: P.Frame = { x: 560, y: 50, w: 310, h: 310, x0: 0, x1: 6, y0: 0, y1: 100 };

export function TallyLab() {
  const tl = useTl();
  const [seed, setSeed] = useState(1);
  const [cloth, setCloth] = useState<"green" | "brown">("green");
  const [bySight, setBySight] = useState(true);
  const [gen, setGen] = useState(TA_GENS);

  const run = tallyRun(seed, cloth, bySight);
  const now = run[gen];
  const end = run[TA_GENS];
  const lead = end.indexOf(Math.max(...end));
  const lost = end.filter((n) => n === 0).length;

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    // the patterned cloth
    ctx.fillStyle = cloth === "green" ? "#3d7a33" : "#7a5230";
    ctx.beginPath();
    ctx.roundRect(10, 10, 480, 420, 8);
    ctx.fill();
    const pat = rng(3);
    for (let i = 0; i < 90; i++) {
      ctx.fillStyle = cloth === "green" ? (i % 2 ? "#4f9a3f" : "#2f6428") : i % 2 ? "#8a5a34" : "#62401f";
      ctx.beginPath();
      ctx.ellipse(30 + pat() * 440, 30 + pat() * 380, 10 + pat() * 16, 5 + pat() * 8, pat() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    const spot = rng(41);
    const dots: number[] = [];
    now.forEach((n, k) => {
      for (let i = 0; i < n; i++) dots.push(k);
    });
    for (const k of dots) D.dot(ctx, 28 + spot() * 444, 28 + spot() * 384, 7, TA_COLOURS[k].css);

    D.panel(ctx, 500, 10, 390, 420);
    P.axes(ctx, TA_FRAME, { yTicks: [0, 25, 50, 75, 100], xLabel: "generation", title: "dots of each colour", grid: false });
    run.forEach((counts, g) => {
      let acc = 0;
      counts.forEach((n, k) => {
        if (!n) return;
        ctx.fillStyle = TA_COLOURS[k].css;
        ctx.fillRect(P.px(TA_FRAME, g + 0.15), P.py(TA_FRAME, acc + n), (TA_FRAME.w / 6) * 0.7, (n / 100) * TA_FRAME.h);
        acc += n;
      });
      D.label(ctx, String(g), P.px(TA_FRAME, g + 0.5), TA_FRAME.y + TA_FRAME.h + 13, { size: 12, color: g === gen ? D.COL.accent : D.COL.muted, mono: true, bold: g === gen });
    });
    D.ring(ctx, P.px(TA_FRAME, gen + 0.5), TA_FRAME.y + TA_FRAME.h + 13, 11, D.COL.accent, 1.5);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A patterned cloth with paper dots of four colours in the chosen generation, and stacked bars of the number of dots of each colour over five generations"
      />
      <Controls>
        <Segmented
          label="Cloth"
          options={[
            { value: "green", label: "green, leafy" },
            { value: "brown", label: "brown, bark-like" },
          ]}
          value={cloth}
          onChange={setCloth}
        />
        <Segmented
          label="Predator"
          options={[
            { value: "sight", label: "hunts by sight" },
            { value: "blind", label: "blindfolded" },
          ]}
          value={bySight ? "sight" : "blind"}
          onChange={(v) => setBySight(v === "sight")}
        />
        <Slider label="Generation shown" min={0} max={TA_GENS} step={1} value={gen} onChange={setGen} />
        <Actions actions={[{ label: "New run", onClick: () => setSeed(seed + 1) }, { label: "Replay run 1", onClick: () => setSeed(1) }]} />
      </Controls>
      <Readouts>
        {TA_COLOURS.map((c, k) => (
          <Readout key={c.name} label={c.name} value={`${now[k]}`} />
        ))}
        <Readout label="Most common after 5 generations" value={`${tl(TA_COLOURS[lead].name)}: ${end[lead]}`} tone="good" />
        <Readout label="Colours lost" value={String(lost)} tone={lost ? "warn" : undefined} />
        <Readout label="Run number" value={String(seed)} />
      </Readouts>
    </>
  );
}

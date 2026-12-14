"use client";

import { useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Actions, Controls, Readout, Readouts, Segmented, Select, Slider, Toggle, useTl } from "@/biome/components/controls";
import { useAutoStep } from "@/biome/components/labs/run";
import { clamp, gauss, mean, rng, sd } from "@/biome/lib/sim/helpers";
import * as D from "@/biome/lib/sim/draw";
import * as P from "@/biome/lib/sim/plot";

/* =====================================================================
 * Lab 3.1 — Selection on a heritable trait. Two hundred moths differ in
 * shade (0 light … 100 dark). Birds that hunt by sight spare a moth with a
 * probability that falls off with the difference between its shade and the
 * background. Survivors mate at random; an offspring's shade is the
 * population mean plus h² times its parents' deviation from it, plus
 * non-heritable scatter. The response then follows the breeder's equation
 * R = h²·S. Every random draw comes from a seeded generator.
 * ===================================================================== */

const SEL_N = 200;
const SEL_VP = 144; // phenotypic variance kept by the scatter term (SD 12)
const SEL_SEED = 2024;

type Ground = "uniform" | "patches";

interface SelState {
  pop: number[];
  gen: number;
  hist: Array<{ mean: number; sd: number }>;
  S: number;
  R: number;
  survivors: number;
}

function selStart(): SelState {
  const rand = rng(SEL_SEED);
  const pop = Array.from({ length: SEL_N }, () => clamp(50 + 12 * gauss(rand), 0, 100));
  return { pop, gen: 0, hist: [{ mean: mean(pop), sd: sd(pop) }], S: 0, R: 0, survivors: SEL_N };
}

/** Chance that a moth of shade z is overlooked on this background. */
function overlooked(z: number, ground: Ground, shade: number, width: number): number {
  const g = (c: number) => Math.exp(-((z - c) ** 2) / (2 * width * width));
  return ground === "uniform" ? g(shade) : Math.max(g(20), g(80));
}

function selStep(s: SelState, ground: Ground, shade: number, h2: number, hunting: boolean, width: number): SelState {
  const rand = rng(SEL_SEED * 31 + s.gen + 1);
  const mu = mean(s.pop);
  let parents = hunting ? s.pop.filter((z) => rand() < 0.05 + 0.95 * overlooked(z, ground, shade, width)) : s.pop.slice();
  if (parents.length < 4) parents = s.pop.slice().sort((a, b) => overlooked(b, ground, shade, width) - overlooked(a, ground, shade, width)).slice(0, 4);
  const S = mean(parents) - mu;
  const scatter = Math.sqrt(SEL_VP * (1 - (h2 * h2) / 2));
  const pop = Array.from({ length: SEL_N }, () => {
    const mid = (parents[Math.floor(rand() * parents.length)] + parents[Math.floor(rand() * parents.length)]) / 2;
    return clamp(mu + h2 * (mid - mu) + scatter * gauss(rand), 0, 100);
  });
  const R = mean(pop) - mu;
  return { pop, gen: s.gen + 1, hist: [...s.hist, { mean: mean(pop), sd: sd(pop) }], S, R, survivors: parents.length };
}

const grey = (z: number) => {
  const v = Math.round(235 - 2.05 * z);
  return `rgb(${v},${v - 6},${v - 14})`;
};

const SEL_HIST: P.Frame = { x: 520, y: 50, w: 350, h: 150, x0: 0, x1: 100, y0: 0, y1: 60 };
const SEL_MEAN: P.Frame = { x: 520, y: 270, w: 350, h: 110, x0: 0, x1: 40, y0: 0, y1: 100 };

export function SelectionLab() {
  const [state, setState] = useState<SelState>(selStart);
  const [ground, setGround] = useState<Ground>("uniform");
  const [shade, setShade] = useState(80);
  const [h2, setH2] = useState(0.6);
  const [hunting, setHunting] = useState(true);
  const [running, setRunning] = useState(false);
  const width = 22;

  const step = () => setState((s) => selStep(s, ground, shade, h2, hunting, width));
  useAutoStep(running, 350, () => {
    if (state.gen >= 200) setRunning(false);
    else step();
  });

  const mu = state.hist[state.hist.length - 1].mean;
  const spread = state.hist[state.hist.length - 1].sd;
  let mode = "none: chance only";
  if (hunting) mode = ground === "patches" ? "disruptive" : Math.abs(mu - shade) > 6 ? "directional" : "stabilising";

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    /* ---- the moths on their background ---- */
    if (ground === "uniform") {
      ctx.fillStyle = grey(shade);
      ctx.fillRect(10, 10, 440, 420);
    } else {
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
          ctx.fillStyle = grey((i + j) % 2 ? 80 : 20);
          ctx.fillRect(10 + i * 110, 10 + j * 105, 110, 105);
        }
      }
    }
    const place = rng(77);
    state.pop.forEach((z) => {
      const x = 24 + place() * 412;
      const y = 24 + place() * 392;
      ctx.fillStyle = grey(z);
      ctx.beginPath();
      ctx.moveTo(x, y - 5);
      ctx.lineTo(x + 8, y + 5);
      ctx.lineTo(x, y + 2);
      ctx.lineTo(x - 8, y + 5);
      ctx.closePath();
      ctx.fill();
    });

    /* ---- distribution of the trait ---- */
    D.panel(ctx, 460, 10, 430, 420);
    P.axes(ctx, SEL_HIST, { xTicks: [0, 25, 50, 75, 100], yTicks: [0, 30, 60], xLabel: "shade (0 light → 100 dark)", title: "how many moths of each shade" });
    const bins = Array<number>(20).fill(0);
    for (const z of state.pop) bins[Math.min(19, Math.floor(z / 5))]++;
    bins.forEach((n, i) => {
      if (!n) return;
      ctx.fillStyle = "rgba(74,222,128,0.75)";
      const top = P.py(SEL_HIST, Math.min(n, 60));
      ctx.fillRect(P.px(SEL_HIST, i * 5) + 1, top, SEL_HIST.w / 20 - 2, P.py(SEL_HIST, 0) - top);
    });
    if (hunting) {
      const curve: Array<[number, number]> = [];
      for (let z = 0; z <= 100; z += 1) curve.push([z, 60 * (0.05 + 0.95 * overlooked(z, ground, shade, width))]);
      P.line(ctx, SEL_HIST, curve, D.COL.amber, 2, [5, 4]);
      // the label goes to the side the curve is low on
      const low = overlooked(10, ground, shade, width) < overlooked(90, ground, shade, width);
      D.label(ctx, "chance of being overlooked", low ? 526 : 866, 62, { size: 12, color: D.COL.amber, align: low ? "left" : "right" });
    }
    P.vline(ctx, SEL_HIST, mu, D.COL.text);

    const span = Math.max(40, Math.ceil(state.gen / 20) * 20);
    const mf = { ...SEL_MEAN, x1: span };
    P.axes(ctx, mf, { xTicks: [0, span / 2, span], yTicks: [0, 50, 100], xLabel: "generation", title: "mean shade, with its spread" });
    const upper = state.hist.map((h, i): [number, number] => [P.px(mf, i), P.py(mf, clamp(h.mean + h.sd, 0, 100))]);
    const lower = state.hist.map((h, i): [number, number] => [P.px(mf, i), P.py(mf, clamp(h.mean - h.sd, 0, 100))]);
    if (state.hist.length > 1) D.poly(ctx, [...upper, ...lower.reverse()], "rgba(74,222,128,0.2)");
    P.line(ctx, mf, state.hist.map((h, i) => [i, h.mean]), D.COL.accent, 2.5);
    if (ground === "uniform" && hunting) P.hline(ctx, mf, shade, D.COL.amber, "background");
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="Two hundred moths of different shades on a background, a histogram of their shades with the chance of being overlooked by birds, and the mean shade over the generations"
      />
      <Controls>
        <Segmented
          label="Background"
          options={[
            { value: "uniform", label: "one shade" },
            { value: "patches", label: "light and dark patches" },
          ]}
          value={ground}
          onChange={setGround}
        />
        <Slider label="Background shade" min={0} max={100} step={5} value={shade} onChange={setShade} />
        <Slider label="Heritability h²" min={0} max={1} step={0.05} value={h2} onChange={setH2} fmt={(v) => v.toFixed(2)} />
        <Toggle label="Birds hunting by sight" value={hunting} onChange={setHunting} />
        <Actions
          actions={[
            { label: "Next generation", onClick: step },
            { label: running ? "⏸ Pause" : "▶ Run", onClick: () => setRunning(!running), active: running },
            { label: "↺ Reset", onClick: () => { setRunning(false); setState(selStart()); } },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Generation" value={String(state.gen)} />
        <Readout label="Mean shade" value={mu.toFixed(1)} tone="good" />
        <Readout label="Spread (SD)" value={spread.toFixed(1)} />
        <Readout label="Survived to breed" value={`${state.survivors} / ${SEL_N}`} />
        <Readout label="Selection differential S" value={state.gen ? state.S.toFixed(1) : "—"} />
        <Readout label="Response R" value={state.gen ? state.R.toFixed(1) : "—"} tone="amber" />
        <Readout label="Predicted h²·S" value={state.gen ? (h2 * state.S).toFixed(1) : "—"} />
        <Readout label="Selection acting now" value={mode} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.2 — Sequences compared across five vertebrates. The sequences are
 * simulated: a random ancestral sequence is copied down the accepted
 * family tree, and on every branch each site changes at a constant rate
 * (the Jukes–Cantor model). The lab then counts differences, corrects them
 * for repeated changes at one site, and joins the species into a tree by
 * average distance (UPGMA), to set beside the tree dated from fossils.
 * The lab opens with 2,000 sites, where the two trees nearly always agree;
 * the short sequences, where chance often misplaces a branch, are a step
 * the learner takes on purpose.
 * ===================================================================== */

const SQ_SPECIES = ["Human", "Mouse", "Chicken", "Frog", "Zebrafish"];
/** Split ages in millions of years, rounded from published time-tree estimates. */
const SQ_SPLITS = { mammals: 90, amniotes: 320, tetrapods: 350, root: 430 };
const SQ_RATE = 0.00066; // changes per site per million years
const BASES = "ACGT";

function evolve(seq: number[], myr: number, rand: () => number): number[] {
  // chance that a site ends the branch in a different state, after any number of changes
  const pChange = 0.75 * (1 - Math.exp((-4 * SQ_RATE * myr) / 3));
  return seq.map((b) => (rand() < pChange ? (b + 1 + Math.floor(rand() * 3)) % 4 : b));
}

function sequences(seed: number, len: number): number[][] {
  const rand = rng(seed * 104729 + len);
  const root = Array.from({ length: len }, () => Math.floor(rand() * 4));
  const fish = evolve(root, SQ_SPLITS.root, rand);
  const tetra = evolve(root, SQ_SPLITS.root - SQ_SPLITS.tetrapods, rand);
  const frog = evolve(tetra, SQ_SPLITS.tetrapods, rand);
  const amniote = evolve(tetra, SQ_SPLITS.tetrapods - SQ_SPLITS.amniotes, rand);
  const chicken = evolve(amniote, SQ_SPLITS.amniotes, rand);
  const mammal = evolve(amniote, SQ_SPLITS.amniotes - SQ_SPLITS.mammals, rand);
  const human = evolve(mammal, SQ_SPLITS.mammals, rand);
  const mouse = evolve(mammal, SQ_SPLITS.mammals, rand);
  return [human, mouse, chicken, frog, fish];
}

const differences = (a: number[], b: number[]) => a.reduce((n, v, i) => n + (v !== b[i] ? 1 : 0), 0);
/** Jukes–Cantor distance: changes per site, allowing for sites that changed more than once. */
const jukesCantor = (p: number) => (p < 0.74 ? -0.75 * Math.log(1 - (4 * p) / 3) : Infinity);

interface Cluster {
  members: number[];
  height: number;
  kids?: [Cluster, Cluster];
}

/** UPGMA: repeatedly join the two clusters with the smallest average distance. */
function upgma(dist: number[][]): Cluster {
  let clusters: Cluster[] = dist.map((_, i) => ({ members: [i], height: 0 }));
  const between = (a: Cluster, b: Cluster) => {
    let s = 0;
    for (const i of a.members) for (const j of b.members) s += dist[i][j];
    return s / (a.members.length * b.members.length);
  };
  while (clusters.length > 1) {
    let best: [number, number, number] = [0, 1, Infinity];
    for (let i = 0; i < clusters.length; i++) {
      for (let j = i + 1; j < clusters.length; j++) {
        const d = between(clusters[i], clusters[j]);
        if (d < best[2]) best = [i, j, d];
      }
    }
    const [i, j, d] = best;
    const joined: Cluster = { members: [...clusters[i].members, ...clusters[j].members], height: d / 2, kids: [clusters[i], clusters[j]] };
    clusters = clusters.filter((_, k) => k !== i && k !== j).concat(joined);
  }
  return clusters[0];
}

const TRUE_TREE: Cluster = (() => {
  const leaf = (i: number): Cluster => ({ members: [i], height: 0 });
  const mammals: Cluster = { members: [0, 1], height: SQ_SPLITS.mammals, kids: [leaf(0), leaf(1)] };
  const amniotes: Cluster = { members: [0, 1, 2], height: SQ_SPLITS.amniotes, kids: [mammals, leaf(2)] };
  const tetrapods: Cluster = { members: [0, 1, 2, 3], height: SQ_SPLITS.tetrapods, kids: [amniotes, leaf(3)] };
  return { members: [0, 1, 2, 3, 4], height: SQ_SPLITS.root, kids: [tetrapods, leaf(4)] };
})();

function clades(c: Cluster, out: string[] = []): string[] {
  if (c.kids) {
    out.push(c.members.slice().sort().join(""));
    c.kids.forEach((k) => clades(k, out));
  }
  return out;
}

/** Draw a tree with its tips at the left and time running to the right; returns nothing. */
function drawTree(ctx: CanvasRenderingContext2D, tree: Cluster, x: number, y: number, w: number, h: number, maxH: number, names: string[], fmt: (v: number) => string, color: string) {
  // tips in the order the tree lists them, so that no branches cross
  const order: number[] = [];
  const walk = (c: Cluster) => (c.kids ? c.kids.forEach(walk) : order.push(c.members[0]));
  walk(tree);
  const tipY = (i: number) => y + ((order.indexOf(i) + 0.5) * h) / order.length;
  const xOf = (height: number) => x + 78 + (height / maxH) * (w - 130);
  const place = (c: Cluster): number => {
    if (!c.kids) {
      D.label(ctx, names[c.members[0]], x + 72, tipY(c.members[0]), { size: 12, align: "right", maxW: 70 });
      return tipY(c.members[0]);
    }
    const ys = c.kids.map(place);
    const cx = xOf(c.height);
    c.kids.forEach((k, n) => D.wire(ctx, [[xOf(k.height), ys[n]], [cx, ys[n]]], color, 2));
    D.wire(ctx, [[cx, ys[0]], [cx, ys[1]]], color, 2);
    D.label(ctx, fmt(c.height), cx + 5, (ys[0] + ys[1]) / 2 - 10, { size: 12, color: D.COL.amber, align: "left", mono: true });
    return (ys[0] + ys[1]) / 2;
  };
  place(tree);
}

export function SequenceLab() {
  const tl = useTl();
  const [seed, setSeed] = useState(1);
  const [len, setLen] = useState(2000);
  const [a, setA] = useState(0);
  const [b, setB] = useState(1);

  const seqs = sequences(seed, len);
  const pd = seqs.map((s) => seqs.map((t) => differences(s, t) / len));
  const tree = upgma(pd);
  const same = clades(tree).slice().sort().join("|") === clades(TRUE_TREE).slice().sort().join("|");
  const diff = differences(seqs[a], seqs[b]);
  const p = diff / len;
  const d = jukesCantor(p);
  // the clock is set on the deepest split: human against zebrafish, 430 million years on each branch
  const dCal = jukesCantor(pd[0][4]);
  const estimate = a === b ? 0 : (d / dCal) * SQ_SPLITS.root;
  const shown = Math.min(len, 40);
  const names = SQ_SPECIES.map((n) => tl(n));

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 880, 150);
    D.label(ctx, `${tl("the first")} ${shown} ${tl("of")} ${len} ${tl("sites")}`, 450, 26, { size: 12, color: D.COL.muted });
    seqs.forEach((s, r) => {
      const y = 48 + r * 21;
      const on = r === a || r === b;
      D.label(ctx, names[r], 112, y, { size: 13, align: "right", bold: on, color: on ? D.COL.accent : D.COL.text, maxW: 96 });
      for (let i = 0; i < shown; i++) {
        const x = 130 + i * 18.6;
        const mismatch = on && a !== b && seqs[a][i] !== seqs[b][i];
        if (mismatch) {
          ctx.fillStyle = "rgba(242,109,109,0.45)";
          ctx.fillRect(x - 8, y - 10, 16, 20);
        }
        D.label(ctx, BASES[s[i]], x, y, { size: 13, mono: true, color: on ? D.COL.text : D.COL.muted, bold: mismatch });
      }
    });

    D.panel(ctx, 10, 170, 435, 260);
    D.label(ctx, "tree from these sequences (% different)", 228, 188, { size: 13, bold: true, color: same ? D.COL.good : D.COL.bad, maxW: 420 });
    drawTree(ctx, tree, 20, 204, 420, 216, Math.max(0.22, tree.height * 1.1), names, (v) => (v * 200).toFixed(0), D.COL.s1);
    D.panel(ctx, 455, 170, 435, 260);
    D.label(ctx, "tree dated from fossils (million years)", 673, 188, { size: 13, bold: true, maxW: 420 });
    drawTree(ctx, TRUE_TREE, 465, 204, 420, 216, 470, names, (v) => v.toFixed(0), D.COL.s2);
  };

  const options = SQ_SPECIES.map((n, i) => ({ value: String(i), label: n }));
  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="Simulated DNA sequences of five vertebrates with the differences between two chosen species marked, the tree built from all the differences, and the tree dated from fossils beside it"
      />
      <Controls>
        <Select label="Compare" options={options} value={String(a)} onChange={(v) => setA(Number(v))} />
        <Select label="with" options={options} value={String(b)} onChange={(v) => setB(Number(v))} />
        <Segmented
          label="Sequence length"
          options={[
            { value: "40", label: "40 sites" },
            { value: "200", label: "200 sites" },
            { value: "2000", label: "2000 sites" },
          ]}
          value={String(len)}
          onChange={(v) => setLen(Number(v))}
        />
        <Actions actions={[{ label: "New sequences", onClick: () => setSeed(seed + 1) }]} />
      </Controls>
      <Readouts>
        <Readout label="Sites that differ" value={`${diff} / ${len}`} />
        <Readout label="Difference" value={`${(p * 100).toFixed(1)} %`} tone="amber" />
        <Readout label="Changes per site, corrected" value={isFinite(d) ? d.toFixed(3) : "saturated"} />
        <Readout label="Split estimated from the clock" value={a === b ? "—" : isFinite(estimate) ? `${estimate.toFixed(0)} ${tl("million years")}` : "—"} />
        <Readout
          label="Tree matches the fossil tree"
          value={same ? "yes: same branching order" : len < 2000 ? "no: too few sites, chance misplaced a branch" : "no: even 2,000 sites can mislead"}
          tone={same ? "good" : "warn"}
        />
        <Readout label="Sequence set" value={String(seed)} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.3 — Practice for the survey sheet: counts of five kinds of animal
 * turned into richness, Simpson's index of diversity
 * 1 − Σ n(n − 1) / N(N − 1), and the effective number of species.
 * ===================================================================== */

const DV_KINDS = [
  { name: "Woodlice", color: D.COL.s1 },
  { name: "Ants", color: D.COL.s2 },
  { name: "Snails", color: D.COL.s3 },
  { name: "Spiders", color: D.COL.s4 },
  { name: "Beetles", color: D.COL.s5 },
];

export function DiversityLab() {
  const [counts, setCounts] = useState([12, 30, 4, 3, 6]);
  const N = counts.reduce((s, v) => s + v, 0);
  const richness = counts.filter((v) => v > 0).length;
  const D1 = N > 1 ? counts.reduce((s, n) => s + n * (n - 1), 0) / (N * (N - 1)) : 1;
  const sumP2 = N > 0 ? counts.reduce((s, n) => s + (n / N) ** 2, 0) : 1;
  const frame: P.Frame = { x: 80, y: 50, w: 430, h: 300, x0: 0, x1: 5, y0: 0, y1: 40 };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 530, 420);
    P.axes(ctx, frame, { yTicks: [0, 10, 20, 30, 40], title: "animals counted" });
    counts.forEach((n, i) => {
      const top = P.py(frame, n);
      ctx.fillStyle = DV_KINDS[i].color;
      ctx.fillRect(P.px(frame, i + 0.18), top, (frame.w / 5) * 0.64, P.py(frame, 0) - top);
      D.label(ctx, DV_KINDS[i].name, P.px(frame, i + 0.5), frame.y + frame.h + 16, { size: 12, maxW: 82 });
      D.label(ctx, String(n), P.px(frame, i + 0.5), top - 11, { size: 13, mono: true, bold: true });
    });
    D.panel(ctx, 550, 10, 340, 420);
    D.label(ctx, "the catch, mixed", 720, 30, { size: 13, bold: true });
    const rand = rng(5);
    const pool: number[] = [];
    counts.forEach((n, i) => {
      for (let k = 0; k < n; k++) pool.push(i);
    });
    // a fixed shuffle, so the picture does not flicker
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    pool.forEach((k, i) => {
      const col = i % 14;
      const row = Math.floor(i / 14);
      D.dot(ctx, 574 + col * 22.5, 60 + row * 24, 8, DV_KINDS[k].color);
    });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A bar chart of the animals counted in five groups and a picture of the whole catch as coloured dots"
      />
      <Controls>
        {DV_KINDS.map((k, i) => (
          <Slider key={k.name} label={k.name} min={0} max={40} step={1} value={counts[i]} onChange={(v) => setCounts(counts.map((c, j) => (j === i ? v : c)))} />
        ))}
        <Actions
          actions={[
            { label: "Even community", onClick: () => setCounts([11, 11, 11, 11, 11]) },
            { label: "One kind dominates", onClick: () => setCounts([39, 4, 4, 4, 4]) },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Animals counted (N)" value={String(N)} />
        <Readout label="Richness (kinds found)" value={String(richness)} />
        <Readout label="Two random picks are the same kind" value={`${(D1 * 100).toFixed(0)} %`} />
        <Readout label="Simpson's index of diversity" value={N > 1 ? (1 - D1).toFixed(2) : "—"} tone="good" />
        <Readout label="Effective number of kinds" value={N > 0 ? (1 / sumP2).toFixed(1) : "—"} tone="amber" />
      </Readouts>
    </>
  );
}

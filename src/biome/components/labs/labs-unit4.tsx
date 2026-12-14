"use client";

import { useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Actions, Controls, PickSlider, Readout, Readouts, Select, Slider, Toggle, useTl } from "@/biome/components/controls";
import { clamp, fmtInt, gauss, rng } from "@/biome/lib/sim/helpers";
import * as D from "@/biome/lib/sim/draw";
import * as P from "@/biome/lib/sim/plot";

/* =====================================================================
 * Lab 4.1 — Genetic drift in the Wright–Fisher model: each generation the
 * 2N gene copies of a population are drawn at random, with replacement,
 * from the copies of the generation before. Twenty replicate populations
 * start from the same allele frequency. A seeded generator makes every run
 * replayable.
 * ===================================================================== */

const DR_SIZES = [10, 25, 50, 100, 250, 500];
const DR_GENS = 200;
const DR_REPS = 20;
const DR_NECK_AT = 50;
const DR_NECK_LEN = 5;
const DR_NECK_N = 5;

interface DriftRun {
  traces: Float32Array[];
  /** Mean heterozygosity 2pq across the replicates, per generation. */
  het: number[];
  fixed: number;
  lost: number;
  /** Generation by which half of the replicates held a single allele, or −1. */
  halfDecided: number;
}

function driftRun(seed: number, N: number, p0: number, neck: boolean): DriftRun {
  const rand = rng(seed * 9973 + 7);
  const traces: Float32Array[] = [];
  const het = Array<number>(DR_GENS + 1).fill(0);
  const decided = Array<number>(DR_GENS + 1).fill(0);
  let fixed = 0;
  let lost = 0;
  for (let r = 0; r < DR_REPS; r++) {
    const tr = new Float32Array(DR_GENS + 1);
    let p = p0;
    tr[0] = p;
    for (let g = 1; g <= DR_GENS; g++) {
      if (p > 0 && p < 1) {
        const copies = 2 * (neck && g > DR_NECK_AT && g <= DR_NECK_AT + DR_NECK_LEN ? Math.min(N, DR_NECK_N) : N);
        let k = 0;
        for (let i = 0; i < copies; i++) if (rand() < p) k++;
        p = k / copies;
      }
      tr[g] = p;
    }
    for (let g = 0; g <= DR_GENS; g++) {
      het[g] += (2 * tr[g] * (1 - tr[g])) / DR_REPS;
      if (tr[g] === 0 || tr[g] === 1) decided[g]++;
    }
    if (p === 1) fixed++;
    else if (p === 0) lost++;
    traces.push(tr);
  }
  return { traces, het, fixed, lost, halfDecided: decided.findIndex((n) => n >= DR_REPS / 2) };
}

const DR_FRAME: P.Frame = { x: 70, y: 50, w: 480, h: 310, x0: 0, x1: DR_GENS, y0: 0, y1: 1 };
const DR_HET: P.Frame = { x: 650, y: 50, w: 220, h: 285, x0: 0, x1: DR_GENS, y0: 0, y1: 0.5 };
const DR_COLORS = [D.COL.s1, D.COL.s2, D.COL.s3, D.COL.s4, D.COL.s5, D.COL.s6];

export function DriftLab() {
  const [seed, setSeed] = useState(1);
  const [sizeIdx, setSizeIdx] = useState(1);
  const [p0, setP0] = useState(0.5);
  const [neck, setNeck] = useState(false);

  const N = DR_SIZES[sizeIdx];
  const run = driftRun(seed, N, p0, neck);
  const h0 = 2 * p0 * (1 - p0);
  const expected = (g: number) => {
    // each generation of size n removes 1/(2n) of the heterozygosity that is left
    let h = h0;
    for (let i = 1; i <= g; i++) h *= 1 - 1 / (2 * (neck && i > DR_NECK_AT && i <= DR_NECK_AT + DR_NECK_LEN ? Math.min(N, DR_NECK_N) : N));
    return h;
  };
  const expEnd = expected(DR_GENS);

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 560, 420);
    if (neck) {
      ctx.fillStyle = "rgba(242,109,109,0.18)";
      ctx.fillRect(P.px(DR_FRAME, DR_NECK_AT), DR_FRAME.y, P.px(DR_FRAME, DR_NECK_AT + DR_NECK_LEN) - P.px(DR_FRAME, DR_NECK_AT), DR_FRAME.h);
    }
    P.axes(ctx, DR_FRAME, { xTicks: [0, 50, 100, 150, 200], yTicks: [0, 0.25, 0.5, 0.75, 1], fmtY: (v) => v.toFixed(2), xLabel: "generation", title: "frequency of allele A in 20 populations" });
    run.traces.forEach((tr, r) => {
      const pts: Array<[number, number]> = [];
      for (let g = 0; g <= DR_GENS; g++) pts.push([g, tr[g]]);
      P.line(ctx, DR_FRAME, pts, DR_COLORS[r % DR_COLORS.length], 1.4);
    });
    if (neck) D.label(ctx, "bottleneck", P.px(DR_FRAME, DR_NECK_AT + DR_NECK_LEN) + 6, DR_FRAME.y + 12, { size: 12, color: D.COL.bad, align: "left" });

    D.panel(ctx, 580, 10, 310, 420);
    P.axes(ctx, DR_HET, { xTicks: [0, 100, 200], yTicks: [0, 0.25, 0.5], fmtY: (v) => v.toFixed(2), xLabel: "generation", title: "heterozygosity 2pq" });
    const theory: Array<[number, number]> = [];
    for (let g = 0; g <= DR_GENS; g += 2) theory.push([g, expected(g)]);
    P.line(ctx, DR_HET, theory, D.COL.amber, 2, [5, 4]);
    P.line(ctx, DR_HET, run.het.map((h, g) => [g, h]), D.COL.accent, 2.5);
    P.legend(ctx, 590, 398, [[D.COL.accent, "mean of the 20 runs"]]);
    P.legend(ctx, 590, 418, [[D.COL.amber, "expected"]]);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="The frequency of one allele in twenty replicate populations over two hundred generations of random sampling, and their mean heterozygosity against the expected decline"
      />
      <Controls>
        <PickSlider label="Population size N" values={DR_SIZES} index={sizeIdx} onChange={setSizeIdx} fmt={(v) => `${v}`} />
        <Slider label="Starting frequency of A" min={0.05} max={0.95} step={0.05} value={p0} onChange={setP0} fmt={(v) => v.toFixed(2)} />
        <Toggle label="Bottleneck: 5 individuals for 5 generations" value={neck} onChange={setNeck} />
        <Actions actions={[{ label: "New run", onClick: () => setSeed(seed + 1) }, { label: "Replay run 1", onClick: () => setSeed(1) }]} />
      </Controls>
      <Readouts>
        <Readout label="A fixed (frequency 1)" value={`${run.fixed} / ${DR_REPS}`} tone="good" />
        <Readout label="A lost (frequency 0)" value={`${run.lost} / ${DR_REPS}`} tone="warn" />
        <Readout label="Both alleles still present" value={`${DR_REPS - run.fixed - run.lost} / ${DR_REPS}`} />
        <Readout label="Half the populations decided by generation" value={run.halfDecided < 0 ? "not within 200" : String(run.halfDecided)} tone="amber" />
        <Readout label="Mean heterozygosity at the end" value={run.het[DR_GENS].toFixed(3)} />
        <Readout label="Expected heterozygosity at the end" value={expEnd.toFixed(3)} />
        <Readout label="Run number" value={String(seed)} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.2 — The Hardy–Weinberg recursion for one gene with two alleles.
 * Each generation: random mating gives p², 2pq, q²; one genotype may
 * survive less well (fitness 1 − s); a share m of the population is
 * replaced by migrants from a population where p = 0.1; and a share μ of
 * the A alleles mutates to a. With all three switched off, p stays put.
 * ===================================================================== */

const HW_GENS = 100;
const HW_MIGRANT_P = 0.1;

type Against = "none" | "AA" | "Aa" | "aa";

function hwStep(p: number, against: Against, s: number, m: number, mu: number): { next: number; wbar: number } {
  const q = 1 - p;
  const wAA = against === "AA" ? 1 - s : 1;
  const wAa = against === "Aa" ? 1 - s : 1;
  const waa = against === "aa" ? 1 - s : 1;
  const wbar = p * p * wAA + 2 * p * q * wAa + q * q * waa;
  let next = wbar > 0 ? (p * p * wAA + p * q * wAa) / wbar : p;
  next = (1 - m) * next + m * HW_MIGRANT_P;
  next *= 1 - mu;
  return { next, wbar };
}

const HW_BARS: P.Frame = { x: 70, y: 50, w: 190, h: 310, x0: 0, x1: 3, y0: 0, y1: 1 };
const HW_TIME: P.Frame = { x: 345, y: 50, w: 230, h: 310, x0: 0, x1: HW_GENS, y0: 0, y1: 1 };
const HW_CURVE: P.Frame = { x: 660, y: 50, w: 210, h: 310, x0: 0, x1: 1, y0: 0, y1: 1 };

export function HardyWeinbergLab() {
  const [p0, setP0] = useState(0.6);
  const [against, setAgainst] = useState<Against>("none");
  const [s, setS] = useState(0.2);
  const [m, setM] = useState(0);
  const [mu, setMu] = useState(0);
  const [gen, setGen] = useState(0);

  const ps: number[] = [p0];
  const sel = against === "none" ? 0 : s;
  for (let g = 0; g < HW_GENS; g++) ps.push(hwStep(ps[g], against, sel, m, mu).next);
  const p = ps[gen];
  const q = 1 - p;
  const { next, wbar } = hwStep(p, against, sel, m, mu);
  const geno = [p * p, 2 * p * q, q * q];
  const still = ps.every((v) => Math.abs(v - p0) < 1e-9);

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 265, 420);
    P.axes(ctx, HW_BARS, { yTicks: [0, 0.25, 0.5, 0.75, 1], fmtY: (v) => v.toFixed(2), title: "genotypes at birth" });
    const cols = [D.COL.s1, D.COL.s3, D.COL.s2];
    ["AA", "Aa", "aa"].forEach((name, i) => {
      const top = P.py(HW_BARS, geno[i]);
      ctx.fillStyle = cols[i];
      ctx.fillRect(P.px(HW_BARS, i + 0.2), top, (HW_BARS.w / 3) * 0.6, P.py(HW_BARS, 0) - top);
      D.label(ctx, name, P.px(HW_BARS, i + 0.5), HW_BARS.y + HW_BARS.h + 16, { size: 13, bold: true, color: against === name ? D.COL.bad : D.COL.text, mono: true });
      D.label(ctx, geno[i].toFixed(2), P.px(HW_BARS, i + 0.5), top - 11, { size: 13, mono: true });
    });

    D.panel(ctx, 285, 10, 305, 420);
    P.axes(ctx, HW_TIME, { xTicks: [0, 50, 100], yTicks: [0, 0.25, 0.5, 0.75, 1], fmtY: (v) => v.toFixed(2), xLabel: "generation", title: "frequency p of allele A" });
    P.line(ctx, HW_TIME, ps.map((v, g) => [g, v]), D.COL.accent, 2.5);
    P.vline(ctx, HW_TIME, gen, "rgba(221,230,240,0.7)");
    P.mark(ctx, HW_TIME, gen, p, D.COL.accent);

    D.panel(ctx, 600, 10, 290, 420);
    P.axes(ctx, HW_CURVE, { xTicks: [0, 0.5, 1], yTicks: [0, 0.5, 1], fmtX: (v) => v.toFixed(1), fmtY: (v) => v.toFixed(1), xLabel: "p", title: "Hardy–Weinberg proportions" });
    const xs = Array.from({ length: 101 }, (_, i) => i / 100);
    P.line(ctx, HW_CURVE, xs.map((x) => [x, x * x]), cols[0], 2);
    P.line(ctx, HW_CURVE, xs.map((x) => [x, 2 * x * (1 - x)]), cols[1], 2);
    P.line(ctx, HW_CURVE, xs.map((x) => [x, (1 - x) ** 2]), cols[2], 2);
    P.vline(ctx, HW_CURVE, p, "rgba(221,230,240,0.7)");
    geno.forEach((g, i) => P.mark(ctx, HW_CURVE, p, g, cols[i], 4));
    P.legend(ctx, 612, 412, [[cols[0], "AA"], [cols[1], "Aa"], [cols[2], "aa"]], 14);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="Genotype frequencies of one gene with two alleles at a chosen generation, the allele frequency over a hundred generations, and the Hardy–Weinberg curves with the present point marked"
      />
      <Controls>
        <Slider label="Starting frequency p of A" min={0.01} max={0.99} step={0.01} value={p0} onChange={setP0} fmt={(v) => v.toFixed(2)} />
        <Select
          label="Selection against"
          options={[
            { value: "none", label: "no genotype" },
            { value: "aa", label: "aa (recessive disadvantage)" },
            { value: "AA", label: "AA" },
            { value: "Aa", label: "Aa (heterozygote disadvantage)" },
          ]}
          value={against}
          onChange={(v) => setAgainst(v as Against)}
        />
        <Slider label="Strength s" min={0} max={1} step={0.01} value={s} onChange={setS} fmt={(v) => v.toFixed(2)} />
        <Slider label="Migration m" min={0} max={0.2} step={0.005} value={m} onChange={setM} fmt={(v) => v.toFixed(3)} />
        <Slider label="Mutation A → a" min={0} max={0.01} step={0.0005} value={mu} onChange={setMu} fmt={(v) => v.toFixed(4)} />
        <Slider label="Generation shown" min={0} max={HW_GENS} step={1} value={gen} onChange={setGen} />
      </Controls>
      <Readouts>
        <Readout label="p (allele A)" value={p.toFixed(3)} tone="good" />
        <Readout label="q (allele a)" value={q.toFixed(3)} />
        <Readout label="AA · Aa · aa" value={`${geno[0].toFixed(3)} · ${geno[1].toFixed(3)} · ${geno[2].toFixed(3)}`} />
        <Readout label="Change of p in one generation" value={`${next - p >= 0 ? "+" : "−"}${Math.abs(next - p).toFixed(4)}`} tone="amber" />
        <Readout label="Mean fitness" value={wbar.toFixed(3)} />
        <Readout label="p after 100 generations" value={ps[HW_GENS].toFixed(3)} />
        <Readout label="Equilibrium" value={still ? "holds: p does not change" : "disturbed: p changes"} tone={still ? "good" : "warn"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.3 — A toy model of speciation. Two populations each carry a trait
 * pulled towards a local optimum; migrants pull the two trait means
 * together; while few migrants cross, genetic incompatibilities build up
 * with time. Hybrid fitness falls with the trait gap and with the number
 * of incompatibilities. When the barrier lifts, genes can only flow as
 * far as hybrids survive. The rates are illustrative, not measured.
 *
 * The pull towards the local optimum (SP_PULL) is set close to the
 * migration rate (SP_M0). With a much weaker pull the model knows only two
 * endings, fusion or complete isolation; with the two rates of similar
 * size, strongly different habitats hold the traits apart against gene
 * flow, and the third ending, a lasting hybrid zone, appears as well.
 * ===================================================================== */

const SP_STEP = 10; // generations per step
const SP_PULL = 0.009;
const SP_M0 = 0.01;
const SP_MC = 0.0005;
const SP_RHO = 0.001;
const SP_I0 = 4;
const SP_C = 1.5;
const SP_AFTER = 5000;
const SP_TIMES = [500, 1000, 2000, 5000, 10000, 20000];
/** One setting for each of the three endings: [label, barrier %, habitat difference, index into SP_TIMES]. */
const SP_PRESETS: Array<[string, number, number, number]> = [
  ["Long separation", 100, 3, 4],
  ["Short separation", 100, 3, 1],
  ["Similar habitats", 100, 1, 4],
];

interface SpRow {
  t: number;
  z1: number;
  z2: number;
  w: number;
}

function speciationRun(seed: number, barrier: number, theta: number, apart: number): { rows: SpRow[]; atLift: SpRow; end: SpRow } {
  const rand = rng(seed * 4099 + 3);
  let z1 = 0;
  let z2 = 0;
  let inc = 0;
  const rows: SpRow[] = [];
  const hybrid = () => Math.exp(-((z1 - z2) ** 2) / (2 * SP_C * SP_C)) * Math.exp(-inc / SP_I0);
  let atLift: SpRow = { t: 0, z1, z2, w: 1 };
  const total = apart + SP_AFTER;
  for (let t = 0; t <= total; t += SP_STEP) {
    const w = hybrid();
    const row = { t, z1, z2, w };
    rows.push(row);
    if (t === apart) atLift = row;
    const m = t < apart ? SP_M0 * (1 - barrier) : SP_M0 * w;
    const d1 = SP_PULL * (-theta / 2 - z1) + m * (z2 - z1);
    const d2 = SP_PULL * (theta / 2 - z2) + m * (z1 - z2);
    z1 += SP_STEP * d1 + 0.01 * gauss(rand);
    z2 += SP_STEP * d2 + 0.01 * gauss(rand);
    inc += SP_STEP * (SP_RHO * (1 - m / (m + SP_MC)) - 0.5 * m * inc);
    inc = Math.max(0, inc);
  }
  return { rows, atLift, end: rows[rows.length - 1] };
}

const traitColor = (z: number) => {
  const t = clamp((z + 2.2) / 4.4, 0, 1);
  return `rgb(${Math.round(76 + 170 * t)},${Math.round(201 - 23 * t)},${Math.round(240 - 133 * t)})`;
};

export function SpeciationLab() {
  const tl = useTl();
  const [seed, setSeed] = useState(1);
  const [barrier, setBarrier] = useState(100);
  const [theta, setTheta] = useState(SP_PRESETS[0][2]);
  const [timeIdx, setTimeIdx] = useState(SP_PRESETS[0][3]);

  const apart = SP_TIMES[timeIdx];
  const { rows, atLift, end } = speciationRun(seed, barrier / 100, theta, apart);
  const total = apart + SP_AFTER;
  const outcome = end.w > 0.8 ? "merged back into one population" : end.w < 0.2 ? "two species: hybrids rarely survive" : "partly isolated: a hybrid zone";
  const frame: P.Frame = { x: 70, y: 240, w: 800, h: 130, x0: 0, x1: total, y0: -2.5, y1: 3.4 };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 880, 420);
    D.label(ctx, "the two populations at the moment the barrier lifts", 450, 28, { size: 13, bold: true, maxW: 860 });
    // two valleys and the ridge between them
    ctx.fillStyle = "#16210f";
    ctx.beginPath();
    ctx.roundRect(70, 44, 330, 140, 10);
    ctx.roundRect(540, 44, 330, 140, 10);
    ctx.fill();
    const ridge = 20 + 120 * (barrier / 100);
    D.poly(ctx, [[400, 184], [470, 184 - ridge], [540, 184]], "#59636f", "#8fa0b3");
    const rand = rng(11);
    for (let i = 0; i < 36; i++) {
      D.dot(ctx, 86 + rand() * 298, 58 + rand() * 112, 6, traitColor(atLift.z1 + 0.35 * gauss(rand)));
      D.dot(ctx, 556 + rand() * 298, 58 + rand() * 112, 6, traitColor(atLift.z2 + 0.35 * gauss(rand)));
    }
    D.label(ctx, `${tl("hybrid fitness")} ${atLift.w.toFixed(2)}`, 470, 198, { size: 13, color: atLift.w < 0.2 ? D.COL.bad : atLift.w > 0.8 ? D.COL.good : D.COL.amber, bold: true });

    const half = total / 2;
    P.axes(ctx, frame, { xTicks: [0, half, total], yTicks: [-2, 0, 2], fmtX: (v) => fmtInt(v), xLabel: "generations", title: "trait of each population, and hybrid fitness", grid: false });
    ctx.fillStyle = "rgba(143,160,179,0.12)";
    ctx.fillRect(frame.x, frame.y, P.px(frame, apart) - frame.x, frame.h);
    D.label(ctx, "barrier in place", frame.x + 6, frame.y + 10, { size: 12, color: D.COL.muted, align: "left" });
    D.label(ctx, "barrier lifted", P.px(frame, apart) + 6, frame.y + 10, { size: 12, color: D.COL.muted, align: "left" });
    const skip = Math.max(1, Math.floor(rows.length / 400));
    const thin = rows.filter((_, i) => i % skip === 0);
    P.line(ctx, frame, thin.map((r) => [r.t, r.z1]), traitColor(-1.6), 2.5);
    P.line(ctx, frame, thin.map((r) => [r.t, r.z2]), traitColor(1.6), 2.5);
    // hybrid fitness on a 0–1 scale that fills the same frame
    P.line(ctx, frame, thin.map((r) => [r.t, -2.5 + 5 * r.w]), D.COL.text, 1.8, [5, 4]);
    P.legend(ctx, 80, 416, [[traitColor(-1.6), "population 1"], [traitColor(1.6), "population 2"], [D.COL.text, "hybrid fitness (0 at the bottom, 1 at the top)"]]);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="Two populations in valleys separated by a ridge, coloured by a trait, with the trait of each population and the fitness of their hybrids through time, before and after the barrier lifts"
      />
      <Controls>
        <Actions
          label="Examples"
          actions={SP_PRESETS.map(([label, b, th, ti]) => ({
            label,
            active: barrier === b && theta === th && timeIdx === ti,
            onClick: () => {
              setBarrier(b);
              setTheta(th);
              setTimeIdx(ti);
            },
          }))}
        />
        <Slider label="Barrier strength" min={0} max={100} step={1} value={barrier} onChange={setBarrier} fmt={(v) => `${v} %`} />
        <Slider label="Difference between the habitats" min={0} max={3.5} step={0.5} value={theta} onChange={setTheta} fmt={(v) => v.toFixed(1)} />
        <PickSlider label="Time apart" values={SP_TIMES} index={timeIdx} onChange={setTimeIdx} fmt={(v) => `${fmtInt(v)} ${tl("generations")}`} />
        <Actions actions={[{ label: "New run", onClick: () => setSeed(seed + 1) }]} />
      </Controls>
      <Readouts>
        <Readout label="Trait gap when the barrier lifts" value={Math.abs(atLift.z2 - atLift.z1).toFixed(2)} />
        <Readout label="Hybrid fitness then" value={atLift.w.toFixed(2)} tone="amber" />
        <Readout label="Trait gap 5,000 generations later" value={Math.abs(end.z2 - end.z1).toFixed(2)} />
        <Readout label="Hybrid fitness at the end" value={end.w.toFixed(2)} />
        <Readout label="Outcome" value={outcome} tone={end.w > 0.8 ? "good" : end.w < 0.2 ? "warn" : "amber"} />
      </Readouts>
    </>
  );
}

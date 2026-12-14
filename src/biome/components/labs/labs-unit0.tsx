"use client";

import { useRef, useState } from "react";
import SimCanvas, { type PointerInfo } from "@/shared/SimCanvas";
import { pickTarget } from "@/biome/components/labs/touch";
import { Actions, Controls, Readout, Readouts, Segmented, Select, Slider, useTl } from "@/biome/components/controls";
import { clamp, fmtInt, rng } from "@/biome/lib/sim/helpers";
import * as D from "@/biome/lib/sim/draw";
import * as P from "@/biome/lib/sim/plot";

/* =====================================================================
 * Lab 0.1 — Tolerance curves of two species along a temperature and a
 * moisture gradient. Performance on each factor is a bell curve around the
 * species' optimum; the factor on which a species does worst sets its
 * overall performance (Liebig's law of the minimum).
 * ===================================================================== */

interface Tolerance {
  name: string;
  color: string;
  tOpt: number;
  tWidth: number;
  mOpt: number;
  mWidth: number;
}

const SPECIES_A: Tolerance = { name: "Species A", color: D.COL.s1, tOpt: 12, tWidth: 4, mOpt: 70, mWidth: 14 };
const SPECIES_B: Tolerance = { name: "Species B", color: D.COL.s2, tOpt: 22, tWidth: 8, mOpt: 45, mWidth: 24 };

const bell = (x: number, opt: number, width: number) => Math.exp(-0.5 * ((x - opt) / width) ** 2);

function standing(perf: number): string {
  if (perf >= 0.6) return "thrives";
  if (perf >= 0.1) return "struggles";
  return "absent";
}

const TOL_FRAME_T: P.Frame = { x: 70, y: 50, w: 500, h: 300, x0: 0, x1: 40, y0: 0, y1: 1 };
const TOL_FRAME_M: P.Frame = { ...TOL_FRAME_T, x1: 100 };

export function ToleranceLab() {
  const tl = useTl();
  const [temp, setTemp] = useState(16);
  const [moist, setMoist] = useState(60);
  const [factor, setFactor] = useState<"temperature" | "moisture">("temperature");
  const dragging = useRef(false);

  const frame = factor === "temperature" ? TOL_FRAME_T : TOL_FRAME_M;
  const perf = (s: Tolerance) => {
    const pt = bell(temp, s.tOpt, s.tWidth);
    const pm = bell(moist, s.mOpt, s.mWidth);
    return { pt, pm, all: Math.min(pt, pm), limit: pt <= pm ? "temperature" : "moisture" };
  };
  const a = perf(SPECIES_A);
  const b = perf(SPECIES_B);

  const setFromPointer = (p: PointerInfo) => {
    const v = P.ux(frame, clamp(p.x, frame.x, frame.x + frame.w));
    if (factor === "temperature") setTemp(Math.round(v * 2) / 2);
    else setMoist(Math.round(v));
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 580, 420);
    const isT = factor === "temperature";
    P.axes(ctx, frame, {
      xTicks: isT ? [0, 10, 20, 30, 40] : [0, 25, 50, 75, 100],
      yTicks: [0, 0.5, 1],
      fmtY: (v) => `${Math.round(v * 100)} %`,
      xLabel: isT ? "temperature (°C)" : "soil moisture (%)",
      title: "performance along the gradient",
    });
    // the stress threshold and the optimum threshold
    P.hline(ctx, frame, 0.6, "rgba(143,160,179,0.5)", "optimum range above this line");
    P.hline(ctx, frame, 0.1, "rgba(143,160,179,0.5)", "limit of tolerance");
    for (const s of [SPECIES_A, SPECIES_B]) {
      const pts: Array<[number, number]> = [];
      for (let i = 0; i <= 200; i++) {
        const x = frame.x0 + ((frame.x1 - frame.x0) * i) / 200;
        pts.push([x, isT ? bell(x, s.tOpt, s.tWidth) : bell(x, s.mOpt, s.mWidth)]);
      }
      D.curve(ctx, pts.map(([x, y]) => [P.px(frame, x), P.py(frame, y)]), s.color, 2.5, frame.y + frame.h);
    }
    const now = isT ? temp : moist;
    const mx = P.px(frame, now);
    D.wire(ctx, [[mx, frame.y], [mx, frame.y + frame.h]], D.COL.accent, 2);
    D.dot(ctx, mx, frame.y + frame.h, 8, D.COL.accent);
    P.mark(ctx, frame, now, isT ? a.pt : a.pm, SPECIES_A.color);
    P.mark(ctx, frame, now, isT ? b.pt : b.pm, SPECIES_B.color);
    P.legend(ctx, 80, 412, [[SPECIES_A.color, "Species A (specialist)"], [SPECIES_B.color, "Species B (generalist)"]]);

    /* ---- the two sample plots ---- */
    D.panel(ctx, 600, 10, 290, 420);
    D.label(ctx, "a sample plot at these conditions", 745, 30, { size: 13, bold: true, maxW: 270 });
    [
      { s: SPECIES_A, r: a, y: 50 },
      { s: SPECIES_B, r: b, y: 245 },
    ].forEach(({ s, r, y }, k) => {
      ctx.fillStyle = "#16210f";
      ctx.beginPath();
      ctx.roundRect(615, y, 260, 110, 8);
      ctx.fill();
      const rand = rng(31 + k * 7);
      const n = Math.round(48 * r.all);
      for (let i = 0; i < 48; i++) {
        const x = 627 + rand() * 236;
        const yy = y + 12 + rand() * 86;
        if (i < n) D.dot(ctx, x, yy, 5, s.color);
      }
      D.label(ctx, s.name, 615, y + 126, { size: 13, color: s.color, align: "left", bold: true });
      D.label(ctx, standing(r.all), 875, y + 126, { size: 13, color: r.all >= 0.6 ? D.COL.good : r.all >= 0.1 ? D.COL.amber : D.COL.bad, align: "right", bold: true });
      D.barGauge(ctx, 615, y + 140, 260, 18, r.pt, r.limit === "temperature" ? D.COL.warm : "#3b4d66");
      D.barGauge(ctx, 615, y + 162, 260, 18, r.pm, r.limit === "moisture" ? D.COL.warm : "#3b4d66");
      D.label(ctx, "temperature", 621, y + 149, { size: 12, align: "left" });
      D.label(ctx, "moisture", 621, y + 171, { size: 12, align: "left" });
    });
  };

  const inFrame = (p: PointerInfo) => p.x >= frame.x - 20 && p.x <= frame.x + frame.w + 20 && p.y >= frame.y - 20 && p.y <= frame.y + frame.h + 40;

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onPointerDown={(p) => {
          if (inFrame(p)) {
            dragging.current = true;
            setFromPointer(p);
          }
        }}
        onPointerMove={(p) => {
          if (dragging.current) setFromPointer(p);
        }}
        onPointerUp={() => (dragging.current = false)}
        label="Tolerance curves of a specialist and a generalist species along a temperature or moisture gradient, with a marker for the present conditions and a sample plot for each species"
      />
      <Controls>
        <Segmented
          label="Gradient shown"
          options={[
            { value: "temperature", label: "Temperature" },
            { value: "moisture", label: "Moisture" },
          ]}
          value={factor}
          onChange={setFactor}
        />
        <Slider label="Temperature" min={0} max={40} step={0.5} value={temp} onChange={setTemp} fmt={(v) => `${v.toFixed(1)} °C`} />
        <Slider label="Soil moisture" min={0} max={100} step={1} value={moist} onChange={setMoist} fmt={(v) => `${v} %`} />
      </Controls>
      <Readouts>
        <Readout label="Species A" value={`${Math.round(a.all * 100)} % — ${tl(standing(a.all))}`} tone={a.all >= 0.6 ? "good" : a.all >= 0.1 ? "amber" : "warn"} />
        <Readout label="Limiting factor for A" value={a.limit} />
        <Readout label="Species B" value={`${Math.round(b.all * 100)} % — ${tl(standing(b.all))}`} tone={b.all >= 0.6 ? "good" : b.all >= 0.1 ? "amber" : "warn"} />
        <Readout label="Limiting factor for B" value={b.limit} />
        <Readout label="Both present" value={a.all >= 0.1 && b.all >= 0.1 ? "yes" : "no"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 0.2 — An energy pyramid on a real landscape: net primary production
 * per square metre, a transfer efficiency between trophic levels, the area
 * of the landscape and the yearly energy need of one top predator give the
 * number of top predators the land can feed.
 * ===================================================================== */

const PRODUCERS = [
  { id: "desert", label: "Desert scrub", npp: 1500 },
  { id: "grassland", label: "Grassland", npp: 10000 },
  { id: "forest", label: "Temperate forest", npp: 20000 },
  { id: "rainforest", label: "Tropical rainforest", npp: 37000 },
];
/** Rough field energy needs of one adult, kJ per year. */
const PREDATORS = [
  { id: "weasel", label: "Weasel", need: 1e5 },
  { id: "fox", label: "Fox", need: 9e5 },
  { id: "wolf", label: "Wolf", need: 6e6 },
];
const LEVEL_NAMES = ["producers", "primary consumers", "secondary consumers", "tertiary consumers", "quaternary consumers"];
const LEVEL_COLORS = [D.COL.s5, D.COL.s1, D.COL.s2, D.COL.s4, D.COL.s3];
const AREAS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000];

/** A number of kJ as a short figure: 20,000 or 3.1 million. */
function fmtEnergy(v: number): string {
  if (v >= 1e9) return `${(v / 1e9).toPrecision(3)} × 10⁹`;
  if (v >= 1e6) return `${(v / 1e6).toPrecision(3)} × 10⁶`;
  if (v >= 100) return fmtInt(v);
  return v.toPrecision(2);
}

export function PyramidLab() {
  const tl = useTl();
  const [habitat, setHabitat] = useState("forest");
  const [eff, setEff] = useState(10);
  const [areaIdx, setAreaIdx] = useState(6);
  const [predator, setPredator] = useState("fox");
  const [levels, setLevels] = useState(4);

  const npp = PRODUCERS.find((p) => p.id === habitat)!.npp;
  const need = PREDATORS.find((p) => p.id === predator)!.need;
  const area = AREAS[areaIdx];
  const flow = Array.from({ length: levels }, (_, i) => npp * (eff / 100) ** i); // kJ per m² per year
  const top = flow[levels - 1];
  const supported = (top * area * 1e6) / need;
  const areaEach = need / top / 1e6; // km² per predator

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 880, 420);
    D.label(ctx, "energy passing through each level, per square metre and year", 450, 32, { size: 13, bold: true, maxW: 840 });
    const cx = 330;
    const base = 390;
    const stepH = 62;
    const maxW = 560;
    // bar width on a logarithmic scale: each factor of ten is one fixed step
    const wOf = (v: number) => clamp(maxW * (1 + Math.log10(v / 40000) / 6), 6, maxW);
    flow.forEach((v, i) => {
      const y = base - (i + 1) * stepH;
      const w = wOf(v);
      ctx.fillStyle = LEVEL_COLORS[i];
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.roundRect(cx - w / 2, y + 6, w, stepH - 12, 6);
      ctx.fill();
      ctx.globalAlpha = 1;
      D.label(ctx, LEVEL_NAMES[i], 640, y + stepH / 2 - 9, { size: 13, color: LEVEL_COLORS[i], align: "left", bold: true, maxW: 235 });
      D.label(ctx, `${fmtEnergy(v)} kJ`, 640, y + stepH / 2 + 9, { size: 13, color: D.COL.text, align: "left", mono: true });
    });
    D.label(ctx, "bar widths are logarithmic: one step of the scale is a factor of ten", cx, 412, { size: 12, color: D.COL.muted, maxW: 600 });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="An energy pyramid with one bar per trophic level, drawn on a logarithmic scale, showing how much energy passes through each level per square metre and year"
      />
      <Controls>
        <Select label="Vegetation" options={PRODUCERS.map((p) => ({ value: p.id, label: p.label }))} value={habitat} onChange={setHabitat} />
        <Slider label="Transfer efficiency" min={2} max={25} step={1} value={eff} onChange={setEff} fmt={(v) => `${v} %`} />
        <Slider label="Trophic levels" min={3} max={5} step={1} value={levels} onChange={setLevels} />
        <Slider label="Landscape area" min={0} max={AREAS.length - 1} step={1} value={areaIdx} onChange={setAreaIdx} fmt={(i) => `${fmtInt(AREAS[i])} km²`} />
        <Segmented label="Top predator" options={PREDATORS.map((p) => ({ value: p.id, label: p.label }))} value={predator} onChange={setPredator} />
      </Controls>
      <Readouts>
        <Readout label="Net primary production" value={`${fmtInt(npp)} ${tl("kJ/m²/yr")}`} />
        <Readout label="Reaches the top level" value={`${fmtEnergy(top)} ${tl("kJ/m²/yr")}`} tone="amber" />
        <Readout label="Share of plant production" value={`${((top / npp) * 100).toPrecision(2)} %`} />
        <Readout label="Top predators the area feeds" value={supported >= 10 ? fmtInt(supported) : supported.toFixed(1)} tone={supported >= 50 ? "good" : supported >= 2 ? "amber" : "warn"} />
        <Readout label="Land per top predator" value={`${areaEach >= 10 ? fmtInt(areaEach) : areaEach.toPrecision(2)} km²`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 0.3 — A food web of ten species as a generalised Lotka–Volterra
 * system. Every species limits itself a little; consumers lose numbers
 * without food and gain from each food species. The parameters are scaled
 * so that the complete web rests at 1 (100 %) for every species. Removing
 * or returning a species and integrating forward (fourth-order Runge–Kutta)
 * shows the direct and the indirect effects.
 *
 * Wolves live mostly on deer but gain enough from hares to hang on at a
 * low number when the deer are gone and the hares multiply. A consumer
 * dies out only when its foods are gone or too scarce to support it, and
 * the readouts then name it and its missing food.
 * ===================================================================== */

const WEB = [
  { name: "Grass", level: 0, x: 170, color: D.COL.s5 },
  { name: "Shrubs", level: 0, x: 400, color: D.COL.s5 },
  { name: "Grasshoppers", level: 1, x: 75, color: D.COL.s1 },
  { name: "Voles", level: 1, x: 205, color: D.COL.s1 },
  { name: "Hares", level: 1, x: 335, color: D.COL.s1 },
  { name: "Deer", level: 1, x: 465, color: D.COL.s1 },
  { name: "Songbirds", level: 2, x: 75, color: D.COL.s2 },
  { name: "Foxes", level: 3, x: 270, color: D.COL.s4 },
  { name: "Hawks", level: 3, x: 140, color: D.COL.s4 },
  { name: "Wolves", level: 3, x: 430, color: D.COL.s4 },
];
const WEB_Y = [372, 262, 166, 70];
/** [consumer, food, loss to the food, gain to the consumer] */
const WEB_LINKS: Array<[number, number, number, number]> = [
  [2, 0, 0.4, 1.3], [3, 0, 0.4, 1.2], [4, 0, 0.25, 0.6], [4, 1, 0.25, 0.5], [5, 1, 0.6, 1.0], [5, 0, 0.15, 0.3], [6, 2, 0.7, 0.9],
  [7, 3, 0.45, 0.45], [7, 4, 0.3, 0.3], [7, 6, 0.15, 0.15], [8, 3, 0.35, 0.4], [8, 6, 0.4, 0.4], [9, 5, 0.7, 0.5], [9, 4, 0.2, 0.3],
];
const WEB_SELF = [1, 1, 0.25, 0.25, 0.25, 0.25, 0.25, 0.3, 0.3, 0.3];
const WEB_N = WEB.length;
const WEB_A: number[][] = (() => {
  const A = Array.from({ length: WEB_N }, () => Array<number>(WEB_N).fill(0));
  for (let i = 0; i < WEB_N; i++) A[i][i] = -WEB_SELF[i];
  for (const [c, f, loss, gain] of WEB_LINKS) {
    A[f][c] -= loss;
    A[c][f] += gain;
  }
  return A;
})();
/** Intrinsic rates chosen so that the full web is at rest with every species at 1. */
const WEB_R = WEB_A.map((row) => -row.reduce((s, v) => s + v, 0));
const WEB_YEARS = 40;
const WEB_DT = 0.02;

function webRate(N: number[]): number[] {
  return N.map((x, i) => {
    let g = WEB_R[i];
    for (let j = 0; j < WEB_N; j++) g += WEB_A[i][j] * N[j];
    return x * g;
  });
}

/** Integrate from `start`; returns one row per quarter year. */
function webRun(start: number[]): number[][] {
  let N = start.slice();
  const out: number[][] = [N.slice()];
  const steps = Math.round(WEB_YEARS / WEB_DT);
  for (let s = 1; s <= steps; s++) {
    const k1 = webRate(N);
    const k2 = webRate(N.map((x, i) => x + (WEB_DT / 2) * k1[i]));
    const k3 = webRate(N.map((x, i) => x + (WEB_DT / 2) * k2[i]));
    const k4 = webRate(N.map((x, i) => x + WEB_DT * k3[i]));
    N = N.map((x, i) => {
      const v = x + (WEB_DT / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
      return v < 1e-4 ? 0 : v; // below one ten-thousandth of the usual number a population is gone
    });
    if (s % 12 === 0) out.push(N.slice());
  }
  return out;
}

const WEB_FRAME: P.Frame = { x: 610, y: 60, w: 265, h: 300, x0: 0, x1: WEB_YEARS, y0: 0, y1: 2.5 };

export function FoodWebLab() {
  const tl = useTl();
  const [start, setStart] = useState<number[]>(() => Array<number>(WEB_N).fill(1));
  const [picked, setPicked] = useState(9);

  const run = webRun(start);
  const end = run[run.length - 1];
  const alive = start.map((v) => v > 0);

  /** Remove a species, or bring it back at 5 % of its usual number, starting from where the web now stands. */
  const toggle = (i: number) => {
    const next = end.slice();
    next[i] = alive[i] ? 0 : 0.05;
    setStart(next);
    setPicked(i);
  };

  const others = end.map((v, i) => ({ i, v })).filter((o) => o.i !== picked && alive[o.i]);
  // with the complete web at rest nobody has gained or lost, so nobody is named
  const top = others.reduce((m, o) => (o.v > m.v ? o : m), others[0]);
  const bottom = others.reduce((m, o) => (o.v < m.v ? o : m), others[0]);
  const winner = top && top.v > 1.005 ? top : undefined;
  const loser = bottom && bottom.v < 0.995 ? bottom : undefined;
  const pct = (v: number) => `${Math.round(v * 100)} %`;
  // species that were not removed by hand but died out in the run; a consumer whose remaining
  // foods cannot even balance its own losses has starved, and the readout says so
  const gone = WEB.map((_, i) => i).filter((i) => alive[i] && end[i] <= 0);
  const starved = gone.filter((i) => WEB_R[i] < 0 && WEB_R[i] + WEB_A[i].reduce((sum, a, j) => sum + (j !== i && a > 0 ? a * end[j] : 0), 0) <= 0);
  const listed = (ids: number[]) => ids.map((i) => tl(WEB[i].name)).join(" · ");
  const hunted = gone.filter((i) => !starved.includes(i));
  const goneText =
    gone.length === 0
      ? tl("no species")
      : [starved.length ? `${listed(starved)}: ${tl("too little food left")}` : "", hunted.length ? listed(hunted) : ""].filter(Boolean).join(" · ");

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 540, 420);
    for (const [c, f] of WEB_LINKS) {
      const on = alive[c] && alive[f] && end[c] > 0 && end[f] > 0;
      const hot = c === picked || f === picked;
      D.wire(ctx, [[WEB[f].x, WEB_Y[WEB[f].level] - 14], [WEB[c].x, WEB_Y[WEB[c].level] + 14]], on ? (hot ? "rgba(74,222,128,0.8)" : "rgba(143,160,179,0.45)") : "rgba(143,160,179,0.12)", hot ? 2.5 : 1.5);
    }
    WEB.forEach((s, i) => {
      const y = WEB_Y[s.level];
      const v = end[i];
      const r = v <= 0 ? 7 : clamp(7 + 9 * Math.sqrt(v), 8, 24);
      if (v > 0) D.dot(ctx, s.x, y, r, s.color);
      else D.ring(ctx, s.x, y, 10, "rgba(242,109,109,0.8)", 2);
      if (i === picked) D.ring(ctx, s.x, y, r + 5, D.COL.text, 2);
      D.label(ctx, s.name, s.x, y + r + 12, { size: 12, color: v > 0 ? D.COL.text : D.COL.bad, bold: i === picked });
    });
    D.label(ctx, "circle size shows the number after 40 years", 280, 418, { size: 12, color: D.COL.muted, maxW: 520 });

    D.panel(ctx, 560, 10, 330, 420);
    P.axes(ctx, WEB_FRAME, {
      xTicks: [0, 10, 20, 30, 40],
      yTicks: [0, 0.5, 1, 1.5, 2, 2.5],
      fmtY: (v) => `${Math.round(v * 100)}`,
      xLabel: "years",
      title: "numbers (% of the complete web)",
    });
    P.hline(ctx, WEB_FRAME, 1, "rgba(143,160,179,0.6)");
    WEB.forEach((s, i) => {
      if (i === picked) return;
      P.line(ctx, WEB_FRAME, run.map((row, k) => [k * 0.24, row[i]]), "rgba(143,160,179,0.35)", 1.2);
    });
    for (const o of [loser, winner]) {
      if (!o) continue;
      P.line(ctx, WEB_FRAME, run.map((row, k) => [k * 0.24, row[o.i]]), o === winner ? D.COL.good : D.COL.bad, 2.5);
    }
    P.line(ctx, WEB_FRAME, run.map((row, k) => [k * 0.24, row[picked]]), D.COL.text, 2.5, [6, 4]);
    if (winner) D.label(ctx, `${tl(WEB[winner.i].name)} ↑`, 618, 402, { size: 12, color: D.COL.good, align: "left", bold: true });
    if (loser) D.label(ctx, `${tl(WEB[loser.i].name)} ↓`, 880, 402, { size: 12, color: D.COL.bad, align: "right", bold: true });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onClick={(p) => {
          const hit = pickTarget(p, WEB.map((s) => ({ x: s.x, y: WEB_Y[s.level], r: 18 })));
          if (hit >= 0) toggle(hit);
        }}
        label="A food web of ten species on four levels, with links from each food to its consumers, and a chart of every species' numbers over forty years after a species is removed or returned"
      />
      <Controls>
        <Select label="Species" options={WEB.map((s, i) => ({ value: String(i), label: s.name }))} value={String(picked)} onChange={(v) => setPicked(Number(v))} />
        <Actions
          actions={[
            { label: alive[picked] ? "Remove this species" : "Bring this species back", onClick: () => toggle(picked) },
            { label: "↺ Reset", onClick: () => setStart(Array<number>(WEB_N).fill(1)) },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label={WEB[picked].name} value={alive[picked] ? pct(end[picked]) : "removed"} tone={alive[picked] ? undefined : "warn"} />
        <Readout label="Largest gain" value={winner ? `${tl(WEB[winner.i].name)}: ${pct(winner.v)}` : "—"} tone="good" />
        <Readout label="Largest loss" value={loser ? `${tl(WEB[loser.i].name)}: ${pct(loser.v)}` : "—"} tone="warn" />
        <Readout label="Died out as a result" value={goneText} tone={gone.length ? "warn" : undefined} />
        <Readout label="Grass" value={pct(end[0])} />
        <Readout label="Shrubs" value={pct(end[1])} />
        <Readout label="Species left" value={`${end.filter((v) => v > 0).length} / ${WEB_N}`} />
      </Readouts>
    </>
  );
}

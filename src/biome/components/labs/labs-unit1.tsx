"use client";

import { useRef, useState } from "react";
import SimCanvas, { hitRadius, type PointerInfo } from "@/shared/SimCanvas";
import { Controls, Readout, Readouts, Slider, Toggle, useTl } from "@/biome/components/controls";
import { clamp, fmtInt } from "@/biome/lib/sim/helpers";
import * as D from "@/biome/lib/sim/draw";
import * as P from "@/biome/lib/sim/plot";

/* =====================================================================
 * Lab 1.1 — The logistic equation dN/dt = rN(1 − N/K), integrated in small
 * steps, with an optional time lag: the brake then depends on the numbers
 * a while ago, N(t − τ), which is Hutchinson's delayed logistic equation.
 * Its behaviour is set by r·τ: below 1/e a smooth approach, up to π/2
 * damped swings, above π/2 lasting cycles.
 * ===================================================================== */

const LOG_YEARS = 60;
const LOG_DT = 0.005;

interface LogRun {
  pts: Array<[number, number]>;
  peak: number;
  low: number;
  end: number;
  tHalf: number;
}

function logisticRun(r: number, K: number, N0: number, lag: number): LogRun {
  const steps = Math.round(LOG_YEARS / LOG_DT);
  const back = Math.round(lag / LOG_DT);
  const hist = new Float64Array(steps + 1);
  hist[0] = N0;
  let peak = N0;
  let tPeak = 0;
  let tHalf = N0 >= K / 2 ? 0 : NaN;
  for (let s = 0; s < steps; s++) {
    const N = hist[s];
    const seen = s - back >= 0 ? hist[s - back] : N0;
    const next = Math.max(0, N + LOG_DT * r * N * (1 - seen / K));
    hist[s + 1] = next;
    if (next > peak) {
      peak = next;
      tPeak = (s + 1) * LOG_DT;
    }
    if (isNaN(tHalf) && next >= K / 2) tHalf = (s + 1) * LOG_DT;
  }
  let low = Infinity;
  for (let s = Math.round(tPeak / LOG_DT); s <= steps; s++) low = Math.min(low, hist[s]);
  const pts: Array<[number, number]> = [];
  for (let s = 0; s <= steps; s += 20) pts.push([s * LOG_DT, hist[s]]);
  return { pts, peak, low, end: hist[steps], tHalf };
}

function lagBehaviour(r: number, lag: number): string {
  const x = r * lag;
  if (x < 1 / Math.E) return "smooth approach to K";
  if (x < Math.PI / 2) return "overshoot, swings die away";
  return "lasting boom and bust";
}

export function LogisticLab() {
  const tl = useTl();
  const [r, setR] = useState(0.5);
  const [K, setK] = useState(500);
  const [N0, setN0] = useState(10);
  const [lag, setLag] = useState(0);

  const run = logisticRun(r, K, N0, lag);
  const yMax = Math.max(K * 1.5, N0 * 1.1, run.peak * 1.08);
  const top = Math.ceil(yMax / 200) * 200;
  const frame: P.Frame = { x: 75, y: 50, w: 485, h: 310, x0: 0, x1: LOG_YEARS, y0: 0, y1: top };
  const gMax = (r * K) / 4;
  const gFrame: P.Frame = { x: 655, y: 50, w: 215, h: 310, x0: 0, x1: K * 1.25, y0: -gMax * 0.5, y1: gMax * 1.25 };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 570, 420);
    const yStep = top / 4;
    P.axes(ctx, frame, {
      xTicks: [0, 10, 20, 30, 40, 50, 60],
      yTicks: [0, yStep, 2 * yStep, 3 * yStep, top],
      fmtY: (v) => fmtInt(v),
      xLabel: "years",
      title: "population size",
    });
    P.hline(ctx, frame, K, D.COL.amber, `K = ${K}`);
    // unlimited growth for comparison
    const expo: Array<[number, number]> = [];
    for (let t = 0; t <= LOG_YEARS; t += 0.25) {
      const v = N0 * Math.exp(r * t);
      expo.push([t, v]);
      if (v > top * 1.2) break;
    }
    P.line(ctx, frame, expo, "rgba(143,160,179,0.7)", 1.5, [4, 4]);
    P.line(ctx, frame, run.pts, D.COL.accent, 2.8);
    P.legend(ctx, 85, 412, [[D.COL.accent, "with a limit"], ["rgba(143,160,179,0.9)", "without a limit"]]);

    D.panel(ctx, 590, 10, 300, 420);
    P.axes(ctx, gFrame, {
      xTicks: [0, K / 2, K],
      yTicks: [0, gMax],
      fmtX: (v) => fmtInt(v),
      fmtY: (v) => (v === 0 ? "0" : `+${v.toFixed(0)}`),
      xLabel: "population size",
      title: "growth per year",
    });
    P.hline(ctx, gFrame, 0, "rgba(143,160,179,0.6)");
    const para: Array<[number, number]> = [];
    for (let i = 0; i <= 100; i++) {
      const n = (K * 1.25 * i) / 100;
      para.push([n, r * n * (1 - n / K)]);
    }
    P.line(ctx, gFrame, para, D.COL.s1, 2.5);
    P.mark(ctx, gFrame, K / 2, gMax, D.COL.amber);
    D.label(ctx, `${tl("fastest at")} K/2`, P.px(gFrame, K / 2), P.py(gFrame, gMax) - 16, { size: 12, color: D.COL.amber });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A population growing over sixty years under the logistic equation, with the carrying capacity, unlimited growth for comparison, and the yearly growth plotted against population size"
      />
      <Controls>
        <Slider label="Growth rate r" min={0.1} max={1.5} step={0.05} value={r} onChange={setR} fmt={(v) => `${v.toFixed(2)} ${tl("per year")}`} />
        <Slider label="Carrying capacity K" min={100} max={1000} step={50} value={K} onChange={setK} />
        <Slider label="Starting size" min={5} max={1500} step={5} value={N0} onChange={setN0} />
        <Slider label="Time lag" min={0} max={5} step={0.25} value={lag} onChange={setLag} fmt={(v) => `${v.toFixed(2)} ${tl("years")}`} />
      </Controls>
      <Readouts>
        <Readout label="Doubling time while rare" value={`${(Math.LN2 / r).toFixed(2)} ${tl("years")}`} />
        <Readout label="Size after 60 years" value={fmtInt(run.end)} />
        <Readout label="Highest size" value={fmtInt(run.peak)} tone={run.peak > K * 1.05 ? "warn" : undefined} />
        <Readout label="Lowest size after the peak" value={fmtInt(run.low)} tone={run.low < K * 0.2 ? "warn" : undefined} />
        <Readout label="Reaches K/2 after" value={isNaN(run.tHalf) ? "never" : `${run.tHalf.toFixed(1)} ${tl("years")}`} />
        <Readout label="Fastest growth (rK/4)" value={`${gMax.toFixed(1)} ${tl("per year")}`} tone="amber" />
        <Readout label="Behaviour" value={lagBehaviour(r, lag)} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.2 — Lotka–Volterra predator and prey, integrated with fourth-order
 * Runge–Kutta at a small step (the plain model has neutral cycles, which a
 * cruder integrator would make spiral). Options: a carrying capacity for the
 * prey, and a refuge in which a fixed number of prey cannot be caught.
 * ===================================================================== */

const PP_B = 0.04;
const PP_C = 0.6;
const PP_D = 0.012;
const PP_K = 150;
const PP_REFUGE = 15;
const PP_YEARS = 60;
const PP_DT = 0.005;

interface PPRun {
  pts: Array<[number, number, number]>;
  period: number;
  lagYears: number;
  preyMin: number;
  preyMax: number;
  predMin: number;
  predMax: number;
  drift: number;
}

function ppRun(a: number, x0: number, y0: number, capacity: boolean, refuge: boolean): PPRun {
  const f = (x: number, y: number): [number, number] => {
    const exposed = refuge ? Math.max(0, x - PP_REFUGE) : x;
    return [a * x * (capacity ? 1 - x / PP_K : 1) - PP_B * exposed * y, -PP_C * y + PP_D * exposed * y];
  };
  const V = (x: number, y: number) => PP_D * x - PP_C * Math.log(x) + PP_B * y - a * Math.log(y);
  let x = x0;
  let y = y0;
  const v0 = V(x0, y0);
  const steps = Math.round(PP_YEARS / PP_DT);
  const pts: Array<[number, number, number]> = [[0, x, y]];
  const preyPeaks: number[] = [];
  const predPeaks: number[] = [];
  let px1 = x;
  let px2 = x;
  let py1 = y;
  let py2 = y;
  let preyMin = x;
  let preyMax = x;
  let predMin = y;
  let predMax = y;
  for (let s = 1; s <= steps; s++) {
    const [k1x, k1y] = f(x, y);
    const [k2x, k2y] = f(x + (PP_DT / 2) * k1x, y + (PP_DT / 2) * k1y);
    const [k3x, k3y] = f(x + (PP_DT / 2) * k2x, y + (PP_DT / 2) * k2y);
    const [k4x, k4y] = f(x + PP_DT * k3x, y + PP_DT * k3y);
    x = Math.max(1e-9, x + (PP_DT / 6) * (k1x + 2 * k2x + 2 * k3x + k4x));
    y = Math.max(1e-9, y + (PP_DT / 6) * (k1y + 2 * k2y + 2 * k3y + k4y));
    const t = s * PP_DT;
    if (px1 > px2 && px1 > x) preyPeaks.push(t - PP_DT);
    if (py1 > py2 && py1 > y) predPeaks.push(t - PP_DT);
    px2 = px1;
    px1 = x;
    py2 = py1;
    py1 = y;
    // the ranges describe the second half of the run, once any transient has passed
    if (t >= PP_YEARS / 2) {
      if (t - PP_DT < PP_YEARS / 2) {
        preyMin = preyMax = x;
        predMin = predMax = y;
      }
      preyMin = Math.min(preyMin, x);
      preyMax = Math.max(preyMax, x);
      predMin = Math.min(predMin, y);
      predMax = Math.max(predMax, y);
    }
    if (s % 20 === 0) pts.push([t, x, y]);
  }
  const period = preyPeaks.length >= 2 ? (preyPeaks[preyPeaks.length - 1] - preyPeaks[0]) / (preyPeaks.length - 1) : NaN;
  let lagYears = NaN;
  if (preyPeaks.length && predPeaks.length) {
    const p0 = preyPeaks[0];
    const next = predPeaks.find((t) => t > p0);
    if (next !== undefined) lagYears = next - p0;
  }
  const drift = !capacity && !refuge ? Math.abs((V(x, y) - v0) / v0) : NaN;
  return { pts, period, lagYears, preyMin, preyMax, predMin, predMax, drift };
}

const PP_TIME: P.Frame = { x: 70, y: 50, w: 420, h: 310, x0: 0, x1: PP_YEARS, y0: 0, y1: 160 };
const PP_PHASE: P.Frame = { x: 590, y: 50, w: 280, h: 310, x0: 0, x1: 160, y0: 0, y1: 70 };

export function PredatorPreyLab() {
  const tl = useTl();
  const [a, setA] = useState(0.8);
  const [x0, setX0] = useState(80);
  const [y0, setY0] = useState(20);
  const [capacity, setCapacity] = useState(false);
  const [refuge, setRefuge] = useState(false);
  const dragging = useRef(false);

  const run = ppRun(a, x0, y0, capacity, refuge);
  const eqX = PP_C / PP_D + (refuge ? PP_REFUGE : 0);
  const eqY = ((a * eqX * (capacity ? 1 - eqX / PP_K : 1)) / (PP_B * (eqX - (refuge ? PP_REFUGE : 0))));
  const steady = run.preyMax - run.preyMin < 0.5;

  const moveStart = (p: PointerInfo) => {
    setX0(clamp(Math.round(P.ux(PP_PHASE, p.x)), 5, 150));
    setY0(clamp(Math.round(P.uy(PP_PHASE, p.y)), 2, 60));
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 500, 420);
    P.axes(ctx, PP_TIME, { xTicks: [0, 10, 20, 30, 40, 50, 60], yTicks: [0, 40, 80, 120, 160], xLabel: "years", title: "numbers through time" });
    P.line(ctx, PP_TIME, run.pts.map(([t, x]) => [t, x]), D.COL.s1, 2.5);
    P.line(ctx, PP_TIME, run.pts.map(([t, , y]) => [t, y]), D.COL.s4, 2.5);
    P.legend(ctx, 80, 412, [[D.COL.s1, "prey"], [D.COL.s4, "predators"]]);

    D.panel(ctx, 520, 10, 370, 420);
    P.axes(ctx, PP_PHASE, { xTicks: [0, 40, 80, 120, 160], yTicks: [0, 20, 40, 60], xLabel: "prey", yLabel: "predators", title: "predators against prey" });
    P.vline(ctx, PP_PHASE, eqX, "rgba(143,160,179,0.6)");
    P.line(ctx, PP_PHASE, run.pts.map(([, x, y]) => [x, y]), D.COL.accent, 2);
    if (eqY > 0) P.mark(ctx, PP_PHASE, eqX, eqY, D.COL.amber, 4);
    const sx = P.px(PP_PHASE, x0);
    const sy = P.py(PP_PHASE, y0);
    D.dot(ctx, sx, sy, 8, D.COL.text);
    D.ring(ctx, sx, sy, 13, D.COL.text, 1.5);
    D.label(ctx, "start (drag me)", sx + 18, sy - 12, { size: 12, color: D.COL.text, align: sx > 760 ? "right" : "left" });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onPointerDown={(p) => {
          if (Math.hypot(p.x - P.px(PP_PHASE, x0), p.y - P.py(PP_PHASE, y0)) < hitRadius(p, 18)) dragging.current = true;
        }}
        onPointerMove={(p) => {
          if (dragging.current) moveStart(p);
        }}
        onPointerUp={() => (dragging.current = false)}
        label="Predator and prey numbers over sixty years from the Lotka–Volterra equations, and the same run as a loop in a plot of predators against prey with a draggable starting point"
      />
      <Controls>
        <Slider label="Prey at the start" min={5} max={150} step={1} value={x0} onChange={setX0} />
        <Slider label="Predators at the start" min={2} max={60} step={1} value={y0} onChange={setY0} />
        <Slider label="Prey growth rate" min={0.2} max={1.6} step={0.05} value={a} onChange={setA} fmt={(v) => `${v.toFixed(2)} ${tl("per year")}`} />
        <Toggle label="Prey carrying capacity (150)" value={capacity} onChange={setCapacity} />
        <Toggle label="Refuge for 15 prey" value={refuge} onChange={setRefuge} />
      </Controls>
      <Readouts>
        <Readout label="Balance point" value={`${eqX.toFixed(0)} ${tl("prey")} · ${eqY.toFixed(1)} ${tl("predators")}`} />
        <Readout label="Cycle length" value={steady || isNaN(run.period) ? "no cycle" : `${run.period.toFixed(1)} ${tl("years")}`} tone="amber" />
        <Readout label="Predator peak follows prey peak by" value={steady || isNaN(run.lagYears) ? "—" : `${run.lagYears.toFixed(1)} ${tl("years")}`} />
        <Readout label="Prey, years 30–60" value={`${run.preyMin.toFixed(0)} – ${run.preyMax.toFixed(0)}`} />
        <Readout label="Predators, years 30–60" value={`${run.predMin.toFixed(1)} – ${run.predMax.toFixed(1)}`} />
        <Readout label="Integration error" value={isNaN(run.drift) ? "—" : `${(run.drift * 100).toFixed(4)} %`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.3 — Lotka–Volterra competition between two species whose diets are
 * bell curves along one resource axis. The competition coefficient follows
 * from how far apart the two diets lie (MacArthur and Levins): for equal
 * widths w and a distance d, α = exp(−d² / 4w²). Coexistence needs
 * α < K₁/K₂ < 1/α.
 *
 * How long the two take to settle depends strongly on the settings: a few
 * years when both persist, centuries when one slowly displaces a near
 * equal. The model always runs CO_YEARS; the time chart shows the shortest
 * span from CO_SPANS in which the approach to the long-run numbers still
 * takes up most of the width.
 * ===================================================================== */

const CO_K1 = 100;
const CO_YEARS = 640;
const CO_SPANS = [10, 20, 40, 80, 160, 320, 640];
/** Both species within this many individuals of their long-run numbers counts as settled. */
const CO_NEAR = 2;
const CO_DT = 0.02;

function competitionRun(alpha: number, K2: number): Array<[number, number, number]> {
  let n1 = 10;
  let n2 = 10;
  const f = (a: number, b: number): [number, number] => [a * (1 - (a + alpha * b) / CO_K1), b * (1 - (b + alpha * a) / K2)];
  const pts: Array<[number, number, number]> = [[0, n1, n2]];
  const steps = Math.round(CO_YEARS / CO_DT);
  for (let s = 1; s <= steps; s++) {
    const [k1a, k1b] = f(n1, n2);
    const [k2a, k2b] = f(n1 + (CO_DT / 2) * k1a, n2 + (CO_DT / 2) * k1b);
    const [k3a, k3b] = f(n1 + (CO_DT / 2) * k2a, n2 + (CO_DT / 2) * k2b);
    const [k4a, k4b] = f(n1 + CO_DT * k3a, n2 + CO_DT * k3b);
    n1 += (CO_DT / 6) * (k1a + 2 * k2a + 2 * k3a + k4a);
    n2 += (CO_DT / 6) * (k1b + 2 * k2b + 2 * k3b + k4b);
    if (s % 5 === 0) pts.push([s * CO_DT, n1, n2]);
  }
  return pts;
}

const CO_DIET: P.Frame = { x: 70, y: 45, w: 420, h: 120, x0: -3.5, x1: 6.5, y0: 0, y1: 1.1 };
const CO_PHASE: P.Frame = { x: 590, y: 50, w: 280, h: 310, x0: 0, x1: 180, y0: 0, y1: 180 };

export function CompetitionLab() {
  const tl = useTl();
  const [dist, setDist] = useState(1.5);
  const [K2, setK2] = useState(100);

  const alpha = Math.exp(-(dist * dist) / 4);
  const run = competitionRun(alpha, K2);
  const ratio = CO_K1 / K2;
  // the long-run result from the isoclines
  let outcome: string;
  let end1: number;
  let end2: number;
  if (alpha > 0.9999 && K2 === CO_K1) {
    outcome = "neutral: no winner, chance decides";
    [, end1, end2] = run[run.length - 1];
  } else if (ratio > alpha && ratio < 1 / alpha) {
    outcome = "both persist";
    end1 = (CO_K1 - alpha * K2) / (1 - alpha * alpha);
    end2 = (K2 - alpha * CO_K1) / (1 - alpha * alpha);
  } else if (ratio >= 1 / alpha) {
    outcome = "species 1 displaces species 2";
    end1 = CO_K1;
    end2 = 0;
  } else {
    outcome = "species 2 displaces species 1";
    end1 = 0;
    end2 = K2;
  }
  const [, sim1, sim2] = run[run.length - 1];
  // the last moment at which either species is still further than CO_NEAR from its long-run number
  let last = run.length - 1;
  while (last >= 0 && Math.abs(run[last][1] - end1) <= CO_NEAR && Math.abs(run[last][2] - end2) <= CO_NEAR) last--;
  const settled = last < run.length - 1;
  const settle = last < 0 ? 0 : run[Math.min(last + 1, run.length - 1)][0];
  const span = settled ? CO_SPANS.find((y) => y >= settle / 0.8) ?? CO_YEARS : CO_YEARS;
  const shown = run.filter(([t]) => t <= span + 1e-9);
  const timeFrame: P.Frame = { x: 70, y: 230, w: 420, h: 140, x0: 0, x1: span, y0: 0, y1: 180 };
  const timeTicks = span === 10 ? [0, 2, 4, 6, 8, 10] : [0, span / 4, span / 2, (3 * span) / 4, span];

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 500, 420);
    P.axes(ctx, CO_DIET, { xLabel: "food size (small → large)", title: "what each species eats", grid: false });
    const c1 = 0;
    const c2 = dist;
    const g = (x: number, c: number) => Math.exp(-0.5 * (x - c) ** 2);
    const xs = Array.from({ length: 201 }, (_, i) => -3.5 + (10 * i) / 200);
    D.poly(ctx, [[P.px(CO_DIET, -3.5), P.py(CO_DIET, 0)], ...xs.map((x): [number, number] => [P.px(CO_DIET, x), P.py(CO_DIET, Math.min(g(x, c1), g(x, c2)))]), [P.px(CO_DIET, 6.5), P.py(CO_DIET, 0)]], "rgba(242,109,109,0.35)");
    P.line(ctx, CO_DIET, xs.map((x) => [x, g(x, c1)]), D.COL.s1, 2.5);
    P.line(ctx, CO_DIET, xs.map((x) => [x, g(x, c2)]), D.COL.s2, 2.5);
    D.label(ctx, `${tl("overlap")} α = ${alpha.toFixed(2)}`, 480, 58, { size: 13, color: D.COL.bad, align: "right", bold: true });

    P.axes(ctx, timeFrame, { xTicks: timeTicks, yTicks: [0, 60, 120, 180], xLabel: "years", title: "numbers through time" });
    P.line(ctx, timeFrame, shown.map(([t, n]) => [t, n]), D.COL.s1, 2.5);
    P.line(ctx, timeFrame, shown.map(([t, , n]) => [t, n]), D.COL.s2, 2.5);
    P.legend(ctx, 80, 416, [[D.COL.s1, "species 1"], [D.COL.s2, "species 2"]]);

    D.panel(ctx, 520, 10, 370, 420);
    P.axes(ctx, CO_PHASE, { xTicks: [0, 60, 120, 180], yTicks: [0, 60, 120, 180], xLabel: "species 1", yLabel: "species 2", title: "where each stops growing" });
    // zero-growth lines: species 1 stops on N1 + αN2 = K1, species 2 on N2 + αN1 = K2
    P.line(ctx, CO_PHASE, [[CO_K1, 0], [0, CO_K1 / alpha]], D.COL.s1, 2, [6, 4]);
    P.line(ctx, CO_PHASE, [[0, K2], [K2 / alpha, 0]], D.COL.s2, 2, [6, 4]);
    P.line(ctx, CO_PHASE, run.map(([, n1, n2]) => [n1, n2]), D.COL.accent, 2.5);
    P.mark(ctx, CO_PHASE, sim1, sim2, D.COL.accent, 5);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="Two competing species: their diets as overlapping bell curves along a food-size axis, their numbers through time, and their zero-growth lines in a plot of one species against the other"
      />
      <Controls>
        <Slider label="Distance between the diets" min={0} max={3} step={0.1} value={dist} onChange={setDist} fmt={(v) => `${v.toFixed(1)} ${tl("niche widths")}`} />
        <Slider label="Capacity of species 2" min={40} max={170} step={5} value={K2} onChange={setK2} />
      </Controls>
      <Readouts>
        <Readout label="Competition coefficient α" value={alpha.toFixed(2)} tone="amber" />
        <Readout label="Capacity of species 1" value={String(CO_K1)} />
        <Readout label="Both persist if K₂ lies between" value={`${(CO_K1 * alpha).toFixed(0)} – ${(CO_K1 / alpha).toFixed(0)}`} />
        <Readout label="Outcome" value={outcome} tone={outcome === "both persist" ? "good" : "warn"} />
        <Readout label="Species 1 in the long run" value={end1.toFixed(0)} />
        <Readout label="Species 2 in the long run" value={end2.toFixed(0)} />
        <Readout label="Time to settle" value={settled ? `${tl("about")} ${Math.max(1, Math.round(settle))} ${tl("years")}` : "more than 640 years"} tone="amber" />
        <Readout label="Time span of the chart" value={`${span} ${tl("years")}`} />
      </Readouts>
    </>
  );
}

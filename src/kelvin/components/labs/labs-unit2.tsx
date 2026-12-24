"use client";

import { useRef, useState } from "react";
import { hitRadius, type PointerInfo } from "@/shared/SimCanvas";
import { Actions, Controls, Readout, Readouts, Segmented, Slider } from "@/kelvin/components/controls";
import { LabCanvas, backdrop, drawGas, ledgerBar, type Region } from "@/kelvin/components/labs/common";
import { kTof, makeGas, maxwell2d, meanSpeed2d, readPressure, setTemperature, setWidth, stepGas, type Gas } from "@/kelvin/lib/thermo/gas";
import { pathOf, process, stateVT, type GasState, type Medium, type ProcessKind, type Step } from "@/kelvin/lib/thermo/cycles";
import { clamp, fmtNum, fmtSigned } from "@/kelvin/lib/sim/helpers";
import * as D from "@/kelvin/lib/sim/draw";
import * as P from "@/kelvin/lib/sim/plot";

const R_PISTON: Region[] = [
  { x: 20, y: 30, w: 470, h: 370, square: true },
  { x: 560, y: 20, w: 320, h: 410, padL: 50, padR: 14, sy: 0.75 },
];
const R_SPEEDS: Region[] = [
  { x: 20, y: 40, w: 330, h: 300, square: true },
  { x: 420, y: 20, w: 460, h: 410, padL: 50, padR: 14, sy: 0.8 },
];
const R_PV: Region[] = [
  { x: 80, y: 20, w: 500, h: 410, padL: 52, padR: 14, sy: 0.9 },
  { x: 620, y: 20, w: 270, h: 410, square: true },
];

/* =====================================================================
 * Lab 2.1 — The gas laws from collisions. Discs in a cylinder with a
 * piston; the pressure is the momentum the walls receive per second and
 * per length, set against N·k·T / V.
 * ===================================================================== */

const BOX_H = 300;
/** The "volume" of the flat cylinder in the lab's units: its area divided by 1,000. */
const volOf = (w: number) => (w * BOX_H) / 1000;

interface PistonRun {
  key: string;
  g: Gas;
  kelvin: number;
  w: number;
  ring: number[];
  since: number;
}
interface Record {
  v: number;
  t: number;
  p: number;
}

export function GasLawsLab() {
  const [w, setW] = useState(300);
  const [kelvin, setKelvin] = useState(300);
  const [n, setN] = useState(100);
  const [size, setSize] = useState<"0" | "3" | "6">("0");
  const [plot, setPlot] = useState<"pv" | "pt">("pv");
  const [recs, setRecs] = useState<Record[]>([]);
  const [shown, setShown] = useState({ p: 0, ready: false });
  const st = useRef<PistonRun | null>(null);
  const r = Number(size);
  const key = `${n}|${r}`;
  const ideal = (n * kTof(kelvin)) / (w * BOX_H);

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    let s = st.current;
    if (!s || s.key !== key) {
      s = st.current = { key, g: makeGas({ n, w, h: BOX_H, kelvin, r, seed: 4 }), kelvin, w, ring: [], since: 0 };
    }
    const g = s.g;
    if (s.w !== w) {
      setWidth(g, w);
      s.w = w;
      s.ring = [];
      readPressure(g);
    }
    if (s.kelvin !== kelvin) {
      setTemperature(g, kelvin);
      s.kelvin = kelvin;
      s.ring = [];
      readPressure(g);
    }
    if (dt > 0) {
      const steps = clamp(Math.round(dt * 480), 1, 12);
      for (let i = 0; i < steps; i++) stepGas(g, 1 / 240);
      s.since += steps / 240;
      if (s.since >= 0.5) {
        s.since = 0;
        s.ring.push(readPressure(g));
        if (s.ring.length > 16) s.ring.shift();
        setShown({ p: s.ring.reduce((a, b) => a + b, 0) / s.ring.length, ready: s.ring.length >= 6 });
      }
    }
    backdrop(ctx);
    // the cylinder and its piston
    const ox = 40;
    const oy = 70;
    D.panel(ctx, ox, oy, 400, BOX_H, "#080d16");
    drawGas(ctx, g, ox, oy, 1, 330);
    ctx.fillStyle = "#5b6b80";
    ctx.fillRect(ox + w, oy, 12, BOX_H);
    ctx.fillRect(ox + w + 12, oy + BOX_H / 2 - 6, 470 - (ox + w + 12), 12);
    D.label(ctx, "piston", Math.min(ox + w + 6, 440), oy - 14, { size: 12, color: D.COL.muted });
    D.label(ctx, "pressure is counted from the impacts on the walls", 255, 40, { size: 12, color: D.COL.muted, maxW: 460 });
    // the recorded points against the gas law for the present settings
    const pts = recs.filter((q) => (plot === "pv" ? q.t === kelvin : Math.abs(q.v - volOf(w)) < 0.01));
    const top = Math.max(12, shown.p * 1.3, ...recs.map((q) => q.p * 1.15));
    const f: P.Frame = plot === "pv" ? { x: 570, y: 70, w: 300, h: 270, x0: 0, x1: 130, y0: 0, y1: top } : { x: 570, y: 70, w: 300, h: 270, x0: 0, x1: 950, y0: 0, y1: top };
    const yt: number[] = [];
    for (let v = 0; v <= top; v += top > 40 ? 10 : top > 20 ? 5 : 2) yt.push(v);
    P.axes(ctx, f, plot === "pv" ? { xTicks: [0, 30, 60, 90, 120], yTicks: yt, xLabel: "volume (model units)", yLabel: "pressure (model units)" } : { xTicks: [0, 300, 600, 900], yTicks: yt, xLabel: "temperature in K", yLabel: "pressure (model units)" });
    P.curveOf(ctx, f, (x) => (plot === "pv" ? (n * kTof(kelvin)) / (Math.max(x, 1) * 1000) : (n * kTof(x)) / (w * BOX_H)), D.COL.amber, 2, [6, 4]);
    for (const q of recs) if (!pts.includes(q)) P.mark(ctx, f, plot === "pv" ? q.v : q.t, q.p, D.COL.muted, 3.5);
    for (const q of pts) P.mark(ctx, f, plot === "pv" ? q.v : q.t, q.p, D.COL.s1, 5);
    if (shown.ready) P.mark(ctx, f, plot === "pv" ? volOf(w) : kelvin, shown.p, D.COL.accent, 6);
    P.legend(ctx, 570, 40, [[D.COL.amber, "gas law"], [D.COL.s1, "measured"]]);
  };

  return (
    <>
      <LabCanvas regions={R_PISTON} draw={draw} label="A cylinder with gas particles and a movable piston, and a chart of the measured pressure against volume or temperature with the curve the gas law predicts" />
      <Controls>
        <Slider label="Volume" min={150} max={400} step={10} value={w} onChange={setW} fmt={(v) => `${fmtNum(volOf(v), 0)}`} />
        <Slider label="Temperature" min={100} max={900} step={50} value={kelvin} onChange={setKelvin} fmt={(v) => `${v} K`} />
        <Slider label="Number of particles" min={40} max={200} step={20} value={n} onChange={setN} />
        <Segmented label="Particles are" options={[{ value: "0", label: "points (ideal gas)" }, { value: "3", label: "small discs" }, { value: "6", label: "large discs" }]} value={size} onChange={setSize} />
        <Segmented label="Chart" options={[{ value: "pv", label: "p against V" }, { value: "pt", label: "p against T" }]} value={plot} onChange={setPlot} />
        <Actions
          label="Measurement"
          actions={[
            { label: "Record this point", onClick: () => setRecs([...recs, { v: volOf(w), t: kelvin, p: shown.p }]), disabled: !shown.ready || recs.length >= 40 },
            { label: "Clear the chart", onClick: () => setRecs([]), disabled: recs.length === 0 },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Measured pressure p" value={shown.ready ? fmtNum(shown.p, 2) : "measuring …"} tone="amber" />
        <Readout label="Gas law: N·k·T / V" value={fmtNum(ideal, 2)} />
        <Readout label="p·V / (N·k·T)" value={shown.ready ? fmtNum(shown.p / ideal, 3) : "–"} tone={shown.ready && Math.abs(shown.p / ideal - 1) < 0.04 ? "good" : undefined} />
        <Readout label="Share of the volume filled by the particles" value={`${fmtNum((100 * n * Math.PI * r * r) / (w * BOX_H), 1)} %`} />
        <Readout label="Points recorded" value={String(recs.length)} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 2.2 — The spread of speeds. Colliding discs of one or two masses;
 * the histogram of their speeds against the Maxwell–Boltzmann curve of a
 * two-dimensional gas.
 * ===================================================================== */

const BIN = 12;
const BINS = 34;
const HEAVY = 4;

interface SpeedRun {
  key: string;
  g: Gas;
  kelvin: number;
  light: Float64Array;
  heavy: Float64Array;
  since: number;
}

export function MaxwellLab() {
  const [mix, setMix] = useState<"light" | "heavy" | "both">("both");
  const [kelvin, setKelvin] = useState(300);
  const [run, setRun] = useState<{ no: number; same: boolean }>({ no: 1, same: false });
  const [shown, setShown] = useState({ vl: 0, vh: 0, tl: 0, th: 0, hits: 0 });
  const st = useRef<SpeedRun | null>(null);
  const key = `${mix}|${run.no}|${run.same}`;
  const N = 140;
  const massOf = (i: number) => (mix === "light" ? 1 : mix === "heavy" ? HEAVY : i % 2 === 0 ? 1 : HEAVY);

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    let s = st.current;
    if (!s || s.key !== key) {
      s = st.current = {
        key,
        g: makeGas({ n: N, w: 400, h: 300, kelvin, r: 3.5, seed: run.no, mass: massOf, sameSpeed: run.same }),
        kelvin,
        light: new Float64Array(BINS),
        heavy: new Float64Array(BINS),
        since: 0,
      };
    }
    const g = s.g;
    if (s.kelvin !== kelvin) {
      setTemperature(g, kelvin);
      s.kelvin = kelvin;
      s.light.fill(0);
      s.heavy.fill(0);
    }
    if (dt > 0) {
      const steps = clamp(Math.round(dt * 240), 1, 8);
      for (let i = 0; i < steps; i++) stepGas(g, 1 / 240);
      s.since += steps / 240;
      if (s.since >= 0.1) {
        s.since = 0;
        // the histogram forgets slowly, so that it follows the gas as it settles
        let sl = 0, sh = 0, kl = 0, kh = 0, nl = 0, nh = 0;
        for (let b = 0; b < BINS; b++) {
          s.light[b] *= 0.985;
          s.heavy[b] *= 0.985;
        }
        for (let i = 0; i < g.n; i++) {
          const v = Math.hypot(g.vx[i], g.vy[i]);
          const b = Math.min(BINS - 1, Math.floor(v / BIN));
          if (g.m[i] === 1) {
            s.light[b]++;
            sl += v;
            kl += 0.5 * v * v;
            nl++;
          } else {
            s.heavy[b]++;
            sh += v;
            kh += 0.5 * HEAVY * v * v;
            nh++;
          }
        }
        setShown({ vl: nl ? sl / nl : 0, vh: nh ? sh / nh : 0, tl: nl ? (300 * kl) / nl / 5000 : 0, th: nh ? (300 * kh) / nh / 5000 : 0, hits: g.collisions });
      }
    }
    backdrop(ctx);
    const k = 0.8;
    D.panel(ctx, 25, 70, 400 * k, 300 * k, "#080d16");
    drawGas(ctx, g, 25, 70, k, 330, (i) => (g.m[i] === 1 ? D.COL.s1 : D.COL.s2));
    D.label(ctx, "light", 105, 330, { size: 12, color: D.COL.s1 });
    D.label(ctx, "heavy (4 × the mass)", 240, 330, { size: 12, color: D.COL.s2, maxW: 170 });
    // histogram as a density, and the theory
    const f: P.Frame = { x: 430, y: 70, w: 440, h: 270, x0: 0, x1: BIN * BINS, y0: 0, y1: 0.02 };
    P.axes(ctx, f, { xTicks: [0, 100, 200, 300, 400], yTicks: [], xLabel: "speed (model units)", yLabel: "share of the particles" });
    const density = (arr: Float64Array) => {
      const total = arr.reduce((a, b) => a + b, 0);
      return Array.from(arr, (c) => (total ? c / (total * BIN) : 0));
    };
    if (mix !== "heavy") {
      P.bars(ctx, f, density(s.light), 0, BIN, D.alpha(D.COL.s1, 0.45));
      P.curveOf(ctx, f, (v) => maxwell2d(v, 1, kelvin), D.COL.s1, 2.5);
    }
    if (mix !== "light") {
      P.bars(ctx, f, density(s.heavy), 0, BIN, D.alpha(D.COL.s2, 0.45));
      P.curveOf(ctx, f, (v) => maxwell2d(v, HEAVY, kelvin), D.COL.s2, 2.5);
    }
    P.legend(ctx, 430, 40, [[D.COL.text, "bars: the simulated gas"], [D.COL.amber, "curves: Maxwell–Boltzmann"]]);
  };

  return (
    <>
      <LabCanvas regions={R_SPEEDS} draw={draw} label="A box of colliding particles of one or two masses, and a histogram of their speeds with the Maxwell–Boltzmann curve drawn over it" />
      <Controls>
        <Segmented label="Molecules" options={[{ value: "light", label: "light" }, { value: "heavy", label: "heavy" }, { value: "both", label: "half and half" }]} value={mix} onChange={setMix} />
        <Slider label="Temperature" min={150} max={600} step={50} value={kelvin} onChange={setKelvin} fmt={(v) => `${v} K`} />
        <Actions
          label="Start"
          actions={[
            { label: "All with the same energy", onClick: () => setRun({ no: run.no + 1, same: true }) },
            { label: "Thermal spread", onClick: () => setRun({ no: run.no + 1, same: false }) },
          ]}
        />
      </Controls>
      <Readouts>
        {mix !== "heavy" ? <Readout label="Light: mean speed (theory)" value={`${fmtNum(shown.vl, 0)} (${fmtNum(meanSpeed2d(1, kelvin), 0)})`} /> : null}
        {mix !== "light" ? <Readout label="Heavy: mean speed (theory)" value={`${fmtNum(shown.vh, 0)} (${fmtNum(meanSpeed2d(HEAVY, kelvin), 0)})`} tone="amber" /> : null}
        {mix !== "heavy" ? <Readout label="Light: mean kinetic energy as a temperature" value={`${fmtNum(shown.tl, 0)} K`} /> : null}
        {mix !== "light" ? <Readout label="Heavy: mean kinetic energy as a temperature" value={`${fmtNum(shown.th, 0)} K`} tone="amber" /> : null}
        <Readout label="Collisions so far" value={String(shown.hits)} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 2.3 — The first law on a p–V diagram. A gas is taken step by step
 * along isothermal, isobaric, isochoric or adiabatic paths; heat, work
 * and the change of internal energy of each step are computed.
 * ===================================================================== */

const KINDS: Array<{ value: ProcessKind; label: string }> = [
  { value: "isothermal", label: "isothermal (T fixed)" },
  { value: "isobaric", label: "isobaric (p fixed)" },
  { value: "isochoric", label: "isochoric (V fixed)" },
  { value: "adiabatic", label: "adiabatic (no heat)" },
];
const V_MIN = 0.4e-3;
const V_MAX = 3e-3;
const PV_FRAME: P.Frame = { x: 80, y: 60, w: 500, h: 290, x0: 0, x1: 3.2, y0: 0, y1: 400 };

/** The target of a step kept inside the diagram: volume in m³, or temperature in K for the isochoric step. */
function limit(med: Medium, a: GasState, kind: ProcessKind, target: number): number {
  if (kind === "isochoric") return clamp(target, 60, Math.min(1200, (395e3 * a.V) / (med.n * 8.314462618)));
  let v = clamp(target, V_MIN, V_MAX);
  // not above the top of the diagram
  for (let i = 0; i < 40 && process(med, a, kind, v).to.p > 395e3; i++) v += 0.02e-3;
  return v;
}

export function FirstLawLab() {
  const [gamma, setGamma] = useState<"mono" | "di">("mono");
  const med: Medium = { n: 0.04, gamma: gamma === "mono" ? 5 / 3 : 1.4, V0: 1e-3, T0: 300 };
  const [done, setDone] = useState<Step[]>([]);
  const [kind, setKind] = useState<ProcessKind>("isothermal");
  const [target, setTarget] = useState(2e-3);
  const dragging = useRef(false);
  const start = done.length ? done[done.length - 1].to : stateVT(med, 1e-3, 300);
  const tgt = limit(med, start, kind, target);
  const step = process(med, start, kind, tgt);
  const end = step.to;
  const all = [...done, step];
  const sum = (k: "Q" | "W" | "dU") => all.reduce((a, s) => a + s[k], 0);

  const pickKind = (k: ProcessKind) => {
    setKind(k);
    setTarget(k === "isochoric" ? start.T + 150 : start.V < 1.7e-3 ? start.V + 0.8e-3 : start.V - 0.8e-3);
  };
  const fromPointer = (p: PointerInfo) => {
    if (kind === "isochoric") setTarget((P.uy(PV_FRAME, p.y) * 1e3 * start.V) / (med.n * 8.314462618));
    else setTarget(P.ux(PV_FRAME, p.x) * 1e-3);
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const f = PV_FRAME;
    P.axes(ctx, f, { xTicks: [0, 0.5, 1, 1.5, 2, 2.5, 3], yTicks: [0, 100, 200, 300, 400], xLabel: "volume V in litres", yLabel: "pressure p in kPa" });
    // isotherms for orientation
    for (const T of [150, 300, 600, 1000]) {
      P.curveOf(ctx, f, (v) => (med.n * 8.314462618 * T) / (Math.max(v, 0.05) * 1e-3) / 1e3, "rgba(120,140,170,0.35)", 1, [3, 4]);
      const vLab = Math.min(3.05, (med.n * 8.314462618 * T) / 380e3 * 1e3 + 0.08);
      D.label(ctx, `${T} K`, P.px(f, vLab), P.py(f, Math.min(385, (med.n * 8.314462618 * T) / (vLab * 1e-3) / 1e3)) - 9, { size: 11, color: D.COL.muted });
    }
    const pts = (s: Step) => pathOf(med, s).map((q): [number, number] => [q.V * 1e3, q.p / 1e3]);
    for (const s of done) P.line(ctx, f, pts(s), D.COL.s1, 2.5);
    // the work of the present step is the area under it
    const cur = pts(step);
    if (kind !== "isochoric") {
      ctx.fillStyle = D.alpha(step.W >= 0 ? "#47c26b" : "#f26d6d", 0.2);
      ctx.beginPath();
      ctx.moveTo(P.px(f, cur[0][0]), P.py(f, 0));
      for (const [a, b] of cur) ctx.lineTo(P.px(f, a), P.py(f, b));
      ctx.lineTo(P.px(f, cur[cur.length - 1][0]), P.py(f, 0));
      ctx.closePath();
      ctx.fill();
    }
    P.line(ctx, f, cur, D.COL.accent, 3.5);
    P.mark(ctx, f, 1, (med.n * 8.314462618 * 300) / 1e-3 / 1e3, D.COL.muted, 4);
    P.mark(ctx, f, start.V * 1e3, start.p / 1e3, D.COL.s1, 5);
    P.mark(ctx, f, end.V * 1e3, end.p / 1e3, D.COL.accent, 8);
    D.label(ctx, "drag the end point, or use the slider", f.x + f.w / 2, 40, { size: 12, color: D.COL.muted, maxW: 480 });
    // the ledger of the step: Q = ΔU + W
    const base = 220;
    const per = 110 / Math.max(60, Math.abs(step.Q), Math.abs(step.W), Math.abs(step.dU));
    const cols: Array<[string, number, string]> = [["Q", step.Q, D.COL.hot], ["W", step.W, D.COL.good], ["ΔU", step.dU, D.COL.s3]];
    D.wire(ctx, [[640, base], [880, base]], D.COL.line, 1.5);
    cols.forEach(([name, v, c], i) => {
      const x = 660 + i * 75;
      ledgerBar(ctx, x, base, 46, v, per, c);
      D.label(ctx, name, x + 23, 372, { size: 15, bold: true, color: c });
      D.label(ctx, `${fmtSigned(v, 0)} J`, x + 23, 394, { size: 12, mono: true });
    });
    D.label(ctx, "this step: ΔU = Q − W", 760, 60, { size: 13, bold: true, maxW: 250 });
    D.label(ctx, "heat in, work out, change of the store", 760, 82, { size: 11, color: D.COL.muted, maxW: 250 });
  };

  return (
    <>
      <LabCanvas
        regions={R_PV}
        draw={draw}
        label="A pressure–volume diagram with the path of a gas drawn step by step, the area under the present step shaded as work, and three bars for the heat, the work and the change of internal energy of that step"
        onPointerDown={(p) => {
          const hit = Math.hypot(p.x - P.px(PV_FRAME, end.V * 1e3), p.y - P.py(PV_FRAME, end.p / 1e3)) < hitRadius(p, 18);
          dragging.current = hit;
          return hit;
        }}
        onPointerMove={(p) => {
          if (dragging.current) fromPointer(p);
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
      />
      <Controls>
        <Segmented label="Process" options={KINDS} value={kind} onChange={pickKind} />
        {kind === "isochoric" ? (
          <Slider label="Temperature at the end of the step" min={60} max={1200} step={10} value={Math.round(tgt / 10) * 10} onChange={setTarget} fmt={(v) => `${v} K`} />
        ) : (
          <Slider label="Volume at the end of the step" min={0.4} max={3} step={0.02} value={Math.round(tgt * 5e4) / 50} onChange={(v) => setTarget(v * 1e-3)} fmt={(v) => `${fmtNum(v, 2)} L`} />
        )}
        <Segmented label="Gas" options={[{ value: "mono", label: "one atom (helium, γ = 1.67)" }, { value: "di", label: "two atoms (air, γ = 1.40)" }]} value={gamma} onChange={(v) => { setGamma(v); setDone([]); }} />
        <Actions
          label="Path"
          actions={[
            { label: "Keep this step and start the next", onClick: () => { setDone(all); setTarget(kind === "isochoric" ? end.T : end.V); }, disabled: done.length >= 8 },
            { label: "↺ Reset", onClick: () => { setDone([]); setKind("isothermal"); setTarget(2e-3); } },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="State now: p, V, T" value={`${fmtNum(end.p / 1e3, 0)} kPa · ${fmtNum(end.V * 1e3, 2)} L · ${fmtNum(end.T, 0)} K`} />
        <Readout label="Heat into the gas, Q" value={`${fmtSigned(step.Q, 1)} J`} tone="warn" />
        <Readout label="Work done by the gas, W" value={`${fmtSigned(step.W, 1)} J`} tone="good" />
        <Readout label="Change of internal energy, ΔU" value={`${fmtSigned(step.dU, 1)} J`} />
        <Readout label="Whole path: Q, W, ΔU" value={`${fmtSigned(sum("Q"), 0)} J · ${fmtSigned(sum("W"), 0)} J · ${fmtSigned(sum("dU"), 0)} J`} tone="amber" />
      </Readouts>
    </>
  );
}

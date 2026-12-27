"use client";

import { useRef, useState } from "react";
import { hitRadius, type PointerInfo } from "@/shared/SimCanvas";
import { Actions, Controls, Readout, Readouts, Select, Slider, useTl } from "@/kelvin/components/controls";
import { LabCanvas, backdrop, type Region } from "@/kelvin/components/labs/common";
import { brayton, carnot, diesel, etaCarnot, otto, pathOf, stirling, type Cycle, type GasState, type Medium } from "@/kelvin/lib/thermo/cycles";
import { T0C, T_CRIT_WATER, latentWater, rankine, satPressureWater } from "@/kelvin/lib/thermo/props";
import { clamp, fmtNum, fmtPct, niceTicks } from "@/kelvin/lib/sim/helpers";
import { tl as ctl } from "@/kelvin/lib/labStrings";
import * as D from "@/kelvin/lib/sim/draw";
import * as P from "@/kelvin/lib/sim/plot";

const R_RANKINE: Region[] = [
  { x: 70, y: 20, w: 520, h: 410, padL: 56, padR: 14, sy: 0.85 },
  { x: 620, y: 20, w: 270, h: 410, square: true },
];
const R_PHASE: Region[] = [{ x: 90, y: 20, w: 760, h: 410, padL: 76, padR: 14, sy: 0.95 }];
const R_TWO: Region[] = [
  { x: 70, y: 20, w: 370, h: 410, padL: 56, padR: 14, sy: 0.8 },
  { x: 520, y: 20, w: 360, h: 410, padL: 56, padR: 14, sy: 0.8 },
];

/* =====================================================================
 * Lab 5.1 — The steam power plant. An ideal Rankine cycle on a T–s
 * diagram from simple property models of water and steam.
 * ===================================================================== */

const CW = 4400;
/** Entropy of boiling water and of saturated steam per kg, counted from liquid water at 0 °C, in kJ/(kg·K). */
const sLiquid = (T: number) => (CW * Math.log(T / T0C)) / 1000;
const sVapour = (T: number) => sLiquid(T) + latentWater(T) / T / 1000;

export function RankineLab() {
  const tl = useTl();
  const [bar, setBar] = useState(100);
  const [live, setLive] = useState(540);
  const [cond, setCond] = useState(30);
  const rk = rankine(bar * 1e5, live, cond);
  const Tc = cond + T0C;
  const Tsh = Math.max(rk.Tsat, live + T0C);
  const s1 = sLiquid(Tc);
  const s2 = sLiquid(rk.Tsat);
  const s3 = sVapour(rk.Tsat);
  const s4 = s1 + (rk.ds[0] + rk.ds[1] + rk.ds[2]) / 1000;
  const dryness = (s4 - s1) / (latentWater(Tc) / Tc / 1000);
  const carnotLimit = etaCarnot(Tsh, Tc);

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const f: P.Frame = { x: 80, y: 60, w: 500, h: 290, x0: 0, x1: 10, y0: 0, y1: 1000 };
    P.axes(ctx, f, { xTicks: [0, 2, 4, 6, 8, 10], yTicks: [0, 200, 400, 600, 800, 1000], xLabel: "entropy in kJ/(kg·K)", yLabel: "temperature in K" });
    // the dome under which water and steam exist side by side
    const dome: Array<[number, number]> = [];
    for (let T = 280; T <= T_CRIT_WATER; T += 4) dome.push([sLiquid(T), T]);
    dome.push([sLiquid(T_CRIT_WATER), T_CRIT_WATER]);
    for (let T = T_CRIT_WATER - 0.5; T >= 280; T -= 4) dome.push([sVapour(T), T]);
    P.line(ctx, f, dome, D.COL.muted, 1.5, [5, 4]);
    D.label(ctx, "water + steam", P.px(f, 7.6), P.py(f, 345), { size: 12, color: D.COL.muted, maxW: 140, plate: "#0b1119" });
    D.label(ctx, "water", P.px(f, 0.6), P.py(f, 620), { size: 12, color: D.COL.muted });
    D.label(ctx, "steam", P.px(f, 9), P.py(f, 620), { size: 12, color: D.COL.muted });
    // heat rejected: the strip below the condenser line; work: the rest
    const heatUp: Array<[number, number]> = [];
    for (let i = 0; i <= 20; i++) {
      const T = Tc + ((rk.Tsat - Tc) * i) / 20;
      heatUp.push([sLiquid(T), T]);
    }
    const superheat: Array<[number, number]> = [];
    for (let i = 0; i <= 12; i++) {
      const T = rk.Tsat + ((Tsh - rk.Tsat) * i) / 12;
      superheat.push([s3 + (rk.ds[2] / 1000) * (Tsh > rk.Tsat ? Math.log(T / rk.Tsat) / Math.log(Tsh / rk.Tsat) : 0), T]);
    }
    const top = [...heatUp, [s3, rk.Tsat] as [number, number], ...superheat];
    ctx.fillStyle = D.alpha("#47c26b", 0.22);
    ctx.beginPath();
    ctx.moveTo(P.px(f, s1), P.py(f, Tc));
    for (const [a, b] of top) ctx.lineTo(P.px(f, a), P.py(f, b));
    ctx.lineTo(P.px(f, s4), P.py(f, Tc));
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = D.alpha("#c792ea", 0.16);
    ctx.fillRect(P.px(f, s1), P.py(f, Tc), P.px(f, s4) - P.px(f, s1), P.py(f, 0) - P.py(f, Tc));
    P.line(ctx, f, heatUp, D.COL.s2, 3);
    P.line(ctx, f, [[s2, rk.Tsat], [s3, rk.Tsat]], D.COL.hot, 3);
    P.line(ctx, f, superheat, D.COL.hot, 3);
    P.line(ctx, f, [[s4, Tsh], [s4, Tc]], D.COL.good, 3);
    P.line(ctx, f, [[s4, Tc], [s1, Tc]], D.COL.cold, 3);
    D.label(ctx, "boiler", P.px(f, (s2 + s3) / 2), P.py(f, rk.Tsat) - 15, { size: 12, color: D.COL.hot, plate: "#0b1119" });
    D.label(ctx, "turbine", P.px(f, s4) + 10, P.py(f, (Tsh + Tc) / 2), { size: 12, color: D.COL.good, align: "left", plate: "#0b1119" });
    D.label(ctx, "condensing", P.px(f, (s1 + s4) / 2), P.py(f, Tc) + 14, { size: 12, color: D.COL.cold });
    D.label(ctx, "heat rejected", P.px(f, (s1 + s4) / 2), P.py(f, Tc / 2), { size: 12, color: D.COL.s3, maxW: 150 });
    D.label(ctx, "work", P.px(f, (s2 + s3) / 2), P.py(f, (rk.Tsat + Tc) / 2), { size: 13, bold: true, color: D.COL.good });
    // efficiencies as bars
    const bx = 650;
    const base = 350;
    const bars: Array<[string, number, string]> = [["Carnot limit", carnotLimit, D.COL.amber], ["ideal cycle", rk.eta, D.COL.good], ["real turbine", rk.etaReal, D.COL.s1]];
    D.wire(ctx, [[bx - 10, base], [bx + 230, base]], D.COL.line, 1.5);
    bars.forEach(([name, v, c], i) => {
      const x = bx + i * 76;
      ctx.fillStyle = c;
      ctx.fillRect(x, base - v * 300, 54, v * 300);
      D.label(ctx, fmtPct(v, 0), x + 27, base - v * 300 - 12, { size: 13, bold: true, mono: true });
      D.label(ctx, name, x + 27, base + 16, { size: 11.5, color: c, maxW: 74, grow: "down" });
    });
    D.label(ctx, "efficiency", bx + 110, 40, { size: 14, bold: true });
  };

  return (
    <>
      <LabCanvas regions={R_RANKINE} draw={draw} label="The steam cycle of a power plant on a temperature–entropy diagram, with the dome of the water–steam region, the path through boiler, turbine and condenser, and three bars comparing the Carnot limit, the ideal cycle and a cycle with a real turbine" />
      <Controls>
        <Slider label="Boiler pressure" min={10} max={180} step={5} value={bar} onChange={setBar} fmt={(v) => `${v} bar`} />
        <Slider label="Live steam temperature" min={200} max={620} step={10} value={live} onChange={setLive} fmt={(v) => `${v} °C`} />
        <Slider label="Condenser temperature" min={20} max={60} step={1} value={cond} onChange={setCond} fmt={(v) => `${v} °C`} />
      </Controls>
      <Readouts>
        <Readout label="Water boils in the boiler at" value={`${fmtNum(rk.Tsat - T0C, 0)} °C`} />
        <Readout label="Efficiency of the ideal cycle" value={fmtPct(rk.eta)} tone="amber" />
        <Readout label="With a real turbine (87 %)" value={fmtPct(rk.etaReal)} />
        <Readout label="Carnot limit between live steam and condenser" value={fmtPct(carnotLimit)} />
        <Readout label="Mean temperature at which heat is taken in" value={`${fmtNum(rk.Tmean - T0C, 0)} °C`} />
        <Readout label="Steam at the turbine exit" value={dryness >= 1 ? "dry" : `${fmtNum(100 * (1 - dryness), 0)} % ${tl("droplets")}`} tone={dryness < 0.88 ? "warn" : "good"} />
        <Readout label="Pressure in the condenser" value={`${fmtNum(satPressureWater(cond) / 1e5, 3)} bar`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.2 — Phase diagrams of water and carbon dioxide (pressure on a
 * logarithmic scale). The curves are simple fits through the triple
 * and critical points; a point is moved by sliders or by dragging.
 * ===================================================================== */

interface Stuff {
  id: string;
  name: string;
  Tt: number;
  pt: number;
  Tc: number;
  pc: number;
  /** Sublimation and vapour pressure in Pa at T in K, and the melting temperature at p. */
  pSub: (T: number) => number;
  pVap: (T: number) => number;
  tMelt: (p: number) => number;
  tMin: number;
  tMax: number;
}

/** ln p = A − B/T through two points. */
function through(T1: number, p1: number, T2: number, p2: number): (T: number) => number {
  const B = Math.log(p2 / p1) / (1 / T1 - 1 / T2);
  return (T) => p1 * Math.exp(B * (1 / T1 - 1 / T));
}

const STUFF: Record<string, Stuff> = {
  water: {
    id: "water",
    name: "Water",
    Tt: 273.16,
    pt: 611.7,
    Tc: 647.1,
    pc: 220.6e5,
    pSub: (T) => 611.7 * Math.exp(((2.834e6 * 0.018015) / 8.314462618) * (1 / 273.16 - 1 / T)),
    pVap: (T) => satPressureWater(T - T0C),
    // above about 2,100 bar ordinary ice gives way to denser ice forms; the falling line stops there
    tMelt: (p) => 273.16 - (Math.min(p, 2.1e8) - 611.7) / 1.35e7,
    tMin: 200,
    tMax: 720,
  },
  co2: {
    id: "co2",
    name: "Carbon dioxide",
    Tt: 216.55,
    pt: 5.18e5,
    Tc: 304.13,
    pc: 73.8e5,
    pSub: through(194.7, 101325, 216.55, 5.18e5),
    pVap: through(216.55, 5.18e5, 304.13, 73.8e5),
    tMelt: (p) => 216.55 + (p - 5.18e5) / 4.6e6,
    tMin: 150,
    tMax: 360,
  },
};
const P_MIN = 100;
const P_MAX = 1e9;

function phaseOf(s: Stuff, T: number, p: number): string {
  if (p < s.pt) return T < s.Tt && p > s.pSub(T) ? "solid" : "gas";
  if (T < s.tMelt(p)) return "solid";
  if (T >= s.Tc && p >= s.pc) return "supercritical fluid";
  if (T >= s.Tc) return "gas";
  return p > s.pVap(T) ? "liquid" : "gas";
}

/** Solve a rising curve p(T) = p for T by bisection. */
function invert(fn: (T: number) => number, p: number, lo: number, hi: number): number {
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (fn(mid) < p) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

const PLACES: Array<{ label: string; stuff: string; t: number; p: number }> = [
  { label: "A room on Earth", stuff: "", t: 20, p: 101325 },
  { label: "Summit of Everest", stuff: "water", t: 60, p: 33700 },
  { label: "Pressure cooker", stuff: "water", t: 110, p: 2e5 },
  { label: "Surface of Mars", stuff: "", t: -60, p: 600 },
  { label: "Fire extinguisher", stuff: "co2", t: 20, p: 60e5 },
];

const fmtP = (p: number) => (p >= 1e5 ? `${fmtNum(p / 1e5, p >= 1e7 ? 0 : p >= 1e6 ? 1 : 2)} bar` : `${fmtNum(p / 100, p >= 1e4 ? 0 : 1)} mbar`);

export function PhaseDiagramLab() {
  const tl = useTl();
  const [id, setId] = useState("water");
  const [tC, setTC] = useState(20);
  const [lp, setLp] = useState(Math.log10(101325));
  const dragging = useRef(false);
  const s = STUFF[id];
  const T = clamp(tC + T0C, s.tMin, s.tMax);
  const p = Math.pow(10, lp);
  const phase = phaseOf(s, T, p);
  const frame: P.Frame = { x: 110, y: 50, w: 730, h: 310, x0: s.tMin - T0C, x1: s.tMax - T0C, y0: P_MIN, y1: P_MAX, logY: true };
  const boil = p > s.pt && p < s.pc ? invert(s.pVap, p, s.Tt, s.Tc) : NaN;
  const sub = p <= s.pt ? invert(s.pSub, p, 100, s.Tt) : NaN;

  const move = (q: PointerInfo) => {
    setTC(Math.round(clamp(P.ux(frame, q.x), s.tMin - T0C, s.tMax - T0C)));
    setLp(clamp(Math.round(Math.log10(P.uy(frame, q.y)) * 50) / 50, 2, 9));
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const f = frame;
    P.axes(ctx, f, {
      xTicks: niceTicks(f.x0, f.x1, 6),
      yTicks: [100, 1e3, 1e4, 1e5, 1e6, 1e7, 1e8, 1e9],
      fmtY: (v) => (v >= 1e5 ? `${v / 1e5} bar` : `${v / 100} mbar`),
      xLabel: "temperature in °C",
      yLabel: "pressure (logarithmic)",
    });
    const sub: Array<[number, number]> = [];
    for (let t = s.tMin; t <= s.Tt; t += 1) sub.push([t - T0C, Math.max(P_MIN, s.pSub(t))]);
    sub.push([s.Tt - T0C, s.pt]);
    const vap: Array<[number, number]> = [];
    for (let t = s.Tt; t < s.Tc; t += 1) vap.push([t - T0C, s.pVap(t)]);
    vap.push([s.Tc - T0C, s.pc]);
    // the melting line is straight in p, so on this logarithmic axis it has to be sampled, not joined by a ruler
    const melt: Array<[number, number]> = [];
    for (let i = 0; i <= 80; i++) {
      const pm = s.pt * Math.pow(P_MAX / s.pt, i / 80);
      melt.push([s.tMelt(pm) - T0C, pm]);
    }
    P.line(ctx, f, sub.filter(([, v]) => v > P_MIN), D.COL.s3, 2.5);
    P.line(ctx, f, vap, D.COL.accent, 2.5);
    P.line(ctx, f, melt.filter(([t]) => t >= f.x0 && t <= f.x1), D.COL.s1, 2.5);
    P.hline(ctx, f, 101325, D.COL.muted, "1 atm");
    P.mark(ctx, f, s.Tt - T0C, s.pt, D.COL.text, 5);
    P.mark(ctx, f, s.Tc - T0C, s.pc, D.COL.text, 5);
    D.label(ctx, "triple point", P.px(f, s.Tt - T0C) + 12, P.py(f, s.pt) + 14, { size: 12, color: D.COL.muted, align: "left", plate: "#0b1119" });
    D.label(ctx, "critical point", P.px(f, s.Tc - T0C) - 10, P.py(f, s.pc) - 16, { size: 12, color: D.COL.muted });
    const mid = (s.Tt + s.Tc) / 2 - T0C;
    D.label(ctx, "solid", f.x + 8, P.py(f, 3e6), { size: 15, bold: true, color: D.COL.s1, align: "left" });
    D.label(ctx, "liquid", P.px(f, mid), P.py(f, Math.min(2e8, s.pc * 12)), { size: 15, bold: true, color: D.COL.good });
    D.label(ctx, "gas", P.px(f, mid + (f.x1 - mid) * 0.4), P.py(f, 3e3), { size: 15, bold: true, color: D.COL.amber });
    D.label(ctx, "supercritical", P.px(f, (s.Tc - T0C + f.x1) / 2), P.py(f, 2e8), { size: 12, color: D.COL.muted, maxW: 120 });
    P.mark(ctx, f, T - T0C, p, D.COL.hot, 9);
    D.ring(ctx, P.px(f, T - T0C), P.py(f, p), 13, D.COL.text, 1.5);
    D.label(ctx, `${ctl(s.name)}: ${ctl(phase)}`, f.x + f.w / 2, 28, { size: 14, bold: true, maxW: 500 });
  };

  return (
    <>
      <LabCanvas
        regions={R_PHASE}
        draw={draw}
        label="A phase diagram: pressure on a logarithmic scale against temperature, with the curves that separate solid, liquid and gas, the triple point, the critical point, and a movable point for the chosen conditions"
        onPointerDown={(q) => {
          const hit = Math.hypot(q.x - P.px(frame, T - T0C), q.y - P.py(frame, p)) < hitRadius(q, 20);
          dragging.current = hit;
          return hit;
        }}
        onPointerMove={(q) => {
          if (dragging.current) move(q);
        }}
        onPointerUp={() => {
          dragging.current = false;
        }}
      />
      <Controls>
        <Select label="Substance" options={[{ value: "water", label: "Water" }, { value: "co2", label: "Carbon dioxide" }]} value={id} onChange={(v) => { setId(v); setTC(clamp(tC, STUFF[v].tMin - T0C, STUFF[v].tMax - T0C)); }} />
        <Slider label="Temperature" min={Math.ceil(s.tMin - T0C)} max={Math.floor(s.tMax - T0C)} step={1} value={Math.round(T - T0C)} onChange={setTC} fmt={(v) => `${v} °C`} />
        <Slider label="Pressure" min={2} max={9} step={0.02} value={lp} onChange={setLp} fmt={(v) => fmtP(Math.pow(10, v))} />
        <Actions
          label="Places"
          actions={PLACES.map((q) => ({
            label: q.label,
            onClick: () => {
              const next = q.stuff || id;
              if (q.stuff) setId(q.stuff);
              setTC(clamp(q.t, STUFF[next].tMin - T0C, STUFF[next].tMax - T0C));
              setLp(Math.log10(q.p));
            },
          }))}
        />
      </Controls>
      <Readouts>
        <Readout label="State here" value={phase} tone="amber" />
        <Readout label="Conditions" value={`${fmtNum(T - T0C, 0)} °C · ${fmtP(p)}`} />
        <Readout label="Boils / condenses at this pressure at" value={isFinite(boil) ? `${fmtNum(boil - T0C, 0)} °C` : p <= s.pt ? tl("no liquid at this pressure") : tl("no boiling above the critical pressure")} />
        <Readout label="Melts at this pressure at" value={p > s.pt ? `${fmtNum(s.tMelt(p) - T0C, 1)} °C` : `${tl("sublimes at")} ${fmtNum(sub - T0C, 0)} °C`} />
        <Readout label="Triple point" value={`${fmtNum(s.Tt - T0C, 2)} °C · ${fmtP(s.pt)}`} />
        <Readout label="Critical point" value={`${fmtNum(s.Tc - T0C, 0)} °C · ${fmtP(s.pc)}`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.3 — Five ideal cycles side by side, between the same lowest and
 * highest temperature, on p–V and T–S axes.
 * ===================================================================== */

type CycleId = "otto" | "diesel" | "brayton" | "stirling" | "stirling0" | "carnot";
const CYCLES: Array<{ value: CycleId; label: string }> = [
  { value: "otto", label: "Otto (petrol engine)" },
  { value: "diesel", label: "Diesel" },
  { value: "brayton", label: "Brayton (gas turbine)" },
  { value: "stirling", label: "Stirling with regenerator" },
  { value: "stirling0", label: "Stirling without regenerator" },
  { value: "carnot", label: "Carnot" },
];
const STEP_COL = [D.COL.s1, D.COL.hot, D.COL.good, D.COL.s3];

export function CycleCompareLab() {
  const [id, setId] = useState<CycleId>("otto");
  const [r, setR] = useState(10);
  const [tmax, setTmax] = useState(1800);
  const med: Medium = { n: 0.04, gamma: 1.4, V0: 1e-3, T0: 300 };
  const T1 = 300;
  const build = (): Cycle => {
    switch (id) {
      case "otto":
        return otto(med, 1e-3, T1, r, tmax);
      case "diesel":
        return diesel(med, 1e-3, T1, r, tmax);
      case "brayton":
        return brayton(med, 1e-3, T1, r, tmax);
      case "stirling":
        return stirling(med, 1e-3, T1, r, tmax, true);
      case "stirling0":
        return stirling(med, 1e-3, T1, r, tmax, false);
      default:
        return carnot(med, 1e-5, tmax, r, T1);
    }
  };
  const c = build();
  const limit = etaCarnot(c.Tmax, c.Tmin);
  const ratioLabel = id === "brayton" ? "Pressure ratio" : id === "carnot" ? "Expansion ratio at the hot side" : "Compression ratio";

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const all: GasState[] = c.steps.flatMap((s) => pathOf(med, s));
    const vTop = Math.max(...all.map((s) => s.V)) * 1e3 * 1.08;
    const pTop = (Math.max(...all.map((s) => s.p)) / 1e3) * 1.1;
    const f: P.Frame = { x: 80, y: 60, w: 350, h: 290, x0: 0, x1: vTop, y0: 0, y1: pTop };
    P.axes(ctx, f, { xTicks: niceTicks(0, vTop, 4), yTicks: niceTicks(0, pTop, 5), xLabel: "volume in litres", yLabel: "pressure in kPa", title: "p–V diagram" });
    c.steps.forEach((s, i) => P.line(ctx, f, pathOf(med, s).map((q): [number, number] => [q.V * 1e3, q.p / 1e3]), STEP_COL[i], 3));
    const s0 = Math.min(...all.map((s) => s.S));
    const sTop = (Math.max(...all.map((s) => s.S)) - s0) * 1.15;
    const tTop = Math.max(1200, Math.ceil((c.Tmax * 1.1) / 400) * 400);
    const g: P.Frame = { x: 530, y: 60, w: 340, h: 290, x0: -sTop * 0.06, x1: sTop, y0: 0, y1: tTop };
    P.axes(ctx, g, { xTicks: niceTicks(0, sTop, 3), yTicks: niceTicks(0, tTop, 6), xLabel: "entropy of the gas in J/K", yLabel: "temperature in K", title: "T–S diagram" });
    // the Carnot rectangle between the same extreme temperatures, for comparison
    D.dashed(ctx, [[P.px(g, 0), P.py(g, c.Tmax)], [P.px(g, sTop / 1.15), P.py(g, c.Tmax)], [P.px(g, sTop / 1.15), P.py(g, c.Tmin)], [P.px(g, 0), P.py(g, c.Tmin)], [P.px(g, 0), P.py(g, c.Tmax)]], D.COL.amber, 1.2, [4, 4]);
    c.steps.forEach((s, i) => P.line(ctx, g, pathOf(med, s).map((q): [number, number] => [q.S - s0, q.T]), STEP_COL[i], 3));
    P.legend(ctx, 530, 404, [[D.COL.amber, "Carnot rectangle between the same temperatures"]]);
  };

  return (
    <>
      <LabCanvas regions={R_TWO} draw={draw} label="One ideal engine cycle drawn on a pressure–volume diagram and on a temperature–entropy diagram, with the Carnot rectangle between the same highest and lowest temperature for comparison" />
      <Controls>
        <Select label="Cycle" options={CYCLES} value={id} onChange={(v) => setId(v as CycleId)} />
        <Slider label={ratioLabel} min={2} max={id === "brayton" ? 40 : 22} step={1} value={Math.min(r, id === "brayton" ? 40 : 22)} onChange={setR} fmt={(v) => `${v} : 1`} />
        <Slider label="Highest temperature" min={900} max={2400} step={100} value={tmax} onChange={setTmax} fmt={(v) => `${v} K`} />
      </Controls>
      <Readouts>
        <Readout label="Efficiency" value={fmtPct(c.eta)} tone="amber" />
        <Readout label="Carnot limit between lowest and highest temperature" value={fmtPct(limit)} />
        <Readout label="Share of the limit reached" value={fmtPct(c.eta / limit, 0)} tone={c.eta / limit > 0.995 ? "good" : undefined} />
        <Readout label="Work per cycle" value={`${fmtNum(c.W, 0)} J`} tone="good" />
        <Readout label="Heat taken in" value={`${fmtNum(c.Qin, 0)} J`} />
        <Readout label="Highest pressure" value={`${fmtNum(Math.max(...c.steps.map((s) => s.to.p)) / 1e5, 1)} bar`} />
      </Readouts>
    </>
  );
}

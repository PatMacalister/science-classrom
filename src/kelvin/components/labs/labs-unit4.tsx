"use client";

import { useRef, useState } from "react";
import { Actions, Controls, Readout, Readouts, Segmented, Slider, useTl } from "@/kelvin/components/controls";
import { LabCanvas, backdrop, drawGas, heat, ledgerBar, useClock, type Region } from "@/kelvin/components/labs/common";
import { leftCount, makeGas, nudge, reverse, stepGas, type Gas } from "@/kelvin/lib/thermo/gas";
import { clamp, fmtNum, fmtPct, fmtSci, fmtSigned, niceTicks } from "@/kelvin/lib/sim/helpers";
import { tl as ctl } from "@/kelvin/lib/labStrings";
import * as D from "@/kelvin/lib/sim/draw";
import * as P from "@/kelvin/lib/sim/plot";

const R_MICRO: Region[] = [
  { x: 20, y: 30, w: 430, h: 330, square: true },
  { x: 520, y: 20, w: 360, h: 200, padL: 50, padR: 14, sy: 1 },
  { x: 520, y: 225, w: 360, h: 215, padL: 50, padR: 14, sy: 1 },
];
const R_LEDGER: Region[] = [
  { x: 20, y: 30, w: 460, h: 380, square: true },
  { x: 500, y: 20, w: 390, h: 420, square: true },
];
const R_GIBBS: Region[] = [{ x: 90, y: 20, w: 760, h: 410, padL: 62, padR: 14, sy: 0.8 }];

/** ln of the binomial coefficient C(n, k). */
function lnChoose(n: number, k: number): number {
  let s = 0;
  for (let i = 1; i <= k; i++) s += Math.log((n - k + i) / i);
  return s;
}

/* =====================================================================
 * Lab 4.1 — Entropy as counting. Discs start in the left half of a box;
 * the number in the left half is the macrostate, C(N, n) the number of
 * microstates that belong to it. Velocities can be reversed, exactly or
 * with a small random turn.
 * ===================================================================== */

interface MicroRun {
  key: string;
  g: Gas;
  hist: number[];
  since: number;
  marks: number[];
}
const SIZES: Record<string, { n: number; r: number }> = { "10": { n: 10, r: 6 }, "50": { n: 50, r: 4 }, "200": { n: 200, r: 2.5 } };

export function MicrostatesLab() {
  const [size, setSize] = useState<"10" | "50" | "200">("50");
  const [run, setRun] = useState(1);
  const [shown, setShown] = useState({ left: 50, t: 0, hits: 0 });
  const tl = useTl();
  const st = useRef<MicroRun | null>(null);
  const todo = useRef<"" | "reverse" | "nudge">("");
  const { n, r } = SIZES[size];
  const key = `${size}|${run}`;
  const left = Math.min(shown.left, n);
  const lnW = lnChoose(n, left);
  const lnMax = lnChoose(n, Math.floor(n / 2));

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    let s = st.current;
    if (!s || s.key !== key) {
      s = st.current = { key, g: makeGas({ n, w: 400, h: 260, kelvin: 300, r, seed: 2 + run, startW: 200 }), hist: [n], since: 0, marks: [] };
      todo.current = "";
    }
    const g = s.g;
    if (todo.current) {
      reverse(g);
      if (todo.current === "nudge") nudge(g, 0.5, 7 + s.marks.length);
      s.marks.push(g.time);
      todo.current = "";
    }
    if (dt > 0 && g.time < 60) {
      const steps = clamp(Math.round(dt * 240), 1, 8);
      for (let i = 0; i < steps; i++) stepGas(g, 1 / 240);
      s.since += steps / 240;
      if (s.since >= 0.1) {
        s.since = 0;
        const c = leftCount(g);
        s.hist.push(c);
        setShown({ left: c, t: g.time, hits: g.collisions });
      }
    }
    backdrop(ctx);
    const ox = 30;
    const oy = 70;
    D.panel(ctx, ox, oy, 400, 260, "#080d16");
    D.dashed(ctx, [[ox + 200, oy], [ox + 200, oy + 260]], D.COL.muted, 1.5, [5, 5]);
    drawGas(ctx, g, ox, oy, 1, 330);
    const c = leftCount(g);
    D.label(ctx, `${ctl("left")}: ${c}`, ox + 100, oy - 16, { size: 14, bold: true, mono: true });
    D.label(ctx, `${ctl("right")}: ${n - c}`, ox + 300, oy - 16, { size: 14, bold: true, mono: true });
    // the number on the left against time
    const f: P.Frame = { x: 530, y: 50, w: 340, h: 130, x0: 0, x1: 60, y0: 0, y1: n };
    P.axes(ctx, f, { xTicks: [0, 20, 40, 60], yTicks: [0, n / 2, n], xLabel: "time in s", yLabel: "particles on the left" });
    P.hline(ctx, f, n / 2, D.COL.muted);
    for (const m of s.marks) P.vline(ctx, f, m, D.COL.amber);
    P.line(ctx, f, s.hist.map((v, i): [number, number] => [i * 0.1, v]), D.COL.accent, 2);
    // how many microstates each macrostate has (as a share of all 2^N)
    const peak = Math.exp(lnMax - n * Math.LN2);
    const h: P.Frame = { x: 530, y: 260, w: 340, h: 120, x0: -0.5, x1: n + 0.5, y0: 0, y1: peak * 1.1 };
    P.axes(ctx, h, { xTicks: [0, n / 2, n], yTicks: [], xLabel: "particles on the left", yLabel: "share of all microstates" });
    const share: number[] = [];
    for (let k = 0; k <= n; k++) share.push(Math.exp(lnChoose(n, k) - n * Math.LN2));
    P.bars(ctx, h, share, -0.5, 1, D.alpha(D.COL.s1, 0.6), n > 60 ? 0 : 1);
    P.vline(ctx, h, c, D.COL.accent);
  };

  return (
    <>
      <LabCanvas regions={R_MICRO} draw={draw} label="A box of particles that all start in the left half, a chart of how many are on the left over time, and a bar chart of how many arrangements belong to each split between left and right" />
      <Controls>
        <Segmented label="Particles" options={[{ value: "10", label: "10" }, { value: "50", label: "50" }, { value: "200", label: "200" }]} value={size} onChange={(v) => { setSize(v); setShown({ left: SIZES[v].n, t: 0, hits: 0 }); }} />
        <Actions
          label="Film"
          actions={[
            { label: "Reverse all velocities", onClick: () => { todo.current = "reverse"; }, disabled: shown.t >= 60 },
            { label: "Reverse, with each direction off by up to half a degree", onClick: () => { todo.current = "nudge"; }, disabled: shown.t >= 60 },
            { label: "↺ Start again", onClick: () => { setRun(run + 1); setShown({ left: n, t: 0, hits: 0 }); } },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="On the left now" value={`${left} ${tl("of")} ${n}`} tone="amber" />
        <Readout label="Microstates of this split: W" value={fmtSci(Math.exp(lnW), 2)} />
        <Readout label="Entropy S / k = ln W" value={fmtNum(lnW, 1)} tone={lnW > 0.95 * lnMax ? "good" : undefined} />
        <Readout label="Largest possible ln W (even split)" value={fmtNum(lnMax, 1)} />
        <Readout label="Chance of finding all on the left" value={`${tl("1 in")} ${fmtSci(Math.pow(2, n), 2)}`} />
        <Readout label="Time and collisions" value={`${fmtNum(shown.t, 1)} s · ${shown.hits}`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.2 — The entropy ledger. Two blocks at different temperatures
 * are brought to a common temperature, either by direct contact or
 * through an ideal engine. ΔS = C · ln(T_end / T_start) for each.
 * ===================================================================== */

export function EntropyLedgerLab() {
  const [th, setTh] = useState(400);
  const [tc, setTc] = useState(250);
  const [ratio, setRatio] = useState<"1" | "2" | "big">("1");
  const [route, setRoute] = useState<"direct" | "engine">("direct");
  const clock = useClock(1, 0.18, true, false);
  const C1 = 1000;
  const C2 = ratio === "1" ? 1000 : ratio === "2" ? 2000 : 1e9;
  const big = ratio === "big";
  const endDirect = big ? tc : (C1 * th + C2 * tc) / (C1 + C2);
  const endEngine = big ? tc : Math.pow(th, C1 / (C1 + C2)) * Math.pow(tc, C2 / (C1 + C2));
  const end = route === "direct" ? endDirect : endEngine;
  // the state after a fraction x of the hot block's temperature drop
  const at = (x: number) => {
    const t1 = th - (th - end) * x;
    const q1 = C1 * (th - t1);
    let t2: number;
    let w = 0;
    if (route === "direct") t2 = big ? tc : tc + q1 / C2;
    else {
      // reversible: C1·ln(t1/th) + C2·ln(t2/tc) = 0
      t2 = big ? tc : tc * Math.pow(th / t1, C1 / C2);
      w = q1 - (big ? tc * C1 * Math.log(th / t1) : C2 * (t2 - tc));
    }
    const s1 = C1 * Math.log(t1 / th);
    const s2 = big ? (q1 - w) / tc : C2 * Math.log(t2 / tc);
    return { t1, t2, q1, w, s1, s2 };
  };
  const now = at(clock.shown);
  const fin = at(1);

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    const s = at(clock.tick(dt));
    backdrop(ctx);
    const block = (x: number, w: number, T: number, name: string) => {
      ctx.fillStyle = heat((T - 200) / 400);
      ctx.fillRect(x, 150, w, 130);
      D.label(ctx, `${fmtNum(T, 1)} K`, x + w / 2, 215, { size: 17, bold: true, mono: true, color: "#070b14" });
      D.label(ctx, name, x + w / 2, 300, { size: 13, color: D.COL.muted, maxW: 180 });
    };
    block(50, 130, s.t1, "hot block");
    block(big ? 300 : 320, big ? 170 : ratio === "2" ? 150 : 130, s.t2, big ? "surroundings (very large)" : "cold block");
    if (clock.shown < 1) D.arrow(ctx, 190, 215, big ? 290 : 310, 215, D.COL.hot, 4, 12);
    if (route === "engine") {
      D.cell(ctx, 205, 110, 90, 34, "engine", { size: 12, mono: false, stroke: D.COL.good });
      D.arrow(ctx, 250, 108, 250, 60, D.COL.good, 3, 10);
      D.label(ctx, `${ctl("work")}: ${fmtNum(s.w / 1000, 1)} kJ`, 250, 44, { size: 14, bold: true, color: D.COL.good, mono: true });
    } else D.label(ctx, "heat flows by itself; no work is taken out", 250, 60, { size: 12, color: D.COL.muted, maxW: 420 });
    D.label(ctx, `${ctl("heat given off by the hot block")}: ${fmtNum(s.q1 / 1000, 1)} kJ`, 250, 350, { size: 13, mono: true, maxW: 440 });
    // the ledger
    const top = Math.max(60, Math.abs(fin.s1), Math.abs(fin.s2)) * 1.1;
    const base = 230;
    const per = 150 / top;
    D.wire(ctx, [[520, base], [880, base]], D.COL.line, 1.5);
    const cols: Array<[string, number, string]> = [["hot block", s.s1, D.COL.hot], [big ? "surroundings" : "cold block", s.s2, D.COL.cold], ["together", s.s1 + s.s2, D.COL.amber]];
    cols.forEach(([name, v, c], i) => {
      const x = 550 + i * 110;
      ledgerBar(ctx, x, base, 60, v, per, c);
      D.label(ctx, name, x + 30, 402, { size: 12, color: c, maxW: 104 });
      D.label(ctx, `${fmtSigned(v, 1)} J/K`, x + 30, 422, { size: 12, mono: true });
    });
    D.label(ctx, "change of entropy", 700, 44, { size: 14, bold: true });
  };

  return (
    <>
      <LabCanvas regions={R_LEDGER} draw={draw} label="Two blocks at different temperatures exchanging heat, directly or through an engine, and three bars for the entropy change of the hot block, of the cold block and of both together" />
      <Controls>
        <Segmented label="Route" options={[{ value: "direct", label: "direct contact" }, { value: "engine", label: "through an ideal engine" }]} value={route} onChange={(v) => { setRoute(v); clock.set(0); clock.setRunning(true); }} />
        <Slider label="Hot block at the start" min={300} max={600} step={10} value={th} onChange={(v) => { setTh(Math.max(v, tc + 20)); clock.set(0); clock.setRunning(true); }} fmt={(v) => `${v} K`} />
        <Slider label="Cold side at the start" min={200} max={350} step={10} value={tc} onChange={(v) => { setTc(Math.min(v, th - 20)); clock.set(0); clock.setRunning(true); }} fmt={(v) => `${v} K`} />
        <Segmented label="Cold side" options={[{ value: "1", label: "equal block" }, { value: "2", label: "block twice as large" }, { value: "big", label: "the surroundings" }]} value={ratio} onChange={(v) => { setRatio(v); clock.set(0); clock.setRunning(true); }} />
        <Slider label="Progress" min={0} max={1} step={0.01} value={Math.round(clock.shown * 100) / 100} onChange={(v) => { clock.set(v); clock.setRunning(false); }} fmt={(v) => fmtPct(v, 0)} />
        <Actions label="Run" actions={[{ label: "↺ From the start", onClick: () => { clock.set(0); clock.setRunning(true); } }]} />
      </Controls>
      <Readouts>
        <Readout label="Temperatures now" value={`${fmtNum(now.t1, 1)} K · ${fmtNum(now.t2, 1)} K`} />
        <Readout label="Final temperature" value={`${fmtNum(end, 1)} K`} tone="amber" />
        <Readout label="Entropy created in the end" value={`${fmtNum(Math.max(0, fin.s1 + fin.s2), 1)} J/K`} tone={fin.s1 + fin.s2 > 0.05 ? "warn" : "good"} />
        <Readout label="Work obtained in the end" value={`${fmtNum(fin.w / 1000, 1)} kJ`} tone="good" />
        <Readout label="Work lost by direct contact: T_cold,end × entropy created" value={`${fmtNum((route === "direct" ? end * (fin.s1 + fin.s2) : 0) / 1000, 1)} kJ`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.3 — Free energy. ΔG = ΔH − T·ΔS as a straight line against
 * temperature; where it is below zero the process runs by itself.
 * ===================================================================== */

const CASES: Array<{ value: string; label: string; dh: number; ds: number; t: number }> = [
  { value: "melt", label: "Ice melts", dh: 6.01, ds: 22, t: 298 },
  { value: "boil", label: "Water boils", dh: 40.7, ds: 109, t: 298 },
  { value: "nh3", label: "Ammonia forms", dh: -92, ds: -199, t: 298 },
  { value: "lime", label: "Limestone splits", dh: 178, ds: 161, t: 298 },
  { value: "h2", label: "Hydrogen burns", dh: -286, ds: -163, t: 298 },
];

export function GibbsLab() {
  const [dh, setDh] = useState(6.01);
  const [ds, setDs] = useState(22);
  const [t, setT] = useState(298);
  const dg = dh - (t * ds) / 1000;
  const turn = ds !== 0 ? (dh * 1000) / ds : NaN;
  const preset = CASES.find((c) => c.dh === dh && c.ds === ds)?.value ?? "";
  const sSurr = (-dh * 1000) / t;

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const g0 = dh;
    const g1 = dh - 2 * ds;
    const top = Math.max(20, Math.abs(g0), Math.abs(g1)) * 1.15;
    const f: P.Frame = { x: 110, y: 60, w: 730, h: 290, x0: 0, x1: 2000, y0: -top, y1: top };
    // the region where the process runs by itself
    ctx.fillStyle = D.alpha("#47c26b", 0.1);
    ctx.fillRect(f.x, P.py(f, 0), f.w, f.y + f.h - P.py(f, 0));
    P.axes(ctx, f, { xTicks: [0, 500, 1000, 1500, 2000], yTicks: niceTicks(-top, top, 6), xLabel: "temperature in K", yLabel: "ΔG in kJ/mol" });
    P.hline(ctx, f, 0, D.COL.muted);
    D.label(ctx, "runs by itself (ΔG < 0)", f.x + f.w - 6, f.y + f.h - 16, { size: 12, color: D.COL.good, align: "right", maxW: f.w - 20, grow: "up", plate: "#0b1119" });
    D.label(ctx, "does not run by itself (ΔG > 0)", f.x + f.w - 6, f.y + 16, { size: 12, color: D.COL.bad, align: "right", maxW: f.w - 20, grow: "down", plate: "#0b1119" });
    P.line(ctx, f, [[0, g0], [2000, g1]], D.COL.accent, 3);
    if (isFinite(turn) && turn > 0 && turn < 2000) {
      P.vline(ctx, f, turn, D.COL.amber);
      D.label(ctx, `${fmtNum(turn, 0)} K`, P.px(f, turn), f.y - 12, { size: 13, bold: true, color: D.COL.amber, mono: true });
    }
    P.mark(ctx, f, t, dg, D.COL.text, 7);
  };

  return (
    <>
      <LabCanvas regions={R_GIBBS} draw={draw} label="A straight line of the free-energy change against temperature, with the region below zero shaded where the process runs by itself, and a point at the chosen temperature" />
      <Controls>
        <Segmented label="Example" options={CASES.map((c) => ({ value: c.value, label: c.label }))} value={preset as string} onChange={(v) => { const c = CASES.find((q) => q.value === v); if (c) { setDh(c.dh); setDs(c.ds); setT(c.t); } }} />
        <Slider label="ΔH: heat taken up at constant pressure" min={-300} max={300} step={1} value={dh} onChange={setDh} fmt={(v) => `${fmtSigned(v, Number.isInteger(v) ? 0 : 2)} kJ/mol`} />
        <Slider label="ΔS: entropy change of the system" min={-300} max={300} step={1} value={ds} onChange={setDs} fmt={(v) => `${fmtSigned(v, 0)} J/(mol·K)`} />
        <Slider label="Temperature" min={50} max={2000} step={1} value={t} onChange={setT} fmt={(v) => `${v} K`} />
      </Controls>
      <Readouts>
        <Readout label="ΔG at this temperature" value={`${fmtSigned(dg, 1)} kJ/mol`} tone="amber" />
        <Readout label="Verdict" value={Math.abs(dg) < 0.05 ? "equilibrium" : dg < 0 ? "runs by itself" : "does not run by itself"} tone={dg < 0 ? "good" : "warn"} />
        <Readout label="ΔG changes sign at" value={isFinite(turn) && turn > 0 ? `${fmtNum(turn, 0)} K (${fmtNum(turn - 273.15, 0)} °C)` : "no temperature"} />
        <Readout label="Entropy change of the surroundings: −ΔH / T" value={`${fmtSigned(sSurr, 1)} J/(mol·K)`} />
        <Readout label="Entropy change of everything together" value={`${fmtSigned(ds + sSurr, 1)} J/(mol·K)`} tone={ds + sSurr > 0 ? "good" : "warn"} />
      </Readouts>
    </>
  );
}

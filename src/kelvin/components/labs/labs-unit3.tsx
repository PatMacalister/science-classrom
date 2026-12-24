"use client";

import { useState } from "react";
import { Actions, Controls, Readout, Readouts, Segmented, Slider } from "@/kelvin/components/controls";
import { LabCanvas, backdrop, heat, ledgerBar, useClock, type Region } from "@/kelvin/components/labs/common";
import { carnot, etaCarnot, etaOtto, otto, pathOf, process, type Cycle, type GasState, type Medium } from "@/kelvin/lib/thermo/cycles";
import { C_WATER } from "@/kelvin/lib/thermo/props";
import { clamp, fmtNum, fmtPct, niceTicks } from "@/kelvin/lib/sim/helpers";
import * as D from "@/kelvin/lib/sim/draw";
import * as P from "@/kelvin/lib/sim/plot";

const R_OTTO: Region[] = [
  { x: 80, y: 20, w: 470, h: 410, padL: 56, padR: 14, sy: 0.85 },
  { x: 580, y: 40, w: 310, h: 330, square: true },
];
const R_CARNOT: Region[] = [
  { x: 70, y: 20, w: 370, h: 410, padL: 56, padR: 14, sy: 0.8 },
  { x: 520, y: 20, w: 360, h: 410, padL: 56, padR: 14, sy: 0.8 },
];
const R_LOOP: Region[] = [{ x: 60, y: 20, w: 780, h: 420 }];
const R_BARS: Region[] = [{ x: 150, y: 20, w: 600, h: 410, padL: 20, padR: 20, sy: 0.85 }];

/** The state a fraction f of the way along step i of a cycle. */
function along(med: Medium, c: Cycle, i: number, f: number): GasState {
  const s = c.steps[i];
  if (s.kind === "isochoric") return process(med, s.from, s.kind, s.from.T + (s.to.T - s.from.T) * f).to;
  return process(med, s.from, s.kind, s.from.V + (s.to.V - s.from.V) * f).to;
}

/** A closed cycle as a line in a frame, by a function that picks the two coordinates of a state. */
function cycleLine(ctx: CanvasRenderingContext2D, f: P.Frame, med: Medium, c: Cycle, xy: (s: GasState) => [number, number], colors: string[]) {
  c.steps.forEach((s, i) => P.line(ctx, f, pathOf(med, s).map(xy), colors[i % colors.length], 3));
}

/* =====================================================================
 * Lab 3.1 — The Otto cycle. Four ideal steps on the p–V diagram with a
 * piston that follows them; the efficiency from the heats of the cycle
 * against the formula 1 − r^(1−γ).
 * ===================================================================== */

const STROKES = ["compression (no heat exchanged)", "ignition: heating at constant volume", "power stroke (no heat exchanged)", "exhaust: cooling at constant volume"];
const STROKE_COL = [D.COL.s1, D.COL.hot, D.COL.good, D.COL.s3];

export function OttoLab() {
  const [r, setR] = useState(9);
  const [tmax, setTmax] = useState(2000);
  const [gas, setGas] = useState<"1.4" | "1.3">("1.4");
  const med: Medium = { n: 0.02, gamma: Number(gas), V0: 5e-4, T0: 300 };
  const c = otto(med, 5e-4, 300, r, tmax);
  const clock = useClock(4, 0.5, true, true);
  const stage = Math.min(3, Math.floor(clock.shown));

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    const t = clock.tick(dt);
    const i = Math.min(3, Math.floor(t));
    const now = along(med, c, i, t - i);
    backdrop(ctx);
    const pTop = (c.steps[1].to.p / 1e3) * 1.1;
    const f: P.Frame = { x: 90, y: 60, w: 450, h: 290, x0: 0, x1: 0.55, y0: 0, y1: pTop };
    P.axes(ctx, f, { xTicks: [0, 0.1, 0.2, 0.3, 0.4, 0.5], yTicks: niceTicks(0, pTop, 5), xLabel: "volume in litres", yLabel: "pressure in kPa" });
    cycleLine(ctx, f, med, c, (s) => [s.V * 1e3, s.p / 1e3], STROKE_COL);
    c.steps.forEach((s, k) => D.label(ctx, String(k + 1), P.px(f, s.from.V * 1e3) + (k < 2 ? -12 : 12), P.py(f, s.from.p / 1e3) + (k === 0 || k === 3 ? -10 : 0), { size: 13, bold: true, color: D.COL.muted }));
    P.mark(ctx, f, now.V * 1e3, now.p / 1e3, D.COL.text, 6);
    D.label(ctx, STROKES[i], f.x + f.w / 2, 38, { size: 13, bold: true, color: STROKE_COL[i], maxW: 440 });
    // the cylinder: the piston stands where the volume is
    const cx = 610;
    const cy = 90;
    const full = 240;
    const len = (now.V / 5e-4) * full;
    ctx.fillStyle = heat((now.T - 250) / 1900);
    ctx.globalAlpha = 0.75;
    ctx.fillRect(cx, cy, len, 110);
    ctx.globalAlpha = 1;
    D.wire(ctx, [[cx + full + 26, cy], [cx, cy], [cx, cy + 110], [cx + full + 26, cy + 110]], D.COL.text, 3);
    ctx.fillStyle = "#5b6b80";
    ctx.fillRect(cx + len, cy + 2, 14, 106);
    ctx.fillRect(cx + len + 14, cy + 49, full + 30 - len, 12);
    D.label(ctx, `${fmtNum(now.T, 0)} K`, cx + 70, cy + 136, { size: 14, bold: true, mono: true });
    D.label(ctx, `${fmtNum(now.p / 1e5, 1)} bar`, cx + 190, cy + 136, { size: 14, mono: true });
    // heat in, work out, heat rejected, to one scale
    const per = 120 / c.Qin;
    const base = 370;
    const items: Array<[string, number, string]> = [["heat in", c.Qin, D.COL.hot], ["work out", c.W, D.COL.good], ["heat rejected", c.Qout, D.COL.s3]];
    items.forEach(([name, v, col], k) => {
      ledgerBar(ctx, 620 + k * 90, base, 50, v, per, col);
      D.label(ctx, name, 645 + k * 90, base + 16, { size: 12, color: col, maxW: 86 });
    });
  };

  return (
    <>
      <LabCanvas regions={R_OTTO} draw={draw} label="The four steps of the Otto cycle on a pressure–volume diagram with a point running round it, a cylinder whose piston moves with the volume, and three bars for the heat taken in, the work delivered and the heat rejected per cycle" />
      <Controls>
        <Slider label="Compression ratio" min={4} max={14} step={0.5} value={r} onChange={setR} fmt={(v) => `${fmtNum(v, 1)} : 1`} />
        <Slider label="Peak temperature" min={1200} max={2600} step={100} value={tmax} onChange={setTmax} fmt={(v) => `${v} K`} />
        <Segmented label="Working gas" options={[{ value: "1.4", label: "cold air, γ = 1.40" }, { value: "1.3", label: "hot burnt gas, γ = 1.30" }]} value={gas} onChange={setGas} />
        <Slider label="Position in the cycle" min={0} max={4} step={0.05} value={Math.round(clock.shown * 20) / 20} onChange={(v) => { clock.set(Math.min(v, 3.999)); clock.setRunning(false); }} fmt={(v) => `${fmtNum(v, 2)}`} />
        <Actions label="Engine" actions={[{ label: clock.running ? "⏸ Pause" : "▶ Run", onClick: () => clock.setRunning(!clock.running) }]} />
      </Controls>
      <Readouts>
        <Readout label="Step" value={STROKES[stage]} />
        <Readout label="Efficiency of this cycle: work / heat in" value={fmtPct(c.eta)} tone="amber" />
        <Readout label="Formula: 1 − r^(1−γ)" value={fmtPct(etaOtto(r, med.gamma))} />
        <Readout label="Work per cycle" value={`${fmtNum(c.W, 0)} J`} tone="good" />
        <Readout label="Heat in / heat rejected" value={`${fmtNum(c.Qin, 0)} J / ${fmtNum(c.Qout, 0)} J`} />
        <Readout label="After compression" value={`${fmtNum(c.steps[0].to.T, 0)} K · ${fmtNum(c.steps[0].to.p / 1e5, 1)} bar`} />
        <Readout label="Carnot limit between 300 K and the peak" value={fmtPct(etaCarnot(c.Tmax, 300))} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.2 — The Carnot cycle between two reservoirs, on p–V and T–S
 * axes, and what temperature gaps at the heat exchangers and friction
 * take away from it.
 * ===================================================================== */

export function CarnotLab() {
  const [th, setTh] = useState(600);
  const [tc, setTc] = useState(300);
  const [gap, setGap] = useState(0);
  const [friction, setFriction] = useState(0);
  const med: Medium = { n: 0.02, gamma: 5 / 3, V0: 2e-4, T0: 300 };
  const hot = th - gap;
  const cold = tc + gap;
  const c = carnot(med, 2e-4, hot, 2.5, cold);
  const work = c.W * (1 - friction / 100);
  const qc = c.Qin - work;
  const eta = work / c.Qin;
  const limit = etaCarnot(th, tc);
  // entropy the reservoirs gain per cycle: the cold one receives qc at tc, the hot one gives Qin at th
  const made = qc / tc - c.Qin / th;
  const cols = [D.COL.hot, D.COL.s2, D.COL.cold, D.COL.s3];

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const vTop = c.steps[1].to.V * 1e3 * 1.08;
    const pTop = (c.steps[0].from.p / 1e3) * 1.1;
    const f: P.Frame = { x: 80, y: 60, w: 350, h: 290, x0: 0, x1: vTop, y0: 0, y1: pTop };
    P.axes(ctx, f, { xTicks: niceTicks(0, vTop, 4), yTicks: niceTicks(0, pTop, 5), xLabel: "volume in litres", yLabel: "pressure in kPa", title: "p–V diagram" });
    cycleLine(ctx, f, med, c, (s) => [s.V * 1e3, s.p / 1e3], cols);
    const s0 = c.steps[0].from.S;
    const sTop = (c.steps[0].to.S - s0) * 1.7;
    const g: P.Frame = { x: 530, y: 60, w: 340, h: 290, x0: -sTop * 0.1, x1: sTop, y0: 0, y1: 1100 };
    P.axes(ctx, g, { xTicks: niceTicks(0, sTop, 3), yTicks: [0, 200, 400, 600, 800, 1000], xLabel: "entropy of the gas in J/K", yLabel: "temperature in K", title: "T–S diagram" });
    P.hline(ctx, g, th, D.COL.hot, "hot reservoir");
    P.hline(ctx, g, tc, D.COL.cold, "cold reservoir");
    // the work is the enclosed area; the heat rejected is the area below the lower edge
    ctx.fillStyle = D.alpha("#47c26b", 0.22);
    ctx.fillRect(P.px(g, 0), P.py(g, hot), P.px(g, c.steps[0].to.S - s0) - P.px(g, 0), P.py(g, cold) - P.py(g, hot));
    ctx.fillStyle = D.alpha("#c792ea", 0.14);
    ctx.fillRect(P.px(g, 0), P.py(g, cold), P.px(g, c.steps[0].to.S - s0) - P.px(g, 0), P.py(g, 0) - P.py(g, cold));
    cycleLine(ctx, g, med, c, (s) => [s.S - s0, s.T], cols);
    D.label(ctx, "work", P.px(g, (c.steps[0].to.S - s0) / 2), P.py(g, (hot + cold) / 2), { size: 13, bold: true, color: D.COL.good });
    D.label(ctx, "heat rejected", P.px(g, (c.steps[0].to.S - s0) / 2), P.py(g, cold / 2), { size: 12, color: D.COL.s3, maxW: 150 });
  };

  return (
    <>
      <LabCanvas regions={R_CARNOT} draw={draw} label="A Carnot cycle drawn twice: as a four-sided loop on a pressure–volume diagram and as a rectangle on a temperature–entropy diagram between the lines of the hot and the cold reservoir" />
      <Controls>
        <Slider label="Hot reservoir" min={350} max={1000} step={10} value={th} onChange={(v) => setTh(Math.max(v, tc + 2 * gap + 20))} fmt={(v) => `${v} K`} />
        <Slider label="Cold reservoir" min={200} max={330} step={10} value={tc} onChange={setTc} fmt={(v) => `${v} K`} />
        <Slider label="Temperature gap at each heat exchanger" min={0} max={100} step={5} value={gap} onChange={(v) => setGap(Math.min(v, (th - tc - 20) / 2))} fmt={(v) => `${v} K`} />
        <Slider label="Work lost to friction" min={0} max={30} step={1} value={friction} onChange={setFriction} fmt={(v) => `${v} %`} />
      </Controls>
      <Readouts>
        <Readout label="Carnot limit: 1 − Tc / Th" value={fmtPct(limit)} tone="amber" />
        <Readout label="Efficiency of this engine" value={fmtPct(eta)} tone={eta > limit - 0.0005 ? "good" : undefined} />
        <Readout label="Heat from the hot reservoir" value={`${fmtNum(c.Qin, 1)} J`} />
        <Readout label="Work delivered" value={`${fmtNum(work, 1)} J`} tone="good" />
        <Readout label="Heat to the cold reservoir" value={`${fmtNum(qc, 1)} J`} />
        <Readout label="Entropy created per cycle" value={`${fmtNum(Math.max(0, made) * 1000, 1)} mJ/K`} tone={made > 1e-6 ? "warn" : "good"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.3 — The vapour-compression loop of a fridge or heat pump.
 * A schematic with four state points; the coefficient of performance is
 * the Carnot value between the refrigerant's two temperatures times a
 * quality factor.
 * ===================================================================== */

const PRESETS: Array<{ value: string; label: string; cold: number; warm: number }> = [
  { value: "fridge", label: "Fridge", cold: 4, warm: 22 },
  { value: "freezer", label: "Freezer", cold: -18, warm: 22 },
  { value: "floor", label: "Heat pump, floor heating", cold: 0, warm: 35 },
  { value: "radiator", label: "Heat pump, old radiators", cold: 0, warm: 60 },
];
/** The refrigerant must be colder than the cold side and warmer than the warm side for heat to flow. */
const APPROACH = 8;

export function HeatPumpLab() {
  const [cold, setCold] = useState(0);
  const [warm, setWarm] = useState(35);
  const [quality, setQuality] = useState(50);
  const te = cold - APPROACH + 273.15;
  const tk = warm + APPROACH + 273.15;
  const copCarnotIdeal = (warm + 273.15) / Math.max(1, warm - cold);
  const copHeat = Math.max(1, (quality / 100) * (tk / (tk - te)));
  const copCool = copHeat - 1;
  const preset = PRESETS.find((p) => p.cold === cold && p.warm === warm)?.value ?? "";

  const draw = (ctx: CanvasRenderingContext2D, _dt: number, t: number) => {
    backdrop(ctx);
    // on a phone the drawing is squeezed sideways only, so the boxes get wider and the captions move apart
    const ph = D.narrow() !== null;
    const cw = ph ? 230 : 110;
    const ew = ph ? 160 : 88;
    const sOff = ph ? 50 : 34;
    // the loop: evaporator on the left, compressor on top, condenser on the right, valve below
    const L = 250, Rr = 650, T = 110, B = 330;
    ctx.fillStyle = D.alpha("#4cc9f0", 0.1);
    ctx.fillRect(70, 60, 150, 320);
    ctx.fillStyle = D.alpha("#ff6b4a", 0.1);
    ctx.fillRect(680, 60, 150, 320);
    D.label(ctx, "cold side", 145, 80, { size: 13, bold: true, color: D.COL.cold });
    D.label(ctx, `${cold} °C`, 145, 102, { size: 15, mono: true, bold: true, color: D.COL.cold });
    D.label(ctx, "warm side", 755, 80, { size: 13, bold: true, color: D.COL.hot });
    D.label(ctx, `${warm} °C`, 755, 102, { size: 15, mono: true, bold: true, color: D.COL.hot });
    const path: Array<[number, number, string]> = [];
    const N = 44;
    for (let i = 0; i < N; i++) {
      const u = (i / N + t * 0.05) % 1;
      const d = u * 4;
      // 0–1 up the evaporator, 1–2 along the top through the compressor, 2–3 down the condenser, 3–4 back through the valve
      if (d < 1) path.push([L, B - (B - T) * d, heat(0.05 + 0.1 * d)]);
      else if (d < 2) path.push([L + (Rr - L) * (d - 1), T, d - 1 < 0.5 ? heat(0.15) : heat(1)]);
      else if (d < 3) path.push([Rr, T + (B - T) * (d - 2), heat(1 - 0.3 * (d - 2))]);
      else path.push([Rr - (Rr - L) * (d - 3), B, d - 3 < 0.5 ? heat(0.7) : heat(0.05)]);
    }
    D.wire(ctx, [[L, T], [Rr, T], [Rr, B], [L, B], [L, T]], D.COL.line, 6);
    for (const [x, y, c] of path) D.dot(ctx, x, y, 5, c);
    D.cell(ctx, 450 - cw / 2, T - 24, cw, 48, "compressor", { size: 13, mono: false });
    D.cell(ctx, 450 - cw / 2, B - 24, cw, 48, "expansion valve", { size: 13, mono: false });
    D.cell(ctx, L - ew / 2, 190, ew, 60, "evaporator", { size: 12, mono: false, stroke: D.COL.cold });
    D.cell(ctx, Rr - ew / 2, 190, ew, 60, "condenser", { size: 12, mono: false, stroke: D.COL.hot });
    // the four state points
    const pts: Array<[number, number, string, string]> = [
      [L + (ph ? 30 : 70), T - sOff, "1", `${fmtNum(te - 273.15, 0)} °C`],
      [Rr - (ph ? 30 : 70), T - sOff, "2", `${fmtNum(tk - 273.15 + 20, 0)} °C`],
      [Rr - (ph ? 30 : 70), B + sOff, "3", `${fmtNum(tk - 273.15, 0)} °C`],
      [L + (ph ? 30 : 70), B + sOff, "4", `${fmtNum(te - 273.15, 0)} °C`],
    ];
    for (const [x, y, n, txt] of pts) D.label(ctx, `${n}: ${txt}`, x, y, { size: 13, mono: true, bold: true });
    const dx = ph ? 100 : 75;
    const note = (text: string, x: number, y: number) =>
      D.label(ctx, text, x, ph ? y + (y < 220 ? 14 : -40) : y, { size: 11, color: D.COL.muted, maxW: ph ? 176 : 150, grow: ph ? "down" : undefined });
    note("cold vapour, low pressure", L + dx, T + 26);
    note("hot vapour, high pressure", Rr - dx, T + 26);
    note("warm liquid, high pressure", Rr - dx, B - 26);
    note("cold mixture, low pressure", L + dx, B - 26);
    // energy arrows, widths to scale (electricity = 1)
    const wUnit = 7;
    D.arrow(ctx, ph ? 90 : 150, 220, L - ew / 2 - 6, 220, D.COL.cold, clamp(copCool * wUnit, 2, 34), 12);
    D.arrow(ctx, Rr + ew / 2 + 6, 220, ph ? 810 : 750, 220, D.COL.hot, clamp(copHeat * wUnit, 2, 40), 12);
    D.arrow(ctx, 450, 30, 450, T - 28, D.COL.sun, wUnit, 10);
    D.label(ctx, "electricity", ph ? 560 : 520, ph ? 34 : 40, { size: 12, color: D.COL.sun });
    D.label(ctx, "schematic: temperatures of the refrigerant at four points", 450, ph ? 404 : 410, { size: 12, color: D.COL.muted, maxW: 560, grow: ph ? "down" : undefined });
  };

  return (
    <>
      <LabCanvas regions={R_LOOP} draw={draw} label="The loop of a heat pump: refrigerant runs through an evaporator on the cold side, a compressor, a condenser on the warm side and an expansion valve, with arrows whose widths show the heat taken from the cold side, the electricity and the heat delivered" />
      <Controls>
        <Segmented label="Machine" options={PRESETS.map((p) => ({ value: p.value, label: p.label }))} value={preset as string} onChange={(v) => { const p = PRESETS.find((q) => q.value === v); if (p) { setCold(p.cold); setWarm(p.warm); } }} />
        <Slider label="Cold side" min={-25} max={15} step={1} value={cold} onChange={(v) => setCold(Math.min(v, warm - 5))} fmt={(v) => `${v} °C`} />
        <Slider label="Warm side" min={20} max={70} step={1} value={warm} onChange={setWarm} fmt={(v) => `${v} °C`} />
        <Slider label="Quality of the machine (share of the ideal value)" min={30} max={100} step={5} value={quality} onChange={setQuality} fmt={(v) => `${v} %`} />
      </Controls>
      <Readouts>
        <Readout label="COP for heating: heat delivered / electricity" value={fmtNum(copHeat, 2)} tone="amber" />
        <Readout label="COP for cooling: heat removed / electricity" value={fmtNum(copCool, 2)} />
        <Readout label="Carnot limit for heating between the two sides" value={fmtNum(copCarnotIdeal, 1)} />
        <Readout label="From 1 kWh of electricity: heat delivered" value={`${fmtNum(copHeat, 2)} kWh`} tone="good" />
        <Readout label="of which taken from the cold side" value={`${fmtNum(copCool, 2)} kWh`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.4 — The workbench of the kitchen calorimetry project: the
 * learner's own masses and temperatures, the ideal mixing temperature
 * and where the missing heat went.
 * ===================================================================== */

export function KitchenCalorimetryLab() {
  const [mw, setMw] = useState(150);
  const [tw, setTw] = useState(48);
  const [mc, setMc] = useState(150);
  const [tc, setTc] = useState(18);
  const [tf, setTf] = useState(32);
  const ideal = (mw * tw + mc * tc) / (mw + mc);
  const final = clamp(tf, tc + 0.5, tw - 0.5);
  const given = (mw / 1000) * C_WATER * (tw - final);
  const taken = (mc / 1000) * C_WATER * (final - tc);
  const missing = given - taken;
  const capacity = missing / (final - tc);

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const top = Math.max(given, taken, 1) * 1.15;
    const f: P.Frame = { x: 170, y: 70, w: 560, h: 270, x0: 0, x1: 3, y0: Math.min(0, missing * 1.3) / 1000, y1: top / 1000 };
    P.axes(ctx, f, { yTicks: niceTicks(f.y0, f.y1, 5), yLabel: "heat in kJ" });
    const bars: Array<[string, number, string]> = [
      ["given off by the warm water", given, D.COL.hot],
      ["taken up by the cold water", taken, D.COL.cold],
      ["missing: mug, air, evaporation", missing, D.COL.amber],
    ];
    bars.forEach(([name, v, c], i) => {
      const x = P.px(f, i + 0.2);
      const w = P.px(f, i + 0.8) - x;
      ctx.fillStyle = c;
      const y0 = P.py(f, 0);
      const y1 = P.py(f, v / 1000);
      ctx.fillRect(x, Math.min(y0, y1), w, Math.abs(y1 - y0));
      D.label(ctx, `${fmtNum(v / 1000, 2)} kJ`, x + w / 2, Math.min(y0, y1) - 12, { size: 13, bold: true, mono: true });
      D.label(ctx, name, x + w / 2, f.y + f.h + 20, { size: 12, color: c, maxW: 170, grow: "down" });
    });
    D.label(ctx, "the example values are invented: replace them with your own", 450, 40, { size: 12, color: D.COL.muted, maxW: 560 });
  };

  return (
    <>
      <LabCanvas regions={R_BARS} draw={draw} label="Three bars: the heat given off by the warm water, the heat taken up by the cold water, and the difference between them that went into the mug and the surroundings" />
      <Controls>
        <Slider label="Warm water: mass" min={50} max={300} step={5} value={mw} onChange={setMw} fmt={(v) => `${v} g`} />
        <Slider label="Warm water: temperature" min={30} max={55} step={0.5} value={tw} onChange={setTw} fmt={(v) => `${fmtNum(v, 1)} °C`} />
        <Slider label="Cold water: mass" min={50} max={300} step={5} value={mc} onChange={setMc} fmt={(v) => `${v} g`} />
        <Slider label="Cold water: temperature" min={2} max={28} step={0.5} value={tc} onChange={setTc} fmt={(v) => `${fmtNum(v, 1)} °C`} />
        <Slider label="Measured temperature of the mixture" min={tc + 0.5} max={tw - 0.5} step={0.5} value={final} onChange={setTf} fmt={(v) => `${fmtNum(v, 1)} °C`} />
      </Controls>
      <Readouts>
        <Readout label="Predicted without losses" value={`${fmtNum(ideal, 1)} °C`} tone="amber" />
        <Readout label="Measured" value={`${fmtNum(final, 1)} °C`} />
        <Readout label="Measured minus predicted" value={`${fmtNum(final - ideal, 1)} K`} tone={final > ideal + 0.25 ? "warn" : undefined} />
        <Readout label="Missing heat" value={`${fmtNum(missing / 1000, 2)} kJ`} />
        <Readout label="Heat capacity of mug and losses" value={missing > 0 ? `${fmtNum(capacity, 0)} J/K` : "–"} />
        <Readout label="The same as this much extra water" value={missing > 0 ? `${fmtNum((capacity / C_WATER) * 1000, 0)} g` : "–"} />
      </Readouts>
    </>
  );
}

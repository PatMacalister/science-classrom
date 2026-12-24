"use client";

import { useRef, useState } from "react";
import { Actions, Controls, Readout, Readouts, Segmented, Select, Slider, Toggle, useTl } from "@/kelvin/components/controls";
import { LabCanvas, backdrop, heat, type Region } from "@/kelvin/components/labs/common";
import { MATERIALS, R_SE, R_SI, SIGMA, WIEN_B, C_WATER, planckLambda } from "@/kelvin/lib/thermo/props";
import { rng } from "@/kelvin/lib/thermo/rng";
import { clamp, fmtNum, fmtSig } from "@/kelvin/lib/sim/helpers";
import { tl as ctl } from "@/kelvin/lib/labStrings";
import * as D from "@/kelvin/lib/sim/draw";
import * as P from "@/kelvin/lib/sim/plot";

const R_WALL: Region[] = [{ x: 60, y: 20, w: 800, h: 410, padL: 60, padR: 46, sy: 0.85 }];
const R_CELL: Region[] = [
  { x: 30, y: 30, w: 520, h: 392, square: true },
  { x: 630, y: 20, w: 250, h: 410, padL: 50, padR: 14, sy: 0.7 },
];
const R_SPECTRUM: Region[] = [{ x: 90, y: 20, w: 780, h: 410, padL: 50, padR: 14, sy: 0.85 }];

/* =====================================================================
 * Lab 1.1 — A wall of layers. Steady conduction through up to three
 * layers with surface resistances: U-value, heat flow and the
 * temperature profile.
 * ===================================================================== */

interface Layer {
  mat: string;
  cm: number;
}

export function WallLab() {
  const tl = useTl();
  const [layers, setLayers] = useState<Layer[]>([
    { mat: "brick", cm: 24 },
    { mat: "wool", cm: 12 },
    { mat: "none", cm: 2 },
  ]);
  const [ti, setTi] = useState(20);
  const [te, setTe] = useState(-5);
  const used = layers.filter((l) => l.mat !== "none");
  const rs = used.map((l) => l.cm / 100 / (MATERIALS.find((m) => m.id === l.mat)?.lambda ?? 1));
  const rTotal = R_SI + R_SE + rs.reduce((a, b) => a + b, 0);
  const u = 1 / rTotal;
  const q = u * (ti - te);
  const surface = ti - q * R_SI;
  const setLayer = (i: number, patch: Partial<Layer>) => setLayers(layers.map((l, k) => (k === i ? { ...l, ...patch } : l)));

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const total = Math.max(1, used.reduce((a, l) => a + l.cm, 0));
    const x0 = 230;
    const wAll = 440;
    const top = 70;
    const bot = 350;
    const yOf = (t: number) => bot - ((t + 20) / 50) * (bot - top);
    // inside and outside air
    ctx.fillStyle = D.alpha("#ff6b4a", 0.07);
    ctx.fillRect(60, top, x0 - 60, bot - top);
    ctx.fillStyle = D.alpha("#4cc9f0", 0.07);
    ctx.fillRect(x0 + wAll, top, 860 - x0 - wAll, bot - top);
    D.label(ctx, "inside", 145, top + 16, { size: 13, color: D.COL.muted });
    D.label(ctx, "outside", (x0 + wAll + 860) / 2, top + 16, { size: 13, color: D.COL.muted });
    // layers and the temperature profile
    let x = x0;
    let t = surface;
    const profile: Array<[number, number]> = [[60, yOf(ti)], [x0 - 26, yOf(ti)], [x0, yOf(surface)]];
    used.forEach((l, i) => {
      const w = (l.cm / total) * wAll;
      const m = MATERIALS.find((mm) => mm.id === l.mat);
      ctx.fillStyle = ["#3a2f2a", "#4a4530", "#2c3a4a"][i % 3];
      ctx.fillRect(x, top, w, bot - top);
      D.wire(ctx, [[x, top], [x, bot]], D.COL.line, 1);
      D.label(ctx, m?.name ?? "", x + w / 2, bot + 18, { size: 12, color: D.COL.text, maxW: Math.max(60, w) });
      D.label(ctx, `${l.cm} cm`, x + w / 2, bot + 36, { size: 12, color: D.COL.muted, mono: true });
      t -= q * rs[i];
      x += w;
      profile.push([x, yOf(t)]);
    });
    D.wire(ctx, [[x, top], [x, bot]], D.COL.line, 1);
    profile.push([x + 26, yOf(te)], [860, yOf(te)]);
    D.wire(ctx, profile, D.COL.amber, 3);
    for (const v of [-20, -10, 0, 10, 20, 30]) D.label(ctx, `${v} °C`, 52, yOf(v), { size: 12, color: D.COL.muted, align: "right", mono: true });
    D.dashed(ctx, [[60, yOf(0)], [860, yOf(0)]], D.COL.line, 1, [4, 5]);
    D.arrow(ctx, x0 - 120, bot - 30, x0 + wAll + 110, bot - 30, D.COL.hot, 2 + Math.min(8, q / 6), 10);
    D.label(ctx, "heat flow", x0 - 60, bot - 46, { size: 12, color: D.COL.hot, maxW: 110 });
    D.label(ctx, "temperature through the wall", 450, 44, { size: 13, color: D.COL.amber, bold: true, maxW: 500 });
  };

  return (
    <>
      <LabCanvas regions={R_WALL} draw={draw} label="A cross-section of a wall of up to three layers between a warm room and cold outside air, with the temperature drawn as a line that falls through each layer, and an arrow for the heat flow" />
      <Controls>
        {layers.map((l, i) => (
          <div key={i}>
            <Select
              label={`${tl("Layer")} ${i + 1} (${tl("from inside")})`}
              options={[...(i > 0 ? [{ value: "none", label: "no layer" }] : []), ...MATERIALS.map((m) => ({ value: m.id, label: m.name }))]}
              value={l.mat}
              onChange={(v) => setLayer(i, { mat: v })}
            />
            {l.mat !== "none" ? <Slider label={`${tl("Thickness of layer")} ${i + 1}`} min={1} max={40} step={1} value={l.cm} onChange={(v) => setLayer(i, { cm: v })} fmt={(v) => `${v} cm`} /> : null}
          </div>
        ))}
        <Slider label="Inside temperature" min={15} max={25} step={1} value={ti} onChange={setTi} fmt={(v) => `${v} °C`} />
        <Slider label="Outside temperature" min={-20} max={15} step={1} value={te} onChange={setTe} fmt={(v) => `${v} °C`} />
      </Controls>
      <Readouts>
        <Readout label="U-value" value={`${fmtNum(u, 2)} W/(m²·K)`} tone="amber" />
        <Readout label="Heat flow per square metre" value={`${fmtNum(q, 1)} W/m²`} />
        <Readout label="Loss through 10 m² in a day" value={`${fmtNum((q * 10 * 24) / 1000, 2)} kWh`} />
        <Readout label="Inner surface of the wall" value={`${fmtNum(surface, 1)} °C`} tone={ti - surface > 4 ? "warn" : "good"} />
        <Readout label="Total resistance" value={`${fmtNum(rTotal, 2)} m²·K/W`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.2 — A fluid heated from below. The three-mode model of
 * convection between two plates (Saltzman 1962, Lorenz 1963): X is the
 * turning speed of the roll, Y the temperature contrast between rising
 * and sinking fluid, Z the distortion of the vertical temperature
 * profile. r is the heating in units of the value at which motion
 * starts.
 * ===================================================================== */

const SIGMA_L = 10;
const B_L = 8 / 3;

function lorenzStep(s: { x: number; y: number; z: number }, r: number, h: number) {
  const f = (x: number, y: number, z: number): [number, number, number] => [SIGMA_L * (y - x), x * (r - z) - y, x * y - B_L * z];
  const k1 = f(s.x, s.y, s.z);
  const k2 = f(s.x + (h / 2) * k1[0], s.y + (h / 2) * k1[1], s.z + (h / 2) * k1[2]);
  const k3 = f(s.x + (h / 2) * k2[0], s.y + (h / 2) * k2[1], s.z + (h / 2) * k2[2]);
  const k4 = f(s.x + h * k3[0], s.y + h * k3[1], s.z + h * k3[2]);
  s.x += (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]);
  s.y += (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]);
  s.z += (h / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]);
}

interface CellRun {
  key: string;
  s: { x: number; y: number; z: number };
  tr: Array<[number, number]>;
  hist: number[];
  since: number;
  flips: number;
  time: number;
}

export function ConvectionLab() {
  const [r, setR] = useState(4);
  const [run, setRun] = useState(1);
  const [shown, setShown] = useState({ x: 0, z: 0, flips: 0 });
  const st = useRef<CellRun | null>(null);
  const key = `${run}`;

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    let c = st.current;
    if (!c || c.key !== key) {
      const rand = rng(run);
      const tr: Array<[number, number]> = [];
      for (let i = 0; i < 90; i++) tr.push([rand() * 2, 0.04 + rand() * 0.92]);
      c = st.current = { key, s: { x: 0.5, y: 0.5, z: 0 }, tr, hist: [], since: 0, flips: 0, time: 0 };
    }
    const s = c.s;
    if (dt > 0) {
      const sub = 12;
      const h = Math.min(0.05, dt) / sub;
      for (let i = 0; i < sub; i++) {
        const before = s.x;
        lorenzStep(s, r, h);
        if (before * s.x < 0 && c.time > 2) c.flips++;
        c.time += h;
        // tracers ride the roll: stream function ψ = X·sin(πx)·sin(πz) in a cell two units wide
        const amp = s.x * 0.06 * h * 10;
        for (const p of c.tr) {
          const u = -amp * Math.sin(Math.PI * p[0]) * Math.cos(Math.PI * p[1]);
          const w = amp * Math.cos(Math.PI * p[0]) * Math.sin(Math.PI * p[1]);
          p[0] = (p[0] + u + 2) % 2;
          p[1] = clamp(p[1] + w, 0.02, 0.98);
        }
      }
      c.since += dt;
      if (c.since > 0.15) {
        c.since = 0;
        c.hist.push(s.x);
        if (c.hist.length > 240) c.hist.shift();
        setShown({ x: s.x, z: s.z, flips: c.flips });
      }
    }
    backdrop(ctx);
    // the temperature field of the three modes, in the cell (x from 0 to 2, height z from 0 to 1)
    const ox = 40;
    const oy = 80;
    const cw = 500;
    const ch = 250;
    const nx = 40;
    const nz = 16;
    const scale = Math.max(1, r);
    for (let i = 0; i < nx; i++) {
      for (let j = 0; j < nz; j++) {
        const xx = ((i + 0.5) / nx) * 2;
        const zz = (j + 0.5) / nz;
        const theta = (Math.SQRT2 * s.y * Math.cos(Math.PI * xx) * Math.sin(Math.PI * zz) - s.z * Math.sin(2 * Math.PI * zz)) / (Math.PI * scale);
        ctx.fillStyle = heat(clamp(1 - zz + theta, 0, 1));
        ctx.globalAlpha = 0.55;
        ctx.fillRect(ox + (i / nx) * cw, oy + (1 - (j + 1) / nz) * ch, cw / nx + 0.6, ch / nz + 0.6);
      }
    }
    ctx.globalAlpha = 1;
    for (const p of c.tr) D.dot(ctx, ox + (p[0] / 2) * cw, oy + (1 - p[1]) * ch, 2.6, "#0b1119");
    ctx.fillStyle = D.COL.hot;
    ctx.fillRect(ox, oy + ch, cw, 8);
    ctx.fillStyle = D.COL.cold;
    ctx.fillRect(ox, oy - 8, cw, 8);
    D.label(ctx, "cold plate", ox + cw / 2, oy - 22, { size: 12, color: D.COL.cold });
    D.label(ctx, "hot plate", ox + cw / 2, oy + ch + 24, { size: 12, color: D.COL.hot });
    D.label(ctx, "three-mode model of a fluid layer (not a full flow simulation)", ox + cw / 2, oy + ch + 60, { size: 12, color: D.COL.muted, maxW: 500 });
    // the roll speed against time
    const top = Math.max(4, ...c.hist.map((v) => Math.abs(v))) * 1.15;
    const f: P.Frame = { x: 640, y: 80, w: 230, h: 250, x0: 0, x1: 240, y0: -top, y1: top };
    P.axes(ctx, f, { yTicks: [-Math.round(top * 0.8), 0, Math.round(top * 0.8)], xLabel: "time", yLabel: "turning speed of the roll" });
    P.hline(ctx, f, 0, D.COL.line);
    P.line(ctx, f, c.hist.map((v, i): [number, number] => [i, v]), D.COL.accent, 2);
  };

  const state = r <= 1 ? "at rest: conduction only" : Math.abs(shown.x) < 0.05 ? "at rest: conduction only" : r < 24.74 ? "steady roll" : "irregular, reversing rolls";
  const nu = 1 + (2 * Math.max(0, shown.z)) / Math.max(r, 0.1);
  return (
    <>
      <LabCanvas regions={R_CELL} draw={draw} label="A layer of fluid between a hot plate below and a cold plate above, coloured by temperature, with dots that drift with the flow, and a chart of the turning speed of the convection roll against time" />
      <Controls>
        <Slider label="Heating (in units of the value where motion starts)" min={0.2} max={30} step={0.2} value={r} onChange={setR} fmt={(v) => `r = ${fmtNum(v, 1)}`} />
        <Actions label="Run" actions={[{ label: "↺ Start again", onClick: () => setRun(run + 1) }]} />
      </Controls>
      <Readouts>
        <Readout label="State of the layer" value={state} tone={r >= 24.74 ? "warn" : undefined} />
        <Readout label="Turning speed of the roll (model units)" value={fmtNum(shown.x, 2)} />
        <Readout label="Heat carried, compared with conduction alone" value={`× ${fmtNum(nu, 2)}`} tone="amber" />
        <Readout label="Reversals of the roll so far" value={String(shown.flips)} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.3 — Every body glows. Planck's spectrum for a chosen
 * temperature with Wien's peak and the Stefan–Boltzmann power, and a
 * cooling race between a black and a silvered cup.
 * ===================================================================== */

const T_STEPS = [250, 300, 400, 600, 800, 1000, 1500, 2000, 2700, 3500, 4500, 5800, 7500, 10000];

/** Temperature of a cup of water against time in minutes: radiation with emissivity e plus convection with coefficient h. */
function coolingCurve(e: number, h: number, minutes: number): Array<[number, number]> {
  const area = 0.03;
  const cap = 0.3 * C_WATER;
  const ta = 293.15;
  let t = 363.15;
  const out: Array<[number, number]> = [[0, t - 273.15]];
  for (let s = 1; s <= minutes * 60; s++) {
    t -= (area * (h * (t - ta) + e * SIGMA * (Math.pow(t, 4) - Math.pow(ta, 4)))) / cap;
    if (s % 30 === 0) out.push([s / 60, t - 273.15]);
  }
  return out;
}

export function RadiationLab() {
  const [view, setView] = useState<"spectrum" | "race">("spectrum");
  const [ti, setTi] = useState(11);
  const [vacuum, setVacuum] = useState(false);
  const [minute, setMinute] = useState(60);
  const T = T_STEPS[ti];
  const peak = WIEN_B / T;
  const power = SIGMA * Math.pow(T, 4);
  const h = vacuum ? 0 : 8;
  const black = coolingCurve(0.95, h, 120);
  const silver = coolingCurve(0.05, h, 120);
  const at = (c: Array<[number, number]>) => c[Math.min(c.length - 1, minute * 2)][1];

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    if (view === "spectrum") {
      // wavelength axis from 0.1 to 100 µm, logarithmic; the curve is scaled to its own peak
      const f: P.Frame = { x: 100, y: 70, w: 760, h: 270, x0: 0.1, x1: 100, y0: 0, y1: 1.1, logX: true };
      ctx.fillStyle = D.alpha("#e6ecf3", 0.1);
      ctx.fillRect(P.px(f, 0.38), f.y, P.px(f, 0.75) - P.px(f, 0.38), f.h);
      D.label(ctx, "visible", (P.px(f, 0.38) + P.px(f, 0.75)) / 2, f.y + 12, { size: 12, color: D.COL.muted });
      P.axes(ctx, f, { xTicks: [0.1, 0.3, 1, 3, 10, 30, 100], yTicks: [0, 0.5, 1], xLabel: "wavelength in µm (logarithmic)", yLabel: "brightness (peak = 1)" });
      const top = planckLambda(peak, T);
      const pts: Array<[number, number]> = [];
      for (let i = 0; i <= 200; i++) {
        const l = 0.1 * Math.pow(1000, i / 200);
        pts.push([l, planckLambda(l * 1e-6, T) / top]);
      }
      P.line(ctx, f, pts, D.COL.accent, 3);
      P.vline(ctx, f, peak * 1e6, D.COL.amber);
      D.label(ctx, `${ctl("peak at")} ${fmtSig(peak * 1e6, 3)} µm`, clamp(P.px(f, peak * 1e6), 180, 780), f.y - 14, { size: 13, color: D.COL.amber, bold: true, maxW: 440 });
      D.label(ctx, `${T} K`, 820, 40, { size: 16, bold: true, mono: true, align: "right" });
    } else {
      const f: P.Frame = { x: 100, y: 70, w: 760, h: 270, x0: 0, x1: 120, y0: 20, y1: 95 };
      P.axes(ctx, f, { xTicks: [0, 20, 40, 60, 80, 100, 120], yTicks: [20, 40, 60, 80], xLabel: "time in minutes", yLabel: "temperature in °C" });
      P.line(ctx, f, black, D.COL.text, 3);
      P.line(ctx, f, silver, D.COL.sky, 3);
      P.vline(ctx, f, minute, D.COL.muted);
      P.mark(ctx, f, minute, at(black), D.COL.text, 5);
      P.mark(ctx, f, minute, at(silver), D.COL.sky, 5);
      P.hline(ctx, f, 20, D.COL.muted, "room");
      P.legend(ctx, 100, 40, [[D.COL.text, "matt black cup"], [D.COL.sky, "polished silver cup"]]);
    }
  };

  return (
    <>
      <LabCanvas
        regions={R_SPECTRUM}
        draw={draw}
        label={view === "spectrum" ? "The spectrum of a glowing body at the chosen temperature against wavelength, with the visible range shaded and the peak marked" : "Cooling curves of a black cup and a silver cup of hot water against time"}
      />
      <Controls>
        <Segmented label="View" options={[{ value: "spectrum", label: "Spectrum" }, { value: "race", label: "Cooling race" }]} value={view} onChange={setView} />
        {view === "spectrum" ? (
          <Slider label="Temperature of the body" min={0} max={T_STEPS.length - 1} step={1} value={ti} onChange={setTi} fmt={(i) => `${T_STEPS[i]} K`} />
        ) : (
          <>
            <Toggle label="Around the cups" value={vacuum} onChange={setVacuum} on="vacuum (no convection)" off="room air" />
            <Slider label="Read the curves at" min={0} max={120} step={5} value={minute} onChange={setMinute} fmt={(v) => `${v} min`} />
          </>
        )}
      </Controls>
      <Readouts>
        {view === "spectrum" ? (
          <>
            <Readout label="Peak wavelength (Wien)" value={`${fmtSig(peak * 1e6, 3)} µm`} tone="amber" />
            <Readout label="The peak lies in the" value={peak < 0.38e-6 ? "ultraviolet" : peak < 0.75e-6 ? "visible range" : "infrared"} />
            <Readout label="Radiated power per square metre (Stefan–Boltzmann)" value={power >= 1e6 ? `${fmtSig(power / 1e6, 3)} MW/m²` : power >= 1e3 ? `${fmtSig(power / 1e3, 3)} kW/m²` : `${fmtSig(power, 3)} W/m²`} />
          </>
        ) : (
          <>
            <Readout label="Black cup" value={`${fmtNum(at(black), 1)} °C`} />
            <Readout label="Silver cup" value={`${fmtNum(at(silver), 1)} °C`} tone="good" />
            <Readout label="Lead of the silver cup" value={`${fmtNum(at(silver) - at(black), 1)} K`} tone="amber" />
          </>
        )}
      </Readouts>
    </>
  );
}

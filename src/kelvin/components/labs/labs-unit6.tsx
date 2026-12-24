"use client";

import { useState } from "react";
import { Controls, Readout, Readouts, Segmented, Slider, Toggle, useTl } from "@/kelvin/components/controls";
import { LabCanvas, backdrop, type Region } from "@/kelvin/components/labs/common";
import { SIGMA, T0C, hawkingT, hawkingYears, magnus, peakNu, planckNu } from "@/kelvin/lib/thermo/props";
import { clamp, fmtNum, fmtPct, fmtSci, niceTicks } from "@/kelvin/lib/sim/helpers";
import { tl as ctl } from "@/kelvin/lib/labStrings";
import * as D from "@/kelvin/lib/sim/draw";
import * as P from "@/kelvin/lib/sim/plot";

const R_PARCEL: Region[] = [{ x: 90, y: 20, w: 760, h: 410, padL: 56, padR: 14, sy: 1 }];
const R_BODY: Region[] = [{ x: 60, y: 20, w: 780, h: 420 }];
const R_CHART: Region[] = [{ x: 90, y: 20, w: 760, h: 410, padL: 62, padR: 14, sy: 0.85 }];

/* =====================================================================
 * Lab 6.1 — A rising parcel of air. Dry adiabat up to the cloud base,
 * moist adiabat above it, against the temperature of the surrounding
 * air; the energy the updraft can draw on.
 * ===================================================================== */

const G = 9.81;
const CP = 1005;
const RD = 287;
const LV = 2.5e6;
const DZ = 50;
const Z_TOP = 12000;

interface Sounding {
  z: number[];
  parcel: number[];
  env: number[];
  base: number;
  top: number;
  cape: number;
  released: number;
}

/** Lift a parcel from the ground in 50 m steps (temperatures in K, pressure hydrostatic). */
function lift(t0C: number, rh: number, lapse: number): Sounding {
  const z: number[] = [];
  const parcel: number[] = [];
  const env: number[] = [];
  let T = t0C + T0C;
  let p = 1013;
  // mixing ratio of the parcel (kg of vapour per kg of dry air)
  let r = (0.622 * (rh / 100) * magnus(t0C)) / (p - (rh / 100) * magnus(t0C));
  const r0 = r;
  let base = -1;
  let top = -1;
  let cape = 0;
  let wasWarmer = false;
  for (let h = 0; h <= Z_TOP; h += DZ) {
    // the surroundings: a constant lapse rate up to 11 km, constant temperature above
    const Te = t0C + T0C - (lapse / 1000) * Math.min(h, 11000);
    z.push(h);
    parcel.push(T);
    env.push(Te);
    if (base >= 0 && T > Te) {
      cape += ((G * (T - Te)) / Te) * DZ;
      wasWarmer = true;
    } else if (base >= 0 && wasWarmer && top < 0) top = h;
    const es = magnus(T - T0C);
    const rs = (0.622 * es) / Math.max(1, p - es);
    let gamma = G / CP;
    if (r >= rs) {
      if (base < 0) base = h;
      r = rs;
      gamma = (G * (1 + (LV * rs) / (RD * T))) / (CP + (LV * LV * rs * 0.622) / (RD * T * T));
    }
    p *= Math.exp((-G * DZ) / (RD * Te));
    T -= gamma * DZ;
  }
  return { z, parcel, env, base, top, cape, released: LV * (r0 - r) };
}

export function ParcelLab() {
  const tl = useTl();
  const [t0, setT0] = useState(26);
  const [rh, setRh] = useState(60);
  const [lapse, setLapse] = useState(7);
  const [zKm, setZKm] = useState(3);
  const s = lift(t0, rh, lapse);
  const i = clamp(Math.round((zKm * 1000) / DZ), 0, s.z.length - 1);
  const dT = s.parcel[i] - s.env[i];
  const topT = s.top > 0 ? s.env[Math.round(s.top / DZ)] : NaN;

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const f: P.Frame = { x: 110, y: 40, w: 730, h: 320, x0: -80, x1: 40, y0: 0, y1: 12 };
    P.axes(ctx, f, { xTicks: [-80, -60, -40, -20, 0, 20, 40], yTicks: [0, 2, 4, 6, 8, 10, 12], xLabel: "temperature in °C", yLabel: "height in km" });
    // where the parcel is warmer than its surroundings
    ctx.fillStyle = D.alpha("#ff6b4a", 0.18);
    ctx.beginPath();
    let open = false;
    for (let k = 0; k < s.z.length; k++) {
      if (s.base >= 0 && s.z[k] >= s.base && s.parcel[k] > s.env[k]) {
        const y = P.py(f, s.z[k] / 1000);
        if (!open) {
          ctx.moveTo(P.px(f, s.env[k] - T0C), y);
          open = true;
        }
        ctx.lineTo(P.px(f, s.parcel[k] - T0C), y);
      }
    }
    if (open) {
      for (let k = s.z.length - 1; k >= 0; k--) if (s.z[k] >= s.base && s.parcel[k] > s.env[k]) ctx.lineTo(P.px(f, s.env[k] - T0C), P.py(f, s.z[k] / 1000));
      ctx.closePath();
      ctx.fill();
    }
    P.line(ctx, f, s.z.map((h, k): [number, number] => [Math.max(-80, s.env[k] - T0C), h / 1000]), D.COL.cold, 2.5);
    P.line(ctx, f, s.z.map((h, k): [number, number] => [Math.max(-80, s.parcel[k] - T0C), h / 1000]), D.COL.accent, 3);
    if (s.base >= 0) {
      P.hline(ctx, f, s.base / 1000, D.COL.muted);
      D.label(ctx, "cloud base", f.x + 8, P.py(f, s.base / 1000) - 10, { size: 12, color: D.COL.muted, align: "left", plate: "#0b1119" });
    }
    P.mark(ctx, f, Math.max(-80, s.parcel[i] - T0C), s.z[i] / 1000, D.COL.text, 7);
    P.legend(ctx, 120, 20, [[D.COL.accent, "rising parcel"], [D.COL.cold, "surrounding air"]]);
  };

  return (
    <>
      <LabCanvas regions={R_PARCEL} draw={draw} label="Temperature against height for a rising parcel of air and for the surrounding air, with the cloud base marked and the layer shaded where the parcel is warmer than its surroundings" />
      <Controls>
        <Slider label="Temperature at the ground" min={0} max={38} step={1} value={t0} onChange={setT0} fmt={(v) => `${v} °C`} />
        <Slider label="Relative humidity at the ground" min={20} max={100} step={5} value={rh} onChange={setRh} fmt={(v) => `${v} %`} />
        <Slider label="Surrounding air cools with height by" min={4} max={9.5} step={0.5} value={lapse} onChange={setLapse} fmt={(v) => `${fmtNum(v, 1)} K/km`} />
        <Slider label="Height of the parcel" min={0} max={12} step={0.25} value={zKm} onChange={setZKm} fmt={(v) => `${fmtNum(v, 2)} km`} />
      </Controls>
      <Readouts>
        <Readout label="Parcel / surroundings at this height" value={`${fmtNum(s.parcel[i] - T0C, 1)} °C / ${fmtNum(s.env[i] - T0C, 1)} °C`} />
        <Readout label="The parcel here" value={dT > 0.05 ? "is lighter: rises by itself" : dT < -0.05 ? "is heavier: sinks back" : "floats"} tone={dT > 0.05 ? "warn" : "good"} />
        <Readout label="Cloud base" value={s.base >= 0 ? `${fmtNum(s.base / 1000, 2)} km` : tl("no cloud below 12 km")} tone="amber" />
        <Readout label="Cloud top (parcel no longer warmer)" value={s.top > 0 ? `${fmtNum(s.top / 1000, 1)} km` : s.cape > 0 ? tl("above 12 km") : "–"} />
        <Readout label="Latent heat released on the way up" value={`${fmtNum(s.released / 1000, 1)} kJ/kg`} />
        <Readout label="Work available to the updraft" value={`${fmtNum(s.cape, 0)} J/kg`} />
        <Readout label="Carnot limit between ground and cloud top" value={isFinite(topT) ? fmtPct(1 - topT / (t0 + T0C)) : "–"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.2 — The heat balance of a human body: metabolic heat against
 * radiation, convection and evaporation, and the entropy it exports.
 * ===================================================================== */

const AREA = 1.8;
const SKIN = 33.5;
const ACTIVITY: Record<string, { power: number; work: number }> = {
  rest: { power: 100, work: 0 },
  walk: { power: 300, work: 40 },
  run: { power: 900, work: 180 },
};
const CLOTHES: Record<string, number> = { light: 0.05, indoor: 0.155, winter: 0.4 };

export function BodyHeatLab() {
  const [act, setAct] = useState<"rest" | "walk" | "run">("rest");
  const [air, setAir] = useState(22);
  const [wear, setWear] = useState<"light" | "indoor" | "winter">("indoor");
  const [wind, setWind] = useState(false);
  const a = ACTIVITY[act];
  const heatToShed = a.power - a.work;
  const Ta = air + T0C;
  const hr = 4 * 0.95 * SIGMA * Math.pow((Ta + SKIN + T0C) / 2, 3);
  const hc = wind ? 14 : 4;
  // skin → clothing → air: resistances in series, per square metre
  const dry = (AREA * (SKIN - air)) / (CLOTHES[wear] + 1 / (hr + hc));
  const rad = (dry * hr) / (hr + hc);
  const conv = (dry * hc) / (hr + hc);
  const breath = 0.1 * a.power;
  const evap = heatToShed - dry - breath;
  const sweat = Math.max(0, evap) / 2430 * 3600;
  const limit = wind ? 1100 : 600;
  const verdict = evap < -25 ? "losing heat too fast: cooling down" : evap > limit ? "cannot shed the heat: overheating" : evap > 60 ? "in balance, by sweating" : "in balance";
  const sOut = heatToShed / Ta;
  const sFood = heatToShed / (37 + T0C);

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    // on a phone the drawing is squeezed sideways only: the body gets wider and each caption sits above its arrow
    const ph = D.narrow() !== null;
    const bx = ph ? 330 : 360;
    const bw = ph ? 220 : 180;
    const cx = bx + bw / 2;
    // the body as a store at 37 °C
    ctx.fillStyle = D.alpha("#ff6b4a", 0.25);
    ctx.beginPath();
    ctx.roundRect(bx, 130, bw, 180, 28);
    ctx.fill();
    D.label(ctx, "body, 37 °C", cx, ph ? 196 : 205, { size: 15, bold: true });
    D.label(ctx, `${ctl("turns over")} ${a.power} W`, cx, ph ? 226 : 232, { size: 13, mono: true, maxW: bw - 10, grow: ph ? "down" : undefined });
    const k = act === "run" ? 0.05 : 0.14;
    const wide = (v: number) => clamp(Math.abs(v) * k, 2, 46);
    D.arrow(ctx, ph ? 80 : 180, 220, bx - 10, 220, D.COL.sun, wide(a.power), 14);
    D.label(ctx, "food", ph ? 190 : 230, 180, { size: 13, color: D.COL.sun });
    const outs: Array<[string, number, string, number]> = [
      ["radiation", rad, D.COL.hot, 110],
      ["moving air", conv, D.COL.cold, 180],
      ["evaporation", Math.max(0, evap), D.COL.s1, 250],
      ["breath", breath, D.COL.s3, 320],
    ];
    for (const [name, v, c, y] of outs) {
      const x0 = bx + bw + 10;
      const x1 = ph ? 740 : 700;
      const ay = ph ? y + 16 : y;
      if (Math.abs(v) >= 1) D.arrow(ctx, v >= 0 ? x0 : x1, ay, v >= 0 ? x1 : x0, ay, c, ph ? Math.min(wide(v), 16) : wide(v), 12);
      if (ph) D.label(ctx, `${ctl(name)}: ${fmtNum(v, 0)} W`, 836, y - 8, { size: 13, color: c, mono: true, align: "right" });
      else D.label(ctx, `${ctl(name)}: ${fmtNum(v, 0)} W`, 790, y, { size: 13, color: c, mono: true, maxW: 160 });
    }
    if (a.work > 0) {
      D.arrow(ctx, cx, 320, cx, ph ? 376 : 390, D.COL.good, wide(a.work), 12);
      D.label(ctx, `${ctl("work")}: ${a.work} W`, ph ? 200 : 540, ph ? 356 : 380, { size: 13, color: D.COL.good, mono: true });
    }
    D.label(ctx, `${ctl("air")}: ${air} °C`, 450, 60, { size: 15, bold: true, mono: true, color: D.COL.cold });
    D.label(ctx, "a simple balance for an adult; real bodies also adjust skin temperature and blood flow", 450, ph ? 398 : 420, { size: 11.5, color: D.COL.muted, maxW: 760, grow: ph ? "down" : undefined });
  };

  return (
    <>
      <LabCanvas regions={R_BODY} draw={draw} label="A body at 37 degrees with an arrow for the energy from food coming in and arrows for radiation, moving air, evaporation, breath and work going out, their widths in proportion to the power" />
      <Controls>
        <Segmented label="Activity" options={[{ value: "rest", label: "resting" }, { value: "walk", label: "walking briskly" }, { value: "run", label: "running hard" }]} value={act} onChange={setAct} />
        <Slider label="Air temperature" min={-15} max={45} step={1} value={air} onChange={setAir} fmt={(v) => `${v} °C`} />
        <Segmented label="Clothing" options={[{ value: "light", label: "shorts and shirt" }, { value: "indoor", label: "indoor clothes" }, { value: "winter", label: "winter clothes" }]} value={wear} onChange={setWear} />
        <Toggle label="Wind" value={wind} onChange={setWind} />
      </Controls>
      <Readouts>
        <Readout label="Heat to get rid of" value={`${fmtNum(heatToShed, 0)} W`} tone="amber" />
        <Readout label="Leaves without sweating (radiation, air, breath)" value={`${fmtNum(dry + breath, 0)} W`} />
        <Readout label="Left for evaporation" value={`${fmtNum(evap, 0)} W`} tone={evap < -25 || evap > limit ? "warn" : undefined} />
        <Readout label="Sweat that must evaporate" value={`${fmtNum(sweat, 0)} g/h`} />
        <Readout label="Verdict" value={verdict} tone={evap < -25 || evap > limit ? "warn" : "good"} />
        <Readout label="Entropy handed to the surroundings" value={`${fmtNum(sOut, 2)} W/K`} />
        <Readout label="of which created by the heat falling from 37 °C to the air" value={`${fmtNum(sOut - sFood, 3)} W/K`} />
        <Readout label="Food energy per day at this rate" value={`${fmtNum((a.power * 86400) / 1e6, 1)} MJ`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.3 — The coldest light and the coldest objects: a Planck curve
 * fitted to the spectrum of the cosmic background, and the Hawking
 * temperature of a black hole against it.
 * ===================================================================== */

const T_CMB = 2.725;
/** Stylised points on the measured spectrum: the Planck curve of 2.725 K at these frequencies in GHz. */
const NU_POINTS = [60, 90, 120, 150, 180, 210, 250, 300, 360, 420, 500, 600];
const M_SUN = 1.989e30;
const M_EARTH = 5.972e24;
const M_MOON = 7.35e22;

const HOLES: Array<{ label: string; lg: number }> = [
  { label: "Mass of the Moon", lg: Math.log10(M_MOON / M_SUN) },
  { label: "Mass of the Earth", lg: Math.log10(M_EARTH / M_SUN) },
  { label: "10 Suns (a dead star)", lg: 1 },
  { label: "4 million Suns (centre of the Milky Way)", lg: Math.log10(4e6) },
];

export function CmbLab() {
  const tl = useTl();
  const [view, setView] = useState<"sky" | "hole">("sky");
  const [t, setT] = useState(T_CMB);
  const [lg, setLg] = useState(1);
  const solar = Math.pow(10, lg);
  const th = hawkingT(solar);
  const years = hawkingYears(solar);
  const peak = planckNu(peakNu(T_CMB), T_CMB);
  const miss = Math.sqrt(NU_POINTS.reduce((a, nu) => a + Math.pow((planckNu(nu * 1e9, t) - planckNu(nu * 1e9, T_CMB)) / peak, 2), 0) / NU_POINTS.length);

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    if (view === "sky") {
      const f: P.Frame = { x: 110, y: 50, w: 730, h: 300, x0: 0, x1: 650, y0: 0, y1: 1.9 };
      P.axes(ctx, f, { xTicks: [0, 100, 200, 300, 400, 500, 600], yTicks: [0, 0.5, 1, 1.5], xLabel: "frequency in GHz", yLabel: "brightness (measured peak = 1)" });
      P.curveOf(ctx, f, (nu) => Math.min(1.9, planckNu(Math.max(nu, 1) * 1e9, t) / peak), D.COL.accent, 2.5);
      for (const nu of NU_POINTS) P.mark(ctx, f, nu, planckNu(nu * 1e9, T_CMB) / peak, D.COL.text, 4.5);
      P.legend(ctx, 120, 26, [[D.COL.text, "measured sky (stylised points)"], [D.COL.accent, "black body at your temperature"]]);
    } else {
      const f: P.Frame = { x: 110, y: 50, w: 730, h: 300, x0: 1e-9, x1: 1e10, y0: 1e-18, y1: 100, logX: true, logY: true };
      P.axes(ctx, f, {
        xTicks: [1e-8, 1e-4, 1, 1e4, 1e8],
        yTicks: [1e-16, 1e-12, 1e-8, 1e-4, 1],
        fmtX: (v) => fmtSci(v, 1).replace("1 × ", ""),
        fmtY: (v) => fmtSci(v, 1).replace("1 × ", ""),
        xLabel: "mass of the black hole in solar masses",
        yLabel: "temperature in K",
      });
      P.line(ctx, f, [[1e-9, Math.min(100, hawkingT(1e-9))], [1e10, hawkingT(1e10)]], D.COL.accent, 2.5);
      P.hline(ctx, f, T_CMB, D.COL.cold, "the sky today: 2.725 K");
      P.mark(ctx, f, solar, clamp(th, 1e-18, 100), D.COL.text, 7);
      D.label(ctx, "hotter than the sky: shrinks", f.x + 140, f.y - 14, { size: 12, color: D.COL.hot, maxW: 440 });
      D.label(ctx, "colder than the sky: takes in more than it gives off", P.px(f, 1e-3), P.py(f, 1e-14), { size: 12, color: D.COL.cold, maxW: 380 });
    }
  };

  return (
    <>
      <LabCanvas regions={R_CHART} draw={draw} label="Either the spectrum of the cosmic background radiation with a black-body curve to fit to it, or the temperature of a black hole against its mass with the temperature of today's sky as a line" />
      <Controls>
        <Segmented label="View" options={[{ value: "sky", label: "The oldest light" }, { value: "hole", label: "Black holes" }]} value={view} onChange={setView} />
        {view === "sky" ? (
          <Slider label="Temperature of the black body" min={2} max={3.5} step={0.005} value={t} onChange={setT} fmt={(v) => `${fmtNum(v, 3)} K`} />
        ) : (
          <>
            <Slider label="Mass (powers of ten of the Sun’s mass)" min={-8} max={10} step={0.1} value={Math.round(lg * 10) / 10} onChange={setLg} fmt={(v) => `10^${fmtNum(v, 1)}`} />
            <Segmented label="Examples" options={HOLES.map((h) => ({ value: String(h.lg), label: h.label }))} value={String(lg)} onChange={(v) => setLg(Number(v))} />
          </>
        )}
      </Controls>
      <Readouts>
        {view === "sky" ? (
          <>
            <Readout label="Your temperature" value={`${fmtNum(t, 3)} K`} tone="amber" />
            <Readout label="Mean distance of the curve from the points" value={fmtPct(miss, 1)} tone={miss < 0.004 ? "good" : undefined} />
            <Readout label="Peak of your curve" value={`${fmtNum(peakNu(t) / 1e9, 0)} GHz`} />
            <Readout label="Radiated power of such a body" value={`${fmtNum(SIGMA * Math.pow(t, 4) * 1e6, 2)} µW/m²`} />
          </>
        ) : (
          <>
            <Readout label="Mass" value={`${fmtSci(solar * M_SUN, 2)} kg`} />
            <Readout label="Hawking temperature" value={`${fmtSci(th, 2)} K`} tone="amber" />
            <Readout label="Compared with the sky at 2.725 K" value={th > T_CMB ? "hotter: loses mass" : "colder: gains mass"} tone={th > T_CMB ? "warn" : undefined} />
            <Readout label="Time to evaporate in an empty, cold universe" value={`${fmtSci(years, 1)} ${tl("years")}`} />
            <Readout label="Entropy, in units of k" value={fmtSci(1.05e77 * solar * solar, 1)} />
          </>
        )}
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.4 — The workbench of the home heat study: a cooling curve
 * entered by hand, fitted with Newton's law of cooling.
 * ===================================================================== */

const TIMES = [0, 5, 10, 20, 30];

export function HeatStudyLab() {
  const tl = useTl();
  const [room, setRoom] = useState(21);
  const [temps, setTemps] = useState([50, 45.4, 42, 35.7, 31.8]);
  const [grams, setGrams] = useState(250);
  // straight line through ln(T − T_room) against time, by least squares
  const pts = TIMES.map((m, i) => ({ m, d: temps[i] - room })).filter((q) => q.d > 0.3);
  let tau = NaN;
  let d0 = NaN;
  if (pts.length >= 3) {
    const n = pts.length;
    const sx = pts.reduce((a, q) => a + q.m, 0);
    const sy = pts.reduce((a, q) => a + Math.log(q.d), 0);
    const sxx = pts.reduce((a, q) => a + q.m * q.m, 0);
    const sxy = pts.reduce((a, q) => a + q.m * Math.log(q.d), 0);
    const slope = (n * sxy - sx * sy) / (n * sxx - sx * sx);
    if (slope < -1e-4) {
      tau = -1 / slope;
      d0 = Math.exp((sy - slope * sx) / n);
    }
  }
  const model = (m: number) => room + d0 * Math.exp(-m / tau);
  const worst = isFinite(tau) ? Math.max(...pts.map((q) => Math.abs(room + q.d - model(q.m)))) : NaN;
  const lossW = isFinite(tau) ? ((grams / 1000) * 4180 * d0) / (tau * 60) : NaN;
  const set = (i: number, v: number) => setTemps(temps.map((x, k) => (k === i ? v : x)));

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const hi = Math.max(room + 10, ...temps) + 4;
    const lo = Math.min(room, ...temps) - 4;
    const f: P.Frame = { x: 110, y: 50, w: 730, h: 300, x0: 0, x1: 60, y0: lo, y1: hi };
    P.axes(ctx, f, { xTicks: [0, 10, 20, 30, 40, 50, 60], yTicks: niceTicks(lo, hi, 6), xLabel: "time in minutes", yLabel: "temperature in °C" });
    P.hline(ctx, f, room, D.COL.cold, "room");
    if (isFinite(tau)) P.curveOf(ctx, f, model, D.COL.accent, 2.5);
    TIMES.forEach((m, i) => P.mark(ctx, f, m, temps[i], D.COL.text, 6));
    P.legend(ctx, 120, 26, [[D.COL.text, "your readings"], [D.COL.accent, "fitted cooling law"]]);
    D.label(ctx, "the example values are invented: replace them with your own", 834, 70, { size: 12, color: D.COL.muted, align: "right", maxW: 460 });
  };

  return (
    <>
      <LabCanvas regions={R_CHART} draw={draw} label="Five temperature readings of a cooling cup against time, the room temperature as a line, and the fitted exponential cooling curve continued to sixty minutes" />
      <Controls>
        <Slider label="Room temperature" min={10} max={30} step={0.5} value={room} onChange={setRoom} fmt={(v) => `${fmtNum(v, 1)} °C`} />
        {TIMES.map((m, i) => (
          <Slider key={m} label={`${tl("Reading after")} ${m} min`} min={10} max={55} step={0.1} value={temps[i]} onChange={(v) => set(i, v)} fmt={(v) => `${fmtNum(v, 1)} °C`} />
        ))}
        <Slider label="Water in the cup" min={100} max={500} step={10} value={grams} onChange={setGrams} fmt={(v) => `${v} g`} />
      </Controls>
      <Readouts>
        <Readout label="Time constant of the cup" value={isFinite(tau) ? `${fmtNum(tau, 1)} min` : tl("no cooling law fits")} tone="amber" />
        <Readout label="The lead over the room halves every" value={isFinite(tau) ? `${fmtNum(tau * Math.LN2, 1)} min` : "–"} />
        <Readout label="Largest gap between a reading and the curve" value={isFinite(worst) ? `${fmtNum(worst, 2)} K` : "–"} tone={worst < 0.6 ? "good" : "warn"} />
        <Readout label="Predicted after 60 minutes" value={isFinite(tau) ? `${fmtNum(model(60), 1)} °C` : "–"} />
        <Readout label="Heat loss at the start" value={isFinite(lossW) ? `${fmtNum(lossW, 1)} W` : "–"} />
        <Readout label="Loss per kelvin of lead" value={isFinite(lossW) ? `${fmtNum(lossW / d0, 2)} W/K` : "–"} />
      </Readouts>
    </>
  );
}

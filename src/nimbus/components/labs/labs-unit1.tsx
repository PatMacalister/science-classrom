"use client";

import { useRef, useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Controls, Readout, Readouts, Segmented, Slider, useTl } from "@/nimbus/components/controls";
import { clamp, rng } from "@/nimbus/lib/sim/helpers";
import * as D from "@/nimbus/lib/sim/draw";

/** Magnus formula over water: saturation vapour pressure in hPa at T in °C. */
export function satVap(T: number): number {
  return 6.112 * Math.exp((17.62 * T) / (243.12 + T));
}

/** Dew point (°C) for a vapour pressure e in hPa (inverse Magnus). */
export function dewPoint(e: number): number {
  const g = Math.log(Math.max(e, 1e-4) / 6.112);
  return (243.12 * g) / (17.62 - g);
}

/* =====================================================================
 * Lab 1.1 — An air sample on the temperature–vapour-pressure chart, with
 * the saturation curve, the dew point read horizontally, and a jar that
 * mists when the sample saturates.
 * ===================================================================== */

const T_MIN = -10;
const T_MAX = 40;
const E_MAX = 75;
const HX0 = 70;
const HX1 = 560;
const HY0 = 40;
const HY1 = 380;
const hx = (T: number) => HX0 + ((T - T_MIN) / (T_MAX - T_MIN)) * (HX1 - HX0);
const hy = (e: number) => HY1 - (e / E_MAX) * (HY1 - HY0);
const hT = (x: number) => T_MIN + ((x - HX0) / (HX1 - HX0)) * (T_MAX - T_MIN);
const hE = (y: number) => ((HY1 - y) / (HY1 - HY0)) * E_MAX;

function feelOf(td: number): string {
  if (td < 10) return "dry";
  if (td < 16) return "comfortable";
  if (td < 20) return "muggy";
  return "oppressive";
}

export function HumidityLab() {
  const tl = useTl();
  const [T, setT] = useState(20);
  const [e, setE] = useState(satVap(20) * 0.5);
  const [condensed, setCondensed] = useState(0);
  const dragging = useRef(false);

  const es = satVap(T);
  const rh = clamp((e / es) * 100, 0, 100);
  const td = dewPoint(e);
  const absH = ((e * 100) / (461.5 * (T + 273.15))) * 1000;
  const saturated = rh > 99.5;

  /** Move the sample; anything above the curve condenses out. */
  const moveTo = (T2: number, e2: number) => {
    const t = clamp(Math.round(T2 * 10) / 10, T_MIN, T_MAX);
    const cap = satVap(t);
    const want = clamp(e2, 0.3, E_MAX);
    if (want > cap) {
      const lostGm3 = (((want - cap) * 100) / (461.5 * (t + 273.15))) * 1000;
      setCondensed(condensed + lostGm3);
      setE(cap);
    } else {
      setE(want);
    }
    setT(t);
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 575, 420);
    D.label(ctx, "vapour pressure against temperature", 300, 24, { size: 11, color: D.COL.muted, maxW: 520 });

    // forbidden zone above the curve
    const curve: Array<[number, number]> = [];
    for (let t = T_MIN; t <= T_MAX; t += 0.5) curve.push([hx(t), hy(Math.min(satVap(t), E_MAX))]);
    D.poly(ctx, [[HX0, HY0], ...curve.filter(([, y]) => y >= HY0), [HX1, HY0]], "rgba(242,109,109,0.07)");
    D.axes(ctx, HX0, HY0, HX1 - HX0, HY1 - HY0, "temperature (°C)", "vapour pressure (hPa)");
    for (let t = -10; t <= 40; t += 10) D.label(ctx, `${t}`, hx(t), HY1 + 9, { size: 9, color: D.COL.muted, mono: true });
    for (let v = 0; v <= 70; v += 10) D.label(ctx, `${v}`, HX0 - 6, hy(v), { size: 9, color: D.COL.muted, align: "right", mono: true });
    D.curve(ctx, curve, D.COL.sky, 2.5);
    D.label(ctx, "saturation (100 %)", hx(31), hy(satVap(31)) - 14, { size: 10, color: D.COL.sky, align: "right" });
    D.label(ctx, "would condense", hx(5), hy(45), { size: 10, color: D.COL.bad });
    D.label(ctx, "unsaturated", hx(30), hy(8), { size: 10, color: D.COL.muted });
    // 50 % curve for orientation
    const half: Array<[number, number]> = [];
    for (let t = T_MIN; t <= T_MAX; t += 1) half.push([hx(t), hy(satVap(t) * 0.5)]);
    D.dashed(ctx, half, "rgba(76,201,240,0.35)", 1, [3, 4]);
    D.label(ctx, "50 %", hx(39), hy(satVap(39) * 0.5) - 9, { size: 9, color: D.COL.sky });

    // dew point: horizontal to the curve
    const sx = hx(T);
    const sy = hy(e);
    if (!saturated) {
      D.dashed(ctx, [[sx, sy], [hx(td) + 6, sy]], D.COL.cold, 1.5);
      D.arrow(ctx, hx(td) + 14, sy, hx(td) + 3, sy, D.COL.cold, 1.5, 6);
      D.wire(ctx, [[hx(td), sy - 6], [hx(td), HY1]], "rgba(90,169,240,0.4)", 1);
      D.label(ctx, `${tl("dew point")} ${td.toFixed(1)} °C`, hx(td) - 4, sy - 14, { size: 10, color: D.COL.cold, align: "right", maxW: 200 });
      // room left: vertical to the curve
      D.dashed(ctx, [[sx, sy], [sx, hy(Math.min(es, E_MAX))]], "rgba(253,224,71,0.45)", 1, [2, 3]);
    }
    D.glow(ctx, sx, sy, 18, D.COL.accent, 0.5);
    D.dot(ctx, sx, sy, 7, D.COL.accent);
    D.label(ctx, "sample", sx + 10, sy + 14, { size: 10, color: D.COL.accent, align: "left" });

    /* ---- the jar ---- */
    D.panel(ctx, 595, 10, 295, 420);
    const jx = 660;
    const jy = 70;
    const jw = 170;
    const jh = 190;
    const fog = clamp((rh - 92) / 8, 0, 1);
    ctx.fillStyle = `rgba(230,236,243,${0.05 + 0.5 * fog})`;
    ctx.beginPath();
    ctx.roundRect(jx, jy, jw, jh, 14);
    ctx.fill();
    ctx.strokeStyle = "rgba(200,240,255,0.7)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#33445e";
    ctx.fillRect(jx + 20, jy - 14, jw - 40, 14);
    // vapour molecules, number scaling with absolute humidity
    const r = rng(5);
    const n = Math.round(absH * 4);
    for (let i = 0; i < 160; i++) {
      const x = jx + 8 + r() * (jw - 16);
      const y = jy + 8 + r() * (jh - 16);
      if (i < n) D.dot(ctx, x, y, 2, D.COL.sky);
    }
    // droplets on the glass when saturated
    if (saturated || condensed > 0.05) {
      const r2 = rng(9);
      const drops = Math.min(60, 8 + Math.round(condensed * 6));
      for (let i = 0; i < drops; i++) {
        const side = r2() < 0.5 ? jx + 4 + r2() * 10 : jx + jw - 14 + r2() * 10;
        D.dot(ctx, side, jy + 20 + r2() * (jh - 30), 2 + r2() * 2.5, "rgba(200,240,255,0.85)");
      }
    }
    D.label(ctx, `${rh.toFixed(0)} %`, jx + jw / 2, jy + jh / 2, { size: 30, bold: true, color: saturated ? D.COL.sky : D.COL.text });
    D.label(ctx, "relative humidity", jx + jw / 2, jy + jh / 2 + 26, { size: 11, color: D.COL.muted, maxW: jw - 10 });
    D.label(ctx, saturated ? "saturated — water condenses" : "each dot ≈ ¼ g of vapour per m³", jx + jw / 2, jy + jh + 18, { size: 10, color: saturated ? D.COL.sky : D.COL.muted, maxW: 270 });
    D.meter(ctx, 615, 300, 125, "dew point", `${td.toFixed(1)} °C`, D.COL.cold);
    D.meter(ctx, 750, 300, 125, "spread T − Td", `${(T - td).toFixed(1)} °C`, D.COL.accent);
    D.meter(ctx, 615, 350, 125, "water per m³", `${absH.toFixed(1)} g`, D.COL.sky);
    D.meter(ctx, 750, 350, 125, "condensed so far", `${condensed.toFixed(1)} g/m³`, D.COL.muted);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onPointerDown={(p) => {
          if (p.x < 585) {
            dragging.current = true;
            moveTo(hT(p.x), hE(p.y));
          }
        }}
        onPointerMove={(p) => {
          if (dragging.current) moveTo(hT(p.x), hE(p.y));
        }}
        onPointerUp={() => (dragging.current = false)}
        label="An air sample plotted by temperature and vapour pressure under the saturation curve, with its dew point and a jar that mists over at saturation"
      />
      <Controls>
        <Slider label="Temperature" min={T_MIN} max={T_MAX} step={0.5} value={T} onChange={(v) => moveTo(v, e)} fmt={(v) => `${v.toFixed(1)} °C`} />
        <Slider label="Water vapour" min={0.5} max={60} step={0.1} value={e} onChange={(v) => moveTo(T, v)} fmt={(v) => `${v.toFixed(1)} hPa`} />
        <Segmented
          label="Start from"
          options={[
            { value: "a", label: "20 °C, 50 %" },
            { value: "b", label: "0 °C, 100 %" },
            { value: "c", label: "30 °C, 30 %" },
            { value: "d", label: "10 °C, 80 %" },
          ]}
          value=""
          onChange={(v) => {
            const starts: Record<string, number[]> = { a: [20, 0.5], b: [0, 1], c: [30, 0.3], d: [10, 0.8] };
            const p = starts[v] ?? [20, 0.5];
            setT(p[0]);
            setE(satVap(p[0]) * p[1]);
            setCondensed(0);
          }}
        />
      </Controls>
      <Readouts>
        <Readout label="Temperature" value={`${T.toFixed(1)} °C`} />
        <Readout label="Relative humidity" value={`${rh.toFixed(0)} %`} tone="amber" />
        <Readout label="Dew point" value={`${td.toFixed(1)} °C`} tone="good" />
        <Readout label="Water vapour" value={`${absH.toFixed(1)} g/m³`} />
        <Readout label="Saturation at this temperature" value={`${satVap(T).toFixed(1)} hPa`} />
        <Readout label="Feels" value={saturated ? "saturated" : feelOf(td)} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.2 — Lift a parcel: dry-adiabatic cooling, the dew point falling
 * with pressure, the lifting condensation level, then a saturated ascent
 * integrated from the moist-adiabatic lapse rate.
 * ===================================================================== */

const KM_TOP = 4;
const SY0 = 400;
const SY1 = 40;
const sy = (km: number) => SY0 - (km / KM_TOP) * (SY0 - SY1);
const skm = (y: number) => ((SY0 - clamp(y, SY1, SY0)) / (SY0 - SY1)) * KM_TOP;
const SUMMIT = 2.6;

/** Moist adiabatic lapse rate (°C per km) at temperature T (°C) and pressure p (hPa). */
function moistLapse(T: number, p: number): number {
  const Tk = T + 273.15;
  const es = satVap(T);
  const r = (0.622 * es) / (p - es);
  const L = 2.5e6;
  const Rd = 287;
  const cp = 1004;
  return (9.81 * (1 + (L * r) / (Rd * Tk))) / (cp + (L * L * r * 0.622) / (Rd * Tk * Tk)) * 1000;
}

interface ParcelPath {
  lcl: number;
  pts: Array<[number, number, number]>; // km, T, Td
}

function parcelPath(T0: number, Td0: number): ParcelPath {
  const e0 = satVap(Td0);
  const pts: Array<[number, number, number]> = [];
  let lcl = NaN;
  let T = T0;
  for (let i = 0; i <= 400; i++) {
    const z = (i / 400) * KM_TOP;
    const p = 1013 * Math.exp(-z / 8);
    if (isNaN(lcl)) {
      T = T0 - 9.8 * z;
      const td = dewPoint((e0 * p) / 1013);
      if (td >= T) {
        lcl = z;
        T = td;
      }
      pts.push([z, T, Math.min(td, T)]);
    } else {
      const zp = pts[pts.length - 1][0];
      T -= moistLapse(T, p) * (z - zp);
      pts.push([z, T, T]);
    }
  }
  return { lcl: isNaN(lcl) ? Infinity : lcl, pts };
}

export function CloudBaseLab() {
  const tl = useTl();
  const [T0, setT0] = useState(22);
  const [Td0, setTd0] = useState(14);
  const [z, setZ] = useState(0.5);
  const [mode, setMode] = useState<"plain" | "mountain">("plain");
  const dragging = useRef(false);

  const td0 = Math.min(Td0, T0);
  const path = parcelPath(T0, td0);
  const idx = Math.round((z / KM_TOP) * 400);
  const [, Tz, Tdz] = path.pts[clamp(idx, 0, 400)];
  const dryT = T0 - 9.8 * z;
  const rule = 0.125 * (T0 - td0);
  const inCloud = z >= path.lcl;
  const zMax = mode === "mountain" ? SUMMIT : KM_TOP;

  const draw = (ctx: CanvasRenderingContext2D, _dt: number, t: number) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);

    /* ---- the scene ---- */
    const g = ctx.createLinearGradient(0, SY1, 0, SY0);
    g.addColorStop(0, "#10284d");
    g.addColorStop(1, "#3a74b5");
    ctx.fillStyle = g;
    ctx.fillRect(10, 10, 520, SY0 - 10);
    for (let k = 0; k <= KM_TOP; k++) {
      D.wire(ctx, [[10, sy(k)], [18, sy(k)]], D.COL.text, 1);
      D.label(ctx, `${k} km`, 22, sy(k), { size: 9, color: D.COL.text, align: "left", mono: true });
    }
    // parcel horizontal position: straight up over the plain, along the slope on the mountain
    const slopeX = (km: number) => 120 + (km / SUMMIT) * 260;
    const px = mode === "mountain" ? slopeX(Math.min(z, SUMMIT)) : 270;
    const ppy = sy(z);
    if (mode === "mountain") {
      D.poly(ctx, [[60, SY0], [120, SY0], [380, sy(SUMMIT)], [520, SY0 - 40], [530, SY0]], "#3d4b33", "#56684a");
      D.label(ctx, "wind →", 70, SY0 - 30, { size: 11, color: D.COL.text, align: "left" });
    }
    ctx.fillStyle = D.COL.ground;
    ctx.fillRect(10, SY0, 520, 30);
    // the rule's prediction and the real condensation level
    D.dashed(ctx, [[30, sy(rule)], [520, sy(rule)]], "rgba(253,224,71,0.7)", 1.2);
    D.label(ctx, `${tl("125 m rule")}: ${(rule * 1000).toFixed(0)} m`, 515, sy(rule) - 9, { size: 10, color: D.COL.accent, align: "right", maxW: 260 });
    // cloud: from the condensation level up to the parcel (or a cap on the slope)
    if (inCloud && isFinite(path.lcl)) {
      const top = sy(z);
      const base = sy(path.lcl);
      ctx.save();
      for (let i = 0; i < 18; i++) {
        const fy = base - ((base - top) * i) / 17;
        const w = 46 + 10 * Math.sin(i * 1.7 + t * 0.6);
        const cxp = mode === "mountain" ? slopeX(Math.min(path.lcl + ((z - path.lcl) * i) / 17, SUMMIT)) + 20 : px;
        D.glow(ctx, cxp, fy, w, "rgba(230,236,243,0.9)", 0.75);
      }
      ctx.fillStyle = "rgba(230,236,243,0.85)";
      ctx.fillRect((mode === "mountain" ? slopeX(path.lcl) : px) - 50, base - 2, 100, 4);
      ctx.restore();
      D.label(ctx, `${tl("cloud base")} ${(path.lcl * 1000).toFixed(0)} m`, 40, base + 12, { size: 10, color: D.COL.cloud, align: "left", bold: true, maxW: 230 });
    }
    // the parcel
    D.dot(ctx, px, ppy, 13, inCloud ? "rgba(230,236,243,0.95)" : "rgba(253,224,71,0.35)");
    D.ring(ctx, px, ppy, 13, D.COL.accent, 2);
    D.label(ctx, `${Tz.toFixed(1)} °C`, px + 20, ppy - 6, { size: 11, color: D.COL.text, align: "left", mono: true, bold: true });
    D.label(ctx, `${tl("Td")} ${Tdz.toFixed(1)} °C`, px + 20, ppy + 9, { size: 10, color: D.COL.cold, align: "left", mono: true });
    if (!dragging.current) D.label(ctx, "drag the parcel up", px, ppy + 26, { size: 9, color: D.COL.text });

    /* ---- temperature–height chart ---- */
    D.panel(ctx, 545, 10, 345, 420);
    D.label(ctx, "parcel temperature and dew point", 717, 24, { size: 11, color: D.COL.muted, maxW: 330 });
    const cx0 = 590;
    const cw = 280;
    const tMin = -30;
    const tMax = 40;
    const X = (c: number) => cx0 + ((c - tMin) / (tMax - tMin)) * cw;
    D.axes(ctx, cx0, SY1, cw, SY0 - SY1, "°C", "km");
    for (const c of [-20, 0, 20, 40]) D.label(ctx, `${c}`, X(c), SY0 + 9, { size: 9, color: D.COL.muted, mono: true });
    for (let k = 0; k <= KM_TOP; k++) D.label(ctx, `${k}`, cx0 - 6, sy(k), { size: 9, color: D.COL.muted, align: "right", mono: true });
    D.dashed(ctx, [[X(0), SY1], [X(0), SY0]], "rgba(143,160,179,0.3)", 1, [2, 4]);
    // the dry adiabat continued, for comparison
    D.dashed(ctx, [[X(T0), SY0], [X(T0 - 9.8 * KM_TOP), SY1]], "rgba(242,109,109,0.3)", 1, [4, 4]);
    D.label(ctx, "dry 9.8 °C/km", X(T0 - 9.8 * 3.6) + 4, sy(3.6), { size: 9, color: "rgba(242,109,109,0.8)", align: "left" });
    const upto = path.pts.filter(([k]) => k <= z + 1e-6);
    D.curve(ctx, upto.map(([k, T]) => [X(T), sy(k)]), D.COL.warm, 2.5);
    D.curve(ctx, upto.filter(([k]) => k <= path.lcl).map(([k, , td]) => [X(td), sy(k)]), D.COL.cold, 2.5);
    if (isFinite(path.lcl) && path.lcl <= KM_TOP) {
      D.dashed(ctx, [[cx0, sy(path.lcl)], [cx0 + cw, sy(path.lcl)]], "rgba(230,236,243,0.6)", 1);
      D.label(ctx, "condensation level", cx0 + cw - 2, sy(path.lcl) - 8, { size: 9, color: D.COL.cloud, align: "right" });
    }
    D.dot(ctx, X(Tz), ppy, 4.5, D.COL.warm);
    D.dot(ctx, X(Tdz), ppy, 4.5, D.COL.cold);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onPointerDown={(p) => {
          if (p.x < 535) {
            dragging.current = true;
            setZ(Math.round(Math.min(skm(p.y), zMax) * 100) / 100);
          }
        }}
        onPointerMove={(p) => {
          if (dragging.current) setZ(Math.round(Math.min(skm(p.y), zMax) * 100) / 100);
        }}
        onPointerUp={() => (dragging.current = false)}
        label="A parcel of air lifted from the ground, its temperature and dew point converging until a cloud forms at the condensation level, with a temperature-height chart"
      />
      <Controls>
        <Slider label="Ground temperature" min={5} max={35} step={0.5} value={T0} onChange={setT0} fmt={(v) => `${v.toFixed(1)} °C`} />
        <Slider label="Ground dew point" min={-5} max={30} step={0.5} value={Td0} onChange={(v) => setTd0(Math.min(v, T0))} fmt={(v) => `${Math.min(v, T0).toFixed(1)} °C`} />
        <Slider label="Parcel height" min={0} max={zMax} step={0.01} value={Math.min(z, zMax)} onChange={setZ} fmt={(v) => `${(v * 1000).toFixed(0)} m`} />
        <Segmented
          label="Lifted by"
          options={[
            { value: "plain", label: "a thermal" },
            { value: "mountain", label: "a mountain" },
          ]}
          value={mode}
          onChange={(v) => {
            setMode(v);
            if (v === "mountain") setZ(Math.min(z, SUMMIT));
          }}
        />
      </Controls>
      <Readouts>
        <Readout label="Parcel temperature" value={`${Tz.toFixed(1)} °C`} />
        <Readout label="Parcel dew point" value={`${Tdz.toFixed(1)} °C`} />
        <Readout label="Predicted base (125 m × spread)" value={`${(rule * 1000).toFixed(0)} m`} tone="amber" />
        <Readout label="Actual condensation level" value={isFinite(path.lcl) && path.lcl <= KM_TOP ? `${(path.lcl * 1000).toFixed(0)} m` : "above 4 km"} tone="good" />
        <Readout label="In cloud?" value={inCloud ? "yes" : "not yet"} />
        <Readout label="Warmer than a dry parcel by" value={`${Math.max(0, Tz - dryT).toFixed(1)} °C`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.3 — Precipitation type: snow falls from 3 km through a temperature
 * profile you shape; melting in warm layers and refreezing in cold ones
 * decide what lands.
 * ===================================================================== */

const LEVELS = [0, 500, 1000, 1500, 2000, 2500, 3000];
const PRESETS: Record<string, number[]> = {
  snow: [-2, -3, -4, -5, -6, -7, -8],
  rain: [6, 4.5, 3, 1.5, 0, -1.5, -3],
  mix: [1, 0.3, -0.5, -1, -2, -3, -4],
  pellets: [-6, -5, -3, 1, 3, 0, -4],
  freezing: [-2, 1, 3, 4, 3, 0, -4],
};
const MELT_DM = 400; // °C·m of warm air to melt a flake completely
const FREEZE_DM = 1500; // °C·m of sub-zero air to refreeze a drop

type Hydro = "snow" | "wet" | "rain" | "supercooled" | "pellet";

function tempAt(profile: number[], h: number): number {
  const i = clamp(Math.floor(h / 500), 0, 5);
  const f = (h - LEVELS[i]) / 500;
  return profile[i] + (profile[i + 1] - profile[i]) * f;
}

/** State of a falling particle at each 10 m from 3000 m down to the ground. */
function fallStates(profile: number[]): { states: Hydro[]; maxMelt: number } {
  const states: Hydro[] = [];
  let melt = profile[6] > 0 ? 1 : 0;
  let refreeze = 0;
  let maxMelt = melt;
  for (let h = 3000; h >= 0; h -= 10) {
    const T = tempAt(profile, h);
    if (T > 0) {
      melt = Math.min(1, melt + (T * 10) / MELT_DM);
      refreeze = 0;
    } else if (melt > 0 && melt < 1) {
      melt = Math.max(0, melt + (T * 10) / MELT_DM); // a half-melted flake firms up again quickly
    } else if (melt >= 1) {
      refreeze += (-T * 10) / FREEZE_DM;
    }
    maxMelt = Math.max(maxMelt, melt);
    let s: Hydro;
    if (melt >= 1) s = refreeze >= 1 ? "pellet" : T <= 0 ? "supercooled" : "rain";
    else if (melt > 0.05) s = "wet";
    else s = "snow";
    states.push(s);
  }
  return { states, maxMelt };
}

const OUTCOME: Record<string, string> = {
  snow: "snow",
  wet: "wet snow, or rain and snow mixed",
  rain: "rain",
  supercooled: "freezing rain — glaze ice!",
  pellet: "ice pellets",
};

export function PrecipTypeLab() {
  const tl = useTl();
  const [profile, setProfile] = useState<number[]>(PRESETS.snow);
  const [preset, setPreset] = useState("snow");
  const grab = useRef<number | null>(null);

  const { states, maxMelt } = fallStates(profile);
  const ground = states[states.length - 1];
  const groundT = profile[0];
  const startAs = profile[6] > 0 ? "rain (a warm cloud)" : "snow";

  const PX0 = 610;
  const PW = 260;
  const tMin = -10;
  const tMax = 8;
  const X = (c: number) => PX0 + ((c - tMin) / (tMax - tMin)) * PW;
  const Tx = (x: number) => tMin + ((x - PX0) / PW) * (tMax - tMin);
  const Y = (h: number) => 380 - (h / 3000) * 310;

  const draw = (ctx: CanvasRenderingContext2D, _dt: number, t: number) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);

    /* ---- the scene ---- */
    const g = ctx.createLinearGradient(0, 40, 0, 380);
    g.addColorStop(0, "#1e2b3d");
    g.addColorStop(1, "#3a4a60");
    ctx.fillStyle = g;
    ctx.fillRect(10, 10, 560, 370);
    // warm layers tinted
    for (let h = 0; h < 3000; h += 50) {
      const T = tempAt(profile, h + 25);
      if (T > 0) {
        ctx.fillStyle = `rgba(242,109,109,${Math.min(0.28, T * 0.06)})`;
        ctx.fillRect(10, Y(h + 50), 560, Y(h) - Y(h + 50));
      }
    }
    // the cloud
    for (let i = 0; i < 9; i++) D.glow(ctx, 40 + i * 64, 48, 60, "rgba(141,153,168,1)", 0.9);
    ctx.fillStyle = "#8d99a8";
    ctx.fillRect(10, 10, 560, 60);
    D.label(ctx, "cloud base 3 km", 290, 40, { size: 11, color: "#1b2330", bold: true });
    // falling particles
    const r = rng(3);
    for (let i = 0; i < 90; i++) {
      const x = 24 + r() * 532;
      const speed = 0.08 + r() * 0.04;
      const ph = (r() + t * speed) % 1;
      const h = 3000 * (1 - ph);
      const s = states[clamp(Math.round((3000 - h) / 10), 0, states.length - 1)];
      const y = Y(h);
      if (s === "snow") {
        ctx.strokeStyle = "#f0f6ff";
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        for (let k = 0; k < 3; k++) {
          const a = (k * Math.PI) / 3;
          ctx.moveTo(x - 4 * Math.cos(a), y - 4 * Math.sin(a));
          ctx.lineTo(x + 4 * Math.cos(a), y + 4 * Math.sin(a));
        }
        ctx.stroke();
      } else if (s === "wet") {
        D.dot(ctx, x, y, 3, "rgba(200,220,240,0.85)");
      } else if (s === "pellet") {
        D.dot(ctx, x, y, 2.6, "#ffffff");
        D.ring(ctx, x, y, 2.6, D.COL.ice, 1);
      } else {
        D.wire(ctx, [[x, y - 7], [x, y]], s === "supercooled" ? D.COL.ice : D.COL.rain, 2);
      }
    }
    // the ground
    ctx.fillStyle = ground === "snow" || ground === "wet" ? "#dfe7ef" : ground === "pellet" ? "#c9d6e2" : D.COL.ground;
    ctx.fillRect(10, 380, 560, 40);
    if (ground === "supercooled") {
      ctx.fillStyle = "rgba(200,240,255,0.7)";
      ctx.fillRect(10, 380, 560, 6);
    }
    for (const h of [0, 1000, 2000, 3000]) D.label(ctx, `${h} m`, 16, Y(h) - 8, { size: 9, color: D.COL.text, align: "left", mono: true });
    D.label(ctx, `${tl("at the ground")}: ${tl(OUTCOME[ground])}`, 290, 402, { size: 13, bold: true, color: ground === "supercooled" ? D.COL.bad : "#10161f", maxW: 540 });

    /* ---- the profile ---- */
    D.panel(ctx, 580, 10, 310, 420);
    D.label(ctx, "temperature profile — drag the dots", 735, 24, { size: 11, color: D.COL.muted, maxW: 300 });
    D.axes(ctx, PX0, Y(3000), PW, Y(0) - Y(3000), "°C");
    ctx.fillStyle = "rgba(242,109,109,0.08)";
    ctx.fillRect(X(0), Y(3000), X(tMax) - X(0), Y(0) - Y(3000));
    ctx.fillStyle = "rgba(90,169,240,0.08)";
    ctx.fillRect(PX0, Y(3000), X(0) - PX0, Y(0) - Y(3000));
    D.wire(ctx, [[X(0), Y(3000)], [X(0), Y(0)]], "rgba(221,230,240,0.6)", 1.5);
    D.label(ctx, "0 °C", X(0), Y(3000) - 8, { size: 9, color: D.COL.text });
    for (const c of [-10, -5, 5]) D.label(ctx, `${c}`, X(c), Y(0) + 9, { size: 9, color: D.COL.muted, mono: true });
    D.curve(ctx, profile.map((c, i) => [X(c), Y(LEVELS[i])]), D.COL.accent, 2.5);
    profile.forEach((c, i) => {
      D.dot(ctx, X(c), Y(LEVELS[i]), grab.current === i ? 8 : 6, c > 0 ? D.COL.warm : D.COL.cold);
      D.ring(ctx, X(c), Y(LEVELS[i]), 8, D.COL.accent, 1.2);
      D.label(ctx, `${c > 0 ? "+" : ""}${c.toFixed(1)}`, X(c) + (c > 4 ? -14 : 14), Y(LEVELS[i]) - 1, { size: 9, color: D.COL.text, align: c > 4 ? "right" : "left", mono: true });
    });
  };

  const nodeAt = (p: { x: number; y: number }) => {
    let best = -1;
    let bd = 22;
    profile.forEach((c, i) => {
      const d = Math.hypot(p.x - X(c), p.y - Y(LEVELS[i]));
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    if (best === -1 && p.x > PX0 - 20) {
      // keyboard users: the nearest level by height
      const i = Math.round(((380 - p.y) / 310) * 6);
      if (i >= 0 && i <= 6 && Math.abs(Y(LEVELS[i]) - p.y) < 26) best = i;
    }
    return best;
  };

  const setNode = (i: number, x: number) => {
    const next = profile.slice();
    next[i] = clamp(Math.round(Tx(x) * 2) / 2, tMin, tMax);
    setProfile(next);
    setPreset("");
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onPointerDown={(p) => {
          const i = nodeAt(p);
          if (i >= 0) {
            grab.current = i;
            setNode(i, p.x);
          }
        }}
        onPointerMove={(p) => {
          if (grab.current !== null) setNode(grab.current, p.x);
        }}
        onPointerUp={() => (grab.current = null)}
        label="Snow falling from a cloud base at three kilometres through a temperature profile you shape, showing whether it lands as snow, rain, ice pellets or freezing rain"
      />
      <Controls>
        <Segmented
          label="Preset"
          options={[
            { value: "snow", label: "snow" },
            { value: "mix", label: "rain and snow" },
            { value: "rain", label: "rain" },
            { value: "pellets", label: "warm nose, deep cold" },
            { value: "freezing", label: "warm nose, shallow cold" },
          ]}
          value={preset}
          onChange={(v) => {
            setPreset(v);
            setProfile(PRESETS[v]);
          }}
        />
        <Slider label="Ground temperature" min={-10} max={8} step={0.5} value={groundT} onChange={(v) => setNode(0, X(v))} fmt={(v) => `${v.toFixed(1)} °C`} />
      </Controls>
      <Readouts>
        <Readout label="Leaves the cloud as" value={startAs} />
        <Readout label="Most melting on the way" value={`${(maxMelt * 100).toFixed(0)} %`} />
        <Readout label="Ground temperature" value={`${groundT.toFixed(1)} °C`} />
        <Readout label="Reaches the ground as" value={OUTCOME[ground]} tone={ground === "supercooled" ? "warn" : "amber"} />
      </Readouts>
    </>
  );
}

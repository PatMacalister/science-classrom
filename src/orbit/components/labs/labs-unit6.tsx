"use client";

import { useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Controls, PickSlider, Readout, Readouts, Segmented, Slider, useTl } from "@/orbit/components/controls";
import { clamp, fmtInt, fmtSig } from "@/orbit/lib/sim/helpers";
import * as D from "@/orbit/lib/sim/draw";
import { starRGB } from "./color";

/* =====================================================================
 * Lab 6.1 — Transit and wobble: exact disc-overlap light curve and the
 * star's radial-velocity curve for a planet on a circular orbit.
 * ===================================================================== */

const R_SUN_IN_EARTH = 109.1;
const AU_IN_RSUN = 215.03;

/** Area of overlap of a unit circle with a circle of radius k at centre distance d (both in star radii). */
function overlap(d: number, k: number): number {
  if (d >= 1 + k) return 0;
  if (d <= 1 - k) return Math.PI * k * k;
  if (d <= k - 1) return Math.PI;
  const a1 = Math.acos(clamp((d * d + 1 - k * k) / (2 * d), -1, 1));
  const a2 = Math.acos(clamp((d * d + k * k - 1) / (2 * d * k), -1, 1));
  return a1 + k * k * a2 - 0.5 * Math.sqrt(Math.max(0, (-d + 1 + k) * (d + 1 - k) * (d - 1 + k) * (d + 1 + k)));
}

const STARS = [
  { value: "sun", label: "Sun-like star", R: 1, M: 1, T: 5772 },
  { value: "red", label: "red dwarf", R: 0.2, M: 0.2, T: 3200 },
  { value: "hot", label: "hot F star", R: 1.6, M: 1.5, T: 6900 },
];

const PLANET_PRESETS = [
  { value: "earth", label: "Earth", R: 1, M: 1 },
  { value: "neptune", label: "Neptune", R: 3.88, M: 17.1 },
  { value: "jupiter", label: "Jupiter", R: 11.2, M: 317.8 },
];

export function TransitLab() {
  const tl = useTl();
  const [star, setStar] = useState("sun");
  const [Rp, setRp] = useState(11.2); // Earth radii
  const [Mp, setMp] = useState(317.8); // Earth masses
  const [P, setP] = useState(10); // days
  const [b, setB] = useState(0.2);

  const s = STARS.find((x) => x.value === star) ?? STARS[0];
  const k = Rp / (s.R * R_SUN_IN_EARTH);
  const depth = k * k;
  const aAU = Math.cbrt(s.M * (P / 365.25) ** 2);
  const aR = (aAU * AU_IN_RSUN) / s.R; // in star radii
  const transits = b < 1 + k;
  const durH = transits ? (P * 24 * Math.asin(Math.min(1, Math.sqrt(Math.max(0, (1 + k) ** 2 - b * b)) / aR))) / Math.PI : 0;
  const K = 28.4 * (Mp / 317.8) * (P / 365.25) ** (-1 / 3) * s.M ** (-2 / 3); // m/s
  const density = (5.51 * Mp) / Rp ** 3;

  const draw = (ctx: CanvasRenderingContext2D, dt: number, t: number) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 460);
    const phase = (t / 6) % 1; // one transit window every 6 s
    const span = 1.6 * (1 + k); // star radii shown either side
    const x = -span + 2 * span * phase; // planet position along its chord, in star radii

    /* ---- the star's face ---- */
    const cx = 160;
    const cy = 140;
    const R = 105;
    D.panel(ctx, 10, 10, 300, 260, "#04060b");
    D.glow(ctx, cx, cy, R * 1.25, starRGB(s.T), 0.35);
    D.dot(ctx, cx, cy, R, starRGB(s.T));
    D.dashed(ctx, [[cx - R * span, cy + b * R], [cx + R * span, cy + b * R]], "rgba(221,230,240,0.35)", 1);
    D.dot(ctx, cx + x * R, cy + b * R, Math.max(1, k * R), "#05070d");
    D.label(ctx, "the star seen from Earth", 160, 254, { size: 10, color: D.COL.muted });

    /* ---- light curve ---- */
    const gx = 360;
    const gy = 30;
    const gw = 510;
    const gh = 200;
    D.axes(ctx, gx, gy, gw, gh);
    D.label(ctx, "brightness during the transit", gx + 4, gy - 12, { size: 10, color: D.COL.muted, align: "left", maxW: 300 });
    const scale = Math.max(depth * 1.4, 1e-4); // vertical range below 1
    const Y = (f: number) => gy + 12 + ((1 - f) / scale) * (gh - 30);
    const X = (xx: number) => gx + ((xx + span) / (2 * span)) * gw;
    const pts: Array<[number, number]> = [];
    for (let i = 0; i <= 300; i++) {
      const xx = -span + (2 * span * i) / 300;
      pts.push([X(xx), Y(1 - overlap(Math.hypot(xx, b), k) / Math.PI)]);
    }
    D.wire(ctx, pts, D.COL.sun, 2.5);
    const fNow = 1 - overlap(Math.hypot(x, b), k) / Math.PI;
    D.dot(ctx, X(x), Y(fNow), 5, D.COL.accent);
    D.label(ctx, "100 %", gx - 6, Y(1), { size: 9, color: D.COL.muted, align: "right", mono: true });
    D.label(ctx, depth >= 0.001 ? `−${fmtSig(depth * 100, 2)} %` : `−${fmtInt(depth * 1e6)} ppm`, gx - 6, Y(1 - depth), { size: 9, color: D.COL.accent, align: "right", mono: true });
    D.label(ctx, `${tl("time")} →`, gx + gw, gy + gh + 12, { size: 9, color: D.COL.muted, align: "right" });
    if (!transits) D.label(ctx, "no transit: the path misses the star", gx + gw / 2, gy + gh / 2, { size: 13, bold: true, color: D.COL.bad });

    /* ---- radial velocity ---- */
    const ry = 300;
    const rh = 130;
    D.axes(ctx, gx, ry, gw, rh);
    D.label(ctx, "the star's radial velocity over one orbit", gx + 4, ry - 12, { size: 10, color: D.COL.muted, align: "left", maxW: 360 });
    const vmax = Math.max(K * 1.3, 0.5);
    const V = (v: number) => ry + rh / 2 - (v / vmax) * (rh / 2);
    D.wire(ctx, [[gx, V(0)], [gx + gw, V(0)]], "rgba(51,68,94,0.7)", 1);
    const rv: Array<[number, number]> = [];
    for (let i = 0; i <= 200; i++) rv.push([gx + (i / 200) * gw, V(-K * Math.sin((2 * Math.PI * i) / 200))]);
    D.wire(ctx, rv, D.COL.sky, 2.5);
    D.label(ctx, `+${fmtSig(K, 3)} m/s`, gx + gw - 6, V(K) - 10, { size: 9, color: D.COL.sky, align: "right", mono: true });
    D.label(ctx, `−${fmtSig(K, 3)} m/s`, gx + gw - 6, V(-K) + 10, { size: 9, color: D.COL.sky, align: "right", mono: true });
    D.label(ctx, `${tl("one orbit")} = ${fmtSig(P, 3)} ${tl("days")}`, gx + gw, ry + rh + 12, { size: 9, color: D.COL.muted, align: "right" });
    D.label(ctx, "away from us", gx + 8, V(vmax * 0.85), { size: 9, color: D.COL.bad, align: "left" });
    D.label(ctx, "towards us", gx + 8, V(-vmax * 0.85), { size: 9, color: D.COL.sky, align: "left" });

    D.meter(ctx, 20, 290, 290, "transit depth (R_planet ÷ R_star)²", depth >= 0.001 ? `${fmtSig(depth * 100, 3)} %` : `${fmtInt(depth * 1e6)} ppm`, D.COL.accent);
    D.meter(ctx, 20, 340, 290, "star's wobble K", `${fmtSig(K, 3)} m/s`, D.COL.sky);
    D.meter(ctx, 20, 390, 290, "density from both", `${fmtSig(density, 2)} g/cm³`, D.COL.sun);
  };

  return (
    <>
      <SimCanvas width={900} height={450} draw={draw} label="A planet crossing the face of its star, the star's light curve during the transit, and the star's radial-velocity curve over one orbit" />
      <Controls>
        <Segmented label="Star" options={STARS.map((x) => ({ value: x.value, label: x.label }))} value={star} onChange={setStar} />
        <Segmented
          label="Planet"
          options={PLANET_PRESETS.map((x) => ({ value: x.value, label: x.label }))}
          value={PLANET_PRESETS.find((x) => x.R === Rp && x.M === Mp)?.value ?? ""}
          onChange={(v) => {
            const p = PLANET_PRESETS.find((x) => x.value === v);
            if (p) {
              setRp(p.R);
              setMp(p.M);
            }
          }}
        />
        <Slider label="Planet radius" min={Math.log(0.5)} max={Math.log(25)} step={0.005} value={Math.log(Rp)} onChange={(v) => setRp(Number(Math.exp(v).toPrecision(3)))} fmt={() => `${fmtSig(Rp, 3)} R⊕`} />
        <Slider label="Planet mass" min={Math.log(0.1)} max={Math.log(5000)} step={0.005} value={Math.log(Mp)} onChange={(v) => setMp(Number(Math.exp(v).toPrecision(3)))} fmt={() => `${fmtSig(Mp, 3)} M⊕`} />
        <Slider label="Orbital period" min={Math.log(0.5)} max={Math.log(400)} step={0.005} value={Math.log(P)} onChange={(v) => setP(Number(Math.exp(v).toPrecision(3)))} fmt={() => `${fmtSig(P, 3)} ${tl("days")}`} />
        <Slider label="Impact parameter b" min={0} max={1.3} step={0.01} value={b} onChange={setB} fmt={(v) => v.toFixed(2)} />
      </Controls>
      <Readouts>
        <Readout label="Transit depth" value={depth >= 0.001 ? `${fmtSig(depth * 100, 3)} %` : `${fmtInt(depth * 1e6)} ppm`} tone="amber" />
        <Readout label="Transit duration" value={transits ? `${fmtSig(durH, 3)} h` : "—"} />
        <Readout label="Orbit radius" value={`${fmtSig(aAU, 3)} ${tl("AU")}`} />
        <Readout label="Radial-velocity amplitude" value={`${fmtSig(K, 3)} m/s`} tone="good" />
        <Readout label="Density" value={`${fmtSig(density, 2)} g/cm³`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.2 — Goldilocks distance: equilibrium temperature plus a
 * greenhouse offset, the habitable zone, and the state of water.
 * ===================================================================== */

const HZ_STARS = [
  { value: "red", label: "red dwarf (Proxima-like)", L: 0.0016, T: 3040 },
  { value: "k", label: "orange K star", L: 0.3, T: 4600 },
  { value: "sun", label: "Sun", L: 1, T: 5772 },
  { value: "f", label: "F star", L: 4, T: 6700 },
];

const HZ_PLANETS = [
  { value: "venus", label: "Venus", d: 0.723, A: 0.76, gh: 508 },
  { value: "earth", label: "Earth", d: 1, A: 0.3, gh: 33 },
  { value: "mars", label: "Mars", d: 1.524, A: 0.25, gh: 5 },
];

export function HabitableZoneLab() {
  const tl = useTl();
  const [starV, setStarV] = useState("sun");
  const [d, setD] = useState(1);
  const [A, setA] = useState(0.3);
  const [gh, setGh] = useState(33);

  const st = HZ_STARS.find((x) => x.value === starV) ?? HZ_STARS[2];
  const sq = Math.sqrt(st.L);
  const hzIn = 0.95 * sq;
  const hzOut = 1.67 * sq;
  const flux = st.L / (d * d);
  const Teq = (278.6 * Math.pow(1 - A, 0.25) * Math.pow(st.L, 0.25)) / Math.sqrt(d);
  const Ts = Teq + gh;
  const water = Ts < 273 ? "ice" : Ts < 373 ? "liquid water" : "steam — the oceans boil";
  const inHZ = d >= hzIn && d <= hzOut;
  const planetPreset = starV === "sun" ? (HZ_PLANETS.find((p) => p.d === d && p.A === A && p.gh === gh)?.value ?? "") : "";

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);

    /* ---- the system from above (log distance) ---- */
    const cx = 250;
    const cy = 220;
    const dMin = sq * 0.2;
    const dMax = sq * 6;
    const rOf = (au: number) => 25 + (190 * Math.log(au / dMin)) / Math.log(dMax / dMin);
    ctx.fillStyle = "rgba(71,194,107,0.22)";
    ctx.beginPath();
    ctx.arc(cx, cy, rOf(hzOut), 0, Math.PI * 2);
    ctx.arc(cx, cy, rOf(hzIn), 0, Math.PI * 2, true);
    ctx.fill();
    D.label(ctx, "habitable zone", cx, cy - rOf(hzOut) - 8, { size: 10, color: D.COL.good });
    D.glow(ctx, cx, cy, 30, starRGB(st.T), 0.8);
    D.dot(ctx, cx, cy, 12, starRGB(st.T));
    if (starV === "sun") {
      for (const p of HZ_PLANETS) {
        D.ring(ctx, cx, cy, rOf(p.d), "rgba(143,160,179,0.3)", 1);
        D.label(ctx, p.label, cx + rOf(p.d) * 0.71 + 4, cy + rOf(p.d) * 0.71 + 6, { size: 9, color: D.COL.muted, align: "left" });
      }
    }
    const pr = clamp(rOf(d), 14, 230);
    D.ring(ctx, cx, cy, pr, "rgba(232,121,249,0.6)", 1.5);
    const pcol = Ts < 273 ? "#dfeaf5" : Ts < 373 ? D.COL.earth : "#e0a060";
    D.dot(ctx, cx - pr * 0.6, cy - pr * 0.8, 8, pcol);
    D.ring(ctx, cx - pr * 0.6, cy - pr * 0.8, 11, D.COL.accent, 2);
    D.label(ctx, "distances on a log scale", cx, 430, { size: 9, color: D.COL.muted });

    /* ---- thermometer ---- */
    const tx = 600;
    const ty0 = 40;
    const th = 330;
    const tMax = 800;
    const tY = (k: number) => ty0 + th - (clamp(k, 0, tMax) / tMax) * th;
    D.panel(ctx, 520, 10, 370, 420);
    ctx.fillStyle = "rgba(127,178,255,0.18)";
    ctx.fillRect(tx - 30, tY(273), 60, tY(0) - tY(273));
    ctx.fillStyle = "rgba(71,194,107,0.22)";
    ctx.fillRect(tx - 30, tY(373), 60, tY(273) - tY(373));
    ctx.fillStyle = "rgba(242,109,109,0.15)";
    ctx.fillRect(tx - 30, tY(tMax), 60, tY(373) - tY(tMax));
    D.label(ctx, "ice", tx + 40, tY(140), { size: 10, color: D.COL.sky, align: "left" });
    D.label(ctx, "liquid", tx + 40, tY(323), { size: 10, color: D.COL.good, align: "left" });
    D.label(ctx, "steam", tx + 40, tY(560), { size: 10, color: D.COL.bad, align: "left" });
    for (const k of [0, 273, 373, 500, 800]) D.label(ctx, `${k} K`, tx - 38, tY(k), { size: 9, color: D.COL.muted, align: "right", mono: true });
    D.wire(ctx, [[tx, tY(0)], [tx, tY(Teq)]], "rgba(246,178,107,0.9)", 10);
    D.wire(ctx, [[tx, tY(Teq)], [tx, tY(Ts)]], "rgba(242,109,109,0.9)", 10);
    D.dot(ctx, tx, tY(0) + 8, 12, "rgba(242,109,109,0.9)");
    D.label(ctx, `${tl("without greenhouse")} ${fmtInt(Teq)} K`, 870, tY(Teq), { size: 10, color: D.COL.amber, align: "right", maxW: 170 });
    D.label(ctx, `${tl("surface")} ${fmtInt(Ts)} K`, 870, tY(Ts) - 14, { size: 11, bold: true, color: D.COL.text, align: "right", maxW: 170 });
    D.label(ctx, `${fmtInt(Ts - 273)} °C`, 870, tY(Ts) + 2, { size: 10, color: D.COL.muted, align: "right", mono: true });
    D.label(ctx, tl(water), 705, 410, { size: 13, bold: true, color: Ts < 273 ? D.COL.sky : Ts < 373 ? D.COL.good : D.COL.bad, maxW: 340 });
  };

  return (
    <>
      <SimCanvas width={900} height={440} draw={draw} label="A star with its habitable zone and a planet seen from above, and a thermometer showing the planet's temperature with and without greenhouse warming and the state of water" />
      <Controls>
        <Segmented label="Star" options={HZ_STARS.map((x) => ({ value: x.value, label: x.label }))} value={starV} onChange={setStarV} />
        <Segmented
          label="Planet"
          options={HZ_PLANETS.map((x) => ({ value: x.value, label: x.label }))}
          value={planetPreset}
          onChange={(v) => {
            const p = HZ_PLANETS.find((x) => x.value === v);
            if (p) {
              setStarV("sun");
              setD(p.d);
              setA(p.A);
              setGh(p.gh);
            }
          }}
        />
        <Slider label="Distance from the star" min={Math.log(0.01)} max={Math.log(10)} step={0.002} value={Math.log(d)} onChange={(v) => setD(Number(Math.exp(v).toPrecision(3)))} fmt={() => `${fmtSig(d, 3)} ${tl("AU")}`} />
        <Slider label="Albedo" min={0} max={0.9} step={0.01} value={A} onChange={setA} fmt={(v) => v.toFixed(2)} />
        <Slider label="Greenhouse warming" min={0} max={520} step={1} value={gh} onChange={setGh} fmt={(v) => `+${v} K`} />
      </Controls>
      <Readouts>
        <Readout label="Starlight received, Earth = 1" value={fmtSig(flux, 3)} tone="amber" />
        <Readout label="Habitable zone of this star" value={`${fmtSig(hzIn, 2)}–${fmtSig(hzOut, 2)} ${tl("AU")}`} />
        <Readout label="Equilibrium temperature" value={`${fmtInt(Teq)} K`} />
        <Readout label="Surface temperature" value={`${fmtInt(Ts)} K · ${fmtInt(Ts - 273)} °C`} />
        <Readout label="In the habitable zone?" value={inHZ ? "yes" : d < hzIn ? "no — too close" : "no — too far"} tone={inHZ ? "good" : "warn"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.3 — Practice bench: a sidereal timer against a chimney edge,
 * and a pinhole projector with a ruler.
 * ===================================================================== */

const T_TOUCH_1 = 22 * 3600; // night 1: the star touches the edge at 22:00:00
const SIDEREAL_SHIFT = 235.9; // seconds earlier each night
const SUN_ANGLE = 0.533 * (Math.PI / 180);

const hms = (s: number) => {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.round(s % 60);
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
};

export function MeasureSkyLab() {
  const tl = useTl();
  const [mode, setMode] = useState<"timer" | "pinhole">("timer");
  const [night, setNight] = useState(0);
  const [clock, setClock] = useState(21 * 3600 + 50 * 60);
  const [rec, setRec] = useState<Record<number, number>>({});
  const [L, setL] = useState(1);
  const [reading, setReading] = useState(9);

  const touch = T_TOUCH_1 - night * SIDEREAL_SHIFT;
  const offset = clock - touch; // seconds past touching
  const nights = Object.keys(rec).map(Number).sort((a, b) => a - b);
  let sidereal = NaN;
  if (nights.length >= 2) {
    const n0 = nights[0];
    const n1 = nights[nights.length - 1];
    const perNight = (rec[n0] - rec[n1]) / (n1 - n0);
    sidereal = 86400 - perNight;
  }
  const imgMm = L * 1000 * Math.tan(SUN_ANGLE);
  const sunD = (reading / (L * 1000)) * 149.6e6; // km
  const err = (sunD / 1.3927e6 - 1) * 100;

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 420);
    if (mode === "timer") {
      // night sky, roof and chimney
      const g = ctx.createLinearGradient(0, 0, 0, 420);
      g.addColorStop(0, D.COL.space);
      g.addColorStop(1, D.COL.night);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 900, 420);
      const edge = 520;
      // the star drifts left to right towards the chimney edge: 1 px per 2 s
      const sx = edge - 8 - (-offset) / 2;
      const sy = 150 + (-offset / 2) * 0.25;
      if (sx < edge) {
        D.glow(ctx, sx, sy, 14, "#ffffff", 0.7);
        D.dot(ctx, sx, sy, 3.5, "#ffffff");
      }
      D.poly(ctx, [[0, 330], [380, 260], [900, 300], [900, 420], [0, 420]], "#0d1117");
      ctx.fillStyle = "#151b24";
      ctx.fillRect(edge, 60, 70, 230);
      D.wire(ctx, [[edge, 60], [edge, 290]], "#3a4656", 2);
      D.label(ctx, "chimney edge", edge + 35, 48, { size: 10, color: D.COL.muted });
      const touching = Math.abs(offset) <= 4;
      D.meter(ctx, 30, 30, 220, "clock", hms(clock), touching ? D.COL.good : D.COL.accent);
      D.meter(ctx, 30, 80, 220, "night", `${night + 1}`, D.COL.accent);
      D.wrapText(ctx, offset < -4 ? "The star has not reached the edge yet." : touching ? "The star is touching the edge now — record the time." : "The star is already behind the chimney.", 30, 150, 300, 17, { size: 12, color: touching ? D.COL.good : D.COL.muted });
      // records
      D.panel(ctx, 640, 20, 250, 240);
      D.label(ctx, "your log", 765, 38, { size: 11, bold: true, color: D.COL.accent });
      nights.forEach((n, i) => D.label(ctx, `${tl("night")} ${n + 1}: ${hms(rec[n])}`, 660, 64 + i * 22, { size: 12, color: D.COL.text, align: "left", mono: true }));
      if (Number.isFinite(sidereal)) {
        D.label(ctx, `${tl("sidereal day")} ${hms(sidereal)}`, 765, 236, { size: 12, bold: true, color: D.COL.good, mono: true, maxW: 230 });
      }
    } else {
      // pinhole projector: Sun → card with hole → screen
      D.glow(ctx, 50, 210, 50, D.COL.sun, 0.8);
      D.dot(ctx, 50, 210, 22, D.COL.sun);
      D.label(ctx, "never look at the Sun", 10, 260, { size: 10, bold: true, color: D.COL.bad, align: "left" });
      const hx = 260;
      const scX = 260 + clamp(L, 0.3, 3) * 190;
      ctx.fillStyle = "#8a7660";
      ctx.fillRect(hx - 4, 60, 8, 300);
      ctx.fillStyle = D.COL.space;
      ctx.fillRect(hx - 4, 207, 8, 6);
      D.label(ctx, "card with pinhole", hx, 48, { size: 10, color: D.COL.muted });
      // rays from the Sun's top and bottom edges crossing at the hole
      const half = Math.max(2, (imgMm / 2) * 1.4);
      D.wire(ctx, [[50, 190], [hx, 210], [scX, 210 + half]], "rgba(255,209,102,0.5)", 1);
      D.wire(ctx, [[50, 230], [hx, 210], [scX, 210 - half]], "rgba(255,209,102,0.5)", 1);
      ctx.fillStyle = "#e8ecf2";
      ctx.fillRect(scX, 90, 8, 240);
      D.label(ctx, "white screen", scX + 4, 78, { size: 10, color: D.COL.muted });
      D.dashed(ctx, [[hx, 350], [scX, 350]], D.COL.accent, 1.2);
      D.label(ctx, `L = ${L.toFixed(2)} m`, (hx + scX) / 2, 364, { size: 11, color: D.COL.accent, mono: true });
      // the image on the screen with a mm ruler, magnified
      D.panel(ctx, 690, 20, 200, 380, "#f3f1ea");
      const mmPx = 6;
      const icx = 790;
      const icy = 180;
      D.glow(ctx, icx, icy, (imgMm / 2) * mmPx * 1.15, "#ffd98a", 0.5);
      D.dot(ctx, icx, icy, (imgMm / 2) * mmPx, "#ffe8a8");
      for (let mm = 0; mm <= 30; mm++) {
        const x = icx - 15 * mmPx + mm * mmPx;
        const h = mm % 10 === 0 ? 14 : mm % 5 === 0 ? 10 : 6;
        D.wire(ctx, [[x, 300], [x, 300 - h]], "#333", 1);
        if (mm % 10 === 0) D.label(ctx, `${mm}`, x, 312, { size: 9, color: "#333", mono: true });
      }
      D.wire(ctx, [[icx - (imgMm / 2) * mmPx, icy], [icx - (imgMm / 2) * mmPx, 300]], "rgba(0,0,0,0.25)", 1);
      D.wire(ctx, [[icx + (imgMm / 2) * mmPx, icy], [icx + (imgMm / 2) * mmPx, 300]], "rgba(0,0,0,0.25)", 1);
      D.label(ctx, "ruler in mm, image enlarged", 790, 336, { size: 9, color: "#555", maxW: 180 });
      D.label(ctx, "the screen", 790, 36, { size: 10, color: "#555" });
    }
  };

  return (
    <>
      <SimCanvas width={900} height={420} draw={draw} label="Two practice measurements: a star drifting towards a chimney edge with a clock, and a pinhole projector throwing an image of the Sun onto a screen with a millimetre ruler" />
      <Controls>
        <Segmented
          label="Experiment"
          options={[
            { value: "timer", label: "sidereal timer" },
            { value: "pinhole", label: "pinhole projector" },
          ]}
          value={mode}
          onChange={setMode}
        />
        {mode === "timer" ? (
          <>
            <PickSlider label="Night" values={[1, 2, 3, 4, 5, 6, 7]} index={night} onChange={setNight} fmt={(n) => `${n}`} />
            <Slider label="Clock" min={21 * 3600 + 20 * 60} max={22 * 3600 + 10 * 60} step={1} value={clock} onChange={setClock} fmt={hms} />
            <div className="ctl-row">
              <label>{tl("Log")}</label>
              <div className="seg">
                <button type="button" className="seg-btn active" onClick={() => setRec({ ...rec, [night]: clock })}>
                  {tl("✓ Record this time")}
                </button>
                <button type="button" className="seg-btn" onClick={() => setRec({})}>
                  {tl("↺ Clear")}
                </button>
              </div>
            </div>
          </>
        ) : (
          <>
            <Slider label="Pinhole to screen" min={0.3} max={3} step={0.01} value={L} onChange={setL} fmt={(v) => `${v.toFixed(2)} m`} />
            <Slider label="Your reading of the image" min={1} max={30} step={0.1} value={reading} onChange={setReading} fmt={(v) => `${v.toFixed(1)} mm`} />
          </>
        )}
      </Controls>
      <Readouts>
        {mode === "timer" ? (
          <>
            <Readout label="Nights recorded" value={String(nights.length)} tone="amber" />
            <Readout label="Your sidereal day" value={Number.isFinite(sidereal) ? hms(sidereal) : "—"} tone={Number.isFinite(sidereal) ? "good" : undefined} />
            <Readout label="Accepted value" value="23:56:04" />
          </>
        ) : (
          <>
            <Readout label="Sun's diameter from your reading" value={`${fmtSig(sunD / 1e6, 3)} ${tl("million km")}`} tone="amber" />
            <Readout label="Accepted value" value={`1.39 ${tl("million km")}`} />
            <Readout label="Your error" value={`${err >= 0 ? "+" : "−"}${Math.abs(err).toFixed(1)} %`} tone={Math.abs(err) < 5 ? "good" : "warn"} />
          </>
        )}
      </Readouts>
    </>
  );
}

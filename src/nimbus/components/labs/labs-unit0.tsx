"use client";

import { useRef, useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Controls, Readout, Readouts, Segmented, Slider, useTl } from "@/nimbus/components/controls";
import { DEG, clamp, fmtSig, rng } from "@/nimbus/lib/sim/helpers";
import * as D from "@/nimbus/lib/sim/draw";

/* =====================================================================
 * Lab 0.1 — Climb the air column: the International Standard Atmosphere
 * from 0 to 80 km. Pressure, density, temperature and the share of the
 * atmosphere above a draggable balloon.
 * ===================================================================== */

const R_AIR = 287.053;
const G0 = 9.80665;
/** ISA layers: base height (m), base temperature (K), lapse rate (K/m). */
const ISA: Array<[number, number, number]> = [
  [0, 288.15, -0.0065],
  [11000, 216.65, 0],
  [20000, 216.65, 0.001],
  [32000, 228.65, 0.0028],
  [47000, 270.65, 0],
  [51000, 270.65, -0.0028],
  [71000, 214.65, -0.002],
];
const ISA_P: number[] = (() => {
  const out = [101325];
  for (let i = 1; i < ISA.length; i++) {
    const [hb, Tb, L] = ISA[i - 1];
    const dh = ISA[i][0] - hb;
    const pb = out[i - 1];
    out.push(L === 0 ? pb * Math.exp((-G0 * dh) / (R_AIR * Tb)) : pb * Math.pow(Tb / (Tb + L * dh), G0 / (R_AIR * L)));
  }
  return out;
})();

/** Standard atmosphere at height h (m): temperature (K), pressure (Pa), density (kg/m³). */
export function isa(h: number): { T: number; p: number; rho: number } {
  let i = ISA.length - 1;
  while (i > 0 && h < ISA[i][0]) i--;
  const [hb, Tb, L] = ISA[i];
  const dh = h - hb;
  const T = Tb + L * dh;
  const p = L === 0 ? ISA_P[i] * Math.exp((-G0 * dh) / (R_AIR * Tb)) : ISA_P[i] * Math.pow(Tb / T, G0 / (R_AIR * L));
  return { T, p, rho: p / (R_AIR * T) };
}

const RHO0 = 1.225;
const TOP_KM = 80;
const COL_TOP = 30;
const COL_BOT = 410;
/** Square-root height scale, so the weather-bearing lowest kilometres get room. */
const yOfKm = (km: number) => COL_BOT - Math.sqrt(clamp(km, 0, TOP_KM) / TOP_KM) * (COL_BOT - COL_TOP);
const kmOfY = (y: number) => TOP_KM * ((COL_BOT - clamp(y, COL_TOP, COL_BOT)) / (COL_BOT - COL_TOP)) ** 2;

const MARKERS: Array<[number, string]> = [
  [2.962, "Zugspitze"],
  [8.849, "Everest"],
  [11, "airliner"],
  [25, "ozone layer"],
  [30, "balloons burst"],
];
const LAYERS: Array<[number, number, string, string]> = [
  [0, 11, "Troposphere", "rgba(76,201,240,0.16)"],
  [11, 47, "Stratosphere", "rgba(199,146,234,0.12)"],
  [47, 80, "Mesosphere", "rgba(246,178,107,0.08)"],
];

export function AirColumnLab() {
  const tl = useTl();
  const [km, setKm] = useState(0);
  const dragging = useRef(false);

  const s = isa(km * 1000);
  const hPa = s.p / 100;
  const above = s.p / 101325;
  const rhoRel = s.rho / RHO0;
  const tC = s.T - 273.15;

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);

    /* ---- the column ---- */
    const cx0 = 110;
    const cw = 150;
    // density shading: a strip per pixel row
    for (let y = COL_TOP; y < COL_BOT; y += 2) {
      const r = isa(kmOfY(y) * 1000).rho / RHO0;
      ctx.fillStyle = `rgba(76,140,220,${0.08 + 0.62 * Math.sqrt(r)})`;
      ctx.fillRect(cx0, y, cw, 2);
    }
    ctx.strokeStyle = "#33445e";
    ctx.lineWidth = 1;
    ctx.strokeRect(cx0, COL_TOP, cw, COL_BOT - COL_TOP);
    // layer names and boundaries
    for (const [a, b, name, col] of LAYERS) {
      ctx.fillStyle = col;
      ctx.fillRect(cx0 + cw + 4, yOfKm(b), 8, yOfKm(a) - yOfKm(b));
      D.label(ctx, name, cx0 + cw + 18, (yOfKm(a) + yOfKm(b)) / 2, { size: 10, color: D.COL.muted, align: "left", maxW: 96 });
      if (a > 0) D.dashed(ctx, [[cx0 - 4, yOfKm(a)], [cx0 + cw + 12, yOfKm(a)]], "rgba(221,230,240,0.35)", 1, [3, 4]);
    }
    D.label(ctx, "tropopause", cx0 + cw - 4, yOfKm(11) - 7, { size: 9, color: D.COL.muted, align: "right", maxW: 70 });
    D.label(ctx, "stratopause", cx0 + cw - 4, yOfKm(47) - 7, { size: 9, color: D.COL.muted, align: "right", maxW: 70 });
    // height ticks
    for (const t of [0, 1, 2, 5, 10, 20, 30, 50, 80]) {
      const y = yOfKm(t);
      D.wire(ctx, [[cx0 - 6, y], [cx0, y]], D.COL.muted, 1);
      D.label(ctx, `${t} km`, cx0 - 9, y, { size: 9, color: D.COL.muted, align: "right", mono: true });
    }
    // landmarks
    for (const [mk, name] of MARKERS) {
      const y = yOfKm(mk);
      D.wire(ctx, [[cx0, y], [cx0 + 10, y]], D.COL.amber, 1.5);
      D.label(ctx, name, cx0 + 13, y, { size: 9, color: D.COL.amber, align: "left", maxW: 90 });
    }
    // the ground
    ctx.fillStyle = D.COL.ground;
    ctx.fillRect(cx0 - 10, COL_BOT, cw + 20, 14);
    D.label(ctx, "sea level", cx0 + cw / 2, COL_BOT + 21, { size: 9, color: D.COL.muted });

    // the balloon
    const by = yOfKm(km);
    const bx = cx0 + cw - 30;
    D.wire(ctx, [[bx, by + 12], [bx, by + 26]], D.COL.muted, 1);
    const br = 9 + 9 * Math.sqrt(1 / Math.max(rhoRel, 0.02)) * 0.25;
    D.glow(ctx, bx, by, br + 10, D.COL.accent, 0.35);
    D.dot(ctx, bx, by, Math.min(br, 26), D.COL.accent);
    ctx.fillStyle = "#101825";
    ctx.fillRect(bx - 4, by + 24, 8, 6);
    D.label(ctx, "drag", bx, by, { size: 8, color: "#2a2203", bold: true, maxW: Math.min(br, 26) * 2 - 2 });

    /* ---- temperature profile ---- */
    const gx = 400;
    const gw = 200;
    D.panel(ctx, 340, 10, 270, 420);
    D.label(ctx, "temperature", gx + gw / 2, 22, { size: 11, color: D.COL.muted });
    const xT = (c: number) => gx + ((c + 95) / 120) * gw;
    D.wire(ctx, [[gx, COL_TOP], [gx, COL_BOT], [gx + gw, COL_BOT]], D.COL.line, 1.5);
    for (const c of [-80, -40, 0]) {
      D.dashed(ctx, [[xT(c), COL_TOP], [xT(c), COL_BOT]], "rgba(143,160,179,0.18)", 1, [2, 4]);
      D.label(ctx, `${c} °C`, xT(c), COL_BOT + 10, { size: 9, color: D.COL.muted, mono: true });
    }
    for (const t of [0, 5, 11, 20, 47, 80]) D.label(ctx, `${t}`, gx - 6, yOfKm(t), { size: 9, color: D.COL.muted, align: "right", mono: true });
    const prof: Array<[number, number]> = [];
    for (let y = COL_TOP; y <= COL_BOT; y += 2) prof.push([xT(isa(kmOfY(y) * 1000).T - 273.15), y]);
    D.curve(ctx, prof, D.COL.warm, 2.2);
    D.dashed(ctx, [[gx, by], [xT(tC), by]], "rgba(253,224,71,0.5)", 1);
    D.dot(ctx, xT(tC), by, 5, D.COL.accent);
    D.label(ctx, "ozone heats", xT(-40) + 14, yOfKm(35), { size: 9, color: D.COL.violet, align: "left" });
    D.label(ctx, "ground heats", xT(10) - 4, yOfKm(1.2), { size: 9, color: D.COL.amber, align: "right" });

    /* ---- molecules in a fixed box, and the share of air above ---- */
    D.panel(ctx, 625, 10, 265, 420);
    D.label(ctx, "molecules in one litre (sample)", 757, 26, { size: 11, color: D.COL.muted, maxW: 250 });
    const bxl = 660;
    const byt = 40;
    const bs = 190;
    ctx.strokeStyle = "#33445e";
    ctx.strokeRect(bxl, byt, bs, 110);
    const r = rng(11);
    const n = Math.round(260 * rhoRel);
    for (let i = 0; i < 260; i++) {
      const x = bxl + 4 + r() * (bs - 8);
      const y = byt + 4 + r() * 102;
      if (i < n) D.dot(ctx, x, y, 1.8, i % 5 === 0 ? D.COL.sky : D.COL.text);
    }
    D.label(ctx, `${tl("density")} ${(rhoRel * 100).toFixed(rhoRel < 0.1 ? 1 : 0)} % ${tl("of sea level")}`, 757, 164, { size: 11, color: D.COL.text, maxW: 250 });

    D.label(ctx, "share of the atmosphere above you", 757, 196, { size: 11, color: D.COL.muted, maxW: 250 });
    D.barGauge(ctx, 650, 208, 214, 20, above, D.COL.sky, `${(above * 100).toFixed(above < 0.1 ? 2 : 1)} %`);

    D.meter(ctx, 650, 250, 104, "pressure", `${fmtSig(hPa, 3)} hPa`, D.COL.accent);
    D.meter(ctx, 760, 250, 104, "temperature", `${tC.toFixed(1)} °C`, D.COL.warm);
    D.meter(ctx, 650, 300, 104, "density", `${fmtSig(s.rho, 3)} kg/m³`, D.COL.sky);
    D.meter(ctx, 760, 300, 104, "mercury column", `${fmtSig(s.p / 133.322, 3)} mm`, D.COL.muted);
    D.wrapText(ctx, "Each breath holds the same 21 % oxygen at every height, but fewer molecules of everything.", 650, 362, 220, 15, { size: 10, color: D.COL.muted });
  };

  const setFrom = (y: number) => setKm(Math.round(kmOfY(y) * 10) / 10);

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onPointerDown={(p) => {
          if (p.x > 60 && p.x < 330) {
            dragging.current = true;
            setFrom(p.y);
          }
        }}
        onPointerMove={(p) => {
          if (dragging.current) setFrom(p.y);
        }}
        onPointerUp={() => (dragging.current = false)}
        label="A column of air from sea level to 80 kilometres with a balloon you can move, a temperature-against-height profile, and gauges for pressure, density and the share of air above"
      />
      <Controls>
        <Slider label="Height" min={0} max={80} step={0.1} value={km} onChange={setKm} fmt={(v) => `${v.toFixed(1)} km`} />
        <Segmented
          label="Go to"
          options={[
            { value: "0", label: "sea level" },
            { value: "2.962", label: "Zugspitze" },
            { value: "5.5", label: "5.5 km" },
            { value: "8.849", label: "Everest" },
            { value: "11", label: "airliner" },
          ]}
          value={String(km)}
          onChange={(v) => setKm(Number(v))}
        />
      </Controls>
      <Readouts>
        <Readout label="Height" value={`${+km.toFixed(3)} km`} />
        <Readout label="Pressure" value={`${fmtSig(hPa, 4)} hPa`} tone="amber" />
        <Readout label="Temperature" value={`${tC.toFixed(1)} °C`} />
        <Readout label="Density" value={`${fmtSig(s.rho, 3)} kg/m³`} />
        <Readout label="Air above you" value={`${(above * 100).toFixed(1)} %`} tone="good" />
        <Readout label="Oxygen per breath vs. sea level" value={`${(rhoRel * 100).toFixed(0)} %`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 0.2 — Sunshine on different ground: beam spreading with the Sun's
 * elevation, and a one-layer surface energy budget run through a sunny
 * six-hour morning for six real surfaces.
 * ===================================================================== */

interface Surface {
  value: string;
  label: string;
  albedo: number;
  /** Heat capacity of the layer that warms, J per m² per K. */
  C: number;
  /** Extra loss from evaporation, W per m² per K above the air. */
  evap: number;
  col: string;
  /** Upper limit (snow cannot warm past melting). */
  cap?: number;
}

const SURFACES: Surface[] = [
  { value: "sand", label: "dry sand", albedo: 0.35, C: 6.4e4, evap: 0, col: "#d9b26a" },
  { value: "asphalt", label: "asphalt", albedo: 0.07, C: 1.0e5, evap: 0, col: "#3a3d44" },
  { value: "grass", label: "meadow", albedo: 0.23, C: 2.5e5, evap: 15, col: "#4f8a3a" },
  { value: "forest", label: "forest", albedo: 0.12, C: 3.0e5, evap: 25, col: "#2c5a2e" },
  { value: "sea", label: "sea", albedo: 0.06, C: 4.2e6, evap: 20, col: "#1f5d8c" },
  { value: "snow", label: "fresh snow", albedo: 0.85, C: 1.2e5, evap: 0, col: "#eef4fa", cap: 0 },
];

const AIR_T = 15;
const SNOW_START = -4;
const LOSS = 20; // W/m²K: convection plus linearised longwave
const RUN_H = 6;

/** Clear-sky direct sunlight on a surface facing the Sun (W/m²) at elevation h. */
function beam(hDeg: number): number {
  if (hDeg <= 0) return 0;
  const am = 1 / Math.sin(hDeg * DEG);
  return 1361 * Math.pow(0.7, Math.pow(am, 0.678));
}

interface Trace {
  surf: string;
  elev: number;
  pts: Array<[number, number]>;
}

export function SunHeatLab() {
  const tl = useTl();
  const [elev, setElev] = useState(55);
  const [surfId, setSurfId] = useState("sand");
  const [running, setRunning] = useState(false);
  const sim = useRef({ t: 0, T: AIR_T, pts: [[0, AIR_T]] as Array<[number, number]> });
  const traces = useRef<Trace[]>([]);
  const [tick, setTick] = useState(0);

  const surf = SURFACES.find((s) => s.value === surfId) ?? SURFACES[0];
  const onBeam = beam(elev);
  const onGround = onBeam * Math.sin(elev * DEG);
  const absorbed = onGround * (1 - surf.albedo);
  const k = LOSS + surf.evap;
  const T0 = surf.cap !== undefined ? SNOW_START : AIR_T;
  const eq = AIR_T + absorbed / k;
  const target = surf.cap !== undefined ? Math.min(eq, surf.cap) : eq;
  const initRate = ((absorbed - k * (T0 - AIR_T)) / surf.C) * 3600;

  const reset = (s: Surface = surf) => {
    const t0 = s.cap !== undefined ? SNOW_START : AIR_T;
    sim.current = { t: 0, T: t0, pts: [[0, t0]] };
    setRunning(false);
  };

  const start = () => {
    reset();
    setRunning(true);
  };

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    const sm = sim.current;
    if (running && sm.t < RUN_H) {
      // 6 hours in 12 seconds, integrated in small steps
      const simDt = dt * (RUN_H / 12) * 3600;
      const n = 30;
      for (let i = 0; i < n; i++) {
        const flux = absorbed - k * (sm.T - AIR_T);
        sm.T += (flux * (simDt / n)) / surf.C;
        if (surf.cap !== undefined) sm.T = Math.min(sm.T, surf.cap);
      }
      sm.t = Math.min(RUN_H, sm.t + simDt / 3600);
      sm.pts.push([sm.t, sm.T]);
      if (sm.t >= RUN_H) {
        traces.current = [...traces.current.slice(-4), { surf: surf.label, elev, pts: sm.pts.slice() }];
        setRunning(false);
        setTick(tick + 1);
      }
    }

    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);

    /* ---- the beam on the ground ---- */
    D.panel(ctx, 10, 10, 420, 420, "#0b1324");
    const gy = 330;
    const gcx = 220;
    // sky gradient
    const g = ctx.createLinearGradient(0, 20, 0, gy);
    g.addColorStop(0, "#0f2342");
    g.addColorStop(1, "#2a5d93");
    ctx.fillStyle = g;
    ctx.fillRect(11, 11, 418, gy - 11);
    ctx.fillStyle = surf.col;
    ctx.fillRect(11, gy, 418, 30);
    ctx.fillStyle = D.COL.soil;
    ctx.fillRect(11, gy + 30, 418, 69);
    // beam one metre wide (60 px), coming in at elevation `elev` from the left
    const w = 60;
    const fp = w / Math.sin(elev * DEG); // footprint on the ground
    const dx = Math.cos(elev * DEG);
    const dy = Math.sin(elev * DEG);
    const L = 520;
    const x1 = gcx - fp / 2;
    const x2 = gcx + fp / 2;
    ctx.save();
    ctx.beginPath();
    ctx.rect(11, 11, 418, gy - 11);
    ctx.clip();
    D.poly(ctx, [[x1, gy], [x2, gy], [x2 - dx * L, gy - dy * L], [x1 - dx * L, gy - dy * L]], "rgba(255,209,102,0.28)", "rgba(255,209,102,0.7)");
    for (let i = 1; i < 6; i++) {
      const xs = x1 + (fp * i) / 6;
      D.arrow(ctx, xs - dx * 140, gy - dy * 140, xs - dx * 6, gy - dy * 6, "rgba(255,209,102,0.85)", 1.5, 6);
    }
    ctx.restore();
    // footprint marker
    ctx.fillStyle = "rgba(253,224,71,0.85)";
    ctx.fillRect(Math.max(12, x1), gy - 3, Math.min(416, x2) - Math.max(12, x1), 5);
    D.label(ctx, `${tl("1 m of beam lands on")} ${(1 / Math.sin(elev * DEG)).toFixed(2)} m ${tl("of ground")}`, gcx, gy + 50, { size: 11, color: D.COL.text, maxW: 400 });
    // angle arc and label
    D.label(ctx, `${tl("Sun's elevation")} ${elev}°`, 26, 30, { size: 12, color: D.COL.sun, align: "left", bold: true, maxW: 380 });
    D.label(ctx, surf.label, 418, gy + 15, { size: 10, color: surf.value === "snow" || surf.value === "sand" ? "#1a1a1a" : D.COL.text, align: "right" });
    // reflected share
    const refl = onGround * surf.albedo;
    D.arrow(ctx, gcx + 20, gy - 6, gcx + 20 + dx * 70, gy - 6 - dy * 70, `rgba(221,230,240,${0.2 + 0.7 * surf.albedo})`, 1 + 4 * surf.albedo, 7);
    D.label(ctx, `${tl("reflected")} ${refl.toFixed(0)} W/m²`, Math.min(400, gcx + 26 + dx * 74), Math.max(48, gy - 14 - dy * 74), { size: 10, color: D.COL.muted, align: "left", maxW: 170 });

    /* ---- the warming curve ---- */
    D.panel(ctx, 440, 10, 450, 420);
    D.label(ctx, "surface temperature through a sunny morning", 665, 26, { size: 11, color: D.COL.muted, maxW: 430 });
    const px = 490;
    const py = 50;
    const pw = 380;
    const ph = 300;
    const tMin = -5;
    const tMax = 60;
    const X = (h: number) => px + (h / RUN_H) * pw;
    const Y = (c: number) => py + ph - ((c - tMin) / (tMax - tMin)) * ph;
    D.axes(ctx, px, py, pw, ph, "hours of sunshine", "°C");
    for (const c of [0, 15, 30, 45, 60]) {
      D.dashed(ctx, [[px, Y(c)], [px + pw, Y(c)]], "rgba(143,160,179,0.15)", 1, [2, 4]);
      D.label(ctx, `${c}`, px - 6, Y(c), { size: 9, color: D.COL.muted, align: "right", mono: true });
    }
    for (let h = 0; h <= RUN_H; h++) D.label(ctx, `${h}`, X(h), py + ph + 8, { size: 9, color: D.COL.muted, mono: true });
    D.dashed(ctx, [[px, Y(AIR_T)], [px + pw, Y(AIR_T)]], "rgba(76,201,240,0.45)", 1);
    D.label(ctx, "air 15 °C", px + pw - 4, Y(AIR_T) - 8, { size: 9, color: D.COL.sky, align: "right" });
    traces.current.forEach((tr, i) => {
      const s2 = SURFACES.find((s) => s.label === tr.surf);
      D.curve(ctx, tr.pts.map(([h, c]) => [X(h), Y(c)]), s2 ? s2.col === "#3a3d44" ? "#9aa3b2" : s2.col : D.COL.muted, 1.5);
      const [lh, lc] = tr.pts[tr.pts.length - 1];
      D.label(ctx, `${tl(tr.surf)} ${tr.elev}°`, X(lh) - 4, Y(lc) - 8 - (i % 2) * 10, { size: 9, color: D.COL.muted, align: "right" });
    });
    if (sm.pts.length > 1) D.curve(ctx, sm.pts.map(([h, c]) => [X(h), Y(c)]), D.COL.accent, 2.8);
    D.dot(ctx, X(sm.t), Y(sm.T), 5, D.COL.accent);
    D.meter(ctx, 490, 378, 120, "absorbed", `${absorbed.toFixed(0)} W/m²`, D.COL.accent);
    D.meter(ctx, 620, 378, 120, "surface now", `${sm.T.toFixed(1)} °C`, D.COL.warm);
    D.meter(ctx, 750, 378, 120, "time", `${sm.t.toFixed(1)} h`, D.COL.muted);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A one-metre beam of sunlight striking a patch of ground at a chosen angle, and a chart of that ground's surface temperature through a sunny morning"
      />
      <Controls>
        <Slider label="Sun's elevation" min={5} max={90} step={1} value={elev} onChange={(v) => { setElev(v); reset(); }} fmt={(v) => `${v}°`} />
        <Segmented
          label="Surface"
          options={SURFACES.map((s) => ({ value: s.value, label: s.label }))}
          value={surfId}
          onChange={(v) => {
            setSurfId(v);
            reset(SURFACES.find((s) => s.value === v));
          }}
        />
        <div className="ctl-row">
          <label>{tl("Morning")}</label>
          <div className="seg">
            <button type="button" className="seg-btn" onClick={start}>
              {tl("▶ Run 6 hours")}
            </button>
            <button
              type="button"
              className="seg-btn"
              onClick={() => {
                traces.current = [];
                reset();
                setTick(tick + 1);
              }}
            >
              {tl("Clear chart")}
            </button>
          </div>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Sunlight on the beam" value={`${onBeam.toFixed(0)} W/m²`} />
        <Readout label="Sunlight per m² of ground" value={`${onGround.toFixed(0)} W/m²`} />
        <Readout label="Albedo" value={surf.albedo.toFixed(2)} />
        <Readout label="Absorbed" value={`${absorbed.toFixed(0)} W/m²`} tone="amber" />
        <Readout label="Warming in the first hour" value={`${initRate >= 0 ? "+" : ""}${initRate.toFixed(1)} °C/h`} />
        <Readout label="Temperature it heads for" value={`${target.toFixed(0)} °C`} tone="good" />
      </Readouts>
    </>
  );
}

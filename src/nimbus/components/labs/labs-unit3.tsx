"use client";

import { useRef, useState } from "react";
import SimCanvas, { hitRadius, type PointerInfo, type SimView } from "@/shared/SimCanvas";
import { TouchHint, useTightTouch } from "@/nimbus/components/labs/touch";
import { Controls, Readout, Readouts, Segmented, Slider, useTl } from "@/nimbus/components/controls";
import { clamp, rng } from "@/nimbus/lib/sim/helpers";
import * as D from "@/nimbus/lib/sim/draw";
import { usePressureLetter } from "./compass";

/** "from the south-west"-style name for the direction a wind comes from (degrees). */
const FROM_NAMES = [
  "from the north",
  "from the north-east",
  "from the east",
  "from the south-east",
  "from the south",
  "from the south-west",
  "from the west",
  "from the north-west",
];
export function fromName(deg: number): string {
  return FROM_NAMES[Math.round((((deg % 360) + 360) % 360) / 45) % 8];
}

/* =====================================================================
 * Lab 3.1 — A front comes to town: a cross-section through a warm or cold
 * front sliding past a town, and what the town's observer sees.
 * ===================================================================== */

interface Obs {
  sky: string;
  weather: string;
  T: number;
  Td: number;
  p: number;
  trend: string;
  wind: number; // direction from, degrees (northern hemisphere)
  rain: boolean;
}

function observe(kind: "warm" | "cold", d: number): Obs {
  if (kind === "warm") {
    const T = d > 0 ? 7 + Math.max(0, 1 - d / 300) : 13;
    const Td = d > 0 ? 3 + 3 * Math.max(0, 1 - d / 300) : 11.5;
    const p = d > 0 ? 1014 - 12 * Math.max(0, 1 - d / 900) : 1002 + Math.min(1, -d / 400) * 0.5;
    const trend = d > 0 && d < 900 ? "falling steadily" : d <= 0 ? "about steady" : "steady";
    const wind = d > 0 ? 160 - 30 * Math.max(0, d / 900 - 0.2) : 215;
    if (d > 900) return { sky: "clear or fair-weather cumulus", weather: "dry", T, Td, p, trend, wind, rain: false };
    if (d > 650) return { sky: "cirrus, thickening from the west", weather: "dry", T, Td, p, trend, wind, rain: false };
    if (d > 450) return { sky: "cirrostratus — a halo round the Sun", weather: "dry", T, Td, p, trend, wind, rain: false };
    if (d > 300) return { sky: "altostratus — a watery sun", weather: "dry, darkening", T, Td, p, trend, wind, rain: false };
    if (d > 0) return { sky: "nimbostratus", weather: "steady rain", T, Td, p, trend, wind, rain: true };
    if (d > -150) return { sky: "low stratus", weather: "drizzle", T, Td, p, trend, wind, rain: true };
    return { sky: "stratocumulus", weather: "dry, mild and muggy", T, Td, p, trend, wind, rain: false };
  }
  const T = d > 0 ? 15 : d > -60 ? 11 : 9;
  const Td = d > 0 ? 13 : d > -60 ? 7 : 2;
  const p = d > 0 ? 1004 - 4 * Math.max(0, 1 - d / 300) : 1000 + Math.min(12, (-d / 400) * 12);
  const trend = d > 30 ? "falling slowly" : d > -20 ? "bottoming out" : "rising sharply";
  const wind = d > 0 ? 220 : d > -60 ? 270 : 300;
  if (d > 150) return { sky: "stratocumulus, hazy", weather: "dry, warm and humid", T, Td, p, trend, wind, rain: false };
  if (d > 30) return { sky: "a dark wall of cloud to the west", weather: "dry, wind rising", T, Td, p, trend, wind, rain: false };
  if (d > -60) return { sky: "cumulonimbus", weather: "squall: heavy rain, gusts, maybe thunder", T, Td, p, trend, wind, rain: true };
  if (d > -200) return { sky: "clearing, cumulus", weather: "a few showers, very clear air", T, Td, p, trend, wind, rain: false };
  return { sky: "fair-weather cumulus", weather: "dry, cool and clear", T, Td, p, trend, wind, rain: false };
}

export function FrontLab() {
  const tl = useTl();
  const [kind, setKind] = useState<"warm" | "cold">("warm");
  const [d, setD] = useState(800);
  const [hemi, setHemi] = useState<"north" | "south">("north");
  const [playing, setPlaying] = useState(false);
  const pos = useRef(800);

  const o = observe(kind, d);
  // mirror the wind for the southern hemisphere: north and south swap
  const windDir = hemi === "north" ? o.wind : (540 - o.wind) % 360;
  const sx = (km: number) => 300 + km * 0.4; // km relative to the town
  const zy = (km: number) => 390 - km * 32;

  const draw = (ctx: CanvasRenderingContext2D, dt: number, t: number) => {
    if (playing) {
      pos.current -= dt * (kind === "warm" ? 60 : 90);
      if (pos.current < -400) pos.current = 900;
      const r = Math.round(pos.current);
      if (r !== d) setD(r);
    }
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 590, 420, "#0c1a30");
    ctx.save();
    ctx.beginPath();
    ctx.rect(11, 11, 588, 418);
    ctx.clip();

    const xf = sx(-d); // where the front touches the ground
    const slope = kind === "warm" ? 1 / 150 : 1 / 70;
    // the cold air wedge
    const wedge: Array<[number, number]> = [];
    if (kind === "warm") {
      for (let x = xf; x <= 620; x += 4) wedge.push([x, zy(((x - xf) / 0.4) * slope)]);
      D.poly(ctx, [[xf, zy(0)], ...wedge, [620, zy(0)]], "rgba(90,169,240,0.22)");
      ctx.fillStyle = "rgba(242,109,109,0.10)";
      ctx.fillRect(0, 0, xf, zy(0));
    } else {
      for (let x = xf; x >= -20; x -= 4) wedge.push([x, zy(((xf - x) / 0.4) * slope)]);
      D.poly(ctx, [[xf, zy(0)], ...wedge, [-20, zy(0)]], "rgba(90,169,240,0.22)");
      ctx.fillStyle = "rgba(242,109,109,0.10)";
      ctx.fillRect(xf, 0, 620 - xf, zy(0));
    }
    D.curve(ctx, wedge, kind === "warm" ? D.COL.warm : D.COL.cold, 2.5);
    const lx = (x: number) => clamp(x, 70, 540);
    // these two captions are up to 170 wide: keep their centre that far from the panel's edges
    if (kind === "warm") D.label(ctx, "warm air glides up", clamp(xf + 160, 100, 525), zy(9), { size: 11, color: D.COL.text, bold: true, maxW: 170 });
    else D.label(ctx, "cold air pushes under", clamp(xf - 150, 100, 525), zy(1.4), { size: 11, color: D.COL.text, bold: true, maxW: 170 });
    D.label(ctx, "cold air", lx(kind === "warm" ? xf + 240 : xf - 150), zy(kind === "warm" ? 0.5 : 0.6), { size: 11, color: D.COL.cold, bold: true });
    D.label(ctx, "warm air", lx(kind === "warm" ? xf + 40 : xf + 150), zy(kind === "warm" ? 7.5 : 0.6), { size: 11, color: D.COL.warm, bold: true });
    // clouds along the frontal surface
    const r = rng(7);
    if (kind === "warm") {
      for (let km = 0; km < 950; km += 12) {
        const x = xf + km * 0.4;
        const z = km * slope;
        const thick = km < 300 ? Math.max(0.6, 6 - z) : km < 450 ? 1.2 : km < 650 ? 0.5 : 0.25;
        const alpha = km < 300 ? 0.8 : km < 450 ? 0.6 : km < 650 ? 0.35 : 0.3;
        D.glow(ctx, x, zy(z + thick / 2), 14 + thick * 12, `rgba(${km < 300 ? "150,160,175" : "225,232,240"},1)`, alpha);
        if (km < 300 && r() < 0.9) for (let k = 0; k < 2; k++) D.wire(ctx, [[x + r() * 6, zy(z) + 4 + r() * 10], [x + r() * 6 - 3, zy(0)]], "rgba(124,196,255,0.25)", 1);
      }
      D.label(ctx, "Ns", xf + 150 * 0.4, zy(2.2), { size: 11, bold: true, color: "#1b2330" });
      D.label(ctx, "As", xf + 380 * 0.4, zy(3.6), { size: 11, bold: true, color: "#1b2330" });
      D.label(ctx, "Cs", xf + 550 * 0.4, zy(4.9), { size: 11, bold: true, color: D.COL.text });
      D.label(ctx, "Ci", xf + 780 * 0.4, zy(6.4), { size: 11, bold: true, color: D.COL.text });
    } else {
      // a band of cumulonimbus at the front, cumulus behind
      for (let k = 0; k < 14; k++) {
        const x = xf - 10 + k * 4;
        D.glow(ctx, x, zy(1 + k * 0.6), 40, "rgba(150,160,175,1)", 0.75);
      }
      ctx.fillStyle = "rgba(210,218,228,0.85)";
      ctx.beginPath();
      ctx.ellipse(xf + 20, zy(9.2), 70, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      for (let k = 0; k < 18; k++) D.wire(ctx, [[xf - 30 + k * 4, zy(1)], [xf - 34 + k * 4, zy(0)]], "rgba(124,196,255,0.5)", 1.5);
      D.label(ctx, "Cb", xf + 2, zy(4), { size: 12, bold: true, color: "#1b2330" });
      for (let k = 1; k < 6; k++) D.glow(ctx, xf - 60 - k * 70, zy(1.4), 18, "rgba(230,236,243,1)", 0.8);
      D.label(ctx, "Cu", xf - 200, zy(2.2), { size: 11, bold: true, color: D.COL.text });
      D.label(ctx, "Sc", xf + 200, zy(1.6), { size: 11, bold: true, color: D.COL.text });
    }
    ctx.restore();
    // ground, the town and the front symbol
    ctx.fillStyle = D.COL.ground;
    ctx.fillRect(11, zy(0), 588, 18);
    for (let k = 0; k < 5; k++) {
      ctx.fillStyle = "#cfd6df";
      ctx.fillRect(sx(0) - 14 + k * 6, zy(0) - 8 - (k % 2) * 5, 5, 8 + (k % 2) * 5);
    }
    D.label(ctx, "town", sx(0), zy(0) + 9, { size: 10, bold: true, color: D.COL.text });
    if (xf > 15 && xf < 595) {
      const col = kind === "warm" ? D.COL.warm : D.COL.cold;
      D.dot(ctx, xf, zy(0) - 2, 4, col);
      if (kind === "warm") {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.arc(xf, zy(0) - 4, 6, Math.PI, 0);
        ctx.fill();
      } else {
        D.poly(ctx, [[xf - 6, zy(0) - 2], [xf + 6, zy(0) - 2], [xf, zy(0) - 12]], col);
      }
    }
    D.label(ctx, "front moves →", 24, 24, { size: 11, color: D.COL.muted, align: "left" });
    D.label(ctx, "height ×100", 590, 24, { size: 9, color: D.COL.muted, align: "right" });
    for (const km of [-600, -300, 0, 300, 600]) D.label(ctx, `${km} km`, sx(km), 422, { size: 9, color: D.COL.muted, mono: true });

    /* ---- the town's view ---- */
    D.panel(ctx, 610, 10, 280, 420);
    D.label(ctx, "in the town", 750, 26, { size: 12, bold: true, color: D.COL.accent });
    const skyCol = o.rain ? "#4b5666" : o.sky.startsWith("clear") || o.sky.startsWith("fair") ? "#3a74b5" : "#5a7799";
    ctx.fillStyle = skyCol;
    ctx.fillRect(626, 40, 248, 110);
    // what the sky looks like from the town
    ctx.save();
    ctx.beginPath();
    ctx.rect(626, 40, 248, 110);
    ctx.clip();
    const sk = o.sky;
    if (sk.startsWith("cirrus")) for (let k = 0; k < 7; k++) D.wire(ctx, [[640 + k * 34, 60 + (k % 3) * 18], [670 + k * 34, 52 + (k % 3) * 18], [684 + k * 34, 56 + (k % 3) * 18]], "rgba(240,246,255,0.7)", 2);
    if (sk.startsWith("cirrostratus")) {
      ctx.fillStyle = "rgba(235,240,248,0.35)";
      ctx.fillRect(626, 40, 248, 110);
      D.dot(ctx, 750, 95, 9, "#fff7d6");
      D.ring(ctx, 750, 95, 44, "rgba(255,255,255,0.55)", 2);
    }
    if (sk.startsWith("altostratus")) {
      ctx.fillStyle = "rgba(170,180,195,0.6)";
      ctx.fillRect(626, 40, 248, 110);
      D.glow(ctx, 750, 95, 22, "rgba(255,250,230,1)", 0.6);
    }
    if (sk.includes("cumulus") || sk.startsWith("clear")) for (let k = 0; k < 4; k++) D.glow(ctx, 660 + k * 60, 110 - (k % 2) * 20, 22, "rgba(245,248,252,1)", 0.9);
    if (sk.startsWith("stratocumulus")) for (let k = 0; k < 7; k++) D.glow(ctx, 640 + k * 38, 70 + (k % 2) * 10, 30, "rgba(200,208,218,1)", 0.8);
    if (sk.startsWith("cumulonimbus") || sk.startsWith("a dark wall")) {
      ctx.fillStyle = "rgba(40,46,58,0.8)";
      ctx.fillRect(626, 40, sk.startsWith("a dark") ? 110 : 248, 110);
      if (sk.startsWith("cumulonimbus") && Math.sin(t * 3) > 0.92) D.wire(ctx, [[760, 44], [750, 80], [764, 84], [748, 140]], "#fff8b0", 2.5);
    }
    ctx.restore();
    if (o.rain) for (let k = 0; k < 40; k++) D.wire(ctx, [[630 + ((k * 37 + t * 200) % 240), 44 + ((k * 53 + t * 300) % 100)], [626 + ((k * 37 + t * 200) % 240), 54 + ((k * 53 + t * 300) % 100)]], "rgba(124,196,255,0.7)", 1.2);
    D.wrapText(ctx, o.sky, 634, 164, 232, 15, { size: 12, bold: true, color: D.COL.text });
    D.wrapText(ctx, o.weather, 634, 200, 232, 15, { size: 11, color: o.rain ? D.COL.rain : D.COL.muted });
    D.meter(ctx, 626, 238, 120, "temperature", `${o.T.toFixed(1)} °C`, D.COL.warm);
    D.meter(ctx, 754, 238, 120, "dew point", `${o.Td.toFixed(1)} °C`, D.COL.cold);
    D.meter(ctx, 626, 286, 120, "pressure", `${o.p.toFixed(0)} hPa`, D.COL.accent);
    D.meter(ctx, 754, 286, 120, "wind from", `${Math.round(windDir)}°`, D.COL.good);
    D.wrapText(ctx, `${tl("Barometer")}: ${tl(o.trend)}`, 634, 344, 232, 15, { size: 11, color: D.COL.text });
    D.wrapText(ctx, `${tl("Wind")}: ${tl(fromName(windDir))}`, 634, 364, 232, 15, { size: 11, color: D.COL.text });
    D.label(ctx, `${tl("front is")} ${d > 0 ? `${d} km ${tl("away")}` : `${-d} km ${tl("past")}`}`, 750, 408, { size: 11, color: D.COL.muted, maxW: 260 });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A cross-section through a warm or cold front moving past a town, with the clouds along the frontal surface and the town's temperature, pressure, wind and weather"
      />
      <Controls>
        <Segmented
          label="Front"
          options={[
            { value: "warm", label: "warm front" },
            { value: "cold", label: "cold front" },
          ]}
          value={kind}
          onChange={(k) => {
            setKind(k);
            const start = k === "warm" ? 800 : 400;
            pos.current = start;
            setD(start);
          }}
        />
        <Slider
          label="Front's distance from town"
          min={-400}
          max={900}
          step={10}
          value={d}
          onChange={(v) => {
            pos.current = v;
            setD(v);
          }}
          fmt={(v) => (v >= 0 ? `${v} km ${tl("away")}` : `${-v} km ${tl("past")}`)}
        />
        <Segmented
          label="Hemisphere"
          options={[
            { value: "north", label: "northern hemisphere" },
            { value: "south", label: "southern hemisphere" },
          ]}
          value={hemi}
          onChange={setHemi}
        />
        <div className="ctl-row">
          <label>{tl("Motion")}</label>
          <div className="seg">
            <button
              type="button"
              className={`seg-btn${playing ? " active" : ""}`}
              onClick={() => {
                pos.current = d;
                setPlaying(!playing);
              }}
            >
              {tl(playing ? "⏸ Pause" : "▶ Play")}
            </button>
          </div>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Sky" value={o.sky} />
        <Readout label="Weather" value={o.weather} tone={o.rain ? "warn" : undefined} />
        <Readout label="Temperature" value={`${o.T.toFixed(1)} °C`} />
        <Readout label="Pressure" value={`${o.p.toFixed(0)} hPa, ${tl(o.trend)}`} tone="amber" />
        <Readout label="Wind" value={`${tl(fromName(windDir))} (${Math.round(windDir)}°)`} tone="good" />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.2 — Read the isobars: a smooth pressure field with a low and a
 * high, contoured every 4 hPa; guess the wind at a station, then check
 * against the geostrophic and surface winds.
 * ===================================================================== */

const MAP_W = 600;
const MAP_H = 440;
const KM_PER_PX = 3.5;
const LOW = { x: 210, y: 170 };
const HIGH = { x: 470, y: 310 };

function pressureAt(x: number, y: number, depth: number, highAmp: number): number {
  const rl = ((x - LOW.x) ** 2 + (y - LOW.y) ** 2) / 160 ** 2;
  const rh = ((x - HIGH.x) ** 2 + (y - HIGH.y) ** 2) / 200 ** 2;
  // a gentle west–east background gradient keeps the field from being too symmetric
  return 1014 - depth * Math.exp(-rl) + highAmp * Math.exp(-rh) + (y - 220) * 0.012;
}

/** Wind vector (east, north) in m/s at a map point. */
function windAt(x: number, y: number, depth: number, highAmp: number, south: boolean, surface: "none" | "sea" | "land") {
  const h = 2;
  const dpdx = (pressureAt(x + h, y, depth, highAmp) - pressureAt(x - h, y, depth, highAmp)) / (2 * h);
  const dpdyS = (pressureAt(x, y + h, depth, highAmp) - pressureAt(x, y - h, depth, highAmp)) / (2 * h);
  const gx = (dpdx * 100) / (KM_PER_PX * 1000); // Pa per m, towards east
  const gy = (-dpdyS * 100) / (KM_PER_PX * 1000); // towards north
  const f = (south ? -1 : 1) * 1.117e-4;
  let u = -gy / (1.2 * f);
  let v = gx / (1.2 * f);
  const sp = Math.hypot(u, v);
  if (sp > 60) {
    u *= 60 / sp;
    v *= 60 / sp;
  }
  if (surface === "none") return { u, v };
  const ang = ((surface === "sea" ? 20 : 35) * Math.PI) / 180 * (south ? -1 : 1);
  const k = surface === "sea" ? 0.7 : 0.5;
  return { u: k * (u * Math.cos(ang) - v * Math.sin(ang)), v: k * (u * Math.sin(ang) + v * Math.cos(ang)) };
}

/** Marching squares for one contour level; returns screen-space segments. */
function contour(level: number, depth: number, highAmp: number): Array<[[number, number], [number, number]]> {
  const step = 10;
  const segs: Array<[[number, number], [number, number]]> = [];
  const val = (x: number, y: number) => pressureAt(x, y, depth, highAmp) - level;
  for (let y = 0; y < MAP_H; y += step) {
    for (let x = 0; x < MAP_W; x += step) {
      const c = [val(x, y), val(x + step, y), val(x + step, y + step), val(x, y + step)];
      const pts: Array<[number, number]> = [];
      const edge = (a: number, b: number, p1: [number, number], p2: [number, number]) => {
        if ((a < 0) !== (b < 0)) {
          const tt = a / (a - b);
          pts.push([p1[0] + (p2[0] - p1[0]) * tt, p1[1] + (p2[1] - p1[1]) * tt]);
        }
      };
      edge(c[0], c[1], [x, y], [x + step, y]);
      edge(c[1], c[2], [x + step, y], [x + step, y + step]);
      edge(c[2], c[3], [x + step, y + step], [x, y + step]);
      edge(c[3], c[0], [x, y + step], [x, y]);
      if (pts.length >= 2) segs.push([pts[0], pts[1]]);
      if (pts.length === 4) segs.push([pts[2], pts[3]]);
    }
  }
  return segs;
}

export function IsobarLab() {
  const tl = useTl();
  const P = usePressureLetter();
  const [depth, setDepth] = useState(26);
  const [highAmp, setHighAmp] = useState(14);
  const [hemi, setHemi] = useState<"north" | "south">("north");
  const [surface, setSurface] = useState<"sea" | "land">("land");
  const [station, setStation] = useState({ x: 230, y: 300 });
  const [guess, setGuess] = useState(90); // direction the wind blows towards, degrees (0 = north)
  const [guessKmh, setGuessKmh] = useState(30);
  const [revealed, setRevealed] = useState(false);
  const aiming = useRef(false);

  const south = hemi === "south";
  const geo = windAt(station.x, station.y, depth, highAmp, south, "none");
  const sfc = windAt(station.x, station.y, depth, highAmp, south, surface);
  const toDeg = (u: number, v: number) => ((Math.atan2(u, v) * 180) / Math.PI + 360) % 360; // towards
  const sfcTo = toDeg(sfc.u, sfc.v);
  const sfcFrom = (sfcTo + 180) % 360;
  const sfcKmh = Math.hypot(sfc.u, sfc.v) * 3.6;
  const geoKmh = Math.hypot(geo.u, geo.v) * 3.6;
  let err = Math.abs(guess - sfcTo) % 360;
  if (err > 180) err = 360 - err;
  const pHere = pressureAt(station.x, station.y, depth, highAmp);

  const levels: number[] = [];
  for (let l = 976; l <= 1036; l += 4) levels.push(l);
  const iso = levels.map((l) => ({ l, segs: contour(l, depth, highAmp) }));

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    ctx.fillStyle = surface === "sea" ? "#0f2a44" : "#1c2a1c";
    ctx.fillRect(0, 0, MAP_W, MAP_H);
    for (const { l, segs } of iso) {
      ctx.strokeStyle = l % 20 === 0 ? "rgba(221,230,240,0.75)" : "rgba(221,230,240,0.4)";
      ctx.lineWidth = l % 20 === 0 ? 1.6 : 1;
      ctx.beginPath();
      for (const [a, b] of segs) {
        ctx.moveTo(a[0], a[1]);
        ctx.lineTo(b[0], b[1]);
      }
      ctx.stroke();
      if (segs.length > 6) {
        const [a] = segs[Math.floor(segs.length * 0.3)];
        // an isobar that starts at the map's edge keeps its number inside the map
        D.label(ctx, `${l}`, clamp(a[0], 16, MAP_W - 16), clamp(a[1], 8, MAP_H - 8), { size: 9, color: D.COL.muted, mono: true });
      }
    }
    D.label(ctx, P("low"), LOW.x, LOW.y, { size: 26, bold: true, color: D.COL.bad });
    D.label(ctx, P("high"), HIGH.x, HIGH.y, { size: 26, bold: true, color: D.COL.sky });
    D.label(ctx, `${tl("isobars every 4 hPa")} · ${tl(south ? "southern hemisphere" : "northern hemisphere")}`, 12, 14, { size: 10, color: D.COL.muted, align: "left", maxW: 560 });
    // scale bar
    D.wire(ctx, [[460, 420], [460 + 500 / KM_PER_PX, 420]], D.COL.text, 2);
    D.label(ctx, "500 km", 460 + 250 / KM_PER_PX, 410, { size: 9, color: D.COL.text });

    // the station and the guess
    const { x, y } = station;
    D.dot(ctx, x, y, 6, D.COL.accent);
    D.ring(ctx, x, y, 60, "rgba(253,224,71,0.25)", 1);
    const gl = 20 + guessKmh * 0.6;
    const gr = (guess * Math.PI) / 180;
    D.arrow(ctx, x, y, x + gl * Math.sin(gr), y - gl * Math.cos(gr), D.COL.accent, 3, 10);
    D.label(ctx, "your forecast", x + 10, y + 16, { size: 9, color: D.COL.accent, align: "left" });
    if (revealed) {
      const scale = 1.2;
      const gk = (u: number, v: number) => [x + u * 3.6 * scale * 0.6, y - v * 3.6 * scale * 0.6] as [number, number];
      D.arrow(ctx, x, y, ...gk(geo.u, geo.v), "rgba(221,230,240,0.7)", 1.5, 8);
      D.arrow(ctx, x, y, ...gk(sfc.u, sfc.v), D.COL.good, 3.5, 11);
    }

    /* ---- result panel ---- */
    D.panel(ctx, 610, 10, 280, 420);
    D.label(ctx, "station", 750, 26, { size: 12, bold: true, color: D.COL.accent });
    D.meter(ctx, 626, 40, 248, "pressure here", `${pHere.toFixed(1)} hPa`, D.COL.accent);
    D.meter(ctx, 626, 88, 248, "your forecast", `${tl(fromName((guess + 180) % 360))}, ${guessKmh} km/h`, D.COL.accent);
    if (revealed) {
      D.meter(ctx, 626, 136, 248, "surface wind", `${tl(fromName(sfcFrom))}, ${sfcKmh.toFixed(0)} km/h`, D.COL.good);
      D.meter(ctx, 626, 184, 248, "geostrophic wind aloft", `${geoKmh.toFixed(0)} km/h`, D.COL.text);
      D.meter(ctx, 626, 232, 248, "direction off by", `${err.toFixed(0)}°`, err < 25 ? D.COL.good : err < 60 ? D.COL.amber : D.COL.bad);
      D.wrapText(ctx, err < 25 ? "Spot on: along the isobars, angled in towards the low." : "Check: back to the wind, where should the low be?", 626, 296, 248, 15, { size: 11, color: D.COL.text });
    } else {
      D.wrapText(ctx, "Drag around the station to aim, set the speed, then press Check. Click elsewhere on the map to move the station.", 626, 150, 248, 15, { size: 11, color: D.COL.muted });
    }
    D.label(ctx, "thin arrow: geostrophic · green: surface", 750, 412, { size: 9, color: D.COL.muted, maxW: 260 });
  };

  const handle = (p: PointerInfo, down: boolean) => {
    if (p.x > MAP_W) return;
    const dist = Math.hypot(p.x - station.x, p.y - station.y);
    // the aiming zone around the station stays at least a thumb wide on a small screen
    if (down && dist > hitRadius(p, 70, 28)) {
      setStation({ x: Math.round(clamp(p.x, 10, MAP_W - 10)), y: Math.round(clamp(p.y, 24, MAP_H - 10)) });
      setRevealed(false);
      aiming.current = false;
      return;
    }
    if (down) aiming.current = true;
    if (aiming.current && dist > 6) {
      const ang = ((Math.atan2(p.x - station.x, -(p.y - station.y)) * 180) / Math.PI + 360) % 360;
      setGuess(Math.round(ang / 5) * 5);
      setRevealed(false);
    }
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onPointerDown={(p) => handle(p, true)}
        onPointerMove={(p) => handle(p, false)}
        onPointerUp={() => (aiming.current = false)}
        label="A surface weather map with isobars around a low and a high, a station where you aim a forecast wind arrow, and the true geostrophic and surface winds"
      />
      <Controls>
        <Slider label="Your speed guess" min={0} max={120} step={5} value={guessKmh} onChange={(v) => { setGuessKmh(v); setRevealed(false); }} fmt={(v) => `${v} km/h`} />
        <Slider label="Depth of the low" min={8} max={40} step={1} value={depth} onChange={(v) => { setDepth(v); setRevealed(false); }} fmt={(v) => `${1014 - v} hPa`} />
        <Slider label="Strength of the high" min={0} max={24} step={1} value={highAmp} onChange={(v) => { setHighAmp(v); setRevealed(false); }} fmt={(v) => `${1014 + v} hPa`} />
        <Segmented
          label="Hemisphere"
          options={[
            { value: "north", label: "northern hemisphere" },
            { value: "south", label: "southern hemisphere" },
          ]}
          value={hemi}
          onChange={(h) => {
            setHemi(h);
            setRevealed(false);
          }}
        />
        <Segmented
          label="Surface"
          options={[
            { value: "sea", label: "over sea" },
            { value: "land", label: "over land" },
          ]}
          value={surface}
          onChange={(s) => {
            setSurface(s);
            setRevealed(false);
          }}
        />
        <div className="ctl-row">
          <label>{tl("Forecast")}</label>
          <div className="seg">
            <button type="button" className="seg-btn active" onClick={() => setRevealed(true)}>
              {tl("Check")}
            </button>
          </div>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Pressure at the station" value={`${pHere.toFixed(1)} hPa`} />
        <Readout label="Your forecast" value={`${tl(fromName((guess + 180) % 360))}, ${guessKmh} km/h`} tone="amber" />
        <Readout label="Surface wind" value={revealed ? `${tl(fromName(sfcFrom))}, ${sfcKmh.toFixed(0)} km/h` : "?"} tone="good" />
        <Readout label="Direction off by" value={revealed ? `${err.toFixed(0)}°` : "?"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.3 — Gauge and logbook practice: a rain-gauge calculator and a
 * fortnight of twice-daily readings to test "falling pressure, then rain".
 * ===================================================================== */

interface Reading {
  day: number;
  p: number;
  rain: number;
}

/** A fixed, plausible fortnight: four lows (one passing dry) and a high. */
const LOG: Reading[] = (() => {
  const lows = [
    { t: 2.6, depth: 17, w: 1.1, rain: 9 },
    { t: 6.1, depth: 11, w: 0.9, rain: 6 },
    { t: 10.4, depth: 22, w: 1.0, rain: 14 },
    { t: 12.9, depth: 7, w: 0.6, rain: 0 }, // a weak trough that passes dry
  ];
  const out: Reading[] = [];
  for (let i = 0; i < 28; i++) {
    const day = i * 0.5 + 7 / 24;
    let p = 1017 + 7 * Math.exp(-(((day - 8.2) / 1.3) ** 2));
    let rain = 0;
    for (const l of lows) {
      p -= l.depth * Math.exp(-(((day - l.t) / l.w) ** 2));
      rain += l.rain * Math.exp(-(((day - l.t + 0.2) / 0.45) ** 2));
    }
    if (Math.abs(day - 8.8) < 0.3) rain += 2.4; // a summer shower under high pressure, with no warning
    out.push({ day, p: Math.round(p * 10) / 10, rain: rain < 0.3 ? 0 : Math.round(rain * 10) / 10 });
  }
  return out;
})();

export function StationLogLab() {
  const tl = useTl();
  const [diam, setDiam] = useState(10);
  const [vol, setVol] = useState(157);
  const [sel, setSel] = useState(4);
  // a press on the log can slide to the reading meant: two readings a day are closer together than a fingertip
  const scrubbing = useRef(false);
  const [tight, watchTouch] = useTightTouch(500 / 28);

  const area = Math.PI * (diam / 2) ** 2;
  const mm = (vol * 10) / area;
  const cur = LOG[sel];
  const change = sel > 0 ? cur.p - LOG[sel - 1].p : 0;
  const next24 = LOG.slice(sel + 1, sel + 3).reduce((s, r) => s + r.rain, 0);
  let falls = 0;
  let fallsWet = 0;
  for (let i = 1; i < LOG.length - 1; i++) {
    if (LOG[i].p - LOG[i - 1].p <= -3) {
      falls++;
      if (LOG.slice(i, i + 3).some((r) => r.rain > 0)) fallsWet++;
    }
  }

  const GX = 360;
  const GW = 500;
  const X = (day: number) => GX + (day / 14) * GW;
  const PY = (p: number) => 60 + ((1030 - p) / 45) * 250;

  const draw = (ctx: CanvasRenderingContext2D, _dt: number, _t: number, view: SimView) => {
    watchTouch(view);
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);

    /* ---- the rain gauge ---- */
    D.panel(ctx, 10, 10, 300, 420);
    D.label(ctx, "rain-gauge calculator", 160, 26, { size: 12, bold: true, color: D.COL.accent });
    const fw = 40 + diam * 9;
    const cx = 160;
    // funnel
    D.poly(ctx, [[cx - fw / 2, 70], [cx + fw / 2, 70], [cx + 16, 140], [cx - 16, 140]], "rgba(200,240,255,0.15)", D.COL.ice, 1.5);
    D.label(ctx, `${diam} cm`, cx, 58, { size: 11, color: D.COL.text, mono: true });
    D.wire(ctx, [[cx - fw / 2, 64], [cx + fw / 2, 64]], D.COL.muted, 1);
    // collector with water
    ctx.strokeStyle = D.COL.ice;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(cx - 40, 140, 80, 200);
    const level = clamp(vol / 1000, 0, 1) * 196;
    ctx.fillStyle = "rgba(76,140,220,0.6)";
    ctx.fillRect(cx - 38, 338 - level, 76, level);
    D.label(ctx, `${vol} mL`, cx, 330 - level, { size: 11, color: D.COL.text, mono: true });
    D.meter(ctx, 40, 360, 240, "rainfall", `${mm.toFixed(1)} mm`, D.COL.accent);

    /* ---- the logbook ---- */
    D.panel(ctx, 320, 10, 570, 420);
    D.label(ctx, "a fortnight's log: pressure (line) and rain (bars)", 605, 26, { size: 11, color: D.COL.muted, maxW: 540 });
    D.axes(ctx, GX, 60, GW, 250, "day", "hPa");
    for (const p of [990, 1000, 1010, 1020, 1030]) {
      D.dashed(ctx, [[GX, PY(p)], [GX + GW, PY(p)]], "rgba(143,160,179,0.15)", 1, [2, 4]);
      D.label(ctx, `${p}`, GX - 6, PY(p), { size: 9, color: D.COL.muted, align: "right", mono: true });
    }
    for (let dd = 0; dd <= 14; dd += 2) D.label(ctx, `${dd}`, X(dd), 318, { size: 9, color: D.COL.muted, mono: true });
    // rain bars hang from the bottom
    for (const r of LOG) {
      if (r.rain > 0) {
        ctx.fillStyle = "rgba(124,196,255,0.7)";
        ctx.fillRect(X(r.day) - 6, 310 - r.rain * 6, 12, r.rain * 6);
      }
    }
    // falls of 3 hPa or more are marked
    for (let i = 1; i < LOG.length; i++) {
      if (LOG[i].p - LOG[i - 1].p <= -3) D.dot(ctx, X(LOG[i].day), PY(LOG[i].p) - 10, 3, D.COL.bad);
    }
    D.curve(ctx, LOG.map((r) => [X(r.day), PY(r.p)]), D.COL.accent, 2.2);
    for (const r of LOG) D.dot(ctx, X(r.day), PY(r.p), 2.5, D.COL.accent);
    // the selected reading and its next 24 h
    ctx.fillStyle = "rgba(71,194,107,0.12)";
    ctx.fillRect(X(cur.day), 60, X(cur.day + 1) - X(cur.day), 250);
    D.ring(ctx, X(cur.day), PY(cur.p), 7, D.COL.good, 2);
    D.label(ctx, "● fall of 3 hPa or more in 12 h", GX, 340, { size: 10, color: D.COL.bad, align: "left" });
    D.label(ctx, "green band: the next 24 hours", GX + GW, 340, { size: 10, color: D.COL.good, align: "right" });
    D.meter(ctx, 340, 362, 170, "pressure change, last 12 h", `${change > 0 ? "+" : ""}${change.toFixed(1)} hPa`, change <= -3 ? D.COL.bad : D.COL.text);
    D.meter(ctx, 520, 362, 170, "rain in the next 24 h", `${next24.toFixed(1)} mm`, D.COL.rain);
    D.meter(ctx, 700, 362, 170, "falls followed by rain", `${fallsWet} / ${falls}`, D.COL.good);
  };

  // the reading nearest to the pointer along the time axis
  const pick = (p: PointerInfo, start: boolean) => {
    if (start) scrubbing.current = !(p.x < GX - hitRadius(p, 10) || p.x > GX + GW + hitRadius(p, 10) || p.y > 330);
    if (!scrubbing.current) return;
    const day = ((p.x - GX) / GW) * 14;
    let best = 0;
    LOG.forEach((r, i) => {
      if (Math.abs(r.day - day) < Math.abs(LOG[best].day - day)) best = i;
    });
    setSel(best);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onPointerDown={(p) => pick(p, true)}
        onPointerMove={(p) => pick(p, false)}
        onPointerUp={() => (scrubbing.current = false)}
        label="A rain-gauge calculator from funnel diameter and collected volume, and a two-week weather log of pressure and rain with a selectable reading"
      />
      <TouchHint
        show={tight}
        what={{
          en: "The readings lie close together on this screen: slide your finger along the log, use the “Reading” slider, or tap “Enlarge”.",
          de: "Die Messwerte liegen auf diesem Bildschirm dicht beieinander: Fahre mit dem Finger über das Protokoll, nimm den Regler „Messung“ oder tippe auf „Vergrößern“.",
        }}
      />
      <Controls>
        <Slider label="Funnel diameter" min={5} max={20} step={0.5} value={diam} onChange={setDiam} fmt={(v) => `${v} cm`} />
        <Slider label="Water collected" min={0} max={1000} step={1} value={vol} onChange={setVol} fmt={(v) => `${v} mL`} />
        <Slider label="Reading" min={0} max={LOG.length - 1} step={1} value={sel} onChange={setSel} fmt={(i) => `${tl("day")} ${Math.floor(LOG[i].day) + 1}, ${i % 2 === 0 ? "07:00" : "19:00"}`} />
      </Controls>
      <Readouts>
        <Readout label="Funnel area" value={`${area.toFixed(1)} cm²`} />
        <Readout label="Rainfall" value={`${mm.toFixed(1)} mm`} tone="amber" />
        <Readout label="Pressure at this reading" value={`${cur.p.toFixed(1)} hPa`} />
        <Readout label="Change over 12 h" value={`${change > 0 ? "+" : ""}${change.toFixed(1)} hPa`} tone={change <= -3 ? "warn" : undefined} />
        <Readout label="Rain in the next 24 h" value={`${next24.toFixed(1)} mm`} tone="good" />
      </Readouts>
    </>
  );
}

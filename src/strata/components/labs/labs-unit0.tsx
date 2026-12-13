"use client";

import { useMemo, useRef, useState } from "react";
import SimCanvas, { type PointerInfo } from "@/shared/SimCanvas";
import { pickTarget } from "@/strata/components/labs/touch";
import { Controls, PickSlider, Readout, Readouts, Segmented, Select, Toggle, useTl } from "@/strata/components/controls";
import { clamp, fmtInt } from "@/strata/lib/sim/helpers";
import * as D from "@/strata/lib/sim/draw";

/* =====================================================================
 * Lab 0.1 — The deep-time ruler: 4.6 billion years squeezed onto a day, a
 * football pitch or a calendar year, with a zoom that keeps the last few
 * million years from vanishing into the final pixel.
 * ===================================================================== */

/** Ages in millions of years before present. Rounded, well-established values. */
const EVENTS: Array<{ id: string; age: number; name: string; color: string }> = [
  { id: "formation", age: 4600, name: "Earth forms", color: D.COL.magma },
  { id: "moon", age: 4500, name: "Moon-forming impact", color: D.COL.amber },
  { id: "zircon", age: 4400, name: "oldest mineral grains", color: D.COL.sky },
  { id: "rocks", age: 4000, name: "oldest rocks", color: D.COL.sky },
  { id: "life", age: 3500, name: "first fossils (stromatolites)", color: D.COL.good },
  { id: "oxygen", age: 2400, name: "oxygen builds up in the air", color: D.COL.sky },
  { id: "eukaryotes", age: 1700, name: "complex cells", color: D.COL.good },
  { id: "snowball", age: 700, name: "Snowball Earth", color: D.COL.text },
  { id: "cambrian", age: 539, name: "Cambrian explosion", color: D.COL.good },
  { id: "plants", age: 470, name: "first land plants", color: D.COL.good },
  { id: "tetrapods", age: 375, name: "first four-legged animals", color: D.COL.good },
  { id: "permian", age: 252, name: "end-Permian mass extinction", color: D.COL.bad },
  { id: "dinos", age: 230, name: "first dinosaurs", color: D.COL.amber },
  { id: "kpg", age: 66, name: "dinosaurs wiped out", color: D.COL.bad },
  { id: "homo", age: 2.8, name: "first of our genus, Homo", color: D.COL.violet },
  { id: "sapiens", age: 0.3, name: "Homo sapiens", color: D.COL.violet },
  { id: "lgm", age: 0.02, name: "last ice-age peak", color: D.COL.sky },
  { id: "writing", age: 0.0052, name: "first writing", color: D.COL.violet },
];

const EONS: Array<{ name: string; from: number; to: number; color: string }> = [
  { name: "Hadean", from: 4600, to: 4000, color: "#7a2e1f" },
  { name: "Archean", from: 4000, to: 2500, color: "#8a4b2a" },
  { name: "Proterozoic", from: 2500, to: 539, color: "#6b6a2c" },
  { name: "Phanerozoic", from: 539, to: 0, color: "#2f6b45" },
];

const WINDOWS = [4600, 600, 70, 3, 0.03];
const TOTAL = 4600;
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

type Scale = "day" | "pitch" | "year";

/** An age in Ma as "4.6 Gyr", "66 Myr" or "5,200 yr" (units through the lab dictionary). */
function fmtAge(ma: number, tl: (s: string) => string): string {
  if (ma >= 1000) return `${(ma / 1000).toFixed(ma % 1000 === 0 ? 1 : 2).replace(/0$/, "")} ${tl("Gyr")}`;
  if (ma >= 1) return `${fmtInt(ma)} ${tl("Myr")}`;
  return `${fmtInt(ma * 1e6)} ${tl("yr")}`;
}

/** Where an event falls on the chosen analogy, as text. */
function placeOn(scale: Scale, ma: number, tl: (s: string) => string): string {
  const frac = ma / TOTAL; // fraction of the scale still to come after the event
  if (scale === "day") {
    const secLeft = frac * 86400;
    const t = 86400 - secLeft;
    const hh = Math.floor(t / 3600);
    const mm = Math.floor((t % 3600) / 60);
    const ss = Math.floor(t % 60);
    const clock = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
    const before =
      secLeft >= 3600
        ? `${(secLeft / 3600).toFixed(1)} h`
        : secLeft >= 60
          ? `${(secLeft / 60).toFixed(1)} min`
          : secLeft >= 1
            ? `${secLeft.toFixed(1)} s`
            : `${(secLeft * 1000).toFixed(0)} ms`;
    return `${clock} — ${before} ${tl("before midnight")}`;
  }
  if (scale === "pitch") {
    const m = frac * 100;
    const txt = m >= 1 ? `${m.toFixed(2)} m` : m >= 0.001 ? `${(m * 1000).toFixed(1)} mm` : `${(m * 1e6).toFixed(0)} µm`;
    return `${txt} ${tl("before the goal line")}`;
  }
  const secLeft = frac * 365 * 86400;
  const t = 365 * 86400 - secLeft;
  let day = Math.floor(t / 86400);
  let mi = 0;
  while (mi < 11 && day >= MONTH_DAYS[mi]) {
    day -= MONTH_DAYS[mi];
    mi++;
  }
  const hh = Math.floor((t % 86400) / 3600);
  const mm = Math.floor((t % 3600) / 60);
  return `${day + 1} ${tl(MONTHS[mi])}, ${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
}

export function DeepTimeLab() {
  const tl = useTl();
  const [scale, setScale] = useState<Scale>("day");
  const [win, setWin] = useState(0);
  const [picked, setPicked] = useState("kpg");
  const hover = useRef<{ x: number; y: number } | null>(null);
  // marker hit-boxes, rebuilt every frame by the draw loop
  const hits = useRef<Array<{ id: string; x: number; y: number }>>([]);

  const ev = EVENTS.find((e) => e.id === picked) ?? EVENTS[0];
  const windowMa = WINDOWS[win];

  const draw = (ctx: CanvasRenderingContext2D) => {
    const x0 = 40;
    const x1 = 860;
    const w = x1 - x0;

    /* --- strip 1: all of Earth history, eons coloured, zoom window boxed --- */
    D.label(ctx, "All 4.6 billion years", x0, 16, { size: 11, color: D.COL.muted, align: "left" });
    for (const eon of EONS) {
      const a = x0 + ((TOTAL - eon.from) / TOTAL) * w;
      const b = x0 + ((TOTAL - eon.to) / TOTAL) * w;
      ctx.fillStyle = eon.color;
      ctx.fillRect(a, 28, b - a, 26);
      D.label(ctx, eon.name, (a + b) / 2, 41, { size: 11, bold: true, color: "#f3ead8", maxW: b - a - 6 });
    }
    const wa = x0 + ((TOTAL - windowMa) / TOTAL) * w;
    ctx.strokeStyle = D.COL.accent;
    ctx.lineWidth = 2;
    ctx.strokeRect(Math.min(wa, x1 - 3), 25, Math.max(3, x1 - wa), 32);
    D.label(ctx, "4.6 Gyr ago", x0, 66, { size: 10, color: D.COL.muted, align: "left" });
    D.label(ctx, "today", x1, 66, { size: 10, color: D.COL.muted, align: "right" });

    /* --- strip 2: the zoom window, linear in time, labels packed into rows --- */
    const zy = 176;
    D.label(ctx, `${tl("Zoom: the last")} ${fmtAge(windowMa, tl)}`, x0, 86, { size: 11, color: D.COL.accent, align: "left" });
    D.wire(ctx, [[x0, zy], [x1, zy]], D.COL.line, 6);
    for (let k = 0; k <= 10; k++) {
      const tx = x0 + (k / 10) * w;
      D.wire(ctx, [[tx, zy - 6], [tx, zy + 6]], D.COL.muted, 1);
      const ageAt = windowMa * (1 - k / 10);
      D.label(ctx, k === 10 ? "0" : fmtAge(ageAt, tl), tx, zy + 18, { size: 9, color: D.COL.muted });
    }
    hits.current = [];
    const visible = EVENTS.filter((e) => e.age <= windowMa);
    // greedy packing: each label takes the lowest row where it does not
    // overlap its neighbour; labels that fit nowhere stay as bare dots (the
    // selected one always gets the top row)
    const rowEnd = [-1e9, -1e9, -1e9];
    ctx.font = "10px 'Segoe UI', sans-serif";
    for (const e of visible) {
      const ex = x0 + (1 - e.age / windowMa) * w;
      const sel = e.id === picked;
      hits.current.push({ id: e.id, x: ex, y: zy });
      D.dot(ctx, ex, zy, sel ? 7 : 5, sel ? D.COL.accent : e.color);
      if (sel) continue;
      const tw = Math.min(150, ctx.measureText(tl(e.name)).width);
      const align: CanvasTextAlign = ex > x1 - tw / 2 ? "right" : ex < x0 + tw / 2 ? "left" : "center";
      const left = align === "right" ? ex - tw : align === "left" ? ex : ex - tw / 2;
      const row = rowEnd.findIndex((end) => left > end + 8);
      if (row === -1) continue;
      rowEnd[row] = left + tw;
      const ly = zy - 20 - row * 16;
      D.wire(ctx, [[ex, zy - 4], [ex, ly + 6]], "rgba(143,160,179,0.5)", 1);
      D.label(ctx, e.name, ex, ly, { size: 10, color: D.COL.text, align, maxW: 150 });
      ctx.font = "10px 'Segoe UI', sans-serif";
    }
    const selX = x0 + (1 - ev.age / windowMa) * w;
    if (ev.age <= windowMa) {
      const align: CanvasTextAlign = selX > x1 - 110 ? "right" : selX < x0 + 110 ? "left" : "center";
      D.wire(ctx, [[selX, zy - 4], [selX, 114]], D.COL.accent, 2);
      D.label(ctx, ev.name, selX, 106, { size: 12, bold: true, color: D.COL.accent, align, maxW: 220 });
    }
    const hidden = EVENTS.length - visible.length;
    if (hidden > 0) D.label(ctx, `${hidden} ${tl("older events lie left of this window")}`, x1, 86, { size: 10, color: D.COL.muted, align: "right" });

    /* --- strip 3: the analogy --- */
    const ay = 220;
    D.panel(ctx, x0 - 10, ay, w + 20, 150);
    const frac = ev.age / TOTAL;
    if (scale === "day") {
      // a 24-hour bar, plus a magnified last-hour inset
      D.label(ctx, "Earth history as one day", x0 + 4, ay + 16, { size: 11, color: D.COL.muted, align: "left" });
      const by = ay + 48;
      D.barGauge(ctx, x0, by, w, 18, 1, "#2a3a52");
      for (let h = 0; h <= 24; h += 3) {
        const hx = x0 + (h / 24) * w;
        D.label(ctx, `${String(h).padStart(2, "0")}:00`, hx, by + 30, { size: 9, color: D.COL.muted });
      }
      const px = x0 + (1 - frac) * w;
      D.wire(ctx, [[px, by - 8], [px, by + 22]], D.COL.accent, 3);
      // the last hour, magnified 24×
      const iy = ay + 108;
      D.label(ctx, "the last hour, magnified", x0 + 4, iy - 12, { size: 10, color: D.COL.muted, align: "left" });
      D.barGauge(ctx, x0, iy, w, 14, 1, "#2a3a52");
      for (let m = 0; m <= 60; m += 10) {
        D.label(ctx, m === 60 ? "24:00" : `23:${String(m).padStart(2, "0")}`, x0 + (m / 60) * w, iy + 24, { size: 9, color: D.COL.muted, align: m === 60 ? "right" : m === 0 ? "left" : "center" });
      }
      const lastHour = frac * 24;
      if (lastHour <= 1) {
        const ix = x0 + (1 - lastHour) * w;
        D.wire(ctx, [[ix, iy - 6], [ix, iy + 18]], D.COL.accent, 3);
      }
    } else if (scale === "pitch") {
      D.label(ctx, "Earth history as a 100 m pitch", x0 + 4, ay + 16, { size: 11, color: D.COL.muted, align: "left" });
      const py = ay + 40;
      ctx.fillStyle = "#1f5c34";
      ctx.fillRect(x0, py, w, 90);
      ctx.strokeStyle = "rgba(255,255,255,0.7)";
      ctx.lineWidth = 2;
      ctx.strokeRect(x0, py, w, 90);
      D.wire(ctx, [[x0 + w / 2, py], [x0 + w / 2, py + 90]], "rgba(255,255,255,0.7)", 2);
      D.ring(ctx, x0 + w / 2, py + 45, 26, "rgba(255,255,255,0.7)", 2);
      for (let m = 0; m <= 100; m += 10) D.label(ctx, `${m} m`, x0 + (m / 100) * w, py + 102, { size: 9, color: D.COL.muted });
      const px = x0 + (1 - frac) * w;
      D.wire(ctx, [[px, py - 4], [px, py + 94]], D.COL.accent, 3);
      D.label(ctx, "goal line = today", x1 - 4, py + 12, { size: 10, color: "#e8f5e9", align: "right" });
    } else {
      D.label(ctx, "Earth history as one calendar year", x0 + 4, ay + 16, { size: 11, color: D.COL.muted, align: "left" });
      const cy = ay + 46;
      let acc = 0;
      MONTH_DAYS.forEach((d, i) => {
        const a = x0 + (acc / 365) * w;
        const b = x0 + ((acc + d) / 365) * w;
        ctx.fillStyle = i % 2 === 0 ? "#22324a" : "#1a2638";
        ctx.fillRect(a, cy, b - a, 40);
        D.label(ctx, MONTHS[i], (a + b) / 2, cy + 20, { size: 10, color: D.COL.text, maxW: b - a - 4 });
        acc += d;
      });
      const px = x0 + (1 - frac) * w;
      D.wire(ctx, [[px, cy - 6], [px, cy + 46]], D.COL.accent, 3);
      // December 31, magnified
      const iy = ay + 116;
      D.label(ctx, "31 December, magnified", x0 + 4, iy - 12, { size: 10, color: D.COL.muted, align: "left" });
      D.barGauge(ctx, x0, iy, w, 14, 1, "#2a3a52");
      for (let h = 0; h <= 24; h += 4)
        D.label(ctx, `${String(h).padStart(2, "0")}:00`, x0 + (h / 24) * w, iy + 24, { size: 9, color: D.COL.muted, align: h === 24 ? "right" : h === 0 ? "left" : "center" });
      const daysLeft = frac * 365;
      if (daysLeft <= 1) {
        const ix = x0 + (1 - daysLeft) * w;
        D.wire(ctx, [[ix, iy - 6], [ix, iy + 18]], D.COL.accent, 3);
      }
    }

    D.label(ctx, `${tl(ev.name)} · ${tl("{age} ago").replace("{age}", fmtAge(ev.age, tl))}`, 450, 396, { size: 14, bold: true, color: D.COL.accent, maxW: 840 });
    D.label(ctx, placeOn(scale, ev.age, tl), 450, 418, { size: 13, mono: true, color: D.COL.text, maxW: 840 });
    if (hover.current) D.pointer(ctx, hover.current.x, hover.current.y, false);
  };

  // the marker nearest to the pointer, within a finger's reach
  const pickAt = (p: PointerInfo) => {
    const i = pickTarget(p, hits.current.map((h) => ({ x: h.x, y: h.y, r: 22 })));
    if (i >= 0) setPicked(hits.current[i].id);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={436}
        draw={draw}
        onPointerMove={(p) => (hover.current = p)}
        onClick={pickAt}
        label="Earth's 4.6-billion-year history on a zoomable timeline, mapped onto a day, a football pitch or a calendar year"
      />
      <Controls>
        <Segmented
          label="Scale"
          options={[
            { value: "day", label: "one day" },
            { value: "pitch", label: "100 m pitch" },
            { value: "year", label: "one year" },
          ]}
          value={scale}
          onChange={setScale}
        />
        <PickSlider label="Zoom window" values={WINDOWS} index={win} onChange={setWin} fmt={(v) => `${tl("last")} ${fmtAge(v, tl)}`} />
        <Select
          label="Event"
          options={EVENTS.map((e) => ({ value: e.id, label: e.name }))}
          value={picked}
          onChange={(v) => {
            setPicked(v);
            const e = EVENTS.find((x) => x.id === v);
            if (e && e.age > windowMa) setWin(WINDOWS.filter((w) => w >= e.age).length - 1);
          }}
        />
      </Controls>
      <Readouts>
        <Readout label="Event" value={`${tl(ev.name)} — ${fmtAge(ev.age, tl)}`} tone="good" />
        <Readout label="On your scale" value={placeOn(scale, ev.age, tl)} tone="amber" />
        <Readout label="Share of Earth history since then" value={`${((ev.age / TOTAL) * 100).toPrecision(2)} %`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 0.2 — Seeing through the planet: P and S rays traced through a
 * layered Earth by Snell's law. The S-wave shadow appears because the outer
 * core is liquid — make it solid and watch the shadow vanish.
 * ===================================================================== */

const R_E = 6371;
const R_CMB = 3480;
const R_ICB = 1220;

/**
 * A smoothed version of the standard Earth model's wave speeds (km/s): a
 * steep rise through the upper mantle, a gentler one through the lower
 * mantle, a slow liquid outer core with no S waves, a fast solid inner core.
 */
function waveSpeed(r: number, wave: "P" | "S", liquidCore: boolean): number {
  if (r > R_CMB) {
    const z = R_E - r;
    if (z < 660) {
      const f = z / 660;
      return wave === "P" ? 8.0 + 2.7 * f : 4.5 + 1.4 * f;
    }
    const f = (z - 660) / (R_E - R_CMB - 660);
    const g = 1 - (1 - f) * (1 - f);
    return wave === "P" ? 10.7 + 3.0 * g : 5.9 + 1.4 * g;
  }
  if (r > R_ICB) {
    const f = (R_CMB - r) / (R_CMB - R_ICB);
    if (wave === "P") return 8.0 + 2.3 * f;
    return liquidCore ? 0 : 3.4 + 0.3 * f;
  }
  return wave === "P" ? 11.1 : 3.6;
}

interface Ray {
  /** Points along the whole path as (radius km, angle rad from the source). */
  pts: Array<[number, number, number]>; // r, theta, travel time (s)
  /** Angular distance where it surfaces (rad), or null if it died at the core. */
  emerge: number | null;
  wave: "P" | "S";
  /** Where it turned: in the mantle, the outer core or the inner core. */
  via: "mantle" | "outer" | "inner";
}

/**
 * Trace one ray with ray parameter p (= r·sin i / v, conserved along a ray in
 * a spherically layered Earth — Snell's law, generalised). Down to the
 * turning point, then mirrored back up. Step size shrinks near the turning
 * point, where the path flattens out.
 */
function traceRay(p: number, wave: "P" | "S", liquidCore: boolean): Ray {
  const down: Array<[number, number, number]> = [[R_E, 0, 0]];
  let r = R_E;
  let th = 0;
  let time = 0;
  let killed = false;
  while (r > 1) {
    const v0 = waveSpeed(r, wave, liquidCore);
    if (v0 === 0) {
      killed = true;
      break;
    }
    const dr = Math.max(0.01, Math.min(8, r * 0.02, ((r / v0 - p) / p) * 400));
    const rm = r - dr / 2;
    const v = waveSpeed(rm, wave, liquidCore);
    if (v === 0) {
      killed = true;
      break;
    }
    const q = rm / v;
    if (q <= p) break;
    const sinI = p / q;
    th += (p / (rm * Math.sqrt(q * q - p * p))) * dr;
    time += dr / Math.sqrt(1 - sinI * sinI) / v;
    r -= dr;
    down.push([r, th, time]);
  }
  const via = r < R_ICB ? "inner" : r < R_CMB ? "outer" : "mantle";
  if (killed) return { pts: down, emerge: null, wave, via };
  const thT = th;
  const tT = time;
  const up = down
    .slice(0, -1)
    .reverse()
    .map(([rr, tt, ti]) => [rr, 2 * thT - tt, 2 * tT - ti] as [number, number, number]);
  return { pts: [...down, ...up], emerge: 2 * thT, wave, via };
}

function buildRays(liquidCore: boolean): Ray[] {
  const rays: Ray[] = [];
  for (const wave of ["P", "S"] as const) {
    const pMax = R_E / waveSpeed(R_E, wave, liquidCore);
    const n = 34;
    for (let k = 1; k <= n; k++) rays.push(traceRay((pMax * k) / (n + 1), wave, liquidCore));
  }
  return rays;
}

/** Angular coverage of surfacing rays, sampled finely, for the station check. */
type Hit = [deg: number, time: number, via: Ray["via"]];

function coverage(liquidCore: boolean): Record<"P" | "S", Hit[]> {
  const out: Record<"P" | "S", Hit[]> = { P: [], S: [] };
  for (const wave of ["P", "S"] as const) {
    const pMax = R_E / waveSpeed(R_E, wave, liquidCore);
    for (let k = 1; k <= 600; k++) {
      const ray = traceRay((pMax * k) / 601, wave, liquidCore);
      if (ray.emerge === null) continue;
      let deg = (ray.emerge * 180) / Math.PI;
      deg = deg % 360;
      if (deg > 180) deg = 360 - deg;
      out[wave].push([deg, ray.pts[ray.pts.length - 1][2], ray.via]);
    }
  }
  return out;
}

/** First arrival near `deg`, and whether only the faint inner-core path gets there. */
function arrivalAt(cov: Hit[], deg: number): { t: number; faint: boolean } | null {
  let best: number | null = null;
  let strong = false;
  for (const [d, t, via] of cov) {
    if (Math.abs(d - deg) > 1.2) continue;
    if (via !== "inner") strong = true;
    if (best === null || t < best) best = t;
  }
  return best === null ? null : { t: best, faint: !strong };
}

export function EarthLayersLab() {
  const tl = useTl();
  const [wave, setWave] = useState<"P" | "S" | "both">("both");
  const [liquid, setLiquid] = useState(true);
  const [station, setStation] = useState(120);
  const clock = useRef(0);
  const dragging = useRef(false);

  const rays = useMemo(() => buildRays(liquid), [liquid]);
  const cov = useMemo(() => coverage(liquid), [liquid]);
  const pAt = arrivalAt(cov.P, station);
  const sAt = arrivalAt(cov.S, station);
  const maxS = cov.S.reduce((m, [d]) => Math.max(m, d), 0);
  const directP = cov.P.filter(([, , via]) => via === "mantle").reduce((m, [d]) => Math.max(m, d), 0);
  const coreP = cov.P.filter(([, , via]) => via === "outer").reduce((m, [d]) => Math.min(m, d), 180);

  const cx = 330;
  const cy = 262;
  const RAD = 235;
  const k = RAD / R_E;

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    clock.current = Math.min(clock.current + dt * 60, 1500); // 1 s of screen ≈ 1 min of quake
    const T = clock.current;

    // layers
    D.dot(ctx, cx, cy, RAD, "#5b3a22");
    D.dot(ctx, cx, cy, RAD - 2, D.COL.mantle);
    D.dot(ctx, cx, cy, R_CMB * k, liquid ? D.COL.outerCore : "#a7793a");
    D.dot(ctx, cx, cy, R_ICB * k, D.COL.innerCore);
    D.ring(ctx, cx, cy, RAD, "#c9a27a", 2);
    D.label(ctx, "mantle", cx + 150, cy - 8, { size: 11, color: "#ffd9c2", bold: true });
    D.label(ctx, liquid ? "outer core (liquid)" : "outer core (made solid)", cx, cy + 74, { size: 11, color: "#3b2405", bold: true, maxW: 170 });
    D.label(ctx, "inner core", cx, cy + 6, { size: 10, color: "#3b2405", bold: true });

    // rays: polar coordinates, angle measured clockwise from the top
    const toXY = (r: number, th: number): [number, number] => [cx + Math.sin(th) * r * k, cy - Math.cos(th) * r * k];
    for (const ray of rays) {
      if (wave !== "both" && ray.wave !== wave) continue;
      const color =
        ray.wave === "S" ? "rgba(242,109,109,0.85)" : ray.via === "inner" ? "rgba(199,146,234,0.6)" : "rgba(76,201,240,0.85)";
      for (const side of [1, -1]) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        let started = false;
        let last: [number, number] | null = null;
        for (const [r, th, ti] of ray.pts) {
          if (ti > T) break;
          const [x, y] = toXY(r, side * th);
          if (!started) {
            ctx.moveTo(x, y);
            started = true;
          } else ctx.lineTo(x, y);
          last = [x, y];
        }
        ctx.stroke();
        if (last && ray.emerge === null && ray.pts[ray.pts.length - 1][2] <= T) {
          D.dot(ctx, last[0], last[1], 2.5, D.COL.bad); // S energy stopped at the liquid
        }
      }
    }

    // shadow arcs on the surface (both sides), from the measured coverage
    const arc = (a0: number, a1: number, color: string, rr: number) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 6;
      for (const side of [1, -1]) {
        ctx.beginPath();
        for (let a = a0; a <= a1; a += 1) {
          const [x, y] = toXY(rr, (side * a * Math.PI) / 180);
          if (a === a0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };
    if (wave !== "P" && maxS < 175) arc(Math.round(maxS), 180, "rgba(242,109,109,0.45)", R_E + 260);
    if (wave !== "S" && coreP > directP + 5) arc(Math.round(directP), Math.round(coreP), "rgba(76,201,240,0.45)", R_E + 520);

    // source and station
    const [qx, qy] = toXY(R_E, 0);
    D.glow(ctx, qx, qy, 20, D.COL.amber, 0.7);
    D.dot(ctx, qx, qy, 6, D.COL.amber);
    D.label(ctx, "earthquake", qx, qy - 16, { size: 10, color: D.COL.amber });
    const [sx, sy] = toXY(R_E, (station * Math.PI) / 180);
    D.dot(ctx, sx, sy, 7, D.COL.accent);
    D.ring(ctx, sx, sy, 11, D.COL.accent, 2);
    D.label(ctx, `${station}°`, sx + (sx > cx ? 24 : -24), sy, { size: 11, bold: true, color: D.COL.accent });

    // side panel
    const px = 620;
    D.panel(ctx, px, 20, 265, 480);
    D.label(ctx, "minutes after the quake", px + 132, 44, { size: 11, color: D.COL.muted });
    D.label(ctx, `${(T / 60).toFixed(1)} min`, px + 132, 66, { size: 20, bold: true, mono: true, color: D.COL.text });
    D.label(ctx, "seismometer at", px + 132, 104, { size: 11, color: D.COL.muted });
    D.label(ctx, `${station}° ${tl("from the quake")}`, px + 132, 122, { size: 13, bold: true, color: D.COL.accent, maxW: 250 });
    const row = (y: number, name: string, hit: { t: number; faint: boolean } | null, color: string) => {
      D.label(ctx, name, px + 20, y, { size: 12, bold: true, color, align: "left" });
      const at = hit?.t ?? null;
      const txt =
        at === null
          ? tl("nothing arrives")
          : at > T
            ? tl("on its way…")
            : `${hit?.faint ? tl("faint, via inner core:") : tl("arrived at")} ${(at / 60).toFixed(1)} min`;
      D.label(ctx, txt, px + 250, y, { size: 12, color: at === null ? D.COL.bad : D.COL.text, align: "right", maxW: 170 });
    };
    row(156, "P wave", pAt, D.COL.sky);
    row(180, "S wave", sAt, D.COL.bad);
    D.wire(ctx, [[px + 16, 204], [px + 249, 204]], D.COL.line, 1);
    D.label(ctx, "measured shadow zones", px + 132, 224, { size: 11, color: D.COL.muted });
    D.label(ctx, maxS < 175 ? `S: ${tl("beyond")} ${maxS.toFixed(0)}°` : tl("S: no shadow"), px + 132, 248, { size: 13, mono: true, color: D.COL.bad, maxW: 250 });
    D.label(ctx, coreP > directP + 5 ? `P: ${directP.toFixed(0)}° – ${coreP.toFixed(0)}°` : tl("P: no shadow"), px + 132, 272, { size: 13, mono: true, color: D.COL.sky, maxW: 250 });
    D.wrapText(ctx, liquid ? "S waves cannot cross a liquid: the core stops them, and that shadow is how we know the outer core is molten." : "With a solid core, S waves cross it and the S shadow disappears — which is not what seismometers record.", px + 16, 310, 235, 17, { size: 11, color: D.COL.text });
    D.label(ctx, "blue: P · purple: P through the inner core · red: S", px + 132, 412, { size: 10, color: D.COL.muted, maxW: 245 });
    D.wrapText(ctx, "Drag the green station around the surface (or use the arrow keys and Enter).", px + 16, 448, 235, 16, { size: 10, color: D.COL.muted });
  };

  const setFromPointer = (p: { x: number; y: number }) => {
    const ang = (Math.atan2(p.x - cx, -(p.y - cy)) * 180) / Math.PI;
    setStation(clamp(Math.round(Math.abs(ang)), 1, 180));
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={520}
        draw={draw}
        onPointerDown={(p) => {
          if (p.x < 600) {
            dragging.current = true;
            setFromPointer(p);
          }
        }}
        onPointerMove={(p) => {
          if (dragging.current) setFromPointer(p);
        }}
        onPointerUp={() => (dragging.current = false)}
        label="Seismic P and S rays bending through the mantle and core of a cross-sectioned Earth, with shadow zones and a movable seismometer"
      />
      <Controls>
        <Segmented
          label="Waves"
          options={[
            { value: "P", label: "P only" },
            { value: "S", label: "S only" },
            { value: "both", label: "both" },
          ]}
          value={wave}
          onChange={setWave}
        />
        <Toggle label="Outer core" value={liquid} onChange={setLiquid} on="liquid (real)" off="solid (what if?)" />
        <div className="ctl-row">
          <button type="button" className="btn small" onClick={() => (clock.current = 0)}>
            {tl("💥 Fire the earthquake again")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Station distance" value={`${station}°  ≈ ${fmtInt((station / 360) * 2 * Math.PI * R_E)} km`} />
        <Readout
          label="P wave"
          value={pAt === null ? tl("in the shadow") : `${(pAt.t / 60).toFixed(1)} min${pAt.faint ? ` · ${tl("faint, inner core")}` : ""}`}
          tone={pAt === null ? "warn" : pAt.faint ? "amber" : "good"}
        />
        <Readout label="S wave" value={sAt === null ? tl("in the shadow") : `${(sAt.t / 60).toFixed(1)} min`} tone={sAt === null ? "warn" : "good"} />
        <Readout label="Core–mantle boundary" value="2,890 km" tone="amber" />
      </Readouts>
    </>
  );
}

"use client";

import { useRef, useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Controls, Readout, Readouts, Segmented, Slider, Toggle, useTl } from "@/orbit/components/controls";
import { DEG, clamp, rng } from "@/orbit/lib/sim/helpers";
import { useLang } from "@/orbit/lib/i18n";
import * as D from "@/orbit/lib/sim/draw";

/** Compass letters: E is "O" (Ost) in German. Kept out of the lab dictionary
 *  on purpose, so a lone "E" elsewhere can never be turned into "O". */
function useCompass() {
  const { lang } = useLang();
  return (d: "N" | "E" | "S" | "W") => (d === "E" && lang === "de" ? "O" : d);
}

const fmtLat = (v: number) => (v === 0 ? "0°" : `${Math.abs(v).toFixed(1)}° ${v > 0 ? "N" : "S"}`);

/* =====================================================================
 * Lab 0.1 — The turning sky: a stereographic view towards the visible
 * celestial pole with star trails, and a meridian cross-section. One test
 * star of adjustable declination shows circumpolar / rising / never seen.
 * ===================================================================== */

interface SkyStar {
  ra: number; // degrees
  dec: number; // degrees
  mag: number; // 0 bright … 1 faint (drawing only)
  name?: string;
}

/** Real J2000 positions (rounded) for the patterns the lessons name. */
const NAMED: SkyStar[] = [
  { ra: 37.95, dec: 89.26, mag: 0.2, name: "Polaris" },
  // Big Dipper
  { ra: 165.93, dec: 61.75, mag: 0.2, name: "Big Dipper" },
  { ra: 165.46, dec: 56.38, mag: 0.25 },
  { ra: 178.46, dec: 53.69, mag: 0.3 },
  { ra: 183.86, dec: 57.03, mag: 0.4 },
  { ra: 193.51, dec: 55.96, mag: 0.2 },
  { ra: 200.98, dec: 54.93, mag: 0.25 },
  { ra: 206.89, dec: 49.31, mag: 0.25 },
  // Cassiopeia
  { ra: 2.29, dec: 59.15, mag: 0.3 },
  { ra: 10.13, dec: 56.54, mag: 0.3, name: "Cassiopeia" },
  { ra: 14.18, dec: 60.72, mag: 0.3 },
  { ra: 21.45, dec: 60.24, mag: 0.35 },
  { ra: 28.6, dec: 63.67, mag: 0.4 },
  // Crux
  { ra: 186.65, dec: -63.1, mag: 0.15, name: "Southern Cross" },
  { ra: 191.93, dec: -59.69, mag: 0.15 },
  { ra: 187.79, dec: -57.11, mag: 0.2 },
  { ra: 183.79, dec: -58.75, mag: 0.35 },
  // Pointers
  { ra: 219.9, dec: -60.83, mag: 0.05, name: "Alpha Centauri" },
  { ra: 210.96, dec: -60.37, mag: 0.1 },
  // Orion and Sirius
  { ra: 88.79, dec: 7.41, mag: 0.1, name: "Orion" },
  { ra: 78.63, dec: -8.2, mag: 0.1 },
  { ra: 81.28, dec: 6.35, mag: 0.25 },
  { ra: 86.94, dec: -9.67, mag: 0.3 },
  { ra: 85.19, dec: -1.94, mag: 0.25 },
  { ra: 84.05, dec: -1.2, mag: 0.25 },
  { ra: 83.0, dec: -0.3, mag: 0.3 },
  { ra: 101.29, dec: -16.72, mag: 0.0, name: "Sirius" },
];
/** Index pairs into NAMED for the constellation lines. */
const LINES: Array<[number, number]> = [
  [1, 2], [2, 3], [3, 4], [4, 1], [4, 5], [5, 6], [6, 7],
  [8, 9], [9, 10], [10, 11], [11, 12],
  [13, 15], [14, 16],
  [19, 21], [21, 25], [19, 23], [20, 23], [20, 21], [23, 24], [24, 25],
];

const BACKGROUND: SkyStar[] = (() => {
  const r = rng(11);
  const out: SkyStar[] = [];
  for (let i = 0; i < 170; i++) {
    out.push({ ra: r() * 360, dec: Math.asin(2 * r() - 1) / DEG, mag: 0.45 + 0.55 * r() });
  }
  return out;
})();

type Vec = [number, number, number];

/** Equatorial (hour angle, declination) → local (east, north, up) unit vector. */
function toLocal(H: number, dec: number, lat: number): Vec {
  const h = H * DEG;
  const d = dec * DEG;
  const p = lat * DEG;
  return [
    -Math.cos(d) * Math.sin(h),
    Math.cos(p) * Math.sin(d) - Math.sin(p) * Math.cos(d) * Math.cos(h),
    Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(h),
  ];
}

/** The test star sits at a fixed right ascension, so it turns with the sky. */
const TEST_RA = 300;

const PRESETS = [
  { value: "hamburg", label: "Hamburg", lat: 53.6 },
  { value: "munich", label: "Munich", lat: 48.1 },
  { value: "equator", label: "Equator", lat: 0 },
  { value: "sydney", label: "Sydney", lat: -33.9 },
  { value: "pole", label: "North Pole", lat: 90 },
];

export function SkyDomeLab() {
  const tl = useTl();
  const compass = useCompass();
  const [lat, setLat] = useState(52.5);
  const [dec, setDec] = useState(45);
  const [speed, setSpeed] = useState(2);
  const [trails, setTrails] = useState(true);
  const lst = useRef(200); // local sidereal time in degrees

  const north = lat >= 0;
  const poleAlt = Math.abs(lat);
  const maxAlt = 90 - Math.abs(lat - dec);
  const minAlt = Math.abs(lat + dec) - 90;
  const status =
    minAlt > 0 ? "circumpolar — never sets" : maxAlt < 0 ? "never rises here" : "rises and sets";

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    lst.current = (lst.current + speed * 15 * dt) % 360;
    const LST = lst.current;

    /* ---- left: stereographic view facing the visible pole ---- */
    const W = 560;
    const H = 420;
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, H);
    ctx.clip();
    const a0 = clamp(poleAlt * 0.55 + 14, 18, 62) * DEG;
    const face = north ? 1 : -1; // +1 facing north, −1 facing south
    const c: Vec = [0, face * Math.cos(a0), Math.sin(a0)];
    const rgt: Vec = [face, 0, 0];
    const up: Vec = [0, -face * Math.sin(a0), Math.cos(a0)];
    const R = 230;
    const cx = W / 2;
    const cy = 210;
    // The horizon is a great circle, so the stereographic projection turns it
    // into a circle through (cx ± 2R, cy) and (cx, cy + 2R·tan(a0/2)): sky
    // inside, ground outside.
    const tq = Math.tan(a0 / 2);
    ctx.fillStyle = D.COL.ground;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = D.COL.space;
    ctx.beginPath();
    ctx.arc(cx, cy + R * (tq - 1 / tq), R * (tq + 1 / tq), 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#4b5d3f";
    ctx.lineWidth = 2;
    ctx.stroke();
    const dot3 = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const proj = (v: Vec): [number, number] | null => {
      const k = 1 + dot3(v, c);
      if (k < 0.15) return null;
      return [cx + (R * 2 * dot3(v, rgt)) / k, cy - (R * 2 * dot3(v, up)) / k];
    };

    // trails: each star's path over a full turn, above the horizon only
    const trailOf = (s: SkyStar, col: string, w: number) => {
      let prev: [number, number] | null = null;
      ctx.strokeStyle = col;
      ctx.lineWidth = w;
      ctx.beginPath();
      for (let k = 0; k <= 96; k++) {
        const v = toLocal(LST - s.ra + k * 3.75, s.dec, lat);
        const p = v[2] > 0 ? proj(v) : null;
        if (p && prev) ctx.lineTo(p[0], p[1]);
        else if (p) ctx.moveTo(p[0], p[1]);
        prev = p;
      }
      ctx.stroke();
    };
    if (trails) {
      for (const s of NAMED) trailOf(s, "rgba(160,180,230,0.16)", 1);
      for (let i = 0; i < BACKGROUND.length; i += 3) trailOf(BACKGROUND[i], "rgba(160,180,230,0.08)", 1);
    }
    trailOf({ ra: TEST_RA, dec, mag: 0 }, "rgba(232,121,249,0.75)", 2);

    // stars
    const place = (s: SkyStar) => {
      const v = toLocal(LST - s.ra, s.dec, lat);
      const p = v[2] > 0 ? proj(v) : null;
      if (p) D.dot(ctx, p[0], p[1], 2.6 - 1.8 * s.mag, `rgba(243,246,255,${1 - 0.55 * s.mag})`);
      return p;
    };
    BACKGROUND.forEach(place);
    const pos = NAMED.map(place);
    // constellation lines + names
    ctx.strokeStyle = "rgba(76,201,240,0.45)";
    ctx.lineWidth = 1;
    for (const [a, b] of LINES) {
      const pa = pos[a];
      const pb = pos[b];
      if (!pa || !pb) continue;
      ctx.beginPath();
      ctx.moveTo(pa[0], pa[1]);
      ctx.lineTo(pb[0], pb[1]);
      ctx.stroke();
    }
    NAMED.forEach((s, i) => {
      const p = pos[i];
      if (s.name && p) D.label(ctx, s.name, p[0] + 8, p[1] - 10, { size: 10, color: D.COL.sky, align: "left" });
    });
    // the test star
    const tvNow = toLocal(LST - TEST_RA, dec, lat);
    const tp = tvNow[2] > 0 ? proj(tvNow) : null;
    if (tp) {
      D.glow(ctx, tp[0], tp[1], 12, D.COL.accent, 0.7);
      D.dot(ctx, tp[0], tp[1], 4, D.COL.accent);
    }

    // celestial pole marker
    const poleV = toLocal(0, north ? 90 : -90, lat);
    const pp = proj(poleV);
    if (pp && poleV[2] >= -0.01) {
      ctx.strokeStyle = D.COL.amber;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(pp[0] - 7, pp[1]);
      ctx.lineTo(pp[0] + 7, pp[1]);
      ctx.moveTo(pp[0], pp[1] - 7);
      ctx.lineTo(pp[0], pp[1] + 7);
      ctx.stroke();
      D.label(ctx, "celestial pole", pp[0], pp[1] + 18, { size: 10, color: D.COL.amber });
    }
    // zenith marker
    const zp = proj([0, 0, 1]);
    if (zp && zp[1] > 10) D.label(ctx, "zenith ↑", zp[0], zp[1] + 4, { size: 10, color: D.COL.muted });

    // compass marks on the horizon
    const marks: Array<["N" | "E" | "S" | "W", number]> = [["N", 0], ["E", 90], ["S", 180], ["W", 270]];
    for (const [m, az] of marks) {
      const a = az * DEG;
      const p = proj([Math.sin(a), Math.cos(a), 0]);
      if (p && p[0] > 10 && p[0] < W - 10 && p[1] < H - 8) D.label(ctx, compass(m), p[0], p[1] + 14, { size: 13, bold: true, color: D.COL.amber });
    }
    const hrs = LST / 15;
    D.label(ctx, north ? "looking towards the north celestial pole" : "looking towards the south celestial pole", 14, 16, { size: 11, color: D.COL.muted, align: "left", maxW: 400 });
    D.label(ctx, `${tl("sidereal time")} ${String(Math.floor(hrs)).padStart(2, "0")}:${String(Math.floor((hrs % 1) * 60)).padStart(2, "0")}`, W - 14, 16, { size: 11, color: D.COL.muted, align: "right", mono: true });
    ctx.restore();

    /* ---- right: meridian cross-section ---- */
    const px = 575;
    D.panel(ctx, px, 10, 315, 400);
    D.label(ctx, "side view along the meridian", px + 157, 28, { size: 11, color: D.COL.muted, maxW: 300 });
    const ox = px + 157;
    const oy = 215;
    const rr = 115;
    D.ring(ctx, ox, oy, rr, "#2b3a55", 1.5);
    // horizon (N on the right when facing north)
    ctx.fillStyle = "rgba(27,36,24,0.9)";
    ctx.beginPath();
    ctx.arc(ox, oy, rr, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    D.wire(ctx, [[ox - rr - 12, oy], [ox + rr + 12, oy]], "#4b5d3f", 2);
    // the visible pole is always drawn on the right
    D.label(ctx, compass(north ? "N" : "S"), ox + rr + 22, oy, { size: 13, bold: true, color: D.COL.amber });
    D.label(ctx, compass(north ? "S" : "N"), ox - rr - 22, oy, { size: 13, bold: true, color: D.COL.amber });
    D.label(ctx, "zenith", ox, oy - rr - 12, { size: 10, color: D.COL.muted });
    // celestial axis at altitude |lat| towards the visible pole
    const ax = Math.cos(poleAlt * DEG);
    const ay = Math.sin(poleAlt * DEG);
    D.dashed(ctx, [[ox - ax * (rr + 8), oy + ay * (rr + 8)], [ox + ax * (rr + 8), oy - ay * (rr + 8)]], D.COL.amber, 1.5);
    D.dot(ctx, ox + ax * rr, oy - ay * rr, 4, D.COL.amber);
    D.label(ctx, "pole", ox + ax * rr + 6, oy - ay * rr - 12, { size: 10, color: D.COL.amber, align: "left" });
    D.label(ctx, `${poleAlt.toFixed(1)}°`, ox + rr - 26, oy - 12, { size: 11, color: D.COL.amber, mono: true });
    // celestial equator (perpendicular to the axis)
    const ex = Math.cos((poleAlt + 90) * DEG);
    const ey = Math.sin((poleAlt + 90) * DEG);
    D.wire(ctx, [[ox - ex * rr, oy + ey * rr], [ox + ex * rr, oy - ey * rr]], "rgba(76,201,240,0.6)", 1.5);
    D.label(ctx, "celestial equator", ox + ex * rr - 4, oy - ey * rr - 10, { size: 10, color: D.COL.sky, align: "center", maxW: 130 });
    // the test star's daily circle: a chord perpendicular to the axis
    const dN = north ? dec : -dec; // declination measured towards the visible pole
    const cxs = ox + ax * rr * Math.sin(dN * DEG);
    const cys = oy - ay * rr * Math.sin(dN * DEG);
    const half = rr * Math.cos(dN * DEG);
    const p1: [number, number] = [cxs + ex * half, cys - ey * half];
    const p2: [number, number] = [cxs - ex * half, cys + ey * half];
    D.wire(ctx, [p1, p2], "rgba(232,121,249,0.35)", 3);
    // the part above the horizon, brighter
    const above = (q: [number, number]) => q[1] <= oy;
    if (above(p1) || above(p2)) {
      const tcut = (p1[1] - oy) / (p1[1] - p2[1]);
      const cut: [number, number] = [p1[0] + (p2[0] - p1[0]) * tcut, oy];
      const a = above(p1) ? p1 : p2;
      const b = above(p1) && above(p2) ? p2 : cut;
      D.wire(ctx, [a, b], D.COL.accent, 3);
    }
    D.dot(ctx, p1[0], p1[1], 4.5, D.COL.accent);
    D.label(ctx, "test star's daily circle", ox, 388, { size: 10, color: D.COL.accent, maxW: 290 });
    D.label(ctx, `${tl("highest")} ${maxAlt.toFixed(1)}° · ${tl("lowest")} ${minAlt.toFixed(1)}°`, ox, 404 - 34, { size: 11, color: D.COL.text, mono: true, maxW: 290 });
  };

  return (
    <>
      <SimCanvas width={900} height={420} draw={draw} label="The night sky seen facing the visible celestial pole, with star trails, and a side view of the celestial sphere for the chosen latitude" />
      <Controls>
        <Segmented
          label="Go to"
          options={PRESETS.map((p) => ({ value: p.value, label: p.label }))}
          value={PRESETS.find((p) => Math.abs(p.lat - lat) < 0.05)?.value ?? ""}
          onChange={(v) => setLat(PRESETS.find((p) => p.value === v)?.lat ?? lat)}
        />
        <Slider label="Latitude" min={-90} max={90} step={0.5} value={lat} onChange={setLat} fmt={fmtLat} />
        <Slider label="Test star's declination" min={-90} max={90} step={1} value={dec} onChange={setDec} fmt={(v) => `${v > 0 ? "+" : ""}${v}°`} />
        <Slider label="Sky speed" min={0} max={6} step={0.5} value={speed} onChange={setSpeed} fmt={(v) => `${v} h/s`} />
        <Toggle label="Star trails" value={trails} onChange={setTrails} />
      </Controls>
      <Readouts>
        <Readout label="Altitude of the visible pole" value={`${poleAlt.toFixed(1)}° = |${tl("latitude")}|`} tone="amber" />
        <Readout label="Visible pole" value={lat === 0 ? "both, on the horizon" : north ? "north celestial pole" : "south celestial pole"} />
        <Readout label="Test star" value={status} tone={minAlt > 0 ? "good" : maxAlt < 0 ? "warn" : undefined} />
        <Readout label="Highest altitude" value={`${maxAlt.toFixed(1)}°`} />
        <Readout label="Circumpolar if declination beyond" value={lat === 0 ? "—" : `${north ? "+" : "−"}${(90 - poleAlt).toFixed(1)}°`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 0.2 — The tilted planet: orbit from above, Earth side-on at the
 * chosen date, and the year's daylight curve at the chosen latitude.
 * ===================================================================== */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function dateOf(day: number): { d: number; m: number } {
  let d = Math.round(day) - 1;
  let m = 0;
  while (m < 11 && d >= MONTH_DAYS[m]) {
    d -= MONTH_DAYS[m];
    m++;
  }
  return { d: d + 1, m };
}

/** The Sun's declination for a day of the year (equinox ≈ day 79.5), for a given tilt. */
function sunDec(day: number, tilt: number): number {
  const lam = ((day - 79.5) / 365.25) * 360;
  return Math.asin(Math.sin(tilt * DEG) * Math.sin(lam * DEG)) / DEG;
}

/** Hours of daylight (geometric: Sun's centre above the horizon). */
function dayHours(lat: number, dec: number): number {
  const x = -Math.tan(lat * DEG) * Math.tan(dec * DEG);
  if (x <= -1) return 24;
  if (x >= 1) return 0;
  return (2 * Math.acos(x)) / DEG / 15;
}

export function SeasonsLab() {
  const tl = useTl();
  const [day, setDay] = useState(172);
  const [lat, setLat] = useState(52.5);
  const [tilt, setTilt] = useState(23.4);

  const dec = sunDec(day, tilt);
  const noonAlt = 90 - Math.abs(lat - dec);
  const hours = dayHours(lat, dec);
  const dist = 1 - 0.0167 * Math.cos(((day - 3) / 365.25) * 2 * Math.PI);
  const perM2 = Math.max(0, Math.sin(noonAlt * DEG));
  const { d: dd, m: mm } = dateOf(day);
  const dateText = (d: number, m: number) => `${d} ${tl(MONTHS[m])}`;

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 460);

    /* ---- orbit from above ---- */
    const sx = 220;
    const sy = 200;
    const orb = 150;
    D.label(ctx, "the orbit, seen from above the north pole", 16, 16, { size: 11, color: D.COL.muted, align: "left", maxW: 400 });
    D.ring(ctx, sx, sy, orb, "#2b3a55", 1.5);
    D.glow(ctx, sx, sy, 46, D.COL.sun, 0.6);
    D.dot(ctx, sx, sy, 18, D.COL.sun);
    // month ticks
    for (let m = 0; m < 12; m++) {
      let start = 0;
      for (let k = 0; k < m; k++) start += MONTH_DAYS[k];
      const th = (90 + ((start + 15 - 79.5) / 365.25) * 360) * DEG;
      D.label(ctx, MONTHS[m], sx + (orb + 22) * Math.cos(th), sy - (orb + 22) * Math.sin(th), { size: 10, color: D.COL.muted });
    }
    const th = (90 + ((day - 79.5) / 365.25) * 360) * DEG;
    const ex = sx + orb * Math.cos(th);
    const ey = sy - orb * Math.sin(th);
    // Earth: day side towards the Sun
    const toSun = Math.atan2(sy - ey, sx - ex);
    D.dot(ctx, ex, ey, 13, "#14233d");
    ctx.fillStyle = D.COL.earth;
    ctx.beginPath();
    ctx.arc(ex, ey, 13, toSun - Math.PI / 2, toSun + Math.PI / 2);
    ctx.closePath();
    ctx.fill();
    // axis: the north end always points to +x (towards the June-solstice Sun direction)
    const axLen = 13 + 14 * Math.sin(tilt * DEG);
    D.arrow(ctx, ex - axLen * 0.6, ey, ex + axLen, ey, D.COL.amber, 2, 6);
    D.label(ctx, "N", ex + axLen + 8, ey, { size: 10, bold: true, color: D.COL.amber });
    D.label(ctx, "perihelion ≈ 3 Jan", sx + orb + 10, sy + 42, { size: 9, color: D.COL.muted, align: "left" });

    /* ---- side view of Earth on this date ---- */
    const bx = 470;
    D.panel(ctx, bx, 10, 420, 230);
    D.label(ctx, "Earth side-on, sunlight from the left", bx + 12, 26, { size: 11, color: D.COL.muted, align: "left", maxW: 400 });
    for (let k = 0; k < 5; k++) D.arrow(ctx, bx + 14, 70 + k * 34, bx + 92, 70 + k * 34, "rgba(255,209,102,0.55)", 1.5, 6);
    const gx = bx + 250;
    const gy = 128;
    const gr = 88;
    // night half on the right
    D.dot(ctx, gx, gy, gr, "#0f1a2e");
    ctx.fillStyle = D.COL.earth;
    ctx.beginPath();
    ctx.arc(gx, gy, gr, Math.PI / 2, (3 * Math.PI) / 2);
    ctx.closePath();
    ctx.fill();
    // axis tilted by the Sun's declination: north pole leans towards the Sun when dec > 0
    const tiltRad = dec * DEG;
    const nx = -Math.sin(tiltRad);
    const ny = -Math.cos(tiltRad);
    D.wire(ctx, [[gx - nx * (gr + 16), gy - ny * (gr + 16)], [gx + nx * (gr + 18), gy + ny * (gr + 18)]], D.COL.amber, 2);
    D.label(ctx, "N", gx + nx * (gr + 28), gy + ny * (gr + 28), { size: 11, bold: true, color: D.COL.amber });
    // equator and the chosen latitude line (perpendicular to the axis)
    const lineAt = (phi: number, col: string, w: number) => {
      const off = gr * Math.sin(phi * DEG);
      const half = gr * Math.cos(phi * DEG);
      const mx = gx + nx * off;
      const my = gy + ny * off;
      D.wire(ctx, [[mx - ny * half, my + nx * half], [mx + ny * half, my - nx * half]], col, w);
    };
    lineAt(0, "rgba(221,230,240,0.35)", 1);
    lineAt(lat, D.COL.accent, 2.5);
    // the observer at noon: on the sunward limb of the latitude circle
    const off = gr * Math.sin(lat * DEG);
    const half = gr * Math.cos(lat * DEG);
    const obx = gx + nx * off + ny * half;
    const oby = gy + ny * off - nx * half;
    D.dot(ctx, obx, oby, 5, D.COL.accent);
    if (noonAlt > 0) D.arrow(ctx, obx - 70, oby, obx - 8, oby, D.COL.sun, 2, 7);
    D.label(ctx, `${tl("noon Sun")} ${noonAlt.toFixed(1)}°`, bx + 410, 220, { size: 12, color: D.COL.sun, align: "right", mono: true });
    D.label(ctx, `${tl("Sun overhead at")} ${fmtLat(Math.round(dec * 10) / 10)}`, bx + 12, 220, { size: 11, color: D.COL.text, align: "left", maxW: 220 });

    /* ---- the year at this latitude ---- */
    const cx0 = 500;
    const cy0 = 262;
    const cw = 370;
    const ch = 150;
    D.axes(ctx, cx0, cy0, cw, ch);
    D.label(ctx, "hours of daylight through the year", cx0 + 6, cy0 - 8, { size: 10, color: D.COL.muted, align: "left", maxW: 300 });
    for (const hh of [0, 6, 12, 18, 24]) {
      const y = cy0 + ch - (hh / 24) * ch;
      D.label(ctx, `${hh}`, cx0 - 8, y, { size: 9, color: D.COL.muted, align: "right" });
      D.wire(ctx, [[cx0, y], [cx0 + cw, y]], "rgba(51,68,94,0.4)", 1);
    }
    const pts: Array<[number, number]> = [];
    for (let k = 1; k <= 365; k += 2) pts.push([cx0 + ((k - 1) / 364) * cw, cy0 + ch - (dayHours(lat, sunDec(k, tilt)) / 24) * ch]);
    D.curve(ctx, pts, D.COL.sun, 2.5, cy0 + ch);
    for (let m = 0; m < 12; m++) {
      let start = 0;
      for (let k = 0; k < m; k++) start += MONTH_DAYS[k];
      D.label(ctx, MONTHS[m], cx0 + ((start + 15) / 364) * cw, cy0 + ch + 12, { size: 9, color: D.COL.muted });
    }
    const mx = cx0 + ((day - 1) / 364) * cw;
    D.wire(ctx, [[mx, cy0], [mx, cy0 + ch]], D.COL.accent, 2);
    D.dot(ctx, mx, cy0 + ch - (hours / 24) * ch, 5, D.COL.accent);

    D.meter(ctx, 24, 392, 190, "date", dateText(dd, mm), D.COL.accent);
    D.meter(ctx, 224, 392, 230, "distance to the Sun", `${dist.toFixed(3)} AU`, D.COL.sky);
  };

  return (
    <>
      <SimCanvas width={900} height={440} draw={draw} label="Earth on its orbit with a fixed tilted axis, Earth side-on with the noon sunlight at a chosen latitude, and the year's daylight curve" />
      <Controls>
        <Slider label="Date" min={1} max={365} step={1} value={day} onChange={setDay} fmt={() => dateText(dd, mm)} />
        <Slider label="Latitude" min={-90} max={90} step={0.5} value={lat} onChange={setLat} fmt={fmtLat} />
        <Slider label="Axial tilt" min={0} max={45} step={0.1} value={tilt} onChange={setTilt} fmt={(v) => `${v.toFixed(1)}°`} />
      </Controls>
      <Readouts>
        <Readout label="Sun's declination" value={`${dec >= 0 ? "+" : "−"}${Math.abs(dec).toFixed(1)}°`} tone="amber" />
        <Readout label="Noon Sun altitude" value={noonAlt > 0 ? `${noonAlt.toFixed(1)}°` : tl("below the horizon all day")} />
        <Readout label="Daylight" value={`${Math.floor(Math.round(hours * 60) / 60)} h ${String(Math.round(hours * 60) % 60).padStart(2, "0")} min`} tone="good" />
        <Readout label="Noon sunlight per m², vs. overhead Sun" value={`${(perM2 * 100).toFixed(0)} %`} />
        <Readout label="Distance to the Sun" value={`${dist.toFixed(3)} AU`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 0.3 — Phases and shadows: drag the Moon round its orbit, see the
 * phase from either hemisphere, and tilt the orbit to make or miss an
 * eclipse at new and full Moon.
 * ===================================================================== */

const SYNODIC = 29.53;

function phaseName(e: number): string {
  if (e < 6 || e > 354) return "New Moon";
  if (e < 84) return "Waxing crescent";
  if (e <= 96) return "First quarter";
  if (e < 174) return "Waxing gibbous";
  if (e <= 186) return "Full Moon";
  if (e < 264) return "Waning gibbous";
  if (e <= 276) return "Last quarter";
  return "Waning crescent";
}

/** Draw the Moon's face: lit limb on side `s` (+1 right), terminator by elongation. */
function moonFace(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, elong: number, litRight: boolean) {
  D.dot(ctx, cx, cy, r, "#23272f");
  const e = elong * DEG;
  const s = (elong % 360 < 180 ? 1 : -1) * (litRight ? 1 : -1);
  const k = Math.cos(e);
  ctx.fillStyle = D.COL.moon;
  ctx.beginPath();
  for (let i = 0; i <= 60; i++) {
    const y = -r + (2 * r * i) / 60;
    const w = Math.sqrt(Math.max(0, r * r - y * y));
    const x = cx + s * w;
    if (i === 0) ctx.moveTo(x, cy + y);
    else ctx.lineTo(x, cy + y);
  }
  for (let i = 60; i >= 0; i--) {
    const y = -r + (2 * r * i) / 60;
    const w = Math.sqrt(Math.max(0, r * r - y * y));
    ctx.lineTo(cx + s * k * w, cy + y);
  }
  ctx.closePath();
  ctx.fill();
  D.ring(ctx, cx, cy, r, "rgba(201,204,211,0.25)", 1);
}

export function MoonPhaseLab() {
  const tl = useTl();
  const [age, setAge] = useState(7.4);
  const [tiltDeg, setTiltDeg] = useState(5.1);
  const [node, setNode] = useState(60);
  const [hemi, setHemi] = useState<"north" | "south">("north");
  const dragging = useRef(false);

  const elong = ((age / SYNODIC) * 360) % 360;
  const lit = (1 - Math.cos(elong * DEG)) / 2;
  const beta = Math.asin(Math.sin(tiltDeg * DEG) * Math.sin((elong - node) * DEG)) / DEG;
  const nearNew = elong < 12 || elong > 348;
  const nearFull = Math.abs(elong - 180) < 12;
  const dir = beta >= 0 ? "north" : "south";
  let eclipse = "not at new or full Moon — no eclipse possible";
  let tone: "good" | "warn" | undefined;
  if (nearNew) {
    eclipse = Math.abs(beta) < 1.5 ? "solar eclipse — the Moon's shadow reaches Earth" : `${tl("new Moon passes")} ${Math.abs(beta).toFixed(1)}° ${tl(dir)} ${tl("of the Sun — no eclipse")}`;
    tone = Math.abs(beta) < 1.5 ? "good" : "warn";
  } else if (nearFull) {
    eclipse = Math.abs(beta) < 1.0 ? "lunar eclipse — the Moon enters Earth's shadow" : `${tl("full Moon passes")} ${Math.abs(beta).toFixed(1)}° ${tl(dir)} ${tl("of Earth's shadow — no eclipse")}`;
    tone = Math.abs(beta) < 1.0 ? "good" : "warn";
  }

  const ex = 220;
  const ey = 200;
  const mr = 140;

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);

    /* ---- top view ---- */
    D.label(ctx, "from above the north pole · sunlight from the right", 16, 16, { size: 11, color: D.COL.muted, align: "left", maxW: 420 });
    for (let k = 0; k < 6; k++) D.arrow(ctx, 440, 70 + k * 52, 395, 70 + k * 52, "rgba(255,209,102,0.5)", 1.5, 6);
    D.ring(ctx, ex, ey, mr, "#2b3a55", 1.5);
    // Earth's shadow, pointing away from the Sun
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.fillRect(ex - mr - 30, ey - 16, mr + 30, 32);
    D.label(ctx, "Earth's shadow", ex - mr + 8, ey - 26, { size: 10, color: D.COL.muted, align: "left" });
    D.dot(ctx, ex, ey, 16, "#14233d");
    ctx.fillStyle = D.COL.earth;
    ctx.beginPath();
    ctx.arc(ex, ey, 16, -Math.PI / 2, Math.PI / 2);
    ctx.closePath();
    ctx.fill();
    // ghost Moons every phase step, each half lit on the Sun side
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * 2 * Math.PI;
      const gx = ex + mr * Math.cos(a);
      const gy = ey - mr * Math.sin(a);
      D.dot(ctx, gx, gy, 6, "#23272f");
      ctx.fillStyle = "rgba(201,204,211,0.45)";
      ctx.beginPath();
      ctx.arc(gx, gy, 6, -Math.PI / 2, Math.PI / 2);
      ctx.closePath();
      ctx.fill();
    }
    const ma = elong * DEG;
    const mx = ex + mr * Math.cos(ma);
    const my = ey - mr * Math.sin(ma);
    D.dashed(ctx, [[ex, ey], [mx, my]], "rgba(221,230,240,0.35)", 1);
    D.dot(ctx, mx, my, 11, "#23272f");
    ctx.fillStyle = D.COL.moon;
    ctx.beginPath();
    ctx.arc(mx, my, 11, -Math.PI / 2, Math.PI / 2);
    ctx.closePath();
    ctx.fill();
    D.ring(ctx, mx, my, 15, D.COL.accent, 2);
    D.label(ctx, "drag the Moon", mx, my + 26, { size: 10, color: D.COL.accent });

    /* ---- the Moon as seen from Earth ---- */
    D.panel(ctx, 460, 10, 430, 200);
    D.label(ctx, hemi === "north" ? "seen from the northern hemisphere" : "seen from the southern hemisphere", 476, 26, { size: 11, color: D.COL.muted, align: "left", maxW: 400 });
    moonFace(ctx, 580, 115, 70, elong, hemi === "north");
    D.label(ctx, phaseName(elong), 770, 90, { size: 15, bold: true, color: D.COL.accent, maxW: 220 });
    D.label(ctx, `${tl("lit")}: ${(lit * 100).toFixed(0)} %`, 770, 118, { size: 13, mono: true });
    D.label(ctx, `${tl("day")} ${age.toFixed(1)} ${tl("of")} 29.5`, 770, 142, { size: 12, mono: true, color: D.COL.muted });

    /* ---- edge-on view of the tilted orbit ---- */
    const by = 230;
    D.panel(ctx, 460, by, 430, 200);
    D.label(ctx, "side view: Moon's height above Earth's orbital plane (×6)", 476, by + 16, { size: 11, color: D.COL.muted, align: "left", maxW: 400 });
    const lx = 675;
    const ly = by + 112;
    D.wire(ctx, [[470, ly], [880, ly]], "rgba(255,209,102,0.35)", 1);
    D.label(ctx, "ecliptic", 876, ly - 10, { size: 9, color: D.COL.sun, align: "right" });
    D.glow(ctx, 478, ly, 26, D.COL.sun, 0.5);
    D.label(ctx, "to the Sun", 500, ly + 16, { size: 9, color: D.COL.sun, align: "left" });
    // eclipse bands at the Moon's distance on both sides
    const sc = 6 * 2.4; // px per degree (×6 exaggeration)
    const reach = 150;
    ctx.fillStyle = "rgba(71,194,107,0.12)";
    ctx.fillRect(lx - reach - 14, ly - 1.5 * sc, 28, 3 * sc);
    ctx.fillStyle = "rgba(242,109,109,0.14)";
    ctx.fillRect(lx + reach - 14, ly - 1.0 * sc, 28, 2 * sc);
    // Earth's shadow cone to the right
    ctx.fillStyle = "rgba(0,0,0,0.5)";
    ctx.beginPath();
    ctx.moveTo(lx, ly - 12);
    ctx.lineTo(lx + reach + 30, ly - 6);
    ctx.lineTo(lx + reach + 30, ly + 6);
    ctx.lineTo(lx, ly + 12);
    ctx.closePath();
    ctx.fill();
    D.dot(ctx, lx, ly, 12, D.COL.earth);
    // the tilted orbit, drawn as the Moon's track, and the Moon on it
    const track: Array<[number, number]> = [];
    for (let a = 0; a <= 360; a += 6) {
      const b = Math.asin(Math.sin(tiltDeg * DEG) * Math.sin((a - node) * DEG)) / DEG;
      track.push([lx - reach * Math.cos(a * DEG), ly - b * sc]);
    }
    D.wire(ctx, track, "rgba(201,204,211,0.25)", 1);
    const mxe = lx - reach * Math.cos(elong * DEG);
    const mye = ly - beta * sc;
    D.dot(ctx, mxe, mye, 7, D.COL.moon);
    D.ring(ctx, mxe, mye, 10, D.COL.accent, 1.5);
    D.label(ctx, "solar-eclipse zone", lx - reach, by + 186, { size: 9, color: D.COL.good });
    D.label(ctx, "lunar-eclipse zone", lx + reach, by + 186, { size: 9, color: D.COL.bad });

    /* ---- verdict on the left ---- */
    D.meter(ctx, 24, 380, 200, "Moon above/below ecliptic", `${beta >= 0 ? "+" : "−"}${Math.abs(beta).toFixed(2)}°`, D.COL.accent);
  };

  const setFromPointer = (p: { x: number; y: number }) => {
    const a = Math.atan2(-(p.y - ey), p.x - ex) / DEG;
    const e = (a + 360) % 360;
    setAge(Math.round(((e / 360) * SYNODIC) * 10) / 10);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onPointerDown={(p) => {
          if (p.x < 450) {
            dragging.current = true;
            setFromPointer(p);
          }
        }}
        onPointerMove={(p) => {
          if (dragging.current) setFromPointer(p);
        }}
        onPointerUp={() => (dragging.current = false)}
        label="Earth and the Moon from above with sunlight from one side, the Moon's phase as seen from Earth, and an edge-on view of the tilted lunar orbit for eclipses"
      />
      <Controls>
        <Slider label="Moon's age" min={0} max={29.5} step={0.1} value={age} onChange={setAge} fmt={(v) => `${v.toFixed(1)} d`} />
        <Slider label="Orbit tilt" min={0} max={10} step={0.1} value={tiltDeg} onChange={setTiltDeg} fmt={(v) => `${v.toFixed(1)}°`} />
        <Slider label="Line of nodes vs. Sun" min={0} max={180} step={1} value={node} onChange={setNode} fmt={(v) => `${v}°`} />
        <Segmented
          label="Seen from"
          options={[
            { value: "north", label: "northern hemisphere" },
            { value: "south", label: "southern hemisphere" },
          ]}
          value={hemi}
          onChange={setHemi}
        />
      </Controls>
      <Readouts>
        <Readout label="Phase" value={phaseName(elong)} tone="amber" />
        <Readout label="Lit fraction" value={`${(lit * 100).toFixed(0)} %`} />
        <Readout label="Elongation from the Sun" value={`${elong.toFixed(0)}°`} />
        <Readout label="Eclipse?" value={eclipse} tone={tone} />
      </Readouts>
    </>
  );
}

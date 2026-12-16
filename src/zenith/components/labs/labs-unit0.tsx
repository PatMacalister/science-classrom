"use client";

import { useRef, useState } from "react";
import { Actions, Controls, Readout, Readouts, Segmented, Slider, useTl } from "@/zenith/components/controls";
import { LabCanvas, backdrop, divider, panelTitle, useClock } from "@/zenith/components/labs/common";
import { OBLIQUITY, RAD, SIDEREAL_DAY_H, altAz, domePoint, eclipticDec, eclipticRA, fmtDate, norm360, sunLongitude, transitAltitude } from "@/zenith/lib/sim/astro";
import { clamp, fmtNum } from "@/zenith/lib/sim/helpers";
import { tl as ctl } from "@/zenith/lib/labStrings";
import * as D from "@/zenith/lib/sim/draw";

type Ctx = CanvasRenderingContext2D;

/** A ring of the armillary sphere: points given as azimuth and altitude, drawn solid in front and faint behind. */
function ring3d(ctx: Ctx, pts: Array<{ az: number; alt: number }>, cx: number, cy: number, r: number, viewAz: number, viewEl: number, color: string, width = 2) {
  for (const front of [false, true]) {
    ctx.beginPath();
    let pen = false;
    for (const p of pts) {
      const q = domePoint(p.az, p.alt, viewAz, viewEl);
      if (q.near >= 0 === front) {
        if (pen) ctx.lineTo(cx + q.x * r, cy + q.y * r);
        else ctx.moveTo(cx + q.x * r, cy + q.y * r);
        pen = true;
      } else pen = false;
    }
    ctx.strokeStyle = front ? color : D.alpha(color, 0.3);
    ctx.lineWidth = front ? width : Math.max(1, width - 0.8);
    ctx.stroke();
  }
}

/* =====================================================================
 * Lab 0.1 — The armillary sphere. Horizon, meridian, celestial equator,
 * polar axis and ecliptic for a chosen latitude; the sphere turns with the
 * sky, and a side view shows the two angles that depend on latitude.
 * ===================================================================== */

export function ArmillaryLab() {
  const t = useTl();
  const [lat, setLat] = useState(34);
  const [turn, setTurn] = useState(6);
  const [doy, setDoy] = useState(172);
  const [viewAz, setViewAz] = useState(205);
  const lon = sunLongitude(doy);
  const dec = eclipticDec(lon);
  const lst = turn * 15;
  const sun = altAz(lat, dec, lst - eclipticRA(lon));
  const noon = transitAltitude(lat, dec);
  const grabAt = useRef({ x: 0, az: 0 });

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "our model of an armillary sphere, seen from outside");
    const cx = 225;
    const cy = 240;
    const R = 150;
    const el = 18;
    const ringOf = (fn: (a: number) => { az: number; alt: number }) => Array.from({ length: 121 }, (_, i) => fn(i * 3));
    D.ellipse(ctx, cx, cy, R, R * Math.sin(el * RAD), "rgba(0,0,0,0)", 0, "rgba(71,194,107,0.10)");
    ring3d(ctx, ringOf((a) => ({ az: a, alt: 0 })), cx, cy, R, viewAz, el, D.COL.good, 2.5);
    ring3d(ctx, ringOf((a) => (a <= 180 ? { az: 0, alt: a } : { az: 180, alt: 360 - a })), cx, cy, R, viewAz, el, D.COL.muted, 1.5);
    ring3d(ctx, ringOf((h) => altAz(lat, 0, h)), cx, cy, R, viewAz, el, D.COL.sky, 2.5);
    ring3d(ctx, ringOf((l) => altAz(lat, eclipticDec(l), lst - eclipticRA(l))), cx, cy, R, viewAz, el, D.COL.amber, 2.5);
    // the polar axis, through the sphere
    const north = domePoint(0, lat, viewAz, el);
    D.wire(ctx, [[cx - north.x * R * 1.12, cy - north.y * R * 1.12], [cx + north.x * R * 1.12, cy + north.y * R * 1.12]], D.COL.violet, 2);
    D.label(ctx, lat >= 0 ? "north celestial pole" : "south celestial pole", cx + (lat >= 0 ? 1 : -1) * north.x * R * 1.12, cy + (lat >= 0 ? 1 : -1) * north.y * R * 1.12 - 12, { size: 12, color: D.COL.violet, maxW: 170 });
    // compass points on the horizon ring
    for (const [name, az] of [["N", 0], ["E", 90], ["S", 180], ["W", 270]] as const) {
      const q = domePoint(az, 0, viewAz, el);
      D.label(ctx, name, cx + q.x * (R + 16), cy + q.y * (R + 16) + 2, { size: 13, bold: true, color: q.near >= 0 ? D.COL.text : D.COL.muted });
    }
    const s = domePoint(sun.az, sun.alt, viewAz, el);
    D.glow(ctx, cx + s.x * R, cy + s.y * R, 22, D.COL.sun, s.near >= 0 ? 0.5 : 0.2);
    D.disc(ctx, cx + s.x * R, cy + s.y * R, 7, s.near >= 0 ? D.COL.sun : D.alpha(D.COL.sun, 0.45));
    D.disc(ctx, cx, cy, 4, D.COL.text);
    D.label(ctx, "you", cx, cy + 14, { size: 12, color: D.COL.muted });

    // right: the meridian plane, seen from the east (north on the right)
    panelTitle(ctx, "cut along the meridian, seen from the east", true);
    const mx = 675;
    const my = 290;
    const M = 150;
    ctx.beginPath();
    ctx.arc(mx, my, M, Math.PI, 2 * Math.PI);
    ctx.strokeStyle = D.COL.muted;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    D.wire(ctx, [[mx - M - 14, my], [mx + M + 14, my]], D.COL.good, 2.5);
    D.label(ctx, "S", mx - M - 24, my, { size: 13, bold: true });
    D.label(ctx, "N", mx + M + 24, my, { size: 13, bold: true });
    D.label(ctx, "zenith", mx, my - M - 12, { size: 12, color: D.COL.muted });
    const at = (alt: number, k = 1): [number, number] => [mx + Math.cos(alt * RAD) * M * k, my - Math.sin(alt * RAD) * M * k];
    // altitude measured from the north point: pole at `lat`, equator at lat + 90
    const pole = lat >= 0 ? lat : 180 + lat;
    D.wire(ctx, [[mx, my], at(pole, 1.08)], D.COL.violet, 2);
    D.wire(ctx, [[mx, my], at(lat + 90, 1.0)], D.COL.sky, 2.5);
    D.wire(ctx, [[mx, my], at(lat + 90 - dec, 1.0)], D.COL.sun, 2);
    D.disc(ctx, ...at(lat + 90 - dec), 7, D.COL.sun);
    for (const d of [-OBLIQUITY, OBLIQUITY]) D.dashed(ctx, [[mx, my], at(lat + 90 - d, 1.0)], D.alpha(D.COL.amber, 0.8), 1.2, [4, 5]);
    ctx.beginPath();
    ctx.arc(mx, my, 44, -Math.max(0, pole) * RAD, 0);
    ctx.strokeStyle = D.COL.violet;
    ctx.lineWidth = 2;
    ctx.stroke();
    D.label(ctx, `${ctl("pole height")} ${fmtNum(Math.abs(lat), 0)}°`, mx + 96, my + 22, { size: 13, color: D.COL.violet, maxW: 190 });
    D.label(ctx, `${ctl("equator at the meridian")} ${fmtNum(90 - Math.abs(lat), 0)}°`, mx - 80, my + 22, { size: 13, color: D.COL.sky, maxW: 230 });
    D.label(ctx, "dashed: the Sun's highest and lowest noon of the year", mx, my + 56, { size: 12, color: D.COL.muted, maxW: 410 });
    D.disc(ctx, mx, my, 4, D.COL.text);
    P_legend(ctx);
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="An armillary sphere drawn as rings: the horizon, the meridian, the celestial equator, the ecliptic with the Sun on it and the polar axis, tilted for the chosen latitude; beside it a cut along the meridian showing the height of the pole and of the equator"
        drag={{
          free: true,
          grab: (p) => {
            if (p.x > 450) return false;
            grabAt.current = { x: p.x, az: viewAz };
            return true;
          },
          move: (p) => setViewAz(Math.round(norm360(grabAt.current.az - (p.x - grabAt.current.x) * 0.6))),
        }}
      />
      <Controls>
        <Slider label="Latitude" min={-90} max={90} step={1} value={lat} onChange={setLat} fmt={(v) => `${fmtNum(v, 0)}°`} />
        <Slider label="Turn the sphere (sidereal time)" min={0} max={24} step={0.25} value={turn} onChange={setTurn} fmt={(v) => `${fmtNum(v, 2)} h`} />
        <Slider label="Date (places the Sun on the ecliptic)" min={1} max={365} step={1} value={doy} onChange={setDoy} fmt={(v) => fmtDate(v, t)} />
        <Slider label="Walk around the sphere" min={0} max={359} step={1} value={viewAz} onChange={setViewAz} fmt={(v) => `${v}°`} />
        <Actions
          label="Places"
          actions={[
            { label: "Los Angeles 34° N", onClick: () => setLat(34) },
            { label: "Equator", onClick: () => setLat(0) },
            { label: "North Pole", onClick: () => setLat(90) },
            { label: "Sydney 34° S", onClick: () => setLat(-34) },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Height of the celestial pole" value={`${fmtNum(Math.abs(lat), 0)}°`} />
        <Readout label="Equator crosses the meridian at" value={`${fmtNum(90 - Math.abs(lat), 0)}°`} />
        <Readout label="Sun's declination" value={`${fmtNum(dec, 1)}°`} />
        <Readout label="Sun's height at noon" value={noon > 0 ? `${fmtNum(noon, 1)}°` : "below the horizon"} tone={noon > 0 ? undefined : "amber"} />
        <Readout label="Sun right now" value={sun.alt > 0 ? `${fmtNum(sun.alt, 0)}° ${t("above the horizon")}` : "below the horizon"} />
      </Readouts>
    </>
  );
}

function P_legend(ctx: Ctx) {
  const items: Array<[string, string]> = [
    [D.COL.good, "horizon"],
    [D.COL.sky, "celestial equator"],
    [D.COL.amber, "ecliptic"],
    [D.COL.violet, "polar axis"],
  ];
  const nv = D.narrow();
  if (nv) {
    if (nv.legends) nv.legends.push(...items);
    return;
  }
  let x = 40;
  for (const [color, text] of items) {
    D.wire(ctx, [[x, 408], [x + 18, 408]], color, 3);
    D.label(ctx, text, x + 24, 408, { size: 12, align: "left" });
    x += 34 + D.textWidth(ctx, text, { size: 12 });
  }
}

/* =====================================================================
 * Lab 0.2 — The Foucault pendulum. The swing plane turns against the
 * floor at 360° · sin(latitude) per sidereal day (the exact result for
 * small swings); pegs on a ring fall as the plane reaches them.
 * ===================================================================== */

const PEGS = 48;
const PLACES: Array<{ label: string; lat: number }> = [
  { label: "North Pole", lat: 90 },
  { label: "Los Angeles", lat: 34.1 },
  { label: "Equator", lat: 0 },
  { label: "Sydney", lat: -33.9 },
];

export function FoucaultLab() {
  const t = useTl();
  const [lat, setLat] = useState(34.1);
  const [running, setRunning] = useState(false);
  const [speed, setSpeed] = useState<"1" | "4">("1");
  const [hours, setHours] = useClock(running, Number(speed), 96);
  const rate = (360 / SIDEREAL_DAY_H) * Math.sin(lat * RAD); // degrees per hour, clockwise from above when positive
  const turned = rate * hours;
  const period = Math.abs(rate) < 1e-6 ? Infinity : 360 / Math.abs(rate);
  // a peg at bearing b falls once the plane (both ends of it) has swept past it
  const step = 360 / PEGS;
  const pegDown = (i: number) => {
    const b = (i + 0.5) * step;
    const rel = norm360((rate >= 0 ? b : -b)) % 180;
    return Math.abs(turned) >= 180 || rel <= Math.abs(turned);
  };
  const down = Array.from({ length: PEGS }, (_, i) => pegDown(i)).filter(Boolean).length;

  const draw = (ctx: Ctx, _dt: number, now: number) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "the floor under the pendulum, seen from above");
    const cx = 225;
    const cy = 232;
    const R = 158;
    D.disc(ctx, cx, cy, R, "#0e1522");
    D.circle(ctx, cx, cy, R, D.COL.line, 2);
    D.label(ctx, "N", cx, cy - R - 12, { size: 13, bold: true });
    for (let i = 0; i < PEGS; i++) {
      const b = (i + 0.5) * step * RAD;
      const x = cx + Math.sin(b) * (R - 16);
      const y = cy - Math.cos(b) * (R - 16);
      if (pegDown(i)) D.wire(ctx, [[x - 4, y - 4], [x + 4, y + 4]], D.COL.muted, 2);
      else D.disc(ctx, x, y, 4, D.COL.amber);
    }
    const th = turned * RAD;
    const ux = Math.sin(th);
    const uy = -Math.cos(th);
    D.dashed(ctx, [[cx - ux * (R - 6), cy - uy * (R - 6)], [cx + ux * (R - 6), cy + uy * (R - 6)]], D.alpha(D.COL.accent, 0.7), 1.5, [6, 5]);
    D.dashed(ctx, [[cx, cy - (R - 6)], [cx, cy + (R - 6)]], D.alpha(D.COL.muted, 0.5), 1, [3, 6]);
    const sw = Math.sin(now * 1.6) * (R - 22);
    D.glow(ctx, cx + ux * sw, cy + uy * sw, 26, D.COL.accent, 0.35);
    D.disc(ctx, cx + ux * sw, cy + uy * sw, 10, D.COL.sun);
    D.label(ctx, "grey dashes: where the swing began", cx, 410, { size: 12, color: D.COL.muted, maxW: 400 });

    panelTitle(ctx, "the same place, seen from space", true);
    const ex = 675;
    const ey = 228;
    const E = 128;
    D.disc(ctx, ex, ey, E, "#12233a");
    D.circle(ctx, ex, ey, E, D.COL.sky, 1.5);
    D.wire(ctx, [[ex, ey - E - 22], [ex, ey + E + 22]], D.COL.violet, 1.5);
    D.ellipse(ctx, ex, ey, E, E * 0.16, D.alpha(D.COL.muted, 0.7), 1);
    const py = ey - Math.sin(lat * RAD) * E;
    const pr = Math.cos(lat * RAD) * E;
    D.ellipse(ctx, ex, py, pr, pr * 0.16, D.COL.amber, 2);
    // the place rides round its circle of latitude once a sidereal day
    const ph = (hours / SIDEREAL_DAY_H) * 2 * Math.PI;
    const px = ex + Math.sin(ph) * pr;
    const front = Math.cos(ph) >= 0;
    D.disc(ctx, px, py + Math.cos(ph) * pr * 0.16, 6, front ? D.COL.sun : D.alpha(D.COL.sun, 0.35));
    D.label(ctx, "axis", ex + 22, ey - E - 14, { size: 12, color: D.COL.violet });
    D.label(ctx, `${ctl("turn of the swing plane per day")}: ${fmtNum(Math.abs(rate) * 24, 0)}°`, ex, 392, { size: 13, maxW: 410 });
    D.label(ctx, "= 360° × sin(latitude), for each turn of the Earth", ex, 412, { size: 12, color: D.COL.muted, maxW: 410 });
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="A pendulum seen from above, swinging over a floor with a ring of 48 pegs; the line of its swing slowly turns and knocks the pegs down. Beside it the Earth from space with the pendulum's place riding around its circle of latitude"
      />
      <Controls>
        <Actions label="Place" actions={PLACES.map((p) => ({ label: p.label, onClick: () => { setLat(p.lat); setHours(0); }, active: lat === p.lat }))} />
        <Slider label="Latitude" min={-90} max={90} step={0.1} value={lat} onChange={(v) => { setLat(v); setHours(0); }} fmt={(v) => `${fmtNum(v, 1)}°`} />
        <Slider label="Time since the start" min={0} max={96} step={0.25} value={Math.round(hours * 4) / 4} onChange={setHours} fmt={(v) => `${fmtNum(v, 2)} h`} />
        <Segmented label="Time lapse" options={[{ value: "1", label: "1 hour a second" }, { value: "4", label: "4 hours a second" }]} value={speed} onChange={setSpeed} />
        <Actions
          actions={[
            { label: running ? "Pause" : "Let it swing", onClick: () => setRunning(!running), active: running },
            { label: "↺ Reset", onClick: () => { setRunning(false); setHours(0); } },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Latitude" value={`${fmtNum(lat, 1)}°`} />
        <Readout label="Swing plane turns by" value={`${fmtNum(Math.abs(rate), 2)}° ${t("per hour")}`} />
        <Readout label="Direction seen from above" value={Math.abs(rate) < 1e-6 ? "none" : rate > 0 ? "clockwise" : "anticlockwise"} />
        <Readout label="One full turn takes" value={isFinite(period) ? `${fmtNum(period, 1)} h` : "it never turns"} tone={isFinite(period) ? undefined : "amber"} />
        <Readout label="Turned so far" value={`${fmtNum(Math.abs(turned), 1)}°`} />
        <Readout label="Pegs down" value={`${down} / ${PEGS}`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 0.3 — The zodiac band. The Sun's place on the ecliptic for a date,
 * the twelve equal signs counted from the spring equinox, and the thirteen
 * constellations the ecliptic really crosses; precession slides one
 * against the other.
 * ===================================================================== */

/** Where the ecliptic enters each constellation: ecliptic longitude for the year 2000, rounded to a degree (our figures, from the modern constellation boundaries). */
const CONSTELLATIONS: Array<[string, number]> = [
  ["Aries", 29], ["Taurus", 53], ["Gemini", 90], ["Cancer", 118], ["Leo", 138], ["Virgo", 174], ["Libra", 218],
  ["Scorpius", 241], ["Ophiuchus", 248], ["Sagittarius", 266], ["Capricornus", 300], ["Aquarius", 328], ["Pisces", 352],
];
/** Latin three-letter abbreviation, the same in both languages: the zero-width space keeps "Leo" from being translated as a full name. */
const abbr = (name: string) => `${name.slice(0, 3)}\u200b`;
/** The full name in the reader's language with the abbreviation the rings use behind it: "Schlangenträger (Oph)". */
const named = (name: string, tr: (s: string) => string) => `${tr(name)} (${name.slice(0, 3)})`;
const SIGNS = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
/** Precession: the equinox slides once around the ecliptic in about 25,800 years. */
const PRECESSION_YEARS = 25800;

function constellationAt(lon2000: number): number {
  const l = norm360(lon2000);
  let k = CONSTELLATIONS.length - 1;
  CONSTELLATIONS.forEach(([, from], i) => {
    if (l >= from) k = i;
  });
  return l < CONSTELLATIONS[0][1] ? CONSTELLATIONS.length - 1 : k;
}

export function ZodiacLab() {
  const t = useTl();
  const [doy, setDoy] = useState(100);
  const [year, setYear] = useState(2000);
  const lon = sunLongitude(doy);
  // the equinox, from which the signs are counted, has slid back by this much against the stars since 2000
  const slip = ((year - 2000) / PRECESSION_YEARS) * 360;
  const starLon = norm360(lon - slip);
  const sign = Math.floor(lon / 30) % 12;
  const con = constellationAt(starLon);
  const equinoxIn = constellationAt(-slip);
  const same = SIGNS[sign].slice(0, 4) === CONSTELLATIONS[con][0].slice(0, 4);

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "the Sun's yearly path, seen from above the Solar System");
    const cx = 225;
    const cy = 236;
    const dir = (deg: number, r: number): [number, number] => [cx + Math.cos(deg * RAD) * r, cy - Math.sin(deg * RAD) * r];
    // outer ring: the constellations, fixed among the stars
    CONSTELLATIONS.forEach(([name, from], i) => {
      const to = CONSTELLATIONS[(i + 1) % CONSTELLATIONS.length][1] + (i === CONSTELLATIONS.length - 1 ? 360 : 0);
      D.wire(ctx, [dir(from, 140), dir(from, 172)], D.COL.line, 1.5);
      D.label(ctx, abbr(name), ...dir((from + to) / 2, 157), { size: 12, color: i === con ? D.COL.amber : D.COL.muted, bold: i === con });
    });
    D.circle(ctx, cx, cy, 172, D.COL.line, 1.5);
    D.circle(ctx, cx, cy, 140, D.COL.line, 1.5);
    // inner ring: the signs, counted from the equinox, which sits at star longitude −slip
    for (let k = 0; k < 12; k++) {
      D.wire(ctx, [dir(k * 30 - slip, 104), dir(k * 30 - slip, 136)], D.alpha(D.COL.sky, 0.6), 1.5);
      D.label(ctx, abbr(SIGNS[k]), ...dir(k * 30 + 15 - slip, 120), { size: 12, color: k === sign ? D.COL.sky : D.alpha(D.COL.sky, 0.6), bold: k === sign });
    }
    D.circle(ctx, cx, cy, 104, D.alpha(D.COL.sky, 0.6), 1.5);
    D.arrow(ctx, ...dir(-slip, 104), ...dir(-slip, 84), D.COL.sky, 2, 7);
    // Earth on its orbit, opposite the direction in which the Sun is seen
    const earth = dir(starLon + 180, 56);
    D.circle(ctx, cx, cy, 56, D.alpha(D.COL.muted, 0.5), 1, [3, 5]);
    D.dashed(ctx, [earth, dir(starLon, 172)], D.alpha(D.COL.sun, 0.8), 1.5, [5, 4]);
    D.glow(ctx, cx, cy, 30, D.COL.sun, 0.5);
    D.disc(ctx, cx, cy, 9, D.COL.sun);
    D.disc(ctx, earth[0], earth[1], 6, D.COL.sky);
    D.label(ctx, "outer ring: constellations · inner ring: signs · arrow: spring equinox", cx, 422, { size: 11.5, color: D.COL.muted, maxW: 420 });

    panelTitle(ctx, "the same band unrolled, 360° from left to right", true);
    const x0 = 480;
    const w = 390;
    const X = (deg: number) => x0 + (norm360(deg) / 360) * w;
    D.label(ctx, "constellations behind the Sun's path", 675, 84, { size: 12, color: D.COL.amber, maxW: 380 });
    D.box(ctx, x0, 96, w, 44, "#141c2b", D.COL.line);
    CONSTELLATIONS.forEach(([name, from], i) => {
      const to = i === CONSTELLATIONS.length - 1 ? 360 + CONSTELLATIONS[0][1] : CONSTELLATIONS[i + 1][1];
      D.wire(ctx, [[X(from), 96], [X(from), 140]], D.COL.line, 1.5);
      const mid = (from + to) / 2;
      if (to - from > 16 && mid < 356) D.label(ctx, abbr(name), X(mid), 118, { size: 11.5, color: i === con ? D.COL.amber : D.COL.muted, bold: i === con });
    });
    D.label(ctx, "signs: twelve equal steps from the spring equinox", 675, 196, { size: 12, color: D.COL.sky, maxW: 380 });
    D.box(ctx, x0, 208, w, 44, "#141c2b", D.COL.line);
    for (let k = 0; k < 12; k++) {
      const a = k * 30 - slip;
      D.wire(ctx, [[X(a), 208], [X(a), 252]], D.alpha(D.COL.sky, 0.7), 1.5);
      const mid = norm360(a + 15);
      if (mid > 12 && mid < 348) D.label(ctx, abbr(SIGNS[k]), X(mid), 230, { size: 11.5, color: k === sign ? D.COL.sky : D.alpha(D.COL.sky, 0.65), bold: k === sign });
    }
    const sx = X(starLon);
    D.wire(ctx, [[sx, 88], [sx, 262]], D.COL.sun, 2);
    D.glow(ctx, sx, 174, 20, D.COL.sun, 0.5);
    D.disc(ctx, sx, 174, 8, D.COL.sun);
    D.label(ctx, `${ctl("Sun on")} ${fmtDate(doy, ctl)}`, clamp(sx, x0 + 70, x0 + w - 70), 284, { size: 13, color: D.COL.sun, maxW: 200 });
    D.label(ctx, `${ctl("sign")}: ${named(SIGNS[sign], ctl)}`, 675, 330, { size: 15, color: D.COL.sky, bold: true, maxW: 380 });
    D.label(ctx, `${ctl("constellation")}: ${named(CONSTELLATIONS[con][0], ctl)}`, 675, 358, { size: 15, color: D.COL.amber, bold: true, maxW: 380 });
    D.label(ctx, "boundaries rounded to a degree; dates can be off by a day or two", 675, 404, { size: 11.5, color: D.COL.muted, maxW: 400 });
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="The zodiac as two rings around the Sun: thirteen constellations fixed among the stars and twelve equal signs counted from the spring equinox, with the line from the Earth through the Sun pointing at one of each; beside it the same band unrolled into two strips"
      />
      <Controls>
        <Slider label="Date" min={1} max={365} step={1} value={doy} onChange={setDoy} fmt={(v) => fmtDate(v, t)} />
        <Slider label="Year (slides the equinox: precession)" min={-2000} max={4000} step={50} value={year} onChange={setYear} fmt={(v) => (v < 0 ? `${-v} ${t("BC")}` : t("AD") === "AD" ? `AD ${v}` : `${v} ${t("AD")}`)} />
        <Actions
          label="Jump to"
          actions={[
            { label: "Today's sky (2000)", onClick: () => setYear(2000) },
            { label: "Hipparchus (150 BC)", onClick: () => setYear(-150) },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Sun's ecliptic longitude" value={`${fmtNum(lon, 0)}°`} />
        <Readout label="Astrological sign" value={named(SIGNS[sign], t)} />
        <Readout label="Constellation behind the Sun" value={named(CONSTELLATIONS[con][0], t)} tone={same ? "good" : "amber"} />
        <Readout label="Sign and constellation agree" value={same ? "yes" : "no"} />
        <Readout label="Signs have slipped against the stars of 2000 by" value={`${fmtNum(slip, 1)}°`} />
        <Readout label="Spring equinox lies in" value={named(CONSTELLATIONS[equinoxIn][0], t)} />
      </Readouts>
    </>
  );
}

"use client";

import { useState } from "react";
import { Actions, Controls, Readout, Readouts, Segmented, Slider, Toggle, useTl } from "@/zenith/components/controls";
import { LabCanvas, backdrop, divider, panelTitle } from "@/zenith/components/labs/common";
import { OBLIQUITY, RAD, altAz, domePoint, fmtDate, hoursAbove, norm180, norm360, sunDeclination, sunLongitude, transitAltitude } from "@/zenith/lib/sim/astro";
import { clamp, fmtNum } from "@/zenith/lib/sim/helpers";
import { tl as ctl } from "@/zenith/lib/labStrings";
import * as D from "@/zenith/lib/sim/draw";
import * as P from "@/zenith/lib/sim/plot";

type Ctx = CanvasRenderingContext2D;

/** Hours as a clock time: 6.5 → "6:30". */
export const fmtClock = (h: number) => {
  const m = Math.round((((h % 24) + 24) % 24) * 60) % 1440;
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
};
/** A span of hours: 14.43 → "14 h 26 min". */
export const fmtSpan = (h: number) => {
  const m = Math.round(h * 60);
  return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, "0")} min`;
};

/* =====================================================================
 * Lab 2.1 — The sky dome. The daily path of the Sun for a date and a
 * latitude, or the paths of stars at several declinations; a view of the
 * tilted Earth on its orbit for the same date.
 * ===================================================================== */

export function SkyDomeLab() {
  const t = useTl();
  const [lat, setLat] = useState(34);
  const [doy, setDoy] = useState(172);
  const [hour, setHour] = useState(15);
  const [show, setShow] = useState<"sun" | "stars">("sun");
  const dec = sunDeclination(doy);
  const sun = altAz(lat, dec, (hour - 12) * 15);
  const noon = transitAltitude(lat, dec);
  const dayLen = hoursAbove(lat, dec);
  const riseAz = dayLen > 0 && dayLen < 24 ? Math.acos(clamp(Math.sin(dec * RAD) / Math.cos(lat * RAD), -1, 1)) / RAD : NaN;
  const never = 90 - Math.abs(lat);

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, show === "sun" ? "the Sun's path over your horizon today" : "the paths of stars over your horizon");
    const cx = 225;
    const cy = 262;
    const R = 165;
    const vAz = 200;
    const el = 24;
    const pt = (az: number, alt: number): [number, number, number] => {
      const q = domePoint(az, alt, vAz, el);
      return [cx + q.x * R, cy + q.y * R, q.near];
    };
    D.ellipse(ctx, cx, cy, R, R * Math.sin(el * RAD), D.COL.good, 2, "rgba(71,194,107,0.10)");
    ctx.beginPath();
    ctx.arc(cx, cy, R, Math.PI, 2 * Math.PI);
    ctx.strokeStyle = D.alpha(D.COL.muted, 0.6);
    ctx.lineWidth = 1;
    ctx.stroke();
    for (const [name, az] of [["N", 0], ["E", 90], ["S", 180], ["W", 270]] as const) {
      const [x, y] = pt(az, 0);
      D.label(ctx, name, cx + (x - cx) * 1.09, cy + (y - cy) * 1.2 + 2, { size: 13, bold: true });
    }
    const path = (d: number, color: string, width: number) => {
      ctx.beginPath();
      let pen = false;
      for (let h = -180; h <= 180; h += 3) {
        const a = altAz(lat, d, h);
        if (a.alt < 0) {
          pen = false;
          continue;
        }
        const [x, y] = pt(a.az, a.alt);
        if (pen) ctx.lineTo(x, y);
        else ctx.moveTo(x, y);
        pen = true;
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    };
    if (show === "sun") {
      for (const d of [-OBLIQUITY, 0, OBLIQUITY]) path(d, D.alpha(D.COL.muted, 0.55), 1.2);
      path(dec, D.COL.sun, 3);
      if (sun.alt >= 0) {
        const [x, y] = pt(sun.az, sun.alt);
        D.glow(ctx, x, y, 26, D.COL.sun, 0.55);
        D.disc(ctx, x, y, 8, D.COL.sun);
      }
      D.label(ctx, "grey: the paths at the solstices and the equinoxes", cx, 412, { size: 11.5, color: D.COL.muted, maxW: 420 });
    } else {
      for (let d = -60; d <= 80; d += 20) path(d, d === 0 ? D.COL.sky : Math.abs(d) > never ? D.COL.amber : D.alpha(D.COL.text, 0.75), d === 0 ? 2.5 : 1.6);
      D.label(ctx, "blue: celestial equator · amber: stars that never set or never rise", cx, 412, { size: 11.5, color: D.COL.muted, maxW: 420 });
    }
    // the celestial pole
    const [px, py] = pt(lat >= 0 ? 0 : 180, Math.abs(lat));
    D.wire(ctx, [[cx, cy], [px, py]], D.alpha(D.COL.violet, 0.8), 1.5);
    D.disc(ctx, px, py, 4, D.COL.violet);
    D.label(ctx, "pole", px + 22, py - 6, { size: 12, color: D.COL.violet });
    D.disc(ctx, cx, cy, 3.5, D.COL.text);

    panelTitle(ctx, "the tilted Earth on its orbit, same date", true);
    const ox = 675;
    const oy = 196;
    D.ellipse(ctx, ox, oy, 170, 84, D.alpha(D.COL.muted, 0.6), 1);
    D.glow(ctx, ox, oy, 34, D.COL.sun, 0.6);
    D.disc(ctx, ox, oy, 11, D.COL.sun);
    // December solstice on the right: the north end of the axis leans to the right, away from the Sun there
    const ang = (sunLongitude(doy) + 180 - 270) * RAD;
    const ex = ox + Math.cos(ang) * 170;
    const ey = oy + Math.sin(ang) * 84;
    for (const [lon, name] of [[270, "Dec"], [0, "Mar"], [90, "Jun"], [180, "Sep"]] as const) {
      const a = (lon + 180 - 270) * RAD;
      D.label(ctx, name, ox + Math.cos(a) * 198, oy + Math.sin(a) * 104, { size: 12, color: D.COL.muted });
    }
    D.disc(ctx, ex, ey, 13, "#1f5d8f");
    ctx.save();
    ctx.beginPath();
    ctx.arc(ex, ey, 13, 0, Math.PI * 2);
    ctx.clip();
    // the night side: the half turned away from the Sun
    const away = Math.atan2(ey - oy, ex - ox);
    ctx.fillStyle = "rgba(0,0,0,0.6)";
    ctx.beginPath();
    ctx.arc(ex, ey, 14, away - Math.PI / 2, away + Math.PI / 2);
    ctx.fill();
    ctx.restore();
    const tilt = OBLIQUITY * RAD;
    D.wire(ctx, [[ex - Math.sin(tilt) * 22, ey + Math.cos(tilt) * 22], [ex + Math.sin(tilt) * 22, ey - Math.cos(tilt) * 22]], D.COL.violet, 2);
    D.label(ctx, "N", ex + Math.sin(tilt) * 32, ey - Math.cos(tilt) * 32, { size: 11.5, color: D.COL.violet });
    // day and night as a bar of 24 hours
    const bx = 500;
    const bw = 350;
    D.label(ctx, `${ctl("daylight")}: ${fmtSpan(dayLen)}`, 675, 322, { size: 13, maxW: 380 });
    D.box(ctx, bx, 338, bw, 22, "#141c2b", D.COL.line);
    D.box(ctx, bx + ((12 - dayLen / 2) / 24) * bw, 338, (dayLen / 24) * bw, 22, D.alpha(D.COL.sun, 0.75));
    D.wire(ctx, [[bx + (hour / 24) * bw, 332], [bx + (hour / 24) * bw, 366]], D.COL.text, 2);
    for (const h of [0, 6, 12, 18, 24]) D.label(ctx, String(h), bx + (h / 24) * bw, 378, { size: 11.5, color: D.COL.muted, mono: true });
    D.label(ctx, "hours of local solar time; orbit and tilt not to scale", 675, 404, { size: 11.5, color: D.COL.muted, maxW: 400 });
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="A sky dome over a flat horizon with the daily path of the Sun for the chosen date and latitude, or the daily paths of stars; beside it the tilted Earth on its orbit for the same date and a bar showing the hours of daylight"
      />
      <Controls>
        <Segmented label="Show the paths of" options={[{ value: "sun", label: "the Sun" }, { value: "stars", label: "the stars" }]} value={show} onChange={setShow} />
        <Slider label="Latitude" min={-90} max={90} step={1} value={lat} onChange={setLat} fmt={(v) => `${fmtNum(v, 0)}°`} />
        <Slider label="Date" min={1} max={365} step={1} value={doy} onChange={setDoy} fmt={(v) => fmtDate(v, t)} />
        <Slider label="Time of day (local solar time)" min={0} max={24} step={0.25} value={hour} onChange={setHour} fmt={fmtClock} />
        <Actions
          label="Jump to"
          actions={[
            { label: "June solstice", onClick: () => setDoy(172) },
            { label: "Equinox", onClick: () => setDoy(80) },
            { label: "December solstice", onClick: () => setDoy(355) },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Sun's declination" value={`${fmtNum(dec, 1)}°`} />
        <Readout label="Sun's height at noon" value={noon > 0 ? `${fmtNum(noon, 1)}°` : "below the horizon"} />
        <Readout label="Daylight (centre of the Sun, no refraction)" value={fmtSpan(dayLen)} />
        <Readout label="Sunrise direction" value={isNaN(riseAz) ? "no sunrise today" : `${fmtNum(riseAz, 0)}° ${t("east of north")}`} tone={isNaN(riseAz) ? "amber" : undefined} />
        <Readout label="Sun's height now" value={`${fmtNum(sun.alt, 0)}°`} tone={sun.alt < 0 ? "amber" : undefined} />
        <Readout label="Stars that never set: closer to the pole than" value={`${fmtNum(Math.abs(lat), 0)}°`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 2.2 — Phases and eclipses. The Moon's elongation from the Sun gives
 * the phase; its height above the ecliptic, 5.14° · sin(distance from the
 * node), decides whether a new or full moon becomes an eclipse.
 * ===================================================================== */

const SYNODIC = 29.53;
const ECLIPSE_YEAR = 346.62;
const TILT = 5.14;
/** Angular sizes in degrees: the Sun and Moon discs, and the Earth's shadow at the Moon's distance (mean values). */
const R_MOON = 0.26;
const R_SUN = 0.27;
const R_UMBRA = 0.7;
const R_PENUMBRA = 1.25;
/** How far from the Sun's centre the Moon may pass for an eclipse to be seen from somewhere on Earth. */
const SOLAR_LIMIT = 1.48;
const PHASES = ["New Moon", "waxing crescent", "first quarter", "waxing gibbous", "Full Moon", "waning gibbous", "last quarter", "waning crescent"];
/** The four named points are given a day either side (12° of elongation); everything between is a crescent or a gibbous Moon. */
function phaseName(elong: number): string {
  const e = norm360(elong);
  const i = e < 12 || e > 348 ? 0 : e < 78 ? 1 : e <= 102 ? 2 : e < 168 ? 3 : e <= 192 ? 4 : e < 258 ? 5 : e <= 282 ? 6 : 7;
  return PHASES[i];
}

export function MoonLab() {
  const t = useTl();
  const [day, setDay] = useState(8.9);
  const [tilted, setTilted] = useState(true);
  const E = norm360((day / SYNODIC) * 360);
  // the Sun's distance from the ascending node of the Moon's orbit; it comes round once an eclipse year
  const S = norm360(118 + (day / ECLIPSE_YEAR) * 360);
  const beta = (tilted ? TILT : 0) * Math.sin((S + E) * RAD);
  const lit = (1 - Math.cos(E * RAD)) / 2;
  const phase = phaseName(E);
  const fromSun = Math.hypot(norm180(E), beta);
  const fromShadow = Math.hypot(norm180(E - 180), beta);
  const verdict =
    fromShadow < R_UMBRA - R_MOON ? "total lunar eclipse"
    : fromShadow < R_UMBRA + R_MOON ? "partial lunar eclipse"
    : fromShadow < R_PENUMBRA + R_MOON ? "penumbral lunar eclipse"
    : fromSun < 0.95 ? "solar eclipse, total or annular somewhere"
    : fromSun < SOLAR_LIMIT ? "partial solar eclipse somewhere"
    : "no eclipse";
  const jump = (target: number) => {
    // the next day on which the elongation is exactly `target`
    const k = Math.floor((day / SYNODIC) * 360 / 360 - target / 360 + 1 + 1e-6);
    setDay(Math.round((k + target / 360) * SYNODIC * 1000) / 1000);
  };

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "the Moon's orbit seen from above (not to scale)");
    const cx = 240;
    const cy = 232;
    const R = 132;
    // sunlight comes from the left
    for (let y = 80; y <= 384; y += 38) D.arrow(ctx, 22, y, 62, y, D.alpha(D.COL.sun, 0.7), 1.5, 6);
    D.label(ctx, "sunlight", 44, 62, { size: 12, color: D.COL.sun });
    D.circle(ctx, cx, cy, R, D.alpha(D.COL.muted, 0.6), 1);
    // Earth's shadow, pointing away from the Sun
    ctx.fillStyle = "rgba(0,0,0,0.55)";
    ctx.beginPath();
    ctx.moveTo(cx, cy - 13);
    ctx.lineTo(cx + R + 40, cy - 9);
    ctx.lineTo(cx + R + 40, cy + 9);
    ctx.lineTo(cx, cy + 13);
    ctx.fill();
    // line of nodes: the ascending node lies S degrees behind the Sun's direction
    if (tilted) {
      const n = (180 + S) * RAD;
      D.dashed(ctx, [[cx - Math.cos(n) * (R + 22), cy - Math.sin(n) * (R + 22)], [cx + Math.cos(n) * (R + 22), cy + Math.sin(n) * (R + 22)]], D.COL.violet, 1.5, [6, 5]);
      D.label(ctx, "line of nodes", cx + Math.cos(n) * (R + 34), cy + Math.sin(n) * (R + 34) + (Math.sin(n) > 0 ? 12 : -12), { size: 12, color: D.COL.violet, maxW: 130 });
    }
    D.disc(ctx, cx, cy, 13, "#1f5d8f");
    ctx.fillStyle = "rgba(0,0,0,0.55)";
    ctx.beginPath();
    ctx.arc(cx, cy, 13, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
    // the Moon: elongation 0 is towards the Sun (left); it runs anticlockwise
    const a = Math.PI - E * RAD;
    const mx = cx + Math.cos(a) * R;
    const my = cy + Math.sin(a) * R;
    D.disc(ctx, mx, my, 9, "#d9dde3");
    ctx.fillStyle = "rgba(0,0,0,0.7)";
    ctx.beginPath();
    ctx.arc(mx, my, 9, -Math.PI / 2, Math.PI / 2);
    ctx.fill();
    D.label(ctx, `${ctl("Moon is")} ${fmtNum(Math.abs(beta), 1)}° ${ctl(beta >= 0 ? "above the plane" : "below the plane")}`, cx, 408, { size: 12.5, color: D.COL.text, maxW: 410 });

    panelTitle(ctx, "seen from Earth", true);
    // the phase, as seen from the northern hemisphere
    const px = 580;
    const pyy = 150;
    const pr = 62;
    D.disc(ctx, px, pyy, pr, "#1a1f29");
    ctx.save();
    ctx.beginPath();
    ctx.arc(px, pyy, pr, 0, Math.PI * 2);
    ctx.clip();
    const waxing = E <= 180;
    const k = Math.cos(E * RAD); // +1 at new moon, −1 at full moon
    // the lit half (on the right while waxing), then the terminator: an ellipse of shadow or of light
    ctx.fillStyle = "#e3e6ea";
    ctx.beginPath();
    ctx.arc(px, pyy, pr, -Math.PI / 2, Math.PI / 2, !waxing);
    ctx.fill();
    ctx.fillStyle = k > 0 ? "#1a1f29" : "#e3e6ea";
    ctx.beginPath();
    ctx.ellipse(px, pyy, Math.abs(k) * pr, pr, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    D.circle(ctx, px, pyy, pr, D.COL.line, 1.5);
    D.label(ctx, phase, px, pyy + pr + 20, { size: 13, bold: true, maxW: 190 });
    D.label(ctx, `${fmtNum(lit * 100, 0)} % ${ctl("lit")}`, px, pyy + pr + 40, { size: 12.5, color: D.COL.muted, maxW: 190 });
    // line-up: the Sun or the Earth's shadow, and the Moon passing by
    const lx = 770;
    const ly = 150;
    const sc = 46; // pixels per degree
    const nearNew = Math.abs(norm180(E)) < 12;
    const nearFull = Math.abs(norm180(E - 180)) < 12;
    D.box(ctx, lx - 90, ly - 90, 180, 180, "#02040a", D.COL.line);
    ctx.save();
    ctx.beginPath();
    ctx.rect(lx - 90, ly - 90, 180, 180);
    ctx.clip();
    if (nearFull) {
      D.disc(ctx, lx, ly, R_PENUMBRA * sc, "rgba(90,60,50,0.5)");
      D.disc(ctx, lx, ly, R_UMBRA * sc, "rgba(120,40,30,0.85)");
      const inside = fromShadow < R_UMBRA + R_MOON;
      D.disc(ctx, lx - norm180(E - 180) * sc, ly - beta * sc, R_MOON * sc, inside ? "#b0604a" : "#e3e6ea");
    } else if (nearNew) {
      D.disc(ctx, lx, ly, R_SUN * sc, D.COL.sun);
      D.disc(ctx, lx - norm180(E) * sc, ly - beta * sc, R_MOON * sc, "#11151d");
      D.circle(ctx, lx - norm180(E) * sc, ly - beta * sc, R_MOON * sc, D.COL.muted, 1);
    }
    ctx.restore();
    D.label(ctx, nearFull ? "Earth's shadow and the Moon" : nearNew ? "the Sun and the Moon" : "not near new or full moon", lx, ly + 108, { size: 12, color: D.COL.muted, maxW: 190 });
    D.label(ctx, verdict, 675, 330, { size: 15, bold: true, color: verdict === "no eclipse" ? D.COL.muted : D.COL.amber, maxW: 410 });
    D.label(ctx, "the box is 4° wide; sizes are mean values", 675, 404, { size: 11.5, color: D.COL.muted, maxW: 400 });
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="The Moon on its orbit around the Earth seen from above, with sunlight from the left, the Earth's shadow and the line of nodes; beside it the Moon's phase as seen from Earth and a close-up of the Moon passing the Sun or the Earth's shadow"
      />
      <Controls>
        <Slider label="Day" min={0} max={360} step={0.1} value={Math.round(day * 10) / 10} onChange={setDay} fmt={(v) => fmtNum(v, 1)} />
        <Actions
          label="Jump to the next"
          actions={[
            { label: "New Moon", onClick: () => jump(0) },
            { label: "Full Moon", onClick: () => jump(180) },
            { label: "↺ Back to day 0", onClick: () => setDay(0) },
          ]}
        />
        <Toggle label="Tilt of the Moon's orbit (5.1°)" value={tilted} onChange={setTilted} />
      </Controls>
      <Readouts>
        <Readout label="Age of the Moon" value={`${fmtNum((E / 360) * SYNODIC, 1)} ${t("days")}`} />
        <Readout label="Phase" value={phase} />
        <Readout label="Lit part of the disc" value={`${fmtNum(lit * 100, 0)} %`} />
        <Readout label="Rises at about (local solar time)" value={fmtClock(6 + E / 15)} />
        <Readout label="Moon's distance from the plane of Earth's orbit" value={`${fmtNum(beta, 2)}°`} />
        <Readout label="Eclipse" value={verdict} tone={verdict === "no eclipse" ? undefined : "amber"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 2.3 — Tides. The equilibrium tide of Moon and Sun: two bulges
 * each, the Sun's 0.46 times as large as the Moon's. A coast rides under
 * them once a day; over a month the two add up and cancel in turn.
 * ===================================================================== */

/** Our coast: half the range of the Moon's tide alone, in metres, and the Sun's share of it. */
const A_MOON = 1;
const SUN_SHARE = 0.46;
/** The Moon moves this many degrees a day ahead of the Sun. */
const MOON_PER_DAY = 360 / SYNODIC;

/** Water level at solar hour `h` of a day that began with the Moon `e0` degrees ahead of the Sun. */
function tide(h: number, e0: number): number {
  const moon = e0 + (MOON_PER_DAY * h) / 24;
  return A_MOON * Math.cos(2 * (15 * h - moon) * RAD) + A_MOON * SUN_SHARE * Math.cos(2 * 15 * h * RAD);
}

export function TidesLab() {
  const t = useTl();
  const [day, setDay] = useState(0);
  const [hour, setHour] = useState(3);
  const e0 = norm360(day * MOON_PER_DAY);
  const levels = Array.from({ length: 289 }, (_, i) => tide(i / 6, e0));
  const today = levels.slice(0, 150);
  const range = Math.max(...today) - Math.min(...today);
  const phase = phaseName(e0);
  const now = tide(hour, e0);

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "Earth from above the pole; the bulges are hugely exaggerated");
    const cx = 225;
    const cy = 236;
    const R = 78;
    const moonDir = e0 + (MOON_PER_DAY * hour) / 24;
    // the Sun is to the left; angles run anticlockwise from there
    const at = (deg: number, r: number): [number, number] => [cx - Math.cos(deg * RAD) * r, cy + Math.sin(deg * RAD) * r];
    D.arrow(ctx, 74, 96, 34, 96, D.COL.sun, 2, 8);
    D.label(ctx, "to the Sun", 58, 78, { size: 12, color: D.COL.sun, maxW: 90 });
    ctx.beginPath();
    for (let a = 0; a <= 360; a += 3) {
      const lvl = A_MOON * Math.cos(2 * (a - moonDir) * RAD) + A_MOON * SUN_SHARE * Math.cos(2 * a * RAD);
      const [x, y] = at(a, R + 22 + lvl * 13);
      if (a === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.fillStyle = "rgba(47,111,158,0.75)";
    ctx.fill();
    D.disc(ctx, cx, cy, R, "#3d5a3a");
    D.circle(ctx, cx, cy, R, "#22301f", 2);
    const [mx, my] = at(moonDir, 178);
    D.disc(ctx, mx, my, 10, "#d9dde3");
    D.label(ctx, "Moon", mx, my - 18, { size: 12, color: D.COL.muted });
    D.dashed(ctx, [at(moonDir, R + 44), at(moonDir, 162)], D.alpha(D.COL.muted, 0.6), 1, [3, 5]);
    // the coast turns with the Earth: at noon it faces the Sun
    const coast = (hour - 12) * 15;
    const [kx, ky] = at(coast, R);
    D.disc(ctx, kx, ky, 6, D.COL.amber);
    D.label(ctx, "our coast", ...at(coast, R - 26), { size: 12, color: D.COL.amber, maxW: 90 });
    D.label(ctx, "the Earth turns under the bulges once a day", cx, 410, { size: 12, color: D.COL.muted, maxW: 410 });

    panelTitle(ctx, "water level at our coast, two days from now", true);
    const f: P.Frame = { x: 526, y: 66, w: 336, h: 236, x0: 0, x1: 48, y0: -1.7, y1: 1.7 };
    P.axes(ctx, f, { xTicks: [0, 12, 24, 36, 48], yTicks: [-1.5, -1, -0.5, 0, 0.5, 1, 1.5], xLabel: "hours", yLabel: "level, m" });
    P.line(ctx, f, levels.map((v, i) => [i / 6, v] as [number, number]), D.COL.sky, 2.2);
    P.mark(ctx, f, hour, now, D.COL.amber, 6);
    // the month in one strip: the range of each day
    const sx = 512;
    const sw = 350;
    D.label(ctx, "range of each day through one month", 687, 374, { size: 12, color: D.COL.muted, maxW: 350 });
    for (let d = 0; d < 30; d++) {
      const e = d * MOON_PER_DAY;
      const r = 2 * A_MOON * Math.sqrt(1 + SUN_SHARE * SUN_SHARE + 2 * SUN_SHARE * Math.cos(2 * e * RAD));
      D.box(ctx, sx + (d / 30) * sw + 1, 412 - r * 9, sw / 30 - 2, r * 9, Math.round(day) === d ? D.COL.amber : D.alpha(D.COL.sky, 0.7));
    }
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="The Earth seen from above the pole with its ocean drawn as an exaggerated oval that follows the Moon and, more weakly, the Sun, and a coast that rides round under it; beside it the water level at that coast over two days and the daily range through a month"
      />
      <Controls>
        <Slider label="Day of the lunar month" min={0} max={29.5} step={0.5} value={day} onChange={setDay} fmt={(v) => fmtNum(v, 1)} />
        <Slider label="Time of day" min={0} max={24} step={0.25} value={hour} onChange={setHour} fmt={fmtClock} />
        <Actions
          label="Jump to"
          actions={[
            { label: "New Moon", onClick: () => setDay(0) },
            { label: "first quarter", onClick: () => setDay(7.5) },
            { label: "Full Moon", onClick: () => setDay(15) },
            { label: "last quarter", onClick: () => setDay(22) },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Phase" value={phase} />
        <Readout label="Level now" value={`${fmtNum(now, 2)} m`} />
        <Readout label="Range today (high to low)" value={`${fmtNum(range, 2)} m`} />
        <Readout label="Largest range (spring tide)" value={`${fmtNum(2 * A_MOON * (1 + SUN_SHARE), 2)} m`} />
        <Readout label="Smallest range (neap tide)" value={`${fmtNum(2 * A_MOON * (1 - SUN_SHARE), 2)} m`} />
        <Readout label="From one high water to the next" value={`12 h 25 min ${t("on average")}`} />
      </Readouts>
    </>
  );
}

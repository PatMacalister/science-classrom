"use client";

import { useState } from "react";
import { Actions, Controls, PickSlider, Readout, Readouts, Segmented, Slider, Toggle, useTl } from "@/zenith/components/controls";
import { LabCanvas, backdrop, divider, panelTitle, useClock } from "@/zenith/components/labs/common";
import { fmtClock } from "@/zenith/components/labs/labs-unit2";
import { RAD, altAz, eclipticDec, eclipticRA, fmtDate, norm360, precess, sunLongitude } from "@/zenith/lib/sim/astro";
import { rng } from "@/zenith/lib/sim/rng";
import { fmtNum, fmtSig } from "@/zenith/lib/sim/helpers";
import { tl as ctl } from "@/zenith/lib/labStrings";
import * as D from "@/zenith/lib/sim/draw";

type Ctx = CanvasRenderingContext2D;

/* =====================================================================
 * Lab 4.1 — A refractor on an equatorial mount. The sky drifts through
 * the field at 15 arcseconds a second (times the cosine of the
 * declination) unless the clock drive turns the polar axis; eyepiece and
 * seeing decide what the target looks like.
 * ===================================================================== */

/** Our model telescope: the aperture of a 12-inch refractor and a focal length we chose for it. */
const APERTURE_MM = 305;
const FOCAL_MM = 5000;
const EYEPIECES = [40, 25, 12.5, 6];
/** Apparent field of our model's eyepieces, in degrees. */
const APPARENT_FIELD = 50;
type Target = "moon" | "jupiter" | "saturn" | "double";
const TARGET_DEC: Record<Target, number> = { moon: 18, jupiter: 12, saturn: -10, double: 39 };

/** The target, drawn around (0, 0) with `k` pixels per arcsecond. */
function drawTarget(ctx: Ctx, target: Target, k: number) {
  if (target === "moon") {
    const r = 930 * k;
    D.disc(ctx, 0, 0, r, "#cfd3d8");
    for (const [x, y, s] of [[-0.3, -0.35, 0.22], [0.1, -0.3, 0.16], [0.32, -0.05, 0.17], [-0.42, 0.1, 0.2], [-0.05, 0.3, 0.14]] as const) D.disc(ctx, x * r, y * r, s * r, "#9aa0a8");
    for (const [x, y, s] of [[-0.1, 0.62, 0.05], [-0.22, -0.1, 0.04], [0.55, 0.35, 0.035], [0.2, 0.75, 0.045], [-0.6, -0.5, 0.03]] as const) {
      D.disc(ctx, x * r, y * r, s * r, "#e6e9ec");
      D.circle(ctx, x * r, y * r, s * r, "#7d848d", Math.max(0.5, s * r * 0.25));
    }
  } else if (target === "jupiter") {
    const r = 20 * k;
    D.ellipse(ctx, 0, 0, r, r * 0.94, "#caa57a", 0.5, "#e6cfa6");
    ctx.fillStyle = "#b07d55";
    ctx.fillRect(-r * 0.95, -r * 0.33, r * 1.9, r * 0.16);
    ctx.fillRect(-r * 0.97, r * 0.2, r * 1.94, r * 0.16);
    for (const x of [-140, -75, 95, 210]) D.disc(ctx, x * k, (x % 3) * k, Math.max(1.2, 0.6 * k), "#f3ead8");
  } else if (target === "saturn") {
    const r = 9 * k;
    D.ellipse(ctx, 0, 0, r * 2.3, r * 0.75, "#d9c48f", Math.max(1, r * 0.34));
    D.ellipse(ctx, 0, 0, r, r * 0.9, "#c9b075", 0.5, "#e8d6a4");
  } else {
    D.disc(ctx, -1.3 * k, 0, Math.max(1.1, 0.35 * k), "#fff3d6");
    D.disc(ctx, 1.3 * k, 0.4 * k, Math.max(0.9, 0.28 * k), "#cfe0ff");
  }
}

export function RefractorLab() {
  const t = useTl();
  const [target, setTarget] = useState<Target>("saturn");
  const [ei, setEi] = useState(1);
  const [drive, setDrive] = useState(true);
  const [ha, setHa] = useState(0);
  const [dec, setDec] = useState(0);
  const [seeing, setSeeing] = useState(1);
  const [running, setRunning] = useState(false);
  const [secs, setSecs] = useClock(running, 5, 300);
  const fe = EYEPIECES[ei];
  const mag = FOCAL_MM / fe;
  const field = (APPARENT_FIELD / mag) * 60; // true field in arcminutes
  const driftRate = 15 * Math.cos(TARGET_DEC[target] * RAD); // arcseconds per second of time
  const drift = drive ? 0 : (driftRate * secs) / 60;
  // where the target sits in the field, in arcminutes (the sky drifts westwards, to the right in our view)
  const tx = drift - ha;
  const ty = -dec;
  const off = Math.hypot(tx, ty);
  const inView = off < field / 2;
  const detail = Math.max(seeing, 138 / APERTURE_MM);

  const draw = (ctx: Ctx, _dt: number, now: number) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "our model refractor on its equatorial mount");
    // pier, polar axis tilted by the latitude (34° for Los Angeles), declination axis and tube
    const bx = 215;
    const by = 300;
    D.box(ctx, bx - 16, by, 32, 84, "#2a3446", D.COL.line);
    const pa = -34 * RAD;
    const ax: [number, number] = [bx + Math.cos(pa) * 90, by + Math.sin(pa) * 90];
    D.wire(ctx, [[bx - Math.cos(pa) * 40, by - Math.sin(pa) * 40], ax], D.COL.violet, 6);
    D.dashed(ctx, [ax, [ax[0] + Math.cos(pa) * 110, ax[1] + Math.sin(pa) * 110]], D.alpha(D.COL.violet, 0.7), 1.5, [5, 5]);
    D.label(ctx, "to the celestial pole", ax[0] + 60, ax[1] - 84, { size: 12, color: D.COL.violet, maxW: 150 });
    // the tube swings about the polar axis as the drive (or the hand) turns it
    const swing = ((drive ? secs * 0.004 : 0) + ha * 0.01) * 4;
    const ta = -(72 + TARGET_DEC[target] * 0.5) * RAD + swing * 0.2;
    const mid: [number, number] = [bx + Math.cos(pa) * 30, by + Math.sin(pa) * 30 - 8];
    D.wire(ctx, [[mid[0] - Math.cos(ta) * 120, mid[1] - Math.sin(ta) * 120], [mid[0] + Math.cos(ta) * 150, mid[1] + Math.sin(ta) * 150]], "#d8dde5", 12);
    D.disc(ctx, mid[0], mid[1], 10, D.COL.amber);
    D.label(ctx, "polar axis", bx - 82, by - 50, { size: 12, color: D.COL.violet, maxW: 110 });
    D.label(ctx, "lens", mid[0] + Math.cos(ta) * 150 + 26, mid[1] + Math.sin(ta) * 150, { size: 12, color: D.COL.muted });
    D.label(ctx, "eyepiece", mid[0] - Math.cos(ta) * 120 - 36, mid[1] - Math.sin(ta) * 120 + 14, { size: 12, color: D.COL.muted });
    D.label(ctx, drive ? "clock drive on: one turn a day" : "clock drive off", 225, 420, { size: 13, color: drive ? D.COL.good : D.COL.amber, bold: true, maxW: 410 });

    panelTitle(ctx, "in the eyepiece", true);
    const cx = 675;
    const cy = 232;
    const R = 160;
    D.disc(ctx, cx, cy, R, "#02040a");
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();
    const perMin = R / (field / 2);
    const k = perMin / 60; // pixels per arcsecond
    const blur = detail * k;
    const r = rng(Math.floor(now * 12));
    const K = blur < 0.5 ? 1 : 8;
    for (let i = 0; i < K; i++) {
      const a = (i / K) * Math.PI * 2 + r() * 0.5;
      const rr = K === 1 ? 0 : blur * (0.5 + 0.5 * r());
      ctx.save();
      ctx.globalAlpha = 1 / (i + 1);
      ctx.translate(cx + tx * perMin + Math.cos(a) * rr, cy + ty * perMin + Math.sin(a) * rr);
      drawTarget(ctx, target, k);
      ctx.restore();
    }
    ctx.restore();
    D.circle(ctx, cx, cy, R, D.COL.line, 2);
    D.label(ctx, inView ? "invented views; the shimmer is the air" : "the target has left the field", cx, 408, { size: 12.5, color: inView ? D.COL.muted : D.COL.amber, bold: !inView, maxW: 400 });
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="A refracting telescope on an equatorial mount whose polar axis points at the celestial pole; beside it the round field of the eyepiece with the chosen target, which shimmers with the air and drifts out of view when the clock drive is off"
      />
      <Controls>
        <Segmented
          label="Target"
          options={[
            { value: "moon", label: "Moon" },
            { value: "jupiter", label: "Jupiter" },
            { value: "saturn", label: "Saturn" },
            { value: "double", label: "Double star" },
          ]}
          value={target}
          onChange={(v) => { setTarget(v); setSecs(0); }}
        />
        <PickSlider label="Eyepiece focal length" values={EYEPIECES} index={ei} onChange={setEi} fmt={(v) => `${v} mm`} />
        <Toggle label="Clock drive" value={drive} onChange={setDrive} />
        <Slider label="Slow motion: polar axis" min={-40} max={40} step={0.25} value={ha} onChange={setHa} fmt={(v) => `${fmtNum(v, 2)}′`} />
        <Slider label="Slow motion: declination" min={-40} max={40} step={0.25} value={dec} onChange={setDec} fmt={(v) => `${fmtNum(v, 2)}′`} />
        <Slider label="Seeing (unsteadiness of the air)" min={0.5} max={4} step={0.5} value={seeing} onChange={setSeeing} fmt={(v) => `${fmtNum(v, 1)}″`} />
        <Actions
          actions={[
            { label: running ? "Pause" : "Let time run", onClick: () => setRunning(!running), active: running },
            { label: "↺ Reset", onClick: () => { setRunning(false); setSecs(0); setHa(0); setDec(0); } },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Magnification" value={`${fmtSig(mag, 3)} ×`} />
        <Readout label="Width of the field" value={`${fmtSig(field, 2)}′`} />
        <Readout label="Time passed" value={`${fmtNum(secs, 0)} s`} />
        <Readout label="Sky drifts, with the drive off, by" value={`${fmtNum(driftRate, 1)}″ ${t("a second")}`} />
        <Readout label="Target from the centre" value={`${fmtSig(off, 2)}′`} tone={inView ? undefined : "amber"} />
        <Readout label="Finest detail tonight" value={`${fmtSig(detail, 2)}″`} />
        <Readout label="Target in view" value={inView ? "yes" : "no"} tone={inView ? "good" : "amber"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.2 — The planetarium sky. Real positions of bright stars, turned
 * for latitude, date and time; precession turns the whole sky about the
 * pole of the ecliptic.
 * ===================================================================== */

/** Bright stars: name, right ascension in hours, declination in degrees (rounded, for the year 2000), size class. */
const STARS: Array<[string, number, number, number]> = [
  ["Sirius", 6.75, -16.7, 3], ["Canopus", 6.4, -52.7, 3], ["Arcturus", 14.26, 19.2, 3], ["Vega", 18.62, 38.8, 3], ["Capella", 5.28, 46.0, 3],
  ["Rigel", 5.24, -8.2, 3], ["Procyon", 7.65, 5.2, 3], ["Betelgeuse", 5.92, 7.4, 3], ["Achernar", 1.63, -57.2, 3], ["Altair", 19.85, 8.9, 3],
  ["Aldebaran", 4.6, 16.5, 3], ["Antares", 16.49, -26.4, 3], ["Spica", 13.42, -11.2, 3], ["Pollux", 7.76, 28.0, 3], ["Fomalhaut", 22.96, -29.6, 3],
  ["Deneb", 20.69, 45.3, 3], ["Regulus", 10.14, 12.0, 3], ["Polaris", 2.53, 89.3, 2], ["Castor", 7.58, 31.9, 2], ["Bellatrix", 5.42, 6.3, 2],
  ["Alnilam", 5.6, -1.2, 2], ["Alnitak", 5.68, -1.9, 2], ["Mintaka", 5.53, -0.3, 2], ["Saiph", 5.8, -9.7, 2], ["Dubhe", 11.06, 61.8, 2],
  ["Merak", 11.03, 56.4, 2], ["Phecda", 11.9, 53.7, 2], ["Megrez", 12.26, 57.0, 2], ["Alioth", 12.9, 56.0, 2], ["Mizar", 13.4, 54.9, 2],
  ["Alkaid", 13.79, 49.3, 2], ["Alpha Centauri", 14.66, -60.8, 3], ["Hadar", 14.06, -60.4, 3], ["Acrux", 12.44, -63.1, 3], ["Mimosa", 12.8, -59.7, 2],
  ["Gacrux", 12.52, -57.1, 2], ["Caph", 0.15, 59.1, 2], ["Schedar", 0.68, 56.5, 2], ["Gamma Cassiopeiae", 0.95, 60.7, 2], ["Ruchbah", 1.43, 60.2, 2],
  ["Segin", 1.91, 63.7, 2], ["Thuban", 14.07, 64.4, 1],
];
const LINES: Array<[string, string]> = [
  ["Betelgeuse", "Bellatrix"], ["Betelgeuse", "Alnitak"], ["Bellatrix", "Mintaka"], ["Mintaka", "Alnilam"], ["Alnilam", "Alnitak"], ["Alnitak", "Saiph"], ["Mintaka", "Rigel"], ["Saiph", "Rigel"],
  ["Dubhe", "Merak"], ["Merak", "Phecda"], ["Phecda", "Megrez"], ["Megrez", "Dubhe"], ["Megrez", "Alioth"], ["Alioth", "Mizar"], ["Mizar", "Alkaid"],
  ["Caph", "Schedar"], ["Schedar", "Gamma Cassiopeiae"], ["Gamma Cassiopeiae", "Ruchbah"], ["Ruchbah", "Segin"],
  ["Acrux", "Gacrux"], ["Mimosa", "Hadar"],
];
/** Invented faint stars to fill the dome, the same on every visit. */
const FILLER = (() => {
  const r = rng(2006);
  return Array.from({ length: 260 }, () => [r() * 360, Math.asin(2 * r() - 1) / RAD] as [number, number]);
})();
const PRECESSION_YEARS = 25800;

export function PlanetariumLab() {
  const t = useTl();
  const [lat, setLat] = useState(34);
  const [doy, setDoy] = useState(15);
  const [running, setRunning] = useState(false);
  const [clock, setHour] = useClock(running, 0.5, 24, true, 22);
  const [years, setYears] = useState(0);
  const sunLon = sunLongitude(doy);
  const lst = norm360(eclipticRA(sunLon) + (clock - 12) * 15);
  const turnBy = (years / PRECESSION_YEARS) * 360;
  const place = (ra: number, dec: number) => {
    const p = turnBy === 0 ? { ra, dec } : precess(ra, dec, turnBy);
    return { ...altAz(lat, p.dec, lst - p.ra), dec: p.dec };
  };
  const sun = altAz(lat, eclipticDec(sunLon), lst - eclipticRA(sunLon));
  const stars = STARS.map(([name, ra, dec, size]) => ({ name, size, ...place(ra * 15, dec) }));
  const up = stars.filter((s) => s.alt > 0).length;
  // which bright star stands nearest the pole that is above the horizon
  const poleSign = lat >= 0 ? 1 : -1;
  const nearest = stars.reduce((a, b) => (poleSign * b.dec > poleSign * a.dec ? b : a));
  const night = sun.alt < -6;

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "the whole dome, looking straight up (east is on the left)");
    const cx = 225;
    const cy = 236;
    const R = 172;
    const sky = night ? "#02040a" : sun.alt < 0 ? "#141d3a" : "#3b6ea8";
    D.disc(ctx, cx, cy, R, sky);
    const dome = (az: number, alt: number): [number, number] => {
      const rr = ((90 - alt) / 90) * R;
      return [cx - Math.sin(az * RAD) * rr, cy - Math.cos(az * RAD) * rr];
    };
    const dim = night ? 1 : sun.alt < 0 ? 0.5 : 0.12;
    for (const [ra, dec] of FILLER) {
      const p = place(ra, dec);
      if (p.alt > 0) D.disc(ctx, ...dome(p.az, p.alt), 0.9, `rgba(220,228,240,${(0.55 * dim).toFixed(2)})`);
    }
    const byName = new Map(stars.map((s) => [s.name, s]));
    for (const [a, b] of LINES) {
      const p = byName.get(a);
      const q = byName.get(b);
      if (p && q && p.alt > 0 && q.alt > 0) D.wire(ctx, [dome(p.az, p.alt), dome(q.az, q.alt)], `rgba(129,140,248,${(0.6 * dim).toFixed(2)})`, 1);
    }
    for (const s of stars) {
      if (s.alt <= 0) continue;
      D.disc(ctx, ...dome(s.az, s.alt), s.size * 0.9 + 0.6, `rgba(255,250,235,${dim.toFixed(2)})`);
    }
    if (night) for (const s of stars) {
      if (s.alt > 8 && s.size === 3) {
        const [x, y] = dome(s.az, s.alt);
        D.label(ctx, s.name, x + 7, y - 7, { size: 11.5, color: D.COL.muted, align: "left" });
      }
    }
    if (sun.alt > 0) {
      D.glow(ctx, ...dome(sun.az, sun.alt), 30, D.COL.sun, 0.7);
      D.disc(ctx, ...dome(sun.az, sun.alt), 8, D.COL.sun);
    }
    const [px, py] = dome(lat >= 0 ? 0 : 180, Math.abs(lat));
    D.wire(ctx, [[px - 7, py], [px + 7, py]], D.COL.violet, 1.5);
    D.wire(ctx, [[px, py - 7], [px, py + 7]], D.COL.violet, 1.5);
    D.circle(ctx, cx, cy, R, D.COL.good, 2);
    for (const [name, az] of [["N", 0], ["E", 90], ["S", 180], ["W", 270]] as const) {
      const [x, y] = dome(az, az % 180 === 0 ? 7 : -9);
      D.label(ctx, name, x, y, { size: 13, bold: true });
    }
    D.label(ctx, "cross: the celestial pole · small dots: invented filler stars", cx, 424, { size: 11.5, color: D.COL.muted, maxW: 420 });

    panelTitle(ctx, lat >= 0 ? "facing south" : "facing north", true);
    const facing = lat >= 0 ? 180 : 0;
    const view = (az: number, alt: number): [number, number] | null => {
      const d = ((az - facing + 540) % 360) - 180;
      if (Math.abs(d) > 62 || alt < 0 || alt > 72) return null;
      return [675 + (d / 62) * 200, 372 - (alt / 72) * 300];
    };
    D.box(ctx, 475, 72, 400, 300, sky, D.COL.line);
    D.wire(ctx, [[475, 372], [875, 372]], D.COL.good, 2.5);
    for (const [a, b] of LINES) {
      const p = byName.get(a);
      const q = byName.get(b);
      const u = p && view(p.az, p.alt);
      const v = q && view(q.az, q.alt);
      if (u && v) D.wire(ctx, [u, v], `rgba(129,140,248,${(0.6 * dim).toFixed(2)})`, 1);
    }
    for (const s of stars) {
      const v = view(s.az, s.alt);
      if (!v) continue;
      D.disc(ctx, v[0], v[1], s.size + 0.5, `rgba(255,250,235,${dim.toFixed(2)})`);
      if (night && s.size === 3) D.label(ctx, s.name, v[0] + 8, v[1] - 8, { size: 11.5, color: D.COL.muted, align: "left" });
    }
    const sv = view(sun.az, sun.alt);
    if (sv) {
      D.glow(ctx, sv[0], sv[1], 34, D.COL.sun, 0.7);
      D.disc(ctx, sv[0], sv[1], 9, D.COL.sun);
    }
    D.label(ctx, `${ctl(night ? "night" : sun.alt < 0 ? "twilight" : "daytime: the stars are still there")} · ${fmtClock(clock)}`, 675, 396, { size: 13, maxW: 390 });
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="A planetarium dome seen from below with bright stars at their real positions, a few constellation figures and the celestial pole, for the chosen latitude, date and time; beside it the part of the same sky above the southern or northern horizon"
      />
      <Controls>
        <Slider label="Latitude" min={-90} max={90} step={1} value={lat} onChange={setLat} fmt={(v) => `${fmtNum(v, 0)}°`} />
        <Slider label="Date" min={1} max={365} step={1} value={doy} onChange={setDoy} fmt={(v) => fmtDate(v, t)} />
        <Slider label="Time (local solar time)" min={0} max={24} step={0.25} value={Math.round(clock * 4) / 4} onChange={(v) => setHour(v % 24)} fmt={fmtClock} />
        <Slider label="Precession: years from now" min={-13000} max={13000} step={500} value={years} onChange={setYears} fmt={(v) => (v === 0 ? t("now") : `${v > 0 ? "+" : "−"}${fmtSig(Math.abs(v), 3)}`)} />
        <Actions
          actions={[
            { label: running ? "Pause" : "Run the daily motion", onClick: () => setRunning(!running), active: running },
            { label: "↺ Reset", onClick: () => { setRunning(false); setHour(22); setYears(0); setLat(34); setDoy(15); } },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Sidereal time" value={`${fmtNum(lst / 15, 1)} h`} />
        <Readout label="Height of the celestial pole" value={`${fmtNum(Math.abs(lat), 0)}°`} />
        <Readout label="Sun's height" value={`${fmtNum(sun.alt, 0)}°`} />
        <Readout label="Bright stars above the horizon" value={`${up} / ${STARS.length}`} />
        <Readout label="Bright star nearest the pole" value={`${t(nearest.name)}: ${fmtNum(90 - Math.abs(nearest.dec), 1)}°`} />
      </Readouts>
    </>
  );
}

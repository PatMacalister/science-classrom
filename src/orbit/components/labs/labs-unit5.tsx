"use client";

import { useRef, useState } from "react";
import SimCanvas, { hitRadius, type PointerInfo } from "@/shared/SimCanvas";
import { Controls, Readout, Readouts, Segmented, Select, Slider, Toggle, useTl } from "@/orbit/components/controls";
import { clamp, fmtInt, fmtSci, fmtSig, rng } from "@/orbit/lib/sim/helpers";
import * as D from "@/orbit/lib/sim/draw";

/* =====================================================================
 * Lab 5.1 — The rotation curve: bulge + exponential disc + optional
 * pseudo-isothermal dark halo, against schematic Milky-Way-like points.
 * ===================================================================== */

const G = 4.30091e-6; // kpc (km/s)² / M☉
const BULGE = 1.5e10;
const BULGE_A = 0.6;
const DISC = 6e10;
const DISC_H = 3;
const HALO_RHO = 4.2e7; // M☉ / kpc³
const HALO_RC = 5;
const SUN_R = 8.2;
const KPC_PER_KMS_MYR = 977.8; // 1 kpc ÷ 1 km/s, in millions of years

const mBulge = (r: number) => (BULGE * r * r) / (r + BULGE_A) ** 2;
const mDisc = (r: number) => DISC * (1 - (1 + r / DISC_H) * Math.exp(-r / DISC_H));
const mHalo = (r: number, k: number) => k * 4 * Math.PI * HALO_RHO * HALO_RC ** 2 * (r - HALO_RC * Math.atan(r / HALO_RC));
const vOf = (m: number, r: number) => Math.sqrt((G * m) / Math.max(r, 0.01));

/** Schematic "observed" points: the full model plus a little scatter. */
const OBS: Array<[number, number, number]> = (() => {
  const r = rng(13);
  const out: Array<[number, number, number]> = [];
  for (let x = 2; x <= 30; x += 2) {
    const m = mBulge(x) + mDisc(x) + mHalo(x, 1);
    out.push([x, vOf(m, x) + (r() - 0.5) * 16, 6 + x * 0.5]);
  }
  return out;
})();

const DISC_STARS: Array<[number, number, number]> = (() => {
  const r = rng(29);
  const out: Array<[number, number, number]> = [];
  for (let i = 0; i < 700; i++) {
    const rad = 0.5 + 24 * Math.pow(r(), 1.3);
    const arm = Math.floor(r() * 2) * Math.PI;
    const ang = arm + Math.log(rad + 1) * 2.2 + (r() - 0.5) * 0.9;
    out.push([rad, ang, r()]);
  }
  return out;
})();

export function RotationCurveLab() {
  const tl = useTl();
  const [halo, setHalo] = useState(false);
  const [k, setK] = useState(1);
  const spin = useRef<number[]>(DISC_STARS.map(() => 0));

  const hk = halo ? k : 0;
  const total = (r: number) => mBulge(r) + mDisc(r) + mHalo(r, hk);
  const vSun = vOf(total(SUN_R), SUN_R);
  const period = (2 * Math.PI * SUN_R * KPC_PER_KMS_MYR) / vSun;
  const m30 = total(30);
  const dark30 = mHalo(30, hk) / m30;

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);

    /* ---- the galaxy from above ---- */
    const cx = 215;
    const cy = 220;
    const s = 8; // px per kpc
    D.glow(ctx, cx, cy, 70, "#ffe2a8", 0.5);
    DISC_STARS.forEach(([rad, ang, b], i) => {
      const v = vOf(total(rad), rad);
      spin.current[i] += (dt * v * 0.0011) / rad; // same time scale for every star
      const a = ang + spin.current[i];
      const x = cx + Math.cos(a) * rad * s;
      const y = cy + Math.sin(a) * rad * s;
      D.dot(ctx, x, y, 0.8 + b * 1.2, rad < 3 ? "rgba(255,226,168,0.85)" : `rgba(${180 + Math.floor(60 * b)},${200 + Math.floor(40 * b)},255,0.75)`);
    });
    // the Sun's orbit
    D.ring(ctx, cx, cy, SUN_R * s, "rgba(232,121,249,0.35)", 1);
    D.dot(ctx, cx + SUN_R * s, cy, 3.5, D.COL.accent);
    D.label(ctx, "Sun", cx + SUN_R * s + 8, cy - 8, { size: 10, color: D.COL.accent, align: "left" });
    if (halo) {
      ctx.save();
      ctx.setLineDash([3, 6]);
      D.ring(ctx, cx, cy, 200, "rgba(76,201,240,0.35)", 1.5);
      ctx.restore();
      D.label(ctx, "dark halo (invisible, extends far beyond)", cx, 16, { size: 10, color: D.COL.sky, maxW: 400 });
    }
    D.label(ctx, "a disc galaxy from above", cx, 430, { size: 10, color: D.COL.muted });

    /* ---- the rotation curve ---- */
    const gx = 480;
    const gy = 30;
    const gw = 390;
    const gh = 290;
    const X = (r: number) => gx + (r / 31) * gw;
    const Y = (v: number) => gy + gh - (v / 300) * gh;
    D.axes(ctx, gx, gy, gw, gh);
    for (const v of [100, 200, 300]) {
      D.wire(ctx, [[gx, Y(v)], [gx + gw, Y(v)]], "rgba(51,68,94,0.4)", 1);
      D.label(ctx, `${v}`, gx - 6, Y(v), { size: 9, color: D.COL.muted, align: "right", mono: true });
    }
    for (const r of [5, 10, 15, 20, 25, 30]) D.label(ctx, `${r}`, X(r), gy + gh + 12, { size: 9, color: D.COL.muted, mono: true });
    D.label(ctx, "distance from centre (kpc)", gx + gw, gy + gh + 26, { size: 9, color: D.COL.muted, align: "right" });
    D.label(ctx, "orbital speed (km/s)", gx + 4, gy - 10, { size: 9, color: D.COL.muted, align: "left" });
    const line = (fn: (r: number) => number, col: string, w: number, dash?: boolean) => {
      const pts: Array<[number, number]> = [];
      for (let r = 0.2; r <= 31; r += 0.3) pts.push([X(r), Y(vOf(fn(r), r))]);
      if (dash) D.dashed(ctx, pts, col, w);
      else D.wire(ctx, pts, col, w);
    };
    line(mBulge, "rgba(255,226,168,0.7)", 1.2, true);
    line(mDisc, "rgba(127,178,255,0.8)", 1.2, true);
    if (halo) line((r) => mHalo(r, hk), "rgba(76,201,240,0.8)", 1.2, true);
    line(total, D.COL.accent, 3);
    for (const [r, v, e] of OBS) {
      D.wire(ctx, [[X(r), Y(v - e)], [X(r), Y(v + e)]], "rgba(246,178,107,0.8)", 1.2);
      D.dot(ctx, X(r), Y(v), 3.5, D.COL.amber);
    }
    D.dashed(ctx, [[X(SUN_R), gy], [X(SUN_R), gy + gh]], "rgba(232,121,249,0.4)", 1);
    // legend
    const lg = (y: number, col: string, txt: string) => {
      D.wire(ctx, [[gx + 12, y], [gx + 32, y]], col, 2);
      D.label(ctx, txt, gx + 38, y, { size: 9, color: D.COL.text, align: "left", maxW: 200 });
    };
    lg(gy + gh + 38, D.COL.accent, "model total");
    lg(gy + gh + 54, "rgba(127,178,255,0.8)", "stars and gas in the disc");
    lg(gy + gh + 70, "rgba(255,226,168,0.7)", "bulge");
    D.dot(ctx, gx + 252, gy + gh + 38, 3.5, D.COL.amber);
    D.label(ctx, "measured (schematic)", gx + 260, gy + gh + 38, { size: 9, color: D.COL.text, align: "left", maxW: 130 });
    if (halo) {
      D.wire(ctx, [[gx + 244, gy + gh + 54], [gx + 262, gy + gh + 54]], "rgba(76,201,240,0.8)", 2);
      D.label(ctx, "dark halo", gx + 268, gy + gh + 54, { size: 9, color: D.COL.text, align: "left" });
    }
  };

  return (
    <>
      <SimCanvas width={900} height={440} draw={draw} label="A disc galaxy seen from above with stars orbiting at the model's speeds, and its rotation curve of orbital speed against distance compared with measured points" />
      <Controls>
        <Toggle label="Dark halo" value={halo} onChange={setHalo} />
        <Slider label="Halo mass, × standard" min={0} max={2.5} step={0.05} value={k} onChange={setK} fmt={(v) => `× ${v.toFixed(2)}`} />
      </Controls>
      <Readouts>
        <Readout label="Speed at the Sun's distance" value={`${fmtInt(vSun)} km/s`} tone="amber" />
        <Readout label="The Sun's orbital period" value={`${fmtInt(period)} ${tl("million years")}`} />
        <Readout label="Mass within 30 kpc" value={`${fmtSci(m30, 2)} M☉`} />
        <Readout label="Dark share of that mass" value={`${(dark30 * 100).toFixed(0)} %`} tone={halo ? "good" : undefined} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.2 — Measure the Hubble constant: line up a marker with each
 * galaxy's redshifted calcium K line, record, fit v = H₀ d.
 * ===================================================================== */

const C = 299792.458;
const K_LINE = 393.37;
const H_LINE = 396.85;

interface Gal {
  id: string;
  label: string;
  d: number; // Mpc
  v: number; // km/s, true recession
  shape: "spiral" | "elliptical";
}

const GALAXIES: Gal[] = [
  { id: "m31", label: "Andromeda", d: 0.77, v: -300, shape: "spiral" },
  ...[16, 25, 45, 70, 100, 140, 200, 280].map((d, i) => ({
    id: `g${i + 1}`,
    label: `G${i + 1}`,
    d,
    v: 70 * d + [180, -240, 310, -150, 260, -330, 120, -200][i],
    shape: (i % 3 === 1 ? "elliptical" : "spiral") as Gal["shape"],
  })),
];

const S0 = 385;
const S1 = 430;

export function HubbleLab() {
  const tl = useTl();
  const [sel, setSel] = useState("m31");
  const [lam, setLam] = useState(395);
  const [rec, setRec] = useState<Record<string, number>>({});
  const dragging = useRef(false);

  const g = GALAXIES.find((x) => x.id === sel) ?? GALAXIES[0];
  const obsK = K_LINE * (1 + g.v / C);
  const obsH = H_LINE * (1 + g.v / C);
  const vMarker = C * (lam / K_LINE - 1);
  const pts = GALAXIES.filter((x) => rec[x.id] !== undefined).map((x) => [x.d, rec[x.id]] as [number, number]);
  const sdv = pts.reduce((s, [d, v]) => s + d * v, 0);
  const sdd = pts.reduce((s, [d]) => s + d * d, 0);
  const H0 = pts.length >= 2 && sdd > 0 ? sdv / sdd : NaN;
  const onLine = Math.abs(lam - obsK) < 0.06;

  const SX0 = 30;
  const SX1 = 540;
  const sx = (nm: number) => SX0 + ((nm - S0) / (S1 - S0)) * (SX1 - SX0);
  const nmOf = (x: number) => S0 + ((x - SX0) / (SX1 - SX0)) * (S1 - S0);

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 460);

    /* ---- the galaxies ---- */
    D.panel(ctx, 10, 10, 550, 100, "#04060b");
    GALAXIES.forEach((x, i) => {
      const gx = 40 + i * 60;
      const gy = 52;
      const size = clamp(26 / Math.sqrt(Math.max(x.d, 1) / 4), 5, 26);
      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(0.5 + i * 0.7);
      const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, size);
      grd.addColorStop(0, x.shape === "spiral" ? "rgba(255,240,215,0.95)" : "rgba(255,220,180,0.95)");
      grd.addColorStop(1, "rgba(120,140,200,0)");
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.ellipse(0, 0, size, size * (x.shape === "spiral" ? 0.45 : 0.7), 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      if (x.id === sel) D.ring(ctx, gx, gy, 28, D.COL.accent, 2);
      D.label(ctx, x.label, gx, 90, { size: 9, color: rec[x.id] !== undefined ? D.COL.good : D.COL.text, maxW: 58 });
    });

    /* ---- spectra ---- */
    D.label(ctx, "laboratory calcium lamp, at rest", SX0, 128, { size: 10, color: D.COL.muted, align: "left", maxW: 300 });
    ctx.fillStyle = "#05070c";
    ctx.fillRect(SX0, 136, SX1 - SX0, 20);
    for (const l of [K_LINE, H_LINE]) {
      ctx.fillStyle = "#8b5cf6";
      ctx.fillRect(sx(l) - 1, 136, 2, 20);
    }
    D.label(ctx, "K", sx(K_LINE), 166, { size: 9, color: D.COL.text });
    D.label(ctx, "H", sx(H_LINE), 166, { size: 9, color: D.COL.text });
    D.label(ctx, `${tl("galaxy spectrum")}: ${g.label} · ${tl("distance")} ${fmtSig(g.d, 3)} Mpc`, SX0, 186, { size: 10, color: D.COL.muted, align: "left", maxW: 500 });
    for (let x = SX0; x < SX1; x++) {
      const nm = nmOf(x);
      const f = clamp((nm - 380) / 60, 0, 1);
      ctx.fillStyle = `rgb(${Math.round(90 + 60 * f)},${Math.round(30 + 40 * f)},${Math.round(170 + 50 * f)})`;
      ctx.fillRect(x, 194, 1.5, 46);
    }
    for (const l of [obsK, obsH]) {
      ctx.fillStyle = "rgba(0,0,0,0.85)";
      ctx.fillRect(sx(l) - 2.5, 194, 5, 46);
    }
    // the marker
    const mx = sx(lam);
    D.wire(ctx, [[mx, 130], [mx, 252]], onLine ? D.COL.good : D.COL.accent, 2);
    D.dot(ctx, mx, 252, 5, onLine ? D.COL.good : D.COL.accent);
    for (let nm = 390; nm <= 430; nm += 10) D.label(ctx, `${nm}`, sx(nm), 266, { size: 9, color: D.COL.muted, mono: true });
    D.label(ctx, "nm", SX1 + 14, 266, { size: 9, color: D.COL.muted });

    D.meter(ctx, 30, 290, 250, "marker wavelength", `${lam.toFixed(2)} nm`, D.COL.accent);
    D.meter(ctx, 290, 290, 250, "speed from the marker, c · Δλ ÷ λ", `${vMarker >= 0 ? "+" : "−"}${fmtInt(Math.abs(vMarker))} km/s`, D.COL.accent);
    D.wrapText(ctx, onLine ? "The marker sits on the K line. Record this galaxy." : "Move the marker onto the galaxy's K line, the left one of the dark pair.", 30, 356, 510, 17, { size: 12, color: onLine ? D.COL.good : D.COL.muted });

    /* ---- Hubble diagram ---- */
    const hx = 600;
    const hy = 30;
    const hw = 270;
    const hh = 360;
    const X = (d: number) => hx + (d / 300) * hw;
    const Y = (v: number) => hy + hh - ((v + 1000) / 23000) * hh;
    D.axes(ctx, hx, hy, hw, hh);
    D.wire(ctx, [[hx, Y(0)], [hx + hw, Y(0)]], "rgba(51,68,94,0.6)", 1);
    for (const v of [0, 5000, 10000, 15000, 20000]) D.label(ctx, fmtInt(v), hx - 6, Y(v), { size: 9, color: D.COL.muted, align: "right", mono: true });
    for (const d of [100, 200, 300]) D.label(ctx, `${d}`, X(d), hy + hh + 12, { size: 9, color: D.COL.muted, mono: true });
    D.label(ctx, "distance (Mpc)", hx + hw, hy + hh + 26, { size: 9, color: D.COL.muted, align: "right" });
    D.label(ctx, "speed (km/s)", hx + 4, hy - 12, { size: 9, color: D.COL.muted, align: "left" });
    if (Number.isFinite(H0)) D.wire(ctx, [[X(0), Y(0)], [X(300), Y(300 * H0)]], D.COL.accent, 2);
    for (const [d, v] of pts) D.dot(ctx, X(d), Y(v), 4.5, D.COL.amber);
    D.label(ctx, Number.isFinite(H0) ? `H₀ = ${fmtSig(H0, 3)} km/s/Mpc` : tl("record two or more galaxies"), hx + 10, hy + 14, { size: 12, bold: true, color: D.COL.accent, align: "left", maxW: 250 });
  };

  // A press in the spectra starts moving the marker; after that only x counts,
  // so a finger that drifts off the narrow strip keeps hold of it.
  const fromPointer = (p: PointerInfo, start: boolean) => {
    if (start && !(p.x >= SX0 && p.x <= SX1 && p.y > 125 - hitRadius(p, 0, 8) && p.y < 260 + hitRadius(p, 0, 8))) return false;
    let nm = clamp(nmOf(p.x), S0, S1);
    // The K line counts as hit within 0.06 nm, less than a canvas pixel: no
    // fingertip can hold that. A touch that comes within a few screen pixels of
    // the galaxy's K line settles on it; a mouse stays exact.
    if (p.pointerType === "touch" && Math.abs(p.x - sx(obsK)) < hitRadius(p, 0, 5)) nm = obsK;
    setLam(Math.round(nm * 100) / 100);
    return true;
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={420}
        draw={draw}
        onPointerDown={(p) => {
          if (p.y < 110) {
            // the galaxy whose slot is nearest (the slots are 60 units wide)
            const i = Math.round((p.x - 40) / 60);
            if (i >= 0 && i < GALAXIES.length) setSel(GALAXIES[i].id);
            return;
          }
          dragging.current = fromPointer(p, true);
        }}
        onPointerMove={(p) => {
          if (dragging.current) fromPointer(p, false);
        }}
        onPointerUp={() => (dragging.current = false)}
        label="Nine galaxies, the spectrum of the chosen one with its shifted calcium lines beside a laboratory reference, a movable wavelength marker, and a Hubble diagram of the recorded speeds against distance"
      />
      <Controls>
        <Segmented label="Galaxy" options={GALAXIES.map((x) => ({ value: x.id, label: x.label }))} value={sel} onChange={setSel} />
        <Slider label="Marker" min={S0} max={S1} step={0.01} value={lam} onChange={setLam} fmt={(v) => `${v.toFixed(2)} nm`} />
        <div className="ctl-row">
          <label>{tl("Hubble diagram")}</label>
          <div className="seg">
            <button type="button" className="seg-btn active" onClick={() => setRec({ ...rec, [g.id]: Math.round(vMarker) })}>
              {tl("✓ Record this galaxy")}
            </button>
            <button type="button" className="seg-btn" onClick={() => setRec({})}>
              {tl("↺ Clear")}
            </button>
          </div>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Your H₀" value={Number.isFinite(H0) ? `${fmtSig(H0, 3)} km/s/Mpc` : "—"} tone="amber" />
        <Readout label="Age estimate 1 ÷ H₀" value={Number.isFinite(H0) && H0 > 0 ? `${fmtSig(977.8 / H0, 3)} ${tl("billion years")}` : "—"} />
        <Readout label="Galaxies recorded" value={`${pts.length} / ${GALAXIES.length}`} />
        <Readout label="Marker on the K line?" value={onLine ? "yes" : "not yet"} tone={onLine ? "good" : undefined} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.3 — The cosmic clock: the expansion integrated for a flat
 * universe with radiation, matter and a cosmological constant, on a
 * logarithmic time axis, with the milestones as they arrive.
 * ===================================================================== */

const OMEGA_R = 9e-5;
const OMEGA_M = 0.31;
const OMEGA_L = 0.69;
const H0_S = 67.7 / 3.0857e19; // s⁻¹
const T_NOW = 2.725;
const YEAR = 3.156e7;
const Hofa = (a: number) => H0_S * Math.sqrt(OMEGA_R / a ** 4 + OMEGA_M / a ** 3 + OMEGA_L);

/** (log10 t, log10 a) table from a = 1e-14 to 1, by integrating dt = d ln a / H. */
const COSMO: Array<[number, number]> = (() => {
  const out: Array<[number, number]> = [];
  const n = 4000;
  const la0 = Math.log(1e-14);
  const step = -la0 / n;
  let t = 1 / (2 * Hofa(1e-14)); // radiation era: t = 1 / 2H
  out.push([Math.log10(t), -14]);
  for (let i = 0; i < n; i++) {
    const a1 = Math.exp(la0 + i * step);
    const a2 = Math.exp(la0 + (i + 1) * step);
    t += (0.5 * (1 / Hofa(a1) + 1 / Hofa(a2))) * step;
    out.push([Math.log10(t), Math.log10(a2)]);
  }
  return out;
})();
const LOGT_NOW = COSMO[COSMO.length - 1][0];

function logAAt(logt: number): number {
  if (logt <= COSMO[0][0]) return COSMO[0][1] + 0.5 * (logt - COSMO[0][0]);
  for (let i = 1; i < COSMO.length; i++) {
    if (COSMO[i][0] >= logt) {
      const [t0, a0] = COSMO[i - 1];
      const [t1, a1] = COSMO[i];
      return a0 + ((logt - t0) / (t1 - t0)) * (a1 - a0);
    }
  }
  return 0;
}

const EVENTS: Array<{ id: string; t: number; label: string }> = [
  { id: "quarks", t: 1e-5, label: "quarks bind into protons and neutrons" },
  { id: "neutrinos", t: 1, label: "neutrinos fly free" },
  { id: "nuclei", t: 180, label: "the first nuclei fuse" },
  { id: "nuclei-done", t: 1200, label: "fusion stops: about 25% helium" },
  { id: "equality", t: 5e4 * YEAR, label: "matter outweighs radiation" },
  { id: "cmb", t: 3.8e5 * YEAR, label: "atoms form, the universe turns transparent" },
  { id: "stars", t: 1.5e8 * YEAR, label: "the first stars switch on" },
  { id: "galaxies", t: 1e9 * YEAR, label: "galaxies everywhere" },
  { id: "accel", t: 7.7e9 * YEAR, label: "the expansion starts to accelerate" },
  { id: "sun", t: 9.2e9 * YEAR, label: "the Sun and the Solar System form" },
  { id: "now", t: 4.355e17, label: "today" },
];

function fmtTime(s: number, tl: (x: string) => string): string {
  if (s < 1e-3) return `${fmtSig(s * 1e6, 2)} µs`;
  if (s < 60) return `${fmtSig(s, 2)} s`;
  if (s < 3600) return `${fmtSig(s / 60, 2)} min`;
  if (s < YEAR) return `${fmtSig(s / 86400, 2)} ${tl("days")}`;
  const y = s / YEAR;
  if (y < 1e6) {
    const q = 10 ** Math.max(0, Math.floor(Math.log10(y)) - 1);
    return `${fmtInt(Math.round(y / q) * q)} ${tl("years")}`;
  }
  if (y < 1e9) return `${fmtSig(y / 1e6, 3)} ${tl("million years")}`;
  return `${fmtSig(y / 1e9, 3)} ${tl("billion years")}`;
}

function eraOf(T: number, t: number): string {
  if (T > 2e12) return "quark–gluon plasma";
  if (t < 180) return "protons, neutrons, electrons and light";
  if (t < 1200) return "nuclei forming";
  if (t < 3.8e5 * YEAR) return "glowing plasma: light is trapped";
  if (t < 1.5e8 * YEAR) return "dark ages: neutral gas, no stars yet";
  return "stars and galaxies";
}

export function CosmicClockLab() {
  const tl = useTl();
  const [logt, setLogt] = useState(-5);
  const [playing, setPlaying] = useState(false);
  const live = useRef(-5);

  const la = logAAt(logt);
  const a = 10 ** la;
  const T = T_NOW / a;
  const z = 1 / a - 1;
  const t = 10 ** logt;
  const era = eraOf(T, t);
  const transparent = t >= 3.8e5 * YEAR;

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    if (playing) {
      live.current = Math.min(LOGT_NOW, live.current + dt * 1.1);
      if (Math.abs(live.current - logt) > 0.02) setLogt(Math.round(live.current * 100) / 100);
      if (live.current >= LOGT_NOW) setPlaying(false);
    }
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);

    /* ---- a patch of the universe ---- */
    const cx = 170;
    const cy = 175;
    const R = 25 + (130 * (la + 14)) / 14;
    const hot = clamp((Math.log10(T) - 3) / 9, 0, 1);
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();
    if (!transparent) {
      ctx.fillStyle = `rgb(${Math.round(120 + 135 * hot)},${Math.round(60 + 120 * hot)},${Math.round(40 + 160 * hot * hot)})`;
      ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    } else {
      ctx.fillStyle = "#02030a";
      ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    }
    const r = rng(3);
    const n = 90;
    for (let i = 0; i < n; i++) {
      const x = cx + (r() - 0.5) * 2 * R;
      const y = cy + (r() - 0.5) * 2 * R;
      const kind = r();
      if (T > 2e12) D.dot(ctx, x, y, 2, ["#ff5d5d", "#5dff8a", "#5d8aff"][i % 3]);
      else if (t < 3.8e5 * YEAR) D.dot(ctx, x, y, kind < 0.08 ? 3 : 2, kind < 0.08 ? "#ffe08a" : kind < 0.55 ? "#ffffff" : "rgba(255,255,255,0.5)");
      else if (t < 1.5e8 * YEAR) D.dot(ctx, x, y, 1.6, "rgba(120,140,190,0.5)");
      else if (kind < 0.25) {
        D.glow(ctx, x, y, 8, "#fff1d0", 0.6);
        D.dot(ctx, x, y, 1.6, "#ffffff");
      }
    }
    ctx.restore();
    D.ring(ctx, cx, cy, R, "rgba(221,230,240,0.4)", 1.5);
    D.label(ctx, "a patch of space, size on a log scale", cx, 350, { size: 10, color: D.COL.muted, maxW: 300 });
    D.label(ctx, tl(era), cx, 372, { size: 13, bold: true, color: D.COL.amber, maxW: 320 });

    /* ---- growth of the universe ---- */
    const gx = 380;
    const gy = 20;
    const gw = 490;
    const gh = 230;
    const X = (lt: number) => gx + ((lt + 5) / (LOGT_NOW + 5)) * gw;
    const Y = (lgA: number) => gy + gh - ((lgA + 14) / 14) * gh;
    D.axes(ctx, gx, gy, gw, gh);
    D.label(ctx, "size of the universe relative to today (log)", gx + 4, gy - 8, { size: 9, color: D.COL.muted, align: "left", maxW: 400 });
    const pts: Array<[number, number]> = [];
    for (const [lt, lg] of COSMO) if (lt >= -5) pts.push([X(lt), Y(lg)]);
    D.wire(ctx, pts, "rgba(221,230,240,0.35)", 1.5);
    D.wire(ctx, pts.filter(([x]) => x <= X(logt)), D.COL.accent, 2.5);
    D.dot(ctx, X(logt), Y(la), 5, D.COL.accent);
    for (const [e, s] of [[-12, "10⁻¹²"], [-8, "10⁻⁸"], [-4, "10⁻⁴"], [0, "1"]] as Array<[number, string]>) D.label(ctx, s, gx - 6, Y(e), { size: 9, color: D.COL.muted, align: "right", mono: true });
    // time axis with milestones
    const ty = gy + gh;
    const ticks: Array<[number, string]> = [[-5, "10 µs"], [0, "1 s"], [Math.log10(3600 * 24 * 365.25), "1 yr"], [Math.log10(1e6 * YEAR), "1 Myr"], [Math.log10(1e9 * YEAR), "1 Gyr"]];
    for (const [lt, s] of ticks) D.label(ctx, s, X(lt), ty + 12, { size: 9, color: D.COL.muted, mono: true });
    EVENTS.forEach((e, i) => {
      const x = X(Math.log10(e.t));
      const reached = logt >= Math.log10(e.t) - 0.005;
      D.wire(ctx, [[x, ty + 22], [x, ty + 28]], reached ? D.COL.good : D.COL.line, 2);
      D.label(ctx, `${i + 1}`, x, ty + 36 + (i % 3) * 10, { size: 9, color: reached ? D.COL.good : D.COL.muted, mono: true });
    });
    // milestone list
    EVENTS.forEach((e, i) => {
      const reached = logt >= Math.log10(e.t) - 0.005;
      const col = i % 2 ? 640 : 380;
      const row = Math.floor(i / 2);
      D.label(ctx, `${i + 1}. ${tl(e.label)}`, col, 328 + row * 19, { size: 10, color: reached ? D.COL.text : D.COL.line, align: "left", maxW: 250 });
    });
    D.meter(ctx, 30, 390, 160, "time since the start", fmtTime(t, tl), D.COL.accent);
    D.meter(ctx, 200, 390, 160, "temperature", T > 1e5 ? `${fmtSci(T, 2)} K` : `${fmtSig(T, 3)} K`, D.COL.sun);
  };

  return (
    <>
      <SimCanvas width={900} height={440} draw={draw} label="A patch of the expanding universe at a chosen time, the growth of the universe against time on logarithmic axes, and the milestones from the first microseconds to today" />
      <Controls>
        <Slider
          label="Time since the start (log scale)"
          min={-5}
          max={LOGT_NOW}
          step={0.01}
          value={logt}
          onChange={(v) => {
            live.current = v;
            setLogt(v);
          }}
          fmt={() => fmtTime(t, tl)}
        />
        <Select
          label="Jump to"
          options={[{ value: "", label: "— a milestone —" }, ...EVENTS.map((e) => ({ value: e.id, label: e.label }))]}
          value={EVENTS.find((e) => Math.abs(Math.log10(e.t) - logt) < 0.005)?.id ?? ""}
          onChange={(v) => {
            const e = EVENTS.find((x) => x.id === v);
            if (e) {
              const lt = Math.min(LOGT_NOW, Math.log10(e.t));
              live.current = lt;
              setLogt(lt);
            }
          }}
        />
        <div className="ctl-row">
          <label>{tl("Clock")}</label>
          <div className="seg">
            <button
              type="button"
              className={`seg-btn${playing ? " active" : ""}`}
              onClick={() => {
                if (!playing && logt >= LOGT_NOW - 0.01) {
                  live.current = -5;
                  setLogt(-5);
                } else live.current = logt;
                setPlaying(!playing);
              }}
            >
              {tl(playing ? "⏸ Pause" : "▶ Play")}
            </button>
          </div>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Temperature" value={T > 1e5 ? `${fmtSci(T, 2)} K` : `${fmtSig(T, 3)} K`} tone="amber" />
        <Readout label="Size relative to today" value={a > 0.1 ? fmtSig(a, 3) : `1 / ${a > 1e-6 ? fmtInt(1 / a) : fmtSci(1 / a, 2)}`} />
        <Readout label="Redshift z of light from then" value={z > 1e5 ? fmtSci(z, 2) : fmtSig(Math.max(z, 0), 3)} />
        <Readout label="Can light travel freely?" value={transparent ? "yes — the universe is transparent" : "no — trapped in a glowing fog"} tone={transparent ? "good" : "warn"} />
      </Readouts>
    </>
  );
}

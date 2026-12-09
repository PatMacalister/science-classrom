"use client";

import { useRef, useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Controls, PickSlider, Readout, Readouts, Segmented, Slider, Toggle, useTl } from "@/orbit/components/controls";
import { DEG, clamp, fmtInt, fmtSig, rng } from "@/orbit/lib/sim/helpers";
import * as D from "@/orbit/lib/sim/draw";
import { useCompass } from "./compass";

/* =====================================================================
 * Shared colour helpers
 * ===================================================================== */

/** Approximate sRGB of light of one wavelength (380–750 nm). */
function waveRGB(nm: number): [number, number, number] {
  let r = 0;
  let g = 0;
  let b = 0;
  if (nm < 440) [r, g, b] = [-(nm - 440) / 60, 0, 1];
  else if (nm < 490) [r, g, b] = [0, (nm - 440) / 50, 1];
  else if (nm < 510) [r, g, b] = [0, 1, -(nm - 510) / 20];
  else if (nm < 580) [r, g, b] = [(nm - 510) / 70, 1, 0];
  else if (nm < 645) [r, g, b] = [1, -(nm - 645) / 65, 0];
  else [r, g, b] = [1, 0, 0];
  let f = 1;
  if (nm < 420) f = 0.3 + (0.7 * (nm - 380)) / 40;
  else if (nm > 700) f = 0.3 + (0.7 * (750 - nm)) / 50;
  const c = (v: number) => Math.round(255 * Math.pow(clamp(v * f, 0, 1), 0.8));
  return [c(r), c(g), c(b)];
}

/** Perceived colour of a glowing body at temperature T (rough fit, 1,000–40,000 K). */
function starRGB(T: number): string {
  const t = T / 100;
  let r: number;
  let g: number;
  let b: number;
  if (t <= 66) {
    r = 255;
    g = 99.47 * Math.log(t) - 161.12;
    b = t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04;
  } else {
    r = 329.7 * Math.pow(t - 60, -0.1332);
    g = 288.12 * Math.pow(t - 60, -0.0755);
    b = 255;
  }
  const c = (v: number) => Math.round(clamp(v, 0, 255));
  return `rgb(${c(r)},${c(g)},${c(b)})`;
}

/** Planck spectral radiance, arbitrary units (λ in nm). */
const planck = (nm: number, T: number) => 1 / (Math.pow(nm / 1000, 5) * (Math.exp(1.4388e7 / (nm * T)) - 1));

/* =====================================================================
 * Lab 3.1 — The spectroscope: colour, black-body curve, absorption lines
 * whose strengths follow temperature, and a Doppler shift.
 * ===================================================================== */

interface Line {
  nm: number;
  tag?: string;
  /** Strength 0…1 as a function of log10(T). */
  k: (lt: number) => number;
  width?: number; // nm, for molecular bands
}

const gauss = (x: number, c: number, s: number) => Math.exp(-0.5 * ((x - c) / s) ** 2);
const sig = (x: number) => 1 / (1 + Math.exp(-x));
const H = (w: number) => (lt: number) => w * gauss(lt, Math.log10(9500), 0.2);
const LINES: Line[] = [
  { nm: 656.28, tag: "Hα", k: H(1) },
  { nm: 486.13, tag: "Hβ", k: H(0.9) },
  { nm: 434.05, tag: "Hγ", k: H(0.8) },
  { nm: 410.17, tag: "Hδ", k: H(0.7) },
  { nm: 393.37, tag: "K", k: (lt) => gauss(lt, 3.75, 0.12) },
  { nm: 396.85, tag: "H", k: (lt) => 0.9 * gauss(lt, 3.75, 0.12) },
  { nm: 588.99, tag: "Na", k: (lt) => 0.9 * sig((3.72 - lt) / 0.05) },
  { nm: 589.59, k: (lt) => 0.8 * sig((3.72 - lt) / 0.05) },
  { nm: 518.36, tag: "Mg", k: (lt) => 0.55 * gauss(lt, 3.69, 0.12) },
  { nm: 527.04, tag: "Fe", k: (lt) => 0.4 * gauss(lt, 3.68, 0.1) },
  { nm: 447.15, tag: "He", k: (lt) => 0.7 * sig((lt - 4.15) / 0.05) },
  { nm: 587.56, k: (lt) => 0.6 * sig((lt - 4.15) / 0.05) },
  { nm: 667.82, k: (lt) => 0.5 * sig((lt - 4.15) / 0.05) },
  { nm: 468.57, tag: "He⁺", k: (lt) => 0.6 * sig((lt - 4.5) / 0.04) },
  // titanium-oxide bands of cool stars: sharp head, fading to the red
  { nm: 476.1, tag: "TiO", k: (lt) => 0.7 * sig((3.58 - lt) / 0.025), width: 10 },
  { nm: 516.7, k: (lt) => 0.75 * sig((3.58 - lt) / 0.025), width: 12 },
  { nm: 544.8, k: (lt) => 0.7 * sig((3.58 - lt) / 0.025), width: 12 },
  { nm: 615.9, k: (lt) => 0.8 * sig((3.58 - lt) / 0.025), width: 14 },
  { nm: 705.4, k: (lt) => 0.85 * sig((3.58 - lt) / 0.025), width: 16 },
];

function spectralClass(T: number): string {
  if (T >= 30000) return "O";
  if (T >= 10000) return "B";
  if (T >= 7500) return "A";
  if (T >= 6000) return "F";
  if (T >= 5200) return "G";
  if (T >= 3700) return "K";
  return "M";
}

const STAR_PRESETS = [
  { value: "betelgeuse", label: "Betelgeuse", T: 3600 },
  { value: "sun", label: "Sun", T: 5772 },
  { value: "sirius", label: "Sirius", T: 9940 },
  { value: "rigel", label: "Rigel", T: 12100 },
  { value: "o-star", label: "hot O star", T: 38000 },
];

const C_KMS = 299792.458;

export function SpectrumLab() {
  const tl = useTl();
  const [T, setT] = useState(5772);
  const [v, setV] = useState(0);

  const lt = Math.log10(T);
  const beta = v / C_KMS;
  const shift = Math.sqrt((1 + beta) / (1 - beta));
  const peak = 2.898e6 / T;
  const ha = 656.28 * shift;
  const band = peak < 380 ? "ultraviolet" : peak > 750 ? "infrared" : "visible";

  const S0 = 380;
  const S1 = 750;
  const X0 = 40;
  const X1 = 860;
  const sx = (nm: number) => X0 + ((nm - S0) / (S1 - S0)) * (X1 - X0);

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 460);

    /* ---- the star's colour ---- */
    D.panel(ctx, 10, 10, 200, 200);
    const col = starRGB(T);
    D.glow(ctx, 110, 100, 85, col, 0.6);
    D.dot(ctx, 110, 100, 46, col);
    D.label(ctx, `${fmtInt(T)} K`, 110, 172, { size: 15, bold: true, mono: true });
    D.label(ctx, `${tl("class")} ${spectralClass(T)}`, 110, 192, { size: 11, color: D.COL.muted });

    /* ---- black-body curve ---- */
    const px0 = 260;
    const pw = 610;
    const py0 = 30;
    const ph = 140;
    D.panel(ctx, 220, 10, 670, 200);
    const L0 = 100;
    const L1 = 2000;
    const lx = (nm: number) => px0 + ((nm - L0) / (L1 - L0)) * pw;
    // visible band
    for (let nm = 380; nm < 750; nm += 2) {
      const [r, g, b] = waveRGB(nm);
      ctx.fillStyle = `rgba(${r},${g},${b},0.22)`;
      ctx.fillRect(lx(nm), py0, lx(nm + 2) - lx(nm) + 0.5, ph);
    }
    D.axes(ctx, px0, py0, pw, ph);
    const pmax = planck(clamp(peak, L0, L1), T);
    const pts: Array<[number, number]> = [];
    for (let nm = L0; nm <= L1; nm += 10) pts.push([lx(nm), py0 + ph - (planck(nm, T) / pmax) * ph * 0.95]);
    D.curve(ctx, pts, D.COL.sun, 2.5, py0 + ph);
    if (peak >= L0 && peak <= L1) {
      D.dashed(ctx, [[lx(peak), py0], [lx(peak), py0 + ph]], D.COL.accent, 1.5);
      D.label(ctx, `${tl("peak")} ${fmtInt(peak)} nm`, lx(peak) + 6, py0 + 10, { size: 10, color: D.COL.accent, align: "left", mono: true });
    } else {
      D.label(ctx, `${tl("peak")} ${fmtInt(peak)} nm ←`, px0 + 6, py0 + 10, { size: 10, color: D.COL.accent, align: "left", mono: true });
    }
    for (const nm of [500, 1000, 1500, 2000]) D.label(ctx, `${nm}`, lx(nm), py0 + ph + 10, { size: 9, color: D.COL.muted, mono: true });
    D.label(ctx, "wavelength (nm)", px0 + pw, py0 + ph + 24, { size: 9, color: D.COL.muted, align: "right" });
    D.label(ctx, "glow across wavelengths (scaled to its peak)", px0 + 4, py0 + ph + 24, { size: 9, color: D.COL.muted, align: "left", maxW: 330 });
    D.label(ctx, "visible", lx(565), py0 + ph - 10, { size: 9, color: D.COL.text });

    /* ---- reference lamp: lines at rest ---- */
    const ry = 238;
    D.label(ctx, "laboratory reference, at rest", X0, ry - 12, { size: 10, color: D.COL.muted, align: "left", maxW: 300 });
    ctx.fillStyle = "#05070c";
    ctx.fillRect(X0, ry, X1 - X0, 22);
    const shown = LINES.filter((l) => l.k(lt) > 0.06);
    for (const l of shown) {
      const [r, g, b] = waveRGB(l.nm);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(sx(l.nm) - 1, ry, 2, 22);
    }

    /* ---- the star's spectrum ---- */
    const sy = 292;
    const shH = 56;
    D.label(ctx, "the star's spectrum", X0, sy - 12, { size: 10, color: D.COL.muted, align: "left", maxW: 300 });
    for (let x = X0; x < X1; x++) {
      const nm = S0 + ((x - X0) / (X1 - X0)) * (S1 - S0);
      const [r, g, b] = waveRGB(nm);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(x, sy, 1.5, shH);
    }
    for (const l of LINES) {
      const s = l.k(lt);
      if (s < 0.02) continue;
      const o = l.nm * shift;
      if (o < S0 - 20 || o > S1) continue;
      if (l.width) {
        // a molecular band: dark at its head, fading towards the red
        for (let k = 0; k < 20; k++) {
          const a = s * 0.85 * (1 - k / 20);
          ctx.fillStyle = `rgba(0,0,0,${a})`;
          const x = sx(o + (l.width * k) / 20);
          ctx.fillRect(x, sy, Math.max(1, sx(o + l.width / 20) - sx(o)), shH);
        }
      } else {
        ctx.fillStyle = `rgba(0,0,0,${0.35 + 0.65 * s})`;
        ctx.fillRect(sx(o) - 1 - 1.5 * s, sy, 2 + 3 * s, shH);
      }
    }
    ctx.save();
    ctx.beginPath();
    ctx.rect(X0, 0, X1 - X0, 460);
    ctx.clip();
    // connect rest and shifted positions for the strongest lines
    for (const l of shown) {
      if (!l.tag) continue;
      const o = l.nm * shift;
      D.wire(ctx, [[sx(l.nm), ry + 22], [sx(o), sy]], "rgba(221,230,240,0.35)", 1);
      D.label(ctx, l.tag, sx(o), sy + shH + 10, { size: 9, color: D.COL.text });
    }
    ctx.restore();
    for (let nm = 400; nm <= 750; nm += 50) D.label(ctx, `${nm}`, sx(nm), sy + shH + 26, { size: 9, color: D.COL.muted, mono: true });
    D.label(ctx, "nm", X1 + 16, sy + shH + 26, { size: 9, color: D.COL.muted });

    const moving = Math.abs(v) < 1 ? "at rest" : v > 0 ? "moving away — redshift" : "approaching — blueshift";
    D.meter(ctx, 40, 404, 260, "Hα observed", `${ha.toFixed(2)} nm`, D.COL.bad);
    D.meter(ctx, 320, 404, 260, "shift Δλ of Hα", `${ha - 656.28 >= 0 ? "+" : "−"}${Math.abs(ha - 656.28).toFixed(2)} nm`, D.COL.accent);
    D.meter(ctx, 600, 404, 260, "line-of-sight motion", moving, v > 0 ? D.COL.bad : v < 0 ? D.COL.sky : D.COL.muted);
  };

  return (
    <>
      <SimCanvas width={900} height={450} draw={draw} label="A star's colour, its black-body glow across wavelengths, and its spectrum with absorption lines compared with a laboratory reference, shifted by the star's motion" />
      <Controls>
        <Segmented
          label="Star"
          options={STAR_PRESETS.map((p) => ({ value: p.value, label: p.label }))}
          value={STAR_PRESETS.find((p) => p.T === T)?.value ?? ""}
          onChange={(k) => setT(STAR_PRESETS.find((p) => p.value === k)?.T ?? T)}
        />
        <Slider label="Surface temperature" min={Math.log(2500)} max={Math.log(40000)} step={0.002} value={Math.log(T)} onChange={(x) => setT(Math.round(Math.exp(x) / 10) * 10)} fmt={() => `${fmtInt(T)} K`} />
        <Slider label="Speed along the line of sight" min={-30000} max={30000} step={100} value={v} onChange={setV} fmt={(x) => `${x > 0 ? "+" : x < 0 ? "−" : ""}${fmtInt(Math.abs(x))} km/s`} />
      </Controls>
      <Readouts>
        <Readout label="Spectral class" value={spectralClass(T)} tone="amber" />
        <Readout label="Peak wavelength (Wien)" value={`${fmtInt(peak)} nm · ${tl(band)}`} />
        <Readout label="Power per m², Sun = 1" value={fmtSig((T / 5772) ** 4, 3)} />
        <Readout label="Shift of the hydrogen-alpha line" value={`${ha - 656.28 >= 0 ? "+" : "−"}${Math.abs(ha - 656.28).toFixed(2)} nm`} tone={v > 0 ? "warn" : v < 0 ? "good" : undefined} />
        <Readout label="Speed as a fraction of light speed" value={fmtSig(beta, 3)} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.2 — Split the double star: two Airy patterns for the chosen
 * aperture, optionally blurred by seeing, drawn at the apparent size set
 * by the magnification.
 * ===================================================================== */

/** Bessel function J1 (rational approximations, good to ~1e-8). */
function besselJ1(x: number): number {
  const ax = Math.abs(x);
  if (ax < 8) {
    const y = x * x;
    const a1 = x * (72362614232.0 + y * (-7895059235.0 + y * (242396853.1 + y * (-2972611.439 + y * (15704.4826 + y * -30.16036606)))));
    const a2 = 144725228442.0 + y * (2300535178.0 + y * (18583304.74 + y * (99447.43394 + y * (376.9991397 + y))));
    return a1 / a2;
  }
  const z = 8 / ax;
  const y = z * z;
  const xx = ax - 2.356194491;
  const p1 = 1 + y * (0.183105e-2 + y * (-0.3516396496e-4 + y * (0.2457520174e-5 + y * -0.240337019e-6)));
  const p2 = 0.04687499995 + y * (-0.2002690873e-3 + y * (0.8449199096e-5 + y * (-0.88228987e-6 + y * 0.105787412e-6)));
  const ans = Math.sqrt(0.636619772 / ax) * (Math.cos(xx) * p1 - z * Math.sin(xx) * p2);
  return x < 0 ? -ans : ans;
}

/** Airy intensity lookup over x = π D θ / λ, from 0 to 60. */
const AIRY: Float32Array = (() => {
  const t = new Float32Array(6001);
  t[0] = 1;
  for (let i = 1; i <= 6000; i++) {
    const x = i / 100;
    const v = (2 * besselJ1(x)) / x;
    t[i] = v * v;
  }
  return t;
})();

const EYEPIECES = [40, 32, 25, 18, 12, 9, 6, 4];
const SEEING = [
  { value: "0", label: "perfectly steady" },
  { value: "1", label: "good, 1″" },
  { value: "2", label: "average, 2″" },
  { value: "3", label: "poor, 3″" },
];
const GRID = 150; // image cells
const VIEW = 360; // display px of the field
const PX_PER_APP_ARCSEC = 0.1; // display px per arcsecond as seen in the eyepiece (6 px per arcminute)

export function TelescopeLab() {
  const [D_mm, setD] = useState(80);
  const [F_mm, setF] = useState(900);
  const [eIdx, setEIdx] = useState(4);
  const [sep, setSep] = useState(2.3);
  const [seeing, setSeeing] = useState("0");
  const cache = useRef<{ key: string; canvas: HTMLCanvasElement | null }>({ key: "", canvas: null });

  const f = EYEPIECES[eIdx];
  const M = F_mm / f;
  const rayleigh = 138 / D_mm;
  const maxM = 2 * D_mm;
  const grasp = (D_mm / 7) ** 2;
  const exitPupil = D_mm / M;
  const see = Number(seeing);
  let verdict: string;
  let tone: "good" | "warn" | "amber";
  if (sep < rayleigh) {
    verdict = "too close for this aperture — one blob";
    tone = "warn";
  } else if (see > 0 && sep < 0.9 * see) {
    verdict = "the air smears them into one";
    tone = "warn";
  } else if (sep * M < 60) {
    verdict = "resolved, but too small for your eye — magnify more";
    tone = "amber";
  } else if (M > maxM) {
    verdict = "split, with empty magnification — no extra detail";
    tone = "amber";
  } else {
    verdict = "split — two stars";
    tone = "good";
  }

  const render = (): HTMLCanvasElement => {
    const key = `${D_mm}|${M}|${sep}|${see}`;
    if (cache.current.key === key && cache.current.canvas) return cache.current.canvas;
    const cell = VIEW / GRID / (PX_PER_APP_ARCSEC * M); // true arcsec per cell
    const k = (Math.PI * (D_mm / 1000)) / 550e-9 * (DEG / 3600); // x per true arcsec
    const half = sep / 2 / cell; // cells from centre to each star
    const img = new Float32Array(GRID * GRID);
    const c = GRID / 2;
    for (let j = 0; j < GRID; j++) {
      for (let i = 0; i < GRID; i++) {
        const dy = (j - c) * cell;
        const d1 = Math.hypot((i - c - half) * cell, dy);
        const d2 = Math.hypot((i - c + half) * cell, dy);
        const x1 = Math.min(6000, Math.round(d1 * k * 100));
        const x2 = Math.min(6000, Math.round(d2 * k * 100));
        img[j * GRID + i] = AIRY[x1] + AIRY[x2];
      }
    }
    // seeing: separable Gaussian blur
    const sigma = see > 0 ? see / 2.355 / cell : 0;
    let out = img;
    if (sigma > 0.3) {
      const rad = Math.min(60, Math.ceil(3 * sigma));
      const ker = new Float32Array(2 * rad + 1);
      let sum = 0;
      for (let q = -rad; q <= rad; q++) sum += ker[q + rad] = Math.exp((-0.5 * q * q) / (sigma * sigma));
      for (let q = 0; q < ker.length; q++) ker[q] /= sum;
      const tmp = new Float32Array(GRID * GRID);
      out = new Float32Array(GRID * GRID);
      for (let j = 0; j < GRID; j++)
        for (let i = 0; i < GRID; i++) {
          let s = 0;
          for (let q = -rad; q <= rad; q++) {
            const ii = i + q;
            if (ii >= 0 && ii < GRID) s += img[j * GRID + ii] * ker[q + rad];
          }
          tmp[j * GRID + i] = s;
        }
      for (let j = 0; j < GRID; j++)
        for (let i = 0; i < GRID; i++) {
          let s = 0;
          for (let q = -rad; q <= rad; q++) {
            const jj = j + q;
            if (jj >= 0 && jj < GRID) s += tmp[jj * GRID + i] * ker[q + rad];
          }
          out[j * GRID + i] = s;
        }
    }
    let max = 0;
    for (let q = 0; q < out.length; q++) max = Math.max(max, out[q]);
    const cv = cache.current.canvas ?? document.createElement("canvas");
    cv.width = GRID;
    cv.height = GRID;
    const g = cv.getContext("2d");
    if (g) {
      const data = g.createImageData(GRID, GRID);
      for (let q = 0; q < out.length; q++) {
        const v = Math.sqrt(out[q] / (max || 1));
        data.data[q * 4] = Math.round(255 * Math.min(1, v * 1.05));
        data.data[q * 4 + 1] = Math.round(248 * v);
        data.data[q * 4 + 2] = Math.round(235 * v);
        data.data[q * 4 + 3] = 255;
      }
      g.putImageData(data, 0, 0);
    }
    cache.current = { key, canvas: cv };
    return cv;
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 420);
    const cx = 210;
    const cy = 210;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, VIEW / 2, 0, Math.PI * 2);
    ctx.clip();
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(render(), cx - VIEW / 2, cy - VIEW / 2, VIEW, VIEW);
    ctx.restore();
    D.ring(ctx, cx, cy, VIEW / 2 + 2, "#33445e", 4);
    // scale bar: the eye's limit of about 1 arcminute
    D.wire(ctx, [[cx - 3, 398], [cx + 3, 398]], D.COL.muted, 2);
    D.label(ctx, "≈ 1′: the eye's limit", cx + 10, 398, { size: 9, color: D.COL.muted, align: "left" });

    /* ---- right: the numbers ---- */
    D.panel(ctx, 420, 10, 470, 400);
    D.label(ctx, "what this telescope can do", 655, 30, { size: 12, bold: true, color: D.COL.accent, maxW: 440 });
    D.meter(ctx, 440, 50, 210, "magnification F ÷ f", `${fmtSig(M, 3)}×`, D.COL.accent);
    D.meter(ctx, 660, 50, 210, "useful maximum, 2 × D", `${fmtInt(maxM)}×`, M > maxM ? D.COL.bad : D.COL.good);
    D.meter(ctx, 440, 100, 210, "finest detail, 138″ ÷ D", `${fmtSig(rayleigh, 2)}″`, sep >= rayleigh ? D.COL.good : D.COL.bad);
    D.meter(ctx, 660, 100, 210, "light grasp vs. the eye", `${fmtInt(grasp)}×`, D.COL.sun);
    D.meter(ctx, 440, 150, 210, "separation in the eyepiece", `${fmtSig((sep * M) / 60, 2)}′`, sep * M >= 60 ? D.COL.good : D.COL.amber);
    D.meter(ctx, 660, 150, 210, "exit pupil, D ÷ M", `${fmtSig(exitPupil, 2)} mm`, D.COL.muted);
    D.wrapText(ctx, verdict, 440, 222, 430, 22, { size: 17, bold: true, color: tone === "good" ? D.COL.good : tone === "warn" ? D.COL.bad : D.COL.amber });
    D.wrapText(ctx, "Star images are computed from the wave nature of light at 550 nm. The field is drawn at the size it would appear in the eyepiece, enlarged about ten times for the screen.", 440, 290, 430, 16, { size: 11, color: D.COL.muted });
  };

  return (
    <>
      <SimCanvas width={900} height={420} draw={draw} label="The view through a telescope eyepiece of two close stars drawn as diffraction patterns, with the telescope's magnification, resolution and light grasp" />
      <Controls>
        <Slider label="Aperture D" min={30} max={400} step={5} value={D_mm} onChange={setD} fmt={(x) => `${x} mm`} />
        <Slider label="Telescope focal length F" min={400} max={2400} step={50} value={F_mm} onChange={setF} fmt={(x) => `${fmtInt(x)} mm`} />
        <PickSlider label="Eyepiece focal length f" values={EYEPIECES} index={eIdx} onChange={setEIdx} fmt={(x) => `${x} mm`} />
        <Slider label="Separation of the two stars" min={0.3} max={6} step={0.1} value={sep} onChange={setSep} fmt={(x) => `${x.toFixed(1)}″`} />
        <Segmented label="Seeing" options={SEEING} value={seeing} onChange={setSeeing} />
      </Controls>
      <Readouts>
        <Readout label="Verdict" value={verdict} tone={tone} />
        <Readout label="Magnification" value={`${fmtSig(M, 3)}×`} />
        <Readout label="Resolution limit" value={`${fmtSig(rayleigh, 2)}″`} />
        <Readout label="Light grasp vs. the eye" value={`${fmtInt(grasp)}×`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.3 — Quadrant practice: sight the pole star (or the empty south
 * celestial pole) and read a protractor-and-thread quadrant.
 * ===================================================================== */

type Vec = [number, number, number];

/** Equatorial (hour angle, declination) → local (east, north, up). */
function toLocal(Hh: number, dec: number, lat: number): Vec {
  const h = Hh * DEG;
  const d = dec * DEG;
  const p = lat * DEG;
  return [
    -Math.cos(d) * Math.sin(h),
    Math.cos(p) * Math.sin(d) - Math.sin(p) * Math.cos(d) * Math.cos(h),
    Math.sin(p) * Math.sin(d) + Math.cos(p) * Math.cos(d) * Math.cos(h),
  ];
}

interface QStar {
  ra: number;
  dec: number;
  m: number; // 0 bright … 1 faint
  name?: string;
  below?: boolean; // label under the star
}

const NORTH_STARS: QStar[] = [
  { ra: 37.95, dec: 89.26, m: 0.25, name: "Polaris" },
  { ra: 165.93, dec: 61.75, m: 0.15, name: "Dubhe" },
  { ra: 165.46, dec: 56.38, m: 0.25, name: "Merak", below: true },
  { ra: 178.46, dec: 53.69, m: 0.3 },
  { ra: 183.86, dec: 57.03, m: 0.45 },
  { ra: 193.51, dec: 55.96, m: 0.2 },
  { ra: 200.98, dec: 54.93, m: 0.25 },
  { ra: 206.89, dec: 49.31, m: 0.25 },
  { ra: 2.29, dec: 59.15, m: 0.3 },
  { ra: 10.13, dec: 56.54, m: 0.3, name: "Cassiopeia" },
  { ra: 14.18, dec: 60.72, m: 0.3 },
  { ra: 21.45, dec: 60.24, m: 0.35 },
  { ra: 28.6, dec: 63.67, m: 0.4 },
];
const NORTH_LINES: Array<[number, number]> = [[1, 2], [2, 3], [3, 4], [4, 1], [4, 5], [5, 6], [6, 7], [8, 9], [9, 10], [10, 11], [11, 12]];

const SOUTH_STARS: QStar[] = [
  { ra: 186.65, dec: -63.1, m: 0.15, name: "Acrux" },
  { ra: 187.79, dec: -57.11, m: 0.2, name: "Gacrux" },
  { ra: 191.93, dec: -59.69, m: 0.15 },
  { ra: 183.79, dec: -58.75, m: 0.35 },
  { ra: 219.9, dec: -60.83, m: 0.05, name: "Alpha Centauri" },
  { ra: 210.96, dec: -60.37, m: 0.1, name: "Beta Centauri" },
  { ra: 24.43, dec: -57.24, m: 0.1, name: "Achernar" },
];
const SOUTH_LINES: Array<[number, number]> = [[0, 1], [2, 3]];

const SKY_BG: QStar[] = (() => {
  const r = rng(7);
  const out: QStar[] = [];
  for (let i = 0; i < 260; i++) out.push({ ra: r() * 360, dec: Math.asin(2 * r() - 1) / DEG, m: 0.5 + 0.5 * r() });
  return out;
})();

const SITES = [
  { value: "hamburg", label: "Hamburg", lat: 53.6 },
  { value: "munich", label: "Munich", lat: 48.1 },
  { value: "sydney", label: "Sydney", lat: -33.9 },
  { value: "mystery", label: "mystery site", lat: 0 },
];

/** Fixed sidereal times that put the Dipper and the Cross beside, not over, their poles. */
const LST_NORTH = 95;
const LST_SOUTH = 150;

function mysteryLatitude(seed: number): number {
  const r = rng(seed)();
  // between 15° and 65°, north or south
  const mag = 15 + r * 50;
  return Math.round((seed % 2 ? mag : -Math.min(mag, 55)) * 10) / 10;
}

export function QuadrantLab() {
  const tl = useTl();
  const compass = useCompass();
  const [site, setSite] = useState("hamburg");
  const [seed, setSeed] = useState(3);
  const [reveal, setReveal] = useState(false);
  const [tilt, setTilt] = useState(30);
  const dragging = useRef(false);

  const lat = site === "mystery" ? mysteryLatitude(seed) : (SITES.find((s) => s.value === site)?.lat ?? 50);
  const north = lat >= 0;
  // the target: Polaris itself, or the south celestial pole
  const LST = north ? LST_NORTH : LST_SOUTH;
  const tv = north ? toLocal(LST - 37.95, 89.26, lat) : toLocal(0, -90, lat);
  const targetAlt = Math.asin(clamp(tv[2], -1, 1)) / DEG;
  const reading = 90 - tilt;
  const onTarget = Math.abs(tilt - targetAlt) < 0.4;

  const HY = 400; // horizon
  const K = 4.6; // px per degree
  const CX = 310;
  const proj = (v: Vec): [number, number] | null => {
    const alt = Math.asin(clamp(v[2], -1, 1)) / DEG;
    if (alt < -2) return null;
    // azimuth measured from the pole's direction, east to the right when facing north
    const az = Math.atan2(v[0], north ? v[1] : -v[1]) / DEG;
    const dx = (north ? az : -az) * Math.cos(alt * DEG);
    return [CX + dx * K, HY - alt * K];
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    /* ---- the sky towards the pole ---- */
    const g = ctx.createLinearGradient(0, 0, 0, HY);
    g.addColorStop(0, D.COL.space);
    g.addColorStop(1, D.COL.night);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 620, HY);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, 620, HY);
    ctx.clip();
    for (const s of SKY_BG) {
      const p = proj(toLocal(LST - s.ra, s.dec, lat));
      if (p) D.dot(ctx, p[0], p[1], 1.6 - s.m, `rgba(243,246,255,${0.9 - 0.6 * s.m})`);
    }
    const stars = north ? NORTH_STARS : SOUTH_STARS;
    const pos = stars.map((s) => proj(toLocal(LST - s.ra, s.dec, lat)));
    ctx.strokeStyle = "rgba(76,201,240,0.4)";
    ctx.lineWidth = 1;
    for (const [a, b] of north ? NORTH_LINES : SOUTH_LINES) {
      const pa = pos[a];
      const pb = pos[b];
      if (!pa || !pb) continue;
      ctx.beginPath();
      ctx.moveTo(pa[0], pa[1]);
      ctx.lineTo(pb[0], pb[1]);
      ctx.stroke();
    }
    stars.forEach((s, i) => {
      const p = pos[i];
      if (!p) return;
      D.dot(ctx, p[0], p[1], 3.4 - 2.4 * s.m, D.COL.star);
      if (s.name) D.label(ctx, s.name, p[0] + 7, p[1] + (s.below ? 10 : -9), { size: 10, color: D.COL.sky, align: "left" });
    });
    // guide lines
    const pole = proj(toLocal(0, north ? 90 : -90, lat));
    if (north) {
      const [merak, dubhe, polaris] = [pos[2], pos[1], pos[0]];
      if (merak && dubhe && polaris) D.dashed(ctx, [merak, [polaris[0], polaris[1]]], "rgba(246,178,107,0.6)", 1.2);
    } else if (pole) {
      const [acrux, gacrux, aCen, bCen] = [pos[0], pos[1], pos[4], pos[5]];
      if (acrux && gacrux) D.dashed(ctx, [gacrux, pole], "rgba(246,178,107,0.6)", 1.2);
      if (aCen && bCen) {
        const mx = (aCen[0] + bCen[0]) / 2;
        const my = (aCen[1] + bCen[1]) / 2;
        D.dashed(ctx, [[mx, my], pole], "rgba(246,178,107,0.6)", 1.2);
      }
      ctx.strokeStyle = D.COL.amber;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(pole[0] - 6, pole[1]);
      ctx.lineTo(pole[0] + 6, pole[1]);
      ctx.moveTo(pole[0], pole[1] - 6);
      ctx.lineTo(pole[0], pole[1] + 6);
      ctx.stroke();
      D.label(ctx, "south celestial pole (no bright star)", pole[0] + 10, pole[1] + 14, { size: 10, color: D.COL.amber, align: "left", maxW: 260 });
    }
    // the sight ring at the chosen tilt, in the target's direction
    const tp = proj(tv);
    const sxp = tp ? tp[0] : CX;
    const syp = HY - tilt * K;
    D.ring(ctx, sxp, syp, 11, onTarget ? D.COL.good : D.COL.accent, 2);
    D.wire(ctx, [[sxp - 18, syp], [sxp - 12, syp]], onTarget ? D.COL.good : D.COL.accent, 2);
    D.wire(ctx, [[sxp + 12, syp], [sxp + 18, syp]], onTarget ? D.COL.good : D.COL.accent, 2);
    ctx.restore();

    // ground and compass
    ctx.fillStyle = D.COL.ground;
    ctx.fillRect(0, HY, 620, 440 - HY);
    D.wire(ctx, [[0, HY], [620, HY]], "#4b5d3f", 2);
    D.label(ctx, compass(north ? "N" : "S"), CX, HY + 18, { size: 14, bold: true, color: D.COL.amber });
    D.label(ctx, compass(north ? "E" : "W"), CX + 90 * K * 0.66, HY + 18, { size: 13, bold: true, color: D.COL.amber });
    D.label(ctx, compass(north ? "W" : "E"), CX - 90 * K * 0.66, HY + 18, { size: 13, bold: true, color: D.COL.amber });
    for (const a of [10, 20, 30, 40, 50, 60, 70, 80]) {
      D.wire(ctx, [[6, HY - a * K], [14, HY - a * K]], D.COL.muted, 1);
      D.label(ctx, `${a}°`, 18, HY - a * K, { size: 9, color: D.COL.muted, align: "left", mono: true });
    }

    /* ---- the quadrant ---- */
    D.panel(ctx, 630, 10, 260, 420);
    D.label(ctx, "your quadrant", 760, 28, { size: 12, bold: true, color: D.COL.accent });
    const qx = 760;
    const qy = 130;
    const R = 100;
    const t = tilt * DEG; // the straw points up-left by the tilt
    const ux = -Math.cos(t); // along the straw, towards the sky
    const uy = -Math.sin(t);
    // protractor: a half-disc hanging below the straw
    ctx.fillStyle = "rgba(221,230,240,0.08)";
    ctx.beginPath();
    ctx.arc(qx, qy, R, Math.atan2(uy, ux) - Math.PI, Math.atan2(uy, ux));
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(221,230,240,0.6)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // scale: 0 at the eye end of the straw, 180 at the sky end, so a level
    // straw leaves the thread on 90 and a raised one reads 90° − altitude
    const base = Math.atan2(uy, ux);
    for (let d = 0; d <= 180; d += 5) {
      const a = base - Math.PI + d * DEG; // sweeping through the lower side
      const r1 = d % 10 === 0 ? R - 12 : R - 6;
      D.wire(ctx, [[qx + Math.cos(a) * r1, qy + Math.sin(a) * r1], [qx + Math.cos(a) * R, qy + Math.sin(a) * R]], "rgba(221,230,240,0.6)", 1);
      if (d % 30 === 0) D.label(ctx, `${d}`, qx + Math.cos(a) * (R - 22), qy + Math.sin(a) * (R - 22), { size: 9, color: D.COL.text, mono: true });
    }
    // straw
    D.wire(ctx, [[qx - ux * R * 1.15, qy - uy * R * 1.15], [qx + ux * R * 1.15, qy + uy * R * 1.15]], "#e6c98a", 5);
    D.label(ctx, "to the sky", qx + ux * R * 1.05, qy + uy * R * 1.05 - 16, { size: 9, color: D.COL.muted });
    D.label(ctx, "eye", qx - ux * R * 1.2 + 4, qy - uy * R * 1.2 + 12, { size: 9, color: D.COL.muted, align: "left" });
    // thread and weight, always straight down
    D.wire(ctx, [[qx, qy], [qx, qy + R + 26]], D.COL.accent, 1.5);
    D.dot(ctx, qx, qy + R + 30, 6, "#9aa3ad");
    D.label(ctx, `${tl("thread reads")} ${reading.toFixed(1)}°`, 760, 300, { size: 13, bold: true, color: D.COL.accent, mono: true, maxW: 240 });
    D.label(ctx, `90° − ${reading.toFixed(1)}° = ${tilt.toFixed(1)}°`, 760, 324, { size: 13, color: D.COL.text, mono: true });
    D.wrapText(ctx, onTarget ? "The target is in the straw. That altitude is your latitude." : "Tilt the straw until the target sits in the sight ring.", 645, 356, 230, 16, { size: 11, color: onTarget ? D.COL.good : D.COL.muted });
  };

  const fromPointer = (p: { x: number; y: number }) => {
    if (p.x > 620) return;
    setTilt(Math.round(clamp((HY - p.y) / K, 0, 90) * 10) / 10);
  };

  const estimate = onTarget ? `${tilt.toFixed(1)}° ${north ? "N" : "S"}` : "—";

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onPointerDown={(p) => {
          dragging.current = true;
          fromPointer(p);
        }}
        onPointerMove={(p) => {
          if (dragging.current) fromPointer(p);
        }}
        onPointerUp={() => (dragging.current = false)}
        label="The night sky facing the visible celestial pole with guide stars, a sight ring you raise to the target, and a protractor quadrant with a hanging thread"
      />
      <Controls>
        <Segmented
          label="Site"
          options={SITES.map((s) => ({ value: s.value, label: s.label }))}
          value={site}
          onChange={(v) => {
            setSite(v);
            setReveal(false);
          }}
        />
        <Slider label="Straw tilt" min={0} max={90} step={0.1} value={tilt} onChange={setTilt} fmt={(x) => `${x.toFixed(1)}°`} />
        {site === "mystery" ? (
          <div className="ctl-row">
            <label>{tl("Mystery site")}</label>
            <div className="seg">
              <button
                type="button"
                className="seg-btn"
                onClick={() => {
                  setSeed(seed + 1);
                  setReveal(false);
                }}
              >
                {tl("🎲 New site")}
              </button>
            </div>
          </div>
        ) : null}
        <Toggle label="Show the true latitude" value={reveal} onChange={setReveal} />
      </Controls>
      <Readouts>
        <Readout label="Thread reads" value={`${reading.toFixed(1)}°`} tone="amber" />
        <Readout label="Altitude, 90° − reading" value={`${tilt.toFixed(1)}°`} />
        <Readout label="In the sight?" value={onTarget ? "yes" : "not yet"} tone={onTarget ? "good" : undefined} />
        <Readout label="Your latitude, measured" value={estimate} tone={onTarget ? "good" : undefined} />
        <Readout label="True latitude" value={reveal ? `${Math.abs(lat).toFixed(1)}° ${north ? "N" : "S"}` : "hidden"} />
      </Readouts>
    </>
  );
}

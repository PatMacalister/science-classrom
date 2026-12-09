"use client";

import { useRef, useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Controls, Readout, Readouts, Select, Slider, useTl } from "@/orbit/components/controls";
import { clamp, fmtInt, fmtSci, fmtSig, rng } from "@/orbit/lib/sim/helpers";
import * as D from "@/orbit/lib/sim/draw";
import { starRGB } from "./color";

/* =====================================================================
 * Lab 4.1 — The parallax wobble: Earth's orbit from above, the view
 * towards a nearby star against a fixed background, and the star's
 * apparent magnitude from the inverse-square law.
 * ===================================================================== */

const FIELD: Array<[number, number, number]> = (() => {
  const r = rng(21);
  const out: Array<[number, number, number]> = [];
  for (let i = 0; i < 70; i++) out.push([r(), r(), r()]);
  return out;
})();

const PX_PER_ARCSEC = 80;
const BETA = 50; // the star's ecliptic latitude, degrees

export function ParallaxLab() {
  const tl = useTl();
  const [d, setD] = useState(1.3);
  const [M, setM] = useState(4.83);
  const [playing, setPlaying] = useState(true);
  const yearAngle = useRef(0);

  const p = 1 / d;
  const m = M + 5 * Math.log10(d / 10);
  const ly = d * 3.2616;

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    if (playing) yearAngle.current = (yearAngle.current + (dt * 2 * Math.PI) / 8) % (2 * Math.PI);
    const th = yearAngle.current;
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);

    /* ---- left: the orbit from above ---- */
    D.panel(ctx, 10, 10, 430, 420);
    D.label(ctx, "Earth's orbit from above (star distance not to scale)", 22, 26, { size: 10, color: D.COL.muted, align: "left", maxW: 400 });
    const sx = 225;
    const sy = 280;
    const orb = 100;
    D.ring(ctx, sx, sy, orb, "#2b3a55", 1.5);
    D.glow(ctx, sx, sy, 30, D.COL.sun, 0.7);
    D.dot(ctx, sx, sy, 10, D.COL.sun);
    const ex = sx + orb * Math.cos(th);
    const ey = sy + orb * Math.sin(th) * 0.95;
    const nx = sx;
    const ny = 70;
    // lines of sight to the near star and on to the background
    const far = (x: number, y: number): [number, number] => {
      const k = (ny - 40 - y) / (ny - y);
      return [x + (nx - x) * k, 40];
    };
    D.dashed(ctx, [[ex, ey], far(ex, ey)], "rgba(232,121,249,0.6)", 1.2);
    D.label(ctx, "background stars, much farther", sx, 44, { size: 9, color: D.COL.muted });
    for (let i = 0; i < 12; i++) D.dot(ctx, 40 + i * 33, 34 + (i % 3) * 3, 1.3, D.COL.star);
    D.glow(ctx, nx, ny, 14, D.COL.accent, 0.6);
    D.dot(ctx, nx, ny, 4, D.COL.accent);
    D.label(ctx, "nearby star", nx + 10, ny, { size: 10, color: D.COL.accent, align: "left" });
    D.dot(ctx, ex, ey, 6, D.COL.earth);
    D.label(ctx, "Earth", ex + 10, ey + 12, { size: 10, color: D.COL.earth, align: "left" });
    D.label(ctx, "1 AU", sx + orb / 2, sy - 8, { size: 9, color: D.COL.muted });
    D.wire(ctx, [[sx, sy], [sx + orb, sy]], "rgba(143,160,179,0.5)", 1);

    /* ---- right: the view towards the star ---- */
    const fx = 450;
    const fy = 10;
    const fw = 440;
    const fh = 300;
    D.panel(ctx, fx, fy, fw, fh, "#03050a");
    D.label(ctx, "through the telescope, towards the star", fx + 12, fy + 16, { size: 10, color: D.COL.muted, align: "left", maxW: 400 });
    for (const [a, b, c] of FIELD) D.dot(ctx, fx + 10 + a * (fw - 20), fy + 28 + b * (fh - 38), 0.6 + c * 1.2, `rgba(243,246,255,${0.4 + 0.5 * c})`);
    const cx = fx + fw / 2;
    const cy = fy + fh / 2 + 6;
    const ax = p * PX_PER_ARCSEC;
    const ay = ax * Math.sin(BETA * (Math.PI / 180));
    ctx.save();
    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = "rgba(232,121,249,0.5)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(cx, cy, Math.max(ax, 0.5), Math.max(ay, 0.5), 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    const px = cx - ax * Math.sin(th);
    const py = cy + ay * Math.cos(th);
    const size = clamp(4.5 - 0.35 * m, 1.2, 7);
    D.glow(ctx, px, py, size * 3, "#fff3e0", 0.5);
    D.dot(ctx, px, py, size, "#fff3e0");
    D.wire(ctx, [[fx + 20, fy + fh - 18], [fx + 20 + PX_PER_ARCSEC, fy + fh - 18]], D.COL.amber, 2);
    D.label(ctx, "1″", fx + 20 + PX_PER_ARCSEC / 2, fy + fh - 28, { size: 10, color: D.COL.amber });

    /* ---- meters ---- */
    D.meter(ctx, 450, 322, 215, "parallax angle p", p >= 0.01 ? `${fmtSig(p, 3)}″` : `${fmtSig(p * 1000, 3)} ${tl("milliarcsec")}`, D.COL.accent);
    D.meter(ctx, 675, 322, 215, "distance d = 1 ÷ p", `${fmtSig(d, 3)} pc`, D.COL.accent);
    D.meter(ctx, 450, 372, 215, "apparent magnitude m", `${m >= 0 ? "+" : "−"}${Math.abs(m).toFixed(2)}`, m <= 6 ? D.COL.good : D.COL.muted);
    D.meter(ctx, 675, 372, 215, "light reaching us vs. at 10 pc", `${fmtSig((10 / d) ** 2, 3)}×`, D.COL.sun);
  };

  return (
    <>
      <SimCanvas width={900} height={440} draw={draw} label="Earth orbiting the Sun seen from above with a nearby star, and the telescope view of that star tracing a small parallax ellipse against distant background stars" />
      <Controls>
        <Slider label="Distance" min={Math.log(1.3)} max={Math.log(1000)} step={0.005} value={Math.log(d)} onChange={(v) => setD(Math.round(Math.exp(v) * 100) / 100)} fmt={() => `${fmtSig(d, 3)} pc`} />
        <Slider label="Absolute magnitude M" min={-8} max={16} step={0.01} value={M} onChange={setM} fmt={(v) => `${v >= 0 ? "+" : "−"}${Math.abs(v).toFixed(2)}`} />
        <div className="ctl-row">
          <label>{tl("Earth's orbit")}</label>
          <div className="seg">
            <button type="button" className={`seg-btn${playing ? " active" : ""}`} onClick={() => setPlaying(!playing)}>
              {tl(playing ? "⏸ Pause" : "▶ Play")}
            </button>
          </div>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Parallax" value={`${fmtSig(p, 3)}″`} tone="amber" />
        <Readout label="Distance in light-years" value={`${fmtSig(ly, 3)} ${tl("ly")}`} />
        <Readout label="Apparent magnitude" value={`${m >= 0 ? "+" : "−"}${Math.abs(m).toFixed(2)}`} />
        <Readout label="Naked eye, dark sky (m ≤ 6)?" value={m <= 6 ? "visible" : "too faint"} tone={m <= 6 ? "good" : "warn"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.2 — Place the stars: a Hertzsprung–Russell diagram with real
 * stars, the main sequence, lines of equal radius and a star you set by
 * temperature and radius.
 * ===================================================================== */

interface NamedStar {
  value: string;
  label: string;
  T: number;
  R: number;
  low?: boolean; // label below the dot
}

const KNOWN: NamedStar[] = [
  { value: "sun", label: "Sun", T: 5772, R: 1 },
  { value: "sirius-a", label: "Sirius A", T: 9940, R: 1.71, low: true },
  { value: "sirius-b", label: "Sirius B", T: 25000, R: 0.0084 },
  { value: "proxima", label: "Proxima Centauri", T: 3042, R: 0.154 },
  { value: "vega", label: "Vega", T: 9600, R: 2.36 },
  { value: "betelgeuse", label: "Betelgeuse", T: 3600, R: 760 },
  { value: "rigel", label: "Rigel", T: 12100, R: 79 },
  { value: "arcturus", label: "Arcturus", T: 4290, R: 25.4, low: true },
  { value: "aldebaran", label: "Aldebaran", T: 3900, R: 45 },
  { value: "antares", label: "Antares", T: 3570, R: 680, low: true },
  { value: "deneb", label: "Deneb", T: 8525, R: 203 },
  { value: "polaris", label: "Polaris", T: 6000, R: 37.5 },
];

/** Main sequence (T in K, L in L☉), cool to hot. */
const MS: Array<[number, number]> = [
  [2700, 0.0006], [3000, 0.004], [3850, 0.07], [4400, 0.16], [5270, 0.45], [5772, 1], [6540, 3], [9600, 40], [15700, 800], [31000, 50000], [40000, 300000],
];

function msLum(T: number): number {
  const lt = Math.log10(T);
  for (let i = 0; i < MS.length - 1; i++) {
    const a = Math.log10(MS[i][0]);
    const b = Math.log10(MS[i + 1][0]);
    if (lt <= b || i === MS.length - 2) {
      const f = (lt - a) / (b - a);
      return 10 ** (Math.log10(MS[i][1]) + f * (Math.log10(MS[i + 1][1]) - Math.log10(MS[i][1])));
    }
  }
  return 1;
}

const lumOf = (T: number, R: number) => R * R * (T / 5772) ** 4;

function groupOf(T: number, R: number): string {
  const L = lumOf(T, R);
  const ratio = Math.log10(L / msLum(T));
  if (R < 0.05 && ratio < -1) return "white dwarf";
  if (Math.abs(ratio) < 0.6) return "main-sequence star";
  if (ratio < 0) return "below the main sequence";
  if (R >= 100) return "supergiant";
  if (R >= 5) return "giant";
  return "a little above the main sequence (subgiant)";
}

const LT0 = Math.log10(40000);
const LT1 = Math.log10(2400);
const LL0 = -5;
const LL1 = 6.5;

export function HRLab() {
  const [T, setT] = useState(5772);
  const [R, setR] = useState(1);
  const dragging = useRef(false);

  const L = lumOf(T, R);
  const group = groupOf(T, R);
  const named = KNOWN.find((k) => k.T === T && k.R === R)?.value ?? "";

  const gx = 70;
  const gy = 20;
  const gw = 520;
  const gh = 380;
  const xOf = (t: number) => gx + ((LT0 - Math.log10(t)) / (LT0 - LT1)) * gw;
  const yOf = (l: number) => gy + gh - ((Math.log10(l) - LL0) / (LL1 - LL0)) * gh;

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.axes(ctx, gx, gy, gw, gh);
    ctx.save();
    ctx.beginPath();
    ctx.rect(gx, gy, gw, gh);
    ctx.clip();
    // lines of equal radius
    for (const r of [0.001, 0.01, 0.1, 1, 10, 100, 1000]) {
      const a: [number, number] = [xOf(40000), yOf(lumOf(40000, r))];
      const b: [number, number] = [xOf(2400), yOf(lumOf(2400, r))];
      D.dashed(ctx, [a, b], "rgba(143,160,179,0.28)", 1, [3, 5]);
      const lx = clamp(xOf(2400) - 6, gx, gx + gw);
      const yy = yOf(lumOf(2400, r));
      if (yy > gy + 8 && yy < gy + gh - 8) D.label(ctx, `${r} R☉`, lx, yy - 8, { size: 9, color: D.COL.muted, align: "right" });
    }
    // main sequence band
    const band = MS.map(([t, l]) => [xOf(t), yOf(l)] as [number, number]);
    D.wire(ctx, band, "rgba(232,121,249,0.18)", 26);
    D.label(ctx, "main sequence", xOf(14000), yOf(msLum(14000)) + 28, { size: 11, color: D.COL.accent });
    D.label(ctx, "giants", xOf(4300), yOf(150), { size: 11, color: D.COL.amber });
    D.label(ctx, "supergiants", xOf(6000), yOf(300000), { size: 11, color: D.COL.amber });
    D.label(ctx, "white dwarfs", xOf(14000), yOf(0.0004), { size: 11, color: D.COL.sky });
    // known stars
    for (const k of KNOWN) {
      const x = xOf(k.T);
      const y = yOf(lumOf(k.T, k.R));
      D.dot(ctx, x, y, 4, starRGB(k.T));
      D.label(ctx, k.label, x + 7, y + (k.low ? 9 : -8), { size: 9, color: D.COL.text, align: "left" });
    }
    // your star
    const ux = xOf(T);
    const uy = yOf(L);
    D.glow(ctx, ux, uy, 18, D.COL.accent, 0.7);
    D.ring(ctx, ux, uy, 9, D.COL.accent, 2.5);
    ctx.restore();
    for (const t of [30000, 10000, 6000, 4000, 3000]) D.label(ctx, fmtInt(t), xOf(t), gy + gh + 12, { size: 9, color: D.COL.muted, mono: true });
    D.label(ctx, "← hotter · surface temperature (K) · cooler →", gx + gw / 2, gy + gh + 28, { size: 10, color: D.COL.muted, maxW: gw });
    for (let e = -4; e <= 6; e += 2) D.label(ctx, e === 0 ? "1" : `10${e < 0 ? "⁻" : ""}${"⁰¹²³⁴⁵⁶⁷⁸⁹"[Math.abs(e)]}`, gx - 8, yOf(10 ** e), { size: 9, color: D.COL.muted, align: "right", mono: true });
    D.label(ctx, "L (L☉)", gx - 8, gy - 4, { size: 9, color: D.COL.muted, align: "right" });

    /* ---- size comparison ---- */
    D.panel(ctx, 610, 10, 280, 420);
    D.label(ctx, "your star and the Sun, to scale", 750, 28, { size: 11, color: D.COL.muted, maxW: 260 });
    const k = 60 / Math.max(R, 1);
    const rs = Math.max(1, k);
    const ry = Math.max(1, k * R);
    const cy = 170;
    const starX = 630 + ry;
    const sunX = starX + ry + 18 + rs;
    D.glow(ctx, starX, cy, Math.max(8, ry * 1.25), starRGB(T), 0.45);
    D.dot(ctx, starX, cy, ry, starRGB(T));
    D.label(ctx, "your star", starX, cy + Math.max(ry, 10) + 16, { size: 10, color: D.COL.accent });
    D.dot(ctx, sunX, cy, rs, starRGB(5772));
    D.label(ctx, "Sun", sunX, cy + Math.max(rs, 10) + 16, { size: 10, color: D.COL.text });
    D.meter(ctx, 625, 320, 250, "luminosity L = R² (T ÷ 5,772 K)⁴", `${L >= 0.01 && L < 1e5 ? fmtSig(L, 3) : fmtSci(L, 2)} L☉`, D.COL.accent);
    D.wrapText(ctx, group, 625, 384, 250, 18, { size: 14, bold: true, color: D.COL.amber });
  };

  const fromPointer = (p: { x: number; y: number }) => {
    if (p.x < gx || p.x > gx + gw || p.y < gy || p.y > gy + gh) return;
    const t = 10 ** (LT0 - ((p.x - gx) / gw) * (LT0 - LT1));
    const l = 10 ** (LL0 + ((gy + gh - p.y) / gh) * (LL1 - LL0));
    const r = Math.sqrt(l) / (t / 5772) ** 2;
    setT(Math.round(t / 10) * 10);
    setR(Number(clamp(r, 0.005, 1500).toPrecision(3)));
  };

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
        label="A Hertzsprung–Russell diagram of luminosity against temperature with named stars, the main sequence and lines of equal radius, plus your star compared in size with the Sun"
      />
      <Controls>
        <Select
          label="Load a star"
          options={[{ value: "", label: "— your own —" }, ...KNOWN.map((k) => ({ value: k.value, label: k.label }))]}
          value={named}
          onChange={(v) => {
            const k = KNOWN.find((s) => s.value === v);
            if (k) {
              setT(k.T);
              setR(k.R);
            }
          }}
        />
        <Slider label="Surface temperature" min={Math.log(2400)} max={Math.log(40000)} step={0.002} value={Math.log(T)} onChange={(v) => setT(Math.round(Math.exp(v) / 10) * 10)} fmt={() => `${fmtInt(T)} K`} />
        <Slider label="Radius" min={Math.log(0.005)} max={Math.log(1500)} step={0.005} value={Math.log(R)} onChange={(v) => setR(Number(Math.exp(v).toPrecision(3)))} fmt={() => `${fmtSig(R, 3)} R☉`} />
      </Controls>
      <Readouts>
        <Readout label="Luminosity" value={`${L >= 0.01 && L < 1e5 ? fmtSig(L, 3) : fmtSci(L, 2)} L☉`} tone="amber" />
        <Readout label="Group" value={group} tone="good" />
        <Readout label="Main-sequence luminosity at this temperature" value={`${fmtSig(msLum(T), 2)} L☉`} />
        <Readout label="Colour" value={T > 25000 ? "blue" : T > 10000 ? "blue-white" : T > 7500 ? "white" : T > 6000 ? "yellow-white" : T > 5000 ? "yellow" : T > 3700 ? "orange" : "red"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.3 — A star's life on fast-forward: main-sequence lifetime and a
 * simplified evolutionary track by mass.
 * ===================================================================== */

const UNIVERSE_GYR = 13.8;

function msLifeGyr(M: number): number {
  // the textbook M^−2.5 law, flattened above 10 M☉ as real massive stars are
  return M <= 10 ? 10 * M ** -2.5 : 10 * 10 ** -2.5 * (M / 10) ** -1.3;
}
function msLumOfMass(M: number): number {
  if (M < 0.43) return 0.23 * M ** 2.3;
  if (M <= 20) return M ** 3.5;
  return 20 ** 3.5 * (M / 20) ** 2;
}
const msTempOfMass = (M: number) => clamp(5772 * M ** 0.505, 2700, 45000);

type TrackPt = [number, number, number, string]; // logT, logL, life fraction, stage

function trackOf(M: number): TrackPt[] {
  const lt = Math.log10(msTempOfMass(M));
  const ll = Math.log10(msLumOfMass(M));
  if (M < 0.5) return [[lt, ll, 0, "main sequence"], [lt + 0.02, ll + 0.15, 1, "main sequence"]];
  if (M < 8)
    return [
      [lt, ll, 0, "main sequence"],
      [lt - 0.02, ll + 0.25, 0.89, "main sequence"],
      [3.7, ll + 0.35, 0.93, "subgiant"],
      [3.56, Math.min(ll + 3.3, 4), 0.975, "red giant"],
      [3.72, ll + 1.7, 0.985, "helium burning in the core"],
      [3.5, Math.max(ll + 3.5, 3.6), 0.997, "giant again, shedding its envelope"],
      [5.0, Math.max(ll + 3.4, 3.5), 0.999, "planetary nebula around a hot core"],
      [4.6, -1, 1, "white dwarf, cooling"],
    ];
  return [
    [lt, ll, 0, "main sequence"],
    [lt - 0.06, ll + 0.12, 0.9, "main sequence"],
    [3.9, ll + 0.22, 0.95, "blue → red supergiant"],
    [3.55, ll + 0.28, 0.998, "red supergiant"],
    [3.55, ll + 0.28, 1, "supernova"],
  ];
}

function onTrack(tr: TrackPt[], f: number): { lt: number; ll: number; stage: string } {
  for (let i = 0; i < tr.length - 1; i++) {
    const [a, b] = [tr[i], tr[i + 1]];
    if (f <= b[2]) {
      const g = (f - a[2]) / (b[2] - a[2] || 1);
      return { lt: a[0] + g * (b[0] - a[0]), ll: a[1] + g * (b[1] - a[1]), stage: g < 0.5 ? a[3] : b[3] };
    }
  }
  const z = tr[tr.length - 1];
  return { lt: z[0], ll: z[1], stage: z[3] };
}

function fmtYears(gyr: number): string {
  if (gyr >= 1000) return `${fmtSig(gyr / 1000, 3)} trillion years`;
  if (gyr >= 1) return `${fmtSig(gyr, 3)} billion years`;
  return `${fmtSig(gyr * 1000, 3)} million years`;
}

export function StellarLifeLab() {
  const tl = useTl();
  const [M, setM] = useState(1);
  const [age, setAge] = useState(0.5);

  const tMS = msLifeGyr(M);
  const tTot = M < 0.5 ? tMS : tMS * 1.12;
  const track = trackOf(M);
  const fNow = age;
  const here = onTrack(track, fNow);
  const fate = M < 0.5 ? "a white dwarf, but not for trillions of years" : M < 8 ? "planetary nebula and white dwarf" : M < 25 ? "supernova, leaving a neutron star" : "supernova or direct collapse, leaving a black hole";
  const ageGyr = fNow * tTot;
  const yearsWord = (s: string) => s.replace(/ (trillion|billion|million) years$/, (_m, w: string) => ` ${tl(`${w} years`)}`);

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);

    /* ---- the track on an H–R diagram ---- */
    const gx = 60;
    const gy = 30;
    const gw = 400;
    const gh = 340;
    const lt0 = 5.1;
    const lt1 = 3.4;
    const ll0 = -4;
    const ll1 = 6.5;
    const X = (lt: number) => gx + ((lt0 - lt) / (lt0 - lt1)) * gw;
    const Y = (ll: number) => gy + gh - ((ll - ll0) / (ll1 - ll0)) * gh;
    D.axes(ctx, gx, gy, gw, gh);
    D.label(ctx, "path on the H–R diagram", gx, gy - 14, { size: 11, color: D.COL.muted, align: "left", maxW: 300 });
    D.wire(ctx, MS.map(([t, l]) => [X(Math.log10(t)), Y(Math.log10(l))] as [number, number]), "rgba(232,121,249,0.16)", 20);
    for (const t of [50000, 20000, 10000, 5000, 3000]) D.label(ctx, fmtInt(t), X(Math.log10(t)), gy + gh + 12, { size: 9, color: D.COL.muted, mono: true });
    D.label(ctx, "← hotter · temperature (K) · cooler →", gx + gw / 2, gy + gh + 28, { size: 10, color: D.COL.muted, maxW: gw });
    for (let e = -4; e <= 6; e += 2) D.label(ctx, e === 0 ? "1" : `10${e < 0 ? "⁻" : ""}${"⁰¹²³⁴⁵⁶⁷⁸⁹"[Math.abs(e)]}`, gx - 8, Y(e), { size: 9, color: D.COL.muted, align: "right", mono: true });
    D.label(ctx, "L (L☉)", gx - 8, gy - 4, { size: 9, color: D.COL.muted, align: "right" });
    // the track so far, then the rest faint
    const pts = track.map(([a, b]) => [X(a), Y(b)] as [number, number]);
    D.wire(ctx, pts, "rgba(221,230,240,0.22)", 1.5);
    const done: Array<[number, number]> = [];
    for (const t of track) if (t[2] <= fNow) done.push([X(t[0]), Y(t[1])]);
    done.push([X(here.lt), Y(here.ll)]);
    D.wire(ctx, done, D.COL.accent, 2.5);
    const col = starRGB(10 ** here.lt);
    if (here.stage === "supernova" && fNow >= 0.999) {
      D.glow(ctx, X(here.lt), Y(here.ll), 40, "#ffffff", 0.9);
    }
    D.glow(ctx, X(here.lt), Y(here.ll), 14, col, 0.7);
    D.dot(ctx, X(here.lt), Y(here.ll), 6, col);
    D.label(ctx, here.stage, X(here.lt) + 12, Y(here.ll) - 12, { size: 11, bold: true, color: D.COL.amber, align: "left", maxW: 260 });

    /* ---- lifetime against mass ---- */
    const hx = 540;
    const hy = 30;
    const hw = 330;
    const hh = 260;
    const mx = (m: number) => hx + ((Math.log10(m) + 1) / (Math.log10(60) + 1)) * hw;
    const ty = (g: number) => hy + hh - ((Math.log10(g) + 3) / 7) * hh; // 1 Myr … 10,000 Gyr
    D.axes(ctx, hx, hy, hw, hh);
    D.label(ctx, "main-sequence lifetime", hx, hy - 14, { size: 11, color: D.COL.muted, align: "left", maxW: 300 });
    const curve: Array<[number, number]> = [];
    for (let lm = -1; lm <= Math.log10(60); lm += 0.02) curve.push([mx(10 ** lm), ty(msLifeGyr(10 ** lm))]);
    D.wire(ctx, curve, D.COL.sun, 2);
    D.dashed(ctx, [[hx, ty(UNIVERSE_GYR)], [hx + hw, ty(UNIVERSE_GYR)]], D.COL.sky, 1.2);
    D.label(ctx, "age of the universe", hx + hw - 4, ty(UNIVERSE_GYR) - 9, { size: 9, color: D.COL.sky, align: "right" });
    D.glow(ctx, mx(M), ty(tMS), 12, D.COL.accent, 0.7);
    D.dot(ctx, mx(M), ty(tMS), 5, D.COL.accent);
    for (const m of [0.1, 1, 10]) D.label(ctx, `${m}`, mx(m), hy + hh + 12, { size: 9, color: D.COL.muted, mono: true });
    D.label(ctx, "M☉", hx + hw, hy + hh + 12, { size: 9, color: D.COL.muted, align: "right" });
    for (const [g, s] of [[0.001, "1 Myr"], [1, "1 Gyr"], [1000, "1000 Gyr"]] as Array<[number, string]>) D.label(ctx, s, hx - 6, ty(g), { size: 9, color: D.COL.muted, align: "right", mono: true });

    D.meter(ctx, 540, 330, 160, "age now", yearsWord(fmtYears(ageGyr)), D.COL.accent);
    D.meter(ctx, 710, 330, 160, "luminosity now", `${fmtSig(10 ** here.ll, 2)} L☉`, D.COL.sun);
    D.barGauge(ctx, 540, 390, 330, 22, fNow, D.COL.accent, `${(fNow * 100).toFixed(1)} %`);
    D.label(ctx, "share of its life", 705, 380, { size: 9, color: D.COL.muted });
  };

  return (
    <>
      <SimCanvas width={900} height={440} draw={draw} label="A star's evolutionary path on the Hertzsprung–Russell diagram for a chosen mass, and a chart of main-sequence lifetime against mass" />
      <Controls>
        <Slider label="Mass" min={Math.log(0.1)} max={Math.log(60)} step={0.005} value={Math.log(M)} onChange={(v) => setM(Number(Math.exp(v).toPrecision(3)))} fmt={() => `${fmtSig(M, 3)} M☉`} />
        <Slider label="Point in its life" min={0} max={1} step={0.001} value={age} onChange={setAge} fmt={(v) => `${(v * 100).toFixed(1)} %`} />
      </Controls>
      <Readouts>
        <Readout label="Main-sequence lifetime" value={yearsWord(fmtYears(tMS))} tone="amber" />
        <Readout label="Main-sequence luminosity" value={`${fmtSig(msLumOfMass(M), 3)} L☉`} />
        <Readout label="Main-sequence temperature" value={`${fmtInt(msTempOfMass(M))} K`} />
        <Readout label="Stage at this point" value={here.stage} />
        <Readout label="Its end" value={fate} tone={M >= 8 ? "warn" : "good"} />
        <Readout label="Has any such star left the main sequence yet?" value={tMS < UNIVERSE_GYR ? "yes" : "no — the universe is too young"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.4 — The remnant decides: a starting mass, a death scene, and the
 * remnant compared in size with Earth or a city.
 * ===================================================================== */

const MSUN = 1.989e30;

function remnantOf(Mi: number) {
  if (Mi < 8) {
    const Mf = Math.min(1.35, 0.109 * Mi + 0.394);
    const shape = (m: number) => m ** (-1 / 3) * Math.sqrt(Math.max(0.02, 1 - (m / 1.44) ** (4 / 3)));
    const Rkm = (8800 * shape(Mf)) / shape(0.6);
    return { kind: "white dwarf" as const, Mf, Rkm };
  }
  if (Mi < 25) return { kind: "neutron star" as const, Mf: 1.3 + ((Mi - 8) / 17) * 0.7, Rkm: 12 };
  const Mf = 0.3 * Mi;
  return { kind: "black hole" as const, Mf, Rkm: 2.95 * Mf };
}

export function RemnantLab() {
  const tl = useTl();
  const [Mi, setMi] = useState(1);
  const [running, setRunning] = useState(true);
  const t = useRef(0);

  const rem = remnantOf(Mi);
  const density = rem.kind === "black hole" ? NaN : (rem.Mf * MSUN) / ((4 / 3) * Math.PI * (rem.Rkm * 1000) ** 3);
  const spoonKg = density * 5e-6;
  const spoon = !Number.isFinite(spoonKg) ? "no surface — the question has no answer" : spoonKg > 1e9 ? `${fmtSig(spoonKg / 1e12, 3)} ${tl("billion tonnes")}` : `${fmtSig(spoonKg / 1000, 3)} ${tl("tonnes")}`;
  const lost = Mi - rem.Mf;

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    if (running) t.current = Math.min(1, t.current + dt / 7);
    const f = t.current;
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);

    /* ---- the death scene ---- */
    D.panel(ctx, 10, 10, 470, 420, "#05070d");
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(10, 10, 470, 420, 8);
    ctx.clip();
    const cx = 245;
    const cy = 215;
    const heavy = Mi >= 8;
    if (!heavy) {
      // swell into a red giant, then release the envelope as a glowing shell
      if (f < 0.45) {
        const g = f / 0.45;
        const r = 14 + 90 * g;
        D.glow(ctx, cx, cy, r * 1.3, g < 0.3 ? D.COL.sun : "#ff7a45", 0.6);
        D.dot(ctx, cx, cy, r, g < 0.3 ? "#ffd98a" : "#e86a3a");
        D.label(ctx, g < 0.3 ? "main sequence ends" : "red giant", cx, 395, { size: 13, bold: true, color: D.COL.amber });
      } else {
        const g = (f - 0.45) / 0.55;
        const r = 100 + 90 * g;
        for (let k = 0; k < 3; k++) D.ring(ctx, cx, cy, r - k * 10, `rgba(${k === 1 ? "76,201,240" : "232,121,249"},${0.55 * (1 - g * 0.6)})`, 8 - k * 2);
        D.glow(ctx, cx, cy, 30, "#cfe6ff", 0.8);
        D.dot(ctx, cx, cy, 4, "#ffffff");
        D.label(ctx, "planetary nebula · white dwarf at the centre", cx, 395, { size: 12, bold: true, color: D.COL.amber, maxW: 440 });
      }
    } else if (f < 0.35) {
      const g = f / 0.35;
      const r = 20 + 110 * g;
      D.glow(ctx, cx, cy, r * 1.3, "#ff7a45", 0.6);
      D.dot(ctx, cx, cy, r, "#d9542c");
      D.dot(ctx, cx, cy, 6, "#9aa3ad");
      D.label(ctx, "red supergiant with an iron core", cx, 395, { size: 13, bold: true, color: D.COL.amber, maxW: 440 });
    } else if (f < 0.45) {
      const g = (f - 0.35) / 0.1;
      D.glow(ctx, cx, cy, 60 + 260 * g, "#ffffff", 1 - g * 0.3);
      D.label(ctx, "core collapse — supernova", cx, 395, { size: 14, bold: true, color: D.COL.text });
    } else {
      const g = (f - 0.45) / 0.55;
      const rr = rng(5);
      for (let k = 0; k < 140; k++) {
        const a = rr() * Math.PI * 2;
        const rad = (60 + 150 * g) * (0.75 + 0.25 * rr());
        D.dot(ctx, cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, 2, `rgba(255,${120 + Math.floor(rr() * 100)},80,${0.7 * (1 - g * 0.5)})`);
      }
      if (rem.kind === "neutron star") {
        const spin = f * 60;
        D.dot(ctx, cx, cy, 4, "#bfe0ff");
        for (const s of [0, Math.PI]) D.wire(ctx, [[cx, cy], [cx + Math.cos(spin + s) * 70, cy + Math.sin(spin + s) * 70]], "rgba(127,178,255,0.7)", 2);
        D.label(ctx, "supernova remnant · pulsar at the centre", cx, 395, { size: 12, bold: true, color: D.COL.amber, maxW: 440 });
      } else {
        D.ring(ctx, cx, cy, 10, "rgba(255,180,90,0.8)", 3);
        D.dot(ctx, cx, cy, 7, "#000000");
        D.label(ctx, "supernova remnant · black hole at the centre", cx, 395, { size: 12, bold: true, color: D.COL.amber, maxW: 440 });
      }
    }
    ctx.restore();
    D.label(ctx, `${tl("starting mass")} ${fmtSig(Mi, 3)} M☉`, 26, 28, { size: 11, color: D.COL.muted, align: "left", mono: true });

    /* ---- size comparison ---- */
    D.panel(ctx, 490, 10, 400, 420);
    D.label(ctx, rem.kind === "white dwarf" ? "remnant and Earth, to scale" : "remnant and a 25 km city, to scale", 690, 28, { size: 11, color: D.COL.muted, maxW: 380 });
    const px = 690;
    const py = 170;
    if (rem.kind === "white dwarf") {
      const k = 85 / Math.max(rem.Rkm, 6371);
      D.dot(ctx, px - 95, py, 6371 * k, D.COL.earth);
      D.label(ctx, "Earth", px - 95, py + 6371 * k + 14, { size: 10, color: D.COL.earth });
      D.glow(ctx, px + 95, py, rem.Rkm * k * 1.25, "#cfe6ff", 0.5);
      D.dot(ctx, px + 95, py, rem.Rkm * k, "#eef4ff");
      D.label(ctx, "white dwarf", px + 95, py + rem.Rkm * k + 14, { size: 10, color: D.COL.text });
    } else {
      const k = 150 / Math.max(25, 2 * rem.Rkm);
      const half = 12.5 * k;
      ctx.strokeStyle = "rgba(246,178,107,0.6)";
      ctx.lineWidth = 1;
      for (let i = 0; i <= 6; i++) {
        ctx.beginPath();
        ctx.moveTo(px - half + (i * 2 * half) / 6, py - half);
        ctx.lineTo(px - half + (i * 2 * half) / 6, py + half);
        ctx.moveTo(px - half, py - half + (i * 2 * half) / 6);
        ctx.lineTo(px + half, py - half + (i * 2 * half) / 6);
        ctx.stroke();
      }
      D.label(ctx, "city, 25 km", px, py + half + 14, { size: 10, color: D.COL.amber });
      if (rem.kind === "neutron star") {
        D.glow(ctx, px, py, rem.Rkm * k * 1.6, "#bfe0ff", 0.5);
        D.dot(ctx, px, py, rem.Rkm * k, "rgba(191,224,255,0.85)");
      } else {
        D.ring(ctx, px, py, rem.Rkm * k + 4, "rgba(255,180,90,0.8)", 3);
        D.dot(ctx, px, py, rem.Rkm * k, "#000000");
        D.ring(ctx, px, py, rem.Rkm * k, "#f6b26b", 1);
        D.label(ctx, "event horizon", px, py - rem.Rkm * k - 14, { size: 10, color: D.COL.amber });
      }
    }
    D.meter(ctx, 505, 320, 180, "remnant mass", `${fmtSig(rem.Mf, 3)} M☉`, D.COL.accent);
    D.meter(ctx, 695, 320, 180, rem.kind === "black hole" ? "horizon radius" : "radius", `${fmtInt(rem.Rkm)} km`, D.COL.accent);
    D.meter(ctx, 505, 370, 370, "a teaspoon (5 ml) would weigh", spoon, D.COL.sun);
  };

  return (
    <>
      <SimCanvas width={900} height={440} draw={draw} label="The death of a star of chosen mass, ending as a white dwarf, neutron star or black hole, with the remnant compared in size with Earth or a city" />
      <Controls>
        <Slider
          label="Starting mass"
          min={Math.log(0.8)}
          max={Math.log(40)}
          step={0.005}
          value={Math.log(Mi)}
          onChange={(v) => {
            setMi(Number(Math.exp(v).toPrecision(3)));
            t.current = 0;
          }}
          fmt={() => `${fmtSig(Mi, 3)} M☉`}
        />
        <div className="ctl-row">
          <label>{tl("Death scene")}</label>
          <div className="seg">
            <button type="button" className={`seg-btn${running ? " active" : ""}`} onClick={() => setRunning(!running)}>
              {tl(running ? "⏸ Pause" : "▶ Play")}
            </button>
            <button
              type="button"
              className="seg-btn"
              onClick={() => {
                t.current = 0;
                setRunning(true);
              }}
            >
              {tl("↺ Replay")}
            </button>
          </div>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Remnant" value={rem.kind} tone="amber" />
        <Readout label="Remnant mass" value={`${fmtSig(rem.Mf, 3)} M☉`} />
        <Readout label="Mass returned to space" value={`${fmtSig(lost, 3)} M☉`} tone="good" />
        <Readout label="Size" value={rem.kind === "black hole" ? `${tl("horizon")} ${fmtSig(2 * rem.Rkm, 3)} km ${tl("across")}` : `${fmtInt(2 * rem.Rkm)} km ${tl("across")}`} />
        <Readout label="A teaspoon weighs" value={spoon} />
      </Readouts>
    </>
  );
}

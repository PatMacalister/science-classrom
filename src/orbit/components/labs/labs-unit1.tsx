"use client";

import { useRef, useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Controls, Readout, Readouts, Segmented, Slider, Toggle, useTl } from "@/orbit/components/controls";
import { clamp, fmtInt, fmtSci, fmtSig } from "@/orbit/lib/sim/helpers";
import * as D from "@/orbit/lib/sim/draw";

const AU_M = 1.496e11;
const SUN_D_M = 1.3927e9;

/* =====================================================================
 * Lab 1.1 — The walkable Solar System: pick a model Sun, everything else
 * scales with it. True relative sizes, true relative distances, and a
 * light pulse crawling outward against a real-time clock.
 * ===================================================================== */

interface Body {
  name: string;
  au: number;
  km: number; // diameter
  color: string;
}

const PLANETS: Body[] = [
  { name: "Mercury", au: 0.387, km: 4879, color: "#a7a39b" },
  { name: "Venus", au: 0.723, km: 12104, color: "#e6c98a" },
  { name: "Earth", au: 1, km: 12742, color: "#3b82c4" },
  { name: "Mars", au: 1.524, km: 6779, color: "#d0643a" },
  { name: "Jupiter", au: 5.203, km: 139820, color: "#d8b48a" },
  { name: "Saturn", au: 9.537, km: 116460, color: "#e8d49a" },
  { name: "Uranus", au: 19.19, km: 50724, color: "#9fd8e0" },
  { name: "Neptune", au: 30.07, km: 49244, color: "#5b7fe0" },
];

/** Proxima Centauri: 4.24 light-years = 268,000 AU. */
const PROXIMA_AU = 4.24 * 63241;

/** A model length in metres, in the most readable unit. */
function fmtLen(m: number): string {
  if (m < 0.0001) return `${fmtSig(m * 1e6, 2)} µm`;
  if (m < 0.01) return `${fmtSig(m * 1000, 2)} mm`;
  if (m < 1) return `${fmtSig(m * 100, 2)} cm`;
  if (m < 1000) return `${fmtSig(m, 3)} m`;
  return `${fmtSig(m / 1000, 3)} km`;
}

/** Real elapsed time in seconds, as h/min/s. */
function fmtClock(s: number): string {
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = Math.floor(s % 60);
  return h > 0 ? `${h} h ${String(m).padStart(2, "0")} min` : `${m} min ${String(sec).padStart(2, "0")} s`;
}

const SUN_PRESETS = [
  { value: "marble", label: "marble", cm: 1.5 },
  { value: "football", label: "football", cm: 22 },
  { value: "beach", label: "beach ball", cm: 60 },
  { value: "billion", label: "1 : 1 billion", cm: 139.27 },
];

const LIGHT_SPEEDS = [
  { value: "60", label: "1 min per second" },
  { value: "600", label: "10 min per second" },
  { value: "3600", label: "1 h per second" },
];

export function ScaleModelLab() {
  const tl = useTl();
  const [sunCm, setSunCm] = useState(22);
  const [speed, setSpeed] = useState("60");
  const [running, setRunning] = useState(false);
  const lightT = useRef(0); // real seconds since the pulse left the Sun

  const s = sunCm / 100 / SUN_D_M; // model metres per real metre
  const modelDist = (au: number) => au * AU_M * s;
  const modelSize = (km: number) => km * 1000 * s;
  const scale = 1 / s;

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    if (running) lightT.current = Math.min(lightT.current + dt * Number(speed), 31 * 499);
    const lightAu = lightT.current / 499;

    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 460);

    /* ---- sizes: the Sun's edge and the planets, one scale ---- */
    D.panel(ctx, 10, 10, 880, 150);
    D.label(ctx, "true relative sizes", 110, 21, { size: 10, color: D.COL.muted, align: "left", maxW: 300 });
    const sunR = 420; // px for the Sun's radius
    const k = sunR / (SUN_D_M / 2 / 1000); // px per km
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(10, 10, 880, 150, 8);
    ctx.clip();
    D.glow(ctx, 70 - sunR, 92, sunR + 30, D.COL.sun, 0.5);
    D.dot(ctx, 70 - sunR, 92, sunR, D.COL.sun);
    ctx.restore();
    D.label(ctx, "Sun", 40, 92, { size: 11, bold: true, color: "#5a3d00" });
    let x = 110;
    for (const p of PLANETS) {
      const r = Math.max(0.8, (p.km / 2) * k);
      x += Math.max(r, 12);
      D.dot(ctx, x, 92, r, p.color);
      if (p.name === "Saturn") {
        ctx.save();
        ctx.strokeStyle = "rgba(232,212,154,0.7)";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(x, 92, r * 1.8, r * 0.4, -0.3, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      D.label(ctx, p.name, x, 40, { size: 10, color: D.COL.text });
      D.label(ctx, fmtLen(modelSize(p.km)), x, 144, { size: 10, color: D.COL.accent, mono: true });
      x += Math.max(r, 12) + 44;
    }

    /* ---- distances: one line, Sun to Neptune ---- */
    const lx0 = 40;
    const lx1 = 860;
    const ly = 222;
    const px = (au: number) => lx0 + (au / 31) * (lx1 - lx0);
    D.label(ctx, "true relative distances (planets not to size)", 24, 182, { size: 11, color: D.COL.muted, align: "left", maxW: 500 });
    D.wire(ctx, [[lx0, ly], [lx1, ly]], "#2b3a55", 1.5);
    D.glow(ctx, lx0, ly, 18, D.COL.sun, 0.6);
    D.dot(ctx, lx0, ly, 5, D.COL.sun);
    // the light pulse
    if (lightAu > 0) {
      const lp = px(Math.min(lightAu, 31));
      D.wire(ctx, [[lx0, ly], [lp, ly]], "rgba(255,209,102,0.5)", 3);
      D.glow(ctx, lp, ly, 12, D.COL.sun, 0.9);
    }
    PLANETS.forEach((p, i) => {
      const xx = px(p.au);
      const reached = lightAu >= p.au;
      D.dot(ctx, xx, ly, 4, p.color);
      if (i >= 4) {
        D.label(ctx, p.name, xx, ly - 16, { size: 10, color: reached ? D.COL.sun : D.COL.text });
        D.label(ctx, fmtLen(modelDist(p.au)), xx, ly + 16, { size: 10, color: D.COL.accent, mono: true });
      }
    });
    D.label(ctx, "inner four ↓", px(1), ly - 16, { size: 10, color: D.COL.muted });

    /* ---- the crowded inner Solar System, magnified ×19 ---- */
    const zy = 300;
    const zx1 = 860;
    const zpx = (au: number) => lx0 + (au / 1.63) * (zx1 - lx0);
    D.label(ctx, "the inner Solar System, same line magnified ×19", 24, 262, { size: 11, color: D.COL.muted, align: "left", maxW: 500 });
    D.wire(ctx, [[lx0, zy], [zx1, zy]], "#2b3a55", 1.5);
    D.glow(ctx, lx0, zy, 20, D.COL.sun, 0.6);
    D.dot(ctx, lx0, zy, 6, D.COL.sun);
    if (lightAu > 0) {
      const lp = zpx(Math.min(lightAu, 1.63));
      D.wire(ctx, [[lx0, zy], [lp, zy]], "rgba(255,209,102,0.5)", 3);
      if (lightAu < 1.63) D.glow(ctx, lp, zy, 12, D.COL.sun, 0.9);
    }
    PLANETS.slice(0, 4).forEach((p) => {
      const xx = zpx(p.au);
      D.dot(ctx, xx, zy, 5, p.color);
      D.label(ctx, p.name, xx, zy - 16, { size: 10, color: lightAu >= p.au ? D.COL.sun : D.COL.text });
      D.label(ctx, fmtLen(modelDist(p.au)), xx, zy + 16, { size: 10, color: D.COL.accent, mono: true });
    });

    /* ---- the clock ---- */
    let passed = "—";
    for (const p of PLANETS) if (lightAu >= p.au) passed = p.name;
    D.meter(ctx, 24, 350, 210, "real time since the light left", fmtClock(lightT.current), D.COL.sun);
    D.meter(ctx, 248, 350, 190, "light has passed", passed, D.COL.sun);
    D.meter(ctx, 452, 350, 200, "model scale", `1 : ${fmtSci(scale, 3)}`, D.COL.accent);
    D.meter(ctx, 666, 350, 210, "model Sun", fmtLen(sunCm / 100), D.COL.accent);
  };

  return (
    <>
      <SimCanvas width={900} height={400} draw={draw} label="A scale model of the Solar System: the planets' true relative sizes, their true relative distances on one line, and a light pulse travelling outward from the Sun" />
      <Controls>
        <Segmented
          label="Model Sun"
          options={SUN_PRESETS.map((p) => ({ value: p.value, label: p.label }))}
          value={SUN_PRESETS.find((p) => Math.abs(p.cm - sunCm) < 0.01)?.value ?? ""}
          onChange={(v) => setSunCm(SUN_PRESETS.find((p) => p.value === v)?.cm ?? sunCm)}
        />
        <Slider label="Sun's diameter" min={1} max={200} step={1} value={Math.round(sunCm)} onChange={setSunCm} fmt={(v) => `${v} cm`} />
        <Segmented label="Light pulse speed-up" options={LIGHT_SPEEDS} value={speed} onChange={setSpeed} />
        <div className="ctl-row">
          <label>{tl("Light pulse")}</label>
          <div className="seg">
            <button type="button" className={`seg-btn${running ? " active" : ""}`} onClick={() => setRunning(!running)}>
              {tl(running ? "⏸ Pause" : "▶ Play")}
            </button>
            <button
              type="button"
              className="seg-btn"
              onClick={() => {
                lightT.current = 0;
                setRunning(false);
              }}
            >
              {tl("↺ Reset")}
            </button>
          </div>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Earth" value={`${fmtLen(modelSize(12742))}, ${fmtLen(modelDist(1))} ${tl("away")}`} tone="amber" />
        <Readout label="Moon's distance from Earth" value={fmtLen(384400 * 1000 * s)} />
        <Readout label="Jupiter" value={`${fmtLen(modelSize(139820))}, ${fmtLen(modelDist(5.203))} ${tl("away")}`} />
        <Readout label="Neptune" value={`${fmtLen(modelSize(49244))}, ${fmtLen(modelDist(30.07))} ${tl("away")}`} />
        <Readout label="Proxima Centauri" value={`${fmtLen(modelDist(PROXIMA_AU))} ${tl("away")}`} tone="good" />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.2 — Build a planet: a toy protoplanetary disc. Temperature falls
 * as 1/√r; beyond the frost line ice multiplies the solids. A seed grows
 * to an isolation mass on a timescale that lengthens with distance, and
 * races the ~3 Myr life of the gas disc. Deliberately simple numbers.
 * ===================================================================== */

const R_MIN = 0.3;
const R_MAX = 40;
const FROST_K = 150;
const GAS_MYR = 3;
const CAPTURE_ME = 10;
const discT = (r: number) => 280 / Math.sqrt(r);
const FROST_AU = (280 / FROST_K) ** 2; // ≈ 3.5 AU

function grow(r: number, f: number) {
  const ice = r >= FROST_AU ? 4.2 : 1;
  const full = 0.6 * (f * ice) ** 1.5 * r ** 0.75; // Earth masses
  const tau = (0.25 * r * r) / (f * ice); // Myr to finish
  const atDeadline = full * Math.min(1, GAS_MYR / tau);
  let kind: "rocky" | "gas" | "ice" | "icy";
  if (atDeadline >= CAPTURE_ME) kind = "gas";
  else if (r < FROST_AU) kind = "rocky";
  else if (atDeadline >= 2) kind = "ice";
  else kind = "icy";
  return { ice, full, tau, atDeadline, kind };
}

const OUTCOME: Record<string, string> = {
  rocky: "a rocky planet — too little solid material to grab gas",
  gas: "a gas giant — the core reached 10 Earth masses in time to swallow the gas",
  ice: "an ice giant — a big icy core, but the gas was almost gone",
  icy: "a small icy body — too slow, too little before the gas was gone",
};

export function FrostLineLab() {
  const tl = useTl();
  const [r, setR] = useState(5.2);
  const [f, setF] = useState(1);
  const dragging = useRef(false);

  const g = grow(r, f);
  const T = discT(r);

  const X0 = 70;
  const X1 = 860;
  const xOf = (au: number) => X0 + ((Math.log(au) - Math.log(R_MIN)) / (Math.log(R_MAX) - Math.log(R_MIN))) * (X1 - X0);
  const auOf = (x: number) => Math.exp(Math.log(R_MIN) + ((x - X0) / (X1 - X0)) * (Math.log(R_MAX) - Math.log(R_MIN)));

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);

    /* ---- the disc, coloured by temperature ---- */
    const dy0 = 52;
    const dy1 = 96;
    for (let xx = X0; xx <= X1; xx += 2) {
      const tt = discT(auOf(xx));
      const hot = clamp((tt - 40) / 460, 0, 1);
      const rr = Math.round(40 + 215 * hot);
      const gg = Math.round(70 + 110 * hot * (1 - hot) * 2.4);
      const bb = Math.round(200 - 170 * hot);
      ctx.fillStyle = `rgba(${rr},${gg},${bb},0.55)`;
      ctx.fillRect(xx, dy0, 2, dy1 - dy0);
    }
    D.glow(ctx, X0 - 20, (dy0 + dy1) / 2, 50, D.COL.sun, 0.9);
    D.dot(ctx, X0 - 20, (dy0 + dy1) / 2, 12, D.COL.sun);
    D.label(ctx, "young protoplanetary disc, coloured by temperature", X0, 16, { size: 11, color: D.COL.muted, align: "left", maxW: 520 });
    // temperature ticks
    for (const au of [0.5, 1, 2, 5, 10, 20, 40]) {
      D.label(ctx, `${Math.round(discT(au))} K`, xOf(au), dy1 + 10, { size: 9, color: D.COL.text, mono: true });
    }
    // present planets, for reference
    PLANETS.forEach((p) => {
      const xx = xOf(p.au);
      D.wire(ctx, [[xx, dy0 - 4], [xx, dy0]], D.COL.muted, 1);
      D.label(ctx, p.name, xx, dy0 - 12, { size: 9, color: D.COL.muted });
    });
    // frost line
    const fx = xOf(FROST_AU);
    D.dashed(ctx, [[fx, dy0 - 2], [fx, 380]], D.COL.sky, 1.5);
    D.label(ctx, "frost line", fx + 6, dy1 + 26, { size: 10, bold: true, color: D.COL.sky, align: "left" });
    D.label(ctx, "≈ 3.5 AU · 150 K", fx + 6, dy1 + 40, { size: 9, color: D.COL.sky, align: "left", mono: true });
    D.label(ctx, "rock and metal only", (X0 + fx) / 2, dy1 + 30, { size: 10, color: D.COL.amber, maxW: fx - X0 - 10 });
    D.label(ctx, "rock, metal and water ice", (fx + X1) / 2, dy1 + 30, { size: 10, color: D.COL.sky });

    // the seed
    const sx = xOf(r);
    D.glow(ctx, sx, (dy0 + dy1) / 2, 18, D.COL.accent, 0.8);
    D.dot(ctx, sx, (dy0 + dy1) / 2, 6, D.COL.accent);
    D.ring(ctx, sx, (dy0 + dy1) / 2, 11, D.COL.accent, 2);

    /* ---- what a seed can grow to at each distance ---- */
    const cy0 = 160;
    const ch = 200;
    const yOf = (me: number) => cy0 + ch - ((Math.log10(clamp(me, 0.05, 300)) + 1.3) / (Math.log10(300) + 1.3)) * ch;
    D.axes(ctx, X0, cy0, X1 - X0, ch);
    D.label(ctx, "core mass reached before the gas is gone (Earth masses)", X0 + 8, cy0 - 8, { size: 10, color: D.COL.muted, align: "left", maxW: 520 });
    for (const me of [0.1, 1, 10, 100]) {
      const y = yOf(me);
      D.wire(ctx, [[X0, y], [X1, y]], "rgba(51,68,94,0.4)", 1);
      D.label(ctx, `${me}`, X0 - 8, y, { size: 9, color: D.COL.muted, align: "right", mono: true });
    }
    D.wire(ctx, [[X0, yOf(CAPTURE_ME)], [X1, yOf(CAPTURE_ME)]], "rgba(242,109,109,0.7)", 1.5);
    D.label(ctx, "enough to capture gas", X1 - 4, yOf(CAPTURE_ME) - 9, { size: 9, color: D.COL.bad, align: "right" });
    const full: Array<[number, number]> = [];
    const reached: Array<[number, number]> = [];
    for (let xx = X0; xx <= X1; xx += 3) {
      const gg = grow(auOf(xx), f);
      full.push([xx, yOf(gg.full)]);
      reached.push([xx, yOf(gg.atDeadline)]);
    }
    D.dashed(ctx, full, "rgba(221,230,240,0.45)", 1.5);
    D.curve(ctx, reached, D.COL.accent, 2.5, cy0 + ch);
    D.label(ctx, "given unlimited time", X1 - 4, yOf(grow(R_MAX, f).full) - 10, { size: 9, color: D.COL.muted, align: "right" });
    for (const au of [0.5, 1, 2, 5, 10, 20, 40]) {
      D.label(ctx, `${au}`, xOf(au), cy0 + ch + 12, { size: 9, color: D.COL.muted, mono: true });
    }
    D.label(ctx, "AU", X1 + 16, cy0 + ch + 12, { size: 9, color: D.COL.muted });
    D.wire(ctx, [[sx, cy0], [sx, cy0 + ch]], "rgba(232,121,249,0.5)", 1.5);
    D.dot(ctx, sx, yOf(g.atDeadline), 5, D.COL.accent);

    /* ---- verdict ---- */
    const col = g.kind === "gas" ? D.COL.sun : g.kind === "rocky" ? D.COL.amber : D.COL.sky;
    D.wrapText(ctx, OUTCOME[g.kind], 24, 404, 860, 18, { size: 14, bold: true, color: col });
  };

  const fromPointer = (p: { x: number }) => setR(Math.round(clamp(auOf(p.x), R_MIN, R_MAX) * 100) / 100);

  const kind = g.kind === "gas" ? "gas giant" : g.kind === "rocky" ? "rocky planet" : g.kind === "ice" ? "ice giant" : "small icy body";

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onPointerDown={(p) => {
          if (p.y < 380) {
            dragging.current = true;
            fromPointer(p);
          }
        }}
        onPointerMove={(p) => {
          if (dragging.current) fromPointer(p);
        }}
        onPointerUp={() => (dragging.current = false)}
        label="A young protoplanetary disc coloured by temperature with the frost line marked, and a chart of how massive a planetary core can grow at each distance before the gas disappears"
      />
      <Controls>
        <Slider label="Seed's distance from the Sun" min={Math.log(R_MIN)} max={Math.log(R_MAX)} step={0.01} value={Math.log(r)} onChange={(v) => setR(Math.round(Math.exp(v) * 100) / 100)} fmt={() => `${fmtSig(r, 3)} ${tl("AU")}`} />
        <Slider label="Disc mass" min={0.3} max={3} step={0.05} value={f} onChange={setF} fmt={(v) => `× ${v.toFixed(2)}`} />
      </Controls>
      <Readouts>
        <Readout label="Disc temperature" value={`${fmtInt(T)} K`} tone="amber" />
        <Readout label="Solids available" value={r >= FROST_AU ? "rock, metal and water ice" : "rock and metal only"} />
        <Readout label="Core it could reach" value={`${fmtSig(g.full, 2)} ${tl("Earth masses")}`} />
        <Readout label="Time to get there" value={`${fmtSig(g.tau, 2)} ${tl("million years")}`} tone={g.tau > GAS_MYR ? "warn" : "good"} />
        <Readout label="Result" value={kind} tone="good" />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.3 — A comet's year: a Keplerian orbit set by perihelion distance
 * and eccentricity. Tails switch on inside ~3 AU; the ion tail points
 * straight away from the Sun, the dust tail curves behind.
 * ===================================================================== */

const COMETS = [
  { value: "halley", label: "Halley", q: 0.59, e: 0.967 },
  { value: "encke", label: "Encke", q: 0.34, e: 0.847 },
  { value: "swift", label: "Swift–Tuttle", q: 0.96, e: 0.963 },
];

function solveKepler(M: number, e: number): number {
  let E = e < 0.8 ? M : Math.PI;
  for (let i = 0; i < 30; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  return E;
}

export function CometLab() {
  const tl = useTl();
  const [q, setQ] = useState(0.59);
  const [e, setE] = useState(0.967);
  const [view, setView] = useState<"inner" | "whole">("inner");
  const [trail, setTrail] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [yps, setYps] = useState(0.5); // years of comet time per second
  const meanAnom = useRef(-0.08);

  const a = q / (1 - e);
  const Q = a * (1 + e);
  const P = a ** 1.5;
  const p = q * (1 + e);
  const crosses = q < 1 && Q > 1;
  // share of each orbit spent within 3 AU of the Sun
  let inner = 1;
  if (Q > 3) {
    const cosE = (1 - 3 / a) / e;
    if (cosE >= 1) inner = 0;
    else {
      const E3 = Math.acos(clamp(cosE, -1, 1));
      inner = (E3 - e * Math.sin(E3)) / Math.PI;
    }
  }
  if (q >= 3) inner = 0;

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    if (playing) meanAnom.current = (meanAnom.current + (dt * yps * 2 * Math.PI) / P) % (2 * Math.PI);
    const M = meanAnom.current;
    const E = solveKepler(M < -Math.PI ? M + 2 * Math.PI : M, e);
    const b = a * Math.sqrt(1 - e * e);
    const cx = a * (Math.cos(E) - e); // AU, Sun at origin, perihelion along +x
    const cy = b * Math.sin(E);
    const r = a * (1 - e * Math.cos(E));
    const vx = -a * Math.sin(E);
    const vy = b * Math.cos(E);
    const vlen = Math.hypot(vx, vy) || 1;
    const speed = 29.78 * Math.sqrt(Math.max(0, 2 / r - 1 / a));
    const act = clamp((3 - r) / 2.5, 0, 1);

    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, 620, 440);
    ctx.clip();

    // view: inner Solar System (6 AU across the half-width) or the whole orbit
    let ox: number;
    let sc: number;
    if (view === "inner") {
      ox = 330;
      sc = 280 / 6;
    } else {
      sc = Math.min(560 / (2 * a), 360 / (2 * b + 0.01));
      sc = Math.min(sc, 280 / 6);
      ox = 310 + a * e * sc; // centres the ellipse at x = 310
    }
    const oy = 220;
    const P2 = (x: number, y: number): [number, number] => [ox + x * sc, oy - y * sc];

    // planet orbits
    const orbits: Array<[string, number]> = [["Earth", 1], ["Mars", 1.524], ["Jupiter", 5.203], ["Saturn", 9.537], ["Uranus", 19.19], ["Neptune", 30.07]];
    for (const [nm, au] of orbits) {
      if (au * sc < 6 || (view === "inner" && au > 6.5)) continue;
      D.ring(ctx, ox, oy, au * sc, nm === "Earth" ? "rgba(59,130,196,0.7)" : "rgba(143,160,179,0.3)", nm === "Earth" ? 1.5 : 1);
      const la = nm === "Earth" ? 0.5 : nm === "Mars" ? 0.85 : 1.15; // label angle, below right
      if (au * sc > 18) D.label(ctx, nm, ox + au * sc * Math.cos(la) + 4, oy + au * sc * Math.sin(la) + 8, { size: 9, color: nm === "Earth" ? D.COL.earth : D.COL.muted, align: "left" });
    }
    // the 3 AU activity zone
    ctx.save();
    ctx.setLineDash([3, 5]);
    D.ring(ctx, ox, oy, 3 * sc, "rgba(76,201,240,0.35)", 1);
    ctx.restore();
    D.label(ctx, "3 AU", ox + 3 * sc * 0.72 + 6, oy - 3 * sc * 0.72 - 4, { size: 9, color: D.COL.sky, align: "left" });

    // the comet's orbit (and its dust trail)
    const pts: Array<[number, number]> = [];
    for (let k = 0; k <= 240; k++) {
      const EE = (k / 240) * 2 * Math.PI;
      pts.push(P2(a * (Math.cos(EE) - e), b * Math.sin(EE)));
    }
    D.wire(ctx, pts, "rgba(232,121,249,0.35)", 1);
    if (trail) {
      for (let k = 0; k < 600; k++) {
        const EE = ((k * 0.618) % 1) * 2 * Math.PI;
        const jitter = (((k * 7919) % 97) / 97 - 0.5) * 0.04;
        const [x, y] = P2(a * (Math.cos(EE) - e) * (1 + jitter), b * Math.sin(EE) * (1 + jitter));
        D.dot(ctx, x, y, 1, "rgba(243,217,164,0.55)");
      }
      if (crosses) {
        const cosNu = (p - 1) / e;
        const nu = Math.acos(clamp(cosNu, -1, 1));
        for (const sgn of [1, -1]) {
          const [x, y] = P2(Math.cos(nu), sgn * Math.sin(nu));
          D.ring(ctx, x, y, 9, D.COL.good, 2);
        }
        const [x, y] = P2(Math.cos(nu), Math.sin(nu));
        D.label(ctx, "Earth crosses the trail", x + 12, y - 14, { size: 10, color: D.COL.good, align: "left" });
      }
    }

    // Sun
    D.glow(ctx, ox, oy, 26, D.COL.sun, 0.7);
    D.dot(ctx, ox, oy, 7, D.COL.sun);

    // comet, coma and tails
    const [px, py] = P2(cx, cy);
    const ux = cx / r; // unit vector away from the Sun (AU frame)
    const uy = cy / r;
    if (act > 0) {
      const L = 30 + 110 * act;
      // dust tail: away from the Sun, curving back along the orbit
      const dust: Array<[number, number]> = [];
      for (let k = 0; k <= 20; k++) {
        const s = k / 20;
        dust.push([px + (ux * L * s - (vx / vlen) * L * 0.4 * s * s), py - (uy * L * s - (vy / vlen) * L * 0.4 * s * s)]);
      }
      for (let w = 7; w >= 1; w -= 2) D.wire(ctx, dust, `rgba(243,217,164,${0.06 + 0.05 * act})`, w * act + 1);
      // ion tail: straight, anti-sunward
      D.wire(ctx, [[px, py], [px + ux * L * 1.25, py - uy * L * 1.25]], `rgba(127,178,255,${0.35 + 0.5 * act})`, 1.5 + act);
      D.glow(ctx, px, py, 8 + 14 * act, "#cfe6ff", 0.6 * act + 0.2);
    }
    D.dot(ctx, px, py, 3, "#e8eef7");
    if (view === "inner" && (px < 0 || px > 620 || py < 0 || py > 440)) {
      D.label(ctx, "the comet is far out, beyond this view", 310, 420, { size: 11, color: D.COL.muted, maxW: 560 });
    }
    ctx.restore();

    /* ---- right: readings ---- */
    D.panel(ctx, 630, 10, 260, 420);
    D.label(ctx, "now", 760, 28, { size: 11, color: D.COL.muted });
    D.meter(ctx, 645, 44, 230, "distance from the Sun", `${fmtSig(r, 3)} ${tl("AU")}`, D.COL.accent);
    D.meter(ctx, 645, 94, 230, "speed", `${fmtSig(speed, 3)} km/s`, D.COL.accent);
    D.meter(ctx, 645, 144, 230, "state", act > 0 ? "coma and tails" : "frozen and inactive", act > 0 ? D.COL.sky : D.COL.muted);
    D.label(ctx, "tails", 760, 214, { size: 11, color: D.COL.muted });
    D.wire(ctx, [[652, 238], [700, 238]], "rgba(127,178,255,0.9)", 2.5);
    D.label(ctx, "ion tail: straight from the Sun", 708, 238, { size: 10, align: "left", maxW: 170 });
    D.wire(ctx, [[652, 262], [700, 262]], "rgba(243,217,164,0.8)", 4);
    D.label(ctx, "dust tail: curved, lagging", 708, 262, { size: 10, align: "left", maxW: 170 });
    D.wrapText(ctx, "Tail lengths are schematic; their directions are real.", 645, 300, 230, 15, { size: 10, color: D.COL.muted });
    D.wrapText(ctx, "Time runs at a steady rate you choose, so the comet's change of pace is real.", 645, 350, 230, 15, { size: 10, color: D.COL.muted });
  };

  return (
    <>
      <SimCanvas width={900} height={440} draw={draw} label="A comet on an elliptical orbit around the Sun, growing a straight ion tail and a curved dust tail near the Sun, with the orbits of the planets for scale" />
      <Controls>
        <Segmented
          label="Comet"
          options={COMETS.map((c) => ({ value: c.value, label: c.label }))}
          value={COMETS.find((c) => Math.abs(c.q - q) < 0.005 && Math.abs(c.e - e) < 0.0005)?.value ?? ""}
          onChange={(v) => {
            const c = COMETS.find((k) => k.value === v);
            if (c) {
              setQ(c.q);
              setE(c.e);
            }
          }}
        />
        <Slider label="Closest approach to the Sun" min={0.1} max={5} step={0.01} value={q} onChange={setQ} fmt={(v) => `${v.toFixed(2)} ${tl("AU")}`} />
        <Slider label="Eccentricity" min={0} max={0.98} step={0.001} value={e} onChange={setE} fmt={(v) => v.toFixed(3)} />
        <Segmented
          label="View"
          options={[
            { value: "inner", label: "inner Solar System" },
            { value: "whole", label: "whole orbit" },
          ]}
          value={view}
          onChange={setView}
        />
        <Toggle label="Dust trail along the orbit" value={trail} onChange={setTrail} />
        <Slider label="Time speed" min={Math.log(0.05)} max={Math.log(20)} step={0.01} value={Math.log(yps)} onChange={(v) => setYps(Math.exp(v))} fmt={() => `${fmtSig(yps, 2)} ${tl("years per second")}`} />
        <div className="ctl-row">
          <label>{tl("Motion")}</label>
          <div className="seg">
            <button type="button" className={`seg-btn${playing ? " active" : ""}`} onClick={() => setPlaying(!playing)}>
              {tl(playing ? "⏸ Pause" : "▶ Play")}
            </button>
            <button
              type="button"
              className="seg-btn"
              onClick={() => {
                meanAnom.current = (-2 * Math.PI * Math.min(1, P / 4)) / P;
              }}
            >
              {tl("⏮ a year before perihelion")}
            </button>
          </div>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Orbital period" value={`${fmtSig(P, 3)} ${tl("years")}`} tone="amber" />
        <Readout label="Farthest from the Sun" value={`${fmtSig(Q, 3)} ${tl("AU")}`} />
        <Readout label="Share of each orbit within 3 AU" value={`${(inner * 100).toFixed(1)} %`} />
        <Readout label="Crosses Earth's orbit?" value={crosses ? "yes — a meteor shower each year if it leaves dust" : "no"} tone={crosses ? "good" : undefined} />
      </Readouts>
    </>
  );
}

"use client";

import { useRef, useState } from "react";
import { Actions, Controls, PickSlider, Readout, Readouts, Segmented, Select, Slider, useTl } from "@/zenith/components/controls";
import { LabCanvas, SeedBar, SeedReadout, backdrop, divider, panelTitle, useClock, useSeed } from "@/zenith/components/labs/common";
import { fmtClock, fmtSpan } from "@/zenith/components/labs/labs-unit2";
import { fmtLength } from "@/zenith/components/labs/labs-unit5";
import { RAD, altAz, fmtDate, hoursAbove, sunDeclination } from "@/zenith/lib/sim/astro";
import { randNormal, rng } from "@/zenith/lib/sim/rng";
import { clamp, fmtNum, fmtSig } from "@/zenith/lib/sim/helpers";
import { tl as ctl } from "@/zenith/lib/labStrings";
import * as D from "@/zenith/lib/sim/draw";
import * as P from "@/zenith/lib/sim/plot";

type Ctx = CanvasRenderingContext2D;

/* =====================================================================
 * Lab 6.1 — The Solar System to one scale. Choose how large the model
 * Sun is; sizes, distances and your weight on each world follow.
 * ===================================================================== */

/** Name, mean radius in km, mean distance from the Sun in astronomical units, gravity at the surface (or the 1-bar level) in m/s². */
const WORLDS: Array<[string, number, number, number, string]> = [
  ["Mercury", 2440, 0.387, 3.7, "#9c9388"], ["Venus", 6052, 0.723, 8.87, "#e0c58c"], ["Earth", 6371, 1, 9.81, "#4f8fd0"],
  ["Mars", 3390, 1.524, 3.71, "#c1633d"], ["Jupiter", 69911, 5.203, 24.79, "#d6b48a"], ["Saturn", 58232, 9.537, 10.44, "#e2cf9a"],
  ["Uranus", 25362, 19.19, 8.87, "#9fd6dc"], ["Neptune", 24622, 30.07, 11.15, "#4f6fd8"], ["Pluto", 1188, 39.48, 0.62, "#bfa78f"],
];
const SUN_RADIUS_KM = 695700;
const AU_KM = 149.6e6;
const MODEL_SUNS = [0.0132, 0.1, 0.3, 1, 3, 10, 20];

export function ScaleLab() {
  const t = useTl();
  const [mi, setMi] = useState(3);
  const [pick, setPick] = useState("Earth");
  const [mass, setMass] = useState(60);
  const sunD = MODEL_SUNS[mi];
  const k = sunD / (2 * SUN_RADIUS_KM); // model metres per real kilometre
  const world = WORLDS.find((w) => w[0] === pick) ?? WORLDS[2];
  const dia = 2 * world[1] * k;
  const dist = world[2] * AU_KM * k;

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "sizes to one scale: the Sun's edge and the nine worlds");
    // 1 px = 1,750 km: the Sun is a circle 795 px across, so only its edge fits
    const ppk = 1 / 1750;
    ctx.save();
    ctx.beginPath();
    ctx.rect(14, 50, 424, 340);
    ctx.clip();
    D.disc(ctx, 14 - SUN_RADIUS_KM * ppk + 54, 220, SUN_RADIUS_KM * ppk, "#f4c95d");
    ctx.restore();
    D.label(ctx, "Sun", 40, 220, { size: 13, color: "#3a2a05", bold: true });
    let x = 96;
    WORLDS.forEach(([name, r, , , col], i) => {
      const pr = Math.max(1, r * ppk);
      x += pr + 8;
      const y = i < 4 ? 120 : i < 6 ? 232 : 340;
      if (i === 4) x = 150;
      if (i === 6) x = 120;
      if (i === 6 || i === 4) x += pr;
      D.disc(ctx, x, y, pr, col);
      if (name === "Saturn") D.ellipse(ctx, x, y, pr * 2.1, pr * 0.5, "#cdb983", 2);
      if (name === pick) D.ring(ctx, x, y, pr + 6, D.COL.accent, 2.5);
      D.label(ctx, name, x, y + pr + 14, { size: 11.5, color: name === pick ? D.COL.text : D.COL.muted });
      x += pr + (i < 4 ? 54 : 46);
    });

    panelTitle(ctx, "distances to the same scale, along a straight road", true);
    const x0 = 486;
    const w = 380;
    D.wire(ctx, [[x0, 150], [x0 + w, 150]], D.COL.line, 2);
    D.disc(ctx, x0, 150, 5, D.COL.sun);
    WORLDS.forEach(([name, , au, , col], i) => {
      const px = x0 + (au / 39.48) * w;
      const up = i % 2 === 0;
      D.wire(ctx, [[px, 150], [px, up ? 132 - (i < 4 ? i * 14 : 0) : 168 + (i < 4 ? i * 14 : 0)]], name === pick ? D.COL.accent : D.alpha(col, 0.9), name === pick ? 2.5 : 1.5);
      if (i >= 4 || name === pick) D.label(ctx, name, px, up ? 120 - (i < 4 ? i * 14 : 0) : 182 + (i < 4 ? i * 14 : 0), { size: 11.5, color: name === pick ? D.COL.text : D.COL.muted });
    });
    D.label(ctx, "the four inner planets crowd into the first twentieth of the road", 676, 236, { size: 12, color: D.COL.muted, maxW: 390 });
    D.label(ctx, `${ctl("model Sun")}: ${fmtLength(sunD)}`, 676, 286, { size: 14, bold: true, maxW: 390 });
    D.label(ctx, `${ctl(pick)}: ${fmtLength(dia)} ${ctl("across")}, ${fmtLength(dist)} ${ctl("away")}`, 676, 314, { size: 14, color: D.COL.accent, bold: true, maxW: 400 });
    D.label(ctx, `${ctl("the road to Pluto")}: ${fmtLength(39.48 * AU_KM * k)}`, 676, 342, { size: 13, maxW: 390 });
    D.label(ctx, "at the scale of the road every planet would be far too small to draw", 676, 404, { size: 11.5, color: D.COL.muted, maxW: 400 });
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="The edge of the Sun with Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune and Pluto drawn to the same scale of size; beside it a straight road with the same nine worlds at their distances from the Sun to one scale"
      />
      <Controls>
        <PickSlider label="Diameter of the model Sun" values={MODEL_SUNS} index={mi} onChange={setMi} fmt={fmtLength} />
        <Select label="World" options={WORLDS.map((w) => ({ value: w[0], label: w[0] }))} value={pick} onChange={setPick} />
        <Slider label="Your mass" min={20} max={120} step={1} value={mass} onChange={setMass} fmt={(v) => `${v} kg`} />
      </Controls>
      <Readouts>
        <Readout label="Scale" value={`1 : ${fmtSig(Number((1 / (k / 1000)).toPrecision(3)), 3)}`} />
        <Readout label="Model diameter of this world" value={fmtLength(dia)} />
        <Readout label="Its distance from the model Sun" value={fmtLength(dist)} />
        <Readout label="Gravity there" value={`${fmtNum(world[3], 2)} m/s²`} />
        <Readout label="Your weight there" value={`${fmtSig(mass * world[3], 3)} N`} />
        <Readout label="A bathroom scale would show" value={`${fmtSig((mass * world[3]) / 9.81, 3)} kg`} />
        <Readout label="Sunlight takes" value={`${fmtSig((world[2] * AU_KM) / 299792.458 / 60, 3)} min ${t("to get there")}`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.2 — A stand-in for the Big Picture. A generated strip of sky
 * 15° by 2° with a cluster of galaxies behind a thin screen of stars of
 * our own galaxy; zoom in and count.
 * ===================================================================== */

interface Dot { x: number; y: number; size: number; kind: "star" | "elliptical" | "spiral"; tilt: number; flat: number }
const STRIP_W = 15;
const STRIP_H = 2;
const WINDOWS = [15, 5, 2, 1, 0.5];

/** The generated field: positions in degrees, sizes in degrees. */
function fieldOf(seed: number): Dot[] {
  const r = rng(seed * 53 + 1);
  const out: Dot[] = [];
  // the cluster: three loose clumps, and a general scatter
  const clumps: Array<[number, number, number]> = [[4.2, 1.1, 1.6], [8.6, 0.8, 2.2], [12.1, 1.3, 1.3]];
  for (let i = 0; i < 1500; i++) {
    let x: number, y: number;
    if (r() < 0.6) {
      const c = clumps[Math.floor(r() * 3)];
      x = c[0] + randNormal(r) * c[2];
      y = c[1] + randNormal(r) * c[2] * 0.6;
    } else {
      x = r() * STRIP_W;
      y = r() * STRIP_H;
    }
    if (x < 0 || x > STRIP_W || y < 0 || y > STRIP_H) continue;
    const spiral = r() < 0.55;
    out.push({ x, y, size: 0.004 * Math.exp(r() * r() * 3.4), kind: spiral ? "spiral" : "elliptical", tilt: r() * Math.PI, flat: spiral ? 0.25 + r() * 0.6 : 0.7 + r() * 0.3 });
  }
  // two giant ellipticals near the middle of clumps
  out.push({ x: 8.5, y: 0.85, size: 0.14, kind: "elliptical", tilt: 0.4, flat: 0.85 }, { x: 4.3, y: 1.15, size: 0.1, kind: "elliptical", tilt: 1.2, flat: 0.9 });
  for (let i = 0; i < 420; i++) out.push({ x: r() * STRIP_W, y: r() * STRIP_H, size: 0.002 + r() * r() * 0.01, kind: "star", tilt: 0, flat: 1 });
  return out;
}

export function BigPictureLab() {
  const s = useSeed();
  const [wi, setWi] = useState(1);
  const [cx, setCx] = useState(8.5);
  const [cy, setCy] = useState(1);
  const grab = useRef({ x: 0, cx: 0 });
  const dots = fieldOf(s.seed);
  const w = WINDOWS[wi];
  const h = Math.min(STRIP_H, w * 0.9);
  const left = clamp(cx - w / 2, 0, STRIP_W - w);
  const top = clamp(cy - h / 2, 0, STRIP_H - h);
  const inWin = dots.filter((d) => d.x >= left && d.x <= left + w && d.y >= top && d.y <= top + h);
  const count = (k: Dot["kind"]) => inWin.filter((d) => d.kind === k).length;
  const galaxies = count("elliptical") + count("spiral");
  const ppd = 400 / w;
  const shapes = inWin.filter((d) => d.kind !== "star" && d.size * ppd > 4).length;
  // strip on the right-hand panel
  const SX = 475;
  const SW = 400;
  const SH = (SW * STRIP_H) / STRIP_W;

  const drawDot = (ctx: Ctx, d: Dot, x: number, y: number, pxPerDeg: number) => {
    const r = d.size * pxPerDeg;
    if (d.kind === "star") {
      D.disc(ctx, x, y, clamp(r, 0.7, 5), "#eef3ff");
      if (r > 1.6) {
        D.wire(ctx, [[x - r * 4, y], [x + r * 4, y]], "rgba(238,243,255,0.6)", 0.8);
        D.wire(ctx, [[x, y - r * 4], [x, y + r * 4]], "rgba(238,243,255,0.6)", 0.8);
      }
      return;
    }
    if (r < 1.2) {
      D.disc(ctx, x, y, 0.8, d.kind === "spiral" ? "rgba(190,205,255,0.8)" : "rgba(255,225,180,0.8)");
      return;
    }
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(d.tilt);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, d.kind === "spiral" ? "rgba(235,240,255,0.95)" : "rgba(255,238,205,0.95)");
    g.addColorStop(0.35, d.kind === "spiral" ? "rgba(150,175,255,0.55)" : "rgba(255,215,160,0.6)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.scale(1, d.flat);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "through the telescope: the window, enlarged");
    const VX = 25;
    const VY = 56;
    const VH = 360;
    D.box(ctx, VX, VY, 400, VH, "#02030a", D.COL.line);
    ctx.save();
    ctx.beginPath();
    ctx.rect(VX, VY, 400, VH);
    ctx.clip();
    const oy = VY + (VH - h * ppd) / 2;
    for (const d of inWin) drawDot(ctx, d, VX + (d.x - left) * ppd, oy + (d.y - top) * ppd, ppd);
    ctx.restore();

    panelTitle(ctx, "the whole wall: 15° wide and 2° high", true);
    D.box(ctx, SX, 70, SW, SH, "#02030a", D.COL.line);
    for (const d of dots) if (d.size > 0.012 || d.kind === "star") D.disc(ctx, SX + (d.x / STRIP_W) * SW, 70 + (d.y / STRIP_H) * SH, d.size > 0.05 ? 1.6 : 0.6, d.kind === "star" ? "rgba(238,243,255,0.7)" : "rgba(255,225,180,0.8)");
    D.box(ctx, SX + (left / STRIP_W) * SW, 70 + (top / STRIP_H) * SH, (w / STRIP_W) * SW, (h / STRIP_H) * SH, "rgba(129,140,248,0.18)", D.COL.accent, 2);
    // a finger at arm's length, for scale
    D.label(ctx, "a fingertip at arm's length hides about 1° of sky", 675, 160, { size: 12, color: D.COL.muted, maxW: 390 });
    D.box(ctx, 675 - SW / STRIP_W / 2, 176, SW / STRIP_W, 30, "#c99a7a");
    D.label(ctx, `${ctl("in the window")}: ${galaxies} ${ctl("galaxies")}, ${count("star")} ${ctl("stars")}`, 675, 250, { size: 14, bold: true, maxW: 400 });
    D.label(ctx, "warm blobs: elliptical galaxies · bluish, flattened: spirals", 675, 284, { size: 12, color: D.COL.muted, maxW: 400 });
    D.label(ctx, "points with spikes: stars of our own galaxy, in front", 675, 306, { size: 12, color: D.COL.muted, maxW: 400 });
    D.label(ctx, "a generated field, not the real photograph", 675, 404, { size: 12, color: D.COL.amber, maxW: 400 });
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="A generated strip of sky full of faint galaxies and a few foreground stars, standing in for a photograph of a galaxy cluster: on one side the whole strip with a window marked on it, on the other the window enlarged so that dots turn into elliptical and spiral galaxies"
        drag={{
          free: true,
          grab: (p) => {
            if (p.x < SX || p.x > SX + SW || p.y < 60 || p.y > 80 + SH) return false;
            grab.current = { x: p.x, cx: left + w / 2 };
            return true;
          },
          move: (p) => setCx(clamp(Math.round((grab.current.cx + ((p.x - grab.current.x) / SW) * STRIP_W) * 10) / 10, 0, STRIP_W)),
        }}
      />
      <Controls>
        <PickSlider label="Width of the window" values={WINDOWS} index={wi} onChange={setWi} fmt={(v) => `${v}°`} />
        <Slider label="Move the window along the wall" min={0} max={STRIP_W} step={0.1} value={cx} onChange={setCx} fmt={(v) => `${fmtNum(v, 1)}°`} />
        <Slider label="Move the window up and down" min={0} max={STRIP_H} step={0.1} value={cy} onChange={setCy} fmt={(v) => `${fmtNum(v, 1)}°`} />
        <SeedBar s={s} label="Another field" />
      </Controls>
      <Readouts>
        <Readout label="Window" value={`${fmtSig(w, 2)}° × ${fmtSig(h, 2)}°`} />
        <Readout label="Galaxies in the window" value={String(galaxies)} />
        <Readout label="Of these, elliptical" value={String(count("elliptical"))} />
        <Readout label="Of these, spiral" value={String(count("spiral"))} />
        <Readout label="Galaxies large enough to show a shape" value={String(shapes)} />
        <Readout label="Foreground stars" value={String(count("star"))} />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.3 — A seismograph. A mass on a spring with damping, in a frame
 * that moves with the ground: z'' + 2·ζ·ω₀·z' + ω₀²·z = −(ground
 * acceleration), integrated step by step. A jump beside the instrument
 * and a distant earthquake look quite different on the drum.
 * ===================================================================== */

type Shake = "jump" | "quake";
/** Our model's round wave speeds in the crust, km/s. */
const V_P = 6;
const V_S = 3.5;

function record(shake: Shake, dist: number, period: number, damping: number) {
  const T = shake === "jump" ? 8 : Math.ceil(dist / V_S + 70);
  const dt = 0.004;
  const n = Math.round(T / dt);
  const tp = dist / V_P;
  const ts = dist / V_S;
  const burst = (t: number, t0: number, f: number, dur: number, amp: number) => {
    const u = t - t0;
    return u < 0 ? 0 : amp * Math.sin(2 * Math.PI * f * u) * (u / (dur * 0.2)) * Math.exp(1 - u / (dur * 0.2));
  };
  const ground = (t: number) =>
    shake === "jump"
      ? burst(t, 1, 9, 0.5, 1)
      : (100 / dist) * (burst(t, tp, 2.2, 6, 0.25) + burst(t, ts, 1.1, 10, 0.7) + burst(t, ts * 1.12 + 2, 0.22, 30, 1));
  const w0 = (2 * Math.PI) / period;
  let z = 0;
  let v = 0;
  const every = Math.max(1, Math.round(n / 1400));
  const g: Array<[number, number]> = [];
  const pen: Array<[number, number]> = [];
  let peak = 0;
  let prev2 = ground(-dt);
  let prev = ground(0);
  for (let i = 0; i < n; i++) {
    const t = i * dt;
    const next = ground(t + dt);
    const acc = (next - 2 * prev + prev2) / (dt * dt);
    v += (-acc - 2 * damping * w0 * v - w0 * w0 * z) * dt;
    z += v * dt;
    if (i % every === 0) {
      g.push([t, prev]);
      pen.push([t, z]);
    }
    peak = Math.max(peak, Math.abs(z));
    prev2 = prev;
    prev = next;
  }
  const scale = Math.max(...g.map((p) => Math.abs(p[1])), ...pen.map((p) => Math.abs(p[1])), 1e-6);
  return { T, tp, ts, g, pen, peak, scale };
}

export function SeismographLab() {
  const [shake, setShake] = useState<Shake>("jump");
  const [dist, setDist] = useState(200);
  const [period, setPeriod] = useState(1);
  const [damping, setDamping] = useState(0.7);
  const [running, setRunning] = useState(false);
  const rec = record(shake, dist, period, damping);
  const [frac, setFrac] = useClock(running, 0.125, 1);
  const tNow = frac * rec.T;
  const at = (series: Array<[number, number]>) => series[Math.min(series.length - 1, Math.floor(frac * (series.length - 1)))][1];
  const gap = rec.ts - rec.tp;
  const maxGround = Math.max(...rec.g.map((p) => Math.abs(p[1])));

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "our model seismograph (motion hugely enlarged)");
    const gx = (at(rec.g) / rec.scale) * 26;
    const zx = (at(rec.pen) / rec.scale) * 26;
    // the frame moves with the ground; the mass lags behind
    const fx = 225 + gx;
    D.box(ctx, 30, 356, 390, 14, "#3b2f25");
    D.wire(ctx, [[fx - 120, 356], [fx - 120, 110], [fx + 60, 110]], "#7d8798", 6);
    const my = 230;
    const mx = fx + 20 + zx;
    // spring from the frame's post to the mass
    const pts: Array<[number, number]> = [[fx - 120, my]];
    for (let i = 1; i <= 12; i++) pts.push([fx - 120 + ((mx - 30 - (fx - 120)) * i) / 13, my + (i % 2 ? -9 : 9)]);
    pts.push([mx - 30, my]);
    D.wire(ctx, pts, D.COL.sky, 2);
    D.wire(ctx, [[mx, 110], [mx, my - 26]], D.alpha(D.COL.muted, 0.8), 1.5);
    D.box(ctx, mx - 30, my - 26, 60, 52, "#566174", D.COL.text, 1.5);
    D.label(ctx, "mass", mx, my, { size: 12, color: D.COL.text });
    D.wire(ctx, [[mx, my + 26], [mx, 316]], D.COL.amber, 2);
    D.box(ctx, fx - 60, 316, 160, 30, "#e9e2d0", D.COL.line);
    D.label(ctx, "drum fixed to the frame", fx + 20, 331, { size: 11.5, color: "#3a2a05", maxW: 150 });
    D.arrow(ctx, 60, 392, 110, 392, D.COL.muted, 1.5, 6);
    D.arrow(ctx, 110, 404, 60, 404, D.COL.muted, 1.5, 6);
    D.label(ctx, "the ground and the frame move; the mass tries to stay", 270, 398, { size: 12, color: D.COL.muted, maxW: 300 });

    panelTitle(ctx, "the ground, and what the pen writes", true);
    const fa: P.Frame = { x: 500, y: 62, w: 370, h: 130, x0: 0, x1: rec.T, y0: -rec.scale * 1.1, y1: rec.scale * 1.1 };
    const fb: P.Frame = { x: 500, y: 232, w: 370, h: 130, x0: 0, x1: rec.T, y0: -rec.scale * 1.1, y1: rec.scale * 1.1 };
    const ticks = shake === "jump" ? [0, 2, 4, 6, 8] : [0, Math.round(rec.T / 4), Math.round(rec.T / 2), Math.round((3 * rec.T) / 4)];
    P.axes(ctx, fa, { xTicks: ticks, yTicks: [0], yLabel: "ground" });
    P.axes(ctx, fb, { xTicks: ticks, yTicks: [0], xLabel: "seconds", yLabel: "pen" });
    P.line(ctx, fa, rec.g, D.COL.sky, 1.4);
    P.line(ctx, fb, rec.pen, D.COL.amber, 1.4);
    if (shake === "quake") {
      P.vline(ctx, fb, rec.tp, D.alpha(D.COL.good, 0.8), "P");
      P.vline(ctx, fb, rec.ts, D.alpha(D.COL.bad, 0.8), "S");
    }
    P.vline(ctx, fa, tNow, D.alpha(D.COL.text, 0.6));
    P.vline(ctx, fb, tNow, D.alpha(D.COL.text, 0.6));
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="A seismograph in outline: a heavy mass on a spring inside a frame that stands on the ground, with a pen on a drum; beside it two traces over time, the movement of the ground and what the pen writes, for a jump next to the instrument or for a distant earthquake with its P and S waves"
      />
      <Controls>
        <Segmented label="What shakes the ground" options={[{ value: "jump", label: "someone jumps beside it" }, { value: "quake", label: "a distant earthquake" }]} value={shake} onChange={(v) => { setShake(v); setFrac(0); }} />
        {shake === "quake" ? <Slider label="Distance of the earthquake" min={50} max={1000} step={10} value={dist} onChange={setDist} fmt={(v) => `${v} km`} /> : null}
        <PickSlider label="The mass's own period of swing" values={[0.2, 0.5, 1, 2, 5, 10, 20]} index={[0.2, 0.5, 1, 2, 5, 10, 20].indexOf(period)} onChange={(i) => setPeriod([0.2, 0.5, 1, 2, 5, 10, 20][i])} fmt={(v) => `${v} s`} />
        <Slider label="Damping" min={0.05} max={1} step={0.05} value={damping} onChange={setDamping} fmt={(v) => fmtNum(v, 2)} />
        <Actions
          actions={[
            { label: running ? "Pause" : "Play the record", onClick: () => { if (frac >= 1) setFrac(0); setRunning(!running); }, active: running },
            { label: "↺ Back to 0", onClick: () => { setRunning(false); setFrac(0); } },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Time on the record" value={`${fmtNum(tNow, 1)} s`} />
        <Readout label="Pen's largest swing, compared with the ground's" value={`${fmtSig((rec.peak / maxGround) * 100, 2)} %`} />
        <Readout label="P wave arrives after" value={shake === "quake" ? `${fmtNum(rec.tp, 1)} s` : "–"} />
        <Readout label="S wave arrives after" value={shake === "quake" ? `${fmtNum(rec.ts, 1)} s` : "–"} />
        <Readout label="Gap between S and P" value={shake === "quake" ? `${fmtNum(gap, 1)} s` : "–"} />
        <Readout label="Distance from the gap (× 8.4 km/s)" value={shake === "quake" ? `${fmtSig(Math.round(gap * 8.4), 3)} km` : "–"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.4 — Planning an observing night. When the Sun sets, when the
 * sky is fully dark (Sun 18° below the horizon) and whether the Moon is
 * in the way, for a latitude, a date and a day of the lunar month.
 * ===================================================================== */

export function ObservingLab() {
  const t = useTl();
  const [lat, setLat] = useState(34);
  const [doy, setDoy] = useState(288);
  const [moonDay, setMoonDay] = useState(3);
  const dec = sunDeclination(doy);
  const half = (h0: number) => hoursAbove(lat, dec, h0) / 2;
  const sunset = 12 + half(-0.83);
  const darkFrom = 12 + half(-18);
  const darkHours = Math.max(0, 24 - 2 * half(-18));
  const elong = (moonDay / 29.53) * 360;
  const lit = (1 - Math.cos(elong * RAD)) / 2;
  const moonrise = (6 + elong / 15) % 24;
  // rough: the Moon is up for about twelve hours from its rising
  const moonUp = (h: number) => (((h - moonrise) % 24) + 24) % 24 < 12.4;
  let moonless = 0;
  if (darkHours > 0) for (let h = darkFrom; h < 48 - darkFrom; h += 0.1) if (!moonUp(h)) moonless += 0.1;
  const never = half(-18) >= 12;

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "the night, from noon to noon");
    const x0 = 40;
    const w = 370;
    const X = (h: number) => x0 + ((h - 12) / 24) * w;
    for (let i = 0; i < 240; i++) {
      const h = 12 + i / 10;
      const a = altAz(lat, dec, (h - 12) * 15).alt;
      const col = a > -0.83 ? "#6fa3d8" : a > -6 ? "#42609a" : a > -12 ? "#283a6b" : a > -18 ? "#172040" : "#03050c";
      D.box(ctx, X(h), 90, w / 240 + 0.6, 70, col);
      if (moonUp(h)) D.box(ctx, X(h), 196, w / 240 + 0.6, 26, `rgba(227,230,234,${(0.25 + 0.75 * lit).toFixed(2)})`);
    }
    D.box(ctx, x0, 90, w, 70, "rgba(0,0,0,0)", D.COL.line);
    D.box(ctx, x0, 196, w, 26, "rgba(0,0,0,0)", D.COL.line);
    for (const h of [12, 18, 24, 30, 36]) D.label(ctx, String(h % 24), X(h), 174, { size: 11.5, color: D.COL.muted, mono: true });
    D.label(ctx, "Sun: day, three steps of twilight, night", 225, 74, { size: 12, color: D.COL.muted, maxW: 380 });
    D.label(ctx, "Moon above the horizon (brighter = fuller)", 225, 238, { size: 12, color: D.COL.muted, maxW: 380 });
    D.label(ctx, never ? "no full darkness on this night" : `${ctl("fully dark for")} ${fmtSpan(darkHours)}`, 225, 290, { size: 15, bold: true, color: never ? D.COL.amber : D.COL.text, maxW: 400 });
    D.label(ctx, `${ctl("of that, without the Moon")}: ${fmtSpan(moonless)}`, 225, 320, { size: 14, color: D.COL.accent, bold: true, maxW: 400 });
    D.label(ctx, "rough times: local solar time, Moon taken as up for twelve hours", 225, 404, { size: 11.5, color: D.COL.muted, maxW: 410 });

    panelTitle(ctx, "the Sun's height through the night", true);
    const f: P.Frame = { x: 512, y: 70, w: 350, h: 280, x0: 12, x1: 36, y0: -90, y1: 90 };
    P.axes(ctx, f, { xTicks: [12, 18, 24, 30, 36], yTicks: [-90, -60, -30, 0, 30, 60, 90], fmtX: (v) => String(v % 24), xLabel: "hours", yLabel: "height, degrees" });
    P.hline(ctx, f, 0, D.alpha(D.COL.good, 0.8));
    P.hline(ctx, f, -18, D.alpha(D.COL.violet, 0.9), "−18°");
    P.curveOf(ctx, f, (h) => altAz(lat, dec, (h - 12) * 15).alt, D.COL.sun, 2.5);
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="A bar for the hours from noon to noon coloured by daylight, twilight and night, with a second bar for the hours the Moon is up; beside it the height of the Sun through the night with the line 18 degrees below the horizon that marks full darkness"
      />
      <Controls>
        <Slider label="Your latitude" min={-66} max={66} step={1} value={lat} onChange={setLat} fmt={(v) => `${fmtNum(v, 0)}°`} />
        <Slider label="Date" min={1} max={365} step={1} value={doy} onChange={setDoy} fmt={(v) => fmtDate(v, t)} />
        <Slider label="Day of the lunar month (0 = New Moon)" min={0} max={29} step={1} value={moonDay} onChange={setMoonDay} fmt={(v) => String(v)} />
      </Controls>
      <Readouts>
        <Readout label="Sunset (local solar time)" value={fmtClock(sunset)} />
        <Readout label="Fully dark from" value={never ? "never tonight" : fmtClock(darkFrom)} tone={never ? "amber" : undefined} />
        <Readout label="Full darkness lasts" value={fmtSpan(darkHours)} />
        <Readout label="Moon's disc is lit" value={`${fmtNum(lit * 100, 0)} %`} />
        <Readout label="Moon rises at about" value={fmtClock(moonrise)} />
        <Readout label="Dark hours without the Moon" value={fmtSpan(moonless)} tone={moonless >= 2 ? "good" : "amber"} />
      </Readouts>
    </>
  );
}

"use client";

import { useState } from "react";
import { Controls, PickSlider, Readout, Readouts, Segmented, Slider, Toggle, useTl } from "@/zenith/components/controls";
import { LabCanvas, backdrop, divider, panelTitle } from "@/zenith/components/labs/common";
import { RAD, norm180 } from "@/zenith/lib/sim/astro";
import { rng } from "@/zenith/lib/sim/rng";
import { clamp, fmtNum, fmtSig } from "@/zenith/lib/sim/helpers";
import * as D from "@/zenith/lib/sim/draw";
import * as P from "@/zenith/lib/sim/plot";

type Ctx = CanvasRenderingContext2D;

/* =====================================================================
 * Lab 1.1 — The camera obscura. A dark room with a hole (or a lens) in
 * one wall. The blur spot is the larger of the hole's own shadow and the
 * diffraction spot 2.44·λ·L/d; brightness goes with (d/L)².
 * ===================================================================== */

const HOLES = [0.5, 1, 2, 3, 5, 10, 20, 50];
const LAMBDA_MM = 550e-6;

/** Heights of the invented skyline, one block per 4° of azimuth between 110° and 200°. */
const BLOCKS = (() => {
  const r = rng(11);
  return Array.from({ length: 23 }, () => 1.2 + r() * 3.2);
})();

/** The invented panorama outside the room: `az` and `alt` in degrees go through `to` onto the screen. */
function panorama(ctx: Ctx, centre: number, to: (dAz: number, alt: number) => [number, number], fov: number) {
  const half = fov / 2 + 4;
  // sky and ground
  const [x0, yTop] = to(-half, fov);
  const [x1, yHor] = to(half, 0);
  const [, yLow] = to(0, -fov);
  ctx.fillStyle = "#6fa3d8";
  ctx.fillRect(x0, yTop, x1 - x0, yHor - yTop);
  ctx.fillStyle = "#4d6b3a";
  ctx.fillRect(x0, yHor, x1 - x0, yLow - yHor);
  // far hills all round
  ctx.fillStyle = "#3f5a56";
  ctx.beginPath();
  ctx.moveTo(...to(-half, 0));
  for (let d = -half; d <= half; d += 1) {
    const az = centre + d;
    ctx.lineTo(...to(d, 1.6 + 1.1 * Math.sin(az * RAD * 3) + 0.7 * Math.sin(az * RAD * 7 + 1)));
  }
  ctx.lineTo(...to(half, 0));
  ctx.fill();
  // a sea horizon to the south-west
  for (let d = -half; d <= half; d += 1) {
    const az = ((centre + d) % 360 + 360) % 360;
    if (az > 215 && az < 265) {
      const [a, b] = to(d, 0.5);
      const [c] = to(d + 1, 0.5);
      ctx.fillStyle = "#2f6f9e";
      ctx.fillRect(a, b, c - a + 0.5, yHor - b);
    }
  }
  // a town of plain blocks to the south-east
  BLOCKS.forEach((h, i) => {
    const d = norm180(110 + i * 4 - centre);
    if (Math.abs(d) > half) return;
    const [a, top] = to(d, h);
    const [b] = to(d + 2.8, h);
    ctx.fillStyle = i % 3 === 0 ? "#c9ced6" : "#9aa3b0";
    ctx.fillRect(a, top, b - a, yHor - top);
  });
  // a mast and three trees
  for (const [az, h, col, wd] of [[150, 9, "#d8dde5", 0.5], [20, 5, "#2e5a2c", 3.2], [38, 4, "#35692f", 2.8], [300, 6, "#2e5a2c", 3.6]] as const) {
    const d = norm180(az - centre);
    if (Math.abs(d) > half) continue;
    const [a, top] = to(d - wd / 2, h);
    const [b] = to(d + wd / 2, h);
    ctx.fillStyle = col;
    if (wd < 1) ctx.fillRect(a, top, b - a, yHor - top);
    else {
      ctx.beginPath();
      ctx.ellipse((a + b) / 2, top + (yHor - top) * 0.4, (b - a) / 2, (yHor - top) * 0.45, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect((a + b) / 2 - (b - a) * 0.06, top + (yHor - top) * 0.6, (b - a) * 0.12, (yHor - top) * 0.4);
    }
  }
}

export function CameraObscuraLab() {
  const t = useTl();
  const [hi, setHi] = useState(3);
  const [depth, setDepth] = useState(3);
  const [lens, setLens] = useState(false);
  const [turret, setTurret] = useState(150);
  const d = HOLES[hi];
  const L = depth * 1000;
  const diffraction = (2.44 * LAMBDA_MM * L) / d;
  const spot = lens ? diffraction : Math.hypot(d, diffraction);
  const best = Math.sqrt(2.44 * LAMBDA_MM * L);
  const fNumber = L / d;
  const rel = ((d / L) * (d / L)) / ((3 / 3000) * (3 / 3000));
  const fov = (2 * Math.atan(500 / L)) / RAD;
  const detail = (spot / L / RAD) * 60;

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "the dark room from the side (not to scale)");
    // outside: a tree; the wall with its opening; the screen
    const wallX = 215;
    const scrX = 215 + 60 + depth * 28;
    const midY = 230;
    D.box(ctx, wallX, 70, scrX - wallX + 14, 320, "#05070c", D.COL.line, 2);
    const gap = clamp(d * 0.6, 3, 26);
    D.box(ctx, wallX - 3, midY - gap / 2, 8, gap, "#6fa3d8");
    if (lens) D.ellipse(ctx, wallX + 1, midY, 5, gap / 2 + 5, D.COL.sky, 2, "rgba(76,201,240,0.25)");
    // the object: an arrow-like tree
    const ox = 70;
    D.wire(ctx, [[ox, midY + 90], [ox, midY - 90]], "#35692f", 5);
    D.disc(ctx, ox, midY - 90, 16, "#35692f");
    D.label(ctx, "top", ox, midY - 118, { size: 12, color: D.COL.good });
    D.label(ctx, "foot", ox, midY + 106, { size: 12, color: D.COL.amber });
    const hit = (oy: number) => midY + ((midY - oy) * (scrX - wallX)) / (wallX - ox);
    for (const [oy, col] of [[midY - 90, D.COL.good], [midY + 90, D.COL.amber]] as const) {
      const y = hit(oy);
      const spread = lens ? 1.5 : clamp(spot * 1.2, 1.5, 30);
      ctx.fillStyle = D.alpha(col, 0.28);
      ctx.beginPath();
      ctx.moveTo(ox, oy);
      ctx.lineTo(wallX, midY - gap / 2);
      ctx.lineTo(scrX, y - spread / 2);
      ctx.lineTo(scrX, y + spread / 2);
      ctx.lineTo(wallX, midY + gap / 2);
      ctx.closePath();
      ctx.fill();
      D.wire(ctx, [[ox, oy], [wallX, midY], [scrX, y]], col, 1.5);
      D.wire(ctx, [[scrX, y - spread / 2 - 2], [scrX, y + spread / 2 + 2]], col, 5);
    }
    D.wire(ctx, [[scrX, 80], [scrX, 380]], D.COL.text, 2);
    D.label(ctx, "screen", scrX, 404, { size: 12, color: D.COL.muted });
    D.label(ctx, lens ? "lens" : "hole", wallX, 56, { size: 12, color: D.COL.muted });
    D.label(ctx, "the picture is upside down", (wallX + scrX) / 2 + 6, 92, { size: 12, color: D.COL.muted, maxW: scrX - wallX - 8 });

    panelTitle(ctx, "the picture on the screen", true);
    const cx = 675;
    const cy = 232;
    const R = 160;
    const blurPx = (spot / 500) * R;
    const K = blurPx < 0.6 ? 1 : 10;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = "#000";
    ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    for (let i = 0; i < K; i++) {
      // an exact average of K copies shifted around the blur spot
      const a = (i / K) * Math.PI * 2;
      const rr = K === 1 ? 0 : (blurPx / 2) * (i % 2 ? 1 : 0.55);
      ctx.save();
      ctx.globalAlpha = 1 / (i + 1);
      ctx.translate(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
      ctx.rotate(Math.PI);
      panorama(ctx, turret, (dAz, alt) => [(dAz / fov) * 2 * R, (-(alt - fov * 0.18) / fov) * 2 * R], fov);
      ctx.restore();
    }
    // dimness, on a compressed scale: the eye adapts over several powers of ten
    const shown = clamp(0.1 + (0.9 * (Math.log10((d / L) * (d / L)) + 8)) / 5.4, 0.08, 1);
    ctx.fillStyle = `rgba(0,0,0,${(1 - shown).toFixed(3)})`;
    ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    ctx.restore();
    D.circle(ctx, cx, cy, R, D.COL.line, 2);
    D.label(ctx, "an invented landscape; brightness drawn on a compressed scale", cx, 412, { size: 11.5, color: D.COL.muted, maxW: 420 });
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="A dark room seen from the side, with light from the top and the foot of a tree crossing in a hole in the wall and landing upside down on a screen; beside it the picture on the screen, an invented landscape that gets sharper or blurrier and brighter or dimmer with the settings"
      />
      <Controls>
        <PickSlider label="Diameter of the opening" values={HOLES} index={hi} onChange={setHi} fmt={(v) => `${v} mm`} />
        <Slider label="Depth of the room (opening to screen)" min={1} max={5} step={0.5} value={depth} onChange={setDepth} fmt={(v) => `${fmtNum(v, 1)} m`} />
        <Toggle label="Lens in the opening (focused on the screen)" value={lens} onChange={setLens} />
        <Slider label="Turn the turret (compass direction)" min={0} max={359} step={1} value={turret} onChange={setTurret} fmt={(v) => `${v}°`} />
      </Controls>
      <Readouts>
        <Readout label="Blur spot on the screen" value={`${fmtSig(spot, 2)} mm`} tone={spot > 8 ? "amber" : undefined} />
        <Readout label="Finest detail it can show" value={`${fmtSig(detail, 2)} ${t("arcminutes")}`} />
        <Readout label="Brightness (3 mm hole at 3 m = 1)" value={`${fmtSig(rel, 2)} ×`} />
        <Readout label="Focal ratio" value={`f/${fNumber >= 1000 ? String(Math.round(fNumber)) : fmtSig(fNumber, 3)}`} />
        <Readout label="Width of the view" value={`${fmtNum(fov, 0)}°`} />
        <Readout label="Sharpest plain hole for this room" value={`${fmtNum(best, 1)} mm`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.2 — Telescopes. Aperture, focal lengths and eyepiece give the
 * magnification, the exit pupil, the light grasp, the faintest star and the
 * resolution limit; a double star shows whether the telescope splits it.
 * ===================================================================== */

const APERTURES = [50, 100, 200, 305, 1000];
const EYEPIECES = [40, 25, 12, 6];
const SEPARATIONS = [0.2, 0.5, 1, 2, 5, 10, 20];
/** Fully dark-adapted pupil of a young eye, in millimetres. */
const PUPIL = 7;

export function TelescopeLab() {
  const [ai, setAi] = useState(1);
  const [ratio, setRatio] = useState(10);
  const [ei, setEi] = useState(1);
  const [si, setSi] = useState(3);
  const [kind, setKind] = useState<"refractor" | "reflector">("refractor");
  const ap = APERTURES[ai];
  const fo = ap * ratio;
  const fe = EYEPIECES[ei];
  const mag = fo / fe;
  const exit = ap / mag;
  const grasp = (ap / PUPIL) ** 2;
  const faintest = 6 + 5 * Math.log10(ap / PUPIL);
  const limit = 138 / ap; // Rayleigh limit in arcseconds for green light
  const sep = SEPARATIONS[si];
  const seenApart = sep * mag >= 120; // the eye needs about two arcminutes to see a gap comfortably
  const split = sep >= limit && seenApart;

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, kind === "refractor" ? "refractor: a lens gathers the light" : "reflector: a curved mirror gathers the light");
    const yc = 220;
    const h = 36 + Math.log10(ap / 50) * 34; // half-height of the beam: larger apertures are drawn larger
    const lo = 250;
    const le = clamp((lo * fe) / fo * 6, 14, 60);
    if (kind === "refractor") {
      const ox = 80;
      const fx = ox + lo;
      const ex = fx + le;
      const out = (h * le) / lo;
      for (const k of [-1, -0.5, 0, 0.5, 1]) {
        D.wire(ctx, [[30, yc + k * h], [ox, yc + k * h], [fx, yc], [ex, yc - k * out], [430, yc - k * out]], D.alpha(D.COL.sun, 0.85), 1.4);
      }
      D.ellipse(ctx, ox, yc, 7, h + 8, D.COL.sky, 2, "rgba(76,201,240,0.22)");
      D.ellipse(ctx, ex, yc, 4, out + 8, D.COL.sky, 2, "rgba(76,201,240,0.22)");
      D.label(ctx, "objective lens", ox + 10, yc - h - 24, { size: 12, color: D.COL.sky, maxW: 150 });
      D.label(ctx, "eyepiece", ex, yc + out + 26, { size: 12, color: D.COL.sky, maxW: 110 });
      D.disc(ctx, fx, yc, 3, D.COL.text);
      D.label(ctx, "focus", fx, yc - 16, { size: 12, color: D.COL.muted });
    } else {
      const mx = 400;
      const fx = mx - lo;
      // light comes in from the left, the mirror on the right sends it back to a small flat mirror and out sideways
      const dx = mx - lo * 0.78;
      const up = lo * 0.22;
      for (const k of [-1, -0.5, 0.5, 1]) {
        const y = yc + k * h;
        const ty = yc + k * h * 0.22;
        D.wire(ctx, [[30, y], [mx, y], [dx, ty], [dx + k * 4, yc - up]], D.alpha(D.COL.sun, 0.85), 1.4);
      }
      ctx.beginPath();
      ctx.arc(mx - 300, yc, 300 + 6, -Math.asin((h + 10) / 306), Math.asin((h + 10) / 306));
      ctx.strokeStyle = D.COL.sky;
      ctx.lineWidth = 5;
      ctx.stroke();
      D.wire(ctx, [[dx - 10, yc + 10], [dx + 10, yc - 10]], D.COL.sky, 4);
      D.ellipse(ctx, dx, yc - up - le * 0.4, 12, 4, D.COL.sky, 2, "rgba(76,201,240,0.22)");
      D.label(ctx, "main mirror", mx - 30, yc + h + 26, { size: 12, color: D.COL.sky, maxW: 140 });
      D.label(ctx, "flat mirror", dx, yc + 30, { size: 12, color: D.COL.sky, maxW: 120 });
      D.label(ctx, "eyepiece", dx, yc - up - le * 0.4 - 16, { size: 12, color: D.COL.sky, maxW: 110 });
      D.dashed(ctx, [[dx, yc], [fx, yc]], D.alpha(D.COL.muted, 0.6), 1, [3, 5]);
    }
    D.label(ctx, "aperture", 44, yc + h + 26, { size: 12, color: D.COL.muted });
    D.wire(ctx, [[22, yc - h], [22, yc + h]], D.COL.muted, 1.5);
    D.label(ctx, "a schematic: lengths and angles are not to scale", 225, 408, { size: 11.5, color: D.COL.muted, maxW: 410 });

    panelTitle(ctx, "a double star at the centre of the field, enlarged", true);
    const cx = 675;
    const cy = 228;
    const R = 150;
    D.disc(ctx, cx, cy, R, "#02040a");
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();
    // 1 px = 6 arcseconds as the eye sees them
    const gapPx = (sep * mag) / 6;
    const blob = clamp(Math.max(limit * mag, 60) / 6, 4, 140);
    const glowA = clamp(0.35 + Math.log10(grasp) * 0.16, 0.3, 1);
    for (const s of [-1, 1]) {
      const g = ctx.createRadialGradient(cx + (s * gapPx) / 2, cy, 0, cx + (s * gapPx) / 2, cy, blob * 1.6);
      g.addColorStop(0, `rgba(255,244,214,${glowA.toFixed(2)})`);
      g.addColorStop(0.45, `rgba(255,230,170,${(glowA * 0.45).toFixed(2)})`);
      g.addColorStop(1, "rgba(255,230,170,0)");
      ctx.fillStyle = g;
      ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    }
    ctx.restore();
    D.circle(ctx, cx, cy, R, D.COL.line, 2);
    D.label(ctx, split ? "two stars" : sep < limit ? "one blob: the aperture is too small" : "one blob: too little magnification", cx, 400, { size: 13, color: split ? D.COL.good : D.COL.amber, bold: true, maxW: 410 });
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="A ray diagram of a telescope, as a refractor with two lenses or as a reflector with a curved mirror, a flat mirror and an eyepiece; beside it the view of a double star that shows as two points or merges into one blob"
      />
      <Controls>
        <Segmented label="Kind of telescope" options={[{ value: "refractor", label: "Refractor" }, { value: "reflector", label: "Reflector" }]} value={kind} onChange={setKind} />
        <PickSlider label="Aperture" values={APERTURES} index={ai} onChange={setAi} fmt={(v) => `${v} mm`} />
        <Slider label="Focal ratio of the objective" min={4} max={15} step={1} value={ratio} onChange={setRatio} fmt={(v) => `f/${v}`} />
        <PickSlider label="Eyepiece focal length" values={EYEPIECES} index={ei} onChange={setEi} fmt={(v) => `${v} mm`} />
        <PickSlider label="Separation of the double star" values={SEPARATIONS} index={si} onChange={setSi} fmt={(v) => `${v}″`} />
      </Controls>
      <Readouts>
        <Readout label="Focal length of the objective" value={`${fo} mm`} />
        <Readout label="Magnification" value={`${fmtSig(mag, 3)} ×`} />
        <Readout label="Exit pupil" value={`${fmtSig(exit, 2)} mm`} tone={exit > PUPIL || exit < 0.5 ? "amber" : undefined} />
        <Readout label="Light gathered, compared with the eye" value={`${fmtSig(grasp, 2)} ×`} />
        <Readout label="Faintest star (dark sky, about)" value={`${fmtNum(faintest, 1)} mag`} />
        <Readout label="Resolution limit" value={`${fmtSig(limit, 2)}″`} />
        <Readout label="Double star" value={split ? "split" : "not split"} tone={split ? "good" : "amber"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.3 — The Tesla coil as two coupled circuits. The charged primary
 * capacitor rings through the primary coil; the magnetic coupling passes
 * the energy to the secondary. The two equations are integrated (RK4).
 * ===================================================================== */

const C1 = 20e-9;
const L2 = 50e-3;
const C2 = 30e-12;
const KC = 0.12;
const R1 = 1.5;
const R2 = 250;
const V0 = 20e3;
/** Our model's threshold: above this peak voltage the spark is drawn reaching the cage. */
const REACH_V = 400e3;

function ringDown(L1: number) {
  const M = KC * Math.sqrt(L1 * L2);
  const det = L1 * L2 - M * M;
  const f = (s: number[]): number[] => {
    const a = -s[0] / C1 - R1 * s[1];
    const b = -s[2] / C2 - R2 * s[3];
    return [s[1], (a * L2 - b * M) / det, s[3], (b * L1 - a * M) / det];
  };
  const dt = 4e-8;
  const steps = 5000;
  let s = [C1 * V0, 0, 0, 0];
  const v1: Array<[number, number]> = [];
  const v2: Array<[number, number]> = [];
  let peak = 0;
  for (let i = 0; i <= steps; i++) {
    if (i % 5 === 0) {
      v1.push([i * dt * 1e6, s[0] / C1 / 1e3]);
      v2.push([i * dt * 1e6, s[2] / C2 / 1e3]);
    }
    peak = Math.max(peak, Math.abs(s[2] / C2));
    const k1 = f(s);
    const k2 = f(s.map((v, j) => v + (dt / 2) * k1[j]));
    const k3 = f(s.map((v, j) => v + (dt / 2) * k2[j]));
    const k4 = f(s.map((v, j) => v + dt * k3[j]));
    s = s.map((v, j) => v + (dt / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
  }
  return { v1, v2, peak };
}

export function TeslaCoilLab() {
  const [l1, setL1] = useState(75);
  const L1 = l1 * 1e-6;
  const f1 = 1 / (2 * Math.PI * Math.sqrt(L1 * C1));
  const f2 = 1 / (2 * Math.PI * Math.sqrt(L2 * C2));
  const { v1, v2, peak } = ringDown(L1);
  const ideal = V0 * Math.sqrt(C1 / C2);
  const share = (C2 * peak * peak) / (C1 * V0 * V0);
  const reaches = peak >= REACH_V;
  const off = (f1 / f2 - 1) * 100;

  const draw = (ctx: Ctx, _dt: number, now: number) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "our model coil inside its cage");
    // cage
    D.box(ctx, 40, 60, 370, 330, "rgba(0,0,0,0)", D.COL.line, 1.5);
    for (let x = 40; x <= 410; x += 37) D.wire(ctx, [[x, 60], [x, 390]], D.alpha(D.COL.line, 0.6), 1);
    // secondary: a tall coil with a ball on top; primary: a few turns at its foot
    const bx = 225;
    for (let y = 150; y < 350; y += 5) D.wire(ctx, [[bx - 20, y], [bx + 20, y + 2.5]], D.COL.amber, 1.5);
    D.disc(ctx, bx, 128, 24, "#b9772f");
    D.circle(ctx, bx, 128, 24, D.COL.amber, 2);
    for (let i = 0; i < 4; i++) D.ellipse(ctx, bx, 356 - i * 4, 52 + i * 8, 8, D.COL.sky, 2.5);
    D.label(ctx, "secondary coil", bx + 84, 250, { size: 12, color: D.COL.amber, maxW: 110 });
    D.label(ctx, "primary coil", bx - 110, 366, { size: 12, color: D.COL.sky, maxW: 110 });
    // the discharge: a jagged path from the ball towards the cage, as long as the voltage allows
    const reach = clamp(peak / REACH_V, 0, 1.25) * 160;
    const r = rng(Math.floor(now * 9));
    for (let b = 0; b < 3; b++) {
      const ang = -0.5 + b * 0.5 + (r() - 0.5) * 0.3;
      const side = b === 1 ? 0 : b === 0 ? -1 : 1;
      let x = bx + side * 20;
      let y = 128 - (side === 0 ? 22 : 8);
      const pts: Array<[number, number]> = [[x, y]];
      const len = reach * (0.6 + 0.4 * r());
      for (let d = 0; d < len; d += 12) {
        x += (side === 0 ? Math.sin(ang) : side * Math.cos(ang * 0.6)) * 12 + (r() - 0.5) * 10;
        y += (side === 0 ? -Math.cos(ang) : Math.sin(ang * 0.6)) * 12 + (r() - 0.5) * 10;
        pts.push([clamp(x, 42, 408), clamp(y, 62, 388)]);
      }
      if (pts.length > 1) {
        D.wire(ctx, pts, "rgba(190,170,255,0.35)", 5);
        D.wire(ctx, pts, "#efe9ff", 1.6);
      }
    }
    D.label(ctx, reaches ? "the discharge reaches the cage" : "the discharge falls short of the cage", 225, 412, { size: 13, color: reaches ? D.COL.good : D.COL.amber, bold: true, maxW: 410 });

    panelTitle(ctx, "voltage after the spark gap fires", true);
    const fa: P.Frame = { x: 520, y: 64, w: 350, h: 120, x0: 0, x1: 200, y0: -22, y1: 22 };
    const fb: P.Frame = { x: 520, y: 236, w: 350, h: 130, x0: 0, x1: 200, y0: -560, y1: 560 };
    P.axes(ctx, fa, { xTicks: [0, 50, 100, 150, 200], yTicks: [-20, 0, 20], yLabel: "primary, kV" });
    P.line(ctx, fa, v1, D.COL.sky, 1.6);
    P.axes(ctx, fb, { xTicks: [0, 50, 100, 150, 200], yTicks: [-500, 0, 500], xLabel: "time in millionths of a second", yLabel: "secondary, kV" });
    P.hline(ctx, fb, REACH_V / 1e3, D.alpha(D.COL.good, 0.7));
    P.hline(ctx, fb, -REACH_V / 1e3, D.alpha(D.COL.good, 0.7));
    P.line(ctx, fb, v2, D.COL.amber, 1.6);
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="A Tesla coil drawn inside a metal cage, with a discharge from the ball on top that grows or shrinks with the tuning; beside it the voltage of the primary and of the secondary circuit over a fifth of a thousandth of a second"
      />
      <Controls>
        <Slider label="Primary coil: turns in use (inductance)" min={30} max={150} step={1} value={l1} onChange={setL1} fmt={(v) => `${v} µH`} />
      </Controls>
      <Readouts>
        <Readout label="Primary circuit rings at" value={`${fmtNum(f1 / 1e3, 1)} kHz`} />
        <Readout label="Secondary circuit rings at" value={`${fmtNum(f2 / 1e3, 1)} kHz`} />
        <Readout label="Primary is off tune by" value={`${fmtNum(off, 1)} %`} tone={Math.abs(off) < 4 ? "good" : "amber"} />
        <Readout label="Peak voltage on the ball" value={`${fmtNum(peak / 1e3, 0)} kV`} />
        <Readout label="Limit with no losses, in tune" value={`${fmtNum(ideal / 1e3, 0)} kV`} />
        <Readout label="Energy that reached the secondary" value={`${fmtNum(share * 100, 0)} %`} />
        <Readout label="Reaches the cage" value={reaches ? "yes" : "no"} tone={reaches ? "good" : "amber"} />
      </Readouts>
    </>
  );
}

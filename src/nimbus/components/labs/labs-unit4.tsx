"use client";

import { useRef, useState } from "react";
import SimCanvas, { hitRadius, type PointerInfo, type SimView } from "@/shared/SimCanvas";
import { pickTarget, TouchHint, useTightTouch } from "@/nimbus/components/labs/touch";
import { Controls, Readout, Readouts, Segmented, Slider, useTl } from "@/nimbus/components/controls";
import { clamp, rng } from "@/nimbus/lib/sim/helpers";
import * as D from "@/nimbus/lib/sim/draw";
import { parcelProfile } from "./thermo";

/* =====================================================================
 * Lab 4.1 — Release a parcel: an editable sounding, the parcel path from
 * the ground with CAPE and CIN shaded, and a parcel you lift and release
 * to watch buoyancy act on it.
 * ===================================================================== */

const TOP = 12;
const SOUNDINGS: Record<string, { env: number[]; td: number }> = {
  stable: { env: [12, 9, 6.5, 4, 1.5, -1, -4, -8, -13, -19, -25, -31, -37], td: 6 },
  summer: { env: [30, 20.5, 13.5, 7.5, 1, -5.5, -12.5, -19.5, -27, -35, -43, -50, -49], td: 18 },
  capped: { env: [27, 18.5, 17.5, 12, 5, -2, -9, -16.5, -24.5, -33, -41, -49, -48], td: 18 },
};
const DZ = 0.01;

function envAt(env: number[], z: number): number {
  const i = clamp(Math.floor(z), 0, TOP - 1);
  const f = z - i;
  return env[i] + (env[i + 1] - env[i]) * f;
}

export function SoundingLab() {
  const tl = useTl();
  const [env, setEnv] = useState<number[]>(SOUNDINGS.summer.env);
  const [td, setTd] = useState(SOUNDINGS.summer.td);
  const [preset, setPreset] = useState("summer");
  const parcel = useRef({ z: 0, w: 0, free: false, trail: [] as number[], maxZ: 0 });
  const grab = useRef<"parcel" | number | null>(null);
  const grabOff = useRef(0);
  // the profile's nodes are one kilometre apart: 32 canvas units
  const [tight, watchTouch] = useTightTouch(380 / TOP);
  const [status, setStatus] = useState("lift the parcel and let go");

  const T0 = env[0];
  const path = parcelProfile(T0, Math.min(td, T0), TOP, DZ);
  const Tp = (z: number) => path.T[clamp(Math.round(z / DZ), 0, path.T.length - 1)];

  // CAPE (all positive area), CIN (negative area below the first positive layer above the ground), LFC, EL
  let cape = 0;
  let cin = 0;
  let lfc = NaN;
  let el = NaN;
  for (let i = 1; i < path.T.length; i++) {
    const z = i * DZ;
    const te = envAt(env, z);
    const b = (9.81 * (path.T[i] - te)) / (te + 273.15);
    if (b > 0) {
      cape += b * DZ * 1000;
      if (isNaN(lfc) && z > 0.05) lfc = z;
      el = z;
    } else if (isNaN(lfc)) cin += b * DZ * 1000;
  }
  const lapse03 = (env[0] - env[3]) / 3;
  let inversion = false;
  for (let i = 0; i < 6; i++) if (env[i + 1] > env[i]) inversion = true;
  const verdict = inversion
    ? "inversion: a stable lid"
    : lapse03 > 9.8
      ? "absolutely unstable"
      : lapse03 > 5.5
        ? "conditionally unstable"
        : "absolutely stable";

  const GX = 70;
  const GW = 520;
  const tMin = -60;
  const tMax = 40;
  const X = (c: number) => GX + ((c - tMin) / (tMax - tMin)) * GW;
  const Tx = (x: number) => tMin + ((x - GX) / GW) * (tMax - tMin);
  const Y = (z: number) => 410 - (z / TOP) * 380;
  const Zy = (y: number) => clamp(((410 - y) / 380) * TOP, 0, TOP);

  const draw = (ctx: CanvasRenderingContext2D, dt: number, _t: number, view: SimView) => {
    watchTouch(view);
    const pc = parcel.current;
    if (pc.free) {
      const steps = 40;
      const h = (dt * 90) / steps; // speeded up: 1 s shows 90 s
      for (let k = 0; k < steps; k++) {
        const te = envAt(env, pc.z);
        const b = (9.81 * (Tp(pc.z) - te)) / (te + 273.15);
        pc.w += (b - 0.012 * pc.w) * h;
        pc.z += (pc.w * h) / 1000;
        if (pc.z <= 0) {
          pc.z = 0;
          pc.w = Math.max(0, pc.w);
        }
        if (pc.z >= TOP) {
          pc.z = TOP;
          pc.w = 0;
        }
      }
      pc.maxZ = Math.max(pc.maxZ, pc.z);
      pc.trail.push(pc.z);
      if (pc.trail.length > 300) pc.trail.shift();
      if (Math.abs(pc.w) < 0.05 && pc.trail.length > 60) {
        pc.free = false;
        const msg = pc.z < 0.3 ? "sank back to the ground" : pc.maxZ > path.lcl ? "rose into cloud and stopped" : "rose and stopped below cloud base";
        if (msg !== status) setStatus(msg);
      }
    }

    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 600, 420);
    D.axes(ctx, GX, Y(TOP), GW, Y(0) - Y(TOP), "temperature (°C)", "height (km)");
    for (let c = -60; c <= 40; c += 20) {
      D.dashed(ctx, [[X(c), Y(TOP)], [X(c), Y(0)]], "rgba(143,160,179,0.14)", 1, [2, 4]);
      D.label(ctx, `${c}`, X(c), Y(0) + 9, { size: 9, color: D.COL.muted, mono: true });
    }
    for (let z = 0; z <= TOP; z += 2) D.label(ctx, `${z}`, GX - 6, Y(z), { size: 9, color: D.COL.muted, align: "right", mono: true });
    // reference: a dry adiabat through the surface
    D.dashed(ctx, [[X(T0), Y(0)], [X(T0 - 9.8 * 6), Y(6)]], "rgba(242,109,109,0.25)", 1, [4, 4]);
    // shaded CAPE and CIN
    for (let i = 1; i < path.T.length; i += 3) {
      const z = i * DZ;
      const te = envAt(env, z);
      const tp = path.T[i];
      if (tp > te) {
        ctx.fillStyle = "rgba(246,178,107,0.35)";
        ctx.fillRect(X(te), Y(z) - 1, X(tp) - X(te), 2.6);
      } else if (isNaN(lfc) || z < lfc) {
        ctx.fillStyle = "rgba(90,169,240,0.22)";
        ctx.fillRect(X(tp), Y(z) - 1, X(te) - X(tp), 2.6);
      }
    }
    // environment and parcel path
    D.curve(ctx, env.map((c, i) => [X(c), Y(i)]), D.COL.warm, 2.5);
    env.forEach((c, i) => D.dot(ctx, X(c), Y(i), grab.current === i ? 7 : 5, D.COL.warm));
    D.curve(ctx, path.T.map((c, i) => [X(c), Y(i * DZ)]), D.COL.accent, 2);
    const tdLine = path.Td.slice(0, isFinite(path.lcl) ? Math.round(path.lcl / DZ) + 1 : path.Td.length);
    D.curve(ctx, tdLine.map((c, i) => [X(c), Y(i * DZ)]), D.COL.cold, 1.5);
    if (isFinite(path.lcl)) {
      D.dashed(ctx, [[GX, Y(path.lcl)], [GX + GW, Y(path.lcl)]], "rgba(230,236,243,0.45)", 1);
      D.label(ctx, "cloud base (LCL)", GX + GW - 4, Y(path.lcl) - 8, { size: 9, color: D.COL.cloud, align: "right" });
    }
    if (!isNaN(el)) {
      D.dashed(ctx, [[GX, Y(el)], [GX + GW, Y(el)]], "rgba(246,178,107,0.5)", 1);
      D.label(ctx, "cloud top (equilibrium level)", GX + GW - 4, Y(el) - 8, { size: 9, color: D.COL.amber, align: "right" });
    }
    D.label(ctx, "environment", X(env[9]) - 10, Y(9) + 2, { size: 10, color: D.COL.warm, align: "right" });
    D.label(ctx, "parcel", X(path.T[Math.round(7 / DZ)]) - 8, Y(7), { size: 10, color: D.COL.accent, align: "right" });

    // the parcel itself
    const pz = pc.z;
    const px = X(Tp(pz));
    D.glow(ctx, px, Y(pz), 16, D.COL.accent, 0.5);
    D.dot(ctx, px, Y(pz), 8, pz > path.lcl ? D.COL.cloud : D.COL.accent);
    D.ring(ctx, px, Y(pz), 8, "#2a2203", 1.5);
    if (!pc.free && pc.trail.length === 0) {
      const right = px < 470;
      D.label(ctx, "drag me up", px + (right ? 12 : -12), Y(pz) - 12, { size: 10, color: D.COL.accent, align: right ? "left" : "right" });
    }

    /* ---- the column view ---- */
    D.panel(ctx, 620, 10, 270, 420);
    D.label(ctx, "what the sky does", 755, 26, { size: 12, bold: true, color: D.COL.accent });
    const cx = 755;
    const colY = (z: number) => 400 - (z / TOP) * 350;
    ctx.fillStyle = D.COL.ground;
    ctx.fillRect(630, 400, 250, 20);
    // the cloud the parcel built
    if (pc.maxZ > path.lcl) {
      const top = Math.min(pc.maxZ, TOP);
      for (let z = path.lcl; z <= top; z += 0.25) D.glow(ctx, cx + Math.sin(z * 3) * 6, colY(z), 26 + (top - path.lcl) * 2, "rgba(230,236,243,1)", 0.8);
      if (top > 8) {
        ctx.fillStyle = "rgba(225,232,240,0.85)";
        ctx.beginPath();
        ctx.ellipse(cx + 20, colY(top), 90, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        D.label(ctx, "anvil", cx + 96, colY(top) - 14, { size: 9, color: D.COL.text, align: "right" });
      }
    }
    // trail
    D.curve(ctx, pc.trail.map((z, i) => [640 + (i / 300) * 230, colY(z)]), "rgba(253,224,71,0.6)", 1.2);
    D.dot(ctx, cx, colY(pz), 7, D.COL.accent);
    D.label(ctx, tl(status), cx, 46, { size: 11, color: D.COL.text, maxW: 250 });
    D.label(ctx, `${tl("w")} = ${pc.w.toFixed(1)} m/s`, cx, 64, { size: 11, mono: true, color: D.COL.muted });
  };

  const onDown = (p: PointerInfo) => {
    const pc = parcel.current;
    const pz = pc.z;
    // The parcel (first, so it wins where it sits on a node) and the nodes of the
    // environment profile: the nearest one within a finger's reach is grabbed.
    const hit = pickTarget(p, [{ x: X(Tp(pz)), y: Y(pz), r: 18 }, ...env.map((c, i) => ({ x: X(c), y: Y(i), r: 16 }))]);
    // level with the parcel but off to the side still lifts it
    const band = hit === -1 && p.x < 620 && Math.abs(p.y - Y(pz)) < hitRadius(p, 12, 12);
    if (hit === 0 || band) {
      grab.current = "parcel";
      // grabbed a little off-centre, it keeps that offset instead of jumping under the finger
      grabOff.current = hit === 0 ? Y(pz) - p.y : 0;
      pc.free = false;
      pc.w = 0;
      pc.trail = [];
      pc.maxZ = pz;
    } else if (hit > 0) {
      grab.current = hit - 1;
      grabOff.current = X(env[hit - 1]) - p.x;
    }
  };
  const onMove = (p: PointerInfo) => {
    const g = grab.current;
    if (g === "parcel") {
      parcel.current.z = Math.round(Zy(p.y + grabOff.current) * 100) / 100;
      parcel.current.maxZ = Math.max(parcel.current.maxZ, parcel.current.z);
    } else if (typeof g === "number") {
      const next = env.slice();
      next[g] = clamp(Math.round(Tx(p.x + grabOff.current) * 2) / 2, tMin, tMax);
      setEnv(next);
      setPreset("");
    }
  };
  const onUp = () => {
    if (grab.current === "parcel") {
      const pc = parcel.current;
      pc.free = true;
      pc.w = 0;
      pc.trail = [pc.z];
      setStatus("released…");
    }
    grab.current = null;
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        label="A temperature-height sounding with the environment's profile, the path of a parcel lifted from the ground, shaded CAPE and CIN, and a parcel you lift and release"
      />
      <TouchHint show={tight} />
      <Controls>
        <Segmented
          label="Sounding"
          options={[
            { value: "stable", label: "stable day" },
            { value: "summer", label: "summer afternoon" },
            { value: "capped", label: "capped morning" },
          ]}
          value={preset}
          onChange={(v) => {
            setPreset(v);
            setEnv(SOUNDINGS[v].env);
            setTd(SOUNDINGS[v].td);
            parcel.current = { z: 0, w: 0, free: false, trail: [], maxZ: 0 };
            setStatus("lift the parcel and let go");
          }}
        />
        <Slider
          label="Surface temperature"
          min={0}
          max={40}
          step={0.5}
          value={T0}
          onChange={(v) => {
            const next = env.slice();
            next[0] = v;
            setEnv(next);
          }}
          fmt={(v) => `${v.toFixed(1)} °C`}
        />
        <Slider label="Surface dew point" min={-10} max={26} step={0.5} value={Math.min(td, T0)} onChange={setTd} fmt={(v) => `${Math.min(v, T0).toFixed(1)} °C`} />
      </Controls>
      <Readouts>
        <Readout label="Lapse rate, 0–3 km" value={`${lapse03.toFixed(1)} °C/km`} />
        <Readout label="Stability" value={verdict} tone="amber" />
        <Readout label="Cloud base (LCL)" value={isFinite(path.lcl) ? `${(path.lcl * 1000).toFixed(0)} m` : "none"} />
        <Readout label="CAPE" value={`${Math.round(cape)} J/kg`} tone="good" />
        <Readout label="CIN" value={isNaN(lfc) ? "no free convection" : `${Math.round(cin)} J/kg`} />
        <Readout label="Parcel" value={status} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.2 — Build a storm: moisture, lapse rate and shear set CAPE and the
 * storm mode; an observer counts from flash to bang.
 * ===================================================================== */

type Mode = "none" | "cumulus" | "single" | "multi" | "super";

export function StormBuilderLab() {
  const tl = useTl();
  const [dew, setDew] = useState(17);
  const [lapse, setLapse] = useState(7);
  const [shear, setShear] = useState(5);
  const [dist, setDist] = useState(6);
  const flash = useRef({ at: -1, heard: false, count: 0 });

  const cape = Math.max(0, 700 * (lapse - 5.5)) * Math.max(0, dew - 6) / 10;
  let mode: Mode;
  if (cape < 60) mode = "none";
  else if (cape < 250) mode = "cumulus";
  else if (shear < 10) mode = "single";
  else if (shear < 20 || cape < 800) mode = "multi";
  else mode = "super";
  const w = 0.5 * Math.sqrt(2 * cape);
  const hailCm = mode === "none" || mode === "cumulus" ? 0 : Math.min(10, ((w * (mode === "super" ? 1.25 : 1)) / 14.5) ** 2);
  const topKm = Math.min(15, 6 + cape / 450);
  const tornado = mode === "super" && dew >= 18;
  const NAMES: Record<Mode, string> = {
    none: "no convection",
    cumulus: "fair-weather cumulus",
    single: "single-cell thunderstorm",
    multi: "multicell cluster",
    super: "supercell",
  };
  const LIFE: Record<Mode, string> = {
    none: "—",
    cumulus: "clouds come and go",
    single: "30–60 minutes",
    multi: "hours, as cells replace one another",
    super: "1–4 hours, one rotating storm",
  };
  const delay = (dist * 1000) / 343;

  const draw = (ctx: CanvasRenderingContext2D, _dt: number, t: number) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    const g = ctx.createLinearGradient(0, 0, 0, 390);
    g.addColorStop(0, "#14284a");
    g.addColorStop(1, "#4a6f98");
    ctx.fillStyle = g;
    ctx.fillRect(10, 10, 600, 380);
    ctx.fillStyle = D.COL.ground;
    ctx.fillRect(10, 390, 600, 40);
    const Y = (km: number) => 390 - km * 24;
    const base = 1.2;
    // wind profile at the left
    for (let k = 0; k <= 6; k += 2) {
      const u = 4 + (shear * k) / 6;
      D.arrow(ctx, 22, Y(k * 2), 22 + u * 2.2, Y(k * 2), D.COL.text, 1.5, 6);
    }
    D.label(ctx, "wind", 22, Y(12.6), { size: 9, color: D.COL.text, align: "left" });

    const cell = (cx: number, phase: number, scale: number) => {
      // phase 0..1: cumulus → mature → dissipating
      const grow = clamp(phase / 0.35, 0, 1);
      const top = base + (topKm - base) * grow * scale;
      const tilt = shear * 4;
      const fade = phase > 0.75 ? 1 - (phase - 0.75) / 0.25 : 1;
      for (let z = base; z <= top; z += 0.4) {
        const f = (z - base) / Math.max(0.1, topKm - base);
        D.glow(ctx, cx + tilt * f + Math.sin(z * 2.3 + cx) * 4, Y(z), 26 + 10 * Math.sin(z), `rgba(${phase > 0.35 ? "200,208,218" : "236,241,247"},1)`, 0.85 * fade);
      }
      if (grow >= 1 && phase < 0.95) {
        ctx.fillStyle = `rgba(222,229,238,${0.85 * fade})`;
        ctx.beginPath();
        ctx.ellipse(cx + tilt + 30 + shear * 2, Y(top), 70 + shear * 3, 10, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // rain shaft and lightning in the mature stage
      if (phase > 0.35 && phase < 0.85) {
        for (let k = 0; k < 14; k++) D.wire(ctx, [[cx - 20 + k * 3 + tilt * 0.1, Y(base)], [cx - 24 + k * 3 + tilt * 0.1, Y(0)]], "rgba(124,196,255,0.5)", 1.2);
        // gust front
        const gf = (phase - 0.35) * 160;
        D.arrow(ctx, cx + 10, Y(0.2), cx + 30 + gf, Y(0.2), "rgba(124,196,255,0.9)", 2, 7);
        D.arrow(ctx, cx - 10, Y(0.2), cx - 30 - gf * 0.5, Y(0.2), "rgba(124,196,255,0.6)", 1.5, 6);
      }
      return { top, fade };
    };

    let stage = "";
    if (mode === "cumulus") {
      for (let k = 0; k < 5; k++) for (let z = base; z < base + 1 + (k % 2) * 0.6; z += 0.3) D.glow(ctx, 110 + k * 100, Y(z), 26, "rgba(240,245,250,1)", 0.85);
    } else if (mode === "single") {
      const phase = (t / 20) % 1;
      cell(300, phase, 1);
      stage = phase < 0.35 ? "cumulus stage" : phase < 0.75 ? "mature stage" : "dissipating stage";
    } else if (mode === "multi") {
      for (let k = 0; k < 4; k++) cell(170 + k * 110, ((t / 20) + k * 0.25) % 1, 0.85);
      stage = "new cells keep forming on the gust front";
    } else if (mode === "super") {
      cell(260, 0.5, 1);
      // rotating wall cloud and mesocyclone marker
      ctx.strokeStyle = "rgba(253,224,71,0.8)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(250, Y(3.5), 40, 12, 0, t * 2, t * 2 + Math.PI * 1.6);
      ctx.stroke();
      D.label(ctx, "rotating updraft (mesocyclone)", 250, Y(5.2), { size: 10, color: D.COL.accent, bold: true });
      ctx.fillStyle = "rgba(90,100,115,0.9)";
      ctx.fillRect(225, Y(base), 50, 12);
      if (tornado) {
        D.poly(ctx, [[240, Y(base) + 12], [260, Y(base) + 12], [253 + Math.sin(t * 3) * 3, Y(0)], [249 + Math.sin(t * 3) * 3, Y(0)]], "rgba(120,128,140,0.9)");
        D.label(ctx, "tornado possible", 300, Y(0.6), { size: 10, color: D.COL.bad, bold: true, align: "left" });
      }
      stage = "one long-lived rotating storm";
    }
    // lightning flashes
    const mature = mode === "super" || mode === "multi" || (mode === "single" && ((t / 20) % 1) > 0.35 && ((t / 20) % 1) < 0.8);
    const fl = flash.current;
    if (mature && (fl.at < 0 || t - fl.at > Math.max(6, (delay / 5) + 3))) {
      fl.at = t;
      fl.heard = false;
    }
    if (fl.at > 0 && t - fl.at < 0.18 && mature) {
      const r = rng(Math.floor(fl.at * 10));
      const pts: Array<[number, number]> = [[300 + r() * 40 - 20, Y(base + 2)]];
      for (let k = 0; k < 6; k++) pts.push([pts[k][0] + r() * 24 - 12, pts[k][1] + (Y(0) - Y(base + 2)) / 6]);
      D.wire(ctx, pts, "#fff8b0", 2.5);
      ctx.fillStyle = "rgba(255,255,255,0.12)";
      ctx.fillRect(10, 10, 600, 380);
    }
    if (stage) D.label(ctx, tl(stage), 310, 26, { size: 12, bold: true, color: D.COL.text, maxW: 560 });
    D.label(ctx, tl(NAMES[mode]), 310, 44, { size: 11, color: D.COL.accent, maxW: 560 });

    /* ---- flash to bang ---- */
    D.panel(ctx, 620, 10, 270, 420);
    D.label(ctx, "flash to bang", 755, 26, { size: 12, bold: true, color: D.COL.accent });
    // a strip: storm on the left, observer at the distance
    const sx0 = 640;
    const sw = 230;
    const ox = sx0 + (dist / 20) * sw;
    ctx.fillStyle = "#1c2a1c";
    ctx.fillRect(630, 120, 250, 14);
    D.glow(ctx, sx0, 100, 26, "rgba(200,208,218,1)", 0.9);
    D.label(ctx, "storm", sx0, 74, { size: 9, color: D.COL.muted });
    D.dot(ctx, ox, 112, 5, D.COL.accent);
    D.label(ctx, "you", ox, 148, { size: 9, color: D.COL.accent });
    for (const k of [0, 5, 10, 15, 20]) D.label(ctx, `${k}`, sx0 + (k / 20) * sw, 162, { size: 8, color: D.COL.muted, mono: true });
    D.label(ctx, "km", 755, 176, { size: 8, color: D.COL.muted });
    let counted = 0;
    if (fl.at > 0 && mature) {
      // the sound front, shown 5× faster than reality; the count is real seconds
      const realS = (t - fl.at) * 5;
      counted = Math.min(realS, delay);
      const front = sx0 + ((realS * 0.343) / 20) * sw;
      if (front < ox + 4) D.ring(ctx, sx0, 112, Math.max(2, front - sx0), "rgba(253,224,71,0.5)", 1.5);
      else fl.heard = true;
    }
    D.meter(ctx, 640, 190, 230, "seconds counted", `${counted.toFixed(0)} s`, D.COL.accent);
    D.meter(ctx, 640, 240, 230, "distance = seconds ÷ 3", fl.heard ? `${(counted / 3).toFixed(1)} km` : "…", D.COL.good);
    D.wrapText(ctx, fl.heard ? (dist <= 10 ? "Within striking distance: go indoors now." : "Out of earshot soon — but keep watching the sky.") : "Waiting for the thunder…", 640, 300, 230, 15, { size: 11, color: fl.heard && dist <= 10 ? D.COL.bad : D.COL.text });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A thunderstorm built from moisture, instability and wind shear, shown as a single cell, multicell cluster or supercell, with a flash-to-bang counter for an observer"
      />
      <Controls>
        <Slider label="Low-level moisture (dew point)" min={6} max={24} step={0.5} value={dew} onChange={setDew} fmt={(v) => `${v.toFixed(1)} °C`} />
        <Slider label="Lapse rate aloft" min={5} max={8.5} step={0.1} value={lapse} onChange={setLapse} fmt={(v) => `${v.toFixed(1)} °C/km`} />
        <Slider label="Wind shear, 0–6 km" min={0} max={35} step={1} value={shear} onChange={setShear} fmt={(v) => `${v} m/s`} />
        <Slider label="Observer's distance" min={1} max={20} step={0.5} value={dist} onChange={setDist} fmt={(v) => `${v.toFixed(1)} km`} />
      </Controls>
      <Readouts>
        <Readout label="CAPE (estimate)" value={`${Math.round(cape)} J/kg`} />
        <Readout label="Storm type" value={NAMES[mode]} tone="amber" />
        <Readout label="Updraft" value={mode === "none" ? "—" : `${w.toFixed(0)} m/s`} />
        <Readout label="Largest hail" value={hailCm >= 0.5 ? `${hailCm.toFixed(1)} cm` : "none"} tone={hailCm >= 2 ? "warn" : undefined} />
        <Readout label="Cloud top" value={mode === "none" ? "—" : `${(mode === "cumulus" ? 2.5 : topKm).toFixed(1)} km`} />
        <Readout label="Lives for" value={LIFE[mode]} />
        <Readout label="Thunder delay" value={`${delay.toFixed(0)} s`} tone="good" />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.3 — Spin up a cyclone: a toy intensity model with a sea-
 * temperature ceiling (an empirical Atlantic maximum potential intensity),
 * latitude and shear limits, and landfall decay.
 * ===================================================================== */

const CATS: Array<[number, string]> = [
  [252, "category 5"],
  [209, "category 4"],
  [178, "category 3"],
  [154, "category 2"],
  [119, "category 1"],
  [63, "tropical storm"],
  [0, "tropical depression"],
];
const catOf = (v: number) => (CATS.find(([min]) => v >= min) ?? CATS[CATS.length - 1])[1];

/** Empirical maximum potential intensity (DeMaria & Kaplan 1994), km/h. */
const mpi = (sst: number) => (28.2 + 55.8 * Math.exp(0.1813 * (sst - 30))) * 3.6;
/** Central pressure from wind (Atkinson & Holliday 1977), hPa. */
const pressureOf = (kmh: number) => 1010 - Math.pow(kmh / 1.852 / 6.7, 1 / 0.644);

export function CycloneLab() {
  const tl = useTl();
  const [sst, setSst] = useState(29);
  const [lat, setLat] = useState(15);
  const [hemi, setHemi] = useState<"north" | "south">("north");
  const [shear, setShear] = useState(4);
  const [where, setWhere] = useState<"ocean" | "land">("ocean");
  const [running, setRunning] = useState(true);
  const st = useRef({ v: 45, hours: 0, x: 420, spin: 0, hist: [45] as number[] });
  // what the readouts announce, refreshed every six simulated hours
  const [shown, setShown] = useState({ v: 45, hours: 0 });

  const latOk = clamp((lat - 4) / 4, 0, 1);
  const shearOk = clamp(1 - (shear - 6) / 12, 0, 1);
  const warm = sst >= 26.5;
  const target = where === "land" || !warm ? 0 : mpi(sst) * 0.85 * latOk * shearOk;

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    const s = st.current;
    if (running) {
      const hrs = dt * 3; // one second ≈ three hours
      const tau = where === "land" ? 10 : target > s.v ? 30 : 20;
      s.v += ((target - s.v) * hrs) / tau;
      s.v = Math.max(15, s.v);
      s.hours += hrs;
      const tx = where === "land" ? 130 : 420;
      s.x += (tx - s.x) * Math.min(1, hrs / 12);
      if (Math.floor(s.hours / 3) !== Math.floor((s.hours - hrs) / 3)) {
        s.hist.push(s.v);
        if (s.hist.length > 120) s.hist.shift();
      }
      if (Math.floor(s.hours / 6) !== Math.floor((s.hours - hrs) / 6)) setShown({ v: s.v, hours: s.hours });
    }
    const sense = hemi === "north" ? -1 : 1; // screen angle sense: counter-clockwise in the north
    s.spin += dt * sense * (0.4 + s.v / 120);

    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    // ocean coloured by temperature, land on the left
    const warmth = clamp((sst - 22) / 9, 0, 1);
    ctx.fillStyle = `rgb(${Math.round(20 + 60 * warmth)},${Math.round(70 + 20 * warmth)},${Math.round(130 - 30 * warmth)})`;
    ctx.fillRect(10, 10, 600, 420);
    ctx.fillStyle = "#4b5a3a";
    ctx.beginPath();
    ctx.moveTo(10, 10);
    ctx.lineTo(170, 10);
    ctx.bezierCurveTo(150, 140, 200, 260, 160, 430);
    ctx.lineTo(10, 430);
    ctx.fill();
    D.label(ctx, "land", 60, 30, { size: 11, color: D.COL.text, bold: true });
    D.label(ctx, `${tl("sea surface")} ${sst.toFixed(1)} °C`, 590, 26, { size: 11, color: D.COL.text, align: "right" });

    // the storm
    const cx = s.x;
    const cy = 220;
    const R = 40 + s.v * 0.6;
    const org = clamp((s.v - 30) / 90, 0, 1);
    const offset = shear * 3.5; // convection blown downshear (east)
    for (let arm = 0; arm < 4; arm++) {
      const pts: Array<[number, number]> = [];
      for (let k = 0; k < 60; k++) {
        const a = s.spin + (arm * Math.PI) / 2 + sense * k * 0.09 * -1;
        const r = 12 + k * (R / 45);
        pts.push([cx + offset * (k / 60) + r * Math.cos(a), cy + r * Math.sin(a) * 0.95]);
      }
      ctx.strokeStyle = `rgba(235,240,248,${0.25 + 0.6 * org})`;
      ctx.lineWidth = 6 + 10 * org;
      ctx.lineCap = "round";
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
      ctx.stroke();
    }
    D.glow(ctx, cx + offset * 0.4, cy, R * 0.9, "rgba(235,240,248,1)", 0.5 + 0.4 * org);
    if (s.v >= 119 && shear < 14) {
      const eye = clamp(26 - (s.v - 119) / 10, 9, 26);
      D.dot(ctx, cx, cy, eye, `rgb(${Math.round(20 + 60 * warmth)},${Math.round(70 + 20 * warmth)},${Math.round(130 - 30 * warmth)})`);
      D.ring(ctx, cx, cy, eye + 3, "rgba(255,255,255,0.9)", 4);
      D.label(ctx, "eye", cx, cy, { size: 9, color: D.COL.text });
    }
    D.label(ctx, tl(hemi === "north" ? "turns counter-clockwise" : "turns clockwise"), cx, cy + R + 22, { size: 10, color: D.COL.text, maxW: 220 });

    /* ---- intensity panel ---- */
    D.panel(ctx, 620, 10, 270, 420);
    D.label(ctx, tl(catOf(s.v)), 755, 28, { size: 14, bold: true, color: s.v >= 119 ? D.COL.bad : D.COL.accent, maxW: 250 });
    D.meter(ctx, 636, 46, 116, "max wind", `${s.v.toFixed(0)} km/h`, D.COL.accent);
    D.meter(ctx, 758, 46, 116, "central pressure", `${pressureOf(s.v).toFixed(0)} hPa`, D.COL.sky);
    // history with category bands
    const hx = 640;
    const hw = 230;
    const hy = 110;
    const hh = 230;
    const VY = (v: number) => hy + hh - (v / 320) * hh;
    for (const [min] of CATS.slice(0, 5)) {
      D.dashed(ctx, [[hx, VY(min)], [hx + hw, VY(min)]], "rgba(242,109,109,0.25)", 1, [2, 4]);
      D.label(ctx, `${min}`, hx + hw, VY(min) - 6, { size: 8, color: D.COL.muted, align: "right", mono: true });
    }
    D.axes(ctx, hx, hy, hw, hh, "time (3 h steps)", "km/h");
    D.curve(ctx, s.hist.map((v, i) => [hx + (i / 120) * hw, VY(v)]), D.COL.accent, 2);
    D.dashed(ctx, [[hx, VY(target)], [hx + hw, VY(target)]], "rgba(71,194,107,0.7)", 1.2);
    D.label(ctx, "heading for", hx + 4, VY(target) - 7, { size: 8, color: D.COL.good, align: "left" });
    D.label(ctx, `${tl("day")} ${(s.hours / 24).toFixed(1)}`, 755, 392, { size: 11, color: D.COL.muted, mono: true });
    const why = where === "land" ? "over land: no fuel, more friction" : !warm ? "sea too cool to fuel it" : latOk < 0.3 ? "too close to the equator to spin" : shearOk < 0.4 ? "shear is tearing it apart" : "warm sea, weak shear: fuelled";
    D.wrapText(ctx, why, 640, 410, 240, 14, { size: 10, color: D.COL.text });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A tropical cyclone seen from above over the ocean, strengthening or weakening with sea temperature, latitude, wind shear and landfall, with its wind speed history"
      />
      <Controls>
        <Slider label="Sea-surface temperature" min={24} max={31} step={0.1} value={sst} onChange={setSst} fmt={(v) => `${v.toFixed(1)} °C`} />
        <Slider label="Latitude" min={0} max={30} step={1} value={lat} onChange={setLat} fmt={(v) => `${v}°`} />
        <Slider label="Wind shear" min={0} max={25} step={1} value={shear} onChange={setShear} fmt={(v) => `${v} m/s`} />
        <Segmented
          label="Hemisphere"
          options={[
            { value: "north", label: "northern hemisphere" },
            { value: "south", label: "southern hemisphere" },
          ]}
          value={hemi}
          onChange={setHemi}
        />
        <Segmented
          label="Track"
          options={[
            { value: "ocean", label: "stay over the ocean" },
            { value: "land", label: "make landfall" },
          ]}
          value={where}
          onChange={setWhere}
        />
        <div className="ctl-row">
          <label>{tl("Clock")}</label>
          <div className="seg">
            <button type="button" className={`seg-btn${running ? " active" : ""}`} onClick={() => setRunning(!running)}>
              {tl(running ? "⏸ Pause" : "▶ Play")}
            </button>
            <button
              type="button"
              className="seg-btn"
              onClick={() => {
                st.current = { v: 45, hours: 0, x: 420, spin: 0, hist: [45] };
                setWhere("ocean");
                setShown({ v: 45, hours: 0 });
              }}
            >
              {tl("↺ New disturbance")}
            </button>
          </div>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Max wind" value={`${shown.v.toFixed(0)} km/h`} tone="good" />
        <Readout label="Category" value={catOf(shown.v)} />
        <Readout label="Central pressure" value={`${pressureOf(shown.v).toFixed(0)} hPa`} />
        <Readout label="Ceiling set by the sea" value={warm ? `${(mpi(sst) * 0.85).toFixed(0)} km/h` : "none"} />
        <Readout label="Heading for" value={`${target.toFixed(0)} km/h`} tone="amber" />
        <Readout label="Coriolis help" value={latOk >= 1 ? "enough" : latOk > 0 ? "weak" : "none"} />
        <Readout label="Shear" value={shearOk >= 1 ? "weak" : shearOk > 0 ? "harmful" : "destructive"} tone={shearOk < 0.5 ? "warn" : undefined} />
      </Readouts>
    </>
  );
}

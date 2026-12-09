"use client";

import { useRef, useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Controls, Readout, Readouts, Segmented, Slider, useTl } from "@/nimbus/components/controls";
import { DEG, clamp, rng } from "@/nimbus/lib/sim/helpers";
import * as D from "@/nimbus/lib/sim/draw";
import { useCompass, usePressureLetter } from "./compass";

/* =====================================================================
 * Lab 2.1 — A day on the coast: land that heats and cools, a sea that
 * barely changes, and the thermal circulation between them.
 * ===================================================================== */

function landTemp(h: number, sunny: boolean) {
  return 20 + (sunny ? 9 : 2.5) * Math.sin((2 * Math.PI * (h - 9)) / 24);
}
function seaTemp(h: number) {
  return 18 + 0.4 * Math.sin((2 * Math.PI * (h - 11)) / 24);
}
/** Breeze speed in m/s, positive onshore (from the sea), lagging the contrast by an hour. */
function breeze(h: number, sunny: boolean) {
  const dT = landTemp(h - 1, sunny) - seaTemp(h - 1);
  return clamp(dT > 0 ? 0.6 * dT : 0.4 * dT, -3, 6);
}

export function SeaBreezeLab() {
  const tl = useTl();
  const P = usePressureLetter();
  const [hour, setHour] = useState(14);
  const [playing, setPlaying] = useState(false);
  const [sky, setSky] = useState<"sunny" | "overcast">("sunny");
  const clock = useRef(14);
  const phase = useRef(0);

  const sunny = sky === "sunny";
  const tLand = landTemp(hour, sunny);
  const tSea = seaTemp(hour);
  const v = breeze(hour, sunny);
  const kind = Math.abs(v) < 0.5 ? "calm" : v > 0 ? "sea breeze (onshore)" : "land breeze (offshore)";

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    if (playing) {
      clock.current = (clock.current + dt * 1.6) % 24;
      const h = Math.round(clock.current * 10) / 10;
      if (h !== hour) setHour(h);
    }
    phase.current += dt * v * 0.05;

    // sky by time of day
    const sunAlt = Math.sin((2 * Math.PI * (hour - 6)) / 24);
    const day = clamp(sunAlt * 2.5 + 0.3, 0, 1);
    const top = `rgb(${Math.round(10 + 30 * day)},${Math.round(16 + 70 * day)},${Math.round(40 + 120 * day)})`;
    const bot = `rgb(${Math.round(20 + 90 * day)},${Math.round(30 + 120 * day)},${Math.round(60 + 150 * day)})`;
    const g = ctx.createLinearGradient(0, 0, 0, 330);
    g.addColorStop(0, sunny ? top : "#3b4452");
    g.addColorStop(1, sunny ? bot : "#5d6775");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 900, 440);
    // sun or moon on a daily arc
    const ang = ((hour - 6) / 12) * Math.PI;
    const sx = 450 - 380 * Math.cos(ang);
    const sy = 320 - 270 * Math.sin(ang);
    if (sunAlt > -0.05 && sunny) {
      D.glow(ctx, sx, sy, 40, D.COL.sun, 0.7);
      D.dot(ctx, sx, sy, 13, D.COL.sun);
    }
    if (!sunny) for (let i = 0; i < 10; i++) D.glow(ctx, 50 + i * 90, 60 + (i % 3) * 14, 70, "rgba(160,170,184,1)", 0.75);

    // sea and land
    const coast = 430;
    ctx.fillStyle = D.COL.sea;
    ctx.fillRect(0, 330, coast, 110);
    ctx.fillStyle = "#d9c08a";
    ctx.beginPath();
    ctx.moveTo(coast - 20, 330);
    ctx.lineTo(coast + 40, 318);
    ctx.lineTo(900, 318);
    ctx.lineTo(900, 440);
    ctx.lineTo(coast - 20, 440);
    ctx.fill();
    const landHeat = clamp((tLand - 12) / 18, 0, 1);
    ctx.fillStyle = `rgb(${Math.round(70 + 120 * landHeat)},${Math.round(95 - 20 * landHeat)},${Math.round(55 - 20 * landHeat)})`;
    ctx.fillRect(coast + 60, 318, 900 - coast - 60, 122);
    D.label(ctx, `${tl("sea")} ${tSea.toFixed(1)} °C`, 200, 400, { size: 14, bold: true, color: D.COL.text });
    D.label(ctx, `${tl("land")} ${tLand.toFixed(1)} °C`, 690, 400, { size: 14, bold: true, color: D.COL.text });

    // the circulation loop: tracers on an ellipse centred on the coast
    const cx = coast + 10;
    const cy = 230;
    const rx = 330;
    const ry = 80;
    const strength = Math.abs(v) / 6;
    const r = rng(4);
    for (let i = 0; i < 46; i++) {
      // a > 0 runs counter-clockwise on screen: along the bottom from sea to land
      const a = r() * Math.PI * 2 + phase.current * Math.PI * 2;
      const x = cx + rx * Math.cos(a);
      const y = cy + ry * Math.sin(a);
      D.dot(ctx, x, y, 2.2, `rgba(255,255,255,${0.15 + 0.7 * strength})`);
    }
    // arrows round the loop
    if (Math.abs(v) >= 0.5) {
      const dir = v > 0 ? 1 : -1;
      const w = 1.5 + 2.5 * strength;
      const col = "rgba(253,224,71,0.9)";
      D.arrow(ctx, cx - 120 * dir, cy + ry + 8, cx + 120 * dir, cy + ry + 8, col, w, 10);
      D.arrow(ctx, cx + 120 * dir, cy - ry - 8, cx - 120 * dir, cy - ry - 8, "rgba(253,224,71,0.5)", w * 0.7, 9);
      const upX = dir > 0 ? cx + rx + 8 : cx - rx - 8;
      const dnX = dir > 0 ? cx - rx - 8 : cx + rx + 8;
      D.arrow(ctx, upX, cy + 40, upX, cy - 40, "rgba(253,224,71,0.6)", w * 0.7, 8);
      D.arrow(ctx, dnX, cy - 40, dnX, cy + 40, "rgba(253,224,71,0.6)", w * 0.7, 8);
      const note = tl(dir > 0 ? "air rises over the warm land" : "air rises over the warmer sea");
      ctx.font = "10px 'Segoe UI', sans-serif";
      const nw = Math.min(200, ctx.measureText(note).width) + 12;
      const nx = upX + (dir > 0 ? -12 - nw : 12);
      ctx.fillStyle = "rgba(11,17,25,0.7)";
      ctx.beginPath();
      ctx.roundRect(nx, cy - 68, nw, 20, 5);
      ctx.fill();
      D.label(ctx, note, nx + 6, cy - 58, { size: 10, color: D.COL.text, align: "left", maxW: 200 });
      // pressure letters at the surface
      const lowX = dir > 0 ? 690 : 200;
      const highX = dir > 0 ? 200 : 690;
      D.label(ctx, P("low"), lowX, 352, { size: 22, bold: true, color: D.COL.bad });
      D.label(ctx, P("high"), highX, 352, { size: 22, bold: true, color: D.COL.sky });
    }
    // the beach wind sock
    D.wire(ctx, [[coast + 20, 318], [coast + 20, 270]], "#cfd6df", 2);
    const sock = clamp(v / 6, -1, 1);
    D.poly(ctx, [[coast + 20, 272], [coast + 20 + 40 * sock, 276 + 8 * (1 - Math.abs(sock))], [coast + 20, 284]], "#f6b26b");

    // the clock and a temperature chart
    D.panel(ctx, 620, 12, 268, 120, "rgba(11,17,25,0.85)");
    D.label(ctx, `${String(Math.floor(hour)).padStart(2, "0")}:${String(Math.round((hour % 1) * 60) % 60).padStart(2, "0")}`, 660, 32, { size: 16, bold: true, mono: true, color: D.COL.accent });
    const gx = 640;
    const gw = 230;
    const gy = 50;
    const gh = 70;
    const T2y = (c: number) => gy + gh - ((c - 8) / 24) * gh;
    const landPts: Array<[number, number]> = [];
    const seaPts: Array<[number, number]> = [];
    for (let h = 0; h <= 24; h += 0.5) {
      landPts.push([gx + (h / 24) * gw, T2y(landTemp(h, sunny))]);
      seaPts.push([gx + (h / 24) * gw, T2y(seaTemp(h))]);
    }
    D.curve(ctx, landPts, D.COL.warm, 1.8);
    D.curve(ctx, seaPts, D.COL.sky, 1.8);
    D.wire(ctx, [[gx + (hour / 24) * gw, gy], [gx + (hour / 24) * gw, gy + gh]], D.COL.accent, 1);
    D.label(ctx, "land", gx + gw - 2, T2y(landTemp(15, sunny)) - 8, { size: 9, color: D.COL.warm, align: "right" });
    D.label(ctx, "sea", gx + gw - 2, T2y(seaTemp(22)) + 9, { size: 9, color: D.COL.sky, align: "right" });
    D.label(ctx, tl(kind), 860, 32, { size: 12, bold: true, color: D.COL.text, align: "right", maxW: 170 });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A cross-section through a coast over a day, with land and sea temperatures and the sea breeze or land breeze circulating between them"
      />
      <Controls>
        <Slider
          label="Time of day"
          min={0}
          max={23.9}
          step={0.1}
          value={hour}
          onChange={(h) => {
            clock.current = h;
            setHour(h);
          }}
          fmt={(h) => `${String(Math.floor(h)).padStart(2, "0")}:${String(Math.round((h % 1) * 60) % 60).padStart(2, "0")}`}
        />
        <Segmented
          label="Sky"
          options={[
            { value: "sunny", label: "sunny day" },
            { value: "overcast", label: "overcast day" },
          ]}
          value={sky}
          onChange={setSky}
        />
        <div className="ctl-row">
          <label>{tl("Day")}</label>
          <div className="seg">
            <button
              type="button"
              className={`seg-btn${playing ? " active" : ""}`}
              onClick={() => {
                clock.current = hour;
                setPlaying(!playing);
              }}
            >
              {tl(playing ? "⏸ Pause" : "▶ Play")}
            </button>
          </div>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Land" value={`${tLand.toFixed(1)} °C`} />
        <Readout label="Sea" value={`${tSea.toFixed(1)} °C`} />
        <Readout label="Land minus sea" value={`${(tLand - tSea + 0).toFixed(1).replace(/^-0\.0$/, "0.0")} °C`} tone="amber" />
        <Readout label="Wind at the beach" value={`${(Math.abs(v) * 3.6).toFixed(0)} km/h`} />
        <Readout label="Breeze" value={kind} tone={kind === "calm" ? undefined : "good"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 2.2 — The turntable Earth: a puff launched across a disc that turns
 * at the local rate Ω sin φ (speeded up). Straight from space, curved from
 * the ground. "Towards a low" integrates pressure push, Coriolis and
 * friction in the turning frame.
 * ===================================================================== */

const OMEGA = 7.292e-5;
const W_POLE = (2 * Math.PI) / 10; // one turn in 10 s at the pole, for display
const DISC_R = 165;

interface Puff {
  // turning-frame position and velocity (px, px/s) for "low" mode
  qx: number;
  qy: number;
  ux: number;
  uy: number;
  // inertial launch velocity for "single" mode
  vx: number;
  vy: number;
  t: number;
  trailRot: Array<[number, number]>;
  trailIn: Array<[number, number]>;
  done: boolean;
}

const DIRS: Record<string, [number, number]> = {
  north: [0, 1],
  east: [1, 0],
  south: [0, -1],
  west: [-1, 0],
};

function singlePuff(dir: string): Puff {
  const [dx, dy] = DIRS[dir];
  return { qx: 0, qy: 0, ux: 0, uy: 0, vx: dx * 55, vy: dy * 55, t: 0, trailRot: [[0, 0]], trailIn: [[0, 0]], done: false };
}

export function CoriolisLab() {
  const tl = useTl();
  const C = useCompass();
  const [lat, setLat] = useState(50);
  const [hemi, setHemi] = useState<"north" | "south">("north");
  const [dir, setDir] = useState("east");
  const [mode, setMode] = useState<"single" | "low">("single");
  // the lab opens with one eastward puff already under way
  const puffs = useRef<Puff[]>([singlePuff("east")]);
  const theta = useRef(0);
  const [shots, setShots] = useState(0);

  const sign = hemi === "north" ? 1 : -1;
  const w = sign * Math.sin(lat * DEG) * W_POLE;
  const f = 2 * OMEGA * Math.sin(lat * DEG);
  const deflect = lat < 0.5 ? "none" : hemi === "north" ? "to the right" : "to the left";
  const period = lat < 0.5 ? Infinity : 12 / Math.sin(lat * DEG);
  const drift = 0.5 * f * 10 * 3600 * 3600 / 1000; // km after 1 h at 10 m/s

  const launch = () => {
    theta.current = 0;
    if (mode === "single") {
      puffs.current = [singlePuff(dir)];
    } else {
      puffs.current = Array.from({ length: 8 }, (_, i) => {
        const a = (i / 8) * Math.PI * 2;
        const x = Math.cos(a) * (DISC_R - 10);
        const y = Math.sin(a) * (DISC_R - 10);
        return { qx: x, qy: y, ux: 0, uy: 0, vx: 0, vy: 0, t: 0, trailRot: [[x, y]], trailIn: [[x, y]], done: false };
      });
    }
    setShots(shots + 1);
  };

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    theta.current += w * dt;
    for (const p of puffs.current) {
      if (p.done) continue;
      p.t += dt;
      if (mode === "single") {
        const ix = p.vx * p.t;
        const iy = p.vy * p.t;
        const th = w * p.t;
        // into the turning frame: rotate by −θ
        const rx = ix * Math.cos(-th) - iy * Math.sin(-th);
        const ry = ix * Math.sin(-th) + iy * Math.cos(-th);
        p.trailIn.push([ix, iy]);
        p.trailRot.push([rx, ry]);
        if (Math.hypot(ix, iy) > DISC_R - 4) p.done = true;
      } else {
        const fd = 2 * w; // Coriolis parameter of the display disc
        const n = 8;
        for (let k = 0; k < n; k++) {
          const h = dt / n;
          const r = Math.hypot(p.qx, p.qy) || 1;
          const pg = 60; // pressure push towards the low, px/s²
          const ax = (-pg * p.qx) / r + fd * p.uy - 0.35 * p.ux;
          const ay = (-pg * p.qy) / r - fd * p.ux - 0.35 * p.uy;
          p.ux += ax * h;
          p.uy += ay * h;
          p.qx += p.ux * h;
          p.qy += p.uy * h;
        }
        const th = theta.current;
        p.trailRot.push([p.qx, p.qy]);
        p.trailIn.push([p.qx * Math.cos(th) - p.qy * Math.sin(th), p.qx * Math.sin(th) + p.qy * Math.cos(th)]);
        if (Math.hypot(p.qx, p.qy) < 6 || p.t > 14) p.done = true;
      }
      if (p.trailRot.length > 900) {
        p.trailRot.shift();
        p.trailIn.shift();
      }
    }

    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    const views: Array<{ cx: number; title: string; rot: boolean }> = [
      { cx: 225, title: "seen from space: the puff goes straight", rot: true },
      { cx: 675, title: "seen from the ground: the path curves", rot: false },
    ];
    for (const view of views) {
      const cy = 235;
      D.panel(ctx, view.cx - 215, 10, 430, 420);
      D.label(ctx, view.title, view.cx, 28, { size: 12, color: D.COL.text, bold: true, maxW: 410 });
      const ang = view.rot ? theta.current : 0;
      const P2 = (x: number, y: number): [number, number] => {
        const xr = x * Math.cos(ang) - y * Math.sin(ang);
        const yr = x * Math.sin(ang) + y * Math.cos(ang);
        return [view.cx + xr, cy - yr];
      };
      // the disc with a grid that turns with it
      D.dot(ctx, view.cx, cy, DISC_R, "#16324f");
      D.ring(ctx, view.cx, cy, DISC_R, "#2f5f8c", 2);
      for (let k = -2; k <= 2; k++) {
        D.wire(ctx, [P2(k * 60, -DISC_R * Math.sqrt(1 - ((k * 60) / DISC_R) ** 2)), P2(k * 60, DISC_R * Math.sqrt(1 - ((k * 60) / DISC_R) ** 2))], "rgba(120,160,200,0.25)", 1);
        D.wire(ctx, [P2(-DISC_R * Math.sqrt(1 - ((k * 60) / DISC_R) ** 2), k * 60), P2(DISC_R * Math.sqrt(1 - ((k * 60) / DISC_R) ** 2), k * 60)], "rgba(120,160,200,0.25)", 1);
      }
      // compass marks fixed to the ground (they turn in the space view)
      const marks: Array<["N" | "E" | "S" | "W", number, number]> = [
        ["N", 0, DISC_R - 14],
        ["E", DISC_R - 14, 0],
        ["S", 0, -(DISC_R - 14)],
        ["W", -(DISC_R - 14), 0],
      ];
      for (const [m, x, y] of marks) {
        const [mx, my] = P2(x, y);
        D.label(ctx, C(m), mx, my, { size: 12, bold: true, color: D.COL.accent });
      }
      if (mode === "low") {
        const [lx, ly] = P2(0, 0);
        D.dot(ctx, lx, ly, 10, "rgba(242,109,109,0.5)");
      }
      // trails
      for (const p of puffs.current) {
        const pts = (view.rot ? p.trailIn.map(([x, y]) => P2Static(view.cx, cy, x, y)) : p.trailRot.map(([x, y]) => P2(x, y))) as Array<[number, number]>;
        D.curve(ctx, pts, D.COL.accent, 2.2);
        const last = pts[pts.length - 1];
        if (last) D.dot(ctx, last[0], last[1], 5, "#ffffff");
      }
      if (mode === "single" && puffs.current.length && !view.rot) {
        const [dx, dy] = DIRS[dir];
        D.dashed(ctx, [P2(0, 0), P2(dx * DISC_R, dy * DISC_R)], "rgba(221,230,240,0.4)", 1.2);
        D.label(ctx, "aimed", ...P2(dx * (DISC_R - 40) + dy * 14, dy * (DISC_R - 40) - dx * 14), { size: 9, color: D.COL.muted });
      }
    }
    const spin = lat < 0.5 ? "the ground does not turn about the vertical" : hemi === "north" ? "ground turns counter-clockwise (seen from above)" : "ground turns clockwise (seen from above)";
    D.label(ctx, spin, 225, 418, { size: 10, color: D.COL.muted, maxW: 410 });
    D.label(ctx, `${tl("deflection")}: ${tl(deflect)}`, 675, 418, { size: 11, bold: true, color: D.COL.accent, maxW: 410 });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onClick={() => launch()}
        label="A puff of air launched across a turning disc, shown from space where it travels straight and from the ground where its path curves"
      />
      <Controls>
        <Slider label="Latitude" min={0} max={90} step={1} value={lat} onChange={setLat} fmt={(v) => `${v}°`} />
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
          label="Mode"
          options={[
            { value: "single", label: "one puff" },
            { value: "low", label: "towards a low" },
          ]}
          value={mode}
          onChange={(m) => {
            setMode(m);
            puffs.current = [];
          }}
        />
        {mode === "single" ? (
          <Segmented
            label="Launch"
            options={[
              { value: "north", label: "northward" },
              { value: "east", label: "eastward" },
              { value: "south", label: "southward" },
              { value: "west", label: "westward" },
            ]}
            value={dir}
            onChange={setDir}
          />
        ) : null}
        <div className="ctl-row">
          <label>{tl("Air")}</label>
          <div className="seg">
            <button type="button" className="seg-btn active" onClick={launch}>
              {tl("▶ Launch")}
            </button>
          </div>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Coriolis parameter f" value={`${(f * 1e4).toFixed(2)} × 10⁻⁴ /s`} />
        <Readout label="Deflection" value={deflect} tone="amber" />
        <Readout label="Inertial circle takes" value={isFinite(period) ? `${period.toFixed(1)} h` : "never closes"} />
        <Readout label="Sideways drift of a 10 m/s wind after 1 h" value={`${drift.toFixed(1)} km`} tone="good" />
      </Readouts>
    </>
  );
}

function P2Static(cx: number, cy: number, x: number, y: number): [number, number] {
  return [cx + x, cy - y];
}

/* =====================================================================
 * Lab 2.3 — Pole to pole: the meridional cells, their surface wind belts,
 * rising and sinking zones and jets, scaled with heating and rotation.
 * ===================================================================== */

interface Cell {
  a: number; // equatorward edge latitude (signed)
  b: number; // poleward edge latitude (signed)
  direct: boolean;
}

function buildCells(heat: number, rot: number, itcz: number): { north: Cell[]; south: Cell[]; hadley: number } {
  const hadley = rot < 0.05 ? 90 : Math.min(90, (30 * Math.sqrt(heat)) / rot);
  const widths: number[] = [hadley];
  if (hadley < 88) {
    const w = 30 / Math.sqrt(Math.max(rot, 0.05));
    const k = Math.max(1, Math.round((90 - hadley) / w));
    for (let i = 0; i < k; i++) widths.push((90 - hadley) / k);
  }
  const mk = (south: boolean): Cell[] => {
    const span = south ? 90 + itcz : 90 - itcz;
    let edge = 0;
    return widths.map((wd, i) => {
      const a = edge;
      edge += wd;
      const toLat = (x: number) => (south ? itcz - (x / 90) * span : itcz + (x / 90) * span);
      return { a: toLat(a), b: toLat(edge), direct: i % 2 === 0 };
    });
  };
  return { north: mk(false), south: mk(true), hadley };
}

export function CirculationLab() {
  const tl = useTl();
  const [heat, setHeat] = useState(1);
  const [rot, setRot] = useState(1);
  const [season, setSeason] = useState("equinox");
  const itcz = season === "july" ? 12 : season === "january" ? -6 : 4;
  const { north, south, hadley } = buildCells(heat, rot, itcz);
  const earthLike = north.length === 3;

  const X = (lat: number) => 30 + ((lat + 90) / 180) * 840;
  const tropo = (lat: number) => 16 - 8 * Math.pow(Math.abs(lat) / 90, 1.5);
  const Y = (km: number) => 300 - km * 15;

  const beltName = (i: number, south: boolean, n: number) => {
    if (n === 3) return i === 0 ? (south ? "SE trades" : "NE trades") : i === 1 ? "westerlies" : "polar easterlies";
    return i % 2 === 0 ? "easterlies" : "westerlies";
  };

  const draw = (ctx: CanvasRenderingContext2D, _dt: number, t: number) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    // troposphere
    const top: Array<[number, number]> = [];
    for (let lat = -90; lat <= 90; lat += 2) top.push([X(lat), Y(tropo(lat))]);
    D.poly(ctx, [[X(-90), Y(0)], ...top, [X(90), Y(0)]], "#0f2440");
    D.curve(ctx, top, "rgba(199,146,234,0.6)", 1.2);
    D.label(ctx, "tropopause", X(0), Y(tropo(0)) - 9, { size: 9, color: D.COL.violet });

    // cells with tracers
    const cells = [...north.map((c) => ({ ...c, s: false })), ...south.map((c) => ({ ...c, s: true }))];
    cells.forEach((c, ci) => {
      const x0 = X(Math.min(c.a, c.b));
      const x1 = X(Math.max(c.a, c.b));
      const mid = (c.a + c.b) / 2;
      const h = tropo(mid) * 0.82;
      const cx = (x0 + x1) / 2;
      const cy = Y(h / 2 + 0.5);
      const rx = Math.max(6, (x1 - x0) / 2 - 6);
      const ry = (Y(0.5) - Y(h)) / 2;
      ctx.strokeStyle = c.direct ? "rgba(242,109,109,0.35)" : "rgba(90,169,240,0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      // sense: in screen coordinates, the bottom flows equatorward for direct cells
      const poleSide = c.b > c.a ? 1 : -1; // +1 if the pole is to the right
      const bottomFlowRight = c.direct ? -poleSide : poleSide;
      const sense = bottomFlowRight > 0 ? -1 : 1; // param direction along the ellipse
      const r = rng(20 + ci);
      for (let k = 0; k < 14; k++) {
        const a = r() * Math.PI * 2 + sense * t * 0.9;
        D.dot(ctx, cx + rx * Math.cos(a), cy + ry * Math.sin(a), 2, "rgba(255,255,255,0.75)");
      }
      // a direction arrow at the bottom
      const ax = cx;
      const ay = cy + ry;
      D.arrow(ctx, ax - 14 * bottomFlowRight, ay, ax + 14 * bottomFlowRight, ay, D.COL.accent, 2, 7);
      if (rx > 50) {
        const nm = c.direct ? (ci % north.length === 0 ? "Hadley" : "direct cell") : "indirect cell";
        D.label(ctx, earthLike ? (ci % 3 === 0 ? "Hadley" : ci % 3 === 1 ? "Ferrel" : "polar") : nm, cx, cy, { size: 10, color: D.COL.muted, maxW: rx * 2 - 8 });
      }
    });

    // jets at the tops of boundaries between cells (not at the ITCZ or poles)
    const bounds = [...north.slice(0, -1).map((c, i) => ({ lat: c.b, i })), ...south.slice(0, -1).map((c, i) => ({ lat: c.b, i }))];
    for (const bd of bounds) {
      const jx = X(bd.lat);
      const jy = Y(tropo(bd.lat) - 1.5);
      const strength = clamp(heat * Math.min(rot, 2), 0.2, 3);
      D.glow(ctx, jx, jy, 10 + 6 * strength, D.COL.accent, 0.6);
      D.label(ctx, "⊙", jx, jy, { size: 14, color: D.COL.accent, bold: true });
      if (earthLike) D.label(ctx, bd.i === 0 ? "subtropical jet" : "polar-front jet", jx, jy - 18, { size: 9, color: D.COL.accent, maxW: 110 });
    }

    // surface strip
    const sy = 320;
    for (const [list, s] of [[north, false], [south, true]] as Array<[Cell[], boolean]>) {
      list.forEach((c, i) => {
        const x0 = X(Math.min(c.a, c.b));
        const x1 = X(Math.max(c.a, c.b));
        ctx.fillStyle = i % 2 === 0 ? "rgba(76,201,240,0.12)" : "rgba(71,194,107,0.12)";
        ctx.fillRect(x0 + 1, sy, x1 - x0 - 2, 34);
        D.label(ctx, beltName(i, s, list.length), (x0 + x1) / 2, sy + 17, { size: 10, color: D.COL.text, maxW: x1 - x0 - 6 });
        // what happens at the poleward edge
        const edge = c.b;
        const rising = !c.direct;
        if (Math.abs(edge) < 89.5 || rising) {
          D.label(ctx, rising ? "☁ rain" : "☀ dry", X(edge), sy + 50, { size: 10, color: rising ? D.COL.rain : D.COL.amber });
        }
      });
    }
    D.label(ctx, "☁ ITCZ rain", X(itcz), sy + 50, { size: 10, bold: true, color: D.COL.rain });
    D.wire(ctx, [[X(itcz), Y(0)], [X(itcz), Y(tropo(itcz) - 1)]], "rgba(124,196,255,0.25)", 6);
    for (const lat of [-90, -60, -30, 0, 30, 60, 90]) D.label(ctx, `${Math.abs(lat)}°${lat === 0 ? "" : lat > 0 ? tl("N") : tl("S")}`, X(lat), 395, { size: 9, color: D.COL.muted, mono: true });
    D.label(ctx, "South Pole", X(-90) + 4, 412, { size: 10, color: D.COL.muted, align: "left" });
    D.label(ctx, "equator", X(0), 412, { size: 10, color: D.COL.muted });
    D.label(ctx, "North Pole", X(90) - 4, 412, { size: 10, color: D.COL.muted, align: "right" });
    D.label(ctx, "⊙ jet stream blowing out of the screen, from the west", 30, 22, { size: 10, color: D.COL.muted, align: "left", maxW: 500 });
  };

  const perHemi = north.length;

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A pole-to-pole cross-section of the troposphere with the Hadley, Ferrel and polar circulation cells, surface wind belts, rain belts, deserts and jet streams"
      />
      <Controls>
        <Slider label="Equator–pole heating contrast" min={0.3} max={2} step={0.05} value={heat} onChange={setHeat} fmt={(v) => `× ${v.toFixed(2)}`} />
        <Slider label="Planet's rotation" min={0} max={3} step={0.05} value={rot} onChange={setRot} fmt={(v) => `× ${v.toFixed(2)}`} />
        <Segmented
          label="Season"
          options={[
            { value: "january", label: "January" },
            { value: "equinox", label: "March / September" },
            { value: "july", label: "July" },
          ]}
          value={season}
          onChange={setSeason}
        />
      </Controls>
      <Readouts>
        <Readout label="Cells per hemisphere" value={String(perHemi)} tone="amber" />
        <Readout label="Hadley cell reaches" value={`${Math.round(hadley)}°`} />
        <Readout label="ITCZ at" value={`${Math.abs(itcz)}° ${tl(itcz >= 0 ? "N" : "S")}`} />
        <Readout label="Like Earth?" value={earthLike && Math.abs(hadley - 30) < 8 ? "yes" : "no"} tone={earthLike ? "good" : undefined} />
      </Readouts>
    </>
  );
}

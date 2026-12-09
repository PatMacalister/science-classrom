"use client";

import { useRef, useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Controls, Readout, Readouts, Segmented, Slider, useTl } from "@/nimbus/components/controls";
import { clamp, rng } from "@/nimbus/lib/sim/helpers";
import * as D from "@/nimbus/lib/sim/draw";

/* =====================================================================
 * Lab 5.1 — A Doppler radar sweep: reflectivity and radial velocity of
 * rain cells drifting with a uniform wind; pulse delay, Doppler shift and
 * beam height for a selected echo.
 * ===================================================================== */

const C_LIGHT = 3e8;
const LAMBDA = 0.053; // m, C-band
const R_MAX = 150; // km
const PPI_R = 195;
const PCX = 220;
const PCY = 220;
const PX_PER_KM = PPI_R / R_MAX;

interface Cell {
  x: number; // km east of the radar
  y: number; // km north
  r: number; // km
  dbz: number;
}

const CELLS0: Cell[] = [
  { x: -60, y: 40, r: 22, dbz: 38 },
  { x: 35, y: 70, r: 14, dbz: 52 },
  { x: 90, y: -20, r: 26, dbz: 32 },
  { x: -30, y: -85, r: 18, dbz: 45 },
  { x: 10, y: -10, r: 12, dbz: 28 },
  { x: -110, y: -30, r: 20, dbz: 35 },
  { x: 60, y: 110, r: 16, dbz: 41 },
];

function dbzColour(dbz: number): string {
  if (dbz < 20) return "rgba(90,169,240,0.75)";
  if (dbz < 30) return "rgba(71,194,107,0.8)";
  if (dbz < 40) return "rgba(220,220,80,0.85)";
  if (dbz < 50) return "rgba(246,140,60,0.9)";
  return "rgba(242,70,70,0.95)";
}

/** Rain rate (mm/h) from reflectivity with the Marshall–Palmer relation Z = 200 R^1.6. */
const rainRate = (dbz: number) => Math.pow(Math.pow(10, dbz / 10) / 200, 1 / 1.6);

export function RadarLab() {
  const tl = useTl();
  const [mode, setMode] = useState<"refl" | "vel">("refl");
  const [windFrom, setWindFrom] = useState(240);
  const [windSpeed, setWindSpeed] = useState(15);
  const [sel, setSel] = useState<{ x: number; y: number } | null>({ x: 35, y: 70 });
  const cells = useRef(CELLS0.map((c) => ({ ...c })));
  const sweep = useRef(0);

  // wind vector, blowing towards (from + 180°)
  const toRad = ((windFrom + 180) * Math.PI) / 180;
  const u = windSpeed * Math.sin(toRad);
  const v = windSpeed * Math.cos(toRad);

  const sx = sel ? sel.x : 0;
  const sy = sel ? sel.y : 0;
  const range = Math.hypot(sx, sy);
  const delayUs = ((2 * range * 1000) / C_LIGHT) * 1e6;
  const vr = range > 0 ? (u * sx + v * sy) / range : 0; // positive away from the radar
  const doppler = (2 * vr) / LAMBDA;
  const beamH = (range * range) / (2 * 8500) + range * Math.sin((0.5 * Math.PI) / 180);

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    sweep.current = (sweep.current + dt * ((2 * Math.PI) / 5)) % (2 * Math.PI);
    // drift the cells with the wind, greatly speeded up
    for (const c of cells.current) {
      c.x += (u * dt) / 6;
      c.y += (v * dt) / 6;
      if (Math.hypot(c.x, c.y) > R_MAX + c.r) {
        c.x = -c.x * 0.95;
        c.y = -c.y * 0.95;
      }
    }

    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.dot(ctx, PCX, PCY, PPI_R, "#0a1a12");
    // echoes: drawn as small polar cells, faded by time since the beam passed
    const cellAt = (xk: number, yk: number) => {
      let best: Cell | null = null;
      for (const c of cells.current) {
        const d = Math.hypot(c.x - xk, c.y - yk);
        if (d < c.r && (!best || c.dbz - (d / c.r) * 12 > best.dbz)) best = { ...c, dbz: c.dbz - (d / c.r) * 12 };
      }
      return best;
    };
    for (let rk = 4; rk < R_MAX; rk += 4) {
      const steps = Math.max(24, Math.round(rk * 1.3));
      for (let k = 0; k < steps; k++) {
        const az = (k / steps) * Math.PI * 2;
        const xk = rk * Math.sin(az);
        const yk = rk * Math.cos(az);
        const c = cellAt(xk, yk);
        if (!c) continue;
        let age = sweep.current - az;
        if (age < 0) age += Math.PI * 2;
        const fade = 1 - (age / (Math.PI * 2)) * 0.55;
        let col: string;
        if (mode === "refl") col = dbzColour(c.dbz);
        else {
          const vrk = (u * xk + v * yk) / rk;
          const a = clamp(Math.abs(vrk) / 20, 0.15, 1);
          col = vrk < 0 ? `rgba(60,210,110,${a})` : `rgba(240,80,80,${a})`;
        }
        ctx.globalAlpha = fade;
        ctx.fillStyle = col;
        ctx.fillRect(PCX + xk * PX_PER_KM - 2.6, PCY - yk * PX_PER_KM - 2.6, 5.2, 5.2);
      }
    }
    ctx.globalAlpha = 1;
    // range rings and the beam
    for (let rk = 25; rk <= R_MAX; rk += 25) {
      D.ring(ctx, PCX, PCY, rk * PX_PER_KM, "rgba(120,200,150,0.25)", 1);
      D.label(ctx, `${rk}`, PCX + 3, PCY - rk * PX_PER_KM + 7, { size: 8, color: "rgba(160,220,180,0.7)", align: "left", mono: true });
    }
    const bx = PCX + PPI_R * Math.sin(sweep.current);
    const by = PCY - PPI_R * Math.cos(sweep.current);
    D.wire(ctx, [[PCX, PCY], [bx, by]], "rgba(120,255,160,0.7)", 2);
    D.dot(ctx, PCX, PCY, 4, D.COL.accent);
    D.label(ctx, "radar", PCX, PCY + 12, { size: 9, color: D.COL.accent });
    D.label(ctx, tl("N"), PCX, PCY - PPI_R - 8, { size: 11, bold: true, color: D.COL.text });
    // wind arrow
    D.arrow(ctx, 30, 40, 30 + u * 2, 40 - v * 2, D.COL.text, 2, 7);
    D.label(ctx, "wind", 30, 22, { size: 9, color: D.COL.text });
    // the selected point and its beam line
    if (sel) {
      const qx = PCX + sx * PX_PER_KM;
      const qy = PCY - sy * PX_PER_KM;
      D.dashed(ctx, [[PCX, PCY], [qx, qy]], "rgba(253,224,71,0.6)", 1);
      D.ring(ctx, qx, qy, 8, D.COL.accent, 2);
    }

    /* ---- legend and readings ---- */
    D.panel(ctx, 440, 10, 450, 420);
    D.label(ctx, mode === "refl" ? "reflectivity: how much rain" : "radial velocity: towards or away", 665, 28, { size: 12, bold: true, color: D.COL.accent, maxW: 430 });
    if (mode === "refl") {
      const items: Array<[number, string]> = [[15, "light drizzle"], [25, "light rain"], [35, "moderate rain"], [45, "heavy rain"], [55, "very heavy, maybe hail"]];
      items.forEach(([dbz, name], i) => {
        ctx.fillStyle = dbzColour(dbz);
        ctx.fillRect(460 + i * 86, 44, 80, 12);
        D.label(ctx, `${dbz} dBZ`, 500 + i * 86, 66, { size: 9, color: D.COL.muted, mono: true });
        D.label(ctx, name, 500 + i * 86, 80, { size: 8, color: D.COL.muted, maxW: 82 });
      });
    } else {
      ctx.fillStyle = "rgba(60,210,110,0.9)";
      ctx.fillRect(460, 44, 200, 12);
      ctx.fillStyle = "rgba(240,80,80,0.9)";
      ctx.fillRect(670, 44, 200, 12);
      D.label(ctx, "towards the radar", 560, 68, { size: 10, color: D.COL.text, maxW: 190 });
      D.label(ctx, "away from the radar", 770, 68, { size: 10, color: D.COL.text, maxW: 190 });
    }
    D.label(ctx, sel ? "selected point" : "click on an echo", 665, 104, { size: 11, color: D.COL.text, bold: true });
    D.meter(ctx, 460, 120, 200, "range", `${range.toFixed(1)} km`, D.COL.accent);
    D.meter(ctx, 670, 120, 200, "echo delay 2r ÷ c", `${delayUs.toFixed(0)} µs`, D.COL.accent);
    D.meter(ctx, 460, 170, 200, "radial velocity", `${vr >= 0 ? "+" : ""}${vr.toFixed(1)} m/s`, vr < 0 ? D.COL.good : D.COL.bad);
    D.meter(ctx, 670, 170, 200, "Doppler shift 2v ÷ λ", `${doppler >= 0 ? "−" : "+"}${Math.abs(doppler).toFixed(0)} Hz`, D.COL.sky);
    D.meter(ctx, 460, 220, 200, "beam height (0.5° tilt)", `${beamH.toFixed(2)} km`, D.COL.muted);
    const inCell = cells.current.find((c) => Math.hypot(c.x - sx, c.y - sy) < c.r);
    D.meter(ctx, 670, 220, 200, "rain rate here", inCell ? `${rainRate(inCell.dbz).toFixed(1)} mm/h` : "no echo", D.COL.rain);
    D.wrapText(ctx, "Receding rain returns a lower frequency, approaching rain a higher one. Only the part of the motion along the beam is measured: where the wind crosses the beam at right angles the velocity reads zero.", 460, 290, 410, 15, { size: 10, color: D.COL.muted });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onPointerDown={(p) => {
          const xk = (p.x - PCX) / PX_PER_KM;
          const yk = -(p.y - PCY) / PX_PER_KM;
          if (Math.hypot(xk, yk) <= R_MAX) setSel({ x: Math.round(xk), y: Math.round(yk) });
        }}
        label="A weather radar display with rain echoes drifting in the wind, switchable between reflectivity and Doppler radial velocity, with the echo delay and Doppler shift of a selected point"
      />
      <Controls>
        <Segmented
          label="Display"
          options={[
            { value: "refl", label: "reflectivity" },
            { value: "vel", label: "radial velocity" },
          ]}
          value={mode}
          onChange={setMode}
        />
        <Slider label="Wind from" min={0} max={359} step={1} value={windFrom} onChange={setWindFrom} fmt={(d) => `${d}°`} />
        <Slider label="Wind speed" min={0} max={30} step={1} value={windSpeed} onChange={setWindSpeed} fmt={(s) => `${s} m/s`} />
      </Controls>
      <Readouts>
        <Readout label="Range" value={`${range.toFixed(1)} km`} />
        <Readout label="Echo delay" value={`${delayUs.toFixed(0)} µs`} tone="amber" />
        <Readout label="Radial velocity" value={`${vr.toFixed(1)} m/s`} />
        <Readout label="Doppler shift" value={`${Math.abs(doppler).toFixed(0)} Hz`} />
        <Readout label="Beam height" value={`${beamH.toFixed(2)} km`} tone="good" />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.2 — Two almost identical starts: Lorenz's 1963 system integrated
 * twice (and optionally as an ensemble), showing the separation grow.
 * ===================================================================== */

type V3 = [number, number, number];
const SIG = 10;
const RHO = 28;
const BETA = 8 / 3;
const f63 = ([x, y, z]: V3): V3 => [SIG * (y - x), x * (RHO - z) - y, x * y - BETA * z];
function rk4(s: V3, h: number): V3 {
  const add = (a: V3, b: V3, k: number): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
  const k1 = f63(s);
  const k2 = f63(add(s, k1, h / 2));
  const k3 = f63(add(s, k2, h / 2));
  const k4 = f63(add(s, k3, h));
  return [
    s[0] + (h / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]),
    s[1] + (h / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]),
    s[2] + (h / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]),
  ];
}
const START: V3 = [-5.76, -9.03, 18.3]; // a point already on the attractor
const T_END = 30;
const N_ENS = 24;

interface Run {
  s: V3;
  xs: number[];
  path: Array<[number, number]>;
}

function freshRuns(eps: number): { a: Run; b: Run; ens: Run[] } {
  const r = rng(77);
  const mk = (d: number): Run => ({ s: [START[0] + d, START[1], START[2]], xs: [START[0] + d], path: [] });
  return { a: mk(0), b: mk(eps), ens: Array.from({ length: N_ENS }, () => mk((r() * 2 - 1) * eps)) };
}

export function ChaosLab() {
  const tl = useTl();
  const [logEps, setLogEps] = useState(-3);
  const [ensOn, setEnsOn] = useState(false);
  const [running, setRunning] = useState(true);
  const eps = Math.pow(10, logEps);
  const runs = useRef(freshRuns(eps));
  const tNow = useRef(0);
  const split = useRef<number | null>(null);
  const [shown, setShown] = useState({ t: 0, sep: eps, pWarm: 0, split: null as number | null, aWarm: false, bWarm: false });

  const restart = (le = logEps) => {
    runs.current = freshRuns(Math.pow(10, le));
    tNow.current = 0;
    split.current = null;
    setShown({ t: 0, sep: Math.pow(10, le), pWarm: 0, split: null, aWarm: false, bWarm: false });
    setRunning(true);
  };

  const H = 0.005;
  const SAMPLE = 0.05; // store x every 0.05 model days

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    const R = runs.current;
    if (running && tNow.current < T_END) {
      const target = Math.min(T_END, tNow.current + dt * 0.7);
      while (tNow.current < target) {
        const all = [R.a, R.b, ...(ensOn ? R.ens : [])];
        for (const run of all) run.s = rk4(run.s, H);
        tNow.current += H;
        if (Math.abs(tNow.current / SAMPLE - Math.round(tNow.current / SAMPLE)) < H / SAMPLE / 2) {
          for (const run of all) {
            run.xs.push(run.s[0]);
            run.path.push([run.s[0], run.s[2]]);
            if (run.path.length > 260) run.path.shift();
          }
        }
      }
      const sep = Math.hypot(R.a.s[0] - R.b.s[0], R.a.s[1] - R.b.s[1], R.a.s[2] - R.b.s[2]);
      if (split.current === null && sep > 2) split.current = tNow.current;
      const pWarm = ensOn ? R.ens.filter((e) => e.s[0] > 0).length / N_ENS : 0;
      if (Math.floor(tNow.current * 4) !== Math.floor((tNow.current - dt * 0.7) * 4) || tNow.current >= T_END)
        setShown({ t: tNow.current, sep, pWarm, split: split.current, aWarm: R.a.s[0] > 0, bWarm: R.b.s[0] > 0 });
    }

    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);

    /* ---- time series of x ---- */
    D.panel(ctx, 10, 10, 560, 420);
    D.label(ctx, "the 'weather' x in each run, over 30 days", 290, 26, { size: 11, color: D.COL.muted, maxW: 520 });
    const gx = 50;
    const gw = 500;
    const gy = 50;
    const gh = 330;
    const X = (t: number) => gx + (t / T_END) * gw;
    const Y = (x: number) => gy + gh / 2 - (x / 22) * (gh / 2);
    ctx.fillStyle = "rgba(242,109,109,0.07)";
    ctx.fillRect(gx, gy, gw, gh / 2);
    ctx.fillStyle = "rgba(90,169,240,0.07)";
    ctx.fillRect(gx, gy + gh / 2, gw, gh / 2);
    D.label(ctx, "warm regime", gx + 4, gy + 10, { size: 9, color: D.COL.warm, align: "left" });
    D.label(ctx, "cool regime", gx + 4, gy + gh - 10, { size: 9, color: D.COL.cold, align: "left" });
    D.axes(ctx, gx, gy, gw, gh, "days");
    for (let d = 0; d <= T_END; d += 5) D.label(ctx, `${d}`, X(d), gy + gh + 9, { size: 9, color: D.COL.muted, mono: true });
    if (ensOn) for (const e of R.ens) D.curve(ctx, e.xs.map((x, i) => [X(i * SAMPLE), Y(x)]), "rgba(199,146,234,0.28)", 1);
    D.curve(ctx, R.a.xs.map((x, i) => [X(i * SAMPLE), Y(x)]), D.COL.accent, 2);
    D.curve(ctx, R.b.xs.map((x, i) => [X(i * SAMPLE), Y(x)]), D.COL.sky, 1.6);
    if (split.current !== null) {
      D.dashed(ctx, [[X(split.current), gy], [X(split.current), gy + gh]], "rgba(242,109,109,0.7)", 1.2);
      D.label(ctx, "runs part", X(split.current) + 4, gy + 24, { size: 9, color: D.COL.bad, align: "left" });
    }
    D.label(ctx, "run A", 510, 412, { size: 10, color: D.COL.accent, align: "right" });
    D.label(ctx, "run B", 556, 412, { size: 10, color: D.COL.sky, align: "right" });

    /* ---- the butterfly ---- */
    D.panel(ctx, 580, 10, 310, 260);
    D.label(ctx, "the same runs in state space", 735, 26, { size: 11, color: D.COL.muted, maxW: 300 });
    const bX = (x: number) => 735 + x * 6;
    const bY = (z: number) => 255 - z * 4;
    if (ensOn) for (const e of R.ens) D.dot(ctx, bX(e.s[0]), bY(e.s[2]), 2, "rgba(199,146,234,0.8)");
    D.curve(ctx, R.a.path.map(([x, z]) => [bX(x), bY(z)]), "rgba(253,224,71,0.6)", 1.2);
    D.curve(ctx, R.b.path.map(([x, z]) => [bX(x), bY(z)]), "rgba(76,201,240,0.6)", 1.2);
    D.dot(ctx, bX(R.a.s[0]), bY(R.a.s[2]), 4, D.COL.accent);
    D.dot(ctx, bX(R.b.s[0]), bY(R.b.s[2]), 4, D.COL.sky);

    D.panel(ctx, 580, 280, 310, 150);
    D.meter(ctx, 595, 294, 135, "day", `${tNow.current.toFixed(1)}`, D.COL.text);
    const sep = Math.hypot(R.a.s[0] - R.b.s[0], R.a.s[1] - R.b.s[1], R.a.s[2] - R.b.s[2]);
    D.meter(ctx, 740, 294, 135, "difference A–B", sep < 0.01 ? sep.toExponential(1) : sep.toFixed(2), D.COL.bad);
    if (ensOn) {
      const p = R.ens.filter((e) => e.s[0] > 0).length / N_ENS;
      D.label(ctx, "ensemble: chance of the warm regime", 735, 356, { size: 10, color: D.COL.muted, maxW: 290 });
      D.barGauge(ctx, 600, 368, 270, 18, p, D.COL.warm, `${Math.round(p * 100)} %`);
    } else {
      D.wrapText(ctx, "Turn on the ensemble to forecast a probability instead of a single answer.", 598, 352, 280, 14, { size: 10, color: D.COL.muted });
    }
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="Two runs of Lorenz's 1963 chaotic model started from almost identical states, their time series and state-space paths diverging, with an optional ensemble probability"
      />
      <Controls>
        <Slider
          label="Starting difference"
          min={-7}
          max={-1}
          step={1}
          value={logEps}
          onChange={(v) => {
            setLogEps(v);
            restart(v);
          }}
          fmt={(v) => `10${String(v).replace("-", "⁻").replace(/\d/g, (d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(d)])}`}
        />
        <Segmented
          label="Ensemble"
          options={[
            { value: "off", label: "two runs only" },
            { value: "on", label: "24 members" },
          ]}
          value={ensOn ? "on" : "off"}
          onChange={(v) => {
            setEnsOn(v === "on");
            restart();
          }}
        />
        <div className="ctl-row">
          <label>{tl("Model")}</label>
          <div className="seg">
            <button type="button" className={`seg-btn${running ? " active" : ""}`} onClick={() => setRunning(!running)}>
              {tl(running ? "⏸ Pause" : "▶ Play")}
            </button>
            <button type="button" className="seg-btn" onClick={() => restart()}>
              {tl("↺ Reset")}
            </button>
          </div>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Day" value={shown.t.toFixed(1)} />
        <Readout label="Difference between the runs" value={shown.sep < 0.01 ? shown.sep.toExponential(1) : shown.sep.toFixed(2)} />
        <Readout label="Runs part on day" value={shown.split === null ? "not yet" : shown.split.toFixed(1)} tone="warn" />
        <Readout label="Run A / run B" value={`${tl(shown.aWarm ? "warm" : "cool")} / ${tl(shown.bWarm ? "warm" : "cool")}`} />
        <Readout label="Ensemble chance of warm" value={ensOn ? `${Math.round(shown.pWarm * 100)} %` : "—"} tone="good" />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.3 — A month of forecasts: daily clues, your probability of rain,
 * outcomes drawn from the true odds, a reliability diagram and the Brier
 * score against climatology.
 * ===================================================================== */

interface Day {
  trend: number; // hPa in 12 h
  sky: string;
  members: number; // of 51
  pTrue: number;
  rain: boolean;
}

const SKIES = ["clear", "fair-weather cumulus", "cirrus thickening", "altostratus", "low grey cloud", "towering cumulus"];

const MONTH: Day[] = (() => {
  const r = rng(2024);
  const out: Day[] = [];
  for (let i = 0; i < 30; i++) {
    const trend = Math.round((r() * 14 - 8) * 2) / 2;
    const skyI = trend < -4 ? 2 + Math.floor(r() * 3) : trend > 2 ? Math.floor(r() * 2) : Math.floor(r() * 6);
    const sky = SKIES[skyI];
    const skyBoost = [-1.2, -0.6, 0.4, 0.9, 0.6, 0.7][skyI];
    const logit = -1.1 - 0.32 * trend + skyBoost;
    const pTrue = 1 / (1 + Math.exp(-logit));
    const members = Math.round(51 * clamp(pTrue + (r() - 0.5) * 0.2, 0, 1));
    out.push({ trend, sky, members, pTrue, rain: r() < pTrue });
  }
  return out;
})();

const CLIM = 0.3;
const brier = (ps: Array<number | null>) => {
  let s = 0;
  let n = 0;
  ps.forEach((p, i) => {
    if (p === null) return;
    s += (p - (MONTH[i].rain ? 1 : 0)) ** 2;
    n++;
  });
  return n ? s / n : NaN;
};

export function ReliabilityLab() {
  const tl = useTl();
  const [fc, setFc] = useState<Array<number | null>>(Array(30).fill(null));
  const [guess, setGuess] = useState(30);
  const day = fc.findIndex((p) => p === null);
  const done = day === -1;
  const today = done ? null : MONTH[day];

  const bs = brier(fc);
  const bsClim = brier(fc.map((p) => (p === null ? null : CLIM)));
  const skill = 1 - bs / bsClim;
  const issued = fc.filter((p) => p !== null).length;

  const autoplay = (style: string) => {
    setFc(
      MONTH.map((d) => {
        if (style === "clim") return CLIM;
        if (style === "ens") return Math.round((d.members / 51) * 10) / 10;
        return d.members / 51 >= 0.5 ? 1 : 0;
      })
    );
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);

    /* ---- today's clues ---- */
    D.panel(ctx, 10, 10, 400, 250);
    if (today) {
      D.label(ctx, `${tl("Day")} ${day + 1} ${tl("of")} 30 — ${tl("clues for tomorrow")}`, 210, 28, { size: 12, bold: true, color: D.COL.accent, maxW: 380 });
      D.label(ctx, `${tl("Barometer")}: ${today.trend > 0 ? "+" : ""}${today.trend.toFixed(1)} hPa ${tl("in 12 h")}`, 30, 70, { size: 12, color: D.COL.text, align: "left", maxW: 370 });
      D.label(ctx, `${tl("Sky")}: ${tl(today.sky)}`, 30, 100, { size: 12, color: D.COL.text, align: "left", maxW: 370 });
      D.label(ctx, `${tl("Ensemble")}: ${today.members} ${tl("of 51 members give rain")}`, 30, 130, { size: 12, color: D.COL.text, align: "left", maxW: 370 });
      D.barGauge(ctx, 30, 160, 360, 22, guess / 100, D.COL.sky, `${tl("your forecast")}: ${guess} %`);
      D.wrapText(ctx, "Set your probability below and press Issue. Then the day happens.", 30, 210, 360, 15, { size: 10, color: D.COL.muted });
    } else {
      D.label(ctx, "month complete", 210, 40, { size: 14, bold: true, color: D.COL.accent });
      D.meter(ctx, 30, 70, 170, "your Brier score", bs.toFixed(3), D.COL.accent);
      D.meter(ctx, 210, 70, 180, "climatology (always 30 %)", bsClim.toFixed(3), D.COL.muted);
      D.meter(ctx, 30, 120, 360, "skill vs climatology", `${skill >= 0 ? "+" : ""}${skill.toFixed(2)}`, skill > 0 ? D.COL.good : D.COL.bad);
      D.wrapText(ctx, skill > 0.15 ? "Skilful: you told rainy days from dry ones better than the average could." : skill > -0.05 ? "About as good as climatology." : "Worse than climatology: overconfident forecasts are punished hard.", 30, 186, 360, 15, { size: 11, color: D.COL.text });
    }

    /* ---- the month strip ---- */
    D.panel(ctx, 10, 270, 400, 160);
    D.label(ctx, "the month: bar = your probability, dot = rain fell", 210, 286, { size: 10, color: D.COL.muted, maxW: 380 });
    fc.forEach((p, i) => {
      const x = 22 + i * 12.6;
      ctx.fillStyle = "#16202e";
      ctx.fillRect(x, 300, 10, 100);
      if (p !== null) {
        ctx.fillStyle = "rgba(76,201,240,0.75)";
        ctx.fillRect(x, 400 - p * 100, 10, p * 100);
        D.dot(ctx, x + 5, 414, 3.5, MONTH[i].rain ? D.COL.rain : "#33445e");
      }
    });

    /* ---- reliability diagram ---- */
    D.panel(ctx, 420, 10, 470, 420);
    D.label(ctx, "reliability diagram", 655, 28, { size: 12, bold: true, color: D.COL.accent });
    const rx = 480;
    const ry = 50;
    const rs = 330;
    const RX = (p: number) => rx + p * rs;
    const RY = (f: number) => ry + rs - f * rs;
    D.axes(ctx, rx, ry, rs, rs);
    D.label(ctx, "forecast probability", rx + rs / 2, ry + rs + 24, { size: 10, color: D.COL.muted });
    D.label(ctx, "observed frequency", rx + 4, ry - 10, { size: 10, color: D.COL.muted, align: "left" });
    D.dashed(ctx, [[RX(0), RY(0)], [RX(1), RY(1)]], "rgba(221,230,240,0.4)", 1.2);
    D.dashed(ctx, [[RX(0), RY(CLIM)], [RX(1), RY(CLIM)]], "rgba(143,160,179,0.3)", 1, [2, 4]);
    D.label(ctx, "climatology", RX(1) - 2, RY(CLIM) - 8, { size: 9, color: D.COL.muted, align: "right" });
    D.label(ctx, "perfectly reliable", RX(0.72), RY(0.82), { size: 9, color: D.COL.muted });
    for (const p of [0, 0.5, 1]) {
      D.label(ctx, `${p * 100}%`, RX(p), ry + rs + 9, { size: 9, color: D.COL.muted, mono: true });
      D.label(ctx, `${p * 100}%`, rx - 6, RY(p), { size: 9, color: D.COL.muted, align: "right", mono: true });
    }
    for (let b = 0; b <= 10; b++) {
      const lo = b / 10 - 0.05;
      const hi = b / 10 + 0.05;
      const idx = fc.map((p, i) => (p !== null && p >= lo && p < hi ? i : -1)).filter((i) => i >= 0);
      if (!idx.length) continue;
      const freq = idx.filter((i) => MONTH[i].rain).length / idx.length;
      D.dot(ctx, RX(b / 10), RY(freq), 4 + Math.sqrt(idx.length) * 2.5, "rgba(253,224,71,0.75)");
      D.label(ctx, `${idx.length}`, RX(b / 10), RY(freq), { size: 9, color: "#2a2203", bold: true });
    }
    D.label(ctx, `${tl("forecasts issued")}: ${issued}`, 655, 420, { size: 10, color: D.COL.muted });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A month of daily rain forecasts: today's clues, your probability, the outcomes, and a reliability diagram with the Brier score against climatology"
      />
      <Controls>
        <Slider label="Your probability of rain" min={0} max={100} step={10} value={guess} onChange={setGuess} fmt={(v) => `${v} %`} />
        <div className="ctl-row">
          <label>{tl("Forecast")}</label>
          <div className="seg">
            <button
              type="button"
              className="seg-btn active"
              disabled={done}
              onClick={() => {
                const next = fc.slice();
                next[day] = guess / 100;
                setFc(next);
              }}
            >
              {tl("Issue")}
            </button>
            <button type="button" className="seg-btn" onClick={() => setFc(Array(30).fill(null))}>
              {tl("↺ New month")}
            </button>
          </div>
        </div>
        <Segmented
          label="Let someone else play"
          options={[
            { value: "clim", label: "always 30 %" },
            { value: "ens", label: "follow the ensemble" },
            { value: "over", label: "overconfident 0 / 100 %" },
          ]}
          value=""
          onChange={autoplay}
        />
      </Controls>
      <Readouts>
        <Readout label="Forecasts issued" value={`${issued} / 30`} />
        <Readout label="Brier score" value={isNaN(bs) ? "—" : bs.toFixed(3)} tone="amber" />
        <Readout label="Climatology's Brier score" value={isNaN(bsClim) ? "—" : bsClim.toFixed(3)} />
        <Readout label="Skill vs climatology" value={isNaN(skill) ? "—" : `${skill >= 0 ? "+" : ""}${skill.toFixed(2)}`} tone={skill > 0 ? "good" : "warn"} />
        <Readout label="Rain fell on" value={`${fc.filter((p, i) => p !== null && MONTH[i].rain).length} ${tl("days so far")}`} />
      </Readouts>
    </>
  );
}

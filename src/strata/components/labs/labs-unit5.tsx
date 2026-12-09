"use client";

import { useRef, useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Controls, Readout, Readouts, Segmented, Slider, useTl } from "@/strata/components/controls";
import { clamp, fmtInt, rng } from "@/strata/lib/sim/helpers";
import * as D from "@/strata/lib/sim/draw";

/* =====================================================================
 * Lab 5.1 — Climate and soil. Chemical weathering speeds up with warmth
 * and water (roughly doubling every 10 °C); frost shattering needs water
 * and temperatures that swing across freezing. A Peltier-style map shows
 * both; the soil profile shows what 10,000 years of that climate leaves.
 * ===================================================================== */

type Bedrock = "granite" | "basalt" | "limestone";

const ROCK_K: Record<Bedrock, number> = { granite: 1, basalt: 1.6, limestone: 2.5 };
/** Share of the weathered rock left behind as soil: limestone mostly dissolves away. */
const RESIDUE: Record<Bedrock, number> = { granite: 1, basalt: 1, limestone: 0.15 };

function chemRate(T: number, rain: number) {
  // relative to a temperate climate (10 °C, 800 mm): water × Arrhenius-like warmth
  return (Math.min(rain, 3000) / 800) * 2 ** ((T - 10) / 10);
}

function frostRate(T: number, rain: number) {
  // freeze–thaw: needs water, peaks where the mean temperature sits near freezing
  return Math.min(1, rain / 500) * Math.exp(-(((T - 1) / 6) ** 2));
}

const PRESETS: Array<{ id: string; label: string; T: number; rain: number }> = [
  { id: "tundra", label: "tundra", T: -6, rain: 300 },
  { id: "alpine", label: "mountain", T: 2, rain: 1400 },
  { id: "desert", label: "hot desert", T: 24, rain: 120 },
  { id: "temperate", label: "temperate forest", T: 10, rain: 800 },
  { id: "tropics", label: "rainforest", T: 26, rain: 2600 },
];

export function WeatheringLab() {
  const tl = useTl();
  const [T, setT] = useState(10);
  const [rain, setRain] = useState(800);
  const [rock, setRock] = useState<Bedrock>("granite");

  const chem = chemRate(T, rain) * ROCK_K[rock];
  const frost = frostRate(T, rain);
  const life = clamp(rain / 1000, 0, 1) * clamp((T + 4) / 22, 0, 1); // plants and soil animals
  // soil depth after 10,000 years, in metres (very rough)
  const depth = clamp(0.2 + 0.6 * chem * RESIDUE[rock] + 0.4 * frost, 0.15, 10);
  const dry = rain < 400;
  const red = T > 18 && rain > 1200;
  const main = chem < 0.5 && frost < 0.25 ? "slow: too dry or too cold for much of either" : chem > 1.4 * frost + 0.15 ? (rock === "limestone" ? "chemical: dissolving (carbonation)" : "chemical: minerals rot to clay") : frost > 0.25 ? "physical: frost wedging" : "slow: too dry or too cold for much of either";

  const draw = (ctx: CanvasRenderingContext2D) => {
    /* ---- soil profile ---- */
    D.panel(ctx, 14, 14, 400, 420);
    D.label(ctx, "soil profile after 10,000 years", 214, 32, { size: 11, bold: true, color: D.COL.text });
    const x0 = 70;
    const w = 300;
    const top = 90;
    const pxPerM = 100; // 3 m shown
    // surface and plants
    const r = rng(3);
    if (life > 0.05) {
      const n = Math.round(life * 14);
      for (let i = 0; i < n; i++) {
        const px = x0 + 10 + r() * (w - 20);
        const h = 6 + life * 22 * (0.5 + 0.5 * r());
        D.wire(ctx, [[px, top], [px, top - h]], "#6b4e2e", 2);
        D.dot(ctx, px, top - h, 4 + life * 8, T > 20 ? "#2f8f46" : "#4f8f3a");
      }
    }
    if (T < -2) {
      ctx.fillStyle = "rgba(235,242,250,0.85)";
      ctx.fillRect(x0, top - 5, w, 5);
    }
    // horizons (the O layer is drawn thicker than scale so it stays visible)
    const soilPx = Math.min(280, depth * pxPerM);
    const O = life > 0.15 ? 12 : 0;
    const A = Math.max(life > 0.1 ? 14 : 0, soilPx * (0.12 + 0.2 * life));
    const B = Math.max(10, soilPx - A - O);
    const C = 16 + frost * 60;
    let y = top;
    const band = (h: number, col: string, name: string, desc: string) => {
      if (h < 2) return;
      ctx.fillStyle = col;
      ctx.fillRect(x0, y, w, h);
      if (h >= 10) D.label(ctx, name, x0 - 14, y + h / 2, { size: 12, bold: true, color: D.COL.text });
      if (h > 20) D.label(ctx, desc, x0 + w / 2, y + h / 2, { size: 10, color: "rgba(255,255,255,0.85)", maxW: w - 10 });
      y += h;
    };
    band(O, "#2a1d12", "O", "");
    band(A, life > 0.4 ? "#3b2a1c" : "#6e5a45", "A", "topsoil: humus + minerals");
    const bCol = red ? "#a2482a" : dry ? "#b79b73" : rock === "limestone" ? "#8a6a48" : "#8b6a3e";
    const by = y;
    band(B, bCol, "B", red ? "subsoil: iron oxides, clay" : dry ? "subsoil: little leaching" : "subsoil: clay washed down");
    if (dry && B > 10) {
      // caliche: calcium carbonate left behind where rain cannot wash it out
      for (let i = 0; i < 18; i++) D.dot(ctx, x0 + 10 + r() * (w - 20), by + B * (0.55 + r() * 0.35), 3 + r() * 3, "#efe9d8");
      if (B > 40) D.label(ctx, "caliche nodules", x0 + w - 6, by + B - 6, { size: 9, color: "#efe9d8", align: "right" });
    }
    if (depth > 3) D.label(ctx, tl("soil continues to ≈ {n} m").replace("{n}", String(Math.round(depth))), x0 + w / 2, y - 12, { size: 10, bold: true, color: "#fff" });
    const cy = y;
    band(C, "#7c7268", "C", "broken, rotting bedrock");
    for (let i = 0; i < 26 + frost * 30; i++) {
      const s = 4 + r() * (6 + frost * 8);
      const fx = x0 + 6 + r() * (w - 20);
      const fy = cy + 4 + r() * Math.max(0, C - 12);
      D.poly(ctx, [[fx, fy], [fx + s, fy + s * 0.4], [fx + s * 0.3, fy + s]], "#9a9087");
    }
    const rockCol = rock === "granite" ? "#c9a59a" : rock === "basalt" ? "#3d3b3a" : "#b6bcb0";
    ctx.fillStyle = rockCol;
    ctx.fillRect(x0, y, w, Math.max(0, 420 - y));
    D.label(ctx, "R", x0 - 14, Math.min(410, y + 20), { size: 12, bold: true, color: D.COL.text });
    D.label(ctx, `${rock} bedrock`, x0 + w / 2, Math.min(412, y + (rock === "limestone" ? 50 : 20)), { size: 10, color: rock === "basalt" ? "#ddd" : "#222" });
    if (rock === "limestone" && chem > 1) {
      // solution hollows along joints
      for (let i = 0; i < 4; i++) {
        const jx = x0 + 40 + i * 70;
        D.poly(ctx, [[jx - 8, y], [jx + 8, y], [jx + 2, y + 18 + chem * 4], [jx - 2, y + 18 + chem * 4]], bCol);
      }
    }
    // depth scale
    D.wire(ctx, [[x0 + w + 16, top], [x0 + w + 16, top + 3 * pxPerM]], D.COL.muted, 1);
    for (let m = 0; m <= 3; m += 0.5) {
      D.wire(ctx, [[x0 + w + 12, top + m * pxPerM], [x0 + w + 20, top + m * pxPerM]], D.COL.muted, 1);
      D.label(ctx, `${m} m`, x0 + w + 24, top + m * pxPerM, { size: 9, align: "left", color: D.COL.muted });
    }

    /* ---- Peltier-style climate map ---- */
    const px = 430;
    D.panel(ctx, px, 14, 456, 420);
    D.label(ctx, "which weathering wins where", px + 228, 28, { size: 11, bold: true, color: D.COL.text });
    const gx = px + 56;
    const gy = 56;
    const gw = 370;
    const gh = 250;
    const Tx = (t: number) => gx + ((t + 15) / 45) * gw;
    const Ry = (mm: number) => gy + gh - (mm / 3000) * gh;
    const N = 46;
    for (let i = 0; i < N; i++) {
      for (let j = 0; j < 30; j++) {
        const t = -15 + ((i + 0.5) / N) * 45;
        const mm = ((j + 0.5) / 30) * 3000;
        const c = clamp(chemRate(t, mm) / 6, 0, 1);
        const f = frostRate(t, mm);
        ctx.fillStyle = `rgb(${Math.round(20 + 200 * c)},${Math.round(30 + 60 * c + 80 * f)},${Math.round(40 + 190 * f)})`;
        ctx.fillRect(gx + (i / N) * gw, gy + gh - ((j + 1) / 30) * gh, gw / N + 0.6, gh / 30 + 0.6);
      }
    }
    D.axes(ctx, gx, gy, gw, gh, "mean annual temperature (°C)");
    D.label(ctx, "rainfall (mm per year)", gx - 40, gy - 12, { size: 10, align: "left", color: D.COL.muted });
    for (const t of [-10, 0, 10, 20, 30]) D.label(ctx, String(t), Tx(t), gy + gh + 8, { size: 9, color: D.COL.muted });
    for (const mm of [0, 1000, 2000, 3000]) D.label(ctx, fmtInt(mm), gx - 4, Ry(mm), { size: 9, color: D.COL.muted, align: "right" });
    D.label(ctx, "frost", Tx(0), Ry(1900), { size: 12, bold: true, color: "#dbeaff" });
    D.label(ctx, "chemical", Tx(24), Ry(2400), { size: 12, bold: true, color: "#fff2e0" });
    D.label(ctx, "little of either", Tx(12), Ry(90), { size: 10, color: D.COL.muted });
    for (const p of PRESETS) {
      D.ring(ctx, Tx(p.T), Ry(p.rain), 4, "rgba(255,255,255,0.5)", 1);
    }
    D.dot(ctx, Tx(T), Ry(rain), 7, D.COL.accent);
    D.ring(ctx, Tx(T), Ry(rain), 11, D.COL.accent, 2);
    // gauges
    D.label(ctx, "chemical weathering", px + 20, 352, { size: 10, align: "left", color: D.COL.muted });
    D.barGauge(ctx, px + 170, 343, 266, 18, chem / 12, "#e0844a", `× ${chem.toFixed(1)}`);
    D.label(ctx, "frost wedging", px + 20, 380, { size: 10, align: "left", color: D.COL.muted });
    D.barGauge(ctx, px + 170, 371, 266, 18, frost, "#7fb2ff", `${Math.round(frost * 100)} %`);
    D.label(ctx, "plants and soil life", px + 20, 408, { size: 10, align: "left", color: D.COL.muted });
    D.barGauge(ctx, px + 170, 399, 266, 18, life, "#5fb35a", `${Math.round(life * 100)} %`);
  };

  return (
    <>
      <SimCanvas width={900} height={448} draw={draw} label="A soil profile on the left and a climate map of weathering on the right, set by temperature, rainfall and bedrock" />
      <Controls>
        <Segmented
          label="Climate"
          options={PRESETS.map((p) => ({ value: p.id, label: p.label }))}
          value={PRESETS.find((p) => p.T === T && p.rain === rain)?.id ?? ""}
          onChange={(v) => {
            const p = PRESETS.find((q) => q.id === v);
            if (p) {
              setT(p.T);
              setRain(p.rain);
            }
          }}
        />
        <Slider label="Mean temperature" min={-15} max={30} step={1} value={T} onChange={setT} fmt={(v) => `${v} °C`} />
        <Slider label="Rainfall" min={0} max={3000} step={50} value={rain} onChange={setRain} fmt={(v) => `${fmtInt(v)} ${tl("mm/yr")}`} />
        <Segmented
          label="Bedrock"
          options={[
            { value: "granite", label: "granite" },
            { value: "basalt", label: "basalt" },
            { value: "limestone", label: "limestone" },
          ]}
          value={rock}
          onChange={setRock}
        />
      </Controls>
      <Readouts>
        <Readout label="Main process" value={main} tone="amber" />
        <Readout label="Chemical weathering vs temperate granite" value={`× ${chem.toFixed(1)}`} />
        <Readout label="Soil depth (rough)" value={`≈ ${depth < 1 ? depth.toFixed(1) : Math.round(depth)} m`} tone="good" />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.2 — A meandering river. The channel is a line of points; each
 * bend's outer bank erodes and its inner bank grows, so bends grow and
 * travel downstream. When two loops touch, the river cuts through and the
 * abandoned loop becomes an oxbow lake.
 * ===================================================================== */

type Pt = [number, number];

const FLOWS = {
  low: { w: 18, d: 0.8, v: 0.4, rate: 0.25 },
  bankfull: { w: 30, d: 2.5, v: 1.2, rate: 1 },
  flood: { w: 34, d: 4, v: 2, rate: 2.2 },
} as const;
type Flow = keyof typeof FLOWS;

const RX0 = 20;
const RX1 = 880;
const RY = 215;
const SPACING = 8;

function initRiver(seed: number): Pt[] {
  const r = rng(seed);
  const pts: Pt[] = [];
  const a1 = 10 + r() * 10;
  const a2 = 4 + r() * 6;
  const ph = r() * 6;
  for (let x = RX0; x <= RX1; x += SPACING) {
    pts.push([x, RY + a1 * Math.sin(x / 70 + ph) + a2 * Math.sin(x / 31 + 2 * ph) + (r() - 0.5) * 2]);
  }
  return pts;
}

function resample(pts: Pt[]): Pt[] {
  const out: Pt[] = [pts[0]];
  let carry = 0;
  for (let i = 1; i < pts.length; i++) {
    const [ax, ay] = pts[i - 1];
    const [bx, by] = pts[i];
    const seg = Math.hypot(bx - ax, by - ay);
    let d = SPACING - carry;
    while (d <= seg) {
      out.push([ax + ((bx - ax) * d) / seg, ay + ((by - ay) * d) / seg]);
      d += SPACING;
    }
    carry = seg - (d - SPACING);
  }
  out.push(pts[pts.length - 1]);
  return out;
}

function pathLen(pts: Pt[]) {
  let s = 0;
  for (let i = 1; i < pts.length; i++) s += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  return s;
}

interface RiverSim {
  pts: Pt[];
  oxbows: Array<{ pts: Pt[]; age: number }>;
  bars: Array<{ x: number; y: number; age: number }>;
  years: number;
  cutoffs: number;
  work: number;
  rand: () => number;
}

export function MeanderLab() {
  const tl = useTl();
  const [flow, setFlow] = useState<Flow>("bankfull");
  const [running, setRunning] = useState(true);
  const [seed, setSeed] = useState(1);
  const [stats, setStats] = useState({ years: 0, sinuosity: 1, cutoffs: 0 });
  const sim = useRef<RiverSim | null>(null);
  const seedRef = useRef(0);
  const acc = useRef(0);

  const F = FLOWS[flow];
  const Q = F.w * F.d * F.v;

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    if (!sim.current || seedRef.current !== seed) {
      sim.current = { pts: initRiver(seed), oxbows: [], bars: [], years: 0, cutoffs: 0, work: 0, rand: rng(seed + 101) };
      seedRef.current = seed;
    }
    const S = sim.current;
    if (running) {
      // fixed-size sub-steps; a bigger flow simply runs more of them
      S.work += F.rate * dt * 60;
      let budget = 12;
      while (S.work >= 1 && budget-- > 0) {
        S.work -= 1;
        const p = S.pts;
        const n = p.length;
        // signed curvature at each node
        const kap = new Array<number>(n).fill(0);
        // measured over three nodes each way, so node-sized wiggles can't feed themselves
        for (let i = 3; i < n - 3; i++) {
          const ax = p[i][0] - p[i - 3][0];
          const ay = p[i][1] - p[i - 3][1];
          const bx = p[i + 3][0] - p[i][0];
          const byy = p[i + 3][1] - p[i][1];
          kap[i] = Math.atan2(ax * byy - ay * bx, ax * bx + ay * byy) / (3 * SPACING);
        }
        // the fastest water reaches the outer bank a little downstream of
        // the bend's apex: weight curvature from upstream (a lag)
        const lag = new Array<number>(n).fill(0);
        let run = 0;
        for (let i = 1; i < n - 1; i++) {
          run = run * 0.82 + kap[i] * 0.18;
          lag[i] = 0.5 * kap[i] + 0.5 * run;
        }
        const move = 0.33;
        const next: Pt[] = p.map((q) => [q[0], q[1]] as Pt);
        for (let i = 2; i < n - 2; i++) {
          const tx = p[i + 1][0] - p[i - 1][0];
          const ty = p[i + 1][1] - p[i - 1][1];
          const tlen = Math.hypot(tx, ty) || 1;
          const nx = -ty / tlen;
          const ny = tx / tlen;
          // outer bank lies opposite the centre of curvature
          // ends are pinned to the valley, so bends die away towards them
          const taper = Math.min(1, i / 15, (n - 1 - i) / 15);
          const m = -clamp(lag[i] * 60, -1.2, 1.2) * move * taper;
          next[i] = [p[i][0] + nx * m, p[i][1] + ny * m];
          if (Math.abs(lag[i]) > 0.03 && S.rand() < 0.0006) {
            // sand and gravel pile up on the inside of the bend: a point bar
            const off = (F.w / 6 + 8) * Math.sign(m);
            S.bars.push({ x: p[i][0] - nx * off, y: p[i][1] - ny * off, age: 0 });
          }
        }
        // keep the river inside its valley
        for (const q of next) {
          q[0] = clamp(q[0], RX0, RX1);
          q[1] = clamp(q[1], 50, 380);
        }
        // smoothing stops small kinks from growing faster than real bends
        for (let i = 1; i < n - 1; i++) {
          next[i] = [
            0.1 * next[i - 1][0] + 0.8 * next[i][0] + 0.1 * next[i + 1][0],
            0.1 * next[i - 1][1] + 0.8 * next[i][1] + 0.1 * next[i + 1][1],
          ];
        }
        let pts = resample(next);
        // cutoff: two stretches of the channel far apart along the river but close on the ground
        outer: for (let i = 0; i < pts.length; i++) {
          for (let j = i + 12; j < pts.length; j++) {
            if (Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]) < 12) {
              S.oxbows.push({ pts: pts.slice(i, j + 1), age: 0 });
              pts = [...pts.slice(0, i + 1), ...pts.slice(j)];
              S.cutoffs += 1;
              break outer;
            }
          }
        }
        S.pts = pts;
        S.years += 1 / 3;
      }
      for (const o of S.oxbows) o.age += dt;
      S.oxbows = S.oxbows.filter((o) => o.age < 60).slice(-10);
      for (const b of S.bars) b.age += dt;
      S.bars = S.bars.filter((b) => b.age < 20).slice(-40);
    }

    // floodplain
    ctx.fillStyle = "#3e5a2c";
    ctx.fillRect(14, 30, 872, 370);
    const r = rng(77);
    for (let i = 0; i < 120; i++) D.dot(ctx, 20 + r() * 860, 36 + r() * 360, 2 + r() * 3, "rgba(30,60,20,0.6)");
    ctx.fillStyle = "#56604a";
    ctx.fillRect(14, 14, 872, 22);
    ctx.fillRect(14, 394, 872, 40);
    D.label(ctx, "valley side", 450, 25, { size: 10, color: D.COL.muted });
    D.label(ctx, "valley side", 450, 414, { size: 10, color: D.COL.muted });
    // oxbow lakes, silting up as they age
    for (const o of S.oxbows) {
      const a = 1 - o.age / 60;
      ctx.save();
      ctx.globalAlpha = 0.25 + 0.75 * a;
      D.wire(ctx, o.pts, o.age > 40 ? "#5b6b3a" : "#3f74a8", 6 + 4 * a);
      ctx.restore();
    }
    for (const b of S.bars) {
      ctx.save();
      ctx.globalAlpha = 1 - b.age / 20;
      D.dot(ctx, b.x, b.y, 5, "#d9c08a");
      ctx.restore();
    }
    // channel
    const width = F.w / 3 + 4;
    D.wire(ctx, S.pts, "#c9b07a", width + 5);
    D.wire(ctx, S.pts, "#3b82c4", width);
    D.arrow(ctx, 40, 60, 100, 60, "#cfe3ff", 2);
    D.label(ctx, "flow", 70, 48, { size: 10, color: "#cfe3ff" });
    // the newest oxbow gets a label
    const last = S.oxbows[S.oxbows.length - 1];
    if (last && last.age < 30) {
      const m = last.pts[Math.floor(last.pts.length / 2)];
      D.label(ctx, "oxbow lake", clamp(m[0], 60, 840), clamp(m[1] + (m[1] > RY ? 22 : -22), 50, 385), { size: 11, bold: true, color: "#e8f2ff" });
    }

    // stats, throttled
    acc.current += dt;
    if (acc.current > 0.3) {
      acc.current = 0;
      const sin = pathLen(S.pts) / (RX1 - RX0);
      setStats({ years: S.years, sinuosity: sin, cutoffs: S.cutoffs });
    }
  };

  return (
    <>
      <SimCanvas width={900} height={448} draw={draw} label="A map of a river meandering across its floodplain; bends grow and are cut off to leave oxbow lakes" />
      <Controls>
        <Segmented
          label="Flow"
          options={[
            { value: "low", label: "low flow" },
            { value: "bankfull", label: "bankfull" },
            { value: "flood", label: "flood" },
          ]}
          value={flow}
          onChange={setFlow}
        />
        <div className="ctl-row">
          <button type="button" className="btn small" onClick={() => setRunning((x) => !x)}>
            {running ? tl("⏸ Pause") : tl("▶ Run")}
          </button>{" "}
          <button
            type="button"
            className="btn small secondary"
            onClick={() => {
              setSeed((s) => s + 1);
              setRunning(true);
            }}
          >
            {tl("↺ New river")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Discharge Q = w × d × v" value={`${F.w} × ${F.d} × ${F.v} = ${fmtInt(Q)} m³/s`} tone="amber" />
        <Readout label="Sinuosity" value={stats.sinuosity.toFixed(2)} />
        <Readout label="Oxbow lakes made" value={String(stats.cutoffs)} tone="good" />
        <Readout label="Time (model)" value={tl("≈ {n} years").replace("{n}", fmtInt(Math.round(stats.years / 10) * 10))} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.3 — Glacier mass balance. Above the equilibrium-line altitude
 * (ELA) more snow falls each year than melts; below it more melts. The
 * glacier grows or shrinks until the two balance — with a delay.
 * ===================================================================== */

const Z_TOP = 3400; // m, head of the valley
const SLOPE = 0.1; // bed drops 100 m per km
const VALLEY_KM = 22;

function eqLength(ela: number) {
  // linear balance gradient, constant width: balance when the ELA sits halfway
  // down the glacier → L = 2 (z_top − ELA) / slope
  return clamp((2 * (Z_TOP - ela)) / SLOPE / 1000, 0, VALLEY_KM);
}

export function GlacierLab() {
  const tl = useTl();
  const [dT, setDT] = useState(0);
  const [snow, setSnow] = useState(1);
  const [running, setRunning] = useState(true);
  const [view, setView] = useState({ year: 0, L: 9 });
  const L = useRef(9);
  const year = useRef(0);
  const moraines = useRef<number[]>([]);
  const growing = useRef(false);
  const acc = useRef(0);

  const ela = 2950 + 150 * dT - 350 * Math.log2(snow);
  const Leq = eqLength(ela);

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    if (running) {
      const yrs = dt * 20; // 1 s = 20 years
      const tau = 45 / Math.sqrt(snow); // response time, years
      const before = L.current;
      L.current += (Leq - L.current) * (1 - Math.exp(-yrs / tau));
      year.current += yrs;
      const nowGrowing = L.current > before + 1e-6;
      if (growing.current && L.current < before - 1e-6) {
        // the snout just turned back: it leaves a terminal moraine
        if (!moraines.current.some((m) => Math.abs(m - before) < 0.4)) moraines.current = [...moraines.current, before].slice(-6);
      }
      if (nowGrowing || L.current < before - 1e-6) growing.current = nowGrowing;
      acc.current += dt;
      if (acc.current > 0.2) {
        acc.current = 0;
        setView({ year: year.current, L: L.current });
      }
    }
    const x0 = 50;
    const x1 = 860;
    const zMin = 900;
    const zMax = 3700;
    const X = (km: number) => x0 + (km / VALLEY_KM) * (x1 - x0);
    const Z = (z: number) => 400 - ((z - zMin) / (zMax - zMin)) * 360;
    const bed = (km: number) => Z_TOP - SLOPE * km * 1000;
    // sky and valley
    ctx.fillStyle = "#0d1724";
    ctx.fillRect(14, 14, 872, 420);
    const ground: Pt[] = [[14, 434]];
    for (let km = 0; km <= VALLEY_KM; km += 0.5) ground.push([X(km), Z(bed(km))]);
    ground.push([886, Z(bed(VALLEY_KM))], [886, 434]);
    D.poly(ctx, ground, "#5a4a3c");
    D.poly(ctx, [[14, Z(Z_TOP + 300)], [X(0), Z(Z_TOP)], [X(0), 434], [14, 434]], "#5a4a3c");
    // moraines
    for (const m of moraines.current) {
      const mx = X(m);
      const mz = Z(bed(m));
      D.poly(ctx, [[mx - 14, mz + 2], [mx, mz - 12], [mx + 12, mz + 2]], "#8d7b68");
    }
    if (moraines.current.length > 0) {
      const m = moraines.current[moraines.current.length - 1];
      D.label(ctx, "terminal moraine", X(m), Z(bed(m)) - 24, { size: 10, color: "#d8c8b4" });
    }
    // ice: thickness ~ parabola (Nye), thickest near the head
    const Lc = L.current;
    if (Lc > 0.05) {
      const H = Math.min(420, 120 + 40 * Lc); // m of ice at the head
      const top: Pt[] = [];
      const bot: Pt[] = [];
      for (let k = 0; k <= 60; k++) {
        const km = (k / 60) * Lc;
        const h = H * Math.sqrt(Math.max(0, 1 - km / Lc));
        top.push([X(km), Z(bed(km) + h)]);
        bot.push([X(km), Z(bed(km))]);
      }
      const shape = [...top, ...bot.reverse()];
      D.poly(ctx, shape, "#9fc4e0");
      // accumulation zone above the ELA: fresh snow
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, 900, Z(ela));
      ctx.clip();
      D.poly(ctx, shape, "#f2f6fb");
      ctx.restore();
      // flow arrows inside the ice
      for (let km = 0.6; km < Lc - 0.4; km += 2) {
        const h = H * Math.sqrt(Math.max(0, 1 - km / Lc));
        if (h < 50) continue;
        D.arrow(ctx, X(km), Z(bed(km) + h * 0.45), X(km + 0.8), Z(bed(km + 0.8) + h * 0.4), "rgba(40,80,120,0.7)", 1.5, 6);
      }
      D.label(ctx, "snout", X(Lc), Z(bed(Lc)) + 16, { size: 10, color: D.COL.text });
    }
    // ELA line
    D.dashed(ctx, [[14, Z(ela)], [886, Z(ela)]], D.COL.amber, 1.5, [8, 6]);
    D.label(ctx, `${tl("equilibrium line")} ${fmtInt(ela)} m`, 880, Z(ela) - 10, { size: 11, bold: true, color: D.COL.amber, align: "right" });
    D.label(ctx, "accumulation: more snow than melt", 880, Z(ela) - 28, { size: 10, color: "#e8f0fa", align: "right" });
    D.label(ctx, "ablation: more melt than snow", 880, Z(ela) + 14, { size: 10, color: "#cfe3ff", align: "right" });
    // km scale
    for (let km = 0; km <= VALLEY_KM; km += 5) D.label(ctx, `${km} km`, X(km), 426, { size: 9, color: D.COL.muted });
  };

  const trend = Leq > view.L + 0.1 ? "advancing" : Leq < view.L - 0.1 ? "retreating" : "in balance";

  return (
    <>
      <SimCanvas width={900} height={448} draw={draw} label="A valley glacier in side view with its equilibrium line; the glacier advances or retreats as climate changes and leaves moraines" />
      <Controls>
        <Slider label="Summer warmth (vs today)" min={-3} max={4} step={0.5} value={dT} onChange={setDT} fmt={(v) => `${v > 0 ? "+" : ""}${v.toFixed(1)} °C`} />
        <Slider label="Snowfall (× today)" min={0.5} max={2} step={0.1} value={snow} onChange={setSnow} fmt={(v) => `× ${v.toFixed(1)}`} />
        <div className="ctl-row">
          <button type="button" className="btn small" onClick={() => setRunning((x) => !x)}>
            {running ? tl("⏸ Pause") : tl("▶ Run")}
          </button>{" "}
          <button
            type="button"
            className="btn small secondary"
            onClick={() => {
              L.current = 9;
              year.current = 0;
              moraines.current = [];
              growing.current = false;
              setDT(0);
              setSnow(1);
              setView({ year: 0, L: 9 });
            }}
          >
            {tl("↺ Reset")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Glacier length" value={`${view.L.toFixed(1)} km`} />
        <Readout label="Length it is heading for" value={`${Leq.toFixed(1)} km`} tone="amber" />
        <Readout label="Glacier is" value={trend} tone={trend === "advancing" ? "good" : trend === "retreating" ? "warn" : undefined} />
        <Readout label="Years run" value={fmtInt(view.year)} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.4 — A well in an aquifer. Pumping draws the water table down in a
 * cone around the well; how deep and how wide depends on how easily water
 * flows through the ground (hydraulic conductivity, K). Steady-state
 * Thiem equation.
 * ===================================================================== */

type Aquifer = "gravel" | "sand" | "silt" | "clay";

const AQ: Record<Aquifer, { K: number; n: number; grain: number; col: string }> = {
  gravel: { K: 200, n: 0.28, grain: 7, col: "#9b8f7f" },
  sand: { K: 10, n: 0.35, grain: 3, col: "#c8a26b" },
  silt: { K: 0.3, n: 0.45, grain: 1.6, col: "#9c8a6e" },
  clay: { K: 0.001, n: 0.5, grain: 0.8, col: "#7f6f5d" },
};

const B_AQ = 20; // saturated thickness, m
const R_INF = 400; // radius of influence, m
const R_WELL = 0.15;

function drawdown(Q: number, K: number, r: number) {
  // Thiem (confined form, used here as an approximation): s = Q/(2πKb) · ln(R/r)
  if (r >= R_INF) return 0;
  return (Q / (2 * Math.PI * K * B_AQ)) * Math.log(R_INF / Math.max(r, R_WELL));
}

export function GroundwaterLab() {
  const tl = useTl();
  const [aq, setAq] = useState<Aquifer>("sand");
  const [Q, setQ] = useState(400);
  const [nb, setNb] = useState(60);

  const A = AQ[aq];
  const sWell = drawdown(Q, A.K, R_WELL);
  const sNb = drawdown(Q, A.K, nb);
  const wellDry = sWell > B_AQ * 0.9;
  const nbPump = 4; // neighbour's pump sits 4 m below the original water table
  const nbDry = sNb > nbPump;

  const draw = (ctx: CanvasRenderingContext2D) => {
    const x0 = 30;
    const x1 = 870;
    const xc = (x0 + x1) / 2;
    const half = 450; // metres shown each side
    const X = (m: number) => xc + (m / half) * ((x1 - x0) / 2);
    const surf = 80;
    const wt0 = 150; // original water table, px
    const pxPerM = 9;
    const base = wt0 + B_AQ * pxPerM; // base of aquifer
    // ground
    ctx.fillStyle = "#0d1724";
    ctx.fillRect(14, 14, 872, surf - 14);
    ctx.fillStyle = "#6b5a46";
    ctx.fillRect(14, surf, 872, wt0 - surf);
    ctx.fillStyle = A.col;
    ctx.fillRect(14, wt0, 872, base - wt0);
    ctx.fillStyle = "#3d342c";
    ctx.fillRect(14, base, 872, 434 - base);
    D.label(ctx, "unsaturated zone: air in the pores", 120, surf + 18, { size: 10, align: "left", color: "#e6dccd" });
    D.label(ctx, "impermeable bedrock", 120, base + 22, { size: 10, align: "left", color: D.COL.muted });
    // grains
    const r = rng(aq.length * 7);
    const g = A.grain;
    for (let i = 0; i < 380; i++) {
      const gx = 14 + r() * 872;
      const gy = surf + r() * (base - surf);
      D.dot(ctx, gx, gy, g * (0.6 + r() * 0.6), "rgba(255,255,255,0.13)");
    }
    // the cone: water fills the pores below the water table
    const wt: Pt[] = [];
    for (let k = 0; k <= 240; k++) {
      const m = -half + (k / 240) * 2 * half;
      const s = Math.min(B_AQ, drawdown(Q, A.K, Math.abs(m)));
      wt.push([X(m), wt0 + s * pxPerM]);
    }
    ctx.save();
    ctx.globalAlpha = 0.55;
    D.poly(ctx, [[14, wt0], ...wt, [886, wt0], [886, base], [14, base]], D.COL.water);
    ctx.restore();
    D.wire(ctx, wt, "#7cc0ff", 2.5);
    D.dashed(ctx, [[x0, wt0], [x1, wt0]], "rgba(124,192,255,0.5)", 1, [4, 4]);
    D.label(ctx, "water table before pumping", x1 - 4, wt0 - 9, { size: 10, align: "right", color: "#9fd0ff" });
    // flow arrows toward the well
    if (Q > 0 && !wellDry) {
      for (const m of [-320, -200, -110, 110, 200, 320]) {
        const y = (wt0 + Math.min(B_AQ, drawdown(Q, A.K, Math.abs(m))) * pxPerM + base) / 2;
        const dir = m < 0 ? 1 : -1;
        D.arrow(ctx, X(m), y, X(m + dir * 50), y, "#d6ecff", 1.5, 6);
      }
    }
    // the pumping well
    D.wire(ctx, [[X(0), surf - 20], [X(0), base - 4]], "#cfd6de", 6);
    D.wire(ctx, [[X(0), wt0 + 60], [X(0), base - 4]], "#7d8a99", 6);
    D.label(ctx, "pumped well", X(0), surf - 48, { size: 11, bold: true, color: D.COL.text });
    // the neighbour's well
    const nx = X(nb);
    D.wire(ctx, [[nx, surf - 14], [nx, wt0 + nbPump * pxPerM]], "#cfd6de", 4);
    D.dot(ctx, nx, wt0 + nbPump * pxPerM, 5, nbDry ? D.COL.bad : D.COL.good);
    D.label(ctx, `${tl("neighbour's well")}: ${tl(nbDry ? "dry: water table below its pump" : "still pumping")}`, nx > 560 ? nx - 8 : nx + 8, surf - 24, {
      size: 10,
      bold: true,
      align: nx > 560 ? "right" : "left",
      maxW: nx > 560 ? nx - 30 : 870 - nx,
      color: nbDry ? D.COL.bad : D.COL.good,
    });
    // distance scale
    for (const m of [-400, -200, 0, 200, 400]) D.label(ctx, `${m} m`, X(m), 426, { size: 9, color: D.COL.muted });
    if (wellDry) D.label(ctx, "the well cannot draw this much water: it runs dry", X(0), base - 20, { size: 12, bold: true, color: D.COL.bad });
  };

  return (
    <>
      <SimCanvas width={900} height={448} draw={draw} label="A cross-section through an aquifer with a pumped well, its cone of depression and a neighbour's well" />
      <Controls>
        <Segmented
          label="Aquifer"
          options={[
            { value: "gravel", label: "gravel" },
            { value: "sand", label: "sand" },
            { value: "silt", label: "silt" },
            { value: "clay", label: "clay" },
          ]}
          value={aq}
          onChange={setAq}
        />
        <Slider label="Pumping rate" min={0} max={1500} step={50} value={Q} onChange={setQ} fmt={(v) => `${fmtInt(v)} m³/${tl("day")}`} />
        <Slider label="Neighbour's well distance" min={10} max={350} step={10} value={nb} onChange={setNb} fmt={(v) => `${v} m`} />
      </Controls>
      <Readouts>
        <Readout label="Hydraulic conductivity K" value={`${A.K >= 1 ? fmtInt(A.K) : A.K} m/${tl("day")}`} />
        <Readout label="Porosity" value={`${Math.round(A.n * 100)} %`} />
        <Readout label="Drawdown at the well" value={wellDry ? "well runs dry" : `${sWell < 1 ? sWell.toFixed(2) : sWell.toFixed(1)} m`} tone={wellDry ? "warn" : "amber"} />
        <Readout label="Drawdown at neighbour" value={`${Math.min(B_AQ, sNb).toFixed(sNb < 1 ? 2 : 1)} m`} tone={nbDry ? "warn" : "good"} />
      </Readouts>
    </>
  );
}

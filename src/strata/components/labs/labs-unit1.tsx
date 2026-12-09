"use client";

import { useRef, useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Controls, Readout, Readouts, Segmented, Select, useTl } from "@/strata/components/controls";
import { rng } from "@/strata/lib/sim/helpers";
import * as D from "@/strata/lib/sim/draw";

/* =====================================================================
 * Lab 1.1 — The crystal grower: atoms join a lattice one at a time, and
 * because an atom sticks best where it touches the most neighbours, flat
 * faces emerge on their own. Push the supersaturation up and the faces
 * break into branches; crowd several seeds together and the grains
 * interlock with no faces at all.
 * ===================================================================== */

type Lattice = "square" | "hex";
type Drive = "low" | "medium" | "high";

const CELL = 9;
const NI = 30; // half-width in sites
const NJ = 21; // half-height in sites
const GW = 2 * NI + 1;
const GH = 2 * NJ + 1;
const MAX_ATOMS = 1700;
/** Fill fractions separating faceted, rounded and branching outlines. */
const FACETED = 0.9;
const ROUNDED = 0.7;

const NEIGH: Record<Lattice, Array<[number, number]>> = {
  square: [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ],
  hex: [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, -1],
    [-1, 1],
  ],
};

/**
 * How strongly an atom prefers well-bonded sites. A slow, near-saturated
 * solution feeds every site alike; at high supersaturation from a single
 * seed the supply runs out near the crystal, so growth becomes
 * diffusion-limited (see `walkStep`).
 */
const DRIVE: Record<Drive, { k: number }> = {
  low: { k: 5 },
  medium: { k: 1 },
  high: { k: 0.4 },
};

const GRAIN_COLORS = ["#a3e635", "#f6b26b", "#4cc9f0", "#c792ea", "#f26d6d", "#47c26b", "#e0a43a"];

interface Growth {
  grid: Int8Array; // 0 empty, else grain id (1-based)
  frontier: Set<number>;
  atoms: number;
  rand: () => number;
  /** Seed position and furthest reach of each grain, in lattice units. */
  seeds: Array<[number, number]>;
  reach: number[];
}

/** A site's position in lattice units (square or hex, on a common scale). */
function pos(i: number, j: number, lat: Lattice): [number, number] {
  return lat === "square" ? [i, j] : [i + j / 2, j * 0.866];
}

function inside(i: number, j: number, lat: Lattice) {
  if (j < -NJ || j > NJ) return false;
  // keep the hex lattice inside the same rectangle on screen
  const x = lat === "hex" ? i + j / 2 : i;
  return x >= -NI && x <= NI;
}

function siteXY(i: number, j: number, lat: Lattice, cx: number, cy: number): [number, number] {
  if (lat === "square") return [cx + i * CELL, cy + j * CELL];
  return [cx + (i + j / 2) * CELL, cy + j * CELL * 0.866];
}

function seedGrowth(lat: Lattice, crowded: boolean, seed: number): Growth {
  const grid = new Int8Array(GW * GH * 2);
  const g: Growth = { grid, frontier: new Set(), atoms: 0, rand: rng(seed), seeds: [], reach: [] };
  const seeds: Array<[number, number]> = crowded
    ? [
        [0, 0],
        [-17, -9],
        [16, -11],
        [-20, 10],
        [18, 9],
        [-3, 15],
        [4, -16],
      ]
    : [[0, 0]];
  // each seed is a small nucleus — a 3×3 square or a 7-atom hexagon — so
  // growth starts from a surface that already has flat sides
  seeds.forEach(([i, j], k) => {
    const ii = lat === "hex" ? i - Math.round(j / 2) : i;
    g.seeds.push(pos(ii, j, lat));
    g.reach.push(1);
    place(g, ii, j, k + 1, lat);
    const ring: Array<[number, number]> =
      lat === "square"
        ? [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]
        : NEIGH.hex;
    for (const [di, dj] of ring) if (inside(ii + di, j + dj, lat)) place(g, ii + di, j + dj, k + 1, lat);
  });
  return g;
}

// the hex lattice is stored in axial coordinates (i, j) with i shifted by
// up to NJ/2, so the grid index needs a wider row; map through a key instead
function key(i: number, j: number) {
  return (j + NJ) * (GW + GH) + (i + NI + NJ);
}

function place(g: Growth, i: number, j: number, id: number, lat: Lattice) {
  const k = key(i, j);
  g.grid[k] = id;
  g.frontier.delete(k);
  g.atoms++;
  for (const [di, dj] of NEIGH[lat]) {
    const ni = i + di;
    const nj = j + dj;
    if (!inside(ni, nj, lat)) continue;
    const nk = key(ni, nj);
    if (g.grid[nk] === 0) g.frontier.add(nk);
  }
}

function unkey(k: number): [number, number] {
  const W = GW + GH;
  const j = Math.floor(k / W) - NJ;
  const i = (k % W) - NI - NJ;
  return [i, j];
}

/**
 * Fast growth from one seed: diffusion-limited. Each atom random-walks in
 * from a circle around the crystal and sticks where it first touches, so
 * whatever sticks out furthest catches the most — and grows into a branch.
 */
function walkStep(g: Growth, lat: Lattice, budget: number, cap: number) {
  const nb = NEIGH[lat];
  let steps = 0;
  while (steps < budget && g.atoms < cap) {
    const R = g.reach[0] + 4;
    const ang = g.rand() * Math.PI * 2;
    const x0 = R * Math.cos(ang);
    const y0 = R * Math.sin(ang);
    let j = lat === "square" ? Math.round(y0) : Math.round(y0 / 0.866);
    let i = lat === "square" ? Math.round(x0) : Math.round(x0 - j / 2);
    while (steps < budget) {
      steps++;
      const [dx, dy] = nb[Math.floor(g.rand() * nb.length)];
      const ni = i + dx;
      const nj = j + dy;
      if (!inside(ni, nj, lat)) break;
      const [x, y] = pos(ni, nj, lat);
      const r = Math.hypot(x, y);
      if (r > R + 8) break; // wandered off: release a new atom
      if (g.grid[key(ni, nj)] !== 0) continue;
      i = ni;
      j = nj;
      let n = 0;
      for (const [di, dj] of nb) if (inside(i + di, j + dj, lat) && g.grid[key(i + di, j + dj)] !== 0) n++;
      if (n > 0 && (n >= 2 || g.rand() < 0.15)) {
        place(g, i, j, 1, lat);
        if (r > g.reach[0]) g.reach[0] = r;
        break;
      }
    }
  }
}

function step(g: Growth, lat: Lattice, drive: Drive, attempts: number, cap: number, crowded: boolean) {
  if (g.atoms >= cap || g.frontier.size === 0) return;
  if (drive === "high" && !crowded) {
    walkStep(g, lat, 40000, Math.min(cap, 900));
    return;
  }
  // bonds an atom gets on an open flat face, and in a kink of a step
  const flat = lat === "square" ? 1 : 2;
  const kink = flat + 1;
  const { k: stick } = DRIVE[drive];
  const front = Array.from(g.frontier);
  for (let a = 0; a < attempts && front.length > 0; a++) {
    const pick = Math.floor(g.rand() * front.length);
    const k = front[pick];
    if (g.grid[k] !== 0) continue;
    const [i, j] = unkey(k);
    let n = 0;
    let id = 0;
    for (const [di, dj] of NEIGH[lat]) {
      const ni = i + di;
      const nj = j + dj;
      if (!inside(ni, nj, lat)) continue;
      const v = g.grid[key(ni, nj)];
      if (v !== 0) {
        n++;
        id = v;
      }
    }
    if (n === 0) continue;
    const p = n >= kink ? 1 : Math.exp(-stick * (kink - n));
    if (g.rand() < p) {
      place(g, i, j, id, lat);
      if (g.atoms >= cap) return;
    }
  }
}

/**
 * How completely the crystal fills the ideal polygon that fits around it
 * (a rectangle on the cubic lattice, a hexagon on the hexagonal one): about
 * 1 for a faceted crystal, around 0.8 for a rounded one, far less for a
 * branching one.
 */
function fill(g: Growth, lat: Lattice): number {
  const dirs = lat === "square" ? [0, Math.PI / 2] : [Math.PI / 6, Math.PI / 2, (5 * Math.PI) / 6];
  const lo = dirs.map(() => Infinity);
  const hi = dirs.map(() => -Infinity);
  for (let j = -NJ; j <= NJ; j++) {
    for (let i = -NI - NJ; i <= NI + NJ; i++) {
      if (!inside(i, j, lat) || g.grid[key(i, j)] === 0) continue;
      const [x, y] = pos(i, j, lat);
      dirs.forEach((a, d) => {
        const v = x * Math.cos(a) + y * Math.sin(a);
        if (v < lo[d]) lo[d] = v;
        if (v > hi[d]) hi[d] = v;
      });
    }
  }
  const w = dirs.map((_, d) => hi[d] - lo[d] + (lat === "square" ? 1 : 0.866));
  // a rectangle holds w₁·w₂ sites; a hexagon of mean width w̄ holds about w̄² sites
  const ideal = lat === "square" ? w[0] * w[1] : ((w[0] + w[1] + w[2]) / 3) ** 2;
  return g.atoms / Math.max(1, ideal);
}

export function CrystalLab() {
  const tl = useTl();
  const [lat, setLat] = useState<Lattice>("square");
  const [drive, setDrive] = useState<Drive>("low");
  const [crowded, setCrowded] = useState(false);
  const [running, setRunning] = useState(true);
  const [seedNo, setSeedNo] = useState(1);
  const growth = useRef<Growth>(seedGrowth("square", false, 1));
  const stats = useRef({ atoms: 1, fill: 1, shape: "flat faces — the lattice shows" });
  const [report, setReport] = useState<{ atoms: number; fill: number; shape: string } | null>(null);

  const restart = (l: Lattice, c: boolean, s: number) => {
    growth.current = seedGrowth(l, c, s);
    setRunning(true);
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    const g = growth.current;
    if (running) step(g, lat, drive, 90, crowded ? GW * GH : MAX_ATOMS, crowded);
    const cx = 300;
    const cy = 215;

    D.panel(ctx, 20, 14, 560, 400, "#0b1018");
    // faint lattice of empty sites
    for (let j = -NJ; j <= NJ; j += 1) {
      for (let i = -NI - NJ; i <= NI + NJ; i++) {
        if (!inside(i, j, lat)) continue;
        const [x, y] = siteXY(i, j, lat, cx, cy);
        if (x < 26 || x > 574) continue;
        const v = g.grid[key(i, j)];
        if (v === 0) {
          ctx.fillStyle = "rgba(143,160,179,0.13)";
          ctx.fillRect(x - 0.8, y - 0.8, 1.6, 1.6);
        }
      }
    }
    // atoms
    for (let j = -NJ; j <= NJ; j++) {
      for (let i = -NI - NJ; i <= NI + NJ; i++) {
        if (!inside(i, j, lat)) continue;
        const v = g.grid[key(i, j)];
        if (v === 0) continue;
        const [x, y] = siteXY(i, j, lat, cx, cy);
        if (x < 24 || x > 576) continue;
        let color = GRAIN_COLORS[(v - 1) % GRAIN_COLORS.length];
        if (!crowded && lat === "square") color = (i + j) % 2 === 0 ? "#a3e635" : "#4cc9f0";
        D.dot(ctx, x, y, CELL * 0.42, color);
      }
    }

    // side panel: the unit cell and the rule
    const px = 600;
    D.panel(ctx, px, 14, 280, 400);
    D.label(ctx, "unit cell", px + 140, 34, { size: 11, color: D.COL.muted });
    if (lat === "square") {
      const s = 34;
      const ox = px + 140 - s;
      const oy = 52;
      for (let a = 0; a < 3; a++)
        for (let b = 0; b < 3; b++) D.dot(ctx, ox + a * s, oy + b * s, (a + b) % 2 === 0 ? 9 : 13, (a + b) % 2 === 0 ? "#a3e635" : "#4cc9f0");
      D.label(ctx, "Na⁺ and Cl⁻ alternating: halite", px + 140, 140, { size: 11, color: D.COL.text, maxW: 260 });
    } else {
      const r = 30;
      const ox = px + 140;
      const oy = 88;
      D.dot(ctx, ox, oy, 9, D.COL.amber);
      for (let a = 0; a < 6; a++) D.dot(ctx, ox + r * Math.cos((a * Math.PI) / 3), oy + r * Math.sin((a * Math.PI) / 3), 9, D.COL.amber);
      D.label(ctx, "six neighbours: hexagonal symmetry", px + 140, 140, { size: 11, color: D.COL.text, maxW: 260 });
    }
    const r = stats.current;
    D.label(ctx, `${g.atoms} ${tl("atoms placed")}`, px + 140, 172, { size: 13, mono: true, bold: true, color: D.COL.accent, maxW: 260 });
    const f = fill(g, lat);
    r.atoms = g.atoms;
    r.fill = f;
    const faceted = !crowded && f > FACETED;
    const shape =
      crowded
        ? g.frontier.size < 40
          ? "interlocking grains, no faces"
          : "grains growing towards each other"
        : faceted
          ? "flat faces — the lattice shows"
          : f > ROUNDED
            ? "rounded, stepped faces"
            : "branching, like a snowflake";
    r.shape = shape;
    D.label(ctx, "outline", px + 140, 202, { size: 10, color: D.COL.muted });
    D.label(ctx, shape, px + 140, 220, { size: 13, bold: true, color: faceted ? D.COL.good : D.COL.amber, maxW: 260 });
    D.barGauge(ctx, px + 30, 238, 220, 14, Math.max(0, Math.min(1, f)), faceted ? D.COL.good : D.COL.amber);
    D.label(ctx, "how full the ideal outline is", px + 140, 264, { size: 10, color: D.COL.muted });
    D.wrapText(
      ctx,
      drive === "low"
        ? "Slow growth: an atom only sticks where it gains several bonds, so it fills an unfinished row before starting a new one. Rows make planes; planes make faces."
        : drive === "medium"
          ? "Faster growth: atoms stick at more places, so faces start to round off at the corners, where supply is richest."
          : "Very fast growth: the solution is used up right next to the crystal, so whatever sticks out furthest catches the most atoms and races ahead — branches, like frost on a window.",
      px + 16,
      292,
      250,
      16,
      { size: 11, color: D.COL.text }
    );
  };

  return (
    <>
      <SimCanvas width={900} height={428} draw={draw} label="Atoms attaching to a growing crystal lattice; the outline becomes faceted, rounded or branching depending on growth speed" />
      <Controls>
        <Segmented
          label="Lattice"
          options={[
            { value: "square", label: "cubic (halite)" },
            { value: "hex", label: "hexagonal" },
          ]}
          value={lat}
          onChange={(v) => {
            setLat(v);
            restart(v, crowded, seedNo);
          }}
        />
        <Segmented
          label="Supersaturation"
          options={[
            { value: "low", label: "low (slow)" },
            { value: "medium", label: "medium" },
            { value: "high", label: "high (fast)" },
          ]}
          value={drive}
          onChange={setDrive}
        />
        <Segmented
          label="Room to grow"
          options={[
            { value: "open", label: "one seed, open space" },
            { value: "crowded", label: "seven seeds, crowded" },
          ]}
          value={crowded ? "crowded" : "open"}
          onChange={(v) => {
            setCrowded(v === "crowded");
            restart(lat, v === "crowded", seedNo);
          }}
        />
        <div className="ctl-row">
          <button
            type="button"
            className="btn small"
            onClick={() => {
              const s = seedNo + 1;
              setSeedNo(s);
              restart(lat, crowded, s);
            }}
          >
            {tl("↺ Grow a new crystal")}
          </button>{" "}
          <button type="button" className="btn small secondary" onClick={() => setRunning((x) => !x)}>
            {running ? tl("⏸ Pause") : tl("▶ Play")}
          </button>{" "}
          <button type="button" className="btn small secondary" onClick={() => setReport({ ...stats.current })}>
            {tl("Measure the outline")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Atoms at last measurement" value={report ? String(report.atoms) : "—"} />
        <Readout
          label="Outline"
          value={report ? tl(report.shape) : tl("not measured yet")}
          tone={report && report.shape.startsWith("flat") ? "good" : "amber"}
        />
        <Readout label="Ideal outline filled" value={report ? `${Math.round(report.fill * 100)} %` : "—"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.2 — The test bench: an unknown specimen, a fingernail, a copper
 * coin, a steel nail, a glass plate, a streak plate, a drop of acid, a
 * magnet and a balance that weighs in air and in water. Run as few tests as
 * you need, then name it.
 * ===================================================================== */

interface Specimen {
  id: string;
  name: string;
  hardness: number;
  hText: string;
  streak: string;
  streakName: string;
  lustre: string;
  cleavage: string;
  density: number;
  fizz: boolean;
  magnetic: boolean;
  color: string;
  mass: number;
}

const SPECIMENS: Specimen[] = [
  { id: "quartz", name: "quartz", hardness: 7, hText: "7", streak: "", streakName: "none — it scratches the plate", lustre: "glassy", cleavage: "none; curved, shell-like fracture", density: 2.65, fizz: false, magnetic: false, color: "#e8e4dc", mass: 79.5 },
  { id: "orthoclase", name: "orthoclase", hardness: 6, hText: "6", streak: "#f4f1ea", streakName: "white", lustre: "glassy", cleavage: "two directions at right angles", density: 2.56, fizz: false, magnetic: false, color: "#e9b9a4", mass: 64.0 },
  { id: "calcite", name: "calcite", hardness: 3, hText: "3", streak: "#f4f1ea", streakName: "white", lustre: "glassy", cleavage: "three directions, not at right angles (rhombs)", density: 2.71, fizz: true, magnetic: false, color: "#efeadf", mass: 67.75 },
  { id: "halite", name: "halite", hardness: 2.5, hText: "2.5", streak: "#f4f1ea", streakName: "white", lustre: "glassy", cleavage: "three directions at right angles (cubes)", density: 2.17, fizz: false, magnetic: false, color: "#f2efe9", mass: 54.25 },
  { id: "gypsum", name: "gypsum", hardness: 2, hText: "2", streak: "#f4f1ea", streakName: "white", lustre: "glassy to silky", cleavage: "one perfect direction", density: 2.31, fizz: false, magnetic: false, color: "#ebe5d6", mass: 46.2 },
  { id: "fluorite", name: "fluorite", hardness: 4, hText: "4", streak: "#f4f1ea", streakName: "white", lustre: "glassy", cleavage: "four directions (octahedra)", density: 3.18, fizz: false, magnetic: false, color: "#a98bd6", mass: 79.5 },
  { id: "talc", name: "talc", hardness: 1, hText: "1", streak: "#f4f1ea", streakName: "white", lustre: "pearly, soapy feel", cleavage: "one direction, flaky", density: 2.75, fizz: false, magnetic: false, color: "#d9e2d2", mass: 55.0 },
  { id: "mica", name: "mica (muscovite)", hardness: 2.25, hText: "2–2.5", streak: "#f4f1ea", streakName: "white", lustre: "pearly", cleavage: "one perfect direction — peels into sheets", density: 2.83, fizz: false, magnetic: false, color: "#cfc6a8", mass: 28.3 },
  { id: "pyrite", name: "pyrite", hardness: 6.25, hText: "6–6.5", streak: "#2f3428", streakName: "greenish black", lustre: "metallic", cleavage: "none; uneven fracture", density: 5.0, fizz: false, magnetic: false, color: "#c9b458", mass: 120.0 },
  { id: "magnetite", name: "magnetite", hardness: 6, hText: "5.5–6.5", streak: "#202020", streakName: "black", lustre: "metallic", cleavage: "none; uneven fracture", density: 5.18, fizz: false, magnetic: true, color: "#3a3a3e", mass: 103.6 },
  { id: "hematite", name: "hematite", hardness: 6, hText: "5.5–6.5", streak: "#8b3a2a", streakName: "red-brown", lustre: "metallic to dull", cleavage: "none; uneven fracture", density: 5.26, fizz: false, magnetic: false, color: "#55504f", mass: 105.2 },
  { id: "galena", name: "galena", hardness: 2.5, hText: "2.5", streak: "#555a60", streakName: "lead grey", lustre: "metallic", cleavage: "three directions at right angles (cubes)", density: 7.5, fizz: false, magnetic: false, color: "#8e949b", mass: 150.0 },
];

const TOOLS: Array<{ id: string; name: string; h: number }> = [
  { id: "nail-finger", name: "fingernail (2.5)", h: 2.5 },
  { id: "coin", name: "copper coin (3.5)", h: 3.5 },
  { id: "steel", name: "steel nail (5.5)", h: 5.5 },
];

type TestId = "nail-finger" | "coin" | "steel" | "glass" | "streak" | "acid" | "magnet" | "weigh" | "look";

/** A fixed shuffle, so every learner meets the specimens in the same order. */
const ORDER = [2, 8, 4, 10, 0, 11, 6, 3, 9, 5, 1, 7];

export function TestBenchLab() {
  const tl = useTl();
  const [n, setN] = useState(0);
  const [done, setDone] = useState<TestId[]>([]);
  const [guess, setGuess] = useState("");
  const [verdict, setVerdict] = useState<"" | "right" | "wrong">("");
  const [showRho, setShowRho] = useState(false);
  const anim = useRef({ t: 0, last: "" as TestId | "" });

  const sp = SPECIMENS[ORDER[n % ORDER.length]];
  const has = (t: TestId) => done.includes(t);

  const run = (t: TestId) => {
    if (!has(t)) setDone([...done, t]);
    anim.current = { t: 0, last: t };
  };

  const next = () => {
    setN(n + 1);
    setDone([]);
    setGuess("");
    setVerdict("");
    setShowRho(false);
    anim.current = { t: 0, last: "" };
  };

  const mWater = sp.mass - sp.mass / sp.density;

  const scratchResult = (toolH: number) =>
    toolH > sp.hardness ? tl("scratched — the tool is harder") : tl("no mark — the specimen is as hard or harder");

  const results: Array<[string, string]> = [];
  for (const tool of TOOLS) if (has(tool.id as TestId)) results.push([tl(tool.name), scratchResult(tool.h)]);
  if (has("glass")) results.push([tl("on a glass plate (5.5)"), sp.hardness > 5.5 ? tl("it scratches the glass") : tl("it does not scratch glass")]);
  if (has("streak")) results.push([tl("streak"), tl(sp.streakName)]);
  if (has("acid")) results.push([tl("drop of dilute acid"), sp.fizz ? tl("fizzes — bubbles of CO₂") : tl("nothing happens")]);
  if (has("magnet")) results.push([tl("magnet"), sp.magnetic ? tl("snaps to the magnet") : tl("no pull")]);
  if (has("weigh")) results.push([tl("balance"), `${sp.mass.toFixed(1)} g ${tl("in air")} · ${mWater.toFixed(1)} g ${tl("in water")}`]);
  if (has("look")) results.push([tl("lustre & cleavage"), `${tl(sp.lustre)} · ${tl(sp.cleavage)}`]);

  const draw = (ctx: CanvasRenderingContext2D, dt: number, t: number) => {
    const a = anim.current;
    a.t += dt;

    // the specimen
    D.panel(ctx, 20, 14, 330, 360);
    D.label(ctx, `${tl("Unknown specimen")} #${(n % ORDER.length) + 1}`, 185, 36, { size: 13, bold: true, color: D.COL.accent });
    const sx = 185;
    const sy = 150;
    const shape: Array<[number, number]> = [];
    for (let k = 0; k < 9; k++) {
      const ang = (k / 9) * Math.PI * 2;
      const rr = 72 + 16 * Math.sin(k * 2.3 + n) + 9 * Math.cos(k * 1.7);
      shape.push([sx + Math.cos(ang) * rr * 1.15, sy + Math.sin(ang) * rr * 0.8]);
    }
    D.poly(ctx, shape, sp.color, "#00000055", 2);
    if (sp.lustre.startsWith("metallic")) {
      D.glow(ctx, sx - 25, sy - 25, 45, "rgba(255,255,255,0.55)", 0.5);
    } else if (sp.lustre.startsWith("glassy")) {
      D.glow(ctx, sx - 30, sy - 20, 30, "rgba(255,255,255,0.8)", 0.35);
    }
    // scratch marks from tools that won
    let mark = 0;
    for (const tool of TOOLS) {
      if (has(tool.id as TestId) && tool.h > sp.hardness) {
        D.wire(ctx, [[sx - 40 + mark * 18, sy + 18], [sx - 6 + mark * 18, sy + 34]], "rgba(40,40,40,0.75)", 2);
        mark++;
      }
    }
    // acid bubbles
    if (has("acid")) {
      D.dot(ctx, sx + 30, sy - 10, 12, "rgba(120,190,255,0.45)");
      if (sp.fizz) {
        for (let k = 0; k < 8; k++) {
          const ph = (t * 1.6 + k * 0.37) % 1;
          D.ring(ctx, sx + 22 + (k % 4) * 5, sy - 14 - ph * 34, 2 + ph * 2, "rgba(220,240,255,0.8)", 1);
        }
      }
    }
    // magnet
    if (has("magnet")) {
      const pull = sp.magnetic ? Math.min(1, a.last === "magnet" ? a.t * 2 : 1) : 0;
      const mx = sx + 120 - pull * 22;
      ctx.fillStyle = D.COL.bad;
      ctx.fillRect(mx, sy - 40, 18, 26);
      ctx.fillStyle = D.COL.sky;
      ctx.fillRect(mx, sy - 14, 18, 26);
      if (sp.magnetic) D.label(ctx, "click!", mx + 9, sy - 54, { size: 11, bold: true, color: D.COL.amber });
    }
    D.label(ctx, `Mohs: ? · ${tl("colour is a poor guide")}`, 185, 260, { size: 11, color: D.COL.muted, maxW: 310 });

    // streak plate and glass plate
    D.label(ctx, "streak plate", 95, 296, { size: 10, color: D.COL.muted });
    ctx.fillStyle = "#f3f0e8";
    ctx.fillRect(40, 306, 110, 46);
    if (has("streak")) {
      if (sp.streak) {
        ctx.strokeStyle = sp.streak;
        ctx.lineWidth = 9;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(56, 336);
        ctx.lineTo(56 + Math.min(1, a.last === "streak" ? a.t * 1.5 : 1) * 76, 322);
        ctx.stroke();
      } else {
        D.wire(ctx, [[56, 336], [132, 322]], "rgba(120,120,120,0.6)", 1);
      }
    }
    D.label(ctx, "glass plate", 270, 296, { size: 10, color: D.COL.muted });
    ctx.fillStyle = "rgba(160,210,230,0.25)";
    ctx.fillRect(215, 306, 110, 46);
    ctx.strokeStyle = "rgba(160,210,230,0.7)";
    ctx.strokeRect(215, 306, 110, 46);
    if (has("glass") && sp.hardness > 5.5) D.wire(ctx, [[230, 340], [305, 318]], "rgba(255,255,255,0.9)", 1.5);

    // the field notebook
    const nx = 370;
    D.panel(ctx, nx, 14, 510, 360, "#141b16");
    D.label(ctx, "field notebook", nx + 255, 34, { size: 12, bold: true, color: D.COL.accent });
    if (results.length === 0) {
      D.wrapText(ctx, "Run a test with the buttons below. Start cheap: fingernail, coin, nail, streak.", nx + 20, 70, 470, 18, { size: 12, color: D.COL.muted });
    }
    results.forEach(([what, res], k) => {
      const y = 62 + k * 30;
      D.label(ctx, what, nx + 18, y, { size: 11, color: D.COL.muted, align: "left", maxW: 170 });
      D.label(ctx, res, nx + 195, y, { size: 12, color: D.COL.text, align: "left", maxW: 300 });
    });
    if (showRho && has("weigh")) {
      D.label(ctx, `ρ = ${sp.mass.toFixed(1)} ÷ (${sp.mass.toFixed(1)} − ${mWater.toFixed(1)}) = ${sp.density.toFixed(2)} g/cm³`, nx + 255, 330, { size: 13, mono: true, bold: true, color: D.COL.amber, maxW: 490 });
    }
    D.label(ctx, `${done.length} ${tl("tests run")}`, nx + 490, 356, { size: 10, color: D.COL.muted, align: "right" });
  };

  const testBtn = (t: TestId, label: string) => (
    <button key={t} type="button" className={`seg-btn${has(t) ? " active" : ""}`} onClick={() => run(t)}>
      {tl(label)}
    </button>
  );

  return (
    <>
      <SimCanvas width={900} height={388} draw={draw} label="A mineral test bench: an unknown specimen, a streak plate, a glass plate, and a notebook of test results" />
      <Controls>
        <div className="ctl-row">
          <label>{tl("Scratch with")}</label>
          <div className="seg">
            {testBtn("nail-finger", "fingernail (2.5)")}
            {testBtn("coin", "copper coin (3.5)")}
            {testBtn("steel", "steel nail (5.5)")}
            {testBtn("glass", "rub on glass (5.5)")}
          </div>
        </div>
        <div className="ctl-row">
          <label>{tl("Other tests")}</label>
          <div className="seg">
            {testBtn("streak", "streak plate")}
            {testBtn("acid", "acid drop")}
            {testBtn("magnet", "magnet")}
            {testBtn("weigh", "weigh in air & water")}
            {testBtn("look", "look closely")}
          </div>
        </div>
        <div className="ctl-row">
          <button type="button" className="btn small secondary" disabled={!has("weigh")} onClick={() => setShowRho(true)}>
            {tl("Show the density sum")}
          </button>
        </div>
        <Select
          label="It is…"
          options={[{ value: "", label: "— choose —" }, ...SPECIMENS.map((s) => ({ value: s.id, label: s.name }))]}
          value={guess}
          onChange={(v) => {
            setGuess(v);
            setVerdict("");
          }}
        />
        <div className="ctl-row">
          <button type="button" className="btn small" disabled={!guess} onClick={() => setVerdict(guess === sp.id ? "right" : "wrong")}>
            {tl("Check my identification")}
          </button>{" "}
          <button type="button" className="btn small secondary" onClick={next}>
            {tl("Next unknown →")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Tests run" value={done.length === 0 ? tl("none yet") : results.map(([w, r]) => `${w}: ${r}`).join(" · ")} />
        <Readout
          label="Verdict"
          value={
            verdict === ""
              ? tl("name it when you are sure")
              : verdict === "right"
                ? `${tl("Correct")}: ${tl(sp.name)} — Mohs ${sp.hText}, ${sp.density.toFixed(2)} g/cm³`
                : tl("Not that one — which test would tell them apart?")
          }
          tone={verdict === "right" ? "good" : verdict === "wrong" ? "warn" : undefined}
        />
      </Readouts>
    </>
  );
}

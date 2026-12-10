"use client";

import { useRef, useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Controls, PickSlider, Readout, Readouts, Segmented, Slider, Toggle, useTl } from "@/strata/components/controls";
import { clamp, lerp, rng } from "@/strata/lib/sim/helpers";
import * as D from "@/strata/lib/sim/draw";

/* =====================================================================
 * Lab 2.1 — The cooling melt: crystals nucleate at random in a melt and
 * grow until they meet. How long the melt has, and so how many nuclei form
 * before it freezes, sets the grain size. Quench it and there is no time to
 * grow at all: glass. A two-stage history gives big crystals in a fine
 * groundmass — a porphyry.
 * ===================================================================== */

type Cooling = "pluton" | "dyke" | "lava" | "quench";
type Melt = "felsic" | "intermediate" | "mafic";

const CW = 160; // grid cells across
const CH = 100; // grid cells down
const PX = 3.5; // screen pixels per cell

/**
 * Nuclei in the field of view, and whether the melt has time to crystallise
 * completely. Real grain sizes differ far more than this — a basalt's grains
 * are a hundred times smaller than a granite's — so the view is magnified
 * more for the faster settings (see `view`).
 */
const COOL: Record<Cooling, { nuclei: number; complete: boolean; time: string; size: string; view: string }> = {
  pluton: { nuclei: 14, complete: true, time: "100,000s of years", size: "5–20 mm: easy to see", view: "field of view 6 cm" },
  dyke: { nuclei: 75, complete: true, time: "years to centuries", size: "1–2 mm", view: "field of view 1.5 cm" },
  lava: { nuclei: 520, complete: true, time: "days to weeks", size: "under 0.5 mm: needs a lens", view: "field of view 4 mm" },
  quench: { nuclei: 45, complete: false, time: "seconds", size: "no crystals: glass", view: "field of view 2 mm" },
};

/** Grain sizes of a two-stage rock: phenocrysts in a groundmass. */
const PORPHYRY_SIZE: Record<Cooling, string> = {
  pluton: "giant crystals among coarse grains",
  dyke: "big crystals in a medium-grained groundmass",
  lava: "big crystals in a fine groundmass",
  quench: "big crystals in glass",
};

/** Minerals of each melt: name, share of grains, colour. */
const MINERALS: Record<Melt, Array<[string, number, string]>> = {
  felsic: [
    ["quartz", 0.3, "#cfd3d6"],
    ["K-feldspar", 0.35, "#e3a08e"],
    ["plagioclase", 0.25, "#f1ede2"],
    ["biotite", 0.1, "#2b2620"],
  ],
  intermediate: [
    ["plagioclase", 0.55, "#e6e2d8"],
    ["hornblende", 0.3, "#2d3a2b"],
    ["biotite", 0.1, "#3a2f25"],
    ["quartz", 0.05, "#c9ccce"],
  ],
  mafic: [
    ["plagioclase", 0.5, "#a7adb3"],
    ["pyroxene", 0.4, "#3b3a2a"],
    ["olivine", 0.1, "#7f9e3a"],
  ],
};

/** Rock names by melt: [pluton, dyke or sill, lava, glass]; then porphyritic. */
const ROCK: Record<Melt, { names: Record<Cooling, string>; porphyry: Record<Cooling, string>; silica: string }> = {
  felsic: {
    names: { pluton: "granite", dyke: "microgranite", lava: "rhyolite", quench: "obsidian" },
    porphyry: { pluton: "porphyritic granite", dyke: "porphyritic microgranite", lava: "porphyritic rhyolite", quench: "vitrophyre (crystals in glass)" },
    silica: "about 70% silica",
  },
  intermediate: {
    names: { pluton: "diorite", dyke: "microdiorite", lava: "andesite", quench: "andesitic glass" },
    porphyry: { pluton: "porphyritic diorite", dyke: "porphyritic microdiorite", lava: "porphyritic andesite", quench: "vitrophyre (crystals in glass)" },
    silica: "about 60% silica",
  },
  mafic: {
    names: { pluton: "gabbro", dyke: "dolerite", lava: "basalt", quench: "basaltic glass" },
    porphyry: { pluton: "porphyritic gabbro", dyke: "porphyritic dolerite", lava: "porphyritic basalt", quench: "vitrophyre (crystals in glass)" },
    silica: "about 50% silica",
  },
};

interface Texture {
  key: string;
  /** Time each cell crystallised (Infinity: never — glass). */
  arrival: Float32Array;
  /** Final colour of each cell as packed RGB, glass included. */
  rgb: Uint32Array;
  grains: number;
  phenocrysts: number;
  end: number;
}

function hex(c: string): [number, number, number] {
  return [parseInt(c.slice(1, 3), 16), parseInt(c.slice(3, 5), 16), parseInt(c.slice(5, 7), 16)];
}

function buildTexture(cool: Cooling, melt: Melt, porphyry: boolean, seed: number): Texture {
  const rand = rng(seed * 7919 + 13);
  const n = CW * CH;
  const arrival = new Float32Array(n).fill(Infinity);
  const owner = new Int32Array(n).fill(-1);
  const colours: Array<[number, number, number]> = [];
  const pickColour = () => {
    let r = rand();
    for (const [, share, c] of MINERALS[melt]) {
      if (r < share) return c;
      r -= share;
    }
    return MINERALS[melt][0][2];
  };
  const shade = (c: string): [number, number, number] => {
    const f = 0.85 + rand() * 0.3;
    const [r, g, b] = hex(c);
    return [clamp(r * f, 0, 255), clamp(g * f, 0, 255), clamp(b * f, 0, 255)];
  };

  // stage 1 (porphyry only): a few crystals grow slowly in the magma chamber
  // until t = 1, as stubby euhedral prisms
  let phenocrysts = 0;
  const start = porphyry ? 1 : 0;
  if (porphyry) {
    const count = 7;
    for (let k = 0; k < count; k++) {
      const x0 = 8 + rand() * (CW - 16);
      const y0 = 8 + rand() * (CH - 16);
      const t0 = rand() * 0.3;
      const ang = rand() * Math.PI;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const aspect = 1.6 + rand() * 0.8;
      const G = 12; // cells per unit time along the long axis
      const rmax = G * (1 - t0);
      const id = colours.length;
      colours.push(shade(melt === "mafic" ? (rand() < 0.5 ? "#7f9e3a" : "#3b3a2a") : melt === "felsic" ? "#e3a08e" : "#f1ede2"));
      phenocrysts++;
      for (let y = Math.max(0, Math.floor(y0 - rmax)); y < Math.min(CH, y0 + rmax); y++) {
        for (let x = Math.max(0, Math.floor(x0 - rmax)); x < Math.min(CW, x0 + rmax); x++) {
          const u = (x - x0) * ca + (y - y0) * sa;
          const v = -(x - x0) * sa + (y - y0) * ca;
          const d = Math.max(Math.abs(u), Math.abs(v) * aspect);
          const t = t0 + d / G;
          const i = y * CW + x;
          if (t <= 1 && t < arrival[i]) {
            arrival[i] = t;
            owner[i] = id;
          }
        }
      }
    }
  }

  // stage 2: the setting chosen — nuclei form over the first part of the
  // window and grow as discs until they meet (a Johnson–Mehl tessellation)
  const { nuclei, complete } = COOL[cool];
  const G = complete ? 1.25 * Math.sqrt((CW * CH) / nuclei) : 2.2;
  const end = start + (complete ? 2.2 : 1);
  for (let k = 0; k < nuclei; k++) {
    const x0 = rand() * CW;
    const y0 = rand() * CH;
    const cell = Math.floor(y0) * CW + Math.floor(x0);
    if (arrival[cell] < start + 0.0001) continue; // fell inside a phenocryst
    const t0 = start + rand() * (complete ? 0.6 : 0.7);
    const rmax = G * (end - t0);
    const id = colours.length;
    colours.push(shade(pickColour()));
    for (let y = Math.max(0, Math.floor(y0 - rmax)); y < Math.min(CH, y0 + rmax); y++) {
      for (let x = Math.max(0, Math.floor(x0 - rmax)); x < Math.min(CW, x0 + rmax); x++) {
        const i = y * CW + x;
        if (arrival[i] <= start) continue;
        const d = Math.hypot(x + 0.5 - x0, y + 0.5 - y0);
        if (d > rmax) continue;
        const t = t0 + d / G;
        if (t < arrival[i]) {
          arrival[i] = t;
          owner[i] = id;
        }
      }
    }
  }

  // final colours, with darker grain boundaries
  const glass = melt === "felsic" ? [24, 21, 30] : melt === "intermediate" ? [30, 28, 26] : [16, 16, 16];
  const rgb = new Uint32Array(n);
  const used = new Set<number>();
  for (let y = 0; y < CH; y++) {
    for (let x = 0; x < CW; x++) {
      const i = y * CW + x;
      const o = owner[i];
      let c: number[];
      if (o < 0 || arrival[i] > end) {
        c = glass;
        arrival[i] = Infinity;
      } else {
        used.add(o);
        c = colours[o];
        const right = x < CW - 1 ? owner[i + 1] : o;
        const down = y < CH - 1 ? owner[i + CW] : o;
        if (right !== o || down !== o) c = c.map((v) => v * 0.55);
      }
      rgb[i] = (Math.round(c[0]) << 16) | (Math.round(c[1]) << 8) | Math.round(c[2]);
    }
  }
  return { key: "", arrival, rgb, grains: used.size, phenocrysts, end };
}

export function CoolingLab() {
  const tl = useTl();
  const [cool, setCool] = useState<Cooling>("pluton");
  const [melt, setMelt] = useState<Melt>("felsic");
  const [porphyry, setPorphyry] = useState(false);
  const [seed, setSeed] = useState(1);
  const tex = useRef<Texture | null>(null);
  const clock = useRef(0);
  const off = useRef<HTMLCanvasElement | null>(null);

  const key = `${cool}|${melt}|${porphyry}|${seed}`;
  const setting = COOL[cool];
  const rock = ROCK[melt];
  const rockName = porphyry ? rock.porphyry[cool] : rock.names[cool];
  const [grains, setGrains] = useState<{ key: string; n: number } | null>(null);

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    if (!tex.current || tex.current.key !== key) {
      tex.current = buildTexture(cool, melt, porphyry, seed);
      tex.current.key = key;
      clock.current = 0;
      setGrains({ key, n: tex.current.grains });
    }
    const T = tex.current;
    clock.current = Math.min(T.end, clock.current + dt * (T.end / 5));
    const t = clock.current;

    if (!off.current) {
      off.current = document.createElement("canvas");
      off.current.width = CW;
      off.current.height = CH;
    }
    const octx = off.current.getContext("2d");
    if (!octx) return;
    const img = octx.createImageData(CW, CH);
    // liquid glows orange while hot and darkens as it cools
    const heat = 1 - t / T.end;
    const liq = [lerp(60, 255, heat), lerp(20, 110, heat), lerp(10, 40, heat)];
    for (let i = 0; i < CW * CH; i++) {
      const done = T.arrival[i] <= t || (t >= T.end && T.arrival[i] === Infinity);
      const c = T.rgb[i];
      img.data[i * 4] = done ? (c >> 16) & 255 : liq[0];
      img.data[i * 4 + 1] = done ? (c >> 8) & 255 : liq[1];
      img.data[i * 4 + 2] = done ? c & 255 : liq[2];
      img.data[i * 4 + 3] = 255;
    }
    octx.putImageData(img, 0, 0);

    D.panel(ctx, 14, 14, CW * PX + 12, CH * PX + 46);
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(off.current, 20, 20, CW * PX, CH * PX);
    ctx.restore();
    const status = t < T.end ? "crystallising…" : setting.complete ? "solid: every bit of melt has crystallised" : "solid: the rest froze before it could crystallise";
    D.label(ctx, status, 20 + (CW * PX) / 2, 20 + CH * PX + 20, { size: 12, color: t < T.end ? D.COL.amber : D.COL.good, maxW: CW * PX - 20 });
    D.label(ctx, setting.view, 20 + CW * PX - 4, 20 + CH * PX + 20, { size: 10, color: D.COL.muted, align: "right" });

    // side panel: cooling times on a log scale
    const px = 600;
    D.panel(ctx, px, 14, 286, 396);
    D.label(ctx, "time the melt has to crystallise", px + 143, 34, { size: 11, color: D.COL.muted, maxW: 270 });
    const rows: Array<[Cooling, string, number]> = [
      ["quench", "lava into water", 0],
      ["lava", "lava flow", 6.0],
      ["dyke", "dyke or sill", 8.5],
      ["pluton", "deep pluton", 13],
    ];
    const ax = px + 20;
    const aw = 246;
    rows.forEach(([c, name, logS], k) => {
      const y = 70 + k * 44;
      const on = c === cool;
      D.label(ctx, name, ax, y - 10, { size: 11, align: "left", color: on ? D.COL.accent : D.COL.text, bold: on, maxW: 140 });
      D.label(ctx, COOL[c].time, ax + aw, y - 10, { size: 10, align: "right", color: D.COL.muted, maxW: 120 });
      D.barGauge(ctx, ax, y, aw, 10, Math.max(0.03, logS / 13.5), on ? D.COL.accent : "#3a4a60");
    });
    D.label(ctx, "1 second → 300,000 years (log scale)", px + 143, 244, { size: 10, color: D.COL.muted, maxW: 270 });

    D.label(ctx, "minerals in this melt", px + 143, 270, { size: 11, color: D.COL.muted });
    MINERALS[melt].forEach(([name, , c], k) => {
      const x = px + 30 + (k % 2) * 130;
      const y = 292 + Math.floor(k / 2) * 22;
      ctx.fillStyle = c;
      ctx.fillRect(x - 6, y - 6, 12, 12);
      D.label(ctx, name, x + 12, y, { size: 11, align: "left", maxW: 110 });
    });
    D.label(ctx, rock.silica, px + 143, 350, { size: 11, color: D.COL.amber, maxW: 270 });
    D.label(ctx, rockName, px + 143, 380, { size: 16, bold: true, color: D.COL.accent, maxW: 270 });
  };

  return (
    <>
      <SimCanvas width={900} height={424} draw={draw} label="A melt crystallising: crystals nucleate, grow and meet; the grain size depends on how fast the melt cools" />
      <Controls>
        <Segmented
          label="Cooling"
          options={[
            { value: "pluton", label: "deep pluton" },
            { value: "dyke", label: "dyke or sill" },
            { value: "lava", label: "lava flow" },
            { value: "quench", label: "lava into water" },
          ]}
          value={cool}
          onChange={setCool}
        />
        <Segmented
          label="Melt"
          options={[
            { value: "felsic", label: "felsic (granitic)" },
            { value: "intermediate", label: "intermediate" },
            { value: "mafic", label: "mafic (basaltic)" },
          ]}
          value={melt}
          onChange={setMelt}
        />
        <Segmented
          label="History"
          options={[
            { value: "one", label: "one cooling stage" },
            { value: "two", label: "two stages: slow in a chamber first" },
          ]}
          value={porphyry ? "two" : "one"}
          onChange={(v) => setPorphyry(v === "two")}
        />
        <div className="ctl-row">
          <button type="button" className="btn small" onClick={() => setSeed((s) => s + 1)}>
            {tl("↺ Melt it and cool again")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Rock" value={rockName} tone="good" />
        <Readout label="Cooling time" value={setting.time} />
        <Readout label="Typical grain size" value={porphyry ? PORPHYRY_SIZE[cool] : setting.size} tone={setting.complete ? undefined : "amber"} />
        <Readout label="Crystals in view" value={grains && grains.key === key ? String(grains.n) : "…"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 2.2 — The river bed: set the flow speed and see which grain sizes
 * are picked up, which stay in motion and which settle. Grains already
 * moving keep moving down to a lower speed than it took to lift them.
 * Let a flood die away and the deposit sorts itself: graded bedding.
 * ===================================================================== */

interface GrainClass {
  id: string;
  name: string;
  d: number; // diameter, mm
  r: number; // drawn radius, px
  color: string;
  thick: number; // layer thickness in the deposit, px
}

const GRAINS: GrainClass[] = [
  { id: "clay", name: "clay", d: 0.002, r: 1.3, color: "#a08b77", thick: 10 },
  { id: "silt", name: "silt", d: 0.03, r: 1.8, color: "#bda57f", thick: 12 },
  { id: "sand", name: "sand", d: 0.4, r: 2.6, color: "#d9b77a", thick: 16 },
  { id: "gravel", name: "gravel", d: 8, r: 5, color: "#9a8f84", thick: 18 },
  { id: "cobble", name: "cobbles", d: 120, r: 10, color: "#7d736b", thick: 22 },
];

/**
 * Hjulström–Sundborg thresholds for a channel about 1 m deep, as
 * (diameter mm, speed m/s) points on log–log axes: the speed needed to lift
 * a grain off the bed, and the speed below which a moving grain settles.
 * Cohesive clay is hard to lift but, once lifted, settles only in still water.
 */
const ERODE: Array<[number, number]> = [
  [0.001, 1.6],
  [0.01, 0.6],
  [0.05, 0.3],
  [0.3, 0.2],
  [1, 0.3],
  [10, 1],
  [100, 3.2],
  [1000, 10],
];
const SETTLE: Array<[number, number]> = [
  [0.001, 0.0001],
  [0.01, 0.001],
  [0.1, 0.01],
  [1, 0.1],
  [10, 0.65],
  [100, 2.4],
  [1000, 8],
];

function logInterp(table: Array<[number, number]>, d: number): number {
  const ld = Math.log10(d);
  for (let i = 0; i < table.length - 1; i++) {
    const [d0, v0] = table[i];
    const [d1, v1] = table[i + 1];
    if (d <= d1 || i === table.length - 2) {
      const f = (ld - Math.log10(d0)) / (Math.log10(d1) - Math.log10(d0));
      return 10 ** lerp(Math.log10(v0), Math.log10(v1), f);
    }
  }
  return table[table.length - 1][1];
}

const SPEEDS = [0.0001, 0.0003, 0.001, 0.003, 0.01, 0.03, 0.1, 0.2, 0.3, 0.5, 0.75, 1, 1.5, 2, 3, 4];

function fmtSpeed(v: number): string {
  if (v >= 0.1) return `${v} m/s`;
  if (v >= 0.01) return `${Math.round(v * 100)} cm/s`;
  return `${+(v * 1000).toFixed(1)} mm/s`;
}

interface Particle {
  cls: number;
  x: number;
  y: number;
  bedX: number;
  phase: number;
}

interface RiverState {
  moving: boolean[];
  deposit: Array<{ cls: number }>;
  particles: Particle[];
  flood: number; // index position while a flood wanes, -1 when idle
}

function freshRiver(): RiverState {
  const rand = rng(42);
  const particles: Particle[] = [];
  GRAINS.forEach((_, cls) => {
    const count = cls === 4 ? 5 : 14;
    for (let k = 0; k < count; k++) {
      const bedX = 34 + rand() * 400;
      particles.push({ cls, x: bedX, y: 318, bedX, phase: rand() * 6.28 });
    }
  });
  return { moving: GRAINS.map(() => false), deposit: [], particles, flood: -1 };
}

export function RiverBedLab() {
  const tl = useTl();
  const [speedIx, setSpeedIx] = useState(8);
  const [view, setView] = useState({ moving: GRAINS.map(() => false), deposit: [] as number[] });
  const river = useRef<RiverState>(freshRiver());

  const v = SPEEDS[speedIx];
  const BED = 322;
  const TOP = 60;

  const draw = (ctx: CanvasRenderingContext2D, dt: number, time: number) => {
    const R = river.current;
    // a waning flood steps the speed down on its own
    let speed = v;
    if (R.flood >= 0) {
      R.flood -= dt * 1.6;
      const ix = Math.max(0, Math.round(R.flood));
      speed = SPEEDS[ix];
      if (ix !== speedIx) setSpeedIx(ix);
      if (R.flood <= 0) R.flood = -1;
    }
    // thresholds
    let changed = false;
    GRAINS.forEach((g, cls) => {
      if (!R.moving[cls] && speed >= logInterp(ERODE, g.d)) {
        R.moving[cls] = true;
        changed = true;
      } else if (R.moving[cls] && speed < logInterp(SETTLE, g.d)) {
        R.moving[cls] = false;
        R.deposit.push({ cls });
        if (R.deposit.length > 9) R.deposit.shift();
        changed = true;
      }
    });

    // channel
    D.panel(ctx, 14, 14, 470, 400);
    ctx.fillStyle = "#123049";
    ctx.fillRect(20, TOP, 458, BED - TOP + 4);
    ctx.fillStyle = "#3b3226";
    ctx.fillRect(20, BED + 4, 458, 404 - BED);
    D.label(ctx, "water surface", 30, TOP - 10, { size: 10, color: D.COL.muted, align: "left" });
    D.label(ctx, "river bed", 30, BED + 22, { size: 10, color: D.COL.muted, align: "left" });
    // flow streaks
    const flowPx = clamp(Math.log10(speed / 0.0001) * 45, 0, 260);
    ctx.strokeStyle = "rgba(160,200,235,0.25)";
    ctx.lineWidth = 1.2;
    for (let k = 0; k < 12; k++) {
      const y = TOP + 14 + k * 20;
      const x = 20 + ((time * flowPx + k * 97) % 470);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(Math.min(478, x + 10 + flowPx / 8), y);
      ctx.stroke();
    }
    // particles
    for (const p of R.particles) {
      const g = GRAINS[p.cls];
      const vel = clamp(Math.log10(speed / 0.0001) * 26, 0, 200) * (p.cls >= 3 ? 0.35 : 1);
      if (R.moving[p.cls]) {
        p.x += vel * dt;
        if (p.x > 474) p.x = 24;
        let targetY: number;
        if (p.cls <= 1) targetY = TOP + 20 + ((p.phase * 37) % (BED - TOP - 40)) + Math.sin(time * 2 + p.phase) * 6; // suspended
        else if (p.cls === 2) targetY = BED - g.r - Math.abs(Math.sin(time * 3 + p.phase)) * 34; // saltating
        else targetY = BED - g.r; // rolling
        p.y = lerp(p.y, targetY, Math.min(1, dt * 3));
      } else {
        // settle out: big grains drop fast, fine ones drift down slowly
        const fall = [8, 20, 70, 200, 300][p.cls];
        p.y = Math.min(BED - g.r, p.y + fall * dt);
      }
      D.dot(ctx, p.x, p.y, g.r, g.color);
    }

    // the deposit, as a core: oldest layer at the bottom
    const cx = 410;
    D.label(ctx, "deposit", cx + 30, 96, { size: 10, color: D.COL.muted });
    ctx.strokeStyle = "#5b6b82";
    ctx.strokeRect(cx + 6, 106, 48, 210);
    let y = 316;
    for (const layer of R.deposit) {
      const g = GRAINS[layer.cls];
      ctx.fillStyle = g.color;
      ctx.fillRect(cx + 7, y - g.thick, 46, g.thick);
      y -= g.thick;
    }

    // Hjulström diagram
    const gx = 540;
    const gy = 40;
    const gw = 320;
    const gh = 300;
    D.panel(ctx, 500, 14, 386, 400);
    const X = (d: number) => gx + ((Math.log10(d) + 3) / 6) * gw; // 0.001 … 1000 mm
    const Y = (s: number) => gy + gh - ((Math.log10(s) + 4) / 5) * gh; // 0.0001 … 10 m/s
    const er: Array<[number, number]> = [];
    const st: Array<[number, number]> = [];
    for (let k = 0; k <= 60; k++) {
      const d = 10 ** (-3 + k * 0.1);
      er.push([X(d), Y(Math.min(10, logInterp(ERODE, d)))]);
      st.push([X(d), Y(Math.min(10, logInterp(SETTLE, d)))]);
    }
    D.poly(ctx, [...er, [gx + gw, gy], [gx, gy]], "rgba(242,109,109,0.12)");
    D.poly(ctx, [...st, [gx + gw, gy + gh], [gx, gy + gh]], "rgba(71,194,107,0.12)");
    D.curve(ctx, er, D.COL.bad, 2);
    D.curve(ctx, st, D.COL.good, 2);
    D.axes(ctx, gx, gy, gw, gh, "grain diameter (mm, log scale)", "flow speed (m/s, log)");
    D.label(ctx, "EROSION", gx + gw * 0.62, gy + 34, { size: 11, bold: true, color: D.COL.bad });
    D.label(ctx, "TRANSPORT", gx + gw * 0.42, Y(0.03), { size: 11, bold: true, color: D.COL.sky });
    D.label(ctx, "DEPOSITION", gx + gw * 0.72, gy + gh - 22, { size: 11, bold: true, color: D.COL.good });
    for (const [d, txt] of [
      [0.001, "0.001"],
      [0.1, "0.1"],
      [10, "10"],
      [1000, "1000"],
    ] as Array<[number, string]>) {
      D.label(ctx, txt, X(d), gy + gh + 30, { size: 9, color: D.COL.muted });
    }
    for (const [s, txt] of [
      [0.001, "0.001"],
      [0.1, "0.1"],
      [10, "10"],
    ] as Array<[number, string]>) {
      D.label(ctx, txt, gx - 4, Y(s), { size: 9, color: D.COL.muted, align: "right" });
    }
    // the current speed and each grain class on it
    const ys = Y(speed);
    D.dashed(ctx, [[gx, ys], [gx + gw, ys]], D.COL.accent, 1.5);
    GRAINS.forEach((g, cls) => {
      const x = X(g.d);
      D.dot(ctx, x, ys, 6, R.moving[cls] ? D.COL.sky : g.color);
      D.ring(ctx, x, ys, 6, "#0b1119", 1.5);
      const nearFloor = ys > gy + gh - 24;
      const dy = cls % 2 === 0 ? -14 : nearFloor ? -28 : 16;
      D.label(ctx, g.name, x, ys + dy, { size: 10, color: D.COL.text });
    });
    D.label(ctx, `${tl("flow")} ${fmtSpeed(speed)}`, 700, 392, { size: 12, bold: true, color: D.COL.accent });

    if (changed) setView({ moving: [...R.moving], deposit: R.deposit.map((l) => l.cls) });
  };

  const names = (want: boolean) => {
    const list = GRAINS.filter((_, i) => view.moving[i] === want).map((g) => tl(g.name));
    return list.length ? list.join(", ") : "—";
  };

  return (
    <>
      <SimCanvas width={900} height={428} draw={draw} label="A river channel with grains of five sizes and a Hjulström diagram showing which sizes are eroded, carried or deposited at the chosen flow speed" />
      <Controls>
        <PickSlider
          label="Flow speed"
          values={SPEEDS}
          index={speedIx}
          onChange={(i) => {
            river.current.flood = -1;
            setSpeedIx(i);
          }}
          fmt={fmtSpeed}
        />
        <div className="ctl-row">
          <button
            type="button"
            className="btn small"
            onClick={() => {
              river.current.flood = SPEEDS.length - 1;
              setSpeedIx(SPEEDS.length - 1);
            }}
          >
            {tl("🌊 Flood, then let it calm")}
          </button>{" "}
          <button
            type="button"
            className="btn small secondary"
            onClick={() => {
              river.current = freshRiver();
              setView({ moving: GRAINS.map(() => false), deposit: [] });
            }}
          >
            {tl("↺ Fresh mixed bed")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Carried by the river" value={names(true)} tone="amber" />
        <Readout label="Resting on the bed" value={names(false)} />
        <Readout
          label="Deposit, bottom to top"
          value={view.deposit.length ? view.deposit.map((c) => tl(GRAINS[c].name)).join(" → ") : "—"}
          tone="good"
        />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 2.3 — The pressure–temperature map: pick a starting rock, then move
 * it deeper and hotter. Its minerals and texture change step by step —
 * slate, phyllite, schist, gneiss — until it begins to melt.
 * ===================================================================== */

type Protolith = "shale" | "basalt" | "limestone" | "sandstone";

/** GPa per km of rock (density about 2,800 kg/m³). */
const GPA_PER_KM = 0.0275;

/** Water-saturated solidus of a granite-like rock, °C at pressure P (GPa). */
function solidus(P: number) {
  return 640 + 90 * Math.exp(-P / 0.3);
}

/** Aluminosilicate field (Al₂SiO₅) after the triple point near 500 °C, 0.38 GPa. */
function alSilicate(T: number, P: number): string {
  const kyAnd = 0.376 + (T - 504) * 0.00106; // kyanite above, andalusite below
  const kySil = 0.376 + (T - 504) * 0.0016; // kyanite above, sillimanite below
  const andSil = 0.376 - (T - 504) * 0.0019; // andalusite below-left, sillimanite right
  if (T <= 504) return P > kyAnd ? "kyanite" : "andalusite";
  if (P > kySil) return "kyanite";
  return P < andSil ? "andalusite" : "sillimanite";
}

interface MetaResult {
  rock: string;
  mineral: string;
  grade: string;
  fabric: string;
  tex: string;
}

function classify(p: Protolith, T: number, P: number): MetaResult {
  const grade = T < 200 ? "none yet: diagenesis" : T < 400 ? "low grade" : T < 600 ? "medium grade" : "high grade";
  const contact = P < 0.15 && T >= 400;
  if (p === "limestone") {
    if (T < 200) return { rock: "limestone", mineral: "calcite (fossils, mud)", grade, fabric: "sedimentary layers", tex: "limestone" };
    return { rock: "marble", mineral: "calcite, recrystallised", grade, fabric: "non-foliated", tex: "marble" };
  }
  if (p === "sandstone") {
    if (T < 250) return { rock: "sandstone", mineral: "quartz grains, cemented", grade, fabric: "sedimentary layers", tex: "sandstone" };
    return { rock: "quartzite", mineral: "quartz, recrystallised", grade, fabric: "non-foliated", tex: "quartzite" };
  }
  if (p === "shale") {
    if (T > solidus(P)) return { rock: "migmatite", mineral: "partial melt + sillimanite", grade: "melting begins", fabric: "swirled bands", tex: "migmatite" };
    if (T < 200) return { rock: "shale", mineral: "clay minerals", grade, fabric: "sedimentary layers", tex: "shale" };
    if (contact) return { rock: "hornfels", mineral: alSilicate(T, P), grade, fabric: "non-foliated", tex: "hornfels" };
    if (T < 300) return { rock: "slate", mineral: "fine white mica, chlorite", grade, fabric: "slaty cleavage", tex: "slate" };
    if (T < 400) return { rock: "phyllite", mineral: "chlorite", grade, fabric: "foliated, silky sheen", tex: "phyllite" };
    if (T < 500) return { rock: "schist", mineral: "biotite", grade, fabric: "schistosity", tex: "schist" };
    if (T < 560) return { rock: "garnet schist", mineral: "garnet", grade, fabric: "schistosity", tex: "garnet-schist" };
    if (T < 620) return { rock: "staurolite schist", mineral: "staurolite", grade, fabric: "schistosity", tex: "garnet-schist" };
    return { rock: "gneiss", mineral: alSilicate(T, P), grade, fabric: "gneissic banding", tex: "gneiss" };
  }
  // basalt
  if (T > solidus(P) + 80) return { rock: "migmatite", mineral: "partial melt + pyroxene", grade: "melting begins", fabric: "swirled bands", tex: "migmatite" };
  if (T < 200) return { rock: "basalt", mineral: "plagioclase, pyroxene", grade, fabric: "igneous, fine-grained", tex: "basalt" };
  if (P > 1.2 && T >= 450) return { rock: "eclogite", mineral: "garnet + green omphacite", grade: "very high pressure", fabric: "non-foliated", tex: "eclogite" };
  if (T < 450 && P > 0.55 + (T - 200) / 1000) return { rock: "blueschist", mineral: "glaucophane (blue amphibole)", grade: "high pressure, low temperature", fabric: "foliated", tex: "blueschist" };
  if (contact) return { rock: "hornfels", mineral: "pyroxene, plagioclase", grade, fabric: "non-foliated", tex: "hornfels" };
  if (T < 480) return { rock: "greenschist", mineral: "chlorite, epidote, actinolite", grade, fabric: "foliated", tex: "greenschist" };
  if (T < 700) return { rock: "amphibolite", mineral: "hornblende + plagioclase", grade, fabric: "often foliated", tex: "amphibolite" };
  return { rock: "granulite", mineral: "pyroxene + garnet", grade, fabric: "granular", tex: "granulite" };
}

/** A hand-specimen sketch of each texture, drawn in a square. Also used by the field key. */
export function drawTexture(ctx: CanvasRenderingContext2D, x: number, y: number, s: number, tex: string) {
  const rand = rng(tex.length * 131 + tex.charCodeAt(0));
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(x, y, s, s, 8);
  ctx.clip();
  const bg: Record<string, string> = {
    shale: "#5c5448",
    slate: "#3b4148",
    phyllite: "#5d6a5e",
    schist: "#8a8473",
    "garnet-schist": "#8a8473",
    gneiss: "#d6cfc2",
    migmatite: "#cfc6b8",
    hornfels: "#2f2c2a",
    basalt: "#2b2b2b",
    greenschist: "#56704c",
    amphibolite: "#e3ded4",
    granulite: "#b39e92",
    blueschist: "#4b5d77",
    eclogite: "#4f7a4a",
    limestone: "#bdb6a3",
    marble: "#ece8df",
    sandstone: "#c8a26b",
    quartzite: "#e6dccb",
    obsidian: "#121015",
    pumice: "#cfccc4",
    granite: "#d9c3b8",
    gabbro: "#3c3d38",
    conglomerate: "#b99b6e",
  };
  ctx.fillStyle = bg[tex] ?? "#777";
  ctx.fillRect(x, y, s, s);
  const lines = (color: string, n: number, amp: number, freq: number, w: number, tilt = 0) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    for (let k = 0; k < n; k++) {
      const y0 = y + ((k + 0.5) / n) * s;
      ctx.beginPath();
      for (let xx = 0; xx <= s; xx += 4) {
        const yy = y0 + Math.sin(xx * freq + k) * amp + (xx - s / 2) * tilt;
        if (xx === 0) ctx.moveTo(x + xx, yy);
        else ctx.lineTo(x + xx, yy);
      }
      ctx.stroke();
    }
  };
  const specks = (color: string, n: number, r: number) => {
    for (let k = 0; k < n; k++) D.dot(ctx, x + rand() * s, y + rand() * s, r * (0.6 + rand() * 0.8), color);
  };
  const grains = (colors: string[], n: number) => {
    const cols = Math.round(Math.sqrt(n));
    const c = s / cols;
    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < cols; j++) {
        const pts: Array<[number, number]> = [];
        for (let a = 0; a < 6; a++) {
          const ang = (a / 6) * Math.PI * 2 + rand() * 0.4;
          pts.push([x + (i + 0.5) * c + Math.cos(ang) * c * 0.62, y + (j + 0.5) * c + Math.sin(ang) * c * 0.62]);
        }
        D.poly(ctx, pts, colors[Math.floor(rand() * colors.length)], "rgba(0,0,0,0.25)", 1);
      }
    }
  };
  switch (tex) {
    case "shale":
      lines("rgba(30,25,20,0.5)", 14, 0.3, 0.05, 1);
      break;
    case "slate":
      lines("rgba(15,18,22,0.6)", 22, 0, 0, 0.8, -0.5);
      break;
    case "phyllite":
      lines("rgba(200,220,210,0.35)", 16, 2.5, 0.12, 1.4, -0.3);
      break;
    case "schist":
    case "garnet-schist":
      lines("rgba(230,225,200,0.65)", 12, 4, 0.08, 2, -0.2);
      lines("rgba(40,35,30,0.55)", 9, 4, 0.09, 1.5, -0.2);
      if (tex === "garnet-schist") specks("#a3263a", 9, 5);
      break;
    case "gneiss":
      for (let k = 0; k < 7; k++) {
        ctx.fillStyle = k % 2 === 0 ? "#2f2b28" : "#e9b9a6";
        ctx.fillRect(x, y + k * (s / 7) + 6 * Math.sin(k), s, s / 14 + 4 * rand());
      }
      break;
    case "migmatite":
      lines("#2f2b28", 6, 10, 0.06, 6);
      for (let k = 0; k < 5; k++) D.dot(ctx, x + rand() * s, y + rand() * s, 10 + rand() * 10, "rgba(250,235,220,0.8)");
      break;
    case "hornfels":
      specks("rgba(90,85,80,0.6)", 160, 1.2);
      break;
    case "basalt":
      specks("rgba(110,110,110,0.6)", 220, 1);
      break;
    case "greenschist":
      lines("rgba(150,190,120,0.55)", 14, 2, 0.1, 2, -0.15);
      break;
    case "amphibolite":
      for (let k = 0; k < 90; k++) {
        const xx = x + rand() * s;
        const yy = y + rand() * s;
        D.wire(ctx, [[xx, yy], [xx + 9, yy - 3]], "#1c1f1a", 3);
      }
      break;
    case "granulite":
      grains(["#b39e92", "#8a6e64", "#d8cbbf", "#6b4a45"], 49);
      break;
    case "blueschist":
      lines("rgba(110,140,200,0.7)", 14, 1.5, 0.1, 2, -0.2);
      break;
    case "eclogite":
      specks("#a3263a", 28, 6);
      break;
    case "limestone":
      specks("rgba(240,235,220,0.7)", 30, 2);
      for (let k = 0; k < 5; k++) D.ring(ctx, x + rand() * s, y + rand() * s, 5, "rgba(80,70,60,0.6)", 1.5);
      break;
    case "marble":
      grains(["#f2efe8", "#e6e1d6", "#ddd6c8"], 64);
      break;
    case "sandstone":
      specks("rgba(150,110,60,0.6)", 200, 2.2);
      break;
    case "quartzite":
      grains(["#ebe3d4", "#ddd3c0", "#f3ede2"], 64);
      break;
    case "obsidian":
      // a glassy sheen and curved (conchoidal) ripples
      for (let k = 0; k < 6; k++) D.ring(ctx, x + s * 0.3, y + s * 0.75, 20 + k * 16, "rgba(200,210,230,0.12)", 2);
      ctx.fillStyle = "rgba(255,255,255,0.14)";
      ctx.beginPath();
      ctx.ellipse(x + s * 0.62, y + s * 0.28, s * 0.22, s * 0.07, -0.5, 0, Math.PI * 2);
      ctx.fill();
      break;
    case "pumice":
      for (let k = 0; k < 140; k++) D.dot(ctx, x + rand() * s, y + rand() * s, 1 + rand() * 3, "rgba(90,85,78,0.55)");
      break;
    case "granite":
      grains(["#e3a08e", "#e3a08e", "#cfd3d6", "#f1ede2", "#2b2620"], 36);
      break;
    case "gabbro":
      grains(["#3b3a2a", "#a7adb3", "#2f302a", "#7f8489"], 36);
      break;
    case "conglomerate":
      specks("rgba(150,110,60,0.5)", 120, 1.6);
      for (let k = 0; k < 9; k++) {
        const c = ["#8f8a84", "#6d6660", "#b4aca2", "#a0574a"][k % 4];
        ctx.fillStyle = c;
        ctx.beginPath();
        ctx.ellipse(x + 12 + rand() * (s - 24), y + 12 + rand() * (s - 24), 8 + rand() * 9, 6 + rand() * 7, rand() * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
  }
  ctx.restore();
  ctx.strokeStyle = "#5b6b82";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(x, y, s, s, 8);
  ctx.stroke();
}

export function MetamorphismLab() {
  const [proto, setProto] = useState<Protolith>("shale");
  const [temp, setTemp] = useState(150);
  const [depth, setDepth] = useState(5);
  const [geotherms, setGeotherms] = useState(true);
  const hover = useRef<{ x: number; y: number } | null>(null);
  const dragging = useRef(false);

  const gx = 70;
  const gy = 30;
  const gw = 470;
  const gh = 370;
  const TX = (t: number) => gx + (t / 900) * gw;
  const DY = (km: number) => gy + (km / 50) * gh;
  const P = depth * GPA_PER_KM;
  const res = classify(proto, temp, P);

  const draw = (ctx: CanvasRenderingContext2D) => {
    D.panel(ctx, 14, 14, 556, 430);
    // melting field
    const melt: Array<[number, number]> = [];
    for (let km = 0; km <= 50; km += 2) melt.push([TX(solidus(km * GPA_PER_KM) + (proto === "basalt" ? 80 : 0)), DY(km)]);
    if (proto === "shale" || proto === "basalt") {
      D.poly(ctx, [...melt, [TX(900), DY(50)], [TX(900), DY(0)]], "rgba(255,107,53,0.16)");
      D.curve(ctx, melt, D.COL.magma, 2);
      D.label(ctx, "melting begins", TX(820), DY(8), { size: 11, bold: true, color: D.COL.magma });
    }
    // diagenesis zone
    ctx.fillStyle = "rgba(217,183,122,0.08)";
    ctx.fillRect(TX(0), DY(0), TX(200) - TX(0), gh);
    D.label(ctx, "diagenesis", TX(100), DY(48), { size: 10, color: D.COL.sand });
    // grade ticks
    for (const [t0, t1, name] of [
      [200, 400, "low grade"],
      [400, 600, "medium grade"],
      [600, 900, "high grade"],
    ] as Array<[number, number, string]>) {
      D.label(ctx, name, (TX(t0) + TX(t1)) / 2, DY(48), { size: 10, color: D.COL.muted });
    }
    // aluminosilicate lines for shale
    if (proto === "shale") {
      const kmAt = (gpa: number) => gpa / GPA_PER_KM;
      const tp: [number, number] = [TX(504), DY(kmAt(0.376))];
      D.wire(ctx, [tp, [TX(250), DY(kmAt(0.376 - 254 * 0.00106))]], "rgba(199,146,234,0.8)", 1.5);
      D.wire(ctx, [tp, [TX(900), DY(kmAt(0.376 + 396 * 0.0016))]], "rgba(199,146,234,0.8)", 1.5);
      D.wire(ctx, [tp, [TX(702), DY(0)]], "rgba(199,146,234,0.8)", 1.5);
      D.label(ctx, "kyanite", TX(450), DY(26), { size: 10, color: D.COL.violet });
      D.label(ctx, "andalusite", TX(470), DY(5), { size: 10, color: D.COL.violet });
      D.label(ctx, "sillimanite", TX(700), DY(17), { size: 10, color: D.COL.violet });
    }
    if (proto === "basalt") {
      D.label(ctx, "blueschist", TX(300), DY(38), { size: 10, color: D.COL.sky });
      D.label(ctx, "eclogite", TX(620), DY(47), { size: 10, color: D.COL.good });
    }
    // geotherms
    if (geotherms) {
      for (const [grad, name, col] of [
        [8, "subduction zone, ~8 °C/km", D.COL.sky],
        [25, "ordinary crust, ~25 °C/km", D.COL.amber],
        [70, "beside an intrusion", D.COL.bad],
      ] as Array<[number, string, string]>) {
        const kmEnd = Math.min(50, (900 - 15) / grad);
        D.dashed(ctx, [[TX(15), DY(0)], [TX(15 + grad * kmEnd), DY(kmEnd)]], col, 1.3, [4, 4]);
        const lx = Math.min(TX(15 + grad * kmEnd) - 4, TX(15 + grad * 30));
        const ly = DY(Math.min(kmEnd, 30));
        D.label(ctx, name, lx, ly + 12, { size: 9, color: col, align: "right", maxW: 170 });
      }
    }
    D.axes(ctx, gx, gy, gw, gh);
    for (let t = 0; t <= 900; t += 300) D.label(ctx, `${t} °C`, TX(t), DY(50) + 14, { size: 10, color: D.COL.muted });
    for (let km = 0; km <= 50; km += 10) {
      D.label(ctx, `${km} km`, gx - 6, DY(km), { size: 10, color: D.COL.muted, align: "right" });
      D.label(ctx, `${(km * GPA_PER_KM).toFixed(2)} GPa`, gx + gw + 6, DY(km), { size: 9, color: D.COL.muted, align: "left" });
    }
    D.label(ctx, "temperature →", gx + gw / 2, DY(50) + 30, { size: 10, color: D.COL.muted });
    D.label(ctx, "↓ depth", gx - 40, gy - 12, { size: 10, color: D.COL.muted });
    // the rock
    D.glow(ctx, TX(temp), DY(depth), 22, D.COL.accent, 0.4);
    D.dot(ctx, TX(temp), DY(depth), 7, D.COL.accent);
    D.ring(ctx, TX(temp), DY(depth), 7, "#0b1119", 2);
    if (hover.current) D.pointer(ctx, hover.current.x, hover.current.y, dragging.current);

    // side panel
    const px = 586;
    D.panel(ctx, px, 14, 300, 430);
    D.label(ctx, "started as", px + 150, 34, { size: 11, color: D.COL.muted });
    D.label(ctx, proto, px + 150, 52, { size: 13, bold: true, color: D.COL.text });
    drawTexture(ctx, px + 80, 72, 140, res.tex);
    D.label(ctx, "now", px + 150, 234, { size: 11, color: D.COL.muted });
    D.label(ctx, res.rock, px + 150, 256, { size: 20, bold: true, color: D.COL.accent, maxW: 280 });
    D.label(ctx, res.fabric, px + 150, 282, { size: 12, color: D.COL.amber, maxW: 280 });
    D.label(ctx, "new minerals", px + 150, 310, { size: 10, color: D.COL.muted });
    D.label(ctx, res.mineral, px + 150, 328, { size: 12, color: D.COL.text, maxW: 280 });
    D.wrapText(ctx, "Every change happens in the solid state: atoms move between grains, which regrow as new minerals. Nothing melts until the orange field.", px + 16, 364, 268, 16, { size: 11, color: D.COL.muted });
  };

  const fromPointer = (p: { x: number; y: number }) => {
    setTemp(clamp(Math.round((((p.x - gx) / gw) * 900) / 10) * 10, 0, 900));
    setDepth(clamp(Math.round(((p.y - gy) / gh) * 50), 0, 50));
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={458}
        draw={draw}
        onPointerDown={(p) => {
          if (p.x > gx - 10 && p.x < gx + gw + 10 && p.y > gy - 10 && p.y < gy + gh + 10) {
            dragging.current = true;
            fromPointer(p);
          }
        }}
        onPointerMove={(p) => {
          hover.current = p;
          if (dragging.current) fromPointer(p);
        }}
        onPointerUp={() => (dragging.current = false)}
        label="A pressure–temperature diagram: move a rock deeper and hotter and see which metamorphic rock and minerals it turns into"
      />
      <Controls>
        <Segmented
          label="Starting rock"
          options={[
            { value: "shale", label: "shale" },
            { value: "basalt", label: "basalt" },
            { value: "limestone", label: "limestone" },
            { value: "sandstone", label: "sandstone" },
          ]}
          value={proto}
          onChange={setProto}
        />
        <Slider label="Temperature" min={0} max={900} step={10} value={temp} onChange={setTemp} fmt={(t) => `${t} °C`} />
        <Slider label="Depth" min={0} max={50} step={1} value={depth} onChange={setDepth} fmt={(d) => `${d} km`} />
        <Toggle label="Geotherms" value={geotherms} onChange={setGeotherms} on="shown" off="hidden" />
      </Controls>
      <Readouts>
        <Readout label="Rock" value={res.rock} tone="good" />
        <Readout label="Grade" value={res.grade} tone={res.grade === "melting begins" ? "warn" : "amber"} />
        <Readout label="Index mineral" value={res.mineral} />
        <Readout label="Pressure" value={`${P.toFixed(2)} GPa · ${depth} km`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 2.4 — The rock cycle: follow one quartz grain. From each station
 * choose a process; the grain's rock changes name and the clock runs on.
 * ===================================================================== */

type Station = "magma" | "igneous" | "sediment" | "sedimentary" | "metamorphic";

interface Process {
  name: string;
  to: Station;
  myr: number;
  /** What the grain's rock becomes. */
  rock: (from: string) => string;
  note: string;
}

const NODES: Record<Station, { x: number; y: number; name: string; color: string }> = {
  magma: { x: 450, y: 370, name: "magma", color: D.COL.magma },
  igneous: { x: 170, y: 250, name: "igneous rock", color: "#f26d6d" },
  sediment: { x: 300, y: 72, name: "sediment", color: "#e0c36a" },
  sedimentary: { x: 600, y: 72, name: "sedimentary rock", color: "#f6b26b" },
  metamorphic: { x: 730, y: 250, name: "metamorphic rock", color: "#c792ea" },
};

const PROCESSES: Record<Station, Process[]> = {
  magma: [
    { name: "cool slowly, deep underground", to: "igneous", myr: 1, rock: () => "granite", note: "Crystals had time to grow: coarse grains. Your grain is now a quartz crystal in granite." },
    { name: "erupt and cool fast", to: "igneous", myr: 0.001, rock: () => "rhyolite", note: "Lava froze in days: tiny crystals. Your grain is a speck of quartz in rhyolite." },
  ],
  igneous: [
    { name: "uplift, weathering and erosion", to: "sediment", myr: 20, rock: () => "quartz sand", note: "Feldspar rotted to clay and mica flaked away; tough quartz survived. Your grain is a sand grain on a river bar." },
    { name: "burial: heat and pressure", to: "metamorphic", myr: 30, rock: () => "gneiss", note: "Deep in a mountain belt the granite recrystallised into banded gneiss — without melting." },
    { name: "melt", to: "magma", myr: 5, rock: () => "magma", note: "The rock melted. Your grain dissolved into the melt; its atoms will build a new crystal." },
  ],
  sediment: [
    { name: "burial, compaction and cementation", to: "sedimentary", myr: 5, rock: () => "sandstone", note: "Younger layers piled on top; water squeezed out and silica cement glued the grains: sandstone." },
  ],
  sedimentary: [
    { name: "uplift, weathering and erosion", to: "sediment", myr: 15, rock: () => "quartz sand", note: "The sandstone was lifted and worn away. Your grain is loose again — rounder than before." },
    { name: "heat and pressure", to: "metamorphic", myr: 20, rock: () => "quartzite", note: "Quartz grains recrystallised and welded together: quartzite, which breaks through the grains, not around them." },
    { name: "melt", to: "magma", myr: 10, rock: () => "magma", note: "Dragged deep and heated past melting. Your grain dissolved into new magma." },
  ],
  metamorphic: [
    { name: "uplift, weathering and erosion", to: "sediment", myr: 25, rock: () => "quartz sand", note: "The mountain wore down and exposed the metamorphic rock. Your grain is sand once more." },
    { name: "melt", to: "magma", myr: 5, rock: () => "magma", note: "Even hotter: the rock partly melted. Your grain dissolved into the melt." },
  ],
};

/** Arrows between stations, curved so the two directions do not overlap. */
function arrowPath(a: Station, b: Station): Array<[number, number]> {
  const A = NODES[a];
  const B = NODES[b];
  const mx = (A.x + B.x) / 2;
  const my = (A.y + B.y) / 2;
  const dx = B.x - A.x;
  const dy = B.y - A.y;
  const len = Math.hypot(dx, dy);
  const nx = -dy / len;
  const ny = dx / len;
  const bend = 34;
  const cx = mx + nx * bend;
  const cy = my + ny * bend;
  // keep only the stretch outside both station boxes, with a small gap
  const inBox = (x: number, y: number, n: { x: number; y: number }) => Math.abs(x - n.x) < 86 && Math.abs(y - n.y) < 32;
  const pts: Array<[number, number]> = [];
  for (let k = 0; k <= 80; k++) {
    const t = k / 80;
    const x = (1 - t) * (1 - t) * A.x + 2 * (1 - t) * t * cx + t * t * B.x;
    const y = (1 - t) * (1 - t) * A.y + 2 * (1 - t) * t * cy + t * t * B.y;
    if (!inBox(x, y, A) && !inBox(x, y, B)) pts.push([x, y]);
  }
  return pts;
}

const ALL_ARROWS: Array<[Station, Station]> = [];
for (const from of Object.keys(PROCESSES) as Station[]) {
  for (const p of PROCESSES[from]) if (!ALL_ARROWS.some(([a, b]) => a === from && b === p.to)) ALL_ARROWS.push([from, p.to]);
}

interface Journey {
  at: Station;
  rock: string;
  myr: number;
  visited: Station[];
  shortcuts: number;
  last: { from: Station; to: Station; t: number } | null;
  note: string;
  steps: number;
}

const START: Journey = {
  at: "magma",
  rock: "magma",
  myr: 0,
  visited: ["magma"],
  shortcuts: 0,
  last: null,
  note: "A granitic magma deep in the crust. Somewhere in it are the atoms of your future quartz grain. Choose what happens next.",
  steps: 0,
};

/** The classic loop; any other move is a shortcut through the cycle. */
const LOOP: Array<[Station, Station]> = [
  ["magma", "igneous"],
  ["igneous", "sediment"],
  ["sediment", "sedimentary"],
  ["sedimentary", "metamorphic"],
  ["metamorphic", "magma"],
];
const SHORTCUT = (a: Station, b: Station) => !LOOP.some(([x, y]) => x === a && y === b);

function fmtMyr(m: number, tl: (s: string) => string): string {
  // whole numbers only, so the text reads the same with either decimal mark
  if (m < 0.5) return tl("{n} years").replace("{n}", String(Math.round(m * 1e6)));
  return `${Math.abs(m - Math.round(m)) > 0.0001 ? "≈ " : ""}${tl("{n} million years").replace("{n}", String(Math.round(m)))}`;
}

export function RockCycleLab() {
  const tl = useTl();
  const [j, setJ] = useState<Journey>(START);
  const anim = useRef({ key: -1, t: 0 });

  const go = (p: Process) => {
    setJ((cur) => ({
      at: p.to,
      rock: p.rock(cur.rock),
      myr: cur.myr + p.myr,
      visited: cur.visited.includes(p.to) ? cur.visited : [...cur.visited, p.to],
      shortcuts: cur.shortcuts + (SHORTCUT(cur.at, p.to) ? 1 : 0),
      last: { from: cur.at, to: p.to, t: 0 },
      note: p.note,
      steps: cur.steps + 1,
    }));
  };

  const draw = (ctx: CanvasRenderingContext2D, dt: number, time: number) => {
    if (anim.current.key !== j.steps) {
      anim.current.key = j.steps;
      anim.current.t = 0;
    }
    anim.current.t = Math.min(1, anim.current.t + dt / 1.2);
    D.panel(ctx, 14, 14, 872, 420);

    // all arrows, the available ones bright
    for (const [a, b] of ALL_ARROWS) {
      const pts = arrowPath(a, b);
      const live = a === j.at && !(j.last && anim.current.t < 1);
      const col = live ? "rgba(163,230,53,0.9)" : "rgba(143,160,179,0.28)";
      D.wire(ctx, pts.slice(0, -1), col, live ? 2.5 : 1.5);
      const [x1, y1] = pts[pts.length - 2];
      const [x2, y2] = pts[pts.length - 1];
      D.arrow(ctx, x1, y1, x2, y2, col, live ? 2.5 : 1.5, 9);
    }
    // name the processes on the arrows the grain can take now
    if (!(j.last && anim.current.t < 1)) {
      const byTarget = new Map<Station, string[]>();
      for (const p of PROCESSES[j.at]) byTarget.set(p.to, [...(byTarget.get(p.to) ?? []), p.name]);
      byTarget.forEach((names, to) => {
        const pts = arrowPath(j.at, to);
        const [mx, my] = pts[Math.floor(pts.length / 2)];
        names.forEach((n, k) => {
          const y = my + k * 18 - ((names.length - 1) * 18) / 2;
          ctx.font = "bold 11px 'Segoe UI', sans-serif";
          const w = Math.min(200, ctx.measureText(tl(n)).width) + 12;
          ctx.fillStyle = "rgba(11,17,25,0.92)";
          ctx.beginPath();
          ctx.roundRect(mx - w / 2, y - 8, w, 16, 4);
          ctx.fill();
          D.label(ctx, n, mx, y, { size: 11, bold: true, color: D.COL.accent, maxW: 200 });
        });
      });
    }
    // stations
    (Object.keys(NODES) as Station[]).forEach((s) => {
      const n = NODES[s];
      const here = s === j.at;
      if (here) D.glow(ctx, n.x, n.y, 70, n.color, 0.35 + 0.1 * Math.sin(time * 3));
      ctx.fillStyle = "#101825";
      ctx.strokeStyle = here ? n.color : "#33445e";
      ctx.lineWidth = here ? 3 : 1.5;
      ctx.beginPath();
      ctx.roundRect(n.x - 78, n.y - 24, 156, 48, 12);
      ctx.fill();
      ctx.stroke();
      D.label(ctx, n.name, n.x, n.y - 6, { size: 14, bold: true, color: n.color, maxW: 148 });
      D.label(ctx, j.visited.includes(s) ? "✓ visited" : "not yet visited", n.x, n.y + 12, { size: 10, color: j.visited.includes(s) ? D.COL.good : D.COL.muted, maxW: 148 });
    });
    // a backing panel for the centre text, so the arrows crossing the middle
    // pass behind it instead of through the words
    ctx.fillStyle = "rgba(9,13,20,0.9)";
    ctx.beginPath();
    ctx.roundRect(318, 130, 264, 134, 10);
    ctx.fill();
    // the grain travelling
    if (j.last) {
      const pts = arrowPath(j.last.from, j.last.to);
      const t = anim.current.t;
      const [x, y] = t < 1 ? pts[Math.min(pts.length - 1, Math.floor(t * (pts.length - 1)))] : [NODES[j.at].x + 62, NODES[j.at].y - 18];
      D.glow(ctx, x, y, 16, "#ffffff", 0.6);
      D.dot(ctx, x, y, 5, "#f2f6fa");
    } else {
      D.dot(ctx, NODES.magma.x + 62, NODES.magma.y - 18, 5, "#f2f6fa");
    }
    // centre: the grain's story
    D.label(ctx, "your grain is in", 450, 146, { size: 11, color: D.COL.muted });
    D.label(ctx, j.rock, 450, 170, { size: 22, bold: true, color: D.COL.text, maxW: 300 });
    D.wrapText(ctx, j.note, 335, 198, 230, 15, { size: 11, color: D.COL.muted });
  };

  return (
    <>
      <SimCanvas width={900} height={448} draw={draw} label="The rock cycle as five stations joined by arrows; a grain moves between them as you choose processes" />
      <Controls>
        <div className="ctl-row">
          <label>{tl("What happens next?")}</label>
          <div className="seg">
            {PROCESSES[j.at].map((p) => (
              <button key={p.name} type="button" className="seg-btn" onClick={() => go(p)}>
                {tl(p.name)}
              </button>
            ))}
          </div>
        </div>
        <div className="ctl-row">
          <button type="button" className="btn small secondary" onClick={() => setJ(START)}>
            {tl("↺ Start again from magma")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Station" value={NODES[j.at].name} tone="good" />
        <Readout label="Time elapsed" value={j.myr === 0 ? "—" : fmtMyr(j.myr, tl)} />
        <Readout label="Stations visited" value={`${j.visited.length} / 5`} tone={j.visited.length === 5 ? "good" : "amber"} />
        <Readout label="Shortcuts taken" value={String(j.shortcuts)} />
      </Readouts>
    </>
  );
}

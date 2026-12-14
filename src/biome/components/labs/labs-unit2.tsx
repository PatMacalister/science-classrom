"use client";

import { useRef, useState } from "react";
import SimCanvas, { hitRadius, type PointerInfo, type SimView } from "@/shared/SimCanvas";
import { Actions, Controls, PickSlider, Readout, Readouts, Segmented, Slider, useTl } from "@/biome/components/controls";
import { useAutoStep } from "@/biome/components/labs/run";
import { clamp, fmtInt, rng } from "@/biome/lib/sim/helpers";
import * as D from "@/biome/lib/sim/draw";
import * as P from "@/biome/lib/sim/plot";

/* =====================================================================
 * Lab 2.1 — A carbon box model: atmosphere, land plants, soil, surface
 * ocean and deep ocean, in gigatonnes of carbon (GtC). Fluxes leave a box
 * in proportion to its stock; plant uptake rises with the logarithm of
 * atmospheric CO₂, and the surface ocean pushes back about ten times harder
 * than its carbon content rises (the Revelle buffer factor). The starting
 * stocks and fluxes are rounded pre-industrial estimates.
 * ===================================================================== */

const CB_YEARS = 300;
const CB_DT = 0.05;
const CB0 = { A: 590, P: 550, S: 1500, M: 900, Dp: 37000 };
const CB_BETA = 0.3;
const CB_REVELLE = 10;
const CB_MIX = 0.06;
const GTC_PER_PPM = 2.124;

interface CarbonRow {
  A: number;
  P: number;
  S: number;
  M: number;
  Dp: number;
  emitted: number;
  npp: number;
  resp: number;
  litter: number;
  airSea: number;
  seaAir: number;
  down: number;
  up: number;
}

/** One row per year. */
function carbonRun(fossil: number, clearing: number, stop: number): CarbonRow[] {
  let { A, P: Pl, S, M, Dp } = CB0;
  let emitted = 0;
  const rows: CarbonRow[] = [];
  const per = Math.round(1 / CB_DT);
  for (let i = 0; i <= CB_YEARS * per; i++) {
    const t = i * CB_DT;
    const on = t < stop;
    const e = on ? fossil : 0;
    const c = on ? clearing : 0;
    const npp = 60 * (1 + CB_BETA * Math.log(A / CB0.A));
    const litter = (60 * Pl) / CB0.P;
    const resp = (60 * S) / CB0.S;
    const airSea = (70 * A) / CB0.A;
    const seaAir = 70 * (1 + (CB_REVELLE * (M - CB0.M)) / CB0.M);
    const down = CB_MIX * M;
    const up = (CB_MIX * CB0.M * Dp) / CB0.Dp;
    if (i % per === 0) rows.push({ A, P: Pl, S, M, Dp, emitted, npp, resp, litter, airSea, seaAir, down, up });
    A += CB_DT * (e + c - npp + resp - airSea + seaAir);
    Pl += CB_DT * (npp - litter - c);
    S += CB_DT * (litter - resp);
    M += CB_DT * (airSea - seaAir - down + up);
    Dp += CB_DT * (down - up);
    emitted += CB_DT * (e + c);
  }
  return rows;
}

const CB_FRAME: P.Frame = { x: 600, y: 60, w: 270, h: 290, x0: 0, x1: CB_YEARS, y0: -200, y1: 1600 };

export function CarbonLab() {
  const tl = useTl();
  const [fossil, setFossil] = useState(10);
  const [clearing, setClearing] = useState(1);
  const [stop, setStop] = useState(100);
  const [year, setYear] = useState(100);

  const rows = carbonRun(fossil, clearing, stop);
  const now = rows[year];
  const dA = now.A - CB0.A;
  const dLand = now.P + now.S - CB0.P - CB0.S;
  const dSea = now.M + now.Dp - CB0.M - CB0.Dp;
  const share = (v: number) => (now.emitted > 0.5 ? `${Math.round((v / now.emitted) * 100)} %` : "—");
  const peakA = rows.reduce((m, r) => Math.max(m, r.A), 0);
  const top = Math.max(400, Math.ceil(Math.max(peakA - CB0.A, rows[CB_YEARS].emitted * 0.5) / 400) * 400);
  const frame = { ...CB_FRAME, y1: top };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 520, 420);
    const box = (x: number, y: number, w: number, h: number, name: string, stock: number, base: number, color: string) => {
      ctx.fillStyle = "#101825";
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 8);
      ctx.fill();
      ctx.stroke();
      D.label(ctx, name, x + w / 2, y + 16, { size: 13, color, bold: true, maxW: w - 10 });
      D.label(ctx, `${fmtInt(stock)} GtC`, x + w / 2, y + 36, { size: 14, mono: true, bold: true, maxW: w - 10 });
      const d = stock - base;
      D.label(ctx, `${d >= 0 ? "+" : "−"}${fmtInt(Math.abs(d))}`, x + w / 2, y + 55, { size: 12, mono: true, color: Math.abs(d) < 0.5 ? D.COL.muted : d > 0 ? D.COL.amber : D.COL.s1 });
    };
    box(170, 24, 200, 68, "atmosphere", now.A, CB0.A, D.COL.s6);
    box(24, 180, 150, 68, "land plants", now.P, CB0.P, D.COL.s5);
    box(24, 340, 150, 68, "soil", now.S, CB0.S, D.COL.s2);
    box(366, 180, 150, 68, "surface ocean", now.M, CB0.M, D.COL.s1);
    box(366, 340, 150, 68, "deep ocean", now.Dp, CB0.Dp, D.COL.s3);
    const flux = (x1: number, y1: number, x2: number, y2: number, v: number, lx: number, ly: number, align: CanvasTextAlign = "left") => {
      D.arrow(ctx, x1, y1, x2, y2, "rgba(221,230,240,0.75)", 1 + Math.min(4, v / 30), 9);
      D.label(ctx, v.toFixed(v < 9.95 ? 1 : 0), lx, ly, { size: 12, mono: true, color: D.COL.text, align });
    };
    flux(200, 94, 110, 178, now.npp, 100, 128, "right");
    flux(99, 250, 99, 338, now.litter, 107, 294);
    flux(176, 372, 270, 94, now.resp, 232, 250);
    flux(330, 94, 412, 178, now.airSea, 380, 122);
    flux(458, 178, 372, 76, now.seaAir, 440, 138);
    flux(420, 250, 420, 338, now.down, 412, 294, "right");
    flux(462, 338, 462, 250, now.up, 470, 294);
    if (year < stop && fossil + clearing > 0) {
      D.arrow(ctx, 270, 168, 270, 96, D.COL.bad, 3, 10);
      D.label(ctx, `${tl("emissions")} ${(fossil + clearing).toFixed(1)}`, 270, 180, { size: 12, color: D.COL.bad, bold: true });
    }
    D.label(ctx, "arrows: GtC per year", 270, 418, { size: 12, color: D.COL.muted });

    D.panel(ctx, 540, 10, 350, 420);
    const step = top / 4;
    P.axes(ctx, frame, { xTicks: [0, 100, 200, 300], yTicks: [0, step, 2 * step, 3 * step, top], fmtY: (v) => fmtInt(v), xLabel: "years", title: "change since the start (GtC)" });
    P.line(ctx, frame, rows.map((r, i) => [i, r.emitted]), "rgba(143,160,179,0.8)", 1.5, [4, 4]);
    P.line(ctx, frame, rows.map((r, i) => [i, r.M + r.Dp - CB0.M - CB0.Dp]), D.COL.s1, 2.5);
    P.line(ctx, frame, rows.map((r, i) => [i, r.P + r.S - CB0.P - CB0.S]), D.COL.s5, 2.5);
    P.line(ctx, frame, rows.map((r, i) => [i, r.A - CB0.A]), D.COL.s6, 2.5);
    P.vline(ctx, frame, year, D.COL.accent);
    P.legend(ctx, 552, 398, [[D.COL.s6, "air"], [D.COL.s5, "land"], [D.COL.s1, "ocean"]], 10);
    P.legend(ctx, 552, 418, [["rgba(143,160,179,0.9)", "emitted in total"]]);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A carbon box model with atmosphere, land plants, soil, surface ocean and deep ocean, the yearly fluxes between them, and a chart of how much carbon each has gained since the start"
      />
      <Controls>
        <Slider label="Fossil emissions" min={0} max={20} step={0.5} value={fossil} onChange={setFossil} fmt={(v) => `${v.toFixed(1)} ${tl("GtC per year")}`} />
        <Slider label="Forest clearing" min={0} max={3} step={0.1} value={clearing} onChange={setClearing} fmt={(v) => `${v.toFixed(1)} ${tl("GtC per year")}`} />
        <Slider label="Emissions end after" min={0} max={300} step={10} value={stop} onChange={setStop} fmt={(v) => `${v} ${tl("years")}`} />
        <Slider label="Year shown" min={0} max={CB_YEARS} step={5} value={year} onChange={setYear} />
      </Controls>
      <Readouts>
        <Readout label="CO₂ in the air" value={`${(now.A / GTC_PER_PPM).toFixed(0)} ppm`} tone="amber" />
        <Readout label="Emitted so far" value={`${fmtInt(now.emitted)} GtC`} />
        <Readout label="Still in the air" value={share(dA)} tone="warn" />
        <Readout label="Taken up by land" value={share(dLand)} tone="good" />
        <Readout label="Taken up by the ocean" value={share(dSea)} />
        <Readout label="Residence time in the air" value={`${(now.A / (now.npp + now.airSea)).toFixed(1)} ${tl("years")}`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 2.2 — The biome diagram after Whittaker: mean annual temperature
 * against annual precipitation. The boundaries are straight-line
 * approximations of the published diagram and are fuzzy in nature. A
 * climate chart is built from the two annual means, a seasonal swing and a
 * rain season; it marks dry months by the Walter–Lieth rule (precipitation
 * in mm below twice the temperature in °C).
 * ===================================================================== */

interface BiomeInfo {
  name: string;
  color: string;
  trees: number;
  kind: "none" | "conifer" | "broadleaf" | "shrub" | "cactus" | "savanna" | "rain";
  grass: number;
}

const BIOMES: Record<string, BiomeInfo> = {
  none: { name: "no such climate on Earth", color: "#0b1119", trees: 0, kind: "none", grass: 0 },
  tundra: { name: "tundra", color: "#8fb7c9", trees: 0, kind: "none", grass: 0.5 },
  taiga: { name: "taiga (boreal forest)", color: "#2f6f5e", trees: 12, kind: "conifer", grass: 0.2 },
  coldDesert: { name: "cold desert", color: "#b9a77a", trees: 0, kind: "shrub", grass: 0.1 },
  grassland: { name: "temperate grassland", color: "#c9b84a", trees: 0, kind: "none", grass: 1 },
  woodland: { name: "woodland and shrubland", color: "#9a8f3c", trees: 7, kind: "shrub", grass: 0.5 },
  mediterranean: { name: "Mediterranean scrub", color: "#b07a3a", trees: 9, kind: "shrub", grass: 0.3 },
  temperateForest: { name: "temperate forest", color: "#4f9a3f", trees: 11, kind: "broadleaf", grass: 0.3 },
  temperateRain: { name: "temperate rainforest", color: "#2f7a6f", trees: 14, kind: "conifer", grass: 0.4 },
  desert: { name: "hot desert", color: "#d9a35c", trees: 3, kind: "cactus", grass: 0 },
  savanna: { name: "savanna", color: "#b5a02c", trees: 4, kind: "savanna", grass: 1 },
  seasonalForest: { name: "tropical seasonal forest", color: "#5f8f2f", trees: 10, kind: "broadleaf", grass: 0.4 },
  rainforest: { name: "tropical rainforest", color: "#1f7a3a", trees: 16, kind: "rain", grass: 0.2 },
};

type RainSeason = "even" | "summer" | "winter";

/** Biome key from mean annual temperature (°C) and annual precipitation (mm). */
function biomeAt(T: number, Pmm: number, season: RainSeason): string {
  if (Pmm > 300 + 100 * (T + 15)) return "none";
  if (T < -5) return "tundra";
  if (T < 3) return Pmm < 250 ? "coldDesert" : "taiga";
  if (T < 18) {
    if (Pmm < 250) return "coldDesert";
    if (season === "winter" && T >= 10 && Pmm < 900) return "mediterranean";
    if (Pmm < 300 + 20 * (T - 3)) return "grassland";
    if (Pmm < 380 + 22 * (T - 3)) return "woodland";
    if (Pmm < 1300 + 60 * (T - 3)) return "temperateForest";
    return "temperateRain";
  }
  if (Pmm < 250 + 40 * (T - 18)) return "desert";
  if (season === "winter" && T < 21 && Pmm < 900) return "mediterranean";
  if (Pmm < 1500) return "savanna";
  if (Pmm < 2500) return "seasonalForest";
  return "rainforest";
}

const BM_FRAME: P.Frame = { x: 70, y: 40, w: 400, h: 330, x0: -15, x1: 30, y0: 0, y1: 4500 };
const LAPSE = 6.5;

function drawVegetation(ctx: CanvasRenderingContext2D, b: BiomeInfo, x: number, y: number, w: number, h: number) {
  const ground = y + h - 14;
  ctx.fillStyle = "#10213a";
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = b.kind === "none" && b.grass === 0 ? "#1a2433" : b.grass > 0.7 ? "#6b6a2a" : b.kind === "cactus" || b.name === "cold desert" ? "#8a6b3c" : "#3b4a2a";
  ctx.fillRect(x, ground, w, 14);
  const rand = rng(7);
  for (let i = 0; i < Math.round(b.grass * 46); i++) {
    const gx = x + 4 + rand() * (w - 8);
    D.wire(ctx, [[gx, ground], [gx + (rand() - 0.5) * 4, ground - 4 - rand() * 6]], b.grass > 0.7 ? "#d6c760" : "#7fae5a", 1.5);
  }
  for (let i = 0; i < b.trees; i++) {
    const tx = x + 12 + ((w - 24) * (i + 0.5 + (rand() - 0.5) * 0.5)) / b.trees;
    const tall = b.kind === "rain" ? 62 + rand() * 30 : b.kind === "conifer" ? 44 + rand() * 26 : b.kind === "broadleaf" ? 40 + rand() * 20 : b.kind === "savanna" ? 36 + rand() * 8 : b.kind === "cactus" ? 22 + rand() * 12 : 12 + rand() * 8;
    if (b.kind === "conifer") {
      D.wire(ctx, [[tx, ground], [tx, ground - tall]], "#5a4632", 2.5);
      D.poly(ctx, [[tx - 11, ground - 8], [tx, ground - tall - 4], [tx + 11, ground - 8]], "#2f6f4e");
    } else if (b.kind === "broadleaf" || b.kind === "rain") {
      D.wire(ctx, [[tx, ground], [tx, ground - tall + 10]], "#5a4632", 3);
      D.dot(ctx, tx, ground - tall, b.kind === "rain" ? 15 : 14, b.kind === "rain" ? "#1f8a45" : "#4f9a3f");
    } else if (b.kind === "savanna") {
      D.wire(ctx, [[tx, ground], [tx, ground - tall]], "#5a4632", 2.5);
      ctx.fillStyle = "#6f8f3a";
      ctx.beginPath();
      ctx.ellipse(tx, ground - tall, 22, 7, 0, 0, Math.PI * 2);
      ctx.fill();
    } else if (b.kind === "cactus") {
      ctx.fillStyle = "#5f9a5a";
      ctx.beginPath();
      ctx.roundRect(tx - 4, ground - tall, 8, tall, 4);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(tx + 4, ground - tall * 0.7, 9, 5, 2);
      ctx.fill();
    } else if (b.kind === "shrub") {
      ctx.fillStyle = "#6f8a4a";
      ctx.beginPath();
      ctx.ellipse(tx, ground, 10, tall, 0, Math.PI, 0);
      ctx.fill();
    }
  }
}

export function BiomeLab() {
  const tl = useTl();
  const [seaT, setSeaT] = useState(10);
  const [rain, setRain] = useState(700);
  const [alt, setAlt] = useState(0);
  const [swing, setSwing] = useState(18);
  const [season, setSeason] = useState<RainSeason>("even");
  const dragging = useRef(false);

  const T = seaT - (LAPSE * alt) / 1000;
  const key = biomeAt(T, rain, season);
  const biome = BIOMES[key];
  const months = Array.from({ length: 12 }, (_, m) => {
    const phase = Math.cos((2 * Math.PI * (m - 6)) / 12); // +1 in July
    const t = T + (swing / 2) * phase;
    const share = season === "even" ? 1 : season === "summer" ? 1 + 0.8 * phase : 1 - 0.8 * phase;
    return { t, p: (rain / 12) * share };
  });
  const growing = months.filter((m) => m.t >= 5).length;
  const dry = months.filter((m) => m.t > 0 && m.p < 2 * m.t).length;
  const frost = months.filter((m) => m.t < 0).length;

  const moveTo = (p: PointerInfo) => {
    setSeaT(clamp(Math.round(P.ux(BM_FRAME, p.x) + (LAPSE * alt) / 1000), -15, 30));
    setRain(clamp(Math.round(P.uy(BM_FRAME, p.y) / 50) * 50, 0, 4500));
  };

  const draw = (ctx: CanvasRenderingContext2D, _dt: number, _t: number, view: SimView) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 480, 420);
    const cell = 5;
    for (let gx = 0; gx < BM_FRAME.w; gx += cell) {
      for (let gy = 0; gy < BM_FRAME.h; gy += cell) {
        const k = biomeAt(P.ux(BM_FRAME, BM_FRAME.x + gx + cell / 2), P.uy(BM_FRAME, BM_FRAME.y + gy + cell / 2), season);
        if (k === "none") continue;
        ctx.fillStyle = BIOMES[k].color;
        ctx.fillRect(BM_FRAME.x + gx, BM_FRAME.y + gy, cell, cell);
      }
    }
    P.axes(ctx, BM_FRAME, {
      xTicks: [-10, 0, 10, 20, 30],
      yTicks: [0, 1000, 2000, 3000, 4000],
      fmtY: (v) => fmtInt(v),
      xLabel: "mean annual temperature (°C)",
      grid: false,
    });
    D.label(ctx, "precipitation (mm per year)", 22, 26, { size: 12, color: D.COL.muted, align: "left" });
    D.label(ctx, "no such climate", 170, 110, { size: 12, color: D.COL.muted });
    const bx = P.px(BM_FRAME, clamp(T, -15, 30));
    const by = P.py(BM_FRAME, rain);
    D.dot(ctx, bx, by, 8, "#ffffff");
    D.ring(ctx, bx, by, 13, "#070b14", 3);
    D.ring(ctx, bx, by, 13, "#ffffff", 1.5);

    D.panel(ctx, 500, 10, 390, 420);
    D.label(ctx, biome.name, 695, 30, { size: 15, bold: true, color: D.COL.accent, maxW: 370 });
    drawVegetation(ctx, biome, 515, 46, 360, 120);
    // climate chart: 10 °C on the left scale equals 20 mm on the right one
    // On a scaled-down canvas (a phone) the texts are drawn larger and the three legend entries no
    // longer fit in one row: the chart is then a little lower and the legend takes two rows.
    const narrow = view.scale < 0.8;
    const cf: P.Frame = { x: 560, y: 196, w: 270, h: narrow ? 140 : 170, x0: 0, x1: 12, y0: -20, y1: 50 };
    P.axes(ctx, cf, { yTicks: [-20, 0, 20, 40], xLabel: "January → December", title: "climate chart" });
    const rainY = (mm: number) => (mm <= 100 ? mm / 2 : 50 + (mm - 100) / 20); // squeezed above 100 mm, as in Walter–Lieth charts
    months.forEach((m, i) => {
      const x0 = P.px(cf, i + 0.15);
      const x1 = P.px(cf, i + 0.85);
      const top = P.py(cf, Math.min(rainY(m.p), 50));
      ctx.fillStyle = m.t > 0 && m.p < 2 * m.t ? "rgba(246,178,107,0.55)" : "rgba(76,201,240,0.55)";
      ctx.fillRect(x0, top, x1 - x0, P.py(cf, 0) - top);
    });
    P.line(ctx, cf, months.map((m, i) => [i + 0.5, m.t]), D.COL.warm, 2.5);
    P.hline(ctx, cf, 0, "rgba(143,160,179,0.6)");
    D.label(ctx, "°C", 548, 184, { size: 12, color: D.COL.warm, align: "right" });
    D.label(ctx, "mm", 836, 184, { size: 12, color: D.COL.s1, align: "left" });
    for (const mm of [0, 40, 80]) D.label(ctx, String(mm), 836, P.py(cf, mm / 2), { size: 12, color: D.COL.s1, align: "left", mono: true });
    const rainKey: [string, string] = ["rgba(76,201,240,0.8)", "rain"];
    const dryKey: [string, string] = ["rgba(246,178,107,0.9)", "dry month"];
    const tempKey: [string, string] = [D.COL.warm, "temperature"];
    if (narrow) {
      P.legend(ctx, 515, 392, [rainKey, dryKey], 14, 2);
      P.legend(ctx, 515, 416, [tempKey], 14, 2);
    } else {
      P.legend(ctx, 515, 418, [rainKey, dryKey, tempKey], 10);
    }
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onPointerDown={(p) => {
          const near = Math.hypot(p.x - P.px(BM_FRAME, clamp(T, -15, 30)), p.y - P.py(BM_FRAME, rain)) < hitRadius(p, 18);
          const inside = p.x >= BM_FRAME.x && p.x <= BM_FRAME.x + BM_FRAME.w && p.y >= BM_FRAME.y && p.y <= BM_FRAME.y + BM_FRAME.h;
          if (near || inside) {
            dragging.current = true;
            if (!near) moveTo(p);
          }
        }}
        onPointerMove={(p) => {
          if (dragging.current) moveTo(p);
        }}
        onPointerUp={() => (dragging.current = false)}
        label="A diagram of the world's biomes by mean annual temperature and precipitation with a movable point, the vegetation of the biome under the point, and a climate chart with dry months marked"
      />
      <Controls>
        <Slider label="Temperature at sea level" min={-15} max={30} step={1} value={seaT} onChange={setSeaT} fmt={(v) => `${v} °C`} />
        <Slider label="Precipitation" min={0} max={4500} step={50} value={rain} onChange={setRain} fmt={(v) => `${fmtInt(v)} mm`} />
        <Slider label="Altitude" min={0} max={4000} step={100} value={alt} onChange={setAlt} fmt={(v) => `${fmtInt(v)} m`} />
        <Slider label="Summer–winter difference" min={0} max={40} step={1} value={swing} onChange={setSwing} fmt={(v) => `${v} °C`} />
        <Segmented
          label="Rain falls"
          options={[
            { value: "even", label: "all year" },
            { value: "summer", label: "in summer" },
            { value: "winter", label: "in winter" },
          ]}
          value={season}
          onChange={setSeason}
        />
      </Controls>
      <Readouts>
        <Readout label="Biome" value={biome.name} tone="good" />
        <Readout label="Temperature at this altitude" value={`${T.toFixed(1)} °C`} />
        <Readout label="Months of growing season (5 °C or more)" value={String(growing)} />
        <Readout label="Dry months" value={String(dry)} tone={dry >= 4 ? "amber" : undefined} />
        <Readout label="Months below freezing" value={String(frost)} />
        <Readout label="Warmest · coldest month" value={`${(T + swing / 2).toFixed(1)} · ${(T - swing / 2).toFixed(1)} °C`} />
      </Readouts>
      <p className="lab-note" style={{ margin: "10px 0 0", fontSize: "0.85rem", color: "var(--muted)" }}>
        {tl("Seasons are drawn for the northern hemisphere: July is the warmest month.")}
      </p>
    </>
  );
}

/* =====================================================================
 * Lab 2.3 — Succession on a plot of 400 cells. Each cell holds one stage
 * and moves on to the next with a fixed yearly probability (a Markov model
 * of succession, after Horn); fires arrive at random with a chosen average
 * interval and reset a strip of the plot to bare soil. The run is drawn
 * from a seeded generator, so the same seed replays the same history.
 * ===================================================================== */

const STAGES = [
  { name: "bare rock", color: "#7b8794" },
  { name: "lichens and mosses", color: "#9fb8a0" },
  { name: "bare soil", color: "#6b5238" },
  { name: "herbs and grasses", color: "#c9c24a" },
  { name: "shrubs", color: "#8aa83a" },
  { name: "pioneer trees", color: "#4f9a3f" },
  { name: "late forest", color: "#1f6a3a" },
];
/** Yearly probability of moving on from each stage. Rock must first be colonised and grow a soil. */
const ADVANCE = [0.1, 0.02, 0.6, 0.1, 0.05, 0.0125, 0];
const NEXT = [1, 3, 3, 4, 5, 6, 6];
const SU_COLS = 40;
const SU_ROWS = 10;
const SU_CELLS = SU_COLS * SU_ROWS;
const SU_YEARS = 300;
const FIRE_EVERY = [0, 200, 100, 50, 25, 10, 5];

interface SuccessionRun {
  /** Stage of every cell, year by year. */
  snaps: Uint8Array[];
  /** Cells per stage, year by year. */
  counts: number[][];
  fires: number[];
}

function successionRun(seed: number, start: "rock" | "fire", fireEvery: number): SuccessionRun {
  const rand = rng(seed * 7919 + 13);
  let cells = new Uint8Array(SU_CELLS).fill(start === "rock" ? 0 : 2);
  const snaps: Uint8Array[] = [];
  const counts: number[][] = [];
  const fires: number[] = [];
  for (let y = 0; y <= SU_YEARS; y++) {
    snaps.push(cells);
    const c = Array<number>(STAGES.length).fill(0);
    for (let i = 0; i < SU_CELLS; i++) c[cells[i]]++;
    counts.push(c);
    const next = new Uint8Array(cells);
    for (let i = 0; i < SU_CELLS; i++) if (rand() < ADVANCE[cells[i]]) next[i] = NEXT[cells[i]];
    if (fireEvery > 0 && y > 0 && rand() < 1 / fireEvery) {
      fires.push(y);
      const width = Math.round(SU_COLS * (0.3 + 0.7 * rand()));
      const from = Math.floor(rand() * (SU_COLS - width + 1));
      for (let i = 0; i < SU_CELLS; i++) {
        const col = i % SU_COLS;
        if (col >= from && col < from + width && next[i] >= 3) next[i] = 2; // what burns leaves its soil behind
      }
    }
    cells = next;
  }
  return { snaps, counts, fires };
}

const SU_FRAME: P.Frame = { x: 70, y: 250, w: 800, h: 130, x0: 0, x1: SU_YEARS, y0: 0, y1: 1 };

export function SuccessionLab() {
  const tl = useTl();
  const [seed, setSeed] = useState(1);
  const [start, setStart] = useState<"rock" | "fire">("fire");
  const [fireIdx, setFireIdx] = useState(0);
  const [year, setYear] = useState(60);
  const [playing, setPlaying] = useState(false);

  const run = successionRun(seed, start, FIRE_EVERY[fireIdx]);
  const counts = run.counts[year];
  const lead = counts.indexOf(Math.max(...counts));
  const firesSoFar = run.fires.filter((f) => f <= year).length;
  let lateMean = 0;
  for (let y = 150; y <= SU_YEARS; y++) lateMean += run.counts[y][6] / SU_CELLS;
  lateMean /= SU_YEARS - 149;
  const present = counts.filter((c) => c / SU_CELLS >= 0.05).length;

  useAutoStep(playing, 60, () => {
    if (year >= SU_YEARS) setPlaying(false);
    else setYear(Math.min(SU_YEARS, year + 2));
  });

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 880, 420);
    D.label(ctx, `${tl("the plot in year")} ${year}`, 450, 28, { size: 13, bold: true });
    const snap = run.snaps[year];
    const cw = 800 / SU_COLS;
    const ch = 150 / SU_ROWS;
    for (let i = 0; i < SU_CELLS; i++) {
      ctx.fillStyle = STAGES[snap[i]].color;
      ctx.fillRect(70 + (i % SU_COLS) * cw, 44 + Math.floor(i / SU_COLS) * ch, cw - 1, ch - 1);
    }
    P.axes(ctx, SU_FRAME, { xTicks: [0, 50, 100, 150, 200, 250, 300], yTicks: [0, 0.5, 1], fmtY: (v) => `${v * 100} %`, xLabel: "years", title: "share of the plot in each stage", grid: false });
    // stacked shares, drawn as one column per year
    const colW = SU_FRAME.w / SU_YEARS;
    for (let y = 0; y < SU_YEARS; y++) {
      let acc = 0;
      for (let s = 0; s < STAGES.length; s++) {
        const share = run.counts[y][s] / SU_CELLS;
        if (share <= 0) continue;
        ctx.fillStyle = STAGES[s].color;
        ctx.fillRect(SU_FRAME.x + y * colW, P.py(SU_FRAME, acc + share), colW + 0.6, share * SU_FRAME.h);
        acc += share;
      }
    }
    for (const f of run.fires) D.poly(ctx, [[P.px(SU_FRAME, f) - 4, SU_FRAME.y - 9], [P.px(SU_FRAME, f) + 4, SU_FRAME.y - 9], [P.px(SU_FRAME, f), SU_FRAME.y - 1]], D.COL.bad);
    P.vline(ctx, SU_FRAME, year, "#ffffff");
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A plot of four hundred cells coloured by successional stage in the chosen year, and a chart of the share of each stage over three hundred years with the fires marked"
      />
      <div className="lab-key" style={{ display: "flex", flexWrap: "wrap", gap: "4px 14px", margin: "0 0 12px", fontSize: "0.85rem", color: "var(--muted)" }}>
        {STAGES.map((s) => (
          <span key={s.name} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span aria-hidden="true" style={{ width: 12, height: 12, borderRadius: 3, background: s.color, display: "inline-block" }} />
            {tl(s.name)}
          </span>
        ))}
        <span>▼ {tl("fire")}</span>
      </div>
      <Controls>
        <Segmented
          label="Starting point"
          options={[
            { value: "fire", label: "after a fire (soil remains)" },
            { value: "rock", label: "bare rock" },
          ]}
          value={start}
          onChange={setStart}
        />
        <PickSlider label="A fire about every" values={FIRE_EVERY} index={fireIdx} onChange={setFireIdx} fmt={(v) => (v === 0 ? tl("never") : `${v} ${tl("years")}`)} />
        <Slider label="Year shown" min={0} max={SU_YEARS} step={1} value={year} onChange={setYear} />
        <Actions
          actions={[
            { label: playing ? "⏸ Pause" : "▶ Play", onClick: () => { if (!playing && year >= SU_YEARS) setYear(0); setPlaying(!playing); }, active: playing },
            { label: "New run", onClick: () => setSeed(seed + 1) },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Year" value={String(year)} />
        <Readout label="Most widespread stage" value={STAGES[lead].name} tone="good" />
        <Readout label="Late forest now" value={`${Math.round((counts[6] / SU_CELLS) * 100)} %`} />
        <Readout label="Fires so far" value={String(firesSoFar)} tone={firesSoFar ? "warn" : undefined} />
        <Readout label="Stages covering 5 % or more" value={String(present)} />
        <Readout label="Late forest, mean of years 150–300" value={`${Math.round(lateMean * 100)} %`} tone="amber" />
        <Readout label="Run number" value={String(seed)} />
      </Readouts>
    </>
  );
}

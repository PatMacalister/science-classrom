"use client";

import { useRef, useState } from "react";
import SimCanvas, { type PointerInfo, type SimView } from "@/shared/SimCanvas";
import { TouchHint, useTightTouch } from "@/nimbus/components/labs/touch";
import { Controls, Readout, Readouts, Segmented, Slider, useTl } from "@/nimbus/components/controls";
import { clamp } from "@/nimbus/lib/sim/helpers";
import * as D from "@/nimbus/lib/sim/draw";

const SIGMA = 5.67e-8;
const S0 = 1361;
const K0 = 273.15;

/* =====================================================================
 * Lab 6.1 — A one-layer planet: albedo, greenhouse strength and sunlight
 * set the equilibrium; a 100 m ocean mixed layer sets how fast it gets
 * there. Energy flows drawn to scale.
 * ===================================================================== */

const PLANET_PRESETS: Record<string, { albedo: number; eps: number; sun: number }> = {
  earth: { albedo: 0.3, eps: 0.78, sun: 1 },
  bare: { albedo: 0.3, eps: 0, sun: 1 },
  ice: { albedo: 0.6, eps: 0.78, sun: 1 },
  more: { albedo: 0.3, eps: 0.8, sun: 1 },
};
const HEAT_CAP = 4.2e8; // J per m² per K: about 100 m of ocean
const YEAR = 3.156e7;

export function OneLayerPlanetLab() {
  const tl = useTl();
  const [albedo, setAlbedo] = useState(0.3);
  const [eps, setEps] = useState(0.78);
  const [sun, setSun] = useState(1);
  const [preset, setPreset] = useState("earth");
  const sim = useRef({ Ts: 288.6, years: 0, hist: [288.6] as number[] });
  const [shown, setShown] = useState({ Ts: 288.6, years: 0 });

  const absorbed = (S0 * sun * (1 - albedo)) / 4;
  const Te = Math.pow(absorbed / SIGMA, 0.25);
  const TsEq = Te * Math.pow(2 / (2 - eps), 0.25);

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    const s = sim.current;
    // integrate: one real second is about two years
    const steps = 20;
    for (let k = 0; k < steps; k++) {
      const olr = SIGMA * s.Ts ** 4 * (1 - eps / 2);
      s.Ts += (((absorbed - olr) * dt * 2 * YEAR) / steps) / HEAT_CAP;
    }
    s.years += dt * 2;
    if (Math.floor(s.years) !== Math.floor(s.years - dt * 2)) {
      s.hist.push(s.Ts);
      if (s.hist.length > 80) s.hist.shift();
      setShown({ Ts: s.Ts, years: s.years });
    }
    const Ts = s.Ts;
    const surfUp = SIGMA * Ts ** 4;
    const Ta = Ts / Math.pow(2, 0.25);
    const atmEach = eps * SIGMA * Ta ** 4;
    const olr = (1 - eps) * surfUp + atmEach;
    const reflected = (S0 * sun) / 4 - absorbed;

    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 520, 420, "#060a14");
    // ground, atmosphere layer
    ctx.fillStyle = albedo > 0.5 ? "#dfe8f2" : "#2e5a3a";
    ctx.fillRect(11, 360, 518, 69);
    ctx.fillStyle = `rgba(120,160,220,${0.08 + 0.3 * eps})`;
    ctx.fillRect(11, 170, 518, 70);
    D.label(ctx, `${tl("atmosphere layer")}, ε = ${eps.toFixed(2)}`, 270, 205, { size: 11, color: D.COL.text, maxW: 400 });
    D.label(ctx, `${tl("surface")} ${(Ts - K0).toFixed(1)} °C`, 270, 400, { size: 13, bold: true, color: albedo > 0.5 ? "#1b2330" : D.COL.text });
    const W = (f: number) => clamp(f / 25, 1, 18);
    // sunlight in and reflected
    D.arrow(ctx, 70, 30, 70, 352, D.COL.sun, W((S0 * sun) / 4), 12);
    D.label(ctx, `${tl("sunlight")} ${((S0 * sun) / 4).toFixed(0)}`, 82, 50, { size: 10, color: D.COL.sun, align: "left" });
    D.arrow(ctx, 150, 352, 195, 30, "rgba(255,240,200,0.6)", W(reflected), 10);
    D.label(ctx, `${tl("reflected")} ${reflected.toFixed(0)}`, 202, 80, { size: 10, color: "rgba(255,240,200,0.9)", align: "left" });
    // surface infrared up, part absorbed by the layer
    D.arrow(ctx, 260, 355, 260, 245, D.COL.warm, W(surfUp), 12);
    D.label(ctx, `${tl("surface infrared")} ${surfUp.toFixed(0)}`, 272, 330, { size: 10, color: D.COL.warm, align: "left" });
    if (eps < 0.999) D.arrow(ctx, 330, 165, 330, 30, "rgba(242,109,109,0.6)", W((1 - eps) * surfUp), 10);
    // layer emits up and down
    D.arrow(ctx, 410, 245, 410, 352, "rgba(246,178,107,0.9)", W(atmEach), 11);
    D.label(ctx, `${tl("back radiation")} ${atmEach.toFixed(0)}`, 420, 300, { size: 10, color: D.COL.amber, align: "left", maxW: 105 });
    D.arrow(ctx, 450, 165, 450, 30, "rgba(246,178,107,0.9)", W(atmEach), 11);
    D.label(ctx, `${tl("to space")} ${olr.toFixed(0)}`, 400, 22, { size: 10, color: D.COL.text, align: "left" });
    D.label(ctx, "W/m²", 520, 420, { size: 9, color: D.COL.muted, align: "right" });

    /* ---- temperature history ---- */
    D.panel(ctx, 540, 10, 350, 420);
    D.label(ctx, "surface temperature, year by year", 715, 26, { size: 11, color: D.COL.muted, maxW: 330 });
    const gx = 590;
    const gw = 280;
    const gy = 50;
    const gh = 220;
    const Y = (k: number) => gy + gh - ((k - 200) / 120) * gh;
    D.axes(ctx, gx, gy, gw, gh, "years");
    for (const c of [-60, -30, 0, 30]) {
      D.dashed(ctx, [[gx, Y(c + K0)], [gx + gw, Y(c + K0)]], "rgba(143,160,179,0.15)", 1, [2, 4]);
      D.label(ctx, `${c} °C`, gx - 6, Y(c + K0), { size: 9, color: D.COL.muted, align: "right", mono: true });
    }
    D.dashed(ctx, [[gx, Y(TsEq)], [gx + gw, Y(TsEq)]], "rgba(71,194,107,0.7)", 1.2);
    D.label(ctx, "equilibrium", gx + gw - 2, Y(TsEq) - 8, { size: 9, color: D.COL.good, align: "right" });
    D.curve(ctx, s.hist.map((k, i) => [gx + (i / 80) * gw, Y(k)]), D.COL.accent, 2.2);
    D.meter(ctx, 560, 310, 150, "radiating temp. Tₑ", `${(Te - K0).toFixed(1)} °C`, D.COL.sky);
    D.meter(ctx, 720, 310, 150, "surface Tₛ", `${(Ts - K0).toFixed(1)} °C`, D.COL.accent);
    const imb = absorbed - olr;
    D.meter(ctx, 560, 360, 310, "energy imbalance (in − out)", `${imb >= 0 ? "+" : ""}${imb.toFixed(2)} W/m²`, Math.abs(imb) < 0.1 ? D.COL.good : imb > 0 ? D.COL.warm : D.COL.cold);
  };

  const apply = (p: string) => {
    setPreset(p);
    const v = PLANET_PRESETS[p];
    setAlbedo(v.albedo);
    setEps(v.eps);
    setSun(v.sun);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A planet with one atmospheric layer showing sunlight absorbed and reflected, infrared from the surface and atmosphere, and the surface temperature approaching equilibrium"
      />
      <Controls>
        <Segmented
          label="Planet"
          options={[
            { value: "earth", label: "Earth today" },
            { value: "bare", label: "no greenhouse" },
            { value: "ice", label: "ice-covered" },
            { value: "more", label: "a little more greenhouse" },
          ]}
          value={preset}
          onChange={apply}
        />
        <Slider label="Albedo" min={0.05} max={0.8} step={0.01} value={albedo} onChange={(v) => { setAlbedo(v); setPreset(""); }} fmt={(v) => v.toFixed(2)} />
        <Slider label="Greenhouse strength ε" min={0} max={1} step={0.01} value={eps} onChange={(v) => { setEps(v); setPreset(""); }} fmt={(v) => v.toFixed(2)} />
        <Slider label="Sunlight" min={0.8} max={1.2} step={0.01} value={sun} onChange={(v) => { setSun(v); setPreset(""); }} fmt={(v) => `${Math.round(v * 100)} %`} />
      </Controls>
      <Readouts>
        <Readout label="Absorbed sunlight" value={`${absorbed.toFixed(1)} W/m²`} />
        <Readout label="Radiating temperature Tₑ" value={`${(Te - K0).toFixed(1)} °C`} />
        <Readout label="Equilibrium surface temperature" value={`${(TsEq - K0).toFixed(1)} °C`} tone="amber" />
        <Readout label="Surface now" value={`${(shown.Ts - K0).toFixed(1)} °C`} tone="good" />
        <Readout label="Greenhouse warming" value={`${(TsEq - Te).toFixed(1)} °C`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.2 — Place a town: rules distilled from real climate data turn
 * latitude, distance from the sea, prevailing wind, height and the coastal
 * current into a climate graph and a Köppen group.
 * ===================================================================== */

interface Town {
  lat: number;
  dist: number;
  wind: "onshore" | "offshore";
  alt: number;
  current: "warm" | "none" | "cold";
}

const TOWN_PRESETS: Record<string, Town> = {
  brest: { lat: 48.4, dist: 0, wind: "onshore", alt: 0, current: "warm" },
  berlin: { lat: 52.5, dist: 400, wind: "onshore", alt: 50, current: "none" },
  yakutsk: { lat: 62, dist: 2500, wind: "offshore", alt: 100, current: "none" },
  lima: { lat: -12, dist: 0, wind: "onshore", alt: 100, current: "cold" },
  singapore: { lat: 1.3, dist: 0, wind: "onshore", alt: 0, current: "none" },
};

const PRECIP_TABLE: Array<[number, number]> = [
  [0, 2200], [8, 1900], [15, 900], [22, 250], [30, 300], [38, 650], [45, 800], [55, 800], [65, 500], [70, 350],
];
function basePrecip(a: number): number {
  for (let i = 1; i < PRECIP_TABLE.length; i++) {
    const [l0, p0] = PRECIP_TABLE[i - 1];
    const [l1, p1] = PRECIP_TABLE[i];
    if (a <= l1) return p0 + ((a - l0) / (l1 - l0)) * (p1 - p0);
  }
  return 350;
}

function climateOf(t: Town) {
  const a = Math.abs(t.lat);
  const south = t.lat < 0;
  const cos = Math.cos((a * Math.PI) / 180);
  const c = Math.min(1, (t.dist / 1500) * (t.wind === "onshore" ? 0.6 : 1) + (t.wind === "offshore" ? 0.25 : 0));
  const coastal = t.dist < 400;
  let mean = -9 + 37 * Math.pow(cos, 1.5) - 10 * c * c * (a > 30 ? 1 : 0.2) - (6.5 * t.alt) / 1000;
  if (coastal && t.current === "warm") mean += 1;
  if (coastal && t.current === "cold") mean -= 6;
  let amp = (0.5 + 0.09 * a) * (1 + 4 * c);
  if (coastal && t.current !== "none") amp *= 0.8;
  const peak = (south ? 0.2 : 6.2) + 0.6 * (1 - c); // month index of the warmest month (0 = January)
  const temps = Array.from({ length: 12 }, (_, m) => mean + amp * Math.cos((2 * Math.PI * (m - peak)) / 12));

  let P = basePrecip(a);
  const reach = Math.min(t.dist / 2000, 1);
  P *= t.wind === "onshore" ? 1.2 - 0.5 * reach : 0.8 - 0.4 * reach;
  if (coastal && t.current === "cold" && a < 40) P *= 0.03;
  if (coastal && t.current === "warm") P *= 1.15;
  P *= 1 + (0.3 * t.alt) / 1000;
  const summer = south ? 0.5 : 6.5;
  const winter = south ? 6 : 0;
  const w = Array.from({ length: 12 }, (_, m) => {
    if (a < 20) return Math.max(0.1, 1 + 1.4 * Math.cos((2 * Math.PI * (m - summer)) / 12));
    if (a >= 28 && a <= 42 && t.wind === "onshore" && t.dist < 800) return Math.max(0.05, 1 + 0.95 * Math.cos((2 * Math.PI * (m - winter)) / 12));
    if (c > 0.5) return 1 + 0.6 * Math.cos((2 * Math.PI * (m - summer)) / 12);
    return 1 + 0.2 * Math.cos((2 * Math.PI * (m - (south ? 4.5 : 10.5))) / 12);
  });
  const wSum = w.reduce((x, y) => x + y, 0);
  const rain = w.map((x) => (P * x) / wSum);

  const tMin = Math.min(...temps);
  const tMax = Math.max(...temps);
  const summerIdx = south ? [9, 10, 11, 0, 1, 2] : [3, 4, 5, 6, 7, 8];
  const summerShare = summerIdx.reduce((s, i) => s + rain[i], 0) / P;
  const pth = 20 * mean + (summerShare >= 0.7 ? 280 : summerShare <= 0.3 ? 0 : 140);
  let group: string;
  if (P < pth) group = P < pth / 2 ? "BW — desert" : "BS — steppe";
  else if (tMax < 10) group = "E — polar";
  else if (tMin >= 18) group = "A — tropical";
  else if (tMin > -3) group = "C — temperate";
  else group = "D — continental";
  return { temps, rain, mean, range: tMax - tMin, P, group };
}

const MONTHS = ["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"];

export function ClimateGraphLab() {
  const tl = useTl();
  const [town, setTown] = useState<Town>(TOWN_PRESETS.berlin);
  const [preset, setPreset] = useState("berlin");
  const cl = climateOf(town);
  const set = (patch: Partial<Town>) => {
    setTown({ ...town, ...patch });
    setPreset("");
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);

    /* ---- the climate graph ---- */
    D.panel(ctx, 10, 10, 560, 420);
    D.label(ctx, "climate graph", 290, 26, { size: 12, bold: true, color: D.COL.accent });
    const gx = 70;
    const gw = 440;
    const gy = 50;
    const gh = 320;
    const colW = gw / 12;
    // Walter–Lieth convention: 10 °C on the left matches 20 mm on the right
    const TY = (c: number) => gy + gh - ((c + 40) / 90) * gh;
    const PY = (mm: number) => TY(mm / 2);
    D.axes(ctx, gx, gy, gw, gh);
    for (const c of [-40, -20, 0, 20, 40]) {
      D.dashed(ctx, [[gx, TY(c)], [gx + gw, TY(c)]], "rgba(143,160,179,0.14)", 1, [2, 4]);
      D.label(ctx, `${c}`, gx - 6, TY(c), { size: 9, color: D.COL.warm, align: "right", mono: true });
      if (c >= 0) D.label(ctx, `${c * 2}`, gx + gw + 6, TY(c), { size: 9, color: D.COL.rain, align: "left", mono: true });
    }
    D.label(ctx, "°C", gx - 6, gy - 10, { size: 9, color: D.COL.warm, align: "right" });
    D.label(ctx, "mm", gx + gw + 6, gy - 10, { size: 9, color: D.COL.rain, align: "left" });
    cl.rain.forEach((mm, m) => {
      const top = Math.max(gy, PY(Math.min(mm, 200)));
      ctx.fillStyle = "rgba(124,196,255,0.55)";
      ctx.fillRect(gx + m * colW + 5, top, colW - 10, TY(0) - top);
      if (mm > 200) D.label(ctx, `${Math.round(mm)}`, gx + m * colW + colW / 2, gy + 8, { size: 8, color: D.COL.rain, mono: true });
    });
    D.wire(ctx, [[gx, TY(0)], [gx + gw, TY(0)]], "rgba(221,230,240,0.45)", 1);
    D.curve(ctx, cl.temps.map((c, m) => [gx + m * colW + colW / 2, TY(c)]), D.COL.warm, 2.6);
    cl.temps.forEach((c, m) => D.dot(ctx, gx + m * colW + colW / 2, TY(c), 3, D.COL.warm));
    MONTHS.forEach((mo, m) => D.label(ctx, mo, gx + m * colW + colW / 2, gy + gh + 10, { size: 10, color: D.COL.muted }));
    D.label(ctx, `${tl("mean")} ${cl.mean.toFixed(1)} °C · ${tl("annual range")} ${cl.range.toFixed(1)} °C · ${Math.round(cl.P)} mm`, 290, 404, { size: 11, color: D.COL.text, maxW: 520 });

    /* ---- the imaginary continent ---- */
    D.panel(ctx, 580, 10, 310, 420);
    D.label(ctx, "where the town is", 735, 26, { size: 12, bold: true, color: D.COL.accent });
    const mx = 620;
    const mw = 240;
    const LY = (lat: number) => 225 - lat * 2.6;
    ctx.fillStyle = "#1f4f7a";
    ctx.fillRect(590, 40, 290, 370);
    ctx.fillStyle = "#4b5a3a";
    ctx.fillRect(mx, 44, mw + 16, 362);
    D.dashed(ctx, [[590, LY(0)], [880, LY(0)]], "rgba(253,224,71,0.5)", 1);
    D.label(ctx, "equator", 876, LY(0) - 8, { size: 9, color: D.COL.accent, align: "right" });
    // coastal current along the west coast
    if (town.current !== "none") {
      const col = town.current === "warm" ? D.COL.warm : D.COL.cold;
      D.arrow(ctx, mx - 14, LY(town.lat) + (town.lat >= 0 ? 40 : -40), mx - 14, LY(town.lat) - (town.lat >= 0 ? 40 : -40), col, 3, 8);
      D.label(ctx, town.current === "warm" ? "warm current" : "cold current", mx - 22, LY(town.lat) + 54, { size: 9, color: col, align: "left" });
    }
    const tx = mx + (town.dist / 2500) * mw;
    const ty = LY(town.lat);
    // prevailing wind
    const dir = town.wind === "onshore" ? 1 : -1;
    D.arrow(ctx, tx - 40 * dir, ty - 22, tx + 4 * dir, ty - 22, D.COL.text, 2, 7);
    D.label(ctx, "wind", tx - 18 * dir, ty - 32, { size: 9, color: D.COL.text });
    D.dot(ctx, tx, ty, 6, D.COL.accent);
    D.ring(ctx, tx, ty, 9, "#2a2203", 1.5);
    D.label(ctx, `${Math.abs(town.lat).toFixed(1)}° ${town.lat >= 0 ? tl("N") : tl("S")}, ${town.dist} km ${tl("inland")}`, 735, 396, { size: 10, color: D.COL.text, maxW: 290 });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="A climate graph of monthly temperature and precipitation for a town placed by latitude, distance from the sea, prevailing wind, height and coastal current, with its Köppen climate group"
      />
      <Controls>
        <Segmented
          label="Like"
          options={[
            { value: "brest", label: "Brest" },
            { value: "berlin", label: "Berlin" },
            { value: "yakutsk", label: "Yakutsk" },
            { value: "lima", label: "Lima" },
            { value: "singapore", label: "Singapore" },
          ]}
          value={preset}
          onChange={(p) => {
            setPreset(p);
            setTown(TOWN_PRESETS[p]);
          }}
        />
        <Slider label="Latitude" min={-70} max={70} step={0.5} value={town.lat} onChange={(v) => set({ lat: v })} fmt={(v) => `${Math.abs(v).toFixed(1)}° ${tl(v >= 0 ? "N" : "S")}`} />
        <Slider label="Distance from the west coast" min={0} max={2500} step={50} value={town.dist} onChange={(v) => set({ dist: v })} fmt={(v) => `${v} km`} />
        <Slider label="Height above sea level" min={0} max={3000} step={50} value={town.alt} onChange={(v) => set({ alt: v })} fmt={(v) => `${v} m`} />
        <Segmented
          label="Prevailing wind"
          options={[
            { value: "onshore", label: "from the sea" },
            { value: "offshore", label: "from the land" },
          ]}
          value={town.wind}
          onChange={(v) => set({ wind: v })}
        />
        <Segmented
          label="Coastal current"
          options={[
            { value: "warm", label: "warm" },
            { value: "none", label: "none" },
            { value: "cold", label: "cold" },
          ]}
          value={town.current}
          onChange={(v) => set({ current: v })}
        />
      </Controls>
      <Readouts>
        <Readout label="Annual mean" value={`${cl.mean.toFixed(1)} °C`} />
        <Readout label="Coldest / warmest month" value={`${Math.min(...cl.temps).toFixed(1)} / ${Math.max(...cl.temps).toFixed(1)} °C`} />
        <Readout label="Annual range" value={`${cl.range.toFixed(1)} °C`} tone="amber" />
        <Readout label="Precipitation" value={`${Math.round(cl.P)} ${tl("mm/year")}`} />
        <Readout label="Köppen group" value={cl.group} tone="good" />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.3 — From emissions to warming: an emissions path, a one-box carbon
 * model, logarithmic CO₂ forcing and warming proportional to cumulative
 * emissions (with its likely range).
 * ===================================================================== */

const HIST: Array<[number, number, number, number]> = [
  // year, emissions (Gt CO₂, fossil + land use), CO₂ (ppm), warming since 1850–1900 (°C, smoothed)
  [2000, 32, 369, 0.82],
  [2005, 36, 379, 0.9],
  [2010, 38, 389, 0.98],
  [2015, 40, 400, 1.1],
  [2020, 40, 413, 1.2],
  [2024, 41.5, 423, 1.3],
];
const E0 = 41.5;
const C0 = 423;
const T0 = 1.3;
const TCRE = [0.27, 0.45, 0.63]; // °C per 1000 Gt CO₂: likely low, best, likely high

function emissionsPath(peakYear: number, zeroYear: number, growth: number): number[] {
  const out: number[] = [];
  let peakE = E0;
  for (let y = 2025; y <= 2100; y++) {
    if (y <= peakYear) {
      peakE = E0 * Math.pow(1 + growth / 100, y - 2024);
      out.push(peakE);
    } else if (zeroYear > 2100) out.push(peakE);
    else out.push(Math.max(0, peakE * (1 - (y - peakYear) / Math.max(1, zeroYear - peakYear))));
  }
  return out;
}

export function EmissionsLab() {
  const tl = useTl();
  const [peakYear, setPeakYear] = useState(2025);
  const [zeroYear, setZeroYear] = useState(2101);
  const [growth, setGrowth] = useState(0);
  const [preset, setPreset] = useState("flat");

  const E = emissionsPath(peakYear, zeroYear, growth);
  const conc: number[] = [];
  const temp: number[][] = [[], [], []];
  let C = C0;
  let cum = 0;
  E.forEach((e) => {
    C += e / 7.8 - 0.0175 * (C - 280);
    cum += e;
    conc.push(C);
    TCRE.forEach((k, i) => temp[i].push(T0 + (k * cum) / 1000));
  });
  const yearOf = (i: number) => 2025 + i;
  const cross = (lvl: number) => {
    const i = temp[1].findIndex((t) => t >= lvl);
    return i < 0 ? "not by 2100" : String(yearOf(i));
  };
  const F2100 = 5.35 * Math.log(conc[conc.length - 1] / 280);

  const draw = (ctx: CanvasRenderingContext2D) => {
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    const gx = 80;
    const gw = 520;
    const X = (y: number) => gx + ((y - 2000) / 100) * gw;
    const panels: Array<{ y0: number; title: string; min: number; max: number; unit: string }> = [
      { y0: 14, title: "CO₂ emissions (billion tonnes a year)", min: 0, max: 100, unit: "Gt" },
      { y0: 154, title: "CO₂ in the air (ppm)", min: 350, max: 750, unit: "ppm" },
      { y0: 294, title: "warming since 1850–1900 (°C)", min: 0, max: 4, unit: "°C" },
    ];
    panels.forEach((pn, k) => {
      D.panel(ctx, 10, pn.y0, 620, 132);
      D.label(ctx, pn.title, 20, pn.y0 + 14, { size: 11, color: D.COL.muted, align: "left", maxW: 600 });
      const top = pn.y0 + 26;
      const h = 92;
      const Y = (v: number) => top + h - ((v - pn.min) / (pn.max - pn.min)) * h;
      D.axes(ctx, gx, top, gw, h);
      for (const v of [pn.min, (pn.min + pn.max) / 2, pn.max]) D.label(ctx, `${v}`, gx - 6, Y(v), { size: 9, color: D.COL.muted, align: "right", mono: true });
      if (k === 2) {
        for (const lvl of [1.5, 2]) {
          D.dashed(ctx, [[gx, Y(lvl)], [gx + gw, Y(lvl)]], "rgba(242,109,109,0.4)", 1, [3, 4]);
          D.label(ctx, `${lvl} °C`, gx + gw + 4, Y(lvl), { size: 9, color: D.COL.bad, align: "left" });
        }
        // likely range band
        const band: Array<[number, number]> = [
          ...temp[2].map((t, i) => [X(yearOf(i)), Y(t)] as [number, number]),
          ...temp[0].map((t, i) => [X(yearOf(i)), Y(t)] as [number, number]).reverse(),
        ];
        D.poly(ctx, band, "rgba(253,224,71,0.18)");
      }
      for (const y of [2000, 2025, 2050, 2075, 2100]) if (k === 2) D.label(ctx, `${y}`, X(y), top + h + 9, { size: 9, color: D.COL.muted, mono: true });
      const hist = HIST.map((r) => [X(r[0]), Y(r[k + 1])] as [number, number]);
      D.curve(ctx, hist, "rgba(221,230,240,0.6)", 2);
      const series = k === 0 ? E : k === 1 ? conc : temp[1];
      D.curve(ctx, [[X(2024), Y(HIST[5][k + 1])], ...series.map((v, i) => [X(yearOf(i)), Y(v)] as [number, number])], D.COL.accent, 2.4);
      D.wire(ctx, [[X(2024.5), top], [X(2024.5), top + h]], "rgba(143,160,179,0.35)", 1);
    });
    D.label(ctx, "measured", X(2012), 40, { size: 9, color: D.COL.muted });
    D.label(ctx, "your path", X(2060), 40, { size: 9, color: D.COL.accent });

    /* ---- summary ---- */
    D.panel(ctx, 640, 14, 250, 412);
    D.label(ctx, "in 2100", 765, 32, { size: 12, bold: true, color: D.COL.accent });
    D.meter(ctx, 655, 48, 220, "emissions", `${E[E.length - 1].toFixed(0)} Gt/${tl("yr")}`, D.COL.accent);
    D.meter(ctx, 655, 98, 220, "CO₂ concentration", `${conc[conc.length - 1].toFixed(0)} ppm`, D.COL.sky);
    D.meter(ctx, 655, 148, 220, "CO₂ forcing", `${F2100.toFixed(2)} W/m²`, D.COL.amber);
    D.meter(ctx, 655, 198, 220, "warming (best estimate)", `${temp[1][temp[1].length - 1].toFixed(1)} °C`, D.COL.warm);
    D.meter(ctx, 655, 248, 220, "likely range", `${temp[0][temp[0].length - 1].toFixed(1)}–${temp[2][temp[2].length - 1].toFixed(1)} °C`, D.COL.warm);
    D.label(ctx, `1.5 °C ${tl("passed")}: ${tl(cross(1.5))}`, 765, 310, { size: 11, color: D.COL.text, maxW: 230 });
    D.label(ctx, `2 °C ${tl("passed")}: ${tl(cross(2))}`, 765, 330, { size: 11, color: D.COL.text, maxW: 230 });
    D.wrapText(ctx, "CO₂ only: methane, other gases and aerosols, and the slow ocean and ice responses are left out.", 655, 364, 220, 14, { size: 9, color: D.COL.muted });
  };

  const apply = (p: string) => {
    setPreset(p);
    if (p === "flat") {
      setPeakYear(2025);
      setZeroYear(2101);
      setGrowth(0);
    } else if (p === "nz2050") {
      setPeakYear(2025);
      setZeroYear(2050);
      setGrowth(0);
    } else if (p === "nz2075") {
      setPeakYear(2025);
      setZeroYear(2075);
      setGrowth(0);
    } else {
      setPeakYear(2060);
      setZeroYear(2101);
      setGrowth(1);
    }
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        label="Three linked charts from 2000 to 2100: an emissions path you choose, the resulting CO₂ concentration and the global warming with its likely range"
      />
      <Controls>
        <Segmented
          label="Path"
          options={[
            { value: "flat", label: "flat at today's level" },
            { value: "nz2050", label: "net zero by 2050" },
            { value: "nz2075", label: "net zero by 2075" },
            { value: "rising", label: "rising until 2060" },
          ]}
          value={preset}
          onChange={apply}
        />
        <Slider label="Growth until the peak" min={0} max={2} step={0.1} value={growth} onChange={(v) => { setGrowth(v); setPreset(""); }} fmt={(v) => `${v.toFixed(1)} %/${tl("yr")}`} />
        <Slider label="Peak year" min={2025} max={2070} step={1} value={peakYear} onChange={(v) => { setPeakYear(v); if (zeroYear <= v) setZeroYear(Math.min(2101, v + 5)); setPreset(""); }} fmt={(v) => String(v)} />
        <Slider label="Net zero year" min={2035} max={2101} step={1} value={zeroYear} onChange={(v) => { setZeroYear(Math.max(v, peakYear + 1)); setPreset(""); }} fmt={(v) => (v > 2100 ? tl("never") : String(v))} />
      </Controls>
      <Readouts>
        <Readout label="CO₂ in 2100" value={`${conc[conc.length - 1].toFixed(0)} ppm`} />
        <Readout label="Peak CO₂" value={`${Math.max(...conc).toFixed(0)} ppm`} />
        <Readout label="Warming in 2100" value={`${temp[1][temp[1].length - 1].toFixed(1)} °C (${temp[0][temp[0].length - 1].toFixed(1)}–${temp[2][temp[2].length - 1].toFixed(1)})`} tone="warn" />
        <Readout label="1.5 °C passed" value={cross(1.5)} />
        <Readout label="2 °C passed" value={cross(2)} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Capstone practice — score sheet: ten sample days with actual values and
 * an official forecast; persistence from the day before; your forecasts.
 * ===================================================================== */

// index 0 is the day before the challenge, for persistence
const ACT_T = [18, 19, 21, 22, 15, 14, 16, 18, 20, 17, 16];
const ACT_RAIN = [0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 0];
const OFF_T = [0, 20, 20, 21, 17, 15.5, 15, 17, 19, 18.5, 17.5];
const OFF_P = [0, 0.1, 0.2, 0.6, 0.7, 0.2, 0.2, 0.3, 0.7, 0.8, 0.3];

export function ScoreSheetLab() {
  const tl = useTl();
  const [youT, setYouT] = useState<number[]>(ACT_T.slice(0, 10)); // starts equal to persistence
  const [youP, setYouP] = useState<number[]>(ACT_RAIN.slice(0, 10).map((r) => r * 100));
  const [day, setDay] = useState(4);
  // a press on the chart can slide to the day meant: one column is narrower than a fingertip on a phone
  const scrubbing = useRef(false);
  const [tight, watchTouch] = useTightTouch(52);
  const pickDay = (p: PointerInfo, start: boolean) => {
    if (start) scrubbing.current = p.x > 60 && p.x < 580;
    if (scrubbing.current) setDay(clamp(Math.floor(((p.x - 60) / 520) * 10) + 1, 1, 10));
  };

  const days = Array.from({ length: 10 }, (_, i) => i + 1);
  const mae = (f: (d: number) => number) => days.reduce((s, d) => s + Math.abs(f(d) - ACT_T[d]), 0) / 10;
  const maeYou = mae((d) => youT[d - 1]);
  const maePers = mae((d) => ACT_T[d - 1]);
  const maeOff = mae((d) => OFF_T[d]);
  const brier = (f: (d: number) => number) => days.reduce((s, d) => s + (f(d) - ACT_RAIN[d]) ** 2, 0) / 10;
  const bsYou = brier((d) => youP[d - 1] / 100);
  const bsPers = brier((d) => ACT_RAIN[d - 1]);
  const bsOff = brier((d) => OFF_P[d]);
  const skill = 1 - maeYou / maePers;

  const draw = (ctx: CanvasRenderingContext2D, _dt: number, _t: number, view: SimView) => {
    watchTouch(view);
    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    D.panel(ctx, 10, 10, 600, 420);
    D.label(ctx, "maximum temperature: actual and three forecasts", 310, 26, { size: 11, color: D.COL.muted, maxW: 580 });
    const gx = 60;
    const gw = 520;
    const X = (d: number) => gx + ((d - 0.5) / 10) * gw;
    const Y = (c: number) => 260 - ((c - 10) / 15) * 210;
    D.axes(ctx, gx, 50, gw, 210, "day");
    for (const c of [10, 15, 20, 25]) {
      D.dashed(ctx, [[gx, Y(c)], [gx + gw, Y(c)]], "rgba(143,160,179,0.14)", 1, [2, 4]);
      D.label(ctx, `${c}`, gx - 6, Y(c), { size: 9, color: D.COL.muted, align: "right", mono: true });
    }
    ctx.fillStyle = "rgba(253,224,71,0.08)";
    ctx.fillRect(X(day) - gw / 20, 50, gw / 10, 210);
    D.curve(ctx, days.map((d) => [X(d), Y(ACT_T[d])]), D.COL.text, 2.5);
    days.forEach((d) => {
      D.dot(ctx, X(d) - 9, Y(ACT_T[d - 1]), 4, D.COL.muted);
      D.dot(ctx, X(d), Y(OFF_T[d]), 4, D.COL.sky);
      D.dot(ctx, X(d) + 9, Y(youT[d - 1]), 4.5, D.COL.accent);
      D.label(ctx, `${d}`, X(d), 270, { size: 9, color: D.COL.muted, mono: true });
    });
    D.label(ctx, "— actual", 70, 292, { size: 10, color: D.COL.text, align: "left" });
    D.label(ctx, "● persistence", 150, 292, { size: 10, color: D.COL.muted, align: "left" });
    D.label(ctx, "● official", 260, 292, { size: 10, color: D.COL.sky, align: "left" });
    D.label(ctx, "● you", 350, 292, { size: 10, color: D.COL.accent, align: "left" });
    // rain row
    D.label(ctx, "rain: probability bars, ✓ = it rained", 310, 318, { size: 10, color: D.COL.muted, maxW: 580 });
    days.forEach((d) => {
      const x = X(d);
      const bar = (p: number, dx: number, col: string) => {
        ctx.fillStyle = "#16202e";
        ctx.fillRect(x + dx - 4, 332, 8, 60);
        ctx.fillStyle = col;
        ctx.fillRect(x + dx - 4, 392 - p * 60, 8, p * 60);
      };
      bar(ACT_RAIN[d - 1], -10, D.COL.muted);
      bar(OFF_P[d], 0, D.COL.sky);
      bar(youP[d - 1] / 100, 10, D.COL.accent);
      if (ACT_RAIN[d]) D.label(ctx, "✓", x, 406, { size: 12, color: D.COL.rain, bold: true });
    });

    /* ---- scores ---- */
    D.panel(ctx, 620, 10, 270, 420);
    D.label(ctx, "scores over ten days", 755, 26, { size: 12, bold: true, color: D.COL.accent });
    D.meter(ctx, 635, 44, 240, "temperature MAE: you", `${maeYou.toFixed(2)} °C`, D.COL.accent);
    D.meter(ctx, 635, 92, 115, "persistence", `${maePers.toFixed(2)} °C`, D.COL.muted);
    D.meter(ctx, 760, 92, 115, "official", `${maeOff.toFixed(2)} °C`, D.COL.sky);
    D.meter(ctx, 635, 140, 240, "your skill vs persistence", `${skill >= 0 ? "+" : ""}${skill.toFixed(2)}`, skill > 0 ? D.COL.good : D.COL.bad);
    D.meter(ctx, 635, 200, 240, "rain Brier score: you", bsYou.toFixed(3), D.COL.accent);
    D.meter(ctx, 635, 248, 115, "persistence", bsPers.toFixed(3), D.COL.muted);
    D.meter(ctx, 760, 248, 115, "official", bsOff.toFixed(3), D.COL.sky);
    D.wrapText(ctx, `${tl("Day")} ${day}: ${tl("actual")} ${ACT_T[day]} °C${ACT_RAIN[day] ? `, ${tl("rain")}` : `, ${tl("dry")}`}. ${tl("Persistence said")} ${ACT_T[day - 1]} °C.`, 635, 310, 240, 15, { size: 11, color: D.COL.text });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onPointerDown={(p) => pickDay(p, true)}
        onPointerMove={(p) => pickDay(p, false)}
        onPointerUp={() => (scrubbing.current = false)}
        label="A ten-day forecast score sheet comparing your temperature and rain forecasts with persistence and an official forecast, with mean absolute errors and Brier scores"
      />
      <TouchHint
        show={tight}
        what={{
          en: "The day columns are narrow on this screen: slide your finger across them, use the “Day” slider, or tap “Enlarge”.",
          de: "Die Tagesspalten sind auf diesem Bildschirm schmal: Fahre mit dem Finger darüber, nimm den Regler „Tag“ oder tippe auf „Vergrößern“.",
        }}
      />
      <Controls>
        <Slider label="Day" min={1} max={10} step={1} value={day} onChange={setDay} fmt={(v) => String(v)} />
        <Slider
          label="Your maximum temperature"
          min={8}
          max={28}
          step={0.5}
          value={youT[day - 1]}
          onChange={(v) => {
            const next = youT.slice();
            next[day - 1] = v;
            setYouT(next);
          }}
          fmt={(v) => `${v.toFixed(1)} °C`}
        />
        <Slider
          label="Your chance of rain"
          min={0}
          max={100}
          step={10}
          value={youP[day - 1]}
          onChange={(v) => {
            const next = youP.slice();
            next[day - 1] = v;
            setYouP(next);
          }}
          fmt={(v) => `${v} %`}
        />
      </Controls>
      <Readouts>
        <Readout label="Your temperature MAE" value={`${maeYou.toFixed(2)} °C`} tone="amber" />
        <Readout label="Persistence MAE" value={`${maePers.toFixed(2)} °C`} />
        <Readout label="Official MAE" value={`${maeOff.toFixed(2)} °C`} />
        <Readout label="Your skill vs persistence" value={`${skill >= 0 ? "+" : ""}${skill.toFixed(2)}`} tone={skill > 0 ? "good" : "warn"} />
        <Readout label="Your rain Brier score" value={bsYou.toFixed(3)} />
      </Readouts>
    </>
  );
}

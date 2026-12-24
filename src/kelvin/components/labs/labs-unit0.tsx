"use client";

import { useRef, useState } from "react";
import { Actions, Controls, PickSlider, Readout, Readouts, Segmented, Select, Slider, Toggle, useTl } from "@/kelvin/components/controls";
import { LabCanvas, backdrop, drawGas, heat, thermometer, useClock, type Region } from "@/kelvin/components/labs/common";
import { makeGas, readPressure, stepGas, temperature, setTemperature, type Gas } from "@/kelvin/lib/thermo/gas";
import { ATM, C_WATER, SOLIDS, SUBSTANCES, boilingPoint } from "@/kelvin/lib/thermo/props";
import { clamp, fmtNum } from "@/kelvin/lib/sim/helpers";
import { tl as ctl } from "@/kelvin/lib/labStrings";
import * as D from "@/kelvin/lib/sim/draw";
import * as P from "@/kelvin/lib/sim/plot";

/* The phone layouts of this unit's labs: the parts of the 900 × 440 design that LabCanvas stacks (see Region in common.tsx). */
const R_BOXES: Region[] = [
  { x: 20, y: 20, w: 440, h: 370, square: true },
  { x: 530, y: 20, w: 350, h: 410, padL: 60, padR: 14, sy: 0.75 },
];
const R_THERMO: Region[] = [
  { x: 20, y: 20, w: 300, h: 370, square: true },
  { x: 390, y: 20, w: 490, h: 410, padL: 50, padR: 14, sy: 0.8 },
];
const R_CUP: Region[] = [
  { x: 20, y: 20, w: 330, h: 400, square: true },
  { x: 420, y: 20, w: 460, h: 410, padL: 56, padR: 14, sy: 0.75 },
];
const R_CURVE: Region[] = [
  { x: 20, y: 20, w: 250, h: 400, square: true },
  { x: 340, y: 20, w: 540, h: 410, padL: 52, padR: 14, sy: 0.85 },
];

/* =====================================================================
 * Lab 0.1 — Two boxes. Hard discs in two halves of a box; the wall
 * between them either keeps the discs apart or lets them touch across
 * it, and the two temperatures are read from the particles' energies.
 * ===================================================================== */

const LEFT_COUNTS = [60, 120, 180];
const RIGHT_COUNT = 120;

interface BoxRun {
  key: string;
  g: Gas;
  /** Smoothed temperatures of the two sides, and their history every half second. */
  tl: number;
  tr: number;
  hist: Array<[number, number, number]>;
  since: number;
  contactTime: number;
}

export function EquilibriumLab() {
  const tl = useTl();
  const [hot, setHot] = useState(600);
  const [cold, setCold] = useState(200);
  const [li, setLi] = useState(1);
  const [contact, setContact] = useState(true);
  const [run, setRun] = useState(1);
  const [shown, setShown] = useState({ tl: 600, tr: 200, time: 0 });
  const st = useRef<BoxRun | null>(null);
  const nl = LEFT_COUNTS[li];
  const key = `${hot}|${cold}|${nl}|${run}`;
  const expected = (nl * hot + RIGHT_COUNT * cold) / (nl + RIGHT_COUNT);

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    let s = st.current;
    if (!s || s.key !== key) {
      const g = makeGas({ n: nl + RIGHT_COUNT, w: 400, h: 300, kelvin: [hot, cold], r: 4, seed: run, left: nl, partX: 200 });
      s = st.current = { key, g, tl: hot, tr: cold, hist: [[0, hot, cold]], since: 0, contactTime: 0 };
    }
    const g = s.g;
    if (g.part) g.part.mode = contact ? "contact" : "wall";
    if (dt > 0) {
      const steps = clamp(Math.round(dt * 480), 1, 12);
      for (let i = 0; i < steps; i++) stepGas(g, 1 / 240);
      const sim = steps / 240;
      if (contact) s.contactTime += sim;
      const a = Math.min(1, sim / 1.5);
      s.tl += (temperature(g, 0) - s.tl) * a;
      s.tr += (temperature(g, 1) - s.tr) * a;
      s.since += sim;
      if (s.since >= 0.5) {
        s.since = 0;
        s.hist.push([g.time, s.tl, s.tr]);
        if (s.hist.length > 400) s.hist.shift();
        setShown({ tl: s.tl, tr: s.tr, time: s.contactTime });
      }
    }
    backdrop(ctx);
    // the two boxes
    const ox = 40;
    const oy = 60;
    D.panel(ctx, ox, oy, 400, 300, "#080d16");
    drawGas(ctx, g, ox, oy, 1, 330);
    if (contact) D.dashed(ctx, [[ox + 200, oy], [ox + 200, oy + 300]], D.COL.amber, 2, [6, 5]);
    else D.wire(ctx, [[ox + 200, oy], [ox + 200, oy + 300]], D.COL.muted, 7);
    D.label(ctx, contact ? "thin wall: particles bump each other across it" : "insulating wall: no contact", ox + 200, 40, { size: 13, color: contact ? D.COL.amber : D.COL.muted, maxW: 400 });
    D.label(ctx, `${fmtNum(s.tl, 0)} K`, ox + 100, oy + 322, { size: 16, bold: true, mono: true, color: heat((s.tl - 100) / 800) });
    D.label(ctx, `${fmtNum(s.tr, 0)} K`, ox + 300, oy + 322, { size: 16, bold: true, mono: true, color: heat((s.tr - 100) / 800) });
    // the two temperatures against time
    const t1 = Math.max(60, g.time);
    const f: P.Frame = { x: 530, y: 60, w: 340, h: 290, x0: Math.max(0, t1 - 120), x1: t1, y0: 0, y1: 1000 };
    const xt: number[] = [];
    for (let v = Math.ceil(f.x0 / 20) * 20; v <= f.x1; v += 20) xt.push(v);
    P.axes(ctx, f, { xTicks: xt, yTicks: [0, 200, 400, 600, 800, 1000], xLabel: "time in s (model)", yLabel: "temperature in K" });
    P.hline(ctx, f, expected, D.COL.muted, "energy shared equally per particle");
    P.line(ctx, f, s.hist.map(([t, a]): [number, number] => [t, a]), D.COL.hot, 2.5);
    P.line(ctx, f, s.hist.map(([t, , b]): [number, number] => [t, b]), D.COL.cold, 2.5);
    P.legend(ctx, 530, 36, [[D.COL.hot, "left box"], [D.COL.cold, "right box"]]);
  };

  return (
    <>
      <LabCanvas
        regions={R_BOXES}
        draw={draw}
        label="Two boxes of bouncing particles side by side, coloured by speed, with a wall between them, and a chart of the temperature of each box against time"
      />
      <Controls>
        <Toggle label="Wall between the boxes" value={contact} onChange={setContact} on="thin (thermal contact)" off="insulating" />
        <Slider label="Left box at the start" min={300} max={900} step={50} value={hot} onChange={setHot} fmt={(v) => `${v} K`} />
        <Slider label="Right box at the start" min={100} max={600} step={50} value={cold} onChange={setCold} fmt={(v) => `${v} K`} />
        <PickSlider label="Particles in the left box" values={LEFT_COUNTS} index={li} onChange={setLi} fmt={(v) => `${v} (${tl("right box")}: 120)`} />
        <Actions label="Run" actions={[{ label: "↺ Start again", onClick: () => setRun(run + 1) }]} />
      </Controls>
      <Readouts>
        <Readout label="Left box" value={`${fmtNum(shown.tl, 0)} K`} tone="warn" />
        <Readout label="Right box" value={`${fmtNum(shown.tr, 0)} K`} />
        <Readout label="Difference" value={`${fmtNum(Math.abs(shown.tl - shown.tr), 0)} K`} tone={Math.abs(shown.tl - shown.tr) < 40 ? "good" : undefined} />
        <Readout label="Expected common temperature" value={`${fmtNum(expected, 0)} K`} />
        <Readout label="Time in contact" value={`${fmtNum(shown.time, 0)} s`} />
        <Readout label="Run no." value={String(run)} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 0.1b — The gas thermometer. A fixed box of point particles is put
 * into baths of known temperature; the pressure on its walls is measured
 * from the impacts, and a straight line through the measurements is
 * followed down to zero pressure.
 * ===================================================================== */

const BATHS: Array<{ value: string; label: string; tC: number }> = [
  { value: "ice", label: "Ice water, 0 °C", tC: 0 },
  { value: "room", label: "Room, 20 °C", tC: 20 },
  { value: "bath", label: "Hot bath, 60 °C", tC: 60 },
  { value: "boil", label: "Boiling water, 100 °C", tC: 100 },
];

/** One measurement: 150 particles for 60 simulated seconds in a bath of `tC`; the pressure from the wall impacts. */
function measureBath(tC: number, seed: number): number {
  const g = makeGas({ n: 150, w: 300, h: 300, kelvin: tC + 273.15, r: 0, seed });
  for (let i = 0; i < 240 * 60; i++) stepGas(g, 1 / 240);
  return readPressure(g);
}

/** Least-squares line through the points: slope, intercept, and where it crosses zero. */
function fitLine(pts: Array<[number, number]>): { b: number; a: number; zero: number } | null {
  const n = pts.length;
  const mx = pts.reduce((s, p) => s + p[0], 0) / n;
  const my = pts.reduce((s, p) => s + p[1], 0) / n;
  const sxx = pts.reduce((s, p) => s + (p[0] - mx) * (p[0] - mx), 0);
  if (n < 2 || sxx < 1) return null;
  const b = pts.reduce((s, p) => s + (p[0] - mx) * (p[1] - my), 0) / sxx;
  return { b, a: my - b * mx, zero: mx - my / b };
}

export function GasThermometerLab() {
  const [bath, setBath] = useState("room");
  const [pts, setPts] = useState<Array<[number, number]>>(() => [
    [0, measureBath(0, 11)],
    [100, measureBath(100, 12)],
  ]);
  const st = useRef<{ g: Gas; tC: number } | null>(null);
  const tC = BATHS.find((b) => b.value === bath)?.tC ?? 20;
  const fit = fitLine(pts);

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    let s = st.current;
    if (!s) s = st.current = { g: makeGas({ n: 150, w: 300, h: 300, kelvin: tC + 273.15, r: 0, seed: 5 }), tC };
    if (s.tC !== tC) {
      setTemperature(s.g, tC + 273.15);
      s.tC = tC;
    }
    if (dt > 0) for (let i = 0, n = clamp(Math.round(dt * 240), 1, 8); i < n; i++) stepGas(s.g, 1 / 240);
    backdrop(ctx);
    // the bulb in its bath
    const bathCol = heat((tC + 20) / 140);
    ctx.fillStyle = D.alpha(tC > 50 ? D.COL.hot : D.COL.cold, 0.16);
    ctx.fillRect(30, 70, 280, 290);
    D.panel(ctx, 50, 90, 240, 240, "#080d16");
    drawGas(ctx, s.g, 50, 90, 0.8, 330);
    D.label(ctx, "gas at fixed volume in a bath", 170, 46, { size: 13, color: D.COL.muted, maxW: 290 });
    D.label(ctx, `${tC} °C`, 170, 378, { size: 16, bold: true, mono: true, color: bathCol });
    // pressure against temperature, with the line followed down to zero
    const top = Math.max(12, ...pts.map((p) => p[1] * 1.15));
    const f: P.Frame = { x: 390, y: 60, w: 480, h: 290, x0: -300, x1: 120, y0: 0, y1: top };
    P.axes(ctx, f, { xTicks: [-300, -250, -200, -150, -100, -50, 0, 50, 100], yTicks: [0, 2, 4, 6, 8, 10, 12].filter((v) => v <= top), xLabel: "temperature in °C", yLabel: "pressure (model units)" });
    if (fit) {
      P.line(ctx, f, [[fit.zero, 0], [-20, fit.a + fit.b * -20]], D.COL.amber, 2, [6, 5]);
      P.line(ctx, f, [[-20, fit.a + fit.b * -20], [120, fit.a + fit.b * 120]], D.COL.amber, 2);
      if (fit.zero > -300 && fit.zero < 0) {
        P.mark(ctx, f, fit.zero, 0, D.COL.amber, 6);
        D.label(ctx, `${fmtNum(fit.zero, 0)} °C`, P.px(f, fit.zero) + 70, P.py(f, 0) - 11, { size: 14, bold: true, mono: true, color: D.COL.amber });
      }
    }
    for (const [x, y] of pts) P.mark(ctx, f, x, y, D.COL.s1, 5);
    P.legend(ctx, 390, 36, [[D.COL.s1, "measured"], [D.COL.amber, "straight line through the points"]]);
  };

  return (
    <>
      <LabCanvas
        regions={R_THERMO}
        draw={draw}
        label="A box of gas particles standing in a bath, and a chart of the measured pressure against the bath temperature with a straight line through the points that is followed down to zero pressure"
      />
      <Controls>
        <Segmented label="Bath" options={BATHS.map((b) => ({ value: b.value, label: b.label }))} value={bath} onChange={setBath} />
        <Actions
          label="Measurement"
          actions={[
            { label: "Measure the pressure", onClick: () => setPts([...pts, [tC, measureBath(tC, 20 + pts.length * 7 + tC)]]), disabled: pts.length >= 12 },
            { label: "Clear all points", onClick: () => setPts([]), disabled: pts.length === 0 },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Bath" value={`${tC} °C`} />
        <Readout label="Measurements" value={String(pts.length)} />
        <Readout label="Last pressure" value={pts.length ? fmtNum(pts[pts.length - 1][1], 2) : "–"} />
        <Readout label="Line reaches zero pressure at" value={fit ? `${fmtNum(fit.zero, 0)} °C` : "–"} tone="amber" />
        <Readout label="Accepted value" value="−273.15 °C" />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 0.2 — The calorimeter. A hot object goes into cool water; the
 * final temperature follows from the heat balance. The learner sets a
 * prediction first.
 * ===================================================================== */

export function CalorimeterLab() {
  const [solid, setSolid] = useState("iron");
  const [mo, setMo] = useState(200);
  const [to, setTo] = useState(100);
  const [mw, setMw] = useState(300);
  const [tw, setTw] = useState(20);
  const [guess, setGuess] = useState(60);
  const [dropped, setDropped] = useState(false);
  const clock = useClock(60, 12, false);
  const c = SOLIDS.find((s) => s.id === solid)?.c ?? 450;
  const co = (mo / 1000) * c;
  const cw = (mw / 1000) * C_WATER;
  const tf = (co * to + cw * tw) / (co + cw);
  const q = co * (to - tf);
  const lo = Math.min(to, tw);
  const hi = Math.max(to, tw);
  const g = clamp(guess, lo, hi);
  // both temperatures approach the final one with the same time constant (heat lost equals heat gained at every moment)
  const TAU = 9;
  const at = (start: number, t: number) => tf + (start - tf) * Math.exp(-t / TAU);

  const reset = () => {
    setDropped(false);
    clock.set(0);
    clock.setRunning(false);
  };

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    const t = dropped ? clock.tick(dt) : 0;
    const tObj = dropped ? at(to, t) : to;
    const tWat = dropped ? at(tw, t) : tw;
    backdrop(ctx);
    // the beaker
    const level = 250 - mw * 0.2;
    ctx.fillStyle = D.alpha("#4cc9f0", 0.1 + 0.25 * clamp((tWat - 5) / 95, 0, 1));
    ctx.fillRect(90, level, 190, 360 - level);
    ctx.fillStyle = heat((tWat - 5) / 95);
    ctx.globalAlpha = 0.18;
    ctx.fillRect(90, level, 190, 360 - level);
    ctx.globalAlpha = 1;
    D.wire(ctx, [[90, 130], [90, 360], [280, 360], [280, 130]], D.COL.text, 3);
    const side = 26 + Math.sqrt(mo) * 2.2;
    const by = dropped ? Math.min(360 - side - 4, 60 + t * 60) : 60;
    ctx.fillStyle = heat((tObj - 5) / 95);
    ctx.fillRect(185 - side / 2, by, side, side);
    D.label(ctx, `${fmtNum(tObj, 1)} °C`, 185, by - 14, { size: 14, bold: true, mono: true, color: heat((tObj - 5) / 95) });
    thermometer(ctx, 60, 180, 150, (tWat - 0) / 100);
    D.label(ctx, `${fmtNum(tWat, 1)} °C`, 185, 384, { size: 15, bold: true, mono: true, color: D.COL.cold });
    D.label(ctx, "water", 185, 404, { size: 12, color: D.COL.muted });
    // temperatures against time
    const f: P.Frame = { x: 420, y: 60, w: 450, h: 290, x0: 0, x1: 60, y0: 0, y1: 100 };
    P.axes(ctx, f, { xTicks: [0, 10, 20, 30, 40, 50, 60], yTicks: [0, 20, 40, 60, 80, 100], xLabel: "time in s", yLabel: "temperature in °C" });
    P.hline(ctx, f, g, D.COL.amber, "your prediction");
    if (dropped) {
      const a: Array<[number, number]> = [];
      const b: Array<[number, number]> = [];
      for (let x = 0; x <= t; x += 0.5) {
        a.push([x, at(to, x)]);
        b.push([x, at(tw, x)]);
      }
      P.line(ctx, f, a, D.COL.hot, 2.5);
      P.line(ctx, f, b, D.COL.cold, 2.5);
    } else {
      P.mark(ctx, f, 0, to, D.COL.hot, 5);
      P.mark(ctx, f, 0, tw, D.COL.cold, 5);
    }
    P.legend(ctx, 420, 36, [[D.COL.hot, "object"], [D.COL.cold, "water"], [D.COL.amber, "your prediction"]]);
  };

  const settled = dropped && clock.shown > 40;
  return (
    <>
      <LabCanvas
        regions={R_CUP}
        draw={draw}
        label="A beaker of water with a hot object above or in it and a thermometer, and a chart of the temperatures of object and water against time with the predicted final temperature as a dashed line"
      />
      <Controls>
        <Select label="Object" options={SOLIDS.map((s) => ({ value: s.id, label: s.name }))} value={solid} onChange={(v) => { setSolid(v); reset(); }} />
        <Slider label="Mass of the object" min={50} max={500} step={10} value={mo} onChange={(v) => { setMo(v); reset(); }} fmt={(v) => `${v} g`} />
        <Slider label="Temperature of the object" min={30} max={100} step={1} value={to} onChange={(v) => { setTo(v); reset(); }} fmt={(v) => `${v} °C`} />
        <Slider label="Mass of the water" min={100} max={600} step={10} value={mw} onChange={(v) => { setMw(v); reset(); }} fmt={(v) => `${v} g`} />
        <Slider label="Temperature of the water" min={5} max={30} step={1} value={tw} onChange={(v) => { setTw(v); reset(); }} fmt={(v) => `${v} °C`} />
        <Slider label="Your prediction of the final temperature" min={lo} max={hi} step={0.5} value={g} onChange={setGuess} fmt={(v) => `${fmtNum(v, 1)} °C`} />
        <Actions
          label="Experiment"
          actions={[
            { label: "Drop it in", onClick: () => { setDropped(true); clock.set(0); clock.setRunning(true); }, disabled: dropped },
            { label: "↺ Take it out", onClick: reset, disabled: !dropped },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Heat capacity of the object (m·c)" value={`${fmtNum(co, 0)} J/K`} />
        <Readout label="Heat capacity of the water (m·c)" value={`${fmtNum(cw, 0)} J/K`} />
        <Readout label="Your prediction" value={`${fmtNum(g, 1)} °C`} tone="amber" />
        <Readout label="Final temperature" value={settled ? `${fmtNum(tf, 1)} °C` : "–"} />
        <Readout label="Prediction off by" value={settled ? `${fmtNum(Math.abs(g - tf), 1)} K` : "–"} tone={settled ? (Math.abs(g - tf) <= 2 ? "good" : "warn") : undefined} />
        <Readout label="Heat that moved from object to water" value={settled ? `${fmtNum(q / 1000, 2)} kJ` : "–"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 0.3 — The heating curve. A block of frozen substance is heated at
 * constant power: temperature against time from the specific heats and
 * latent heats, with the boiling point set by the pressure.
 * ===================================================================== */

interface Stage {
  name: "solid" | "melting" | "liquid" | "boiling" | "vapour";
  /** Seconds this stage takes, and the temperatures at its start and end. */
  dur: number;
  t0: number;
  t1: number;
}

function stagesOf(id: string, kg: number, watt: number, pascal: number): { stages: Stage[]; total: number; boil: number } {
  const s = SUBSTANCES[id];
  const boil = boilingPoint(s, pascal);
  const start = s.melt - 20;
  const end = boil + 40;
  const stages: Stage[] = [
    { name: "solid", dur: (kg * s.cs * (s.melt - start)) / watt, t0: start, t1: s.melt },
    { name: "melting", dur: (kg * s.Lf) / watt, t0: s.melt, t1: s.melt },
    { name: "liquid", dur: (kg * s.cl * (boil - s.melt)) / watt, t0: s.melt, t1: boil },
    { name: "boiling", dur: (kg * s.Lv) / watt, t0: boil, t1: boil },
    { name: "vapour", dur: (kg * s.cg * (end - boil)) / watt, t0: boil, t1: end },
  ];
  return { stages, total: stages.reduce((a, b) => a + b.dur, 0), boil };
}

function stageAt(stages: Stage[], t: number): { i: number; f: number; temp: number } {
  let left = t;
  for (let i = 0; i < stages.length; i++) {
    const st = stages[i];
    if (left <= st.dur || i === stages.length - 1) {
      const f = clamp(left / st.dur, 0, 1);
      return { i, f, temp: st.t0 + (st.t1 - st.t0) * f };
    }
    left -= st.dur;
  }
  return { i: 0, f: 0, temp: stages[0].t0 };
}

const STAGE_LABEL: Record<Stage["name"], string> = {
  solid: "solid warms",
  melting: "melting",
  liquid: "liquid warms",
  boiling: "boiling",
  vapour: "vapour warms",
};
const PRESSURES = [0.3, 0.5, 0.7, 1.013, 1.5, 2, 3];

export function HeatingCurveLab() {
  const [sub, setSub] = useState("water");
  const [grams, setGrams] = useState(200);
  const [watt, setWatt] = useState(500);
  const [pi, setPi] = useState(3);
  const bar = PRESSURES[pi];
  const { stages, total, boil } = stagesOf(sub, grams / 1000, watt, bar === 1.013 ? ATM : bar * 1e5);
  // the whole curve plays in about 25 seconds
  const clock = useClock(total, total / 25);
  const now = stageAt(stages, clock.shown);
  const s = SUBSTANCES[sub];
  const tLo = s.melt - 30;
  const tHi = boilingPoint(s, 3e5) + 50;

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    const t = clock.tick(dt);
    const at = stageAt(stages, t);
    backdrop(ctx);
    // the beaker: solid block, liquid level, vapour
    const name = stages[at.i].name;
    const solidShare = name === "solid" ? 1 : name === "melting" ? 1 - at.f : 0;
    const gasShare = name === "vapour" ? 1 : name === "boiling" ? at.f : 0;
    const liquidShare = 1 - solidShare - gasShare;
    D.wire(ctx, [[60, 150], [60, 370], [230, 370], [230, 150]], D.COL.text, 3);
    if (liquidShare > 0.01) {
      ctx.fillStyle = D.alpha("#4cc9f0", 0.35);
      ctx.fillRect(62, 368 - 130 * liquidShare, 166, 130 * liquidShare);
    }
    if (solidShare > 0.01) {
      const side = 110 * Math.sqrt(solidShare);
      ctx.fillStyle = "#cfe8f5";
      ctx.fillRect(145 - side / 2, 368 - 130 * liquidShare * 0.6 - side, side, side);
    }
    if (gasShare > 0.01) {
      for (let i = 0; i < 26 * gasShare; i++) {
        const x = 75 + ((i * 53) % 140);
        const y = 70 + ((i * 97 + Math.floor(t * 3)) % 230);
        D.dot(ctx, x, y, 3, D.alpha("#e6ecf3", 0.55));
      }
    }
    // the heater
    ctx.fillStyle = D.COL.hot;
    ctx.fillRect(70, 380, 150, 8);
    D.label(ctx, `${watt} W`, 145, 404, { size: 13, mono: true, color: D.COL.hot });
    D.label(ctx, `${fmtNum(at.temp, 0)} °C`, 145, 46, { size: 17, bold: true, mono: true });
    // the curve
    const f: P.Frame = { x: 340, y: 60, w: 530, h: 290, x0: 0, x1: total / 60, y0: tLo, y1: tHi };
    const span = total / 60;
    const xStep = span > 40 ? 10 : span > 16 ? 5 : span > 8 ? 2 : 1;
    const xt: number[] = [];
    for (let v = 0; v <= span; v += xStep) xt.push(v);
    const yt: number[] = [];
    for (let v = Math.ceil(tLo / 50) * 50; v <= tHi; v += 50) yt.push(v);
    P.axes(ctx, f, { xTicks: xt, yTicks: yt, xLabel: "time in minutes", yLabel: "temperature in °C" });
    const whole: Array<[number, number]> = [[0, stages[0].t0]];
    const done: Array<[number, number]> = [[0, stages[0].t0]];
    let acc = 0;
    for (const sg of stages) {
      if (t > acc) done.push([Math.min(t, acc + sg.dur) / 60, t >= acc + sg.dur ? sg.t1 : sg.t0 + ((sg.t1 - sg.t0) * (t - acc)) / sg.dur]);
      acc += sg.dur;
      whole.push([acc / 60, sg.t1]);
    }
    P.line(ctx, f, whole, D.COL.line, 2, [5, 4]);
    P.line(ctx, f, done, D.COL.accent, 3);
    P.mark(ctx, f, t / 60, at.temp, D.COL.accent, 5);
    // the two plateaus, named where they are long enough to carry a name
    const tm = stages[0].dur + stages[1].dur / 2;
    const tb = stages[0].dur + stages[1].dur + stages[2].dur + stages[3].dur / 2;
    D.label(ctx, "melting", P.px(f, tm / 60), P.py(f, s.melt) - 16, { size: 12, color: D.COL.cold, maxW: 120 });
    D.label(ctx, "boiling", P.px(f, tb / 60), P.py(f, boil) - 16, { size: 12, color: D.COL.amber, maxW: 160 });
    D.label(ctx, `${ctl(s.name)}: ${grams} g, ${fmtNum(bar, 2)} bar`, 605, 36, { size: 13, bold: true, maxW: 500 });
  };

  const energy = (clock.shown * watt) / 1000;
  const part =
    stages[now.i].name === "melting" || stages[now.i].name === "boiling" ? `${ctl(STAGE_LABEL[stages[now.i].name])}: ${fmtNum(100 * now.f, 0)} %` : ctl(STAGE_LABEL[stages[now.i].name]);
  return (
    <>
      <LabCanvas
        regions={R_CURVE}
        draw={draw}
        label="A beaker on a heater in which a frozen block melts, the liquid warms and boils away, and beside it the heating curve: temperature against time with two flat stretches at the melting point and at the boiling point"
      />
      <Controls>
        <Segmented label="Substance" options={[{ value: "water", label: "Water" }, { value: "ethanol", label: "Ethanol" }]} value={sub} onChange={(v) => { setSub(v); clock.set(0); clock.setRunning(true); }} />
        <Slider label="Mass" min={50} max={500} step={50} value={grams} onChange={setGrams} fmt={(v) => `${v} g`} />
        <Slider label="Heating power" min={100} max={2000} step={100} value={watt} onChange={setWatt} fmt={(v) => `${v} W`} />
        <PickSlider label="Pressure" values={PRESSURES} index={pi} onChange={setPi} fmt={(v) => `${fmtNum(v, 2)} bar`} />
        <Slider label="Time" min={0} max={Math.round(total)} step={1} value={Math.round(clock.shown)} onChange={(v) => { clock.set(v); clock.setRunning(false); }} fmt={(v) => `${Math.floor(v / 60)} min ${v % 60} s`} />
        <Actions
          label="Heater"
          actions={[
            { label: clock.running ? "⏸ Pause" : "▶ Run", onClick: () => { if (clock.shown >= total) clock.set(0); clock.setRunning(!clock.running); } },
            { label: "↺ Back to the start", onClick: () => { clock.set(0); clock.setRunning(false); } },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Temperature" value={`${fmtNum(now.temp, 1)} °C`} tone="amber" />
        <Readout label="What is happening" value={part} />
        <Readout label="Energy supplied so far" value={`${fmtNum(energy, 1)} kJ`} />
        <Readout label="Boiling point at this pressure" value={`${fmtNum(boil, 1)} °C`} />
        <Readout label="Time on the melting plateau" value={`${fmtNum(stages[1].dur, 0)} s`} />
        <Readout label="Time on the boiling plateau" value={`${fmtNum(stages[3].dur, 0)} s`} />
      </Readouts>
    </>
  );
}

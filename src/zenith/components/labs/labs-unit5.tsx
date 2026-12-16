"use client";

import { useRef, useState } from "react";
import { Actions, Controls, PickSlider, Readout, Readouts, Segmented, Select, Slider, Toggle, useTl } from "@/zenith/components/controls";
import { LabCanvas, SeedBar, SeedReadout, backdrop, divider, panelTitle, useClock, useSeed, type Region } from "@/zenith/components/labs/common";
import { focusRing, useCanvasKeys } from "@/zenith/components/labs/keys";
import { RAD } from "@/zenith/lib/sim/astro";
import { rng, type Rng } from "@/zenith/lib/sim/rng";
import { clamp, fmtNum, fmtSci, fmtSig } from "@/zenith/lib/sim/helpers";
import { tl as ctl } from "@/zenith/lib/labStrings";
import * as D from "@/zenith/lib/sim/draw";

type Ctx = CanvasRenderingContext2D;

/* =====================================================================
 * Lab 5.1 — The history of the universe laid along a corridor: on a
 * linear scale, where a step is always the same number of years, and on a
 * logarithmic one, where every step is the same factor.
 * ===================================================================== */

const AGE = 13.8e9;
/** Rounded dates, in years before today. */
const EVENTS: Array<[string, number]> = [
  ["Big Bang", AGE],
  ["first stars", 13.5e9],
  ["Sun and Earth form", 4.6e9],
  ["oldest traces of life", 3.5e9],
  ["oxygen builds up in the air", 2.4e9],
  ["animals with shells", 540e6],
  ["dinosaurs die out", 66e6],
  ["our own species", 300e3],
  ["writing", 5000],
  ["the telescope", 400],
];
const LENGTHS = [10, 46, 100, 1000];
const R_CORRIDOR: Region[] = [{ x: 20, y: 0, w: 860, h: 440, padL: 6, padR: 6 }];
const LOG_END = 100; // the logarithmic corridor ends 100 years ago

/** Years as words: 2.4e9 → "2.4 billion years". */
function fmtYears(y: number, t: (s: string) => string): string {
  if (y >= 1e9) return `${fmtSig(y / 1e9, 3)} ${t("billion years")}`;
  if (y >= 1e6) return `${fmtSig(y / 1e6, 3)} ${t("million years")}`;
  return `${fmtSig(Math.round(y), 3)} ${t("years")}`;
}
/** A length in sensible units. */
export function fmtLength(m: number): string {
  if (m >= 1) return `${fmtSig(m, 3)} m`;
  if (m >= 0.01) return `${fmtSig(m * 100, 2)} cm`;
  if (m >= 1e-3) return `${fmtSig(m * 1000, 2)} mm`;
  return `${fmtSig(m * 1e6, 2)} µm`;
}

export function TimelineLab() {
  const t = useTl();
  const [log, setLog] = useState<"linear" | "log">("linear");
  const [li, setLi] = useState(1);
  const [pos, setPos] = useState(50);
  const len = LENGTHS[li];
  const span = Math.log(AGE / LOG_END);
  /** Share of the corridor (0 = Big Bang, 1 = today) for a time before today. */
  const share = (ago: number) => (log === "log" ? clamp(Math.log(AGE / Math.max(ago, LOG_END)) / span, 0, 1) : 1 - ago / AGE);
  const agoAt = (s: number) => (log === "log" ? AGE * Math.exp(-s * span) : AGE * (1 - s));
  const here = agoAt(pos / 100);
  const stepShare = 0.7 / len;
  const fromEnd = (ago: number) => (1 - share(ago)) * len;

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    const X = (s: number) => 60 + s * 780;
    D.label(ctx, log === "log" ? "logarithmic corridor: every stretch of equal length is the same factor in time" : "linear corridor: every stretch of equal length is the same number of years", 450, 40, { size: 13, color: D.COL.muted, maxW: 820 });
    D.box(ctx, 60, 208, 780, 34, "#141c2b", D.COL.line);
    // Where each label goes: [above the bar?, row counted away from the bar, text left or right of its line].
    // The events crowd at the right end of the linear corridor and at the left end of the logarithmic one, so the
    // text runs away from the crowd, and the line of a label further into the crowd is the longer one: no line
    // crosses a label, on a phone neither.
    const LAYOUT: Record<"linear" | "log", Array<[boolean, number, "left" | "right"]>> = {
      linear: [[true, 0, "left"], [true, 1, "left"], [false, 1, "right"], [true, 0, "right"], [false, 2, "right"], [true, 1, "right"], [false, 3, "right"], [true, 2, "right"], [false, 4, "right"], [true, 3, "right"]],
      log: [[true, 0, "left"], [true, 4, "left"], [true, 3, "left"], [true, 2, "left"], [true, 1, "left"], [true, 0, "left"], [false, 3, "left"], [false, 2, "left"], [false, 1, "left"], [true, 0, "right"]],
    };
    // a gap in screen pixels, whatever the squeeze of the phone layout
    const px = (n: number) => n / (D.narrow()?.sx ?? 1);
    EVENTS.forEach(([name, ago], i) => {
      if (i === 0) return;
      const x = X(share(ago));
      const [above, row, side] = LAYOUT[log][i];
      const y = above ? 186 - row * 30 : 286 + row * 30;
      D.wire(ctx, [[x, above ? 208 : 242], [x, above ? y + 10 : y - 10]], D.alpha(D.COL.amber, 0.7), 1);
      D.wire(ctx, [[x, 208], [x, 242]], D.COL.amber, 2);
      D.label(ctx, name, x + (side === "left" ? px(7) : -px(7)), y, { size: 12, color: D.COL.text, align: side, maxW: 800 });
    });
    D.label(ctx, "Big Bang", 60, 262, { size: 12, color: D.COL.muted, align: "left" });
    // on the linear corridor the last lines run down beside "today": the word stops short of them
    D.label(ctx, "today", log === "linear" ? X(share(66e6)) - px(8) : 840, 262, { size: 12, color: D.COL.muted, align: "right" });
    const wx = X(pos / 100);
    D.poly(ctx, [[wx, 206], [wx - 9, 190], [wx + 9, 190]], D.COL.accent);
    D.wire(ctx, [[wx, 206], [wx, 244]], D.COL.accent, 2.5);
    D.label(ctx, "you", wx, 280, { size: 12, color: D.COL.accent, bold: true, plate: D.COL.space });
  };

  return (
    <>
      <LabCanvas
        regions={R_CORRIDOR}
        draw={draw}
        label="A corridor drawn as a long bar from the Big Bang on the left to today on the right, with ten events marked along it and a marker for where you stand; on the linear scale most events crowd into the right-hand end"
      />
      <Controls>
        <Segmented label="Scale" options={[{ value: "linear", label: "linear" }, { value: "log", label: "logarithmic" }]} value={log} onChange={setLog} />
        <PickSlider label="Length of the corridor" values={LENGTHS} index={li} onChange={setLi} fmt={(v) => `${v} m`} />
        <Slider label="Walk along it" min={0} max={100} step={0.5} value={pos} onChange={setPos} fmt={(v) => fmtLength((v / 100) * len)} />
      </Controls>
      <Readouts>
        <Readout label="You stand at" value={`${fmtLength((pos / 100) * len)} ${t("of")} ${len} m`} />
        <Readout label="That is this long ago" value={fmtYears(here, t)} />
        <Readout
          label="One step of 70 cm from here covers"
          value={log === "log" ? `${t("a factor of")} ${fmtSig(Math.exp(stepShare * span), 3)}` : fmtYears(AGE * stepShare, t)}
        />
        <Readout label="Dinosaurs die out: distance from the end" value={fmtLength(fromEnd(66e6))} />
        <Readout label="Our own species: distance from the end" value={fmtLength(fromEnd(300e3))} />
        <Readout label="The telescope: distance from the end" value={fmtLength(fromEnd(400))} />
      </Readouts>
    </>
  );
}

/* ===================================================================== * Lab 5.2 — An impact, to an order of magnitude. Kinetic energy from
 * size, density and speed; crater size from a power-law rule for a simple
 * crater in rock, with the exponents of the scaling rule of Collins,
 * Melosh and Marcus (2005) and a constant calibrated on Meteor Crater.
 * ===================================================================== */

const SIZES = [1, 3, 10, 30, 50, 100, 300, 1000, 3000, 10000];
type Body = "iron" | "stony" | "icy";
const DENSITY: Record<Body, number> = { iron: 7800, stony: 3300, icy: 1000 };
/** Below about this size our rough rule lets the air stop or shatter the body before it reaches the ground. */
const AIRBURST_BELOW: Record<Body, number> = { iron: 3, stony: 60, icy: 100 };
const TARGET_DENSITY = 2500;
const MEGATON = 4.184e15;
/**
 * Constant of the crater rule. The published coefficient for the transient
 * crater is 1.161, for an impact with no atmosphere; with it a 50 m iron
 * body at 13 km/s and 45° digs 1.56 km. Meteor Crater, made by about such a
 * body, is 1.19 km across, so we scale the constant by 1.19 / 1.56: the air
 * that slowed and partly broke up the real body is folded into it.
 */
const CRATER_K = 0.885;
/** Energies for comparison, in megatons of TNT (rounded; the last three are estimates). */
const LADDER: Array<[string, number]> = [
  ["Hiroshima bomb", 0.015],
  ["Tunguska 1908", 10],
  ["largest bomb tested", 50],
  ["Chicxulub impact", 1e8],
];

export function ImpactLab() {
  const t = useTl();
  const [si, setSi] = useState(4);
  const [speed, setSpeed] = useState(17);
  const [angle, setAngle] = useState(45);
  const [body, setBody] = useState<Body>("iron");
  const d = SIZES[si];
  const rho = DENSITY[body];
  const mass = (rho * Math.PI * d ** 3) / 6;
  const v = speed * 1000;
  const energy = 0.5 * mass * v * v;
  const mt = energy / MEGATON;
  const transient = CRATER_K * (rho / TARGET_DENSITY) ** (1 / 3) * d ** 0.78 * v ** 0.44 * 9.81 ** -0.22 * Math.sin(angle * RAD) ** (1 / 3);
  const crater = 1.25 * transient;
  const airburst = d < AIRBURST_BELOW[body];
  // two significant figures: enough to tell 1.2 km from 1 km, and no more than a rule of this kind supports
  const round2 = (x: number) => Number(x.toPrecision(2));
  const fmtDist = (m: number) => (m >= 1000 ? `${fmtSig(round2(m) / 1000, 2)} km` : `${fmtSig(round2(m), 2)} m`);

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "the body and its crater, to scale with each other");
    const gy = 250;
    const W = 300;
    const cx = 225;
    ctx.fillStyle = "#3b2f25";
    ctx.fillRect(22, gy, 406, 150);
    if (!airburst) {
      // a bowl about a fifth as deep as it is wide, with a raised rim
      ctx.fillStyle = "#0b1119";
      ctx.beginPath();
      ctx.moveTo(cx - W / 2, gy);
      ctx.quadraticCurveTo(cx, gy + W * 0.4, cx + W / 2, gy);
      ctx.fill();
      D.poly(ctx, [[cx - W / 2 - 26, gy], [cx - W / 2, gy - 9], [cx - W / 2 + 6, gy]], "#4a3c30");
      D.poly(ctx, [[cx + W / 2 + 26, gy], [cx + W / 2, gy - 9], [cx + W / 2 - 6, gy]], "#4a3c30");
      D.wire(ctx, [[cx - W / 2, gy + 96], [cx + W / 2, gy + 96]], D.COL.text, 1.5);
      D.label(ctx, `${ctl("about")} ${fmtDist(crater)}`, cx, gy + 112, { size: 13, bold: true });
    } else {
      D.label(ctx, "probably no crater: the air stops it or breaks it up", cx, gy + 60, { size: 13, color: D.COL.amber, bold: true, maxW: 380 });
    }
    // the body, drawn to the crater's scale (never smaller than a dot)
    const r = airburst ? 14 : Math.max(2, (d / crater) * W * 0.5);
    const a = angle * RAD;
    const bx = cx - Math.cos(a) * 130;
    const by = gy - Math.sin(a) * 130;
    D.dashed(ctx, [[bx, by], [cx, gy]], D.alpha(D.COL.sun, 0.7), 1.5, [5, 5]);
    D.glow(ctx, bx, by, r * 3 + 10, D.COL.sun, 0.4);
    D.disc(ctx, bx, by, r, body === "iron" ? "#9aa3b0" : body === "stony" ? "#8a6f55" : "#cfe6f5");
    D.label(ctx, `${fmtSig(d, 2)} m`, bx, by - r - 12, { size: 12, color: D.COL.muted });
    D.label(ctx, "order of magnitude only: rock target, no atmosphere in the crater rule", cx, 412, { size: 11.5, color: D.COL.muted, maxW: 410 });

    panelTitle(ctx, "energy, each step ten times the one below", true);
    const y = (m: number) => 388 - ((Math.log10(m) + 6) / 16) * 320;
    D.wire(ctx, [[560, 388], [560, 68]], D.COL.line, 2);
    for (let e = -6; e <= 10; e += 2) {
      D.wire(ctx, [[554, y(10 ** e)], [560, y(10 ** e)]], D.COL.line, 1.5);
      D.label(ctx, e === 0 ? "1 Mt" : `10${String(e).replace("-", "⁻").replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(c)])}`, 548, y(10 ** e), { size: 11.5, color: D.COL.muted, align: "right", mono: true });
    }
    for (const [name, m] of LADDER) {
      D.wire(ctx, [[560, y(m)], [580, y(m)]], D.COL.muted, 1.5);
      D.label(ctx, name, 586, y(m), { size: 12, color: D.COL.muted, align: "left", maxW: 280 });
    }
    const my = y(clamp(mt, 1e-6, 1e10));
    D.poly(ctx, [[560, my], [542, my - 8], [542, my + 8]], D.COL.amber);
    D.wire(ctx, [[560, my], [870, my]], D.alpha(D.COL.amber, 0.6), 1);
    D.label(ctx, "this impact", 884, my - 12, { size: 12.5, color: D.COL.amber, bold: true, align: "right", maxW: 140 });
    D.label(ctx, "megatons of TNT", 520, 412, { size: 11.5, color: D.COL.muted, maxW: 130 });
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="A body falling at an angle onto rock and the bowl-shaped crater it leaves, drawn to the same scale; beside it a ladder of energies in powers of ten with a marker for this impact between a bomb, the Tunguska event and the impact that ended the age of the dinosaurs"
      />
      <Controls>
        <Segmented label="Made of" options={[{ value: "iron", label: "iron" }, { value: "stony", label: "stone" }, { value: "icy", label: "ice" }]} value={body} onChange={setBody} />
        <PickSlider label="Diameter" values={SIZES} index={si} onChange={setSi} fmt={(v) => (v >= 1000 ? `${v / 1000} km` : `${v} m`)} />
        <Slider label="Speed" min={11} max={72} step={1} value={speed} onChange={setSpeed} fmt={(v) => `${v} km/s`} />
        <Slider label="Angle above the ground" min={15} max={90} step={5} value={angle} onChange={setAngle} fmt={(v) => `${v}°`} />
      </Controls>
      <Readouts>
        <Readout label="Mass" value={`${fmtSci(mass / 1000, 2)} t`} />
        <Readout label="Energy of motion" value={`${fmtSci(energy, 2)} J`} />
        <Readout label="Same as TNT" value={mt >= 1 ? `${fmtSig(Number(mt.toPrecision(2)), 2)} Mt` : `${fmtSig(Number((mt * 1000).toPrecision(2)), 2)} kt`} />
        <Readout label="Crater across (about)" value={airburst ? "probably none" : fmtDist(crater)} tone={airburst ? "amber" : undefined} />
        <Readout label="Crater depth (about)" value={airburst ? "–" : fmtDist(crater / 5)} />
        <Readout label="Crater is this many times the body" value={airburst ? "–" : `${fmtSig(round2(crater / d), 2)} ×`} />
        <Readout label="Our rough rule for the air" value={airburst ? t("too small to reach the ground whole") : t("reaches the ground")} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.3 — Cloud chamber and spark chamber. Seeded tracks of three
 * kinds to tell apart; the number of cosmic-ray muons follows the chosen
 * altitude (a rough rule, stated in the lesson).
 * ===================================================================== */

type Kind = "alpha" | "beta" | "muon";
interface Track { kind: Kind; pts: Array<[number, number]> }
/** Muons through one square centimetre of level ground at sea level, per minute (the usual round figure). */
const MUONS_PER_CM2_MIN = 1;
const CHAMBER_CM = 15;

function poisson(r: Rng, mean: number): number {
  const limit = Math.exp(-mean);
  let k = 0;
  let p = r();
  while (p > limit && k < 60) {
    k++;
    p *= r();
  }
  return k;
}

/** Tracks that form during two seconds in our chamber, in chamber units 0…1. */
function tracksOf(seed: number, muonFactor: number): Track[] {
  const r = rng(seed * 97 + 3);
  const out: Track[] = [];
  const area = CHAMBER_CM * CHAMBER_CM;
  const nMuon = Math.max(1, poisson(r, ((MUONS_PER_CM2_MIN * area) / 60) * 2 * muonFactor * 0.5));
  for (let i = 0; i < nMuon; i++) {
    // straight through, from one wall to another
    const a = r() * Math.PI;
    const px = 0.2 + r() * 0.6;
    const py = 0.2 + r() * 0.6;
    out.push({ kind: "muon", pts: [[px - Math.cos(a) * 1.5, py - Math.sin(a) * 1.5], [px + Math.cos(a) * 1.5, py + Math.sin(a) * 1.5]] });
  }
  for (let i = 0, n = 1 + poisson(r, 1.2); i < n; i++) {
    // short and straight: a few centimetres of air stop an alpha particle
    const a = r() * 2 * Math.PI;
    const px = 0.15 + r() * 0.7;
    const py = 0.15 + r() * 0.7;
    const len = (2.5 + r() * 2) / CHAMBER_CM;
    out.push({ kind: "alpha", pts: [[px, py], [px + Math.cos(a) * len, py + Math.sin(a) * len]] });
  }
  for (let i = 0, n = 1 + poisson(r, 1.5); i < n; i++) {
    // thin and crooked: a light electron is knocked about by every atom it meets
    let a = r() * 2 * Math.PI;
    let px = 0.15 + r() * 0.7;
    let py = 0.15 + r() * 0.7;
    const pts: Array<[number, number]> = [[px, py]];
    for (let s = 0, m = 10 + Math.floor(r() * 12); s < m; s++) {
      a += (r() - 0.5) * 1.5;
      px += Math.cos(a) * 0.035;
      py += Math.sin(a) * 0.035;
      pts.push([px, py]);
    }
    out.push({ kind: "beta", pts });
  }
  // shuffle so that the kinds do not come in blocks
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const CH_SCENE =
  "A cloud chamber seen from above with thin and thick trails of mist, one of them marked, and beside it a spark chamber: a stack of metal plates with a row of sparks where a particle went through";
const CH_KEYS = "N or Enter marks the next track; A, B and M name it as alpha, beta or muon";

export function ChamberLab() {
  const s = useSeed();
  const [alt, setAlt] = useState(0);
  const [sel, setSel] = useState(0);
  const [answers, setAnswers] = useState<Record<string, Kind>>({});
  // our rough rule: the muon rate grows by a factor e for every 5 km of altitude
  const factor = Math.exp(alt / 5000);
  const tracks = tracksOf(s.seed, factor);
  const cur = Math.min(sel, tracks.length - 1);
  const key = (i: number) => `${s.seed}:${alt}:${i}`;
  const given = answers[key(cur)];
  const judged = tracks.map((tr, i) => (answers[key(i)] ? answers[key(i)] === tr.kind : null));
  const rightN = judged.filter((j) => j === true).length;
  const doneN = judged.filter((j) => j !== null).length;
  const name = (k: Kind) => setAnswers({ ...answers, [key(cur)]: k });
  const next = () => setSel((cur + 1) % tracks.length);
  const keys = useCanvasKeys(CH_SCENE, CH_KEYS, (k) => {
    if (k === "n" || k === "enter") next();
    else if (k === "a") name("alpha");
    else if (k === "b") name("beta");
    else if (k === "m") name("muon");
    else return false;
    return true;
  });
  const muons = tracks.filter((tr) => tr.kind === "muon");

  const draw = (ctx: Ctx, _dt: number, now: number, view: { scale: number }) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "cloud chamber from above: two seconds of tracks");
    const x0 = 55;
    const y0 = 58;
    const S = 340;
    D.box(ctx, x0, y0, S, S, "#03060c", D.COL.line, 2);
    ctx.save();
    ctx.beginPath();
    ctx.rect(x0, y0, S, S);
    ctx.clip();
    tracks.forEach((tr, i) => {
      const pts = tr.pts.map(([x, y]) => [x0 + x * S, y0 + y * S] as [number, number]);
      const marked = i === cur;
      const w = tr.kind === "alpha" ? 6 : 1.6;
      if (marked) D.wire(ctx, pts, D.alpha(D.COL.accent, 0.55), w + 8);
      D.wire(ctx, pts, tr.kind === "alpha" ? "rgba(235,240,248,0.9)" : "rgba(215,225,240,0.75)", w);
    });
    ctx.restore();
    const c = tracks[cur];
    const mid = c.pts[Math.floor(c.pts.length / 2)];
    const hx = clamp(x0 + (c.kind === "muon" ? (c.pts[0][0] + c.pts[1][0]) / 2 : mid[0]) * S, x0 + 14, x0 + S - 14);
    const hy = clamp(y0 + (c.kind === "muon" ? (c.pts[0][1] + c.pts[1][1]) / 2 : mid[1]) * S, y0 + 14, y0 + S - 14);
    if (keys.focused) focusRing(ctx, hx, hy, 16, view.scale);
    D.label(ctx, given ? (given === c.kind ? "right" : "not this kind: look at its width, length and straightness") : "which kind is the marked track?", 225, 416, { size: 12.5, color: given ? (given === c.kind ? D.COL.good : D.COL.amber) : D.COL.muted, bold: !!given, maxW: 420 });

    panelTitle(ctx, "spark chamber from the side", true);
    const px = 520;
    const pw = 310;
    const plates = 9;
    for (let i = 0; i < plates; i++) D.box(ctx, px, 84 + i * 34, pw, 7, "#566174", D.COL.line, 1);
    // one muon at a time crosses the stack; each gap sparks where it passed
    const m = muons[Math.floor(now / 1.4) % muons.length];
    const lean = (m.pts[1][0] - m.pts[0][0]) / 3 * 0.35;
    const entry = px + pw * (0.3 + 0.4 * ((m.pts[0][1] + 2) % 1));
    const flash = (now / 1.4) % 1;
    const xAt = (yy: number) => entry + lean * (yy - 84);
    D.dashed(ctx, [[xAt(60), 60], [xAt(84 + plates * 34), 84 + plates * 34]], D.alpha(D.COL.muted, 0.6), 1, [3, 5]);
    if (flash < 0.55) {
      const r = rng(Math.floor(now / 1.4) + 5);
      for (let i = 0; i < plates - 1; i++) {
        const ya = 91 + i * 34;
        const yb = 84 + (i + 1) * 34;
        const pts: Array<[number, number]> = [[xAt(ya), ya], [xAt((ya + yb) / 2) + (r() - 0.5) * 7, (ya + yb) / 2], [xAt(yb), yb]];
        D.wire(ctx, pts, "rgba(190,170,255,0.4)", 6);
        D.wire(ctx, pts, "#f3eeff", 1.8);
      }
    }
    D.label(ctx, "muon", xAt(60) + 26, 62, { size: 12, color: D.COL.muted });
    D.label(ctx, "the row of sparks draws the particle's path", 675, 412, { size: 12, color: D.COL.muted, maxW: 400 });
  };

  return (
    <>
      <div {...keys.wrap}>
        <LabCanvas draw={draw} label={CH_SCENE} />
      </div>
      <Controls>
        <Actions
          label="The marked track is"
          actions={[
            { label: "an alpha particle", onClick: () => name("alpha"), active: given === "alpha" },
            { label: "a beta particle (electron)", onClick: () => name("beta"), active: given === "beta" },
            { label: "a muon", onClick: () => name("muon"), active: given === "muon" },
          ]}
        />
        <Actions actions={[{ label: "Next track", onClick: next }]} />
        <Slider label="Altitude of the chamber" min={0} max={4000} step={500} value={alt} onChange={(v) => { setAlt(v); setSel(0); }} fmt={(v) => `${fmtSig(v, 2)} m`} />
        <SeedBar s={{ ...s, next: () => { s.next(); setSel(0); }, first: () => { s.first(); setSel(0); } }} label="New tracks" />
      </Controls>
      <Readouts>
        <Readout label="Tracks in this look" value={String(tracks.length)} />
        <Readout label="Marked track" value={`${cur + 1} / ${tracks.length}`} />
        <Readout label="Your answer" value={!given ? "none yet" : given === tracks[cur].kind ? "right" : "wrong"} tone={!given ? undefined : given === tracks[cur].kind ? "good" : "amber"} />
        <Readout label="Named correctly" value={`${rightN} / ${doneN}`} />
        <Readout label="Muons through the chamber per minute (our model)" value={fmtSig(Math.round(MUONS_PER_CM2_MIN * CHAMBER_CM * CHAMBER_CM * factor), 3)} />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.4 — A globe of the Moon. An orthographic view that can be
 * turned freely, or the view from Earth with the monthly libration; the
 * share of the surface seen so far is counted point by point.
 * ===================================================================== */

/** Features: name, longitude (east positive), latitude, angular radius in degrees, kind. Rounded positions. */
const FEATURES: Array<[string, number, number, number, "mare" | "crater" | "site"]> = [
  ["Mare Imbrium", -16, 33, 18, "mare"], ["Mare Serenitatis", 17, 28, 11, "mare"], ["Mare Tranquillitatis", 31, 9, 13, "mare"],
  ["Mare Crisium", 59, 17, 8, "mare"], ["Mare Fecunditatis", 51, -8, 10, "mare"], ["Mare Nectaris", 35, -15, 6, "mare"],
  ["Mare Nubium", -17, -21, 11, "mare"], ["Mare Humorum", -39, -24, 7, "mare"], ["Oceanus Procellarum", -57, 18, 22, "mare"],
  ["Mare Frigoris", 1, 56, 7, "mare"], ["Mare Orientale", -93, -19, 6, "mare"], ["Mare Moscoviense", 148, 27, 5, "mare"],
  ["Tycho", -11, -43, 2.2, "crater"], ["Copernicus", -20, 10, 2.4, "crater"], ["Kepler", -38, 8, 1.6, "crater"], ["Plato", -9, 52, 2.2, "crater"],
  ["Clavius", -14, -58, 3.4, "crater"], ["Tsiolkovskiy", 129, -20, 3, "crater"], ["Korolev", -157, -4, 6, "crater"],
  ["Apollo 11 landing site", 23.5, 0.7, 1.2, "site"],
];
/** Points spread evenly over the sphere, for counting how much of it has been seen. */
const GRID = Array.from({ length: 1200 }, (_, i) => {
  const z = 1 - (2 * (i + 0.5)) / 1200;
  const a = i * 2.399963;
  const r = Math.sqrt(1 - z * z);
  return [r * Math.cos(a), r * Math.sin(a), z] as [number, number, number];
});
/** The sub-Earth point on day `d` of a month: libration in longitude and latitude (mean amplitudes). */
const libration = (d: number): [number, number] => [7.9 * Math.sin((2 * Math.PI * d) / 27.55), 6.7 * Math.sin((2 * Math.PI * d) / 27.21 + 1)];
const toward = (lon: number, lat: number): [number, number, number] => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
/** Share of the whole surface that has faced Earth at some moment up to day `d`. */
function seenShare(d: number): number {
  const views: Array<[number, number, number]> = [];
  for (let x = 0; x <= d + 1e-9; x += 0.5) views.push(toward(...libration(x)));
  let n = 0;
  for (const [gx, gy, gz] of GRID) if (views.some(([vx, vy, vz]) => gx * vx + gy * vy + gz * vz > 0)) n++;
  return n / GRID.length;
}

export function MoonGlobeLab() {
  const t = useTl();
  const [mode, setMode] = useState<"free" | "earth">("earth");
  const [lon, setLon] = useState(0);
  const [lat, setLat] = useState(0);
  const [find, setFind] = useState("Tycho");
  const [locked, setLocked] = useState(true);
  const [running, setRunning] = useState(false);
  const [day, setDay] = useClock(running, 2, 27.3);
  const grab = useRef({ x: 0, lon: 0 });
  const [l0, b0] = mode === "earth" ? libration(day) : [lon, lat];
  const feature = FEATURES.find((f) => f[0] === find) ?? FEATURES[0];
  const facing = (flon: number, flat: number, clon: number, clat: number) =>
    Math.sin(clat * RAD) * Math.sin(flat * RAD) + Math.cos(clat * RAD) * Math.cos(flat * RAD) * Math.cos((flon - clon) * RAD);
  const nearSide = facing(feature[1], feature[2], 0, 0) > 0;
  const inView = facing(feature[1], feature[2], l0, b0) > 0;
  const seen = seenShare(mode === "earth" ? day : 0);

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, mode === "earth" ? "our model globe, as the Moon faces the Earth" : "our model globe, turned by hand");
    const cx = 225;
    const cy = 236;
    const R = 165;
    D.disc(ctx, cx, cy, R, "#c9cdd3");
    const proj = (flon: number, flat: number): [number, number, number] => {
      const dl = (flon - l0) * RAD;
      const x = Math.cos(flat * RAD) * Math.sin(dl);
      const y = Math.cos(b0 * RAD) * Math.sin(flat * RAD) - Math.sin(b0 * RAD) * Math.cos(flat * RAD) * Math.cos(dl);
      return [x, y, facing(flon, flat, l0, b0)];
    };
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();
    for (const [name, flon, flat, rad, kind] of FEATURES) {
      if (proj(flon, flat)[2] < -Math.sin(rad * RAD)) continue;
      // a small circle on the sphere around the feature's centre
      ctx.beginPath();
      for (let i = 0; i <= 24; i++) {
        const a = (i / 24) * 2 * Math.PI;
        const plat = flat + rad * Math.cos(a);
        const plon = flon + (rad * Math.sin(a)) / Math.max(0.2, Math.cos(flat * RAD));
        const [x, y, z] = proj(plon, plat);
        const k = z < 0 ? 1 / Math.max(0.001, Math.hypot(x, y)) : 1;
        if (i === 0) ctx.moveTo(cx + x * k * R, cy - y * k * R);
        else ctx.lineTo(cx + x * k * R, cy - y * k * R);
      }
      if (kind === "mare") {
        ctx.fillStyle = "#8b9199";
        ctx.fill();
      } else {
        ctx.strokeStyle = kind === "site" ? D.COL.bad : "#6f767f";
        ctx.lineWidth = kind === "site" ? 2.5 : 2;
        ctx.stroke();
      }
      if (name === find && proj(flon, flat)[2] > 0) {
        const [x, y] = proj(flon, flat);
        D.ring(ctx, cx + x * R, cy - y * R, Math.max(12, rad * 3 + 6), D.COL.accent, 3);
      }
    }
    // grid: equator and the meridian through the middle of the near side
    for (const pts of [Array.from({ length: 73 }, (_, i) => proj(i * 5 - 180, 0)), Array.from({ length: 37 }, (_, i) => proj(0, i * 5 - 90))]) {
      ctx.beginPath();
      let pen = false;
      for (const [x, y, z] of pts) {
        if (z <= 0) { pen = false; continue; }
        if (pen) ctx.lineTo(cx + x * R, cy - y * R);
        else ctx.moveTo(cx + x * R, cy - y * R);
        pen = true;
      }
      ctx.strokeStyle = "rgba(40,50,70,0.35)";
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
    D.circle(ctx, cx, cy, R, D.COL.line, 2);
    D.label(ctx, inView ? `${ctl("ringed")}: ${ctl(find)}` : `${ctl(find)}: ${ctl("on the side turned away")}`, cx, 418, { size: 12.5, color: inView ? D.COL.text : D.COL.amber, maxW: 420 });

    panelTitle(ctx, "the Moon's orbit from above (not to scale)", true);
    const ox = 675;
    const oy = 230;
    const OR = 130;
    D.circle(ctx, ox, oy, OR, D.alpha(D.COL.muted, 0.6), 1, [3, 5]);
    D.disc(ctx, ox, oy, 15, "#1f5d8f");
    D.label(ctx, "Earth", ox, oy + 30, { size: 12, color: D.COL.muted });
    const th = (day / 27.3) * 2 * Math.PI;
    const mx = ox + Math.cos(th) * OR;
    const my = oy - Math.sin(th) * OR;
    D.disc(ctx, mx, my, 20, "#c9cdd3");
    // the mark: the middle of the face that looks at Earth on day 0
    const markDir = locked ? Math.atan2(oy - my, ox - mx) : Math.PI;
    D.disc(ctx, mx + Math.cos(markDir) * 13, my + Math.sin(markDir) * 13, 5, D.COL.bad);
    D.label(ctx, locked ? "one turn for each orbit: the red mark always faces Earth" : "no turning at all: the red mark faces away after half an orbit", ox, 402, { size: 12, color: locked ? D.COL.muted : D.COL.amber, maxW: 410 });
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="A globe of the Moon with dark plains, ringed craters and the first landing site, turned by hand or shown as the Moon faces the Earth with its slow monthly nodding; beside it the Moon on its orbit with a red mark that shows which way one spot on it faces"
        drag={{
          free: true,
          grab: (p) => {
            if (mode !== "free" || p.x > 450) return false;
            grab.current = { x: p.x, lon };
            return true;
          },
          move: (p) => setLon(Math.round(((grab.current.lon - (p.x - grab.current.x) * 0.5 + 540) % 360) - 180)),
        }}
      />
      <Controls>
        <Segmented label="View" options={[{ value: "earth", label: "as seen from Earth" }, { value: "free", label: "turn the globe" }]} value={mode} onChange={setMode} />
        {mode === "free" ? (
          <>
            <Slider label="Longitude at the centre" min={-180} max={180} step={1} value={lon} onChange={setLon} fmt={(v) => `${v}°`} />
            <Slider label="Latitude at the centre" min={-60} max={60} step={1} value={lat} onChange={setLat} fmt={(v) => `${v}°`} />
          </>
        ) : (
          <>
            <Slider label="Day of the month" min={0} max={27.3} step={0.1} value={Math.round(day * 10) / 10} onChange={setDay} fmt={(v) => fmtNum(v, 1)} />
            <Actions
              actions={[
                { label: running ? "Pause" : "Run one month", onClick: () => setRunning(!running), active: running },
                { label: "↺ Back to day 0", onClick: () => { setRunning(false); setDay(0); } },
              ]}
            />
          </>
        )}
        <Select label="Find on the globe" options={FEATURES.map((f) => ({ value: f[0], label: f[0] }))} value={find} onChange={setFind} />
        <Toggle label="Moon turns once for each orbit" value={locked} onChange={setLocked} on="yes" off="no" />
      </Controls>
      <Readouts>
        <Readout label="Centre of the view" value={`${fmtNum(l0, 1)}°, ${fmtNum(b0, 1)}°`} />
        <Readout label="Chosen feature lies on the" value={nearSide ? "near side" : "far side"} />
        <Readout label="In view now" value={inView ? "yes" : "no"} tone={inView ? "good" : "amber"} />
        <Readout label="Surface seen from Earth so far" value={`${fmtNum(seen * 100, 0)} %`} />
        <Readout label="From Earth we would see" value={locked ? t("always the same face") : t("every side in turn")} tone={locked ? undefined : "amber"} />
      </Readouts>
    </>
  );
}

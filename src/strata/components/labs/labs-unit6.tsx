"use client";

import { useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Controls, PickSlider, Readout, Readouts, Segmented, Slider, useTl } from "@/strata/components/controls";
import { clamp } from "@/strata/lib/sim/helpers";
import * as D from "@/strata/lib/sim/draw";

type Pt = [number, number];

const LAYER_COLS = ["#5c6b7a", "#c8a26b", "#7a5c48", "#a9b0a4", "#b9875a", "#6b6258"];

/* =====================================================================
 * Lab 6.1 — Squeeze, stretch or shear a block of layers. Deep, hot rock
 * bends (ductile); cold rock near the surface breaks (brittle).
 * ===================================================================== */

type Stress = "squeeze" | "stretch" | "shear";
type Behaviour = "brittle" | "ductile";

const BX0 = 120;
const BX1 = 780;
const BY0 = 110;
const BY1 = 380;
const LAYER_H = 45;

/** Horizontal layers drawn far beyond the block, so translated copies still fill it. */
function drawLayers(ctx: CanvasRenderingContext2D, yShift = 0) {
  for (let k = -4; k < 12; k++) {
    const y = BY0 + k * LAYER_H + yShift;
    ctx.fillStyle = LAYER_COLS[((k % LAYER_COLS.length) + LAYER_COLS.length) % LAYER_COLS.length];
    ctx.fillRect(BX0 - 400, y, BX1 - BX0 + 800, LAYER_H);
  }
}

export function FoldFaultLab() {
  const tl = useTl();
  const [stress, setStress] = useState<Stress>("squeeze");
  const [beh, setBeh] = useState<Behaviour>("ductile");
  const [amount, setAmount] = useState(0.6);

  const a = amount;
  let structure = "";
  let setting = "";
  let change = "";
  if (stress === "squeeze") {
    structure = beh === "ductile" ? "folds: anticlines and synclines" : "reverse (thrust) fault";
    setting = "where plates collide: the Alps, the Himalaya";
    change = `${tl("shortened by")} ${Math.round((beh === "ductile" ? 0.3 : 0.12) * a * 100)} %`;
  } else if (stress === "stretch") {
    structure = beh === "ductile" ? "layers thin and neck (boudinage)" : "normal fault";
    setting = "where crust is pulled apart: the Rhine Graben, East Africa, mid-ocean ridges";
    change = `${tl("lengthened by")} ${Math.round((beh === "ductile" ? 0.15 : 0.1) * a * 100)} %`;
  } else {
    structure = beh === "ductile" ? "shear zone: layers dragged into an S" : "strike-slip fault";
    setting = "where plates slide past each other: the San Andreas Fault";
    change = `${tl("offset")} ${Math.round(a * 120 * 2)} m`;
  }

  const draw = (ctx: CanvasRenderingContext2D) => {
    D.panel(ctx, 14, 14, 872, 420);
    const xc = (BX0 + BX1) / 2;
    const yc = (BY0 + BY1) / 2;
    if (stress === "shear") {
      /* ---- map view: vertical beds striking north–south, cut by an east–west fault ---- */
      D.label(ctx, "map view, looking down", 450, 36, { size: 11, bold: true, color: D.COL.muted });
      const off = a * 120;
      const stripe = 55;
      for (let k = -8; k < 20; k++) {
        const col = LAYER_COLS[((k % LAYER_COLS.length) + LAYER_COLS.length) % LAYER_COLS.length];
        const pts: Pt[] = [];
        const back: Pt[] = [];
        for (let y = BY0; y <= BY1; y += 6) {
          const t = (y - yc) / 40;
          // brittle: a sharp step at the fault; ductile: a smooth S across a shear zone
          const shift = beh === "brittle" ? (y < yc ? off / 2 : -off / 2) : (off / 2) * -Math.tanh(t);
          pts.push([BX0 + k * stripe + shift, y]);
          back.push([BX0 + (k + 1) * stripe + shift, y]);
        }
        ctx.save();
        ctx.beginPath();
        ctx.rect(BX0, BY0, BX1 - BX0, BY1 - BY0);
        ctx.clip();
        D.poly(ctx, [...pts, ...back.reverse()], col);
        ctx.restore();
      }
      if (beh === "brittle") D.wire(ctx, [[BX0, yc], [BX1, yc]], "#f26d6d", 3);
      else {
        ctx.fillStyle = "rgba(242,109,109,0.12)";
        ctx.fillRect(BX0, yc - 40, BX1 - BX0, 80);
      }
      ctx.strokeStyle = "#243144";
      ctx.strokeRect(BX0, BY0, BX1 - BX0, BY1 - BY0);
      D.arrow(ctx, BX0 + 60, BY0 - 18, BX0 + 160, BY0 - 18, D.COL.amber, 3);
      D.arrow(ctx, BX1 - 60, BY1 + 18, BX1 - 160, BY1 + 18, D.COL.amber, 3);
      D.label(ctx, "N ↑", BX1 + 40, BY0 + 10, { size: 12, bold: true, color: D.COL.muted });
      D.label(ctx, beh === "brittle" ? "strike-slip fault" : "shear zone", BX1 + 50, yc, { size: 11, bold: true, color: D.COL.bad, maxW: 90 });
      return;
    }

    /* ---- cross-section ---- */
    D.label(ctx, "cross-section, side view", 450, 36, { size: 11, bold: true, color: D.COL.muted });
    const squeeze = stress === "squeeze";
    const arrowsAt = (l: number, r: number) => {
      const ay = yc;
      const L = 58;
      if (squeeze) {
        D.arrow(ctx, l - L, ay, l, ay, D.COL.amber, 4, 12);
        D.arrow(ctx, r + L, ay, r, ay, D.COL.amber, 4, 12);
      } else {
        D.arrow(ctx, l, ay, l - L, ay, D.COL.amber, 4, 12);
        D.arrow(ctx, r, ay, r + L, ay, D.COL.amber, 4, 12);
      }
    };
    if (beh === "ductile") {
      // sample each layer boundary through a smooth deformation
      const s = squeeze ? 1 - 0.3 * a : 1 + 0.15 * a;
      const amp = squeeze ? 55 * a : 0;
      const lam = 300 * s;
      const left = xc - (xc - BX0) * s;
      const right = xc + (BX1 - xc) * s;
      const h = LAYER_H / (squeeze ? 1 : s); // stretching thins the layers: area is kept
      // boundaries of each layer along X; when stretched, the stiff (even)
      // layers neck down between fat pods and the soft layers flow into the gaps
      const tops: Pt[][] = [[], [], [], [], [], []];
      const bots: Pt[][] = [[], [], [], [], [], []];
      for (let X = left; X <= right + 0.1; X += 4) {
        const neck = squeeze ? 0 : 0.75 * a * Math.max(0, Math.cos(((X - xc) / (120 * s)) * Math.PI)) ** 6;
        const wave = amp * Math.cos((2 * Math.PI * (X - xc)) / lam);
        const ys: Array<[number, number]> = [];
        for (let k = 0; k < 6; k++) {
          const y0 = yc + (k - 3) * h - wave;
          const n = k % 2 === 0 ? (neck * h) / 2 : 0;
          ys.push([y0 + n, y0 + h - n]);
        }
        for (let k = 0; k < 6; k++) {
          const t = k % 2 === 1 ? ys[k - 1][1] : ys[k][0];
          const bt = k % 2 === 1 && k < 5 ? ys[k + 1][0] : ys[k][1];
          tops[k].push([X, t]);
          bots[k].push([X, bt]);
        }
      }
      for (let k = 0; k < 6; k++) D.poly(ctx, [...tops[k], ...bots[k].reverse()], LAYER_COLS[k]);
      if (squeeze && a > 0.15) {
        const crest = yc - 3 * h;
        D.label(ctx, "anticline", xc, crest - amp - 14, { size: 12, bold: true, color: D.COL.text });
        for (const xs of [xc - lam / 2, xc + lam / 2]) {
          if (xs > left + 30 && xs < right - 30) D.label(ctx, "syncline", xs, crest + amp - 14, { size: 12, bold: true, color: D.COL.text });
        }
      }
      arrowsAt(left - 8, right + 8);
    } else {
      // brittle: one planar fault; the hanging wall slides along it
      const dip = squeeze ? 30 : 60;
      const r = (dip * Math.PI) / 180;
      const dir: Pt = [Math.cos(r), Math.sin(r)]; // down-dip, towards the right
      const slip = a * 110 * (squeeze ? -1 : 1); // + down-dip (normal), − up-dip (reverse)
      const L = 600;
      const p0: Pt = [xc - dir[0] * L, yc - dir[1] * L];
      const p1: Pt = [xc + dir[0] * L, yc + dir[1] * L];
      // footwall: below/left of the fault
      ctx.save();
      ctx.beginPath();
      ctx.rect(BX0, BY0 - 80, BX1 - BX0, BY1 - BY0 + 80);
      ctx.clip();
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]);
      ctx.lineTo(p1[0], p1[1]);
      ctx.lineTo(p1[0] - 2000, p1[1]);
      ctx.lineTo(p0[0] - 2000, p0[1]);
      ctx.closePath();
      ctx.clip();
      ctx.beginPath();
      ctx.rect(BX0, BY0, BX1 - BX0, BY1 - BY0);
      ctx.clip();
      drawLayers(ctx);
      ctx.restore();
      // hanging wall: above/right of the fault, moved along it
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]);
      ctx.lineTo(p1[0], p1[1]);
      ctx.lineTo(p1[0] + 2000, p1[1]);
      ctx.lineTo(p0[0] + 2000, p0[1]);
      ctx.closePath();
      ctx.clip();
      ctx.translate(dir[0] * slip, dir[1] * slip);
      ctx.beginPath();
      ctx.rect(BX0, BY0, BX1 - BX0 + 200, BY1 - BY0);
      ctx.clip();
      drawLayers(ctx);
      ctx.restore();
      ctx.restore();
      D.wire(ctx, [[xc - dir[0] * 160, yc - dir[1] * 160], [xc + dir[0] * 160, yc + dir[1] * 160]], "#f26d6d", 3);
      // slip arrows on either side of the fault
      const nrm: Pt = [-dir[1], dir[0]];
      const sgn = squeeze ? -1 : 1;
      D.arrow(ctx, xc + nrm[0] * -18 - dir[0] * 30 * sgn, yc + nrm[1] * -18 - dir[1] * 30 * sgn, xc + nrm[0] * -18 + dir[0] * 30 * sgn, yc + nrm[1] * -18 + dir[1] * 30 * sgn, "#fff", 2);
      D.label(ctx, "hanging wall", xc + 150, BY0 + 30, { size: 11, bold: true, color: "#fff" });
      D.label(ctx, "footwall", xc - 170, BY1 - 30, { size: 11, bold: true, color: "#fff" });
      D.label(ctx, `${tl("fault dips")} ${dip}°`, xc + dir[0] * 175 + 10, yc + dir[1] * 175, { size: 10, color: D.COL.bad, align: "left" });
    }
    if (beh === "brittle") arrowsAt(BX0 - 8, BX1 + 8);
    D.label(ctx, beh === "ductile" ? "deep and hot: rock bends" : "cold and near the surface: rock breaks", 450, 412, { size: 11, color: D.COL.muted });
  };

  return (
    <>
      <SimCanvas width={900} height={448} draw={draw} label="A block of rock layers being squeezed, stretched or sheared, folding or faulting depending on depth" />
      <Controls>
        <Segmented
          label="Stress"
          options={[
            { value: "squeeze", label: "squeeze" },
            { value: "stretch", label: "stretch" },
            { value: "shear", label: "shear sideways" },
          ]}
          value={stress}
          onChange={setStress}
        />
        <Segmented
          label="Rock behaves"
          options={[
            { value: "brittle", label: "brittle (shallow, cold)" },
            { value: "ductile", label: "ductile (deep, hot)" },
          ]}
          value={beh}
          onChange={setBeh}
        />
        <Slider label="Amount of strain" min={0} max={1} step={0.05} value={amount} onChange={setAmount} fmt={(v) => `${Math.round(v * 100)} %`} />
      </Controls>
      <Readouts>
        <Readout label="Structure" value={structure} tone="amber" />
        <Readout label="Change in length" value={change} />
        <Readout label="Where you find it" value={setting} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.2 — From map to cross-section. A geological map with dip symbols;
 * build the section along A–B by choosing the shape and the dip, then
 * check it against the real one.
 * ===================================================================== */

type Shape = "flat" | "east" | "west" | "anticline" | "syncline";

interface MapCase {
  shape: Shape;
  dip: number;
}

const MAP_CASES: MapCase[] = [
  { shape: "anticline", dip: 30 },
  { shape: "east", dip: 20 },
  { shape: "syncline", dip: 45 },
  { shape: "west", dip: 30 },
  { shape: "syncline", dip: 20 },
  { shape: "anticline", dip: 60 },
];

const DIPS = [10, 20, 30, 45, 60];
const UNIT_COLS = ["#5c6b7a", "#c8a26b", "#6b5040", "#a9b0a4", "#c4694a"];
const UNIT_NAMES = ["1 · oldest: slate", "2 · sandstone", "3 · shale", "4 · limestone", "5 · youngest: red sandstone"];
const MX0 = 40;
const MX1 = 560;
const T_PX = 26; // true thickness of each unit, px

/** Stratigraphic height of point (x, depth z) for a structure: higher = younger. */
function stratH(shape: Shape, dip: number, x: number, z: number) {
  const t = Math.tan((dip * Math.PI) / 180);
  const c = Math.cos((dip * Math.PI) / 180);
  const xh = (MX0 + MX1) / 2;
  const sabs = (v: number) => Math.sqrt(v * v + 900); // rounded hinge
  switch (shape) {
    case "flat":
      return -z;
    case "east":
      return (t * (x - MX0) - z) * c;
    case "west":
      return (t * (MX1 - x) - z) * c;
    case "anticline":
      return (t * sabs(x - xh) - z) * c;
    case "syncline":
      return (-t * sabs(x - xh) - z) * c;
  }
}

function caseOffset(m: MapCase) {
  // choose the zero of stratigraphic height so the map shows units 1–5
  const xh = (MX0 + MX1) / 2;
  if (m.shape === "anticline") return stratH(m.shape, m.dip, xh, 0) - T_PX * 0.5;
  if (m.shape === "syncline") return stratH(m.shape, m.dip, xh, 0) - T_PX * 4.5;
  if (m.shape === "east") return stratH(m.shape, m.dip, MX0, 0) - T_PX * 0.3;
  return stratH(m.shape, m.dip, MX1, 0) - T_PX * 0.3;
}

function unitAt(H: number, H0: number) {
  return clamp(Math.floor((H - H0) / T_PX), 0, 4);
}

const SHAPE_LABEL: Record<Shape, string> = {
  flat: "flat layers",
  east: "tilted, dipping east",
  west: "tilted, dipping west",
  anticline: "anticline (arch)",
  syncline: "syncline (trough)",
};

export function GeoMapLab() {
  const tl = useTl();
  const [ci, setCi] = useState(0);
  const [shape, setShape] = useState<Shape>("flat");
  const [dipI, setDipI] = useState(2);
  const [checked, setChecked] = useState(false);

  const M = MAP_CASES[ci];
  const H0 = caseOffset(M);
  const dip = DIPS[dipI];
  const shapeOk = shape === M.shape;
  const dipOk = dip === M.dip;

  const draw = (ctx: CanvasRenderingContext2D) => {
    /* ---- map ---- */
    const my0 = 44;
    const my1 = 194;
    D.panel(ctx, 14, 14, 572, 420);
    D.label(ctx, "geological map", 300, 30, { size: 11, bold: true, color: D.COL.text });
    for (let x = MX0; x < MX1; x += 2) {
      ctx.fillStyle = UNIT_COLS[unitAt(stratH(M.shape, M.dip, x + 1, 0), H0)];
      ctx.fillRect(x, my0, 2.5, my1 - my0);
    }
    ctx.strokeStyle = "#243144";
    ctx.strokeRect(MX0, my0, MX1 - MX0, my1 - my0);
    // section line
    const ly = (my0 + my1) / 2 + 30;
    D.wire(ctx, [[MX0 + 6, ly], [MX1 - 6, ly]], "#fff", 2);
    D.label(ctx, "A", MX0 + 14, ly - 12, { size: 13, bold: true, color: "#fff" });
    D.label(ctx, "B", MX1 - 14, ly - 12, { size: 13, bold: true, color: "#fff" });
    // dip symbols (strike north–south: a vertical line with a tick toward the dip)
    const xh = (MX0 + MX1) / 2;
    const symbols = M.shape === "anticline" || M.shape === "syncline" ? [MX0 + 80, MX1 - 80] : [MX0 + 130, MX1 - 150];
    for (const sx of symbols) {
      const sy = my0 + 34;
      let dirX = 0;
      if (M.shape === "east") dirX = 1;
      else if (M.shape === "west") dirX = -1;
      else if (M.shape === "anticline") dirX = sx < xh ? -1 : 1;
      else if (M.shape === "syncline") dirX = sx < xh ? 1 : -1;
      D.wire(ctx, [[sx, sy - 14], [sx, sy + 14]], "#111", 3);
      D.wire(ctx, [[sx, sy], [sx + dirX * 10, sy]], "#111", 3);
      D.label(ctx, `${M.dip}°`, sx + dirX * 24, sy, { size: 12, bold: true, color: "#111" });
    }
    D.label(ctx, "N ↑", MX1 - 20, my0 + 14, { size: 11, bold: true, color: "#111" });

    /* ---- section ---- */
    const sy0 = 236;
    const sy1 = 410;
    D.label(ctx, checked ? "your section (outline: the real one)" : "your section along A–B", 300, 222, { size: 11, bold: true, color: D.COL.text });
    const uH0 = (() => {
      // align the user's section with the map at the surface: use the same unit
      // pattern at A, which the map shows
      return H0 - stratH(M.shape, M.dip, MX0, 0) + stratH(shape, dip, MX0, 0);
    })();
    for (let x = MX0; x < MX1; x += 3) {
      for (let z = 0; z < sy1 - sy0; z += 3) {
        const u = unitAt(stratH(shape, dip, x + 1.5, z + 1.5), uH0);
        ctx.fillStyle = UNIT_COLS[u];
        ctx.fillRect(x, sy0 + z, 3.5, 3.5);
      }
    }
    if (checked) {
      // the true contacts, as white outlines
      ctx.fillStyle = "rgba(255,255,255,0.9)";
      for (let x = MX0; x < MX1; x += 2) {
        let prev = unitAt(stratH(M.shape, M.dip, x, 0), H0);
        for (let z = 1; z < sy1 - sy0; z += 1) {
          const u = unitAt(stratH(M.shape, M.dip, x, z), H0);
          if (u !== prev) ctx.fillRect(x, sy0 + z, 2, 2);
          prev = u;
        }
      }
    }
    ctx.strokeStyle = "#243144";
    ctx.strokeRect(MX0, sy0, MX1 - MX0, sy1 - sy0);
    D.label(ctx, "A", MX0 - 12, sy0 + 6, { size: 12, bold: true, color: D.COL.text });
    D.label(ctx, "B", MX1 + 12, sy0 + 6, { size: 12, bold: true, color: D.COL.text });

    /* ---- legend ---- */
    const lx = 600;
    D.panel(ctx, lx, 14, 286, 420);
    D.label(ctx, "key", lx + 143, 30, { size: 11, bold: true, color: D.COL.text });
    for (let u = 4; u >= 0; u--) {
      const y = 60 + (4 - u) * 30;
      ctx.fillStyle = UNIT_COLS[u];
      ctx.fillRect(lx + 16, y - 10, 30, 20);
      D.label(ctx, UNIT_NAMES[u], lx + 56, y, { size: 11, align: "left", color: D.COL.text, maxW: 220 });
    }
    // dip symbol key
    const ky = 230;
    D.wire(ctx, [[lx + 30, ky - 14], [lx + 30, ky + 14]], D.COL.text, 3);
    D.wire(ctx, [[lx + 30, ky], [lx + 40, ky]], D.COL.text, 3);
    D.label(ctx, "30°", lx + 54, ky, { size: 11, bold: true, color: D.COL.text });
    D.wrapText(
      ctx,
      "Strike and dip: the long line is the strike, the direction of a horizontal line on the bed. The tick points the way the bed slopes down; the number is the dip, its angle below horizontal.",
      lx + 16,
      ky + 32,
      256,
      15,
      { size: 10, color: D.COL.muted }
    );
  };

  const verdict = !checked ? "build the section, then check it" : shapeOk && dipOk ? "correct: your section matches" : shapeOk ? "right shape, wrong dip" : "not this shape";
  const clue = !checked
    ? "Where are the oldest rocks on the map? Which way do the dip ticks point?"
    : shapeOk && dipOk
      ? M.shape === "anticline"
        ? "Oldest in the middle, dips pointing away from it: an anticline."
        : M.shape === "syncline"
          ? "Youngest in the middle, dips pointing towards it: a syncline."
          : "Units get younger in the direction the beds dip: tilted layers."
      : shapeOk
        ? "Read the number beside the dip symbols. Steeper beds also make narrower bands on the map."
        : "Look at where the oldest unit crops out, and which way the dip ticks point.";

  return (
    <>
      <SimCanvas width={900} height={448} draw={draw} label="A geological map with a section line A–B and dip symbols, and the cross-section you build beneath it" />
      <Controls>
        <Segmented
          label="Structure"
          options={(["flat", "east", "west", "anticline", "syncline"] as Shape[]).map((s) => ({ value: s, label: SHAPE_LABEL[s] }))}
          value={shape}
          onChange={(v) => {
            setShape(v);
            setChecked(false);
          }}
        />
        <PickSlider
          label="Dip"
          values={DIPS}
          index={dipI}
          onChange={(i) => {
            setDipI(i);
            setChecked(false);
          }}
          fmt={(v) => `${v}°`}
        />
        <div className="ctl-row">
          <button type="button" className="btn small" onClick={() => setChecked(true)}>
            {tl("✓ Check my section")}
          </button>{" "}
          <button
            type="button"
            className="btn small secondary"
            onClick={() => {
              setCi((i) => (i + 1) % MAP_CASES.length);
              setShape("flat");
              setChecked(false);
            }}
          >
            {tl("🗺 Next map")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Map" value={`${ci + 1} / ${MAP_CASES.length}`} />
        <Readout label="Verdict" value={verdict} tone={checked ? (shapeOk && dipOk ? "good" : "warn") : undefined} />
        <Readout label="Clue" value={clue} tone="amber" />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.3 — Strike and dip trainer. A tilted bed seen in 3-D. Read its
 * strike (compass bearing of a horizontal line on it) and dip (angle and
 * direction of steepest slope), using the right-hand rule.
 * ===================================================================== */

const OUTCROPS: Array<[number, number]> = [
  [30, 25],
  [120, 40],
  [200, 15],
  [300, 60],
  [75, 50],
  [160, 30],
  [250, 35],
];

type V3 = [number, number, number];

function project(v: V3, cx: number, cy: number, s: number): Pt {
  // view from the south-south-west, looking down at 30°
  const th = (-25 * Math.PI) / 180;
  const el = (30 * Math.PI) / 180;
  const x1 = v[0] * Math.cos(th) - v[1] * Math.sin(th);
  const y1 = v[0] * Math.sin(th) + v[1] * Math.cos(th);
  return [cx + s * x1, cy - s * (v[2] * Math.cos(el) + y1 * Math.sin(el))];
}

function planeCorners(strike: number, dip: number, lift: number): V3[] {
  const sr = (strike * Math.PI) / 180;
  const dr = (dip * Math.PI) / 180;
  const s: V3 = [Math.sin(sr), Math.cos(sr), 0];
  const ddir = sr + Math.PI / 2; // right-hand rule: dips to the right of the strike
  const d: V3 = [Math.sin(ddir) * Math.cos(dr), Math.cos(ddir) * Math.cos(dr), -Math.sin(dr)];
  const c: V3 = [0, 0, lift];
  const a = 0.85;
  const b = 0.6;
  const p = (i: number, j: number): V3 => [c[0] + i * a * s[0] + j * b * d[0], c[1] + i * a * s[1] + j * b * d[1], c[2] + i * a * s[2] + j * b * d[2]];
  return [p(-1, -1), p(1, -1), p(1, 1), p(-1, 1)];
}

const COMPASS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
const compass = (deg: number) => COMPASS[Math.round((((deg % 360) + 360) % 360) / 45) % 8];
const bearing = (deg: number) => String(((Math.round(deg) % 360) + 360) % 360).padStart(3, "0");

function angDiff(a: number, b: number) {
  const d = Math.abs((((a - b) % 360) + 360) % 360);
  return Math.min(d, 360 - d);
}

export function StrikeDipLab() {
  const tl = useTl();
  const [oi, setOi] = useState(0);
  const [strike, setStrike] = useState(0);
  const [dip, setDip] = useState(30);
  const [helpers, setHelpers] = useState<"on" | "off">("off");
  const [checked, setChecked] = useState(false);

  const [tS, tD] = OUTCROPS[oi];
  const strikeOk = angDiff(strike, tS) <= 10;
  const dipOk = Math.abs(dip - tD) <= 5;

  const draw = (ctx: CanvasRenderingContext2D) => {
    D.panel(ctx, 14, 14, 600, 420);
    const cx = 310;
    const cy = 270;
    const sc = 170;
    const P = (v: V3) => project(v, cx, cy, sc);
    // ground with a grid
    const g = 1.2;
    D.poly(ctx, [P([-g, -g, 0]), P([g, -g, 0]), P([g, g, 0]), P([-g, g, 0])], "#1d2a1f");
    for (let k = -g; k <= g + 1e-6; k += 0.4) {
      D.wire(ctx, [P([k, -g, 0]), P([k, g, 0])], "rgba(140,170,140,0.25)", 1);
      D.wire(ctx, [P([-g, k, 0]), P([g, k, 0])], "rgba(140,170,140,0.25)", 1);
    }
    // the outcrop: the bed's upper surface
    const lift = 0.55;
    const real = planeCorners(tS, tD, lift);
    // posts down to the ground make the tilt readable
    for (const c of real) {
      D.dashed(ctx, [P(c), P([c[0], c[1], 0])], "rgba(220,220,220,0.35)", 1, [3, 3]);
      D.dot(ctx, P([c[0], c[1], 0])[0], P([c[0], c[1], 0])[1], 2.5, "rgba(220,220,220,0.5)");
    }
    D.poly(ctx, real.map(P), "rgba(200,162,107,0.92)", "#6e5236", 2);
    // bedding lines parallel to strike
    for (let j = -0.6; j <= 0.6; j += 0.3) {
      const a = planeCorners(tS, tD, lift);
      const m0: V3 = [a[0][0] + (a[3][0] - a[0][0]) * (j / 1.2 + 0.5), a[0][1] + (a[3][1] - a[0][1]) * (j / 1.2 + 0.5), a[0][2] + (a[3][2] - a[0][2]) * (j / 1.2 + 0.5)];
      const m1: V3 = [a[1][0] + (a[2][0] - a[1][0]) * (j / 1.2 + 0.5), a[1][1] + (a[2][1] - a[1][1]) * (j / 1.2 + 0.5), a[1][2] + (a[2][2] - a[1][2]) * (j / 1.2 + 0.5)];
      D.wire(ctx, [P(m0), P(m1)], "rgba(110,82,54,0.45)", 1);
    }
    if (helpers === "on") {
      // strike line: horizontal on the bed; dip arrow: steepest way down
      const sr = (tS * Math.PI) / 180;
      const dd = sr + Math.PI / 2;
      const dr = (tD * Math.PI) / 180;
      D.dashed(ctx, [P([-0.8 * Math.sin(sr), -0.8 * Math.cos(sr), lift]), P([0.8 * Math.sin(sr), 0.8 * Math.cos(sr), lift])], D.COL.amber, 3, [8, 5]);
      const a0 = P([0, 0, lift]);
      const a1 = P([0.5 * Math.sin(dd) * Math.cos(dr), 0.5 * Math.cos(dd) * Math.cos(dr), lift - 0.5 * Math.sin(dr)]);
      D.arrow(ctx, a0[0], a0[1], a1[0], a1[1], D.COL.sky, 3, 10);
      const sp = P([0.9 * Math.sin(sr), 0.9 * Math.cos(sr), lift]);
      D.label(ctx, "strike line (horizontal)", sp[0], sp[1] - 12, { size: 11, bold: true, color: D.COL.amber });
      D.label(ctx, "dip: steepest way down", a1[0], a1[1] + 14, { size: 11, bold: true, color: D.COL.sky });
    }
    // a compass rose on the front corner of the ground, clear of the bed
    const rc: V3 = [-0.85, -0.85, 0];
    const o = P(rc);
    for (const [lab, dx, dy] of [
      ["N", 0, 1],
      ["E", 1, 0],
      ["S", 0, -1],
      ["W", -1, 0],
    ] as Array<[string, number, number]>) {
      const tip = P([rc[0] + dx * 0.28, rc[1] + dy * 0.28, 0]);
      const lp = P([rc[0] + dx * 0.42, rc[1] + dy * 0.42, 0]);
      D.arrow(ctx, o[0], o[1], tip[0], tip[1], lab === "N" ? D.COL.bad : "rgba(221,230,240,0.7)", 2, 7);
      D.label(ctx, lab, lp[0], lp[1], { size: 13, bold: true, color: lab === "N" ? D.COL.bad : D.COL.text });
    }
    // the reading being entered, as an outline
    const guess = planeCorners(strike, dip, lift);
    D.wire(ctx, [...guess.map(P), P(guess[0])], D.COL.accent, 2);
    D.label(ctx, "green outline: your reading", 310, 34, { size: 11, color: D.COL.accent });

    /* ---- the map symbol for the reading ---- */
    const mx = 750;
    const my = 160;
    D.panel(ctx, 630, 14, 256, 420);
    D.label(ctx, "on a map", mx, 34, { size: 11, bold: true, color: D.COL.text });
    D.ring(ctx, mx, my, 90, "#33445e", 1);
    D.label(ctx, "N", mx, my - 104, { size: 12, bold: true, color: D.COL.bad });
    const sr = (strike * Math.PI) / 180;
    const sx = Math.sin(sr);
    const sy = -Math.cos(sr);
    D.wire(ctx, [[mx - sx * 50, my - sy * 50], [mx + sx * 50, my + sy * 50]], D.COL.text, 4);
    const dr = sr + Math.PI / 2;
    D.wire(ctx, [[mx, my], [mx + Math.sin(dr) * 18, my - Math.cos(dr) * 18]], D.COL.text, 4);
    D.label(ctx, `${dip}°`, mx + Math.sin(dr) * 38, my - Math.cos(dr) * 38, { size: 13, bold: true, color: D.COL.text });
    D.label(ctx, `${bearing(strike)}/${String(dip).padStart(2, "0")}`, mx, 290, { size: 22, bold: true, mono: true, color: D.COL.accent });
    D.label(ctx, `${tl("dips towards")} ${tl(compass(strike + 90))}`, mx, 318, { size: 12, color: D.COL.text });
    D.wrapText(ctx, "Right-hand rule: face along the strike with the bed sloping down to your right.", 644, 350, 228, 15, { size: 10, color: D.COL.muted });
  };

  const verdict = !checked
    ? "line up the outline, then check"
    : strikeOk && dipOk
      ? "correct reading"
      : !strikeOk && angDiff(strike, tS + 180) <= 10
        ? "strike reversed: use the right-hand rule"
        : !strikeOk
          ? "strike off by more than 10°"
          : "dip off by more than 5°";

  return (
    <>
      <SimCanvas width={900} height={448} draw={draw} label="A tilted bed of rock in 3-D above a compass, with your strike and dip reading drawn as an outline and as a map symbol" />
      <Controls>
        <Slider
          label="Strike (bearing)"
          min={0}
          max={355}
          step={5}
          value={strike}
          onChange={(v) => {
            setStrike(v);
            setChecked(false);
          }}
          fmt={(v) => `${bearing(v)}°`}
        />
        <Slider
          label="Dip"
          min={0}
          max={90}
          step={5}
          value={dip}
          onChange={(v) => {
            setDip(v);
            setChecked(false);
          }}
          fmt={(v) => `${v}°`}
        />
        <Segmented
          label="Helper lines"
          options={[
            { value: "off", label: "hidden" },
            { value: "on", label: "shown" },
          ]}
          value={helpers}
          onChange={setHelpers}
        />
        <div className="ctl-row">
          <button type="button" className="btn small" onClick={() => setChecked(true)}>
            {tl("✓ Check my reading")}
          </button>{" "}
          <button
            type="button"
            className="btn small secondary"
            onClick={() => {
              setOi((i) => (i + 1) % OUTCROPS.length);
              setChecked(false);
            }}
          >
            {tl("Next outcrop →")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Your reading" value={`${bearing(strike)}/${String(dip).padStart(2, "0")}`} />
        <Readout label="Verdict" value={verdict} tone={checked ? (strikeOk && dipOk ? "good" : "warn") : undefined} />
        <Readout label="True reading" value={checked ? `${bearing(tS)}/${String(tD).padStart(2, "0")} · ${tl("dips towards")} ${tl(compass(tS + 90))}` : "hidden"} />
      </Readouts>
    </>
  );
}

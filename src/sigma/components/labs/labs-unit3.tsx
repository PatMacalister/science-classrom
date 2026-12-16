"use client";

import { useRef, useState } from "react";
import { hitRadius, type PointerInfo, type SimView } from "@/shared/SimCanvas";
import { Actions, Controls, Readout, Readouts, Segmented, Slider, T, Toggle, useTl } from "@/sigma/components/controls";
import { focusRing, useCanvasKeys } from "@/sigma/components/labs/keys";
import { LabCanvas, SeedBar, SeedReadout, backdrop, useSeed, type Region } from "@/sigma/components/labs/common";
import { correlation, leastSquares, sumSquares } from "@/sigma/lib/stats/describe";
import { TWO_DICE_P, lineData, rollTwoDice, sameRSets, tenthMeans, twoTests, type Pt } from "@/sigma/lib/stats/sims";
import { clamp, fmtNum, fmtPct, fmtSigned } from "@/sigma/lib/sim/helpers";
import { tl as ctl } from "@/sigma/lib/labStrings";
import * as D from "@/sigma/lib/sim/draw";
import * as P from "@/sigma/lib/sim/plot";

/* The phone layouts of this unit's labs: the parts of the 900 × 440 design that LabCanvas stacks (see Region in common.tsx). */
const R_CORRELATION: Region[] = [
  { x: 110, y: 20, w: 500, h: 412, padL: 52, padR: 18, sy: 0.8 },
  { x: 650, y: 78, w: 230, h: 302, padL: 20, padR: 20, sy: 0.62 },
];
// the squares on the residuals stay square
const R_REGRESSION: Region[] = [
  { x: 80, y: 16, w: 380, h: 432, padL: 52, padR: 6, square: true },
  { x: 600, y: 28, w: 250, h: 374, padL: 14, padR: 14, sy: 0.62 },
];
const R_RTM: Region[] = [
  { x: 90, y: 16, w: 440, h: 390, padL: 58, padR: 14, sy: 0.85, legend: true },
  { x: 570, y: 66, w: 300, h: 334, padL: 8, padR: 8, sy: 0.8 },
];
const R_TALLY: Region[] = [
  { x: 70, y: 16, w: 380, h: 400, padL: 44, padR: 12, sy: 0.8 },
  { x: 540, y: 16, w: 310, h: 400, padL: 40, padR: 18, sy: 0.8 },
];

/* =====================================================================
 * Lab 3.1 — Drag the cloud. A scatter plot whose points can be moved,
 * with r recomputed at once, and four invented sets that share the same
 * r and look nothing alike.
 * ===================================================================== */

type SetId = "cloud" | "curve" | "outlier" | "clumps";

let setsCache: Record<SetId, Pt[]> | null = null;
function sets(): Record<SetId, Pt[]> {
  setsCache ??= sameRSets(0.7);
  return setsCache;
}

const SC: P.Frame = { x: 110, y: 36, w: 500, h: 340, x0: 0, x1: 100, y0: 0, y1: 100 };
const SC_SCENE =
  "A scatter plot of points that can be dragged, with the correlation coefficient r beside it and, if switched on, the least-squares line through the points";
const SC_KEYS =
  "Arrow keys move the selected point by 1, with Shift by 5; N or Enter selects the next point, P the previous one";

function strength(r: number): string {
  const a = Math.abs(r);
  if (!isFinite(r)) return "not defined";
  if (a < 0.1) return "no straight-line trend";
  const size = a < 0.4 ? "weak" : a < 0.7 ? "moderate" : "strong";
  return `${size}, ${r > 0 ? "rising" : "falling"}`;
}

export function CorrelationLab() {
  const [id, setId] = useState<SetId>("cloud");
  const [pts, setPts] = useState<Pt[]>(() => sets().cloud);
  const [sel, setSel] = useState(0);
  const [showLine, setShowLine] = useState(false);
  const drag = useRef(-1);
  const cur = Math.min(sel, pts.length - 1);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const r = correlation(xs, ys);
  const fit = leastSquares(xs, ys);

  const move = (i: number, x: number, y: number) =>
    setPts(pts.map((p, k): Pt => (k === i ? [clamp(Math.round(x * 10) / 10, 0, 100), clamp(Math.round(y * 10) / 10, 0, 100)] : p)));
  const keys = useCanvasKeys(SC_SCENE, SC_KEYS, (key, shift) => {
    const step = shift ? 5 : 1;
    const [x, y] = pts[cur];
    switch (key) {
      case "arrowleft":
        move(cur, x - step, y);
        return true;
      case "arrowright":
        move(cur, x + step, y);
        return true;
      case "arrowup":
        move(cur, x, y + step);
        return true;
      case "arrowdown":
        move(cur, x, y - step);
        return true;
      case "n":
      case "enter":
        setSel((cur + 1) % pts.length);
        return true;
      case "p":
        setSel((cur + pts.length - 1) % pts.length);
        return true;
      default:
        return false;
    }
  });

  const pick = (p: PointerInfo): number => {
    let best = -1;
    let bestD = hitRadius(p, 14);
    pts.forEach(([x, y], i) => {
      const d = Math.hypot(p.x - P.px(SC, x), p.y - P.py(SC, y));
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    return best;
  };

  const draw = (ctx: CanvasRenderingContext2D, _dt: number, _t: number, view: SimView) => {
    backdrop(ctx);
    P.axes(ctx, SC, { xTicks: [0, 20, 40, 60, 80, 100], yTicks: [0, 20, 40, 60, 80, 100], xLabel: "x", yLabel: "y" });
    if (showLine && isFinite(r)) P.line(ctx, SC, [[0, fit.intercept], [100, fit.intercept + 100 * fit.slope]], D.COL.good, 2);
    pts.forEach(([x, y], i) => {
      D.dot(ctx, P.px(SC, x), P.py(SC, y), 8, i === cur ? D.COL.accent : D.COL.s1);
      D.ring(ctx, P.px(SC, x), P.py(SC, y), 8, "rgba(7,11,20,0.9)", 1.5);
    });
    if (keys.focused) focusRing(ctx, P.px(SC, pts[cur][0]), P.py(SC, pts[cur][1]), 12, view.scale);
    D.label(ctx, "correlation", 760, 110, { size: 14, color: D.COL.muted, maxW: 220 });
    D.label(ctx, `r = ${fmtNum(r, 2)}`, 760, 150, { size: 30, bold: true, mono: true, color: D.COL.accent, maxW: 230 });
    D.label(ctx, strength(r), 760, 190, { size: 14, maxW: 230 });
    // r on a scale from −1 to +1
    D.wire(ctx, [[660, 240], [860, 240]], D.COL.line, 3);
    [-1, 0, 1].forEach((v) => {
      D.wire(ctx, [[760 + v * 100, 233], [760 + v * 100, 247]], D.COL.line, 2);
      D.label(ctx, v === 0 ? "0" : v < 0 ? "−1" : "+1", 760 + v * 100, 262, { size: 12, color: D.COL.muted, mono: true });
    });
    if (isFinite(r)) D.dot(ctx, 760 + r * 100, 240, 8, D.COL.accent);
    D.wrapText(ctx, "All four sets have r = 0.70 before you move a point (invented data).", 660, 310, 210, 18, { size: 12, color: D.COL.muted });
  };

  return (
    <>
      <div {...keys.wrap}>
        <LabCanvas
          regions={R_CORRELATION}
          draw={draw}
          label={SC_SCENE}
          onPointerDown={(p) => {
            const hit = pick(p);
            drag.current = hit;
            if (hit >= 0) setSel(hit);
            // a touch beside every point scrolls the page
            return hit >= 0;
          }}
          onPointerMove={(p) => {
            if (drag.current >= 0) move(drag.current, P.ux(SC, p.x), P.uy(SC, p.y));
          }}
          onPointerUp={() => {
            drag.current = -1;
          }}
        />
      </div>
      <Controls>
        <Segmented
          label="Points (same r, different picture)"
          options={[
            { value: "cloud", label: "Even cloud" },
            { value: "curve", label: "Curve" },
            { value: "outlier", label: "One far point" },
            { value: "clumps", label: "Two clumps" },
          ]}
          value={id}
          onChange={(v) => {
            setId(v);
            setPts(sets()[v]);
            setSel(v === "outlier" ? 11 : 0);
          }}
        />
        <Slider label="Selected point: x" min={0} max={100} step={1} value={Math.round(pts[cur][0])} onChange={(v) => move(cur, v, pts[cur][1])} />
        <Slider label="Selected point: y" min={0} max={100} step={1} value={Math.round(pts[cur][1])} onChange={(v) => move(cur, pts[cur][0], v)} />
        <Actions
          label="Points"
          actions={[
            { label: "Next point", onClick: () => setSel((cur + 1) % pts.length) },
            {
              label: "Add a point",
              onClick: () => {
                setPts([...pts, [50, 50]]);
                setSel(pts.length);
              },
              disabled: pts.length >= 24,
            },
            {
              label: "Remove the selected point",
              onClick: () => {
                setPts(pts.filter((_, i) => i !== cur));
                setSel(Math.max(0, cur - 1));
              },
              disabled: pts.length <= 3,
            },
            { label: "↺ Reset", onClick: () => setPts(sets()[id]) },
          ]}
        />
        <Toggle label="Least-squares line" value={showLine} onChange={setShowLine} on="shown" off="hidden" />
      </Controls>
      <Readouts>
        <Readout label="Points" value={String(pts.length)} />
        <Readout label="Correlation r" value={fmtNum(r, 3)} tone="amber" />
        <Readout label="r²" value={fmtNum(r * r, 3)} />
        <Readout label="In words" value={strength(r)} />
        <Readout label="Selected point" value={`(${fmtNum(pts[cur][0], 0)} | ${fmtNum(pts[cur][1], 0)})`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.2 — Fit a line by hand. A line with two handles is laid through
 * invented data; every residual is drawn as a square, and the total area
 * is compared with the smallest possible one.
 * ===================================================================== */

const RG: P.Frame = { x: 80, y: 30, w: 360, h: 360, x0: 0, x1: 100, y0: 0, y1: 100 };
const RG_SCENE =
  "A scatter plot with a straight line that has a handle at each end; every point is joined to the line by a square whose side is its vertical distance, and bars beside the plot compare the total area of the squares with the smallest possible total";
const RG_KEYS =
  "Up and down arrows move the selected end of the line by 1, with Shift by 5; left and right arrows select the left or the right end";

export function RegressionLab() {
  const s = useSeed();
  const [ends, setEnds] = useState<[number, number]>([50, 50]);
  const [handle, setHandle] = useState(0);
  const [showBest, setShowBest] = useState(false);
  const drag = useRef(-1);
  const pts = lineData(14, s.seed);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const fit = leastSquares(xs, ys);
  const slope = (ends[1] - ends[0]) / 100;
  const icpt = ends[0];
  const mine = sumSquares(xs, ys, slope, icpt);
  const over = mine / fit.sse - 1;

  const setEnd = (i: number, v: number) => setEnds(i === 0 ? [clamp(Math.round(v), -20, 120), ends[1]] : [ends[0], clamp(Math.round(v), -20, 120)]);
  const keys = useCanvasKeys(RG_SCENE, RG_KEYS, (key, shift) => {
    switch (key) {
      case "arrowup":
        setEnd(handle, ends[handle] + (shift ? 5 : 1));
        return true;
      case "arrowdown":
        setEnd(handle, ends[handle] - (shift ? 5 : 1));
        return true;
      case "arrowleft":
        setHandle(0);
        return true;
      case "arrowright":
        setHandle(1);
        return true;
      default:
        return false;
    }
  });
  const handleXY = (i: number): [number, number] => [P.px(RG, i === 0 ? 0 : 100), P.py(RG, clamp(ends[i], 0, 100))];
  /** The handle under the pointer (within a finger's reach), or -1. */
  const nearHandle = (p: PointerInfo): number => {
    const d0 = Math.hypot(p.x - handleXY(0)[0], p.y - handleXY(0)[1]);
    const d1 = Math.hypot(p.x - handleXY(1)[0], p.y - handleXY(1)[1]);
    return Math.min(d0, d1) < hitRadius(p, 22) ? (d0 <= d1 ? 0 : 1) : -1;
  };
  /** A press beside the handles: the end on that half of the plot comes to the pointer and is held. */
  const jumpTo = (p: PointerInfo) => {
    const i = p.x < RG.x + RG.w / 2 ? 0 : 1;
    drag.current = i;
    setHandle(i);
    if (p.x >= RG.x - 30 && p.x <= RG.x + RG.w + 30) setEnd(i, P.uy(RG, p.y));
  };

  const draw = (ctx: CanvasRenderingContext2D, _dt: number, _t: number, view: SimView) => {
    backdrop(ctx);
    P.axes(ctx, RG, { xTicks: [0, 20, 40, 60, 80, 100], yTicks: [0, 20, 40, 60, 80, 100], xLabel: "x", yLabel: "y" });
    ctx.save();
    ctx.beginPath();
    ctx.rect(RG.x, RG.y, RG.w + 60, RG.h);
    ctx.clip();
    // one square per point: its side is the vertical distance to your line
    pts.forEach(([x, y]) => {
      const res = y - (icpt + slope * x);
      const side = Math.abs(res) * (RG.h / 100);
      const yTop = P.py(RG, Math.max(y, icpt + slope * x));
      ctx.fillStyle = D.alpha(D.COL.accent, 0.22);
      ctx.strokeStyle = D.alpha(D.COL.accent, 0.8);
      ctx.lineWidth = 1;
      ctx.fillRect(P.px(RG, x), yTop, side, side);
      ctx.strokeRect(P.px(RG, x), yTop, side, side);
    });
    ctx.restore();
    if (showBest) P.line(ctx, RG, [[0, fit.intercept], [100, fit.intercept + 100 * fit.slope]], D.COL.good, 2.5, [7, 4]);
    P.line(ctx, RG, [[0, ends[0]], [100, ends[1]]], D.COL.accent, 3);
    pts.forEach(([x, y]) => P.mark(ctx, RG, x, y, D.COL.s1, 5));
    [0, 1].forEach((i) => {
      const [hx, hy] = handleXY(i);
      D.dot(ctx, hx, hy, 10, D.COL.accent);
      D.ring(ctx, hx, hy, 10, D.COL.text, 2);
      if (keys.focused && handle === i) focusRing(ctx, hx, hy, 14, view.scale);
    });
    // the two totals as bars
    const top = Math.max(mine, fit.sse) * 1.1;
    const bf: P.Frame = { x: 600, y: 70, w: 250, h: 290, x0: 0, x1: 2, y0: 0, y1: top };
    P.axes(ctx, bf, { title: "total area of the squares", grid: false });
    const totals: Array<[string, number, string]> = [
      ["your line", mine, D.COL.accent],
      ["smallest possible", fit.sse, D.COL.good],
    ];
    totals.forEach(([name, v, color], i) => {
      const x = P.px(bf, i + 0.18);
      const w = P.px(bf, i + 0.82) - x;
      ctx.fillStyle = color;
      ctx.fillRect(x, P.py(bf, v), w, P.py(bf, 0) - P.py(bf, v));
      D.label(ctx, name, x + w / 2, bf.y + bf.h + 18, { size: 12, maxW: 120 });
      D.label(ctx, fmtNum(v, 0), x + w / 2, P.py(bf, v) - 12, { size: 13, bold: true, mono: true });
    });
  };

  return (
    <>
      <div {...keys.wrap}>
        <LabCanvas
          regions={R_REGRESSION}
          draw={draw}
          label={RG_SCENE}
          onPointerDown={(p) => {
            const hit = nearHandle(p);
            if (hit < 0 && (p.pointerType === "touch" || p.pointerType === "pen")) {
              // a finger beside both handles scrolls the page; a tap there is handled in onTap
              drag.current = -1;
              return false;
            }
            if (hit >= 0) {
              drag.current = hit;
              setHandle(hit);
            } else jumpTo(p);
          }}
          onTap={(p) => {
            jumpTo(p);
            drag.current = -1;
          }}
          onPointerMove={(p) => {
            if (drag.current >= 0) setEnd(drag.current, P.uy(RG, p.y));
          }}
          onPointerUp={() => {
            drag.current = -1;
          }}
        />
      </div>
      <Controls>
        <Slider label="Left end of your line (at x = 0)" min={-20} max={120} step={1} value={ends[0]} onChange={(v) => setEnd(0, v)} />
        <Slider label="Right end of your line (at x = 100)" min={-20} max={120} step={1} value={ends[1]} onChange={(v) => setEnd(1, v)} />
        <Toggle label="Least-squares line" value={showBest} onChange={setShowBest} on="shown" off="hidden" />
        <SeedBar s={s} label="New data" />
      </Controls>
      <Readouts>
        <Readout label="Your line" value={`ŷ = ${fmtNum(icpt, 1)} ${slope < 0 ? "−" : "+"} ${Math.abs(slope).toFixed(2)} · x`} />
        <Readout label="Your sum of squares" value={fmtNum(mine, 0)} tone="amber" />
        <Readout label="Smallest possible" value={fmtNum(fit.sse, 0)} tone="good" />
        <Readout label="Above the minimum by" value={fmtPct(over, 0)} tone={over < 0.05 ? "good" : undefined} />
        {showBest ? <Readout label="Least-squares line" value={`ŷ = ${fmtNum(fit.intercept, 1)} ${fit.slope < 0 ? "−" : "+"} ${Math.abs(fit.slope).toFixed(2)} · x`} /> : null}
        {showBest ? <Readout label="r²" value={fmtNum(fit.r * fit.r, 2)} /> : null}
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.2b — Regression to the mean. 200 invented people sit two tests;
 * each score is skill plus luck. The best and the worst tenth of the
 * first test are followed to the second.
 * ===================================================================== */

export function RtmLab() {
  const s = useSeed();
  const [luck, setLuck] = useState(0.5);
  const pts = twoTests(200, luck, s.seed);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const r = correlation(xs, ys);
  const fit = leastSquares(xs, ys);
  const tenth = tenthMeans(pts);
  const order = [...xs].sort((a, b) => a - b);
  const cutLo = order[19];
  const cutHi = order[180];

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const f: P.Frame = { x: 90, y: 30, w: 440, h: 330, x0: 20, x1: 100, y0: 20, y1: 100 };
    P.axes(ctx, f, { xTicks: [20, 40, 60, 80, 100], yTicks: [20, 40, 60, 80, 100], xLabel: "score in the first test", yLabel: "score in the second test" });
    P.line(ctx, f, [[20, 20], [100, 100]], D.COL.muted, 1.5, [5, 4]);
    P.line(ctx, f, [[20, fit.intercept + 20 * fit.slope], [100, fit.intercept + 100 * fit.slope]], D.COL.good, 2.5);
    ctx.save();
    ctx.beginPath();
    ctx.rect(f.x, f.y, f.w, f.h);
    ctx.clip();
    pts.forEach(([x, y]) => D.dot(ctx, P.px(f, x), P.py(f, y), 3.5, x >= cutHi ? D.COL.accent : x <= cutLo ? D.COL.s1 : "#5b6b80"));
    ctx.restore();
    P.legend(ctx, 100, 420, [
      [D.COL.muted, "same score twice"],
      [D.COL.good, "least-squares line"],
    ]);
    // the two tenths, first test → second test
    const groups: Array<[string, [number, number], string]> = [
      ["best tenth in the first test", tenth.top, D.COL.accent],
      ["worst tenth in the first test", tenth.bottom, D.COL.s1],
    ];
    groups.forEach(([name, [m1, m2], color], i) => {
      const y = 90 + i * 150;
      D.label(ctx, name, 720, y, { size: 13, bold: true, color, maxW: 300 });
      D.meter(ctx, 580, y + 18, 120, "first test", fmtNum(m1, 1), color);
      D.arrow(ctx, 708, y + 41, 732, y + 41, D.COL.muted, 2, 7);
      D.meter(ctx, 740, y + 18, 120, "second test", fmtNum(m2, 1), color);
      D.label(ctx, `${ctl("moved towards the mean by")} ${fmtNum(Math.abs(m1 - m2), 1)}`, 720, y + 84, { size: 12, color: D.COL.muted, maxW: 300 });
    });
    D.label(ctx, "mean of everyone: about 60 both times", 720, 380, { size: 12, color: D.COL.muted, maxW: 300 });
  };

  return (
    <>
      <LabCanvas
        regions={R_RTM}
        draw={draw}
        label="A scatter plot of 200 invented people's scores in two tests with the least-squares line, the best and the worst tenth of the first test picked out in colour, and their mean scores in the first and in the second test beside it"
      />
      <Controls>
        <Slider label="Share of luck in a score" min={0} max={0.9} step={0.1} value={luck} onChange={setLuck} fmt={(v) => fmtPct(v, 0)} />
        <SeedBar s={s} label="New people" />
      </Controls>
      <Readouts>
        <Readout label="Correlation of the two tests" value={fmtNum(r, 2)} />
        <Readout label="Best tenth: first → second test" value={`${fmtNum(tenth.top[0], 1)} → ${fmtNum(tenth.top[1], 1)}`} tone="amber" />
        <Readout label="Worst tenth: first → second test" value={`${fmtNum(tenth.bottom[0], 1)} → ${fmtNum(tenth.bottom[1], 1)}`} />
        <Readout label="Change of the best tenth" value={fmtSigned(tenth.top[1] - tenth.top[0], 1)} />
        <Readout label="Change of the worst tenth" value={fmtSigned(tenth.bottom[1] - tenth.bottom[0], 1)} />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.3 — The tally sheet. The learner's own 200 rolls of two dice:
 * how often each sum came up, and the sevens in each block of 20, set
 * against what theory expects.
 * ===================================================================== */

const SUMS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
const BLOCKS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const toCount = (v: string) => {
  const n = Number(v);
  return v !== "" && Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0;
};

export function TallyLab() {
  const s = useSeed();
  const tl = useTl();
  const [sums, setSums] = useState<string[]>(() => SUMS.map(() => ""));
  const [blocks, setBlocks] = useState<string[]>(() => BLOCKS.map(() => ""));
  const [simulated, setSimulated] = useState(false);
  const counts = sums.map(toCount);
  const total = counts.reduce((a, b) => a + b, 0);
  const shares = counts.map((c) => (total ? c / total : 0));
  const filledBlocks = blocks.findIndex((b) => b === "");
  const nBlocks = filledBlocks < 0 ? 10 : filledBlocks;
  const running: Array<[number, number]> = [];
  let sevens = 0;
  for (let i = 0; i < nBlocks; i++) {
    sevens += Math.min(20, toCount(blocks[i]));
    running.push([(i + 1) * 20, sevens / ((i + 1) * 20)]);
  }
  const gap = total ? Math.max(...shares.map((v, i) => Math.abs(v - TWO_DICE_P[i]))) : NaN;
  const clean = (v: string) => v.replace(/[^0-9]/g, "").slice(0, 3);

  const fill = (seed: number) => {
    const sim = rollTwoDice(200, seed);
    setSums(sim.sums.map(String));
    setBlocks(sim.sevensPerBlock.map(String));
    setSimulated(true);
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const f: P.Frame = { x: 70, y: 56, w: 380, h: 300, x0: 1.5, x1: 12.5, y0: 0, y1: Math.max(0.24, ...shares.map((v) => v * 1.12)) };
    P.axes(ctx, f, { xTicks: SUMS, yTicks: [0, 0.05, 0.1, 0.15, 0.2], fmtY: (v) => v.toFixed(2), xLabel: "sum of the two dice", title: "share of each sum" });
    SUMS.forEach((sum, i) => {
      const xa = P.px(f, sum - 0.38);
      const xb = P.px(f, sum + 0.38);
      if (total) {
        ctx.fillStyle = D.COL.accent;
        ctx.fillRect(xa, P.py(f, shares[i]), xb - xa, P.py(f, 0) - P.py(f, shares[i]));
      }
      D.wire(ctx, [[xa - 2, P.py(f, TWO_DICE_P[i])], [xb + 2, P.py(f, TWO_DICE_P[i])]], D.COL.good, 3);
    });
    const g: P.Frame = { x: 540, y: 56, w: 310, h: 300, x0: 0, x1: 200, y0: 0, y1: 0.5 };
    P.axes(ctx, g, { xTicks: [0, 40, 80, 120, 160, 200], yTicks: [0, 0.1, 0.2, 0.3, 0.4, 0.5], fmtY: (v) => v.toFixed(1), xLabel: "rolls so far", title: "running share of sevens" });
    const band = (sign: number) => Array.from({ length: 40 }, (_, j): [number, number] => [(j + 1) * 5, 1 / 6 + sign * 2 * Math.sqrt(5 / 36 / ((j + 1) * 5))]);
    P.line(ctx, g, band(1), D.alpha(D.COL.s3, 0.8), 1.5, [5, 4]);
    P.line(ctx, g, band(-1), D.alpha(D.COL.s3, 0.8), 1.5, [5, 4]);
    P.hline(ctx, g, 1 / 6, D.COL.good, "1/6");
    P.line(ctx, g, running, D.COL.accent, 2.5);
    running.forEach(([x, y]) => P.mark(ctx, g, x, y, D.COL.accent, 4));
    P.legend(ctx, 80, 412, [
      [D.COL.accent, simulated ? "simulated rolls" : "your rolls"],
      [D.COL.good, "theory"],
      [D.COL.s3, "at each point, about 95 of 100 tallies"],
    ]);
  };

  return (
    <>
      <div className="sg-scroll">
        <table className="sg-tally">
          <thead>
            <tr>
              <th><T s="Sum" /></th>
              {SUMS.map((v) => <th key={v}>{v}</th>)}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><T s="How often" /></td>
              {SUMS.map((v, i) => (
                <td key={v}>
                  <input
                    type="text"
                    inputMode="numeric"
                    className="sg-field"
                    aria-label={`${tl("How often the sum was")} ${v}`}
                    value={sums[i]}
                    onChange={(e) => {
                      setSums(sums.map((old, k) => (k === i ? clean(e.target.value) : old)));
                      setSimulated(false);
                    }}
                  />
                </td>
              ))}
            </tr>
            <tr>
              <td><T s="Expected in 200" /></td>
              {SUMS.map((v, i) => <td key={v}>{tl((200 * TWO_DICE_P[i]).toFixed(1))}</td>)}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="sg-scroll">
        <table className="sg-tally">
          <thead>
            <tr>
              <th><T s="Block of 20 rolls" /></th>
              {BLOCKS.map((v) => <th key={v}>{v}</th>)}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><T s="Sevens in the block" /></td>
              {BLOCKS.map((v, i) => (
                <td key={v}>
                  <input
                    type="text"
                    inputMode="numeric"
                    className="sg-field"
                    aria-label={`${tl("Sevens in block")} ${v}`}
                    value={blocks[i]}
                    onChange={(e) => {
                      setBlocks(blocks.map((old, k) => (k === i ? clean(e.target.value).slice(0, 2) : old)));
                      setSimulated(false);
                    }}
                  />
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <LabCanvas
        regions={R_TALLY}
        draw={draw}
        label="Two charts from the tally sheet: bars for the share of each sum of two dice with the theoretical share marked on each, and the running share of sevens after each block of 20 rolls against the level of one sixth"
      />
      <Controls>
        <Actions
          label="Tally sheet"
          actions={[
            { label: "Fill in 200 simulated rolls", onClick: () => fill(s.seed) },
            {
              label: "Another simulated 200",
              onClick: () => {
                fill(s.seed + 1);
                s.next();
              },
            },
            {
              label: "Clear the sheet",
              onClick: () => {
                setSums(SUMS.map(() => ""));
                setBlocks(BLOCKS.map(() => ""));
                setSimulated(false);
              },
            },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Rolls entered" value={`${total} / 200`} tone={total === 200 ? "good" : undefined} />
        <Readout label="Sevens" value={total ? `${counts[5]} = ${fmtPct(shares[5])}` : "–"} />
        <Readout label="Sevens expected" value="33.3 = 16.7 %" tone="good" />
        <Readout label="Largest gap between a share and theory (percentage points)" value={total ? fmtNum(100 * gap, 1) : "–"} />
        <Readout label="Data" value={simulated ? "simulated" : total ? "your own" : "none yet"} tone={simulated ? "amber" : undefined} />
        {simulated ? <SeedReadout s={s} /> : null}
      </Readouts>
      {total > 0 && total !== 200 ? (
        <p className="sg-note" role="note">
          <T s="The counts of the sums should add up to 200." />
        </p>
      ) : null}
    </>
  );
}

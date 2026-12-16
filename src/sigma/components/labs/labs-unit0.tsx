"use client";

import { useRef, useState } from "react";
import { hitRadius, type PointerInfo, type SimView } from "@/shared/SimCanvas";
import { Actions, Controls, PickSlider, Readout, Readouts, Segmented, Slider, Toggle } from "@/sigma/components/controls";
import { focusRing, useCanvasKeys } from "@/sigma/components/labs/keys";
import { LabCanvas, SeedBar, SeedReadout, backdrop, boxPlot, dotStack, useSeed, type Region } from "@/sigma/components/labs/common";
import { fiveNumbers, histogram, mean, median, sd } from "@/sigma/lib/stats/describe";
import { shapedData, type Shape } from "@/sigma/lib/stats/sims";
import { clamp, fmtNum } from "@/sigma/lib/sim/helpers";
import { tl as ctl } from "@/sigma/lib/labStrings";
import * as D from "@/sigma/lib/sim/draw";
import * as P from "@/sigma/lib/sim/plot";

/* The phone layouts of this unit's labs: the parts of the 900 × 440 design that LabCanvas stacks (see Region in common.tsx). */
const R_DISTRIBUTION: Region[] = [{ x: 70, y: 0, w: 780, h: 440, padL: 46, padR: 16 }];
const R_CENTRE: Region[] = [{ x: 70, y: 20, w: 760, h: 420, padL: 16, padR: 16, sy: 0.85 }];
const R_BARS: Region[] = [{ x: 250, y: 0, w: 400, h: 440, padL: 52, padR: 20 }];
// the trend chart keeps its proportions, so that the slope on screen is the slope in the readout
const R_TREND_WIDE: Region[] = [{ x: 90, y: -8, w: 750, h: 530, padL: 30, padR: 10, square: true }];
const R_TREND_TALL: Region[] = [{ x: 250, y: 10, w: 400, h: 440, square: true }];
const R_PICTURES: Region[] = [{ x: 100, y: 10, w: 700, h: 430, square: true }];

/* =====================================================================
 * Lab 0.1 — One data set, many histograms. 120 invented values as a dot
 * plot and as a histogram whose bin width can be changed.
 * ===================================================================== */

const BIN_WIDTHS = [1, 2, 4, 5, 10, 20, 25];

/** Number of separate peaks in a histogram: bins higher than both neighbours (a flat top counts once). */
function countPeaks(counts: number[]): number {
  let peaks = 0;
  let i = 0;
  while (i < counts.length) {
    let j = i;
    while (j + 1 < counts.length && counts[j + 1] === counts[i]) j++;
    const left = i > 0 ? counts[i - 1] : 0;
    const right = j + 1 < counts.length ? counts[j + 1] : 0;
    if (counts[i] > 0 && counts[i] > left && counts[i] > right) peaks++;
    i = j + 1;
  }
  return peaks;
}

export function DistributionLab() {
  const s = useSeed();
  const [shape, setShape] = useState<Shape>("symmetric");
  const [wi, setWi] = useState(4);
  const data = shapedData(shape, 120, s.seed);
  const w = BIN_WIDTHS[wi];
  const bins = 100 / w;
  const counts = histogram(data, 0, w, bins);
  const top = Math.max(...counts);
  const tallest = counts.indexOf(top);
  const peaks = countPeaks(counts);

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    const toX = (v: number) => 70 + (v / 100) * 780;
    D.label(ctx, "every dot is one value (invented data)", 460, 30, { size: 13, color: D.COL.muted, maxW: 700 });
    dotStack(ctx, data, toX, 148, { r: 4, color: D.COL.s1, maxH: 100 });
    D.wire(ctx, [[70, 150], [850, 150]], D.COL.line, 1.5);
    const frame: P.Frame = { x: 70, y: 200, w: 780, h: 170, x0: 0, x1: 100, y0: 0, y1: Math.max(4, top * 1.12) };
    const yStep = top > 40 ? 20 : top > 16 ? 10 : top > 8 ? 4 : 2;
    const yTicks: number[] = [];
    for (let v = 0; v <= top; v += yStep) yTicks.push(v);
    P.axes(ctx, frame, { xTicks: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100], yTicks, xLabel: "value", yLabel: "values in the bin" });
    P.bars(ctx, frame, counts, 0, w, D.COL.accent, w === 1 ? 1 : 2);
    D.label(ctx, `${ctl("histogram, bin width")} ${w}`, 460, 186, { size: 13, color: D.COL.text, bold: true, maxW: 700 });
  };

  return (
    <>
      <LabCanvas
        regions={R_DISTRIBUTION}
        draw={draw}
        label="The same 120 invented values as a row of stacked dots and, below, as a histogram whose bars change with the chosen bin width"
      />
      <Controls>
        <Segmented
          label="Data set"
          options={[
            { value: "symmetric", label: "Symmetric" },
            { value: "skewed", label: "Skewed" },
            { value: "bimodal", label: "Two groups" },
          ]}
          value={shape}
          onChange={setShape}
        />
        <PickSlider label="Bin width" values={BIN_WIDTHS} index={wi} onChange={setWi} fmt={(v) => String(v)} />
        <SeedBar s={s} label="New data" />
      </Controls>
      <Readouts>
        <Readout label="Values" value="120" />
        <Readout label="Bins" value={String(bins)} />
        <Readout label="Tallest bin" value={`${tallest * w}–${(tallest + 1) * w}: ${top}`} />
        <Readout label="Peaks in the histogram" value={String(peaks)} tone={peaks > 3 ? "amber" : undefined} />
        <Readout label="Mean" value={fmtNum(mean(data), 1)} />
        <Readout label="Median" value={fmtNum(median(data), 1)} />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 0.2 — Centre and spread. Points on a number line that can be
 * dragged; mean, median, standard deviation and the box plot follow.
 * ===================================================================== */

const CS_START = [22, 30, 34, 38, 41, 45, 49, 55, 62];
const CS_X = (v: number) => 70 + (v / 100) * 760;
const CS_V = (x: number) => clamp(Math.round(((x - 70) / 760) * 100), 0, 100);
const CS_AXIS_Y = 330;

const CS_SCENE =
  "A number line from 0 to 100 with data points that can be dragged, and above it a box plot, a bar one standard deviation either side of the mean, and markers for the mean and the median";
const CS_KEYS =
  "Left and right arrows move the selected point by 1, with Shift by 10; N or Enter selects the next point, P the previous one";

/** Height of each point above the axis: equal values stack. */
function stackLevels(values: number[]): number[] {
  const seen = new Map<number, number>();
  return values.map((v) => {
    const level = seen.get(v) ?? 0;
    seen.set(v, level + 1);
    return level;
  });
}

export function CentreSpreadLab() {
  const [pts, setPts] = useState<number[]>(CS_START);
  const [sel, setSel] = useState(CS_START.length - 1);
  const drag = useRef(-1);
  const cur = Math.min(sel, pts.length - 1);
  const levels = stackLevels(pts);
  const five = fiveNumbers(pts);
  const m = mean(pts);
  const med = median(pts);
  const s = sd(pts);

  const move = (i: number, v: number) => setPts(pts.map((p, k) => (k === i ? clamp(Math.round(v), 0, 100) : p)));
  const keys = useCanvasKeys(CS_SCENE, CS_KEYS, (key, shift) => {
    switch (key) {
      case "arrowleft":
        move(cur, pts[cur] - (shift ? 10 : 1));
        return true;
      case "arrowright":
        move(cur, pts[cur] + (shift ? 10 : 1));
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
    pts.forEach((v, i) => {
      const d = Math.hypot(p.x - CS_X(v), p.y - (CS_AXIS_Y - 10 - levels[i] * 18));
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    return best;
  };

  const draw = (ctx: CanvasRenderingContext2D, _dt: number, _t: number, view: SimView) => {
    backdrop(ctx);
    // box plot
    D.label(ctx, "box plot", 70, 46, { size: 12, color: D.COL.muted, align: "left", maxW: 200 });
    boxPlot(ctx, five, CS_X, 84, 36, D.COL.s3);
    // mean ± one standard deviation
    D.label(ctx, "mean ± 1 standard deviation", 70, 136, { size: 12, color: D.COL.muted, align: "left", maxW: 300 });
    const lo = Math.max(0, m - s);
    const hi = Math.min(100, m + s);
    D.wire(ctx, [[CS_X(lo), 164], [CS_X(hi), 164]], D.COL.amber, 5);
    D.wire(ctx, [[CS_X(lo), 154], [CS_X(lo), 174]], D.COL.amber, 2);
    D.wire(ctx, [[CS_X(hi), 154], [CS_X(hi), 174]], D.COL.amber, 2);
    D.dot(ctx, CS_X(m), 164, 6, D.COL.amber);
    // axis
    D.wire(ctx, [[CS_X(0), CS_AXIS_Y], [CS_X(100), CS_AXIS_Y]], D.COL.line, 2);
    for (let v = 0; v <= 100; v += 10) {
      D.wire(ctx, [[CS_X(v), CS_AXIS_Y], [CS_X(v), CS_AXIS_Y + 6]], D.COL.line, 1.5);
      D.label(ctx, String(v), CS_X(v), CS_AXIS_Y + 18, { size: 12, color: D.COL.muted, mono: true });
    }
    // median: a line through the stack; mean: the balance point under the axis
    D.dashed(ctx, [[CS_X(med), 200], [CS_X(med), CS_AXIS_Y]], D.COL.s3, 2, [5, 4]);
    D.label(ctx, "median", CS_X(med), 190, { size: 13, color: D.COL.s3, bold: true, maxW: 120 });
    D.poly(ctx, [[CS_X(m), CS_AXIS_Y + 30], [CS_X(m) - 12, CS_AXIS_Y + 52], [CS_X(m) + 12, CS_AXIS_Y + 52]], D.COL.amber);
    D.label(ctx, "mean (balance point)", CS_X(m), CS_AXIS_Y + 66, { size: 13, color: D.COL.amber, bold: true, maxW: 220 });
    // the points
    pts.forEach((v, i) => {
      const y = CS_AXIS_Y - 10 - levels[i] * 18;
      D.dot(ctx, CS_X(v), y, 9, i === cur ? D.COL.accent : D.COL.s1);
      D.ring(ctx, CS_X(v), y, 9, "rgba(7,11,20,0.9)", 1.5);
    });
    if (keys.focused) focusRing(ctx, CS_X(pts[cur]), CS_AXIS_Y - 10 - levels[cur] * 18, 13, view.scale);
  };

  return (
    <>
      <div {...keys.wrap}>
        <LabCanvas
          regions={R_CENTRE}
          draw={draw}
          label={CS_SCENE}
          onPointerDown={(p) => {
            const hit = pick(p);
            drag.current = hit;
            if (hit >= 0) setSel(hit);
            // a touch beside every point scrolls the page
            return hit >= 0;
          }}
          onPointerMove={(p) => {
            if (drag.current >= 0) move(drag.current, CS_V(p.x));
          }}
          onPointerUp={() => {
            drag.current = -1;
          }}
        />
      </div>
      <Controls>
        <Slider label="Selected point" min={0} max={100} step={1} value={pts[cur]} onChange={(v) => move(cur, v)} />
        <Actions
          label="Points"
          actions={[
            { label: "Next point", onClick: () => setSel((cur + 1) % pts.length) },
            {
              label: "Add a point",
              onClick: () => {
                setPts([...pts, Math.round(med)]);
                setSel(pts.length);
              },
              disabled: pts.length >= 20,
            },
            {
              label: "Remove the selected point",
              onClick: () => {
                setPts(pts.filter((_, i) => i !== cur));
                setSel(Math.max(0, cur - 1));
              },
              disabled: pts.length <= 3,
            },
            { label: "Send it far out (100)", onClick: () => move(cur, 100) },
            {
              label: "↺ Reset",
              onClick: () => {
                setPts(CS_START);
                setSel(CS_START.length - 1);
              },
            },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Points" value={String(pts.length)} />
        <Readout label="Mean" value={fmtNum(m, 1)} tone="amber" />
        <Readout label="Median" value={fmtNum(med, 1)} />
        <Readout label="Standard deviation" value={fmtNum(s, 1)} tone="amber" />
        <Readout label="Interquartile range" value={fmtNum(five.iqr, 1)} />
        <Readout label="Range" value={String(five.max - five.min)} />
        <Readout label="Outliers (1.5 × IQR rule)" value={String(five.outliers.length)} tone={five.outliers.length ? "warn" : undefined} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 0.3 — The same numbers, drawn honestly and not. Three charts of
 * invented data; the axis start, the range shown, the shape of the plot
 * and the scaling of a picture can be changed, and the readouts compare
 * what the numbers say with what the drawing shows.
 * ===================================================================== */

type Chart = "bars" | "trend" | "pictures";

/** Invented: share of customers who say they are satisfied, in per cent. */
const BRANDS: Array<[string, number]> = [["Brand A", 82], ["Brand B", 86]];
/** Invented: visitors per month in thousands over two years. */
const VISITORS = [52, 50, 53, 49, 51, 48, 50, 47, 49, 46, 48, 45, 44, 43, 45, 47, 50, 53, 55, 54, 51, 50, 49, 51];
/** Invented: tonnes of apples harvested in two years. */
const HARVEST: Array<[string, number]> = [["2015", 20], ["2025", 40]];

export function HonestGraphLab() {
  const [chart, setChart] = useState<Chart>("bars");
  const [zero, setZero] = useState(true);
  const [cherry, setCherry] = useState(false);
  const [tall, setTall] = useState(false);
  const [byArea, setByArea] = useState(true);

  const base = zero ? 0 : 80;
  const barRatio = (BRANDS[1][1] - base) / (BRANDS[0][1] - base);
  const from = cherry ? 13 : 0;
  const to = cherry ? 18 : VISITORS.length - 1;
  const shown = VISITORS.slice(from, to + 1);
  const trendLo = zero ? 0 : Math.min(...shown) - 1;
  const trendHi = Math.max(...shown) + (zero ? 5 : 1);
  const tf: P.Frame = tall
    ? { x: 330, y: 60, w: 240, h: 300, x0: from + 1, x1: to + 1, y0: trendLo, y1: trendHi }
    : { x: 90, y: 110, w: 740, h: 220, x0: from + 1, x1: to + 1, y0: trendLo, y1: trendHi };
  const slopeDeg =
    (Math.atan2(P.py(tf, shown[0]) - P.py(tf, shown[shown.length - 1]), P.px(tf, to + 1) - P.px(tf, from + 1)) * 180) / Math.PI;
  const changeShown = shown[shown.length - 1] / shown[0] - 1;
  const changeAll = VISITORS[VISITORS.length - 1] / VISITORS[0] - 1;
  const picScale = byArea ? Math.SQRT2 : 2;

  const draw = (ctx: CanvasRenderingContext2D) => {
    backdrop(ctx);
    if (chart === "bars") {
      D.label(ctx, "Satisfied customers in per cent (invented data)", 450, 36, { size: 14, bold: true, maxW: 760 });
      const f: P.Frame = { x: 250, y: 70, w: 400, h: 290, x0: 0, x1: 2, y0: base, y1: 90 };
      const ticks = zero ? [0, 20, 40, 60, 80] : [80, 82, 84, 86, 88, 90];
      P.axes(ctx, f, { yTicks: ticks, fmtY: (v) => `${v} %` });
      BRANDS.forEach(([name, v], i) => {
        const x = P.px(f, i + 0.25);
        const wBar = P.px(f, i + 0.75) - x;
        ctx.fillStyle = i === 0 ? D.COL.s1 : D.COL.accent;
        ctx.fillRect(x, P.py(f, v), wBar, P.py(f, base) - P.py(f, v));
        D.label(ctx, `${v} %`, x + wBar / 2, P.py(f, v) - 12, { size: 14, bold: true, mono: true });
        D.label(ctx, name, x + wBar / 2, f.y + f.h + 18, { size: 13, maxW: 160 });
      });
      // beside the bars on a desktop, under them in the phone layout (which shows only the chart's own width)
      if (!zero) D.label(ctx, "the axis starts at 80 %", D.narrow() ? 450 : 760, D.narrow() ? 412 : 340, { size: 12, color: D.COL.bad, maxW: 220 });
    } else if (chart === "trend") {
      D.label(ctx, "Visitors per month in thousands (invented data)", 450, 36, { size: 14, bold: true, maxW: 760 });
      const xTicks: number[] = [];
      for (let mth = from + 1; mth <= to + 1; mth += cherry || tall ? 1 : 2) xTicks.push(mth);
      const span = trendHi - trendLo;
      const yStep = span > 30 ? 10 : span > 12 ? 5 : 2;
      const yTicks: number[] = [];
      for (let v = Math.ceil(trendLo / yStep) * yStep; v <= trendHi; v += yStep) yTicks.push(v);
      P.axes(ctx, tf, { xTicks: tall && !cherry ? xTicks.filter((v) => v % 6 === 0) : xTicks, yTicks, xLabel: "month" });
      P.line(ctx, tf, shown.map((v, i): [number, number] => [from + 1 + i, v]), D.COL.accent, 3);
      shown.forEach((v, i) => P.mark(ctx, tf, from + 1 + i, v, D.COL.accent, 4));
      // phone layout: the chart is drawn smaller, so the note keeps its distance below the axis caption in screen pixels
      const nv = D.narrow();
      if (cherry) D.label(ctx, "only months 14 to 19 are shown", 450, nv ? tf.y + tf.h + 56 / nv.sy : 414, { size: 12, color: D.COL.bad, maxW: 400, grow: "down" });
    } else {
      D.label(ctx, "Apple harvest in tonnes (invented data)", 450, 36, { size: 14, bold: true, maxW: 760 });
      const baseR = 62;
      HARVEST.forEach(([year, v], i) => {
        const r = i === 0 ? baseR : baseR * picScale;
        const cx = i === 0 ? 270 : 610;
        const cy = 350 - r;
        D.dot(ctx, cx, cy, r, i === 0 ? D.COL.s5 : D.COL.accent);
        D.wire(ctx, [[cx, cy - r], [cx + r * 0.12, cy - r - r * 0.25]], D.COL.amber, Math.max(3, r * 0.06));
        D.label(ctx, `${v} t`, cx, cy, { size: 18, bold: true, mono: true, color: D.COL.space });
        D.label(ctx, year, cx, 372, { size: 14, maxW: 120 });
      });
      D.wire(ctx, [[120, 350], [780, 350]], D.COL.line, 1.5);
      D.label(ctx, byArea ? "the area of the apple doubles" : "height and width both double", 450, 406, { size: 12, color: byArea ? D.COL.good : D.COL.bad, maxW: 500 });
    }
  };

  return (
    <>
      <LabCanvas
        regions={chart === "bars" ? R_BARS : chart === "pictures" ? R_PICTURES : tall ? R_TREND_TALL : R_TREND_WIDE}
        draw={draw}
        label="One of three charts of invented data: two bars, a line over 24 months, or two apples of different size, drawn with the chosen axis start, range, shape and picture scaling"
      />
      <Controls>
        <Segmented
          label="Chart"
          options={[
            { value: "bars", label: "Two bars" },
            { value: "trend", label: "Trend line" },
            { value: "pictures", label: "Pictures" },
          ]}
          value={chart}
          onChange={setChart}
        />
        {chart !== "pictures" ? <Toggle label="Value axis starts at zero" value={zero} onChange={setZero} on="yes" off="no (cut off)" /> : null}
        {chart === "trend" ? (
          <>
            <Toggle label="Range shown" value={cherry} onChange={setCherry} on="months 14–19 only" off="all 24 months" />
            <Toggle label="Shape of the plot" value={tall} onChange={setTall} on="tall and narrow" off="wide" />
          </>
        ) : null}
        {chart === "pictures" ? <Toggle label="The picture grows by" value={byArea} onChange={setByArea} on="area (honest)" off="height and width" /> : null}
      </Controls>
      <Readouts>
        {chart === "bars" ? (
          <>
            <Readout label="The numbers say: B is higher by" value={`${fmtNum(100 * (BRANDS[1][1] / BRANDS[0][1] - 1), 1)} %`} />
            <Readout label="The drawing shows: bar B is taller by" value={`${fmtNum(100 * (barRatio - 1), 0)} %`} tone={barRatio > 1.2 ? "warn" : "good"} />
            <Readout label="Bar heights, B to A" value={`× ${fmtNum(barRatio, 2)}`} />
          </>
        ) : chart === "trend" ? (
          <>
            <Readout label="Change over the range shown" value={`${fmtNum(100 * changeShown, 1)} %`} tone={cherry ? "warn" : undefined} />
            <Readout label="Change over all 24 months" value={`${fmtNum(100 * changeAll, 1)} %`} />
            <Readout label="Slope of the drawn line, first to last point" value={`${fmtNum(Math.round(slopeDeg) || 0, 0)}°`} tone={Math.abs(slopeDeg) > 20 ? "warn" : undefined} />
          </>
        ) : (
          <>
            <Readout label="The numbers say" value="× 2.00" />
            <Readout label="Height of the picture" value={`× ${fmtNum(picScale, 2)}`} />
            <Readout label="Area of the picture" value={`× ${fmtNum(picScale * picScale, 2)}`} tone={byArea ? "good" : "warn"} />
          </>
        )}
      </Readouts>
    </>
  );
}

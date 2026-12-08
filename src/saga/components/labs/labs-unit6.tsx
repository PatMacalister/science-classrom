"use client";

import { useRef, useState } from "react";
import SimCanvas, { type PointerInfo } from "@/shared/SimCanvas";
import { Controls, Readout, Readouts, Slider, Toggle, useTl } from "@/saga/components/controls";
import { fmtInt, rng } from "@/saga/lib/sim/helpers";
import { tl as translate } from "@/saga/lib/labStrings";
import * as D from "@/saga/lib/sim/draw";

/* =====================================================================
 * Lab 6.1 — The draft calendar: a target length, words per session,
 * writing days per week and missed days per month. The calendar fills
 * day by day until the draft is done; the cumulative curve shows when.
 * ===================================================================== */

const MAX_WEEKS = 104;

function simulateDraft(target: number, perDay: number, daysPerWeek: number, missesPerMonth: number) {
  const rand = rng(7);
  const missP = daysPerWeek > 0 ? Math.min(0.9, missesPerMonth / (daysPerWeek * 4.33)) : 0;
  const cells: Array<"write" | "rest" | "miss"> = [];
  const cumulative: number[] = [0];
  let words = 0;
  let writingDays = 0;
  for (let d = 0; d < MAX_WEEKS * 7 && words < target; d++) {
    const dow = d % 7;
    if (dow >= daysPerWeek) cells.push("rest");
    else if (rand() < missP) cells.push("miss");
    else {
      cells.push("write");
      words += perDay;
      writingDays += 1;
    }
    if (dow === 6) cumulative.push(Math.min(words, target));
  }
  if (cells.length % 7 !== 0) cumulative.push(Math.min(words, target));
  return { cells, cumulative, done: words >= target, writingDays, weeks: Math.ceil(cells.length / 7) };
}

export function DraftCalendarLab() {
  const tl = useTl();
  const [target, setTarget] = useState(80000);
  const [perDay, setPerDay] = useState(1000);
  const [daysPerWeek, setDaysPerWeek] = useState(5);
  const [misses, setMisses] = useState(2);
  const ptr = useRef({ x: -100, y: -100, held: false });

  const sim = simulateDraft(target, perDay, daysPerWeek, misses);
  const idealDays = Math.ceil(target / perDay);

  const draw = (ctx: CanvasRenderingContext2D) => {
    // calendar: one column per week, seven rows
    const CX = 50;
    const CY = 30;
    const S = 14;
    const weeksShown = 52;
    D.label(ctx, translate("one year of drafting · each column is a week"), CX, 14, { size: 10, color: D.COL.muted, align: "left" });
    for (let w = 0; w < weeksShown; w++) {
      for (let d = 0; d < 7; d++) {
        const c = sim.cells[w * 7 + d];
        ctx.fillStyle = c === "write" ? D.COL.accent : c === "miss" ? "rgba(246,178,107,0.6)" : c === "rest" ? "#1f2a3a" : "#121924";
        ctx.fillRect(CX + w * (S + 1), CY + d * (S + 1), S, S);
      }
    }
    // legend
    const LY = CY + 7 * (S + 1) + 16;
    const legend: Array<[string, string]> = [
      [D.COL.accent, "writing day"],
      ["rgba(246,178,107,0.6)", "missed day"],
      ["#1f2a3a", "day off"],
    ];
    legend.forEach(([col, name], i) => {
      ctx.fillStyle = col;
      ctx.fillRect(CX + i * 150, LY - 6, 12, 12);
      D.label(ctx, translate(name), CX + i * 150 + 18, LY, { size: 10, color: D.COL.muted, align: "left" });
    });

    // cumulative words
    const GX = 60;
    const GY = 190;
    const GW = 780;
    const GH = 90;
    const span = Math.max(sim.cumulative.length - 1, 8);
    D.axes(ctx, GX, GY, GW, GH, translate("weeks"), undefined);
    const pts: Array<[number, number]> = sim.cumulative.map((w, i) => [GX + (i / span) * GW, GY + GH - (w / target) * GH]);
    D.curve(ctx, pts, D.COL.accent, 2.5, GY + GH);
    D.wire(ctx, [[GX, GY], [GX + GW, GY]], "rgba(71,194,107,0.5)", 1);
    D.label(ctx, `${fmtInt(target)} ${translate("words")}`, GX + 6, GY - 8, { size: 10, color: D.COL.good, align: "left" });
    const last = pts[pts.length - 1];
    D.label(ctx, sim.done ? `${translate("done in week")} ${sim.weeks}` : translate("not done in two years"), Math.min(last[0], GX + GW - 60), last[1] - 12, {
      size: 11,
      bold: true,
      color: sim.done ? D.COL.good : D.COL.bad,
    });
    D.pointer(ctx, ptr.current.x, ptr.current.y, ptr.current.held);
  };

  const pace = sim.weeks <= 26 ? "a steady pace: a draft in half a year or less" : sim.weeks <= 52 ? "a draft within a year" : "slow going — fine, if it keeps you writing";

  return (
    <>
      <SimCanvas
        width={900}
        height={300}
        draw={draw}
        onPointerMove={(p) => {
          ptr.current.x = p.x;
          ptr.current.y = p.y;
        }}
        label="A year-long calendar of writing days, missed days and days off, above a curve of cumulative words toward the target"
      />
      <Controls>
        <Slider label="Target length" min={40000} max={130000} step={5000} value={target} onChange={setTarget} fmt={(v) => `${fmtInt(v)} ${tl("words")}`} />
        <Slider label="Words per session" min={250} max={3000} step={250} value={perDay} onChange={setPerDay} fmt={(v) => `${fmtInt(v)} ${tl("words")}`} />
        <Slider label="Writing days per week" min={1} max={7} step={1} value={daysPerWeek} onChange={setDaysPerWeek} fmt={(v) => `${v}`} />
        <Slider label="Missed days per month" min={0} max={10} step={1} value={misses} onChange={setMisses} fmt={(v) => `${v}`} />
      </Controls>
      <Readouts>
        <Readout label="Writing days needed" value={`${idealDays} ${tl("days")}`} />
        <Readout label="Calendar weeks" value={sim.done ? `${sim.weeks} ${tl("weeks")}` : tl("more than two years")} tone={sim.done ? "good" : "warn"} />
        <Readout label="Pages per session" value={`≈ ${(perDay / 250).toFixed(1)}`} />
        <Readout label="Pace" value={pace} tone={sim.weeks <= 52 ? "good" : "amber"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.2 — Revision order: three passes (structure, scene, line) in a
 * row. Click a pass to swap it with its right-hand neighbour. Later
 * passes undo part of the work of earlier, finer passes — wasted hours.
 * ===================================================================== */

type Pass = "structure" | "scene" | "line";
const PASS_INFO: Record<Pass, { name: string; does: string; perChapter: number; color: string }> = {
  structure: { name: "STRUCTURE", does: "cut, add and move chapters", perChapter: 1, color: "#c792ea" },
  scene: { name: "SCENE", does: "rewrite scenes that don't turn", perChapter: 2, color: "#4cc9f0" },
  line: { name: "LINE", does: "polish sentences and words", perChapter: 2.5, color: "#f6b26b" },
};
/** Share of earlier, finer work that a later pass throws away. */
const UNDOES: Record<Pass, Partial<Record<Pass, number>>> = {
  structure: { scene: 0.45, line: 0.45 },
  scene: { line: 0.4 },
  line: {},
};

function revisionCost(order: Pass[], chapters: number) {
  return order.map((p, i) => {
    const hours = PASS_INFO[p].perChapter * chapters;
    let survive = 1;
    for (const later of order.slice(i + 1)) survive *= 1 - (UNDOES[later][p] ?? 0);
    return { pass: p, hours, wasted: hours * (1 - survive) };
  });
}

export function RevisionOrderLab() {
  const tl = useTl();
  const [order, setOrder] = useState<Pass[]>(["line", "scene", "structure"]);
  const [chapters, setChapters] = useState(24);
  const ptr = useRef({ x: -100, y: -100, held: false });
  const rows = revisionCost(order, chapters);
  const spent = rows.reduce((s, r) => s + r.hours, 0);
  const wasted = rows.reduce((s, r) => s + r.wasted, 0);

  const CX = 120;
  const CW = 200;
  const GAP = 50;
  const CY = 24;
  const CHH = 80;

  const onClick = (p: PointerInfo) => {
    if (p.y < CY || p.y > CY + CHH) return;
    for (let i = 0; i < order.length; i++) {
      const x = CX + i * (CW + GAP);
      if (p.x >= x && p.x <= x + CW) {
        const j = i === order.length - 1 ? i - 1 : i + 1;
        setOrder((old) => {
          const next = [...old];
          [next[i], next[j]] = [next[j], next[i]];
          return next;
        });
      }
    }
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    order.forEach((p, i) => {
      const x = CX + i * (CW + GAP);
      const info = PASS_INFO[p];
      D.card(ctx, x, CY, CW, CHH, info.color);
      D.label(ctx, `${i + 1} · ${translate(info.name)}`, x + CW / 2, CY + 20, { size: 13, bold: true, color: info.color });
      D.wrapText(ctx, info.does, x + CW / 2, CY + 44, CW - 20, 14, { size: 11, color: D.COL.text, align: "center" });
      if (i < order.length - 1) D.arrow(ctx, x + CW + 8, CY + CHH / 2, x + CW + GAP - 8, CY + CHH / 2, D.COL.muted);
    });
    // hours: kept vs wasted
    const BX = 220;
    const BW = 560;
    const maxH = Math.max(...rows.map((r) => r.hours));
    rows.forEach((r, i) => {
      const y = 140 + i * 34;
      const info = PASS_INFO[r.pass];
      D.label(ctx, translate(info.name), BX - 12, y + 11, { size: 11, color: info.color, align: "right" });
      const w = (r.hours / maxH) * BW;
      const wW = (r.wasted / maxH) * BW;
      ctx.fillStyle = info.color;
      ctx.fillRect(BX, y, w - wW, 22);
      if (wW > 0) {
        ctx.fillStyle = "rgba(242,109,109,0.75)";
        ctx.fillRect(BX + w - wW, y, wW, 22);
      }
      D.label(ctx, `${Math.round(r.hours)} h${r.wasted > 0.5 ? ` · ${Math.round(r.wasted)} h ${translate("wasted")}` : ""}`, BX + w + 8, y + 11, {
        size: 10,
        color: r.wasted > 0.5 ? D.COL.bad : D.COL.muted,
        align: "left",
      });
    });
    D.label(ctx, translate("click a pass to swap it with its neighbour · red: work a later pass throws away"), 450, 252, { size: 10, color: D.COL.muted });
    D.pointer(ctx, ptr.current.x, ptr.current.y, ptr.current.held);
  };

  const best = wasted < 0.5;
  return (
    <>
      <SimCanvas
        width={900}
        height={265}
        draw={draw}
        onClick={onClick}
        onPointerMove={(p) => {
          ptr.current.x = p.x;
          ptr.current.y = p.y;
        }}
        onPointerDown={() => {
          ptr.current.held = true;
        }}
        onPointerUp={() => {
          ptr.current.held = false;
        }}
        label="Three revision passes in a row with bars of hours spent on each, red where a later pass throws earlier work away; click a pass to swap it with its neighbour"
      />
      <Controls>
        <Slider label="Chapters" min={12} max={40} step={1} value={chapters} onChange={setChapters} fmt={(v) => `${v}`} />
        <div className="ctl-row">
          <button type="button" className="btn secondary small" onClick={() => setOrder(["structure", "scene", "line"])}>
            {tl("big to small")}
          </button>
          <button type="button" className="btn secondary small" onClick={() => setOrder(["line", "scene", "structure"])}>
            {tl("polish first")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Order" value={order.map((p) => tl(PASS_INFO[p].name)).join(" → ")} />
        <Readout label="Hours spent" value={`${Math.round(spent)} h`} />
        <Readout label="Hours wasted" value={`${Math.round(wasted)} h · ${Math.round((wasted / spent) * 100)} %`} tone={best ? "good" : "warn"} />
        <Readout label="Verdict" value={best ? "nothing polished is thrown away" : "polish lost to later cuts and rewrites"} tone={best ? "good" : "amber"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 6.3 — The first-page gauge (capstone): six candidate sentences for
 * an opening, three classic weak starts and three strong ingredients.
 * Toggle them on and off; five simulated readers decide whether to turn
 * the page.
 * ===================================================================== */

const OPENERS = [
  { key: "weather", label: "weather opening", good: false, text: "It was a grey morning in late November, and the rain had not stopped for three days." },
  { key: "waking", label: "waking-up opening", good: false, text: "Mara woke up, stretched and looked at the clock." },
  { key: "backstory", label: "backstory first", good: false, text: "Mara had been born in the harbour town of Kessel, the second of four children, and had always loved the sea." },
  { key: "character", label: "a specific character", good: true, text: "Mara Lind mended nets for a living and lied about it to everyone at the school reunion." },
  { key: "problem", label: "a problem, now", good: true, text: "Tonight she had to tell her brother she had sold their father's boat." },
  { key: "strange", label: "something out of the ordinary", good: true, text: "The buyer had paid in coins nobody had minted for a hundred years." },
] as const;
const READERS = ["agent", "bookshop browser", "genre fan", "friend", "tired commuter"];

export function FirstPageLab() {
  const tl = useTl();
  const [on, setOn] = useState<Record<string, boolean>>({ weather: true, waking: true, backstory: true, character: false, problem: false, strange: false });
  const ptr = useRef({ x: -100, y: -100, held: false });

  const chosen = OPENERS.filter((o) => on[o.key]);
  const goods = chosen.filter((o) => o.good).length;
  const bads = chosen.length - goods;
  const pull = Math.max(0, Math.min(1, 0.25 + goods * 0.24 - bads * 0.12 - (chosen.length === 0 ? 0.25 : 0)));
  // each reader has a fixed threshold; the impatient ones need more pull
  const thresholds = [0.75, 0.55, 0.45, 0.2, 0.65];
  const turns = thresholds.map((t) => pull >= t);
  const turnCount = turns.filter(Boolean).length;
  const advice =
    chosen.length === 0
      ? "an empty page: switch some sentences on"
      : bads > 0 && goods > 0
        ? "cut the warm-up: start where the strong lines start"
        : bads > 0
          ? "all warm-up: nothing has happened yet"
          : goods === 3
            ? "character, problem, strangeness — the page turns itself"
            : "good start: add another strong ingredient";

  const draw = (ctx: CanvasRenderingContext2D) => {
    // the page
    D.panel(ctx, 20, 16, 520, 268, "#f3ede2");
    let y = 44;
    if (chosen.length === 0) D.label(ctx, translate("(blank page)"), 280, 150, { size: 12, color: "#8a7f70" });
    for (const o of chosen) {
      y = D.wrapText(ctx, o.text, 40, y, 480, 19, { size: 13, color: o.good ? "#2a1f18" : "#7d6f63", align: "left" }) + 8;
    }
    // readers
    D.label(ctx, translate("do they turn the page?"), 720, 30, { size: 11, color: D.COL.muted });
    READERS.forEach((r, i) => {
      const ry = 64 + i * 42;
      const ok = turns[i];
      D.dot(ctx, 600, ry, 12, ok ? D.COL.good : "#3a2430");
      D.label(ctx, ok ? "→" : "✕", 600, ry, { size: 12, bold: true, color: ok ? "#0b1119" : D.COL.bad });
      D.label(ctx, translate(r), 622, ry, { size: 11, color: ok ? D.COL.text : D.COL.muted, align: "left" });
    });
    D.barGauge(ctx, 590, 266, 270, 16, pull, pull >= 0.6 ? D.COL.good : pull >= 0.4 ? D.COL.amber : D.COL.bad, `${translate("pull")} ${Math.round(pull * 100)} %`);
    D.pointer(ctx, ptr.current.x, ptr.current.y, ptr.current.held);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={300}
        draw={draw}
        onPointerMove={(p) => {
          ptr.current.x = p.x;
          ptr.current.y = p.y;
        }}
        label="A first page assembled from the sentences you switch on, beside five simulated readers who either turn the page or stop"
      />
      <Controls>
        {OPENERS.map((o) => (
          <Toggle key={o.key} label={o.label} value={on[o.key]} onChange={(v) => setOn((old) => ({ ...old, [o.key]: v }))} />
        ))}
      </Controls>
      <Readouts>
        <Readout label="Readers who turn the page" value={`${turnCount} / ${READERS.length}`} tone={turnCount >= 4 ? "good" : turnCount >= 2 ? "amber" : "warn"} />
        <Readout label="Advice" value={advice} tone={goods === 3 && bads === 0 ? "good" : "amber"} />
        <Readout label="Opening words" value={`${chosen.reduce((s, o) => s + tl(o.text).split(/\s+/).length, 0)} ${tl("words")}`} />
      </Readouts>
    </>
  );
}

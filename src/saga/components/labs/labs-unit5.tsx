"use client";

import { useRef, useState } from "react";
import SimCanvas, { type PointerInfo } from "@/shared/SimCanvas";
import { Controls, Readout, Readouts, Segmented, Slider, Toggle, useTl } from "@/saga/components/controls";
import { clamp, fmtInt } from "@/saga/lib/sim/helpers";
import { tl as translate } from "@/saga/lib/labStrings";
import * as D from "@/saga/lib/sim/draw";

/* =====================================================================
 * Lab 5.1 — The beat placer: five structural beats on a manuscript of
 * N words. Drag each beat; the lab shows its word and page position and
 * whether it falls inside the window most beat sheets give it.
 * ===================================================================== */

const BEATS = [
  { name: "inciting incident", lo: 0.05, hi: 0.15, classic: 0.1 },
  { name: "first plot point", lo: 0.2, hi: 0.3, classic: 0.25 },
  { name: "midpoint", lo: 0.45, hi: 0.55, classic: 0.5 },
  { name: "second plot point", lo: 0.7, hi: 0.8, classic: 0.75 },
  { name: "climax", lo: 0.85, hi: 0.95, classic: 0.9 },
];
const WORDS_PER_PAGE = 250;

export function BeatLab() {
  const tl = useTl();
  const [total, setTotal] = useState(80000);
  const [pos, setPos] = useState<number[]>([0.19, 0.38, 0.56, 0.6, 0.97]);
  // pointer position (drawn for keyboard users) and the held handle: gesture
  // working memory, not UI state
  const g = useRef({ x: -100, y: -100, held: false, drag: -1 });

  const LX = 60;
  const LW = 780;
  const LY = 120;
  const toX = (f: number) => LX + f * LW;

  const inWindow = BEATS.map((b, i) => pos[i] >= b.lo - 0.001 && pos[i] <= b.hi + 0.001);
  const okCount = inWindow.filter(Boolean).length;
  const ordered = pos.every((p, i) => i === 0 || p > pos[i - 1]);
  const words = (f: number) => Math.round((f * total) / 100) * 100;

  const grab = (p: PointerInfo) => {
    g.current.held = true;
    if (Math.abs(p.y - LY) > 60) return;
    let best = -1;
    let bd = 22;
    pos.forEach((f, i) => {
      const d = Math.abs(p.x - toX(f));
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    g.current.drag = best;
  };
  const move = (p: PointerInfo) => {
    g.current.x = p.x;
    g.current.y = p.y;
    const k = g.current.drag;
    if (k < 0) return;
    const f = Math.round(clamp((p.x - LX) / LW, 0.01, 0.99) * 100) / 100;
    setPos((old) => old.map((v, i) => (i === k ? f : v)));
  };
  const release = () => {
    g.current.held = false;
    g.current.drag = -1;
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    // the manuscript bar
    ctx.fillStyle = "#18202d";
    ctx.beginPath();
    ctx.roundRect(LX, LY - 16, LW, 32, 6);
    ctx.fill();
    // quarter marks
    for (const f of [0.25, 0.5, 0.75]) {
      ctx.setLineDash([3, 5]);
      D.wire(ctx, [[toX(f), LY - 24], [toX(f), LY + 24]], "rgba(143,160,179,0.5)", 1);
      ctx.setLineDash([]);
    }
    BEATS.forEach((b, i) => {
      const ok = inWindow[i];
      const held = g.current.drag === i;
      // the usual window
      ctx.fillStyle = "rgba(71,194,107,0.16)";
      ctx.fillRect(toX(b.lo), LY - 16, toX(b.hi) - toX(b.lo), 32);
      const x = toX(pos[i]);
      const up = i % 2 === 0;
      const col = held ? D.COL.amber : ok ? D.COL.good : D.COL.accent;
      D.wire(ctx, [[x, LY - 16], [x, up ? LY - 46 : LY + 46]], col, 2.5);
      D.dot(ctx, x, LY, held ? 10 : 8, col);
      const ty = up ? LY - 62 : LY + 62;
      D.label(ctx, translate(b.name), x, ty, { size: 11, bold: true, color: col });
      D.label(ctx, `${Math.round(pos[i] * 100)} % · ${fmtInt(words(pos[i]))} · ${translate("p.")} ${Math.max(1, Math.round(words(pos[i]) / WORDS_PER_PAGE))}`, x, up ? ty - 15 : ty + 15, {
        size: 10,
        color: D.COL.muted,
      });
    });
    D.label(ctx, "0", LX, LY + 28, { size: 10, color: D.COL.muted });
    D.label(ctx, `${fmtInt(total)} ${translate("words")}`, LX + LW, LY + 28, { size: 10, color: D.COL.muted, align: "right" });
    D.label(ctx, translate("green bands: where most beat sheets put each beat · drag the dots"), 450, 232, { size: 10, color: D.COL.muted });
    D.pointer(ctx, g.current.x, g.current.y, g.current.held);
  };

  const verdict = !ordered
    ? "out of order: a later beat comes before an earlier one"
    : okCount === BEATS.length
      ? "every beat sits in its usual window"
      : okCount >= 3
        ? "close — a beat or two is early or late"
        : "the turns cluster or drift: the middle will sag or the end will rush";

  return (
    <>
      <SimCanvas
        width={900}
        height={250}
        draw={draw}
        onPointerDown={grab}
        onPointerMove={move}
        onPointerUp={release}
        label="A manuscript bar with five draggable story beats, each showing its position in percent, words and pages, and the usual window for that beat"
      />
      <Controls>
        <Slider label="Manuscript length" min={50000} max={130000} step={5000} value={total} onChange={setTotal} fmt={(v) => `${fmtInt(v)} ${tl("words")}`} />
        <div className="ctl-row">
          <button type="button" className="btn secondary small" onClick={() => setPos(BEATS.map((b) => b.classic))}>
            {tl("snap to the classic percentages")}
          </button>
          <button type="button" className="btn secondary small" onClick={() => setPos([0.19, 0.38, 0.56, 0.6, 0.97])}>
            {tl("scramble")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Beats in their window" value={`${okCount} / ${BEATS.length}`} tone={okCount === BEATS.length ? "good" : "amber"} />
        <Readout label="Midpoint at" value={`${tl("word")} ${fmtInt(words(pos[2]))} · ${tl("p.")} ${Math.round(words(pos[2]) / WORDS_PER_PAGE)}`} />
        <Readout label="Verdict" value={verdict} tone={ordered && okCount === BEATS.length ? "good" : "warn"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.2 — The scene chain: six slots, each a scene (goal, conflict,
 * outcome) or a sequel (reaction, dilemma, decision). Click a slot to
 * cycle its type; a momentum trace follows the chain, link by link.
 * ===================================================================== */

type Unit = "disaster" | "win" | "sequel" | "aimless";
const UNIT_ORDER: Unit[] = ["disaster", "win", "sequel", "aimless"];
const UNIT_INFO: Record<Unit, { name: string; sub: string; color: string }> = {
  disaster: { name: "SCENE", sub: "goal → conflict → disaster", color: "#fb7185" },
  win: { name: "SCENE", sub: "goal → conflict → clean win", color: "#f6b26b" },
  sequel: { name: "SEQUEL", sub: "reaction → dilemma → decision", color: "#4cc9f0" },
  aimless: { name: "SCENE", sub: "no goal: things just happen", color: "#8fa0b3" },
};

function chainMomentum(chain: Unit[]): { values: number[]; notes: string[] } {
  let m = 0.4;
  const values: number[] = [m];
  const notes: string[] = [];
  let run = 0;
  chain.forEach((u, i) => {
    const prev = i > 0 ? chain[i - 1] : null;
    const last = i === chain.length - 1;
    let d = 0;
    let note = "";
    if (u === "disaster") {
      run += 1;
      if (run > 3) {
        d = -0.1;
        note = "numbing: no room to feel the blows";
      } else if (prev === "sequel") {
        d = 0.2;
        note = "the decision fed this goal";
      } else {
        d = 0.14;
        note = "the disaster raises a new question";
      }
    } else {
      run = 0;
      if (u === "win") {
        d = last ? 0.08 : -0.14;
        note = last ? "the ending: a win can close the book" : "question answered: tension leaks out";
      } else if (u === "sequel") {
        if (prev === "disaster") {
          d = 0.06;
          note = "the blow lands; a new decision forms";
        } else if (prev === "sequel") {
          d = -0.18;
          note = "stalled: brooding twice in a row";
        } else {
          d = -0.08;
          note = "nothing to react to";
        }
      } else {
        d = -0.16;
        note = "no goal, nothing at stake";
      }
    }
    m = clamp(m + d, 0, 1);
    values.push(m);
    notes.push(note);
  });
  return { values, notes };
}

const CHAIN_PRESETS: Record<string, Unit[]> = {
  "all action": ["disaster", "disaster", "disaster", "disaster", "disaster", "disaster"],
  "all reflection": ["disaster", "sequel", "sequel", "sequel", "aimless", "win"],
  alternating: ["disaster", "sequel", "disaster", "sequel", "disaster", "win"],
};

export function SceneChainLab() {
  const tl = useTl();
  const [chain, setChain] = useState<Unit[]>(["aimless", "disaster", "win", "sequel", "sequel", "disaster"]);
  const ptr = useRef({ x: -100, y: -100, held: false });
  const { values, notes } = chainMomentum(chain);

  const CX = 40;
  const CW = 130;
  const GAP = 10;
  const CY = 20;
  const CH = 92;

  const onClick = (p: PointerInfo) => {
    if (p.y < CY || p.y > CY + CH) return;
    const i = Math.floor((p.x - CX) / (CW + GAP));
    if (i < 0 || i >= chain.length) return;
    if (p.x - CX - i * (CW + GAP) > CW) return;
    setChain((old) => old.map((u, k) => (k === i ? UNIT_ORDER[(UNIT_ORDER.indexOf(u) + 1) % UNIT_ORDER.length] : u)));
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    chain.forEach((u, i) => {
      const x = CX + i * (CW + GAP);
      const info = UNIT_INFO[u];
      D.card(ctx, x, CY, CW, CH, info.color, { dim: u === "aimless" });
      D.label(ctx, `${i + 1} · ${translate(info.name)}`, x + CW / 2, CY + 16, { size: 11, bold: true, color: info.color });
      D.wrapText(ctx, info.sub, x + CW / 2, CY + 38, CW - 14, 14, { size: 10, color: D.COL.text, align: "center" });
      D.wrapText(ctx, notes[i], x + CW / 2, CY + CH + 16, CW - 6, 13, { size: 9, color: D.COL.muted, align: "center" });
    });
    // momentum trace
    const GX = CX;
    const GY = 180;
    const GH = 90;
    const toX = (k: number) => GX + (k === 0 ? -10 : (k - 1) * (CW + GAP) + CW / 2);
    D.axes(ctx, GX - 14, GY, chain.length * (CW + GAP), GH, undefined, translate("momentum"));
    const pts: Array<[number, number]> = values.map((v, k) => [toX(k), GY + GH - v * GH]);
    D.curve(ctx, pts, D.COL.accent, 2.5, GY + GH);
    pts.forEach(([x, y], k) => {
      if (k > 0) D.dot(ctx, x, y, 4, values[k] >= values[k - 1] ? D.COL.good : D.COL.bad);
    });
    D.label(ctx, translate("click a card to change it: disaster → win → sequel → no goal"), 450, 292, { size: 10, color: D.COL.muted });
    D.pointer(ctx, ptr.current.x, ptr.current.y, ptr.current.held);
  };

  const end = values[values.length - 1];
  const rises = values.slice(1).filter((v, k) => v > values[k]).length;
  const verdict = end >= 0.75 ? "momentum builds to the end" : end >= 0.45 ? "it moves, but in fits and starts" : "the chain stalls: readers put the book down";

  return (
    <>
      <SimCanvas
        width={900}
        height={300}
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
        label="A chain of six scene and sequel cards with a momentum trace underneath; click a card to change its type"
      />
      <Controls>
        <div className="ctl-row">
          {Object.keys(CHAIN_PRESETS).map((k) => (
            <button key={k} type="button" className="btn secondary small" onClick={() => setChain(CHAIN_PRESETS[k])}>
              {tl(k)}
            </button>
          ))}
        </div>
      </Controls>
      <Readouts>
        <Readout label="Momentum at the end" value={`${Math.round(end * 100)} %`} tone={end >= 0.75 ? "good" : end >= 0.45 ? "amber" : "warn"} />
        <Readout label="Links that build" value={`${rises} / ${chain.length}`} />
        <Readout label="Verdict" value={verdict} tone={end >= 0.75 ? "good" : "amber"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.3 — The escalation ladder: five try–fail attempts in the middle
 * of a novel. Drag each rung's cost; every attempt must cost more than
 * the last, and the midpoint should turn the hero from reacting to acting.
 * ===================================================================== */

const ATTEMPTS = [
  "asks the bank for a loan",
  "runs a fundraiser on the street",
  "MIDPOINT",
  "confronts the landlord at the council meeting",
  "stakes her savings and her sister's trust",
];
const MID_TURN = "learns the landlord plans to demolish the street";
const MID_FLAT = "tries another fundraiser";

export function EscalationLab() {
  const tl = useTl();
  const [cost, setCost] = useState<number[]>([0.3, 0.3, 0.5, 0.35, 0.9]);
  const [turn, setTurn] = useState(false);
  // pointer position (drawn for keyboard users) and the held rung: gesture
  // working memory, not UI state
  const g = useRef({ x: -100, y: -100, held: false, drag: -1 });

  const BX = 90;
  const BW = 120;
  const GAP = 34;
  const BASE = 250;
  const H = 190;
  const xOf = (i: number) => BX + i * (BW + GAP);

  const climbs = cost.map((c, i) => (i === 0 ? true : c > cost[i - 1] + 0.02));
  const flagged = climbs.filter((v, i) => i > 0 && !v).length;
  const issues: string[] = [];
  climbs.forEach((ok, i) => {
    if (i > 0 && !ok) issues.push(`${tl("attempt")} ${i + 1}: ${tl("costs no more than the one before")}`);
  });
  if (!turn) issues.push(tl("no midpoint turn: the middle repeats itself"));

  const grab = (p: PointerInfo) => {
    g.current.held = true;
    for (let i = 0; i < cost.length; i++) {
      const x = xOf(i);
      if (p.x >= x && p.x <= x + BW && p.y > BASE - H - 20 && p.y < BASE + 10) g.current.drag = i;
    }
  };
  const move = (p: PointerInfo) => {
    g.current.x = p.x;
    g.current.y = p.y;
    const k = g.current.drag;
    if (k < 0) return;
    const v = Math.round(clamp((BASE - p.y) / H, 0.05, 1) * 20) / 20;
    setCost((old) => old.map((c, i) => (i === k ? v : c)));
  };
  const release = () => {
    g.current.held = false;
    g.current.drag = -1;
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    D.axes(ctx, BX - 20, BASE - H - 10, 5 * (BW + GAP), H + 10, undefined, translate("what it costs"));
    cost.forEach((c, i) => {
      const x = xOf(i);
      const h = c * H;
      const ok = climbs[i];
      const held = g.current.drag === i;
      const col = held ? D.COL.amber : i === 2 ? (turn ? D.COL.violet : D.COL.muted) : ok ? D.COL.accent : D.COL.bad;
      ctx.fillStyle = col;
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.roundRect(x, BASE - h, BW, h, 5);
      ctx.fill();
      ctx.globalAlpha = 1;
      D.label(ctx, `${i + 1}`, x + BW / 2, BASE - h - 12, { size: 12, bold: true, color: col });
      const text = ATTEMPTS[i] === "MIDPOINT" ? (turn ? MID_TURN : MID_FLAT) : ATTEMPTS[i];
      D.wrapText(ctx, text, x + BW / 2, BASE + 18, BW, 13, { size: 10, color: D.COL.text, align: "center" });
      if (i > 0 && !ok) D.label(ctx, "✕", x - GAP / 2, BASE - h / 2, { size: 14, bold: true, color: D.COL.bad });
    });
    D.label(ctx, translate("drag each bar's height · every attempt should cost more than the last"), 450, 18, { size: 10, color: D.COL.muted });
    D.pointer(ctx, g.current.x, g.current.y, g.current.held);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={310}
        draw={draw}
        onPointerDown={grab}
        onPointerMove={move}
        onPointerUp={release}
        label="Five bars for five attempts in a novel's middle; drag each bar's height to set what the attempt costs the heroine"
      />
      <Controls>
        <Toggle label="Midpoint turn" value={turn} onChange={setTurn} />
        <div className="ctl-row">
          <button
            type="button"
            className="btn secondary small"
            onClick={() => {
              setCost([0.15, 0.3, 0.5, 0.7, 0.95]);
              setTurn(true);
            }}
          >
            {tl("show an escalating middle")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Rungs that climb" value={`${4 - flagged} / 4`} tone={flagged ? "warn" : "good"} />
        <Readout label="Flags" value={issues.length ? issues.join(" · ") : tl("every attempt costs more — the middle climbs")} tone={issues.length ? "amber" : "good"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 5.4 — The exposition dose: how much world-building per page, and
 * how it is delivered. Reader patience and reader orientation over the
 * first thirty pages respond; the iceberg shows how much stays below.
 * ===================================================================== */

type Delivery = "dump" | "lecture" | "woven";
const DELIVERIES: Array<{ value: Delivery; label: string }> = [
  { value: "dump", label: "info-dump prologue" },
  { value: "lecture", label: "lecture in dialogue" },
  { value: "woven", label: "woven into action" },
];
const DELIVERY_COST: Record<Delivery, number> = { dump: 1, lecture: 0.75, woven: 0.3 };
const DELIVERY_GAIN: Record<Delivery, number> = { dump: 1.1, lecture: 1, woven: 0.9 };

const SAMPLES: Record<Delivery, [string, string]> = {
  dump: [
    "In the city of Vell, memories are money. A day of childhood buys a loaf; a first love buys a house.",
    "In the city of Vell, memories have been money for three hundred years, since the Accord of the Nine Banks, which established the Ledger, the Memory Courts, the Exchange Rate of the Senses and the Guild of Forgetters, whose seven ranks are as follows…",
  ],
  lecture: [
    "“You know what a first love fetches now,” said Ilse. “A house.”",
    "“As you know, brother,” said Ilse, “since the Accord of the Nine Banks, the Ledger has priced every memory, and the Guild of Forgetters, as you also know, has seven ranks…”",
  ],
  woven: [
    "Ilse paid for the bread with an afternoon from when she was six. She didn't miss it until the walk home.",
    "Ilse paid for the bread with an afternoon from when she was six. The baker weighed it on the brass Ledger scale, frowned — childhood was cheap this year — and asked for a birthday instead.",
  ],
};

export function ExpositionLab() {
  const tl = useTl();
  const [dose, setDose] = useState(7);
  const [delivery, setDelivery] = useState<Delivery>("dump");
  const ptr = useRef({ x: -100, y: -100, held: false });

  const PAGES = 30;
  const patienceAt = (p: number) => clamp(1 - (dose * DELIVERY_COST[delivery] * p) / (PAGES * 9), 0, 1);
  const orientAt = (p: number) => clamp(0.15 + (dose * DELIVERY_GAIN[delivery] * Math.min(p, 12)) / 40, 0, 1);
  const patience = patienceAt(PAGES);
  const orient = orientAt(PAGES);
  const verdict =
    orient < 0.55
      ? "lost: readers can't picture the world yet"
      : patience < 0.45
        ? "stalled: the story stops for a lecture"
        : "flowing: the world arrives with the story";
  const sample = SAMPLES[delivery][dose >= 5 ? 1 : 0];

  const draw = (ctx: CanvasRenderingContext2D) => {
    // curves
    const GX = 60;
    const GY = 30;
    const GW = 440;
    const GH = 150;
    D.axes(ctx, GX, GY, GW, GH, translate("pages read"), undefined);
    const pts = (fn: (p: number) => number): Array<[number, number]> =>
      Array.from({ length: PAGES + 1 }, (_, p) => [GX + (p / PAGES) * GW, GY + GH - fn(p) * GH]);
    D.curve(ctx, pts(patienceAt), D.COL.accent, 2.5);
    D.curve(ctx, pts(orientAt), D.COL.sky, 2.5);
    D.label(ctx, translate("reader patience"), GX + GW - 4, GY + GH - patience * GH - 10, { size: 10, color: D.COL.accent, align: "right" });
    D.label(ctx, translate("reader orientation"), GX + GW - 4, GY + GH - orient * GH + 12, { size: 10, color: D.COL.sky, align: "right" });

    // iceberg: what you know vs what is on the page
    const IX = 700;
    const WL = 110;
    const shown = 0.12 + dose * 0.07;
    ctx.fillStyle = "rgba(76,201,240,0.12)";
    ctx.fillRect(560, WL, 300, 90);
    D.wire(ctx, [[560, WL], [860, WL]], D.COL.sky, 1.5);
    const totalH = 150;
    const tip = totalH * shown;
    ctx.fillStyle = "#dde6f0";
    ctx.beginPath();
    ctx.moveTo(IX, WL - tip);
    ctx.lineTo(IX + 30 + tip * 0.3, WL);
    ctx.lineTo(IX - 30 - tip * 0.3, WL);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(221,230,240,0.35)";
    ctx.beginPath();
    ctx.moveTo(IX - 30 - tip * 0.3, WL);
    ctx.lineTo(IX + 30 + tip * 0.3, WL);
    ctx.lineTo(IX + 70, WL + 70);
    ctx.lineTo(IX - 70, WL + 70);
    ctx.closePath();
    ctx.fill();
    D.label(ctx, `${translate("on the page")} · ${Math.round(shown * 100)} %`, IX, 18, { size: 10, color: D.COL.text });
    D.label(ctx, translate("what you know about the world"), IX, WL + 84, { size: 10, color: D.COL.muted });

    // the sample
    D.panel(ctx, 20, 206, 860, 82, "#10161f");
    D.wrapText(ctx, sample, 450, 228, 820, 16, { size: 12, italic: true, color: D.COL.amber, align: "center" });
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
        label="Reader patience and reader orientation over the first thirty pages, an iceberg showing how much of the world is on the page, and a sample passage"
      />
      <Controls>
        <Slider label="Exposition per page (sentences)" min={0} max={10} step={1} value={dose} onChange={setDose} fmt={(v) => `${v}`} />
        <Segmented label="Delivery" options={DELIVERIES} value={delivery} onChange={setDelivery} />
      </Controls>
      <Readouts>
        <Readout label="Patience at page 30" value={`${Math.round(patience * 100)} %`} tone={patience >= 0.45 ? "good" : "warn"} />
        <Readout label="Orientation at page 30" value={`${Math.round(orient * 100)} %`} tone={orient >= 0.55 ? "good" : "warn"} />
        <Readout label="Verdict" value={verdict} tone={verdict.startsWith("flowing") ? "good" : "amber"} />
        <Readout label="Sample" value={tl(dose >= 5 ? "heavy dose" : "light dose")} />
      </Readouts>
    </>
  );
}

"use client";

import { useRef, useState } from "react";
import SimCanvas, { type PointerInfo } from "@/shared/SimCanvas";
import { Controls, PickSlider, Readout, Readouts, Segmented, Slider, Toggle, useTl } from "@/saga/components/controls";
import { clamp } from "@/saga/lib/sim/helpers";
import { tl as translate } from "@/saga/lib/labStrings";
import * as D from "@/saga/lib/sim/draw";

/* =====================================================================
 * Lab 3.1 — The scene/summary dial: one family story told at five speeds,
 * from three years in a paragraph to eight seconds in a paragraph — each
 * with the feeling either told or shown.
 * ===================================================================== */

const STOPS: Array<{ span: string; seconds: number; mode: string; told: string; shown: string }> = [
  {
    span: "three years",
    seconds: 3 * 365 * 86400,
    mode: "summary",
    told: "For three years Tomás visited his grandmother every Sunday. He loved her and he loved the old house. When she told him she was selling it, he was very sad.",
    shown: "For three years Tomás spent his Sundays at his grandmother's: he rehung the garden gate, learned her soup by smell, marked his height on the pantry door each spring. In the third autumn she said the house was sold, and he went out and oiled the gate anyway.",
  },
  {
    span: "one autumn",
    seconds: 90 * 86400,
    mode: "summary",
    told: "That autumn Tomás was upset about the sale. He visited more often and tried to enjoy the house while he still could, but he felt angry most of the time.",
    shown: "That autumn he came on Wednesdays as well. He photographed every room, then deleted the photos. He argued with the estate agent about the price of the pear tree, which was not for sale separately.",
  },
  {
    span: "one afternoon",
    seconds: 4 * 3600,
    mode: "half-scene",
    told: "On the last afternoon they packed the kitchen together. Tomás was sad and his grandmother was calm. They talked about the past for a long time.",
    shown: "On the last afternoon they wrapped plates in newspaper. His grandmother read out the old headlines as she went, laughing at the prices. Tomás kept one cup back, the chipped blue one, and slid it into his coat.",
  },
  {
    span: "two minutes",
    seconds: 120,
    mode: "scene",
    told: "Then she opened the pantry. Tomás felt a wave of grief and could not speak. His grandmother understood exactly how he felt.",
    shown: "Then she opened the pantry. Pencil lines climbed the door frame, each dated in her slanted hand. She ran her thumb up them, from knee height to the last one, above her own head. “You'll have to take the door,” she said. He tried to answer and couldn't.",
  },
  {
    span: "eight seconds",
    seconds: 8,
    mode: "slow motion",
    told: "He was overwhelmed. He realised that it was really over and that his childhood was ending.",
    shown: "The screwdriver slipped twice. The top hinge gave with a small dry crack and the door leaned into his arms, heavier than he expected — every line, every year — and he stood in the empty pantry holding it.",
  },
];

/** Story time in the largest sensible unit; `t` translates the unit word. */
function humanTime(sec: number, t: (s: string) => string): string {
  if (sec >= 365 * 86400) return `${(sec / (365 * 86400)).toFixed(1)} ${t("years")}`;
  if (sec >= 86400) return `${Math.round(sec / 86400)} ${t("days")}`;
  if (sec >= 3600) return `${(sec / 3600).toFixed(1)} ${t("hours")}`;
  if (sec >= 60) return `${(sec / 60).toFixed(1)} ${t("minutes")}`;
  return `${sec.toFixed(1)} ${t("seconds")}`;
}

export function ShowTellLab() {
  const tl = useTl();
  const [stop, setStop] = useState(0);
  const [shown, setShown] = useState(false);
  const s = STOPS[stop];
  const text = tl(shown ? s.shown : s.told);
  const words = text.split(/\s+/).filter(Boolean).length;
  const perWord = s.seconds / words;

  const draw = (ctx: CanvasRenderingContext2D) => {
    // the dial: five stops from summary to slow motion
    const x0 = 60;
    const x1 = 840;
    D.wire(ctx, [[x0, 46], [x1, 46]], D.COL.line, 4);
    STOPS.forEach((st, i) => {
      const x = x0 + (i * (x1 - x0)) / 4;
      const on = i === stop;
      D.dot(ctx, x, 46, on ? 11 : 7, on ? D.COL.accent : D.COL.line);
      D.label(ctx, translate(st.span), x, 24, { size: 11, bold: on, color: on ? D.COL.accent : D.COL.muted });
      D.label(ctx, translate(st.mode), x, 70, { size: 9, color: D.COL.muted });
    });
    D.label(ctx, translate("SUMMARY ←"), x0 + 30, 90, { size: 10, color: D.COL.amber });
    D.label(ctx, translate("→ SCENE"), x1 - 24, 90, { size: 10, color: D.COL.amber });

    D.panel(ctx, 40, 104, 600, 196, "#10161f");
    D.wrapText(ctx, text, 60, 128, 560, 21, { size: 14 });

    // story time vs page time
    D.meter(ctx, 670, 110, 200, "story time covered", humanTime(s.seconds, translate), D.COL.accent);
    D.meter(ctx, 670, 160, 200, "words on the page", `${words}`, D.COL.text);
    D.meter(ctx, 670, 210, 200, "story time per word", humanTime(perWord, translate), perWord > 3600 ? D.COL.amber : D.COL.good);
    D.label(ctx, translate(shown ? "feeling shown — the reader infers it" : "feeling told — the reader is informed"), 770, 278, {
      size: 10,
      color: shown ? D.COL.good : D.COL.amber,
    });
  };

  return (
    <>
      <SimCanvas width={900} height={310} draw={draw} label="A five-stop dial from summary to slow motion above a paragraph of the same family story told at that speed, with meters for story time covered and words used" />
      <Controls>
        <PickSlider label="Story time in one paragraph" values={[0, 1, 2, 3, 4]} index={stop} onChange={setStop} fmt={(v) => tl(STOPS[v].span)} />
        <Toggle label="The feeling" value={shown} onChange={setShown} on="shown" off="told" />
      </Controls>
      <Readouts>
        <Readout label="Mode" value={s.mode} tone="amber" />
        <Readout label="Story time per word" value={humanTime(perWord, tl)} />
        <Readout label="Rule" value="summarise the stretches, dramatise the turns — and let details carry the feeling" />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.2 — Plants and payoffs: connect act-one setups to act-three
 * payoffs. Unpaid plants are unfired guns; unplanted payoffs are a
 * helicopter from nowhere.
 * ===================================================================== */

const PLANTS: Array<{ id: string; text: string }> = [
  { id: "p1", text: "Gran hides spare keys in the flour tin." },
  { id: "p2", text: "The causeway floods fast when the tide turns." },
  { id: "p3", text: "Lena practises sign language with her deaf brother." },
  { id: "p4", text: "The farm dog barks at every stranger." },
  { id: "p5", text: "The church bell is cracked and hasn't rung in years." },
  { id: "p6", text: "Lena's cousin flies the coastguard helicopter." },
];
const PAYOFFS: Array<{ id: string; text: string }> = [
  { id: "q1", text: "Lena opens the locked cellar with a key from the flour tin." },
  { id: "q2", text: "The smuggler is cut off on the island by the tide." },
  { id: "q3", text: "Lena signs a warning to her brother across the crowded hall." },
  { id: "q4", text: "The dog stayed silent that night — so the thief was someone it knew." },
  { id: "q5", text: "A coastguard helicopter appears and lifts them off the rocks." },
];
const VALID = new Set(["p1-q1", "p2-q2", "p3-q3", "p4-q4", "p6-q5"]);

export function PlantsLab() {
  const tl = useTl();
  const [links, setLinks] = useState<string[]>([]);
  const [picked, setPicked] = useState<string | null>(null);
  const [plantPilot, setPlantPilot] = useState(false);
  const [cutBell, setCutBell] = useState(false);
  const ptr = useRef({ x: -100, y: -100, held: false });

  const plants = PLANTS.filter((p) => (p.id !== "p6" || plantPilot) && (p.id !== "p5" || !cutBell));
  const liveLinks = links.filter((l) => plants.some((p) => l.startsWith(`${p.id}-`)));

  const PW = 300;
  const PH = 50;
  const LX = 30;
  const RX = 570;
  const py = (i: number) => 40 + i * 58;

  const plantStatus = (id: string) => {
    const mine = liveLinks.filter((l) => l.startsWith(`${id}-`));
    if (mine.length === 0) return "unfired";
    return mine.some((l) => VALID.has(l)) ? "paid" : "mismatch";
  };
  const payoffStatus = (id: string) => {
    const mine = liveLinks.filter((l) => l.endsWith(`-${id}`));
    if (mine.some((l) => VALID.has(l))) return "earned";
    return mine.length ? "mismatch" : "unearned";
  };
  const earned = PAYOFFS.filter((q) => payoffStatus(q.id) === "earned").length;
  const unearned = PAYOFFS.filter((q) => payoffStatus(q.id) !== "earned").length;
  const unfired = plants.filter((p) => plantStatus(p.id) === "unfired").length;
  const mismatched = liveLinks.filter((l) => !VALID.has(l)).length;

  const hit = (p: PointerInfo): string | null => {
    for (let i = 0; i < plants.length; i++) {
      if (p.x >= LX && p.x <= LX + PW && p.y >= py(i) && p.y <= py(i) + PH) return plants[i].id;
    }
    for (let i = 0; i < PAYOFFS.length; i++) {
      if (p.x >= RX && p.x <= RX + PW && p.y >= py(i) && p.y <= py(i) + PH) return PAYOFFS[i].id;
    }
    return null;
  };

  const onClick = (p: PointerInfo) => {
    const id = hit(p);
    if (!id) {
      setPicked(null);
      return;
    }
    if (!picked) {
      setPicked(id);
      return;
    }
    const a = picked.startsWith("p") ? picked : id;
    const b = picked.startsWith("q") ? picked : id;
    if (a.startsWith("p") && b.startsWith("q")) {
      const key = `${a}-${b}`;
      setLinks((ls) => (ls.includes(key) ? ls.filter((l) => l !== key) : [...ls, key]));
      setPicked(null);
    } else {
      setPicked(id); // two of the same side: start over from the new one
    }
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    D.label(ctx, translate("ACT I · plants"), LX + PW / 2, 18, { size: 11, bold: true, color: D.COL.muted });
    D.label(ctx, translate("ACT III · payoffs"), RX + PW / 2, 18, { size: 11, bold: true, color: D.COL.muted });

    for (const l of liveLinks) {
      const [a, b] = l.split("-");
      const ia = plants.findIndex((p) => p.id === a);
      const ib = PAYOFFS.findIndex((q) => q.id === b);
      if (ia < 0 || ib < 0) continue;
      const ok = VALID.has(l);
      ctx.strokeStyle = ok ? D.COL.good : D.COL.bad;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(LX + PW, py(ia) + PH / 2);
      ctx.bezierCurveTo(450, py(ia) + PH / 2, 450, py(ib) + PH / 2, RX, py(ib) + PH / 2);
      ctx.stroke();
    }

    plants.forEach((p, i) => {
      const st = plantStatus(p.id);
      const edge = st === "paid" ? D.COL.good : st === "mismatch" ? D.COL.bad : D.COL.amber;
      D.card(ctx, LX, py(i), PW, PH, edge, { glowing: picked === p.id });
      D.wrapText(ctx, p.text, LX + 14, py(i) + 16, PW - 24, 15, { size: 11.5 });
      if (st === "unfired") D.label(ctx, translate("unfired"), LX + PW - 30, py(i) + PH - 8, { size: 9, color: D.COL.amber });
    });
    PAYOFFS.forEach((q, i) => {
      const st = payoffStatus(q.id);
      const edge = st === "earned" ? D.COL.good : st === "mismatch" ? D.COL.bad : D.COL.amber;
      D.card(ctx, RX, py(i), PW, PH, edge, { glowing: picked === q.id });
      D.wrapText(ctx, q.text, RX + 14, py(i) + 16, PW - 24, 15, { size: 11.5 });
      if (st === "unearned") D.label(ctx, translate("unearned"), RX + PW - 34, py(i) + PH - 8, { size: 9, color: D.COL.amber });
    });
    D.label(ctx, translate(picked ? "now click the card on the other side" : "click a plant, then a payoff, to connect them (click again to cut)"), 450, 392, {
      size: 10,
      color: D.COL.muted,
    });
    D.pointer(ctx, ptr.current.x, ptr.current.y, ptr.current.held);
  };

  const clean = earned === 5 && unfired === 0 && mismatched === 0;

  return (
    <>
      <SimCanvas
        width={900}
        height={404}
        draw={draw}
        onClick={onClick}
        onPointerMove={(p) => {
          ptr.current.x = p.x;
          ptr.current.y = p.y;
        }}
        onPointerDown={() => (ptr.current.held = true)}
        onPointerUp={() => (ptr.current.held = false)}
        label="Setups from act one on the left and payoffs from act three on the right; click one of each to connect them"
      />
      <Controls>
        <Toggle label="Revise act I: plant the cousin who flies helicopters" value={plantPilot} onChange={setPlantPilot} on="planted" off="not planted" />
        <Toggle label="Revise act I: cut the cracked bell" value={cutBell} onChange={setCutBell} on="cut" off="kept" />
        <div className="ctl-row">
          <button
            type="button"
            className="btn secondary small"
            onClick={() => {
              setLinks([]);
              setPicked(null);
            }}
          >
            {tl("↺ clear links")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Earned payoffs" value={`${earned} / ${PAYOFFS.length}`} tone={earned === 5 ? "good" : "amber"} />
        <Readout label="Unfired guns" value={`${unfired}`} tone={unfired ? "warn" : "good"} />
        <Readout label="Unearned payoffs" value={`${unearned}`} tone={unearned ? "warn" : "good"} />
        <Readout label="Verdict" value={clean ? "every gun fires, every rescue was planted" : mismatched ? "a link that doesn't fit: that plant can't pay off that payoff" : "keep connecting — then revise act I"} tone={clean ? "good" : "amber"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.3 (capstone) — The listener log: while (or right after) you tell
 * your story, mark where the listener leaned in and where they drifted.
 * The trace shows where to revise first.
 * ===================================================================== */

type Mark = { t: number; kind: "in" | "drift" };
type MarkMode = "in" | "drift" | "erase";
const MARK_MODES: Array<{ value: MarkMode; label: string }> = [
  { value: "in", label: "leaned in" },
  { value: "drift", label: "drifted" },
  { value: "erase", label: "erase" },
];
const EXAMPLE: Mark[] = [
  { t: 12, kind: "in" },
  { t: 48, kind: "drift" },
  { t: 70, kind: "drift" },
  { t: 105, kind: "in" },
  { t: 150, kind: "in" },
  { t: 200, kind: "drift" },
  { t: 240, kind: "in" },
  { t: 262, kind: "in" },
];

const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

export function ListenerLogLab() {
  const tl = useTl();
  const [length, setLength] = useState(5);
  const [marks, setMarks] = useState<Mark[]>([]);
  const [mode, setMode] = useState<MarkMode>("in");
  const ptr = useRef({ x: -100, y: -100, held: false });

  const total = length * 60;
  const TX = 50;
  const TW = 800;
  const TY = 60;
  const TH = 170;
  const toX = (s: number) => TX + (s / total) * TW;

  // engagement trace: a baseline plus a bump per mark
  const N = 160;
  const trace: number[] = [];
  for (let i = 0; i <= N; i++) {
    const s = (i / N) * total;
    let v = 0.5;
    for (const m of marks) {
      if (m.t > total) continue;
      const w = Math.exp(-(((s - m.t) / 18) ** 2));
      v += (m.kind === "in" ? 0.32 : -0.32) * w;
    }
    trace.push(clamp(v, 0.02, 0.98));
  }
  let lowIdx = -1;
  let lowVal = 0.42;
  trace.forEach((v, i) => {
    if (v < lowVal) {
      lowVal = v;
      lowIdx = i;
    }
  });
  const lowAt = lowIdx >= 0 ? (lowIdx / N) * total : -1;
  const ins = marks.filter((m) => m.kind === "in" && m.t <= total).length;
  const drifts = marks.filter((m) => m.kind === "drift" && m.t <= total).length;
  const setupHooked = marks.some((m) => m.kind === "in" && m.t <= total * 0.25);
  const endingHooked = marks.some((m) => m.kind === "in" && m.t >= total * 0.75 && m.t <= total);

  const onClick = (p: PointerInfo) => {
    if (p.y < TY - 10 || p.y > TY + TH + 10 || p.x < TX || p.x > TX + TW) return;
    const s = Math.round(((p.x - TX) / TW) * total / 5) * 5;
    if (mode === "erase") {
      setMarks((ms) => ms.filter((m) => Math.abs(m.t - s) > total / 40));
    } else {
      setMarks((ms) => [...ms.filter((m) => m.t !== s), { t: s, kind: mode }].sort((a, b) => a.t - b.t));
    }
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    D.panel(ctx, TX - 10, TY - 30, TW + 20, TH + 60);
    // act guides
    for (const [f, name] of [
      [0.25, "end of setup"],
      [0.75, "climax zone"],
    ] as const) {
      ctx.setLineDash([3, 6]);
      D.wire(ctx, [[toX(total * f), TY], [toX(total * f), TY + TH]], "rgba(143,160,179,0.35)", 1);
      ctx.setLineDash([]);
      D.label(ctx, translate(name), toX(total * f), TY - 16, { size: 9, color: D.COL.muted });
    }
    // 5-minute limit
    if (total > 300) {
      ctx.fillStyle = "rgba(242,109,109,0.12)";
      ctx.fillRect(toX(300), TY, TX + TW - toX(300), TH);
      D.label(ctx, translate("over five minutes"), (toX(300) + TX + TW) / 2, TY + 12, { size: 10, color: D.COL.bad });
    }
    D.wire(ctx, [[TX, TY + TH / 2], [TX + TW, TY + TH / 2]], "rgba(143,160,179,0.25)", 1);
    const pts: Array<[number, number]> = trace.map((v, i) => [TX + (i / N) * TW, TY + TH - v * TH]);
    D.curve(ctx, pts, D.COL.accent, 2.5, TY + TH);
    for (const m of marks) {
      if (m.t > total) continue;
      const x = toX(m.t);
      D.dot(ctx, x, m.kind === "in" ? TY + 14 : TY + TH - 14, 7, m.kind === "in" ? D.COL.good : D.COL.bad);
      D.label(ctx, m.kind === "in" ? "▲" : "▼", x, m.kind === "in" ? TY + 30 : TY + TH - 30, { size: 10, color: m.kind === "in" ? D.COL.good : D.COL.bad });
    }
    if (lowAt >= 0) {
      const x = toX(lowAt);
      ctx.strokeStyle = D.COL.amber;
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 30, TY + 2, 60, TH - 4);
      D.label(ctx, translate("revise here first"), x, TY + TH + 14, { size: 10, bold: true, color: D.COL.amber });
    }
    for (let m = 0; m <= length; m++) D.label(ctx, `${m}:00`, toX(m * 60), TY + TH + 30, { size: 9, color: D.COL.muted });
    D.label(ctx, translate("click the timeline to log a moment"), 450, 296, { size: 10, color: D.COL.muted });
    D.pointer(ctx, ptr.current.x, ptr.current.y, ptr.current.held);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={310}
        draw={draw}
        onClick={onClick}
        onPointerMove={(p) => {
          ptr.current.x = p.x;
          ptr.current.y = p.y;
        }}
        onPointerDown={() => (ptr.current.held = true)}
        onPointerUp={() => (ptr.current.held = false)}
        label="A timeline of your told story; click to log moments where the listener leaned in or drifted, and an engagement trace shows where to revise first"
      />
      <Controls>
        <Segmented label="Log" options={MARK_MODES} value={mode} onChange={setMode} />
        <Slider label="How long you talked" min={2} max={8} step={0.5} value={length} onChange={setLength} fmt={(v) => `${v} ${tl("minutes")}`} />
        <div className="ctl-row">
          <button type="button" className="btn secondary small" onClick={() => setMarks(EXAMPLE)}>
            {tl("load an example log")}
          </button>
          <button type="button" className="btn secondary small" onClick={() => setMarks([])}>
            {tl("↺ clear")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Leaned in / drifted" value={`${ins} / ${drifts}`} tone={ins >= drifts ? "good" : "warn"} />
        <Readout label="Revise first" value={lowAt >= 0 ? `${mmss(Math.max(0, lowAt - 15))}–${mmss(Math.min(total, lowAt + 15))}` : tl("no clear dip yet")} tone={lowAt >= 0 ? "amber" : "good"} />
        <Readout label="Setup" value={setupHooked ? "hooked them early" : "no lean-in in the first quarter — start closer to the trouble"} tone={setupHooked ? "good" : "warn"} />
        <Readout label="Ending" value={endingHooked ? "the end landed" : "no lean-in near the end — sharpen the change"} tone={endingHooked ? "good" : "warn"} />
        <Readout label="Time" value={total > 300 ? "over five minutes — cut before you retell" : "under five minutes"} tone={total > 300 ? "warn" : "good"} />
      </Readouts>
    </>
  );
}

"use client";

import { useRef, useState } from "react";
import SimCanvas, { type PointerInfo } from "@/shared/SimCanvas";
import { Controls, Readout, Readouts, Toggle, useTl } from "@/saga/components/controls";
import { tl as translate } from "@/saga/lib/labStrings";
import * as D from "@/saga/lib/sim/draw";

/* =====================================================================
 * Lab 0.1 — The story switchboard: one day in a baker's life, and three
 * switches — want, obstacle, change. Flip them and watch the same five
 * beats turn from an anecdote into a story (or into something lopsided).
 * ===================================================================== */

type Ingredients = { w: boolean; o: boolean; c: boolean };

function beatsFor({ w, o, c }: Ingredients): string[] {
  const b1 = w
    ? "Mara needs the fair's baking prize, or the bank takes her bakery."
    : "Mara gets up early and bakes bread.";
  const b2 = o
    ? "Overnight her oven cracks. The only other oven in town belongs to her rival, Jo."
    : "She carries the loaves to the village fair.";
  const b3 =
    w && o
      ? "She swallows her pride and knocks on Jo's door."
      : o
        ? "She bakes in Jo's oven instead."
        : w
          ? "She sets her best loaf on the prize table."
          : "People buy bread all morning.";
  const b4 =
    w && o
      ? "Jo lends her the oven — then enters the same contest."
      : o
        ? "Jo's oven bakes unevenly; some loaves burn."
        : w
          ? "The judges taste every loaf."
          : "In the afternoon she packs up.";
  let b5: string;
  if (c) {
    if (w && o) b5 = "Jo wins. Then Jo offers to go into business together — and Mara, who has never asked anyone for help, says yes.";
    else if (w) b5 = "She wins — and realises, out of nowhere, that she never liked baking.";
    else if (o) b5 = "On the way home she decides to become a kinder person.";
    else b5 = "Walking home, she suddenly decides to sell the bakery.";
  } else {
    if (w && o) b5 = "Jo's loaf wins. Mara goes home exactly as she was.";
    else if (w) b5 = "She wins the prize and keeps the bakery.";
    else if (o) b5 = "She sells what didn't burn and goes home.";
    else b5 = "She walks home in the evening.";
  }
  return [b1, b2, b3, b4, b5];
}

const VERDICTS: Record<string, { name: string; why: string; tone: "warn" | "good" | "amber" }> = {
  "000": { name: "an anecdote", why: "Things happened. Nobody wanted anything, so nothing was ever at stake.", tone: "warn" },
  "100": { name: "a wish granted", why: "She wanted it and got it. Without an obstacle there was never a question.", tone: "warn" },
  "010": { name: "a mishap", why: "Trouble with no want to threaten is just inconvenience.", tone: "warn" },
  "001": { name: "a non sequitur", why: "A change from nowhere: nothing came before it for the ending to resolve.", tone: "warn" },
  "110": { name: "a plot", why: "Want meets obstacle and the listener leans in — but the ending changes nothing.", tone: "amber" },
  "101": { name: "a sermon", why: "The change is announced, not earned: nothing pushed back against her.", tone: "amber" },
  "011": { name: "an ordeal", why: "Things happen to her, but she never chooses anything, so the change feels arbitrary.", tone: "amber" },
  "111": { name: "a story", why: "She wanted, she was blocked, and the struggle changed her.", tone: "good" },
};

/** Listener interest at each of the five beats, 0..1. */
function interestCurve({ w, o, c }: Ingredients): number[] {
  const out: number[] = [];
  for (let i = 0; i < 5; i++) {
    let v = 0.18 - i * 0.02; // a plain sequence slowly loses the room
    if (w) v += 0.22; // a want raises the question "will she?"
    if (o && i >= 1) v += 0.08 + i * 0.07; // obstacles push the question harder
    if (w && o && i >= 1) v += 0.06 * i; // ...and they compound: blocked want = suspense
    if (i === 4) {
      if (c && w && o) v += 0.22; // an earned change pays the whole thing off
      else if (c) v += 0.05; // an unearned change barely registers
      else if (w && o) v -= 0.12; // a struggle that leads nowhere deflates
    }
    out.push(Math.max(0.03, Math.min(0.97, v)));
  }
  return out;
}

export function StorySwitchLab() {
  const [want, setWant] = useState(false);
  const [obstacle, setObstacle] = useState(false);
  const [change, setChange] = useState(false);
  const ing = { w: want, o: obstacle, c: change };
  const beats = beatsFor(ing);
  const plain = beatsFor({ w: false, o: false, c: false });
  const curve = interestCurve(ing);
  const key = `${want ? 1 : 0}${obstacle ? 1 : 0}${change ? 1 : 0}`;
  const verdict = VERDICTS[key];
  const count = [want, obstacle, change].filter(Boolean).length;

  const draw = (ctx: CanvasRenderingContext2D, _dt: number, t: number) => {
    const cw = 160;
    const gap = 16;
    const x0 = 22;
    for (let i = 0; i < 5; i++) {
      const x = x0 + i * (cw + gap);
      const changed = beats[i] !== plain[i];
      D.card(ctx, x, 20, cw, 150, changed ? D.COL.accent : D.COL.line, { glowing: changed && Math.sin(t * 3 + i) > 0.6 });
      D.label(ctx, `${i + 1}`, x + 20, 36, { size: 11, bold: true, color: D.COL.muted });
      D.wrapText(ctx, beats[i], x + 14, 58, cw - 22, 16, { size: 12 });
    }

    // the interest curve under the beats
    const px = x0;
    const py = 200;
    const pw = 5 * cw + 4 * gap;
    const ph = 110;
    D.panel(ctx, px, py, pw, ph, "#0b1119");
    D.label(ctx, translate("listener interest"), px + 70, py + 14, { size: 10, color: D.COL.muted });
    ctx.setLineDash([4, 6]);
    D.wire(ctx, [[px, py + ph * 0.55], [px + pw, py + ph * 0.55]], "rgba(242,109,109,0.4)", 1);
    ctx.setLineDash([]);
    D.label(ctx, translate("drifting off"), px + pw - 50, py + ph * 0.55 + 10, { size: 9, color: D.COL.bad });
    const pts: Array<[number, number]> = curve.map((v, i) => [x0 + i * (cw + gap) + cw / 2, py + ph - 8 - v * (ph - 20)]);
    D.curve(ctx, pts, verdict.tone === "good" ? D.COL.good : D.COL.accent, 3, py + ph);
    pts.forEach(([x, y]) => D.dot(ctx, x, y, 5, D.COL.text));

    D.label(ctx, `${translate("This is")} ${translate(verdict.name)}.`, 450, 334, {
      size: 15,
      bold: true,
      color: verdict.tone === "good" ? D.COL.good : verdict.tone === "amber" ? D.COL.amber : D.COL.bad,
    });
  };

  return (
    <>
      <SimCanvas width={900} height={350} draw={draw} label="Five story beats about a baker, with a listener-interest curve underneath that changes as you switch want, obstacle and change on and off" />
      <Controls>
        <Toggle label="Want" value={want} onChange={setWant} />
        <Toggle label="Obstacle" value={obstacle} onChange={setObstacle} />
        <Toggle label="Change" value={change} onChange={setChange} />
      </Controls>
      <Readouts>
        <Readout label="Ingredients" value={`${count} / 3`} tone={count === 3 ? "good" : "amber"} />
        <Readout label="Verdict" value={verdict.name} tone={verdict.tone} />
        <Readout label="Why" value={verdict.why} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 0.2 — The causality chain: six event cards and the links between
 * them. Swap cards into order, then replace every "and then" with "but"
 * or "therefore" — only where the logic actually holds.
 * ===================================================================== */

type Link = "and then" | "but" | "therefore";
const LINK_CYCLE: Link[] = ["and then", "but", "therefore"];

const EVENTS: Record<string, string> = {
  a: "Jonas borrows his sister's car without asking.",
  b: "He scrapes it on a bollard in the car park.",
  c: "He decides to get it fixed before she notices.",
  d: "The garage needs the car until Friday.",
  e: "His sister needs the car tomorrow for a job interview.",
  f: "He confesses — and talks a neighbour into lending him a car to drive her.",
};

/** Which connector is honest when event x directly precedes event y. */
const RELATION: Record<string, Exclude<Link, "and then">> = {
  "a>b": "but",
  "b>c": "therefore",
  "c>d": "but",
  "c>e": "but",
  "d>e": "but",
  "e>d": "but",
  "d>f": "therefore",
  "e>f": "therefore",
};

const START_ORDER = ["d", "a", "e", "b", "f", "c"];

type LinkJudgement = "flat" | "valid" | "wrong-word" | "non-sequitur";

function judge(x: string, y: string, link: Link): LinkJudgement {
  if (link === "and then") return "flat";
  const rel = RELATION[`${x}>${y}`];
  if (!rel) return "non-sequitur";
  return rel === link ? "valid" : "wrong-word";
}

export function CausalityLab() {
  const tl = useTl();
  const [order, setOrder] = useState<string[]>(START_ORDER);
  const [links, setLinks] = useState<Link[]>(["and then", "and then", "and then", "and then", "and then"]);
  const [picked, setPicked] = useState<number | null>(null);
  const ptr = useRef({ x: -100, y: -100, held: false });

  const CW = 120;
  const GAP = 28;
  const X0 = 22;
  const CY = 24;
  const CH = 150;
  const LY = 214;
  const cardX = (i: number) => X0 + i * (CW + GAP);
  const linkX = (i: number) => cardX(i) + CW + GAP / 2;

  const judgements = links.map((l, i) => judge(order[i], order[i + 1], l));
  const valid = judgements.filter((j) => j === "valid").length;
  const broken = judgements.filter((j) => j === "wrong-word" || j === "non-sequitur").length;
  const flat = judgements.filter((j) => j === "flat").length;

  const hit = (p: PointerInfo): { kind: "card" | "link"; i: number } | null => {
    for (let i = 0; i < 6; i++) {
      if (p.x >= cardX(i) && p.x <= cardX(i) + CW && p.y >= CY && p.y <= CY + CH) return { kind: "card", i };
    }
    for (let i = 0; i < 5; i++) {
      if (Math.abs(p.x - linkX(i)) < 46 && Math.abs(p.y - LY) < 18) return { kind: "link", i };
    }
    return null;
  };

  const onClick = (p: PointerInfo) => {
    const h = hit(p);
    if (!h) {
      setPicked(null);
      return;
    }
    if (h.kind === "link") {
      setLinks((ls) => ls.map((l, i) => (i === h.i ? LINK_CYCLE[(LINK_CYCLE.indexOf(l) + 1) % 3] : l)));
      return;
    }
    if (picked === null) {
      setPicked(h.i);
    } else if (picked === h.i) {
      setPicked(null);
    } else {
      const a = picked;
      const b = h.i;
      setOrder((o) => {
        const n = [...o];
        [n[a], n[b]] = [n[b], n[a]];
        return n;
      });
      setPicked(null);
    }
  };

  const reset = () => {
    setOrder(START_ORDER);
    setLinks(["and then", "and then", "and then", "and then", "and then"]);
    setPicked(null);
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    for (let i = 0; i < 6; i++) {
      const x = cardX(i);
      const sel = picked === i;
      D.card(ctx, x, CY, CW, CH, sel ? D.COL.amber : D.COL.accent, { glowing: sel });
      D.wrapText(ctx, EVENTS[order[i]], x + 12, CY + 20, CW - 18, 15, { size: 11.5 });
    }
    for (let i = 0; i < 5; i++) {
      const j = judgements[i];
      const color = j === "valid" ? D.COL.good : j === "flat" ? D.COL.muted : D.COL.bad;
      const x = linkX(i);
      D.wire(ctx, [[x, CY + CH], [x, LY - 14]], color, 1.5);
      ctx.fillStyle = "#101825";
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(x - 44, LY - 13, 88, 26, 13);
      ctx.fill();
      ctx.stroke();
      D.label(ctx, translate(links[i]), x, LY, { size: 11, bold: true, color });
      const note = j === "valid" ? "✓" : j === "wrong-word" ? translate("wrong word") : j === "non-sequitur" ? translate("doesn't follow") : "";
      if (note) D.label(ctx, note, x, LY + 24, { size: 9, color });
    }

    // causality meter
    D.barGauge(ctx, 250, 262, 400, 18, valid / 5, valid === 5 ? D.COL.good : D.COL.accent, `${translate("causality")} ${valid} / 5`);
    D.label(
      ctx,
      translate(picked === null ? "click a card, then another, to swap them · click a link to change it" : "now click the card to swap with"),
      450,
      296,
      { size: 10, color: D.COL.muted }
    );
    D.pointer(ctx, ptr.current.x, ptr.current.y, ptr.current.held);
  };

  const status =
    valid === 5
      ? "a chain: every event causes or complicates the next"
      : broken > 0
        ? "some links claim a cause that isn't there"
        : flat >= 3
          ? "mostly 'and then' — a list, not a story"
          : "getting there — keep linking";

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
        label="Six event cards in a row with a connector between each pair; click cards to swap them and click connectors to cycle and then, but, therefore"
      />
      <Controls>
        <div className="ctl-row">
          <button type="button" className="btn secondary small" onClick={reset}>
            {tl("↺ shuffle back")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Causal links" value={`${valid} / 5`} tone={valid === 5 ? "good" : "amber"} />
        <Readout label="Broken links" value={`${broken}`} tone={broken > 0 ? "warn" : "good"} />
        <Readout label="Chain" value={status} tone={valid === 5 ? "good" : broken > 0 ? "warn" : "amber"} />
        <Readout label="Order" value={order.map((k) => k.toUpperCase()).join(" → ")} />
      </Readouts>
    </>
  );
}

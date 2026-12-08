"use client";

import { useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Controls, PickSlider, Readout, Readouts, Segmented, Slider, Toggle, useTl } from "@/saga/components/controls";
import { clamp } from "@/saga/lib/sim/helpers";
import { tl as translate } from "@/saga/lib/labStrings";
import * as D from "@/saga/lib/sim/draw";

/* =====================================================================
 * Lab 1.1 — The arc shaper: an outer story (the want) and an inner story
 * (from the lie toward the need), drawn as two curves. Choose the ending
 * and watch which kind of arc you have built — and whether it is earned.
 * ===================================================================== */

type Ending = "win-learn" | "win-miss" | "lose-learn" | "lose-miss";

const ENDINGS: Array<{ value: Ending; label: string }> = [
  { value: "win-learn", label: "gets want · learns need" },
  { value: "win-miss", label: "gets want · misses need" },
  { value: "lose-learn", label: "loses want · learns need" },
  { value: "lose-miss", label: "loses want · misses need" },
];

const ARC_NAMES: Record<Ending, string> = {
  "win-learn": "positive change arc",
  "win-miss": "hollow victory",
  "lose-learn": "bittersweet arc",
  "lose-miss": "tragic fall",
};

export function ArcLab() {
  const [want, setWant] = useState(0.7);
  const [gap, setGap] = useState(0.6);
  const [flaw, setFlaw] = useState(0.5);
  const [ending, setEnding] = useState<Ending>("win-learn");

  const getsWant = ending.startsWith("win");
  const learns = ending.endsWith("learn");
  const flatArc = gap < 0.1;

  /** Outer story: progress toward the want, 0..1, over story time t. */
  const outer = (t: number) => {
    const chase = 0.08 + want * 0.55 * Math.min(1, t / 0.75);
    const setbacks = -0.08 * want * Math.sin(t * Math.PI * 6) * (t < 0.8 ? 1 : 0);
    const dip = t > 0.6 && t < 0.85 ? -0.35 * Math.sin(((t - 0.6) / 0.25) * Math.PI) * (0.4 + flaw * 0.6) : 0;
    let v = chase + setbacks + dip;
    if (t > 0.85) {
      const k = (t - 0.85) / 0.15;
      const end = getsWant ? 0.95 : 0.08;
      v = v * (1 - k) + end * k;
    }
    return clamp(v, 0.02, 0.98);
  };

  /** Inner story: 0 = deep in the lie, 1 = living the truth. */
  const start = clamp(0.95 - gap, 0.05, 0.95);
  const darkest = clamp(start - 0.3 * flaw, 0.02, 0.95);
  const inner = (t: number) => {
    if (flatArc) return 0.92;
    if (t < 0.75) {
      // the flaw drags the character deeper into the lie as pressure mounts
      return start + (darkest - start) * Math.pow(t / 0.75, 1.4);
    }
    const k = (t - 0.75) / 0.25;
    const end = learns ? 0.95 : clamp(darkest - 0.05, 0.02, 1);
    return darkest + (end - darkest) * (k * k * (3 - 2 * k));
  };

  const change = flatArc ? 0 : learns ? 0.95 - start : -(start - inner(1));
  let verdict: string;
  let tone: "warn" | "good" | "amber" = "good";
  if (flatArc) {
    verdict = "flat arc: the hero already holds the truth and changes the people around them instead";
    tone = "amber";
  } else if (want < 0.25) {
    verdict = "a passive hero: with a weak want the outer story stalls, whatever the inner one does";
    tone = "warn";
  } else if (learns && flaw < 0.2) {
    verdict = "too easy: a lie that never really held cannot be overcome dramatically";
    tone = "warn";
  } else if (learns && gap > 0.45 && flaw > 0.45) {
    verdict = "big and earned: a deep lie, a real struggle against it, a real change";
  } else if (!learns && getsWant) {
    verdict = "the hero wins the prize and loses the point — chilling when meant, empty when not";
    tone = "amber";
  } else if (!learns) {
    verdict = "the flaw wins: the hero clings to the lie all the way down";
    tone = "amber";
  } else {
    verdict = "a modest change — deepen the lie or the flaw for more weight";
    tone = "amber";
  }

  const draw = (ctx: CanvasRenderingContext2D) => {
    const px = 70;
    const py = 30;
    const pw = 560;
    const ph = 260;
    D.panel(ctx, px - 10, py - 10, pw + 20, ph + 40);
    D.axes(ctx, px, py, pw, ph, "story time →");
    for (const [f, name] of [
      [0.25, "act break"],
      [0.5, "midpoint"],
      [0.75, "dark moment"],
    ] as const) {
      ctx.setLineDash([3, 6]);
      D.wire(ctx, [[px + pw * f, py], [px + pw * f, py + ph]], "rgba(143,160,179,0.35)", 1);
      ctx.setLineDash([]);
      D.label(ctx, translate(name), px + pw * f, py + 8, { size: 9, color: D.COL.muted });
    }
    const N = 80;
    const outPts: Array<[number, number]> = [];
    const inPts: Array<[number, number]> = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      outPts.push([px + t * pw, py + ph - outer(t) * ph]);
      inPts.push([px + t * pw, py + ph - inner(t) * ph]);
    }
    D.curve(ctx, outPts, D.COL.amber, 3);
    D.curve(ctx, inPts, D.COL.accent, 3);
    D.label(ctx, translate("want (outer story)"), px + pw + 12, outPts[N][1], { size: 10, color: D.COL.amber, align: "left" });
    D.label(ctx, translate("truth (inner story)"), px + pw + 12, inPts[N][1] + (Math.abs(outPts[N][1] - inPts[N][1]) < 14 ? 14 : 0), {
      size: 10,
      color: D.COL.accent,
      align: "left",
    });
    D.label(ctx, translate("lie"), px - 22, py + ph - 6, { size: 9, color: D.COL.muted });
    D.label(ctx, translate("truth"), px - 24, py + 6, { size: 9, color: D.COL.muted });

    // an example character card, so the abstractions have a face
    D.card(ctx, 730, 30, 160, 200, D.COL.accent);
    D.label(ctx, translate("example"), 810, 46, { size: 10, color: D.COL.muted });
    let y = 66;
    y = D.wrapText(ctx, translate("Want: win the national swimming final."), 744, y, 138, 14, { size: 11 });
    y = D.wrapText(ctx, translate("Lie: I am only worth what I win."), 744, y + 6, 138, 14, { size: 11, color: D.COL.amber });
    D.wrapText(ctx, translate("Need: to be loved without a medal round her neck."), 744, y + 6, 138, 14, { size: 11, color: D.COL.accent });
    D.label(ctx, translate(ARC_NAMES[ending]), 810, 262, { size: 13, bold: true, color: tone === "warn" ? D.COL.bad : D.COL.text });
  };

  return (
    <>
      <SimCanvas width={900} height={320} draw={draw} label="Two curves over story time: progress toward the want, and movement from the lie toward the truth" />
      <Controls>
        <Slider label="Want strength" min={0} max={1} step={0.05} value={want} onChange={setWant} fmt={(v) => `${Math.round(v * 100)} %`} />
        <Slider label="Lie–truth gap" min={0} max={0.9} step={0.05} value={gap} onChange={setGap} fmt={(v) => `${Math.round(v * 100)} %`} />
        <Slider label="Flaw grip" min={0} max={1} step={0.05} value={flaw} onChange={setFlaw} fmt={(v) => `${Math.round(v * 100)} %`} />
        <Segmented label="Ending" options={ENDINGS} value={ending} onChange={setEnding} />
      </Controls>
      <Readouts>
        <Readout label="Arc" value={flatArc ? "flat arc" : ARC_NAMES[ending]} tone={tone} />
        <Readout label="Inner change" value={`${change >= 0 ? "+" : ""}${Math.round(change * 100)} %`} tone={change > 0.3 ? "good" : "amber"} />
        <Readout label="Diagnosis" value={verdict} tone={tone} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.2 — The stakes meter: how many people are at risk is not how much
 * the reader feels. Widen the circle, deepen the loss, give the reader
 * time with the character — and watch the two numbers part ways.
 * ===================================================================== */

type Who = "self" | "loved" | "town" | "world";
const WHO: Array<{ value: Who; label: string }> = [
  { value: "self", label: "the hero alone" },
  { value: "loved", label: "someone the hero loves" },
  { value: "town", label: "a whole town" },
  { value: "world", label: "the whole world" },
];
const AT_RISK: Record<Who, number> = { self: 1, loved: 1, town: 12000, world: 8e9 };
const REACH: Record<Who, number> = { self: 0.55, loved: 0.85, town: 0.62, world: 0.5 };
const LOSSES = ["embarrassment", "a setback", "a lasting loss", "something that can never be undone"];
const LOSS_WEIGHT = [0.18, 0.42, 0.72, 1];

export function StakesLab() {
  const tl = useTl();
  const [who, setWho] = useState<Who>("world");
  const [loss, setLoss] = useState(3);
  const [pages, setPages] = useState(2);
  const [personal, setPersonal] = useState(false);

  const reach = REACH[who] + (personal ? (who === "self" ? 0.1 : who === "loved" ? 0.1 : 0.3) : 0);
  const empathy = 0.12 + 0.88 * (1 - Math.exp(-pages / 8));
  const felt = clamp(reach * LOSS_WEIGHT[loss] * empathy, 0, 1);
  const headline = AT_RISK[who];

  let diagnosis: string;
  if (empathy < 0.4 && LOSS_WEIGHT[loss] > 0.7) diagnosis = "huge claims, no one to care about: the reader hasn't met anyone yet";
  else if ((who === "town" || who === "world") && !personal) diagnosis = "a statistic, not a tragedy: tie the big danger to one face";
  else if (LOSS_WEIGHT[loss] < 0.3) diagnosis = "low stakes can still work — if the character treats them as life and death";
  else if (felt > 0.6) diagnosis = "the reader feels it: a loss that lasts, to someone they know";
  else diagnosis = "raise one dial: make it lasting, make it personal or give us more time with them";

  const draw = (ctx: CanvasRenderingContext2D, _dt: number, t: number) => {
    const cx = 220;
    const cy = 170;
    const rings: Array<[Who, number, string]> = [
      ["world", 150, "world"],
      ["town", 105, "town"],
      ["loved", 62, "loved one"],
    ];
    for (const [w, r, name] of rings) {
      const on = w === who;
      ctx.fillStyle = on ? "rgba(251,113,133,0.16)" : "rgba(51,68,94,0.18)";
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      D.ring(ctx, cx, cy, r, on ? D.COL.accent : D.COL.line, on ? 2.5 : 1);
      D.label(ctx, translate(name), cx, cy - r + 12, { size: 10, color: on ? D.COL.accent : D.COL.muted });
    }
    // the hero, glowing with how well we know them
    D.glow(ctx, cx, cy, 30, D.COL.amber, empathy);
    D.dot(ctx, cx, cy, 12, who === "self" ? D.COL.accent : D.COL.amber);
    D.label(ctx, translate("hero"), cx, cy + 24, { size: 10, color: D.COL.text });
    if (who === "loved" || personal) {
      const a = t * 0.6;
      D.dot(ctx, cx + Math.cos(a) * 48, cy + Math.sin(a) * 48, 7, who === "loved" ? D.COL.accent : D.COL.violet);
    }

    // claimed vs felt
    const bx = 470;
    D.label(ctx, translate("people at risk (log scale)"), bx + 180, 40, { size: 11, color: D.COL.muted });
    D.barGauge(ctx, bx, 52, 360, 22, Math.log10(headline + 1) / 10, D.COL.sky, headline >= 1e9 ? "8,000,000,000" : headline > 1 ? "12,000" : "1");
    D.label(ctx, translate("what the reader feels"), bx + 180, 120, { size: 11, color: D.COL.muted });
    D.barGauge(ctx, bx, 132, 360, 22, felt, felt > 0.6 ? D.COL.good : felt > 0.3 ? D.COL.amber : D.COL.bad, `${Math.round(felt * 100)} %`);
    D.label(ctx, `${translate("loss")}: ${translate(LOSSES[loss])}`, bx, 186, { size: 11, color: D.COL.amber, align: "left" });
    D.meter(ctx, bx, 200, 170, "reader empathy", `${Math.round(empathy * 100)} %`, D.COL.accent);
    D.meter(ctx, bx + 190, 200, 170, "personal", translate(personal ? "yes" : "no"), personal ? D.COL.good : D.COL.muted);
    D.wrapText(ctx, translate(diagnosis), bx, 260, 360, 16, { size: 12, color: D.COL.text });
  };

  return (
    <>
      <SimCanvas width={900} height={330} draw={draw} label="Concentric circles of who is at risk around the hero, beside two bars: people at risk and how much the reader feels" />
      <Controls>
        <Segmented label="Who is at risk" options={WHO} value={who} onChange={setWho} />
        <PickSlider label="What can be lost" values={[0, 1, 2, 3]} index={loss} onChange={setLoss} fmt={(v) => tl(LOSSES[v])} />
        <Slider label="Pages with the hero first" min={0} max={30} step={1} value={pages} onChange={setPages} fmt={(v) => `${v}`} />
        <Toggle label="Tie it to the hero's own want" value={personal} onChange={setPersonal} />
      </Controls>
      <Readouts>
        <Readout label="Felt stakes" value={`${Math.round(felt * 100)} %`} tone={felt > 0.6 ? "good" : felt > 0.3 ? "amber" : "warn"} />
        <Readout label="Reader empathy" value={`${Math.round(empathy * 100)} %`} tone="amber" />
        <Readout label="Diagnosis" value={diagnosis} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 1.3 — The voice mixer: one moment (coming home to a flooded
 * kitchen) told through nine voices and any rhythm. The fingerprint is
 * measured from the sentences actually on screen, in either language.
 * ===================================================================== */

type Diction = "plain" | "ornate" | "slangy";
type Attitude = "warm" | "wry" | "bitter";

const DICTIONS: Array<{ value: Diction; label: string }> = [
  { value: "plain", label: "plain" },
  { value: "ornate", label: "ornate" },
  { value: "slangy", label: "slangy" },
];
const ATTITUDES: Array<{ value: Attitude; label: string }> = [
  { value: "warm", label: "warm" },
  { value: "wry", label: "wry" },
  { value: "bitter", label: "bitter" },
];

const VOICES: Record<`${Diction}-${Attitude}`, { who: string; clauses: string[] }> = {
  "plain-warm": {
    who: "a kind neighbour",
    clauses: [
      "I got home late",
      "the kitchen floor was under water",
      "the cat sat on the table looking guilty",
      "I laughed and went to find the mop",
    ],
  },
  "plain-wry": {
    who: "a dry-witted nurse",
    clauses: [
      "I got home late",
      "the kitchen had become a pond",
      "the cat watched from the table like a landlord",
      "I thanked nobody in particular and found the mop",
    ],
  },
  "plain-bitter": {
    who: "a tenant at the end of her rope",
    clauses: [
      "I got home late",
      "the kitchen floor was under water again",
      "the landlord still had not fixed the pipe",
      "I stood there in wet socks and did not move",
    ],
  },
  "ornate-warm": {
    who: "a sentimental grandfather",
    clauses: [
      "I returned in the soft blue of late evening",
      "the kitchen lay beneath a trembling sheet of water",
      "the cat presided from the table with sorrowful dignity",
      "I could not help laughing as I went in search of the mop",
    ],
  },
  "ornate-wry": {
    who: "a retired professor",
    clauses: [
      "I returned at an hour respectable people reserve for sleep",
      "the kitchen had reinvented itself as a modest inland sea",
      "the cat surveyed it from the table like a disappointed admiral",
      "I congratulated the plumbing on its ambition and fetched the mop",
    ],
  },
  "ornate-bitter": {
    who: "a poet who has stopped hoping",
    clauses: [
      "I returned, as ever, later than I had promised myself",
      "the kitchen lay drowned beneath the same grey water as last month",
      "the pipe the landlord swore he had mended wept steadily from the wall",
      "I stood in the doorway and felt the cold climb through my socks",
    ],
  },
  "slangy-warm": {
    who: "a cheerful student",
    clauses: [
      "so I get home super late",
      "the kitchen's basically a paddling pool",
      "the cat's up on the table like, not me",
      "honestly I just crack up and grab the mop",
    ],
  },
  "slangy-wry": {
    who: "a sarcastic flatmate",
    clauses: [
      "so I roll in way past midnight",
      "the kitchen's gone full swimming pool",
      "the cat's sat on the table judging me",
      "great, love that for me, where's the mop",
    ],
  },
  "slangy-bitter": {
    who: "a teenager who has had enough",
    clauses: [
      "so I drag myself home late again",
      "the kitchen's flooded again, obviously",
      "the landlord's so-called fixed pipe is still dripping",
      "whatever, I'm not touching it tonight",
    ],
  },
};

/** Join clauses into sentences of `size` clauses each; capitalise; punctuate. */
function render(clauses: string[], size: number, andWord: string): string {
  const sentences: string[] = [];
  for (let i = 0; i < clauses.length; i += size) {
    const group = clauses.slice(i, i + size);
    let s = group.length === 1 ? group[0] : `${group.slice(0, -1).join(", ")}${andWord}${group[group.length - 1]}`;
    s = s.charAt(0).toUpperCase() + s.slice(1);
    sentences.push(`${s}.`);
  }
  return sentences.join(" ");
}

export function VoiceLab() {
  const tl = useTl();
  const [diction, setDiction] = useState<Diction>("plain");
  const [attitude, setAttitude] = useState<Attitude>("warm");
  const [rhythm, setRhythm] = useState(1);

  const voice = VOICES[`${diction}-${attitude}`];
  // rhythm 1..4: how many clauses share one sentence
  const text = render(voice.clauses.map((c) => tl(c)), rhythm, tl(", and "));
  const words = text.split(/\s+/).filter(Boolean);
  const sentenceCount = (text.match(/[.!?]/g) ?? []).length || 1;
  const wps = words.length / sentenceCount;
  const letters = words.map((w) => w.replace(/[^\p{L}]/gu, "").length);
  const lpw = letters.reduce((a, b) => a + b, 0) / Math.max(1, letters.length);
  const longPct = letters.filter((n) => n >= 8).length / Math.max(1, letters.length);

  const draw = (ctx: CanvasRenderingContext2D) => {
    D.panel(ctx, 20, 20, 560, 250, "#10161f");
    D.label(ctx, `“ ${translate(voice.who)} ”`, 300, 42, { size: 11, color: D.COL.muted });
    D.wrapText(ctx, text, 44, 76, 512, 24, { size: 16, italic: diction === "ornate" });

    D.label(ctx, translate("voice fingerprint"), 740, 34, { size: 11, color: D.COL.muted });
    const rows: Array<[string, number, number, string]> = [
      ["words per sentence", wps, 30, wps.toFixed(1)],
      ["letters per word", lpw, 7, lpw.toFixed(1)],
      ["long words", longPct, 0.3, `${Math.round(longPct * 100)} %`],
    ];
    rows.forEach(([name, v, max, txt], i) => {
      const y = 62 + i * 62;
      D.label(ctx, translate(name), 740, y, { size: 10, color: D.COL.muted });
      D.barGauge(ctx, 620, y + 12, 240, 20, v / max, i === 0 ? D.COL.accent : i === 1 ? D.COL.amber : D.COL.violet, txt);
    });
    D.wrapText(ctx, translate("Same event, same order — only diction, attitude and rhythm changed."), 620, 250, 260, 15, { size: 10, color: D.COL.muted });
  };

  return (
    <>
      <SimCanvas width={900} height={290} draw={draw} label="One short paragraph about coming home to a flooded kitchen, rewritten live in the chosen voice, with a measured fingerprint of sentence and word length" />
      <Controls>
        <Segmented label="Diction" options={DICTIONS} value={diction} onChange={setDiction} />
        <Segmented label="Attitude" options={ATTITUDES} value={attitude} onChange={setAttitude} />
        <Slider label="Rhythm (clauses per sentence)" min={1} max={4} step={1} value={rhythm} onChange={setRhythm} fmt={(v) => tl(v === 1 ? "clipped" : v === 4 ? "one long breath" : "mixed")} />
      </Controls>
      <Readouts>
        <Readout label="Sounds like" value={voice.who} tone="amber" />
        <Readout label="Words per sentence" value={wps.toFixed(1)} />
        <Readout label="Letters per word" value={lpw.toFixed(1)} />
        <Readout label="Rule" value="voice is choices repeated: which words, how long the breath, what tone" />
      </Readouts>
    </>
  );
}

"use client";

import { useRef, useState } from "react";
import SimCanvas, { hitRadius, type PointerInfo } from "@/shared/SimCanvas";
import { pickTarget } from "@/strata/components/labs/touch";
import { Controls, Readout, Readouts, Segmented, Slider, useTl } from "@/strata/components/controls";
import { fmtInt, rng } from "@/strata/lib/sim/helpers";
import * as D from "@/strata/lib/sim/draw";

/* =====================================================================
 * Lab 4.1 — Read the cross-section: a cliff face with layers, a fault, an
 * erosion surface and an intrusion. Put the events in order, oldest
 * first; the checker names the principle behind the first mistake.
 * ===================================================================== */

interface StratEvent {
  id: string;
  name: string;
  why: string;
}

interface Scenario {
  events: StratEvent[]; // in the correct order, oldest first
}

const SCENARIOS: Scenario[] = [
  {
    events: [
      { id: "A", name: "A: sandstone laid down", why: "A lies at the bottom of the tilted pile: by superposition it is the oldest layer." },
      { id: "B", name: "B: shale laid down", why: "B lies on top of A, so it is younger than A and older than C." },
      { id: "C", name: "C: limestone laid down", why: "C is the top layer of the tilted pile." },
      { id: "F", name: "F: fault breaks A–C", why: "Fault F cuts A, B and C, so it is younger than them — but the erosion surface U cuts across the fault, so F is older than U." },
      { id: "U", name: "U: erosion planes the top off", why: "Erosion surface U cuts straight across the tilted layers and the fault: they had to be there, tilted and broken, before erosion planed them off." },
      { id: "D", name: "D: conglomerate laid down", why: "D lies on the erosion surface U, so it came after the erosion." },
      { id: "G", name: "G: dyke intrudes", why: "Dyke G cuts through D, so it is younger than D — but it stops at the base of H, so H came later." },
      { id: "H", name: "H: sandstone laid down", why: "H covers the top of the dyke: it is the youngest thing in the section." },
    ],
  },
  {
    events: [
      { id: "P", name: "P: sandstone laid down", why: "P is the lowest layer: by superposition the oldest." },
      { id: "Q", name: "Q: shale laid down", why: "Q lies on P." },
      { id: "I", name: "I: granite intrudes", why: "Granite I cuts P and Q and baked them at its edges, so it is younger than both (cross-cutting)." },
      { id: "U", name: "U: uplift and erosion", why: "The erosion surface U cuts the top of the granite, so the granite was already there — and had been uncovered — before U formed." },
      { id: "R", name: "R: conglomerate laid down", why: "R contains pebbles of the granite: a rock is younger than the pieces inside it (inclusions)." },
      { id: "S", name: "S: limestone laid down", why: "S lies on R." },
      { id: "F", name: "F: fault breaks everything", why: "Fault F cuts every layer, S included: it is the youngest event." },
    ],
  },
];

const ROCKS = {
  sand: "#c8a26b",
  shale: "#6b6258",
  lime: "#a9b0a4",
  cong: "#9e8462",
  granite: "#d9a8a0",
  dyke: "#3a2f2c",
};

function drawScenario(ctx: CanvasRenderingContext2D, k: number) {
  const X0 = 24;
  const X1 = 596;
  const Y0 = 70;
  const Y1 = 420;
  ctx.save();
  ctx.beginPath();
  ctx.rect(X0, Y0, X1 - X0, Y1 - Y0);
  ctx.clip();
  const r = rng(5 + k);
  /** Run `paint` clipped to one side of a straight fault line. */
  const side = (fault: Array<[number, number]>, left: boolean, paint: () => void) => {
    const [[bx, by], [tx, ty]] = fault;
    ctx.save();
    ctx.beginPath();
    if (left) {
      ctx.moveTo(X0 - 1, ty);
      ctx.lineTo(tx, ty);
      ctx.lineTo(bx, by);
      ctx.lineTo(X0 - 1, by);
    } else {
      ctx.moveTo(tx, ty);
      ctx.lineTo(X1 + 1, ty);
      ctx.lineTo(X1 + 1, by);
      ctx.lineTo(bx, by);
    }
    ctx.closePath();
    ctx.clip();
    paint();
    ctx.restore();
  };
  if (k === 0) {
    const U = 200;
    // below U: A–C tilted (rising to the right), broken by fault F; the
    // right-hand block has dropped 34 px
    const fault: Array<[number, number]> = [
      [250, Y1],
      [330, U],
    ];
    const tilted = (shift: number) => {
      const slope = -0.3;
      const bands: Array<[number, number, string]> = [
        [900, 380, ROCKS.sand],
        [380, 300, ROCKS.shale],
        [300, -300, ROCKS.lime],
      ];
      for (const [a, b, col] of bands) {
        D.poly(
          ctx,
          [
            [X0, a + shift],
            [X1, a + slope * (X1 - X0) + shift],
            [X1, b + slope * (X1 - X0) + shift],
            [X0, b + shift],
          ],
          col
        );
      }
    };
    side(fault, true, () => tilted(0));
    side(fault, false, () => tilted(34));
    D.wire(ctx, fault, "#f26d6d", 2.5);
    // D conglomerate and H sandstone above U
    ctx.fillStyle = ROCKS.cong;
    ctx.fillRect(X0, 160, X1 - X0, U - 160);
    for (let i = 0; i < 40; i++) D.dot(ctx, X0 + r() * (X1 - X0), 166 + r() * 28, 2 + r() * 3, "#6e5a44");
    ctx.fillStyle = ROCKS.sand;
    ctx.fillRect(X0, Y0, X1 - X0, 160 - Y0);
    // the erosion surface
    D.wire(ctx, [[X0, U], [X1, U]], "#f6b26b", 3);
    // dyke G: from the bottom, through D, stopping at the base of E
    D.poly(ctx, [[470, Y1], [486, Y1], [478, 160], [466, 160]], ROCKS.dyke);
  } else {
    const U = 230;
    const fault: Array<[number, number]> = [
      [150, Y1],
      [250, Y0],
    ];
    // the whole pile, drawn twice: the left block has been pushed up 26 px
    const pile = (shift: number, granite: boolean) => {
      ctx.fillStyle = ROCKS.sand;
      ctx.fillRect(X0, 330 + shift, X1 - X0, Y1 + 60 - 330);
      ctx.fillStyle = ROCKS.shale;
      ctx.fillRect(X0, U + shift, X1 - X0, 330 - U);
      if (granite) {
        const blob: Array<[number, number]> = [
          [300, Y1],
          [290, 330],
          [320, 260],
          [380, U],
          [470, U],
          [520, 300],
          [530, Y1],
        ];
        // a dark baked rim where the hot granite cooked the rock around it
        D.poly(ctx, blob.map(([x, y]) => [x + (x < 410 ? -10 : 10), y] as [number, number]), "#3b3330");
        D.poly(ctx, blob, ROCKS.granite);
        const g = rng(9);
        for (let i = 0; i < 60; i++) D.dot(ctx, 320 + g() * 190, 250 + g() * 160, 1.5, "#7a5a55");
      }
      ctx.fillStyle = ROCKS.cong;
      ctx.fillRect(X0, 190 + shift, X1 - X0, U - 190);
      const p = rng(11);
      for (let i = 0; i < 30; i++) D.dot(ctx, X0 + p() * (X1 - X0), 196 + shift + p() * 28, 3 + p() * 3, i % 2 ? ROCKS.granite : "#6e5a44");
      ctx.fillStyle = ROCKS.lime;
      ctx.fillRect(X0, Y0 - 40, X1 - X0, 190 + shift - Y0 + 40);
      D.wire(ctx, [[X0, U + shift], [X1, U + shift]], "#f6b26b", 3);
    };
    side(fault, true, () => pile(-26, false));
    side(fault, false, () => pile(0, true));
    D.wire(ctx, fault, "#f26d6d", 2.5);
  }
  ctx.restore();
}

/** Where each lettered feature's label sits, per scenario. */
const TAGS: Array<Array<[string, number, number]>> = [
  [
    ["A", 420, 360],
    ["B", 200, 287],
    ["C", 80, 240],
    ["F", 294, 300],
    ["U", 560, 200],
    ["D", 90, 180],
    ["G", 478, 330],
    ["H", 90, 115],
  ],
  [
    ["P", 90, 360],
    ["Q", 90, 255],
    ["I", 420, 330],
    ["U", 560, 230],
    ["R", 90, 184],
    ["S", 90, 115],
    ["F", 201, 240],
  ],
];

export function StratigraphyLab() {
  const tl = useTl();
  const [sc, setSc] = useState(0);
  const [order, setOrder] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);

  const S = SCENARIOS[sc];
  const correct = S.events.map((e) => e.id);
  const firstWrong = order.findIndex((id, i) => id !== correct[i]);
  const done = order.length === correct.length;
  const allRight = done && firstWrong === -1;

  const draw = (ctx: CanvasRenderingContext2D) => {
    D.panel(ctx, 14, 14, 592, 416);
    drawScenario(ctx, sc);
    for (const [id, x, y] of TAGS[sc]) {
      const placed = order.indexOf(id);
      D.dot(ctx, x, y, 12, placed >= 0 ? D.COL.accent : "#101825");
      D.ring(ctx, x, y, 12, D.COL.text, 1.5);
      D.label(ctx, id, x, y + 1, { size: 12, bold: true, color: placed >= 0 ? "#1a2405" : D.COL.text });
    }
    D.label(ctx, "cliff face, side view", 310, 40, { size: 11, color: D.COL.muted });

    // the sequence so far
    const px = 620;
    D.panel(ctx, px, 14, 266, 416);
    D.label(ctx, "youngest", px + 133, 34, { size: 10, color: D.COL.muted });
    D.label(ctx, "oldest", px + 133, 412, { size: 10, color: D.COL.muted });
    const n = correct.length;
    const rowH = Math.min(44, 350 / n);
    for (let i = 0; i < n; i++) {
      const y = 392 - (i + 0.5) * rowH;
      const id = order[i];
      const ev = S.events.find((e) => e.id === id);
      const wrong = checked && id !== undefined && i >= firstWrong && firstWrong !== -1;
      ctx.fillStyle = id ? (wrong ? "rgba(242,109,109,0.18)" : checked ? "rgba(71,194,107,0.18)" : "#16202e") : "#0f1620";
      ctx.beginPath();
      ctx.roundRect(px + 12, y - rowH / 2 + 3, 242, rowH - 6, 6);
      ctx.fill();
      D.label(ctx, ev ? ev.name : `${i + 1}.`, px + 22, y, { size: 11, align: "left", color: ev ? D.COL.text : D.COL.muted, maxW: 224 });
    }
  };

  const remaining = S.events.filter((e) => !order.includes(e.id));
  const mistake = checked && firstWrong >= 0 ? S.events.find((e) => e.id === order[firstWrong]) : undefined;

  return (
    <>
      <SimCanvas width={900} height={444} draw={draw} label="A geological cross-section with lettered layers, a fault, an erosion surface and an intrusion; the events are ordered oldest first" />
      <Controls>
        <Segmented
          label="Section"
          options={[
            { value: "0", label: "cliff 1" },
            { value: "1", label: "cliff 2" },
          ]}
          value={String(sc)}
          onChange={(v) => {
            setSc(Number(v));
            setOrder([]);
            setChecked(false);
          }}
        />
        <div className="ctl-row">
          <label>{tl("Next oldest event")}</label>
          <div className="seg">
            {remaining.map((e) => (
              <button
                key={e.id}
                type="button"
                className="seg-btn"
                onClick={() => {
                  setOrder((o) => [...o, e.id]);
                  setChecked(false);
                }}
              >
                {tl(e.name)}
              </button>
            ))}
          </div>
        </div>
        <div className="ctl-row">
          <button type="button" className="btn small" disabled={order.length === 0} onClick={() => setChecked(true)}>
            {tl("✓ Check my order")}
          </button>{" "}
          <button
            type="button"
            className="btn small secondary"
            disabled={order.length === 0}
            onClick={() => {
              setOrder((o) => o.slice(0, -1));
              setChecked(false);
            }}
          >
            {tl("← Undo")}
          </button>{" "}
          <button
            type="button"
            className="btn small secondary"
            onClick={() => {
              setOrder([]);
              setChecked(false);
            }}
          >
            {tl("↺ Clear")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Placed" value={`${order.length} / ${correct.length}`} />
        <Readout
          label="Verdict"
          value={
            !checked
              ? done
                ? "ready to check"
                : "keep going"
              : firstWrong >= 0
                ? `${tl("first slip at position")} ${firstWrong + 1}`
                : allRight
                  ? "correct: the whole history in order"
                  : "right so far — keep going"
          }
          tone={checked ? (firstWrong >= 0 ? "warn" : "good") : undefined}
        />
        <Readout label="Clue" value={mistake ? mistake.why : allRight ? "Superposition, cross-cutting and inclusions did all the work." : "—"} tone="amber" />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.2 — The decay clock: a sample of radioactive atoms. Each decays
 * at a random moment, but half are gone after one half-life, whatever
 * the sample. Read the age from the daughter-to-parent ratio.
 * ===================================================================== */

type Clock = "c14" | "u235" | "u238";

const CLOCKS: Record<Clock, { parent: string; daughter: string; half: number; unit: "yr" | "Myr"; use: string }> = {
  c14: { parent: "carbon-14", daughter: "nitrogen-14", half: 5730, unit: "yr", use: "wood, bone, charcoal — up to about 50,000 years" },
  u235: { parent: "uranium-235", daughter: "lead-207", half: 704, unit: "Myr", use: "zircon crystals in igneous rock — millions to billions of years" },
  u238: { parent: "uranium-238", daughter: "lead-206", half: 4470, unit: "Myr", use: "zircon crystals — the oldest rocks and meteorites" },
};

const N_ATOMS = 400;

function fmtAge(v: number, unit: "yr" | "Myr", tl: (s: string) => string): string {
  if (unit === "yr") return tl("{n} years").replace("{n}", fmtInt(v));
  if (v >= 1000) return tl("{n} billion years").replace("{n}", (v / 1000).toFixed(2));
  return tl("{n} million years").replace("{n}", fmtInt(v));
}

export function DecayLab() {
  const tl = useTl();
  const [clock, setClock] = useState<Clock>("u238");
  const [halves, setHalves] = useState(0); // elapsed time in half-lives
  const [playing, setPlaying] = useState(false);
  const [seed, setSeed] = useState(1);
  const [mystery, setMystery] = useState<{ halves: number; shown: boolean } | null>(null);
  const c = CLOCKS[clock];
  // each atom's decay moment, in half-lives: exponential with mean 1/ln 2
  const decayAt = (() => {
    const r = rng(seed * 97 + 3);
    return Array.from({ length: N_ATOMS }, () => -Math.log(1 - r()) / Math.LN2);
  })();
  const t = mystery ? mystery.halves : halves;
  const daughters = decayAt.filter((d) => d <= t).length;
  const parents = N_ATOMS - daughters;
  const ratio = parents > 0 ? daughters / parents : Infinity;
  const ageHalves = parents > 0 ? Math.log2(1 + ratio) : Infinity;

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    if (playing && !mystery) {
      const next = Math.min(6, halves + dt * 0.5);
      setHalves(next);
      if (next >= 6) setPlaying(false);
    }
    // the sample
    D.panel(ctx, 14, 14, 420, 420);
    const cell = 18;
    for (let i = 0; i < N_ATOMS; i++) {
      const x = 44 + (i % 20) * cell + cell / 2;
      const y = 34 + Math.floor(i / 20) * cell + cell / 2;
      const isD = decayAt[i] <= t;
      D.dot(ctx, x, y, isD ? 4.5 : 6.5, isD ? "#8fa0b3" : D.COL.accent);
    }
    D.dot(ctx, 40, 424, 6, D.COL.accent);
    D.label(ctx, c.parent, 52, 424, { size: 11, align: "left", color: D.COL.text });
    D.dot(ctx, 230, 424, 4, "#8fa0b3");
    D.label(ctx, c.daughter, 242, 424, { size: 11, align: "left", color: D.COL.text });

    // decay curve
    const gx = 490;
    const gy = 50;
    const gw = 370;
    const gh = 300;
    D.panel(ctx, 450, 14, 436, 420);
    const X = (h: number) => gx + (h / 6) * gw;
    const Y = (f: number) => gy + gh - f * gh;
    D.axes(ctx, gx, gy, gw, gh);
    D.label(ctx, "time, in half-lives", gx + gw / 2, gy + gh + 28, { size: 10, color: D.COL.muted, maxW: gw });
    D.label(ctx, "share of atoms", gx, gy - 18, { size: 10, align: "left", color: D.COL.muted });
    const pc: Array<[number, number]> = [];
    const dc: Array<[number, number]> = [];
    for (let k = 0; k <= 120; k++) {
      const h = (k / 120) * 6;
      pc.push([X(h), Y(2 ** -h)]);
      dc.push([X(h), Y(1 - 2 ** -h)]);
    }
    D.curve(ctx, pc, D.COL.accent, 2);
    D.curve(ctx, dc, "#8fa0b3", 2);
    for (let h = 0; h <= 6; h++) {
      D.dashed(ctx, [[X(h), Y(0)], [X(h), Y(1)]], "rgba(143,160,179,0.15)", 1, [3, 4]);
      D.label(ctx, String(h), X(h), Y(0) + 12, { size: 10, color: D.COL.muted });
    }
    for (const f of [1, 0.5, 0.25]) D.label(ctx, f === 1 ? "100%" : f === 0.5 ? "50%" : "25%", gx - 6, Y(f), { size: 9, color: D.COL.muted, align: "right" });
    if (!mystery || mystery.shown) {
      D.dashed(ctx, [[X(t), Y(0)], [X(t), Y(1)]], D.COL.amber, 1.5);
      D.dot(ctx, X(Math.min(6, t)), Y(parents / N_ATOMS), 5, D.COL.accent);
    } else {
      // only what a lab can measure: the share of parent atoms left
      D.dashed(ctx, [[gx, Y(parents / N_ATOMS)], [gx + gw, Y(parents / N_ATOMS)]], D.COL.amber, 1.5);
      D.label(ctx, "measured parent share", gx + gw - 4, Y(parents / N_ATOMS) - 10, { size: 10, align: "right", color: D.COL.amber });
    }
    D.label(ctx, `${tl("parent")} ${parents} · ${tl("daughter")} ${daughters}`, gx + gw / 2, 396, { size: 12, bold: true, color: D.COL.text });
    D.label(ctx, `D/P = ${Number.isFinite(ratio) ? ratio.toFixed(2) : "∞"}`, gx + gw / 2, 416, { size: 12, mono: true, color: D.COL.amber });
  };

  const ageText = (h: number) => (Number.isFinite(h) ? fmtAge(h * c.half, c.unit, tl) : tl("too old: no parent left"));

  return (
    <>
      <SimCanvas width={900} height={448} draw={draw} label="A grid of radioactive atoms decaying into daughter atoms, with the decay curve and the daughter-to-parent ratio" />
      <Controls>
        <Segmented
          label="Clock"
          options={[
            { value: "c14", label: "carbon-14" },
            { value: "u235", label: "uranium-235" },
            { value: "u238", label: "uranium-238" },
          ]}
          value={clock}
          onChange={(v) => {
            setClock(v);
            setMystery(null);
          }}
        />
        <Slider
          label="Time"
          min={0}
          max={6}
          step={0.05}
          value={halves}
          onChange={(v) => {
            setPlaying(false);
            setMystery(null);
            setHalves(v);
          }}
          fmt={(v) => `${v.toFixed(2)} ${tl("half-lives")}`}
        />
        <div className="ctl-row">
          <button
            type="button"
            className="btn small"
            onClick={() => {
              setMystery(null);
              if (halves >= 6) setHalves(0);
              setPlaying((p) => !p);
            }}
          >
            {playing ? tl("⏸ Pause") : tl("▶ Let it decay")}
          </button>{" "}
          <button
            type="button"
            className="btn small secondary"
            onClick={() => {
              setPlaying(false);
              setSeed((s) => s + 1);
              setMystery({ halves: 0.3 + Math.random() * 3.2, shown: false });
            }}
          >
            {tl("🔍 Date a mystery sample")}
          </button>{" "}
          <button type="button" className="btn small secondary" disabled={!mystery || mystery.shown} onClick={() => setMystery((m) => (m ? { ...m, shown: true } : m))}>
            {tl("Reveal its true age")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Half-life" value={fmtAge(c.half, c.unit, tl)} />
        <Readout label="Parent left" value={`${Math.round((parents / N_ATOMS) * 100)} %`} tone="good" />
        <Readout label="Age from D/P" value={mystery && !mystery.shown ? "count the atoms and work it out" : ageText(ageHalves)} tone="amber" />
        <Readout label="True age" value={mystery ? (mystery.shown ? ageText(mystery.halves) : "hidden") : ageText(t)} />
        <Readout label="Used for" value={c.use} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 4.3 — Correlate the columns: three cliffs kilometres apart, each a
 * stack of beds with fossils. Link each bed to its time-equivalent in the
 * reference column. Rock types change from place to place; fossils with a
 * short range do not.
 * ===================================================================== */

type Fossil = "trilobite" | "graptolite" | "ammonite" | "urchin" | "brachiopod" | "ash";

interface Bed {
  zone: number; // 1 oldest … 5 youngest
  rock: "sand" | "shale" | "lime" | "ash";
  h: number; // drawn thickness
  fossils: Fossil[];
}

const COLUMNS: Bed[][] = [
  [
    { zone: 1, rock: "sand", h: 70, fossils: ["trilobite", "brachiopod"] },
    { zone: 2, rock: "shale", h: 70, fossils: ["graptolite", "brachiopod"] },
    { zone: 3, rock: "ash", h: 22, fossils: ["ash"] },
    { zone: 4, rock: "lime", h: 70, fossils: ["ammonite", "brachiopod"] },
    { zone: 5, rock: "shale", h: 60, fossils: ["urchin"] },
  ],
  [
    { zone: 1, rock: "shale", h: 50, fossils: ["trilobite"] },
    { zone: 2, rock: "sand", h: 90, fossils: ["graptolite", "brachiopod"] },
    { zone: 4, rock: "shale", h: 60, fossils: ["ammonite", "brachiopod"] },
    { zone: 5, rock: "lime", h: 80, fossils: ["urchin"] },
  ],
  [
    { zone: 2, rock: "lime", h: 60, fossils: ["graptolite", "brachiopod"] },
    { zone: 3, rock: "ash", h: 20, fossils: ["ash"] },
    { zone: 4, rock: "sand", h: 100, fossils: ["brachiopod", "ammonite"] },
  ],
];

const RANGES: Array<[Fossil, number, number]> = [
  ["trilobite", 1, 1],
  ["graptolite", 2, 2],
  ["ammonite", 4, 4],
  ["urchin", 5, 5],
  ["brachiopod", 1, 4],
];

const COL_X = [70, 250, 430];
const COL_W = 90;
const BASE = 410;

function bedRects(): Array<Array<{ x: number; y: number; w: number; h: number }>> {
  return COLUMNS.map((beds, c) => {
    let y = BASE;
    return beds.map((b) => {
      y -= b.h;
      return { x: COL_X[c], y, w: COL_W, h: b.h };
    });
  });
}

function drawFossil(ctx: CanvasRenderingContext2D, f: Fossil, x: number, y: number) {
  ctx.save();
  ctx.strokeStyle = "#1b1b1b";
  ctx.fillStyle = "#f2efe6";
  ctx.lineWidth = 1.5;
  switch (f) {
    case "trilobite":
      ctx.beginPath();
      ctx.ellipse(x, y, 7, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      for (let k = -1; k <= 1; k++) D.wire(ctx, [[x - 6, y + k * 4], [x + 6, y + k * 4]], "#1b1b1b", 1);
      break;
    case "graptolite":
      D.wire(ctx, [[x - 10, y + 6], [x + 10, y - 6]], "#f2efe6", 2);
      for (let k = 0; k < 5; k++) D.wire(ctx, [[x - 8 + k * 4, y + 5 - k * 2.4], [x - 6 + k * 4, y + 1 - k * 2.4]], "#f2efe6", 1.5);
      break;
    case "ammonite":
      ctx.beginPath();
      for (let a = 0; a < 14; a += 0.2) {
        const r = 1 + a * 0.7;
        const px = x + r * Math.cos(a);
        const py = y + r * Math.sin(a);
        if (a === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = "#f2efe6";
      ctx.lineWidth = 2;
      ctx.stroke();
      break;
    case "urchin":
      D.dot(ctx, x, y, 8, "#f2efe6");
      for (let k = 0; k < 5; k++) {
        const a = (k / 5) * Math.PI * 2 - Math.PI / 2;
        D.wire(ctx, [[x, y], [x + 7 * Math.cos(a), y + 7 * Math.sin(a)]], "#7a6a5a", 1.5);
      }
      break;
    case "brachiopod":
      ctx.beginPath();
      ctx.moveTo(x - 8, y + 5);
      ctx.quadraticCurveTo(x, y - 12, x + 8, y + 5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      for (let k = -1; k <= 1; k++) D.wire(ctx, [[x, y + 4], [x + k * 6, y - 4]], "#7a6a5a", 1);
      break;
    case "ash":
      break;
  }
  ctx.restore();
}

const ROCK_FILL = { sand: "#c8a26b", shale: "#5e5850", lime: "#a9b0a4", ash: "#e9e4d8" };

export function CorrelationLab() {
  const tl = useTl();
  const [links, setLinks] = useState<Record<string, number>>({}); // "c-i" -> bed index in column 0
  const [picked, setPicked] = useState<{ c: number; i: number } | null>(null);
  const [checked, setChecked] = useState(false);
  const hover = useRef<{ x: number; y: number } | null>(null);
  const rects = bedRects();

  const hit = (p: PointerInfo) => {
    const beds = rects.flatMap((col, c) => col.map((r, i) => ({ c, i, x: r.x + r.w / 2, y: r.y + r.h / 2, hw: r.w / 2, hh: r.h / 2 })));
    // A thin bed (the ash layer) is only a few pixels tall on a phone: it is
    // given a band at least 20 screen pixels tall, at its thicker neighbours' cost.
    const thin = beds.filter((b) => b.hh < hitRadius(p, 0, 10)).map((b) => ({ ...b, hh: hitRadius(p, 0, 10) }));
    const t = thin.findIndex((b) => Math.abs(p.x - b.x) <= b.hw && Math.abs(p.y - b.y) <= b.hh);
    if (t >= 0) return { c: thin[t].c, i: thin[t].i };
    // otherwise the bed under the pointer, or the nearest one within a finger's reach
    const k = pickTarget(p, beds);
    return k >= 0 ? { c: beds[k].c, i: beds[k].i } : null;
  };

  const click = (p: PointerInfo) => {
    const h = hit(p);
    if (!h) return;
    if (!picked || picked.c === h.c || (picked.c !== 0 && h.c !== 0)) {
      setPicked(h);
      return;
    }
    const ref = picked.c === 0 ? picked : h;
    const other = picked.c === 0 ? h : picked;
    setLinks((l) => ({ ...l, [`${other.c}-${other.i}`]: ref.i }));
    setPicked(null);
    setChecked(false);
  };

  const total = COLUMNS[1].length + COLUMNS[2].length;
  const right = Object.entries(links).filter(([k, ref]) => {
    const [c, i] = k.split("-").map(Number);
    return COLUMNS[c][i].zone === COLUMNS[0][ref].zone;
  }).length;

  const draw = (ctx: CanvasRenderingContext2D) => {
    D.panel(ctx, 14, 14, 560, 420);
    const names = ["reference cliff", "cliff 2 · 40 km east", "cliff 3 · 90 km east"];
    rects.forEach((col, c) => {
      D.label(ctx, names[c], COL_X[c] + COL_W / 2, 34, { size: 11, bold: true, color: c === 0 ? D.COL.accent : D.COL.text, maxW: 160 });
      col.forEach((r, i) => {
        const b = COLUMNS[c][i];
        ctx.fillStyle = ROCK_FILL[b.rock];
        ctx.fillRect(r.x, r.y, r.w, r.h);
        if (b.rock === "shale") for (let yy = r.y + 6; yy < r.y + r.h; yy += 7) D.wire(ctx, [[r.x, yy], [r.x + r.w, yy]], "rgba(0,0,0,0.25)", 1);
        if (b.rock === "lime") for (let yy = r.y + 10; yy < r.y + r.h; yy += 14) D.wire(ctx, [[r.x, yy], [r.x + r.w, yy]], "rgba(0,0,0,0.3)", 1.2);
        if (b.rock === "sand") {
          const rr = rng(c * 10 + i);
          for (let k = 0; k < 30; k++) D.dot(ctx, r.x + rr() * r.w, r.y + rr() * r.h, 1, "rgba(90,60,30,0.5)");
        }
        b.fossils.forEach((f, k) => drawFossil(ctx, f, r.x + 24 + k * 34, r.y + r.h / 2));
        if (b.rock === "ash") D.label(ctx, "ash", r.x + r.w / 2, r.y + r.h / 2, { size: 10, bold: true, color: "#6b5d4a" });
        const sel = picked && picked.c === c && picked.i === i;
        ctx.strokeStyle = sel ? D.COL.accent : "rgba(0,0,0,0.5)";
        ctx.lineWidth = sel ? 3 : 1;
        ctx.strokeRect(r.x, r.y, r.w, r.h);
        D.label(ctx, String.fromCharCode(97 + COLUMNS.slice(0, c).reduce((s, x) => s + x.length, 0) + i), r.x - 10, r.y + r.h / 2, { size: 11, bold: true, color: D.COL.muted });
      });
    });
    // tie lines
    for (const [k, ref] of Object.entries(links)) {
      const [c, i] = k.split("-").map(Number);
      const a = rects[0][ref];
      const b = rects[c][i];
      const ok = COLUMNS[c][i].zone === COLUMNS[0][ref].zone;
      const col = checked ? (ok ? D.COL.good : D.COL.bad) : D.COL.amber;
      D.dashed(ctx, [[a.x + a.w, a.y + a.h / 2], [b.x, b.y + b.h / 2]], col, 2, [6, 4]);
    }
    if (hover.current) D.pointer(ctx, hover.current.x, hover.current.y, false);

    // range chart
    const px = 590;
    D.panel(ctx, px, 14, 296, 420);
    D.label(ctx, "when each fossil lived", px + 148, 34, { size: 11, bold: true, color: D.COL.text });
    const zx = (z: number) => px + 110 + (z - 1) * 34;
    for (let z = 1; z <= 5; z++) D.label(ctx, `${tl("time")} ${z}`, zx(z) + 12, 60, { size: 8, color: D.COL.muted, maxW: 32 });
    RANGES.forEach(([f, z0, z1], k) => {
      const y = 92 + k * 44;
      drawFossil(ctx, f, px + 22, y);
      D.label(ctx, f, px + 38, y, { size: 10, align: "left", color: D.COL.text, maxW: 70 });
      ctx.fillStyle = z1 > z0 ? "#8fa0b3" : D.COL.accent;
      ctx.fillRect(zx(z0), y - 5, zx(z1) - zx(z0) + 24, 10);
    });
    D.label(ctx, "older ← → younger", px + 178, 316, { size: 9, color: D.COL.muted });
    D.wrapText(ctx, "Click a bed in a cliff, then the bed in the reference cliff it matches. Volcanic ash falls in one instant over a wide area: a perfect time line.", px + 14, 344, 270, 15, { size: 10, color: D.COL.muted });
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={448}
        draw={draw}
        onPointerMove={(p) => (hover.current = p)}
        onClick={click}
        label="Three columns of rock beds with fossils and a range chart; link each bed to the time-equivalent bed in the reference column"
      />
      <Controls>
        <div className="ctl-row">
          <button type="button" className="btn small" onClick={() => setChecked(true)}>
            {tl("✓ Check my tie lines")}
          </button>{" "}
          <button
            type="button"
            className="btn small secondary"
            onClick={() => {
              setLinks({});
              setPicked(null);
              setChecked(false);
            }}
          >
            {tl("↺ Clear")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Tie lines drawn" value={`${Object.keys(links).length} / ${total}`} />
        <Readout
          label="Correct"
          value={checked ? `${right} / ${total}` : "check when ready"}
          tone={checked ? (right === total ? "good" : "warn") : undefined}
        />
        <Readout label="Selected" value={picked ? `${tl("bed")} ${String.fromCharCode(97 + COLUMNS.slice(0, picked.c).reduce((s, x) => s + x.length, 0) + picked.i)}` : "—"} />
      </Readouts>
    </>
  );
}

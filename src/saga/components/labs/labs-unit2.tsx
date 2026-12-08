"use client";

import { useRef, useState } from "react";
import SimCanvas, { type PointerInfo } from "@/shared/SimCanvas";
import { Controls, Readout, Readouts, Segmented, Slider, useTl } from "@/saga/components/controls";
import { clamp } from "@/saga/lib/sim/helpers";
import { tl as translate } from "@/saga/lib/labStrings";
import * as D from "@/saga/lib/sim/draw";

/* =====================================================================
 * Lab 2.1 — The tension curve: drag nine beats up and down; a simulated
 * reader's attention follows rising tension, enjoys a breath after a peak,
 * and drifts away from flatness — even flat-out-high flatness.
 * ===================================================================== */

const T_PRESETS: Record<string, number[]> = {
  flat: [0.45, 0.45, 0.5, 0.45, 0.5, 0.45, 0.5, 0.45, 0.5],
  action: [0.85, 0.9, 0.9, 0.95, 0.9, 0.95, 0.9, 0.95, 0.95],
  rising: [0.2, 0.38, 0.28, 0.52, 0.4, 0.68, 0.5, 0.92, 0.4],
};

function simulateReader(T: number[]) {
  const att: number[] = [0.55];
  const notes: string[] = [""];
  let a = 0.55;
  let quitAt = -1;
  for (let i = 1; i < T.length; i++) {
    const d = T[i] - T[i - 1];
    let delta = -0.03; // every beat must earn its place
    let note = "";
    if (d > 0) {
      delta += 0.9 * d;
      note = "leans in";
    }
    if (d < 0 && T[i - 1] > 0.6) {
      delta += 0.25 * -d;
      note = "catches breath";
    }
    if (d < -0.15 && T[i - 1] <= 0.6) {
      delta -= 0.6 * -d; // a big drop that no peak earned
      note = "deflates";
    } else if (d < 0 && T[i - 1] <= 0.6) {
      note = "pause";
    }
    if (Math.abs(d) < 0.08) {
      delta -= 0.12;
      note = "same again";
    }
    if (T[i] > 0.75 && T[i - 1] > 0.75) {
      delta -= 0.1;
      note = "numb";
    }
    a = clamp(a + delta, 0, 1);
    if (a < 0.2 && quitAt < 0) quitAt = i;
    att.push(a);
    notes.push(note);
  }
  const peak = T.indexOf(Math.max(...T));
  const earlyClimax = peak < Math.floor((T.length * 2) / 3);
  return { att, notes, quitAt, earlyClimax, final: att[att.length - 1] };
}

export function TensionLab() {
  const tl = useTl();
  const [T, setT] = useState<number[]>(T_PRESETS.flat);
  // pointer position (drawn for keyboard users) and the held handle: gesture
  // working memory, not UI state
  const g = useRef({ x: -100, y: -100, held: false, drag: -1 });

  const PX = 60;
  const PY = 40;
  const PW = 640;
  const PH = 250;
  const bx = (i: number) => PX + 20 + (i * (PW - 40)) / (T.length - 1);
  const by = (v: number) => PY + PH - v * PH;

  const sim = simulateReader(T);

  const grab = (p: PointerInfo) => {
    g.current.held = true;
    let best = -1;
    let bestD = 26;
    T.forEach((v, i) => {
      const d = Math.hypot(p.x - bx(i), (p.y - by(v)) * 0.5);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    g.current.drag = best;
  };
  const move = (p: PointerInfo) => {
    g.current.x = p.x;
    g.current.y = p.y;
    const i = g.current.drag;
    if (i < 0) return;
    const v = clamp((PY + PH - p.y) / PH, 0, 1);
    setT((old) => old.map((o, k) => (k === i ? Math.round(v * 100) / 100 : o)));
  };
  const release = () => {
    g.current.held = false;
    g.current.drag = -1;
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    D.panel(ctx, PX - 10, PY - 14, PW + 20, PH + 44);
    D.axes(ctx, PX, PY, PW, PH, "beats →");
    D.label(ctx, translate("tension"), PX + 30, PY - 4, { size: 10, color: D.COL.accent });
    D.label(ctx, translate("reader attention"), PX + 130, PY - 4, { size: 10, color: D.COL.sky });
    // attention
    const aPts: Array<[number, number]> = sim.att.map((a, i) => [bx(i), by(a)]);
    D.curve(ctx, aPts, D.COL.sky, 2, PY + PH);
    // tension
    const tPts: Array<[number, number]> = T.map((v, i) => [bx(i), by(v)]);
    D.curve(ctx, tPts, D.COL.accent, 3);
    T.forEach((v, i) => {
      D.dot(ctx, bx(i), by(v), g.current.drag === i ? 10 : 8, g.current.drag === i ? D.COL.amber : D.COL.accent);
      D.label(ctx, `${i + 1}`, bx(i), PY + PH + 12, { size: 10, color: D.COL.muted });
      if (sim.notes[i]) D.label(ctx, translate(sim.notes[i]), bx(i), by(sim.att[i]) + 14, { size: 9, color: D.COL.sky });
    });
    if (sim.quitAt >= 0) {
      const x = bx(sim.quitAt);
      ctx.setLineDash([4, 4]);
      D.wire(ctx, [[x, PY], [x, PY + PH]], D.COL.bad, 1.5);
      ctx.setLineDash([]);
      D.label(ctx, translate("book closed"), x, PY + 10, { size: 10, bold: true, color: D.COL.bad });
    }

    D.meter(ctx, 730, 40, 150, "attention at the end", `${Math.round(sim.final * 100)} %`, sim.final > 0.6 ? D.COL.good : sim.final > 0.35 ? D.COL.amber : D.COL.bad);
    D.meter(ctx, 730, 96, 150, "highest beat", `${T.indexOf(Math.max(...T)) + 1} / ${T.length}`, sim.earlyClimax ? D.COL.amber : D.COL.good);
    D.wrapText(ctx, translate("drag the pink beats up and down"), 730, 170, 150, 15, { size: 10, color: D.COL.muted });
    D.pointer(ctx, g.current.x, g.current.y, g.current.held);
  };

  const verdict =
    sim.quitAt >= 0
      ? "the reader put the book down — find the flat or sagging stretch before it"
      : sim.earlyClimax
        ? "the biggest moment comes too early; everything after it feels like less"
        : sim.final > 0.6
          ? "rising with releases: the reader is still with you at the end"
          : "they're still reading, but only just — vary the rhythm more";

  return (
    <>
      <SimCanvas
        width={900}
        height={320}
        draw={draw}
        onPointerDown={grab}
        onPointerMove={move}
        onPointerUp={release}
        label="A tension curve of nine draggable story beats and a simulated reader's attention curve that responds to it"
      />
      <Controls>
        <div className="ctl-row">
          <label>{tl("Preset")}</label>
          {(["flat", "action", "rising"] as const).map((k) => (
            <button key={k} type="button" className="btn secondary small" onClick={() => setT(T_PRESETS[k])}>
              {tl(k === "flat" ? "flat" : k === "action" ? "all action" : "rising with releases")}
            </button>
          ))}
        </div>
      </Controls>
      <Readouts>
        <Readout label="Attention at the end" value={`${Math.round(sim.final * 100)} %`} tone={sim.final > 0.6 ? "good" : sim.final > 0.35 ? "amber" : "warn"} />
        <Readout label="Book closed at beat" value={sim.quitAt >= 0 ? `${sim.quitAt + 1}` : tl("never")} tone={sim.quitAt >= 0 ? "warn" : "good"} />
        <Readout label="Verdict" value={verdict} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 2.2 — The act-break timeline: drag the two act breaks along a film,
 * a novel or a told story and read the proportions off in minutes or
 * pages. The classic split is 25 / 50 / 25.
 * ===================================================================== */

type Medium = "film" | "novel" | "told";
const MEDIA: Array<{ value: Medium; label: string }> = [
  { value: "film", label: "feature film" },
  { value: "novel", label: "novel" },
  { value: "told", label: "story told aloud" },
];
const MEDIUM_SPEC: Record<Medium, { min: number; max: number; step: number; def: number; unit: string }> = {
  film: { min: 80, max: 180, step: 5, def: 120, unit: "minutes" },
  novel: { min: 150, max: 600, step: 10, def: 320, unit: "pages" },
  told: { min: 2, max: 10, step: 0.5, def: 5, unit: "minutes" },
};

export function ActsLab() {
  const tl = useTl();
  const [medium, setMedium] = useState<Medium>("film");
  const [total, setTotal] = useState(120);
  const [b1, setB1] = useState(0.4);
  const [b2, setB2] = useState(0.62);
  // pointer position (drawn for keyboard users) and the held handle: gesture
  // working memory, not UI state
  const g = useRef({ x: -100, y: -100, held: false, drag: -1 });
  const spec = MEDIUM_SPEC[medium];

  const LX = 60;
  const LW = 780;
  const LY = 120;
  const toX = (f: number) => LX + f * LW;

  const a1 = b1;
  const a2 = b2 - b1;
  const a3 = 1 - b2;
  const fmtU = (f: number) => {
    const v = f * total;
    return `${medium === "told" ? v.toFixed(1) : Math.round(v)} ${tl(spec.unit)}`;
  };

  const problems: string[] = [];
  if (a1 > 0.33) problems.push("slow start: the story's real question arrives late");
  if (a1 < 0.15) problems.push("rushed setup: we don't know them before the trouble starts");
  if (a2 < 0.38) problems.push("thin middle: too little struggle for the change to be earned");
  if (a2 > 0.62) problems.push("sagging middle: the struggle outstays its welcome");
  if (a3 < 0.12) problems.push("abrupt ending: the climax has no room to land");
  if (a3 > 0.33) problems.push("long goodbye: the story keeps ending");
  const classic = Math.abs(a1 - 0.25) < 0.07 && Math.abs(a2 - 0.5) < 0.08 && Math.abs(a3 - 0.25) < 0.07;

  const grab = (p: PointerInfo) => {
    g.current.held = true;
    const d1 = Math.abs(p.x - toX(b1));
    const d2 = Math.abs(p.x - toX(b2));
    if (Math.abs(p.y - LY) > 50) return;
    if (Math.min(d1, d2) < 26) g.current.drag = d1 <= d2 ? 1 : 2;
  };
  const move = (p: PointerInfo) => {
    g.current.x = p.x;
    g.current.y = p.y;
    const f = Math.round(clamp((p.x - LX) / LW, 0, 1) * 100) / 100;
    if (g.current.drag === 1) setB1(clamp(f, 0.05, b2 - 0.05));
    if (g.current.drag === 2) setB2(clamp(f, b1 + 0.05, 0.95));
  };
  const release = () => {
    g.current.held = false;
    g.current.drag = -1;
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    const segs: Array<[number, number, string, string]> = [
      [0, b1, "ACT I · setup", "#2b3c57"],
      [b1, b2, "ACT II · confrontation", "#3a2b45"],
      [b2, 1, "ACT III · resolution", "#2b4540"],
    ];
    for (const [f0, f1, name, fill] of segs) {
      ctx.fillStyle = fill;
      ctx.beginPath();
      ctx.roundRect(toX(f0), LY - 30, (f1 - f0) * LW, 60, 6);
      ctx.fill();
      D.label(ctx, translate(name), (toX(f0) + toX(f1)) / 2, LY - 8, { size: 12, bold: true });
      D.label(ctx, `${Math.round((f1 - f0) * 100)} % · ${fmtU(f1 - f0)}`, (toX(f0) + toX(f1)) / 2, LY + 12, { size: 11, color: D.COL.muted });
    }
    // the classic marks, ghosted
    for (const f of [0.25, 0.75]) {
      ctx.setLineDash([3, 5]);
      D.wire(ctx, [[toX(f), LY - 52], [toX(f), LY + 52]], "rgba(246,178,107,0.45)", 1.2);
      ctx.setLineDash([]);
      D.label(ctx, `${f * 100} %`, toX(f), LY - 60, { size: 9, color: D.COL.amber });
    }
    // midpoint of act II
    const mid = (b1 + b2) / 2;
    D.dot(ctx, toX(mid), LY + 40, 5, D.COL.violet);
    D.label(ctx, `${translate("midpoint")} · ${fmtU(mid)}`, toX(mid), LY + 56, { size: 10, color: D.COL.violet });
    // handles
    for (const [k, f] of [[1, b1], [2, b2]] as const) {
      const held = g.current.drag === k;
      D.wire(ctx, [[toX(f), LY - 42], [toX(f), LY + 32]], held ? D.COL.amber : D.COL.accent, 3);
      D.dot(ctx, toX(f), LY - 42, held ? 10 : 8, held ? D.COL.amber : D.COL.accent);
      D.label(ctx, fmtU(f), toX(f), LY - 76, { size: 11, bold: true, color: D.COL.accent });
    }
    D.label(ctx, `0`, LX, LY + 44, { size: 10, color: D.COL.muted });
    D.label(ctx, fmtU(1), LX + LW, LY + 44, { size: 10, color: D.COL.muted });
    D.label(ctx, translate(classic ? "classic proportions" : problems[0] ?? "workable — but not the classic split"), 450, 220, {
      size: 13,
      bold: true,
      color: classic ? D.COL.good : problems.length ? D.COL.bad : D.COL.amber,
    });
    D.label(ctx, translate("drag the two pink act breaks"), 450, 244, { size: 10, color: D.COL.muted });
    D.pointer(ctx, g.current.x, g.current.y, g.current.held);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={260}
        draw={draw}
        onPointerDown={grab}
        onPointerMove={move}
        onPointerUp={release}
        label="A timeline split into three acts by two draggable act breaks, with each act's share in percent and in minutes or pages"
      />
      <Controls>
        <Segmented
          label="Medium"
          options={MEDIA}
          value={medium}
          onChange={(m) => {
            setMedium(m);
            setTotal(MEDIUM_SPEC[m].def);
          }}
        />
        <Slider label="Total length" min={spec.min} max={spec.max} step={spec.step} value={total} onChange={setTotal} fmt={(v) => `${v} ${tl(spec.unit)}`} />
        <div className="ctl-row">
          <button
            type="button"
            className="btn secondary small"
            onClick={() => {
              setB1(0.25);
              setB2(0.75);
            }}
          >
            {tl("snap to 25 / 50 / 25")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Act I" value={`${Math.round(a1 * 100)} % · ${fmtU(a1)}`} />
        <Readout label="Act II" value={`${Math.round(a2 * 100)} % · ${fmtU(a2)}`} />
        <Readout label="Act III" value={`${Math.round(a3 * 100)} % · ${fmtU(a3)}`} />
        <Readout label="Diagnosis" value={classic ? "classic proportions" : problems.length ? problems.map((x) => tl(x)).join(" · ") : "workable — but not the classic split"} tone={classic ? "good" : problems.length ? "warn" : "amber"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 2.3 — The fortune plotter: drag the hero's fortune across seven
 * moments of the story and let the classifier name the shape. The six
 * templates are the classic emotional arcs.
 * ===================================================================== */

const SHAPES: Array<{ id: string; name: string; gist: string; pts: number[] }> = [
  { id: "rise", name: "rags to riches", gist: "a steady rise: the underdog climbs", pts: [-0.8, -0.6, -0.3, 0, 0.3, 0.6, 0.85] },
  { id: "fall", name: "tragedy", gist: "a steady fall: the slow ruin", pts: [0.85, 0.6, 0.3, 0, -0.3, -0.6, -0.8] },
  { id: "hole", name: "man in a hole", gist: "fall, then climb out higher — the most common shape of all", pts: [0.3, 0, -0.5, -0.8, -0.5, 0.1, 0.6] },
  { id: "icarus", name: "Icarus", gist: "rise, then fall: flying too close to the sun", pts: [-0.5, 0, 0.5, 0.85, 0.5, -0.2, -0.8] },
  { id: "cinderella", name: "Cinderella", gist: "rise, cruel setback, triumph", pts: [-0.8, -0.1, 0.6, 0.1, -0.6, 0.2, 0.9] },
  { id: "oedipus", name: "Oedipus", gist: "fall, false hope, deeper fall", pts: [0.8, 0.1, -0.6, -0.1, 0.6, -0.2, -0.9] },
];

function correlation(a: number[], b: number[]): number {
  const n = a.length;
  const ma = a.reduce((s, v) => s + v, 0) / n;
  const mb = b.reduce((s, v) => s + v, 0) / n;
  let num = 0;
  let da = 0;
  let db = 0;
  for (let i = 0; i < n; i++) {
    num += (a[i] - ma) * (b[i] - mb);
    da += (a[i] - ma) ** 2;
    db += (b[i] - mb) ** 2;
  }
  return da < 1e-6 || db < 1e-6 ? 0 : num / Math.sqrt(da * db);
}

export function ShapesLab() {
  const tl = useTl();
  const [F, setF] = useState<number[]>([0, 0.1, -0.1, 0, 0.1, 0, 0.05]);
  // pointer position (drawn for keyboard users) and the held handle: gesture
  // working memory, not UI state
  const g = useRef({ x: -100, y: -100, held: false, drag: -1 });

  const PX = 60;
  const PY = 30;
  const PW = 560;
  const PH = 260;
  const fx = (i: number) => PX + 20 + (i * (PW - 40)) / 6;
  const fy = (v: number) => PY + PH / 2 - v * (PH / 2 - 12);

  const spread = Math.max(...F) - Math.min(...F);
  const ranked = SHAPES.map((s) => ({ s, r: correlation(F, s.pts) })).sort((a, b) => b.r - a.r);
  const best = ranked[0];
  const flat = spread < 0.35;
  const confident = !flat && best.r > 0.75;

  const grab = (p: PointerInfo) => {
    g.current.held = true;
    let bi = -1;
    let bd = 26;
    F.forEach((v, i) => {
      const d = Math.hypot(p.x - fx(i), (p.y - fy(v)) * 0.5);
      if (d < bd) {
        bd = d;
        bi = i;
      }
    });
    g.current.drag = bi;
  };
  const move = (p: PointerInfo) => {
    g.current.x = p.x;
    g.current.y = p.y;
    const i = g.current.drag;
    if (i < 0) return;
    const v = clamp((PY + PH / 2 - p.y) / (PH / 2 - 12), -1, 1);
    setF((old) => old.map((o, k) => (k === i ? Math.round(v * 100) / 100 : o)));
  };
  const release = () => {
    g.current.held = false;
    g.current.drag = -1;
  };

  const draw = (ctx: CanvasRenderingContext2D) => {
    D.panel(ctx, PX - 10, PY - 10, PW + 20, PH + 36);
    D.axes(ctx, PX, PY, PW, PH, "beginning → end");
    D.wire(ctx, [[PX, PY + PH / 2], [PX + PW, PY + PH / 2]], "rgba(143,160,179,0.3)", 1);
    D.label(ctx, translate("good fortune"), PX + 50, PY + 8, { size: 10, color: D.COL.good });
    D.label(ctx, translate("ill fortune"), PX + 44, PY + PH - 8, { size: 10, color: D.COL.bad });
    // the best-matching template, ghosted behind the user's curve
    if (!flat) {
      ctx.setLineDash([5, 6]);
      D.curve(ctx, best.s.pts.map((v, i) => [fx(i), fy(v)] as [number, number]), "rgba(246,178,107,0.55)", 2);
      ctx.setLineDash([]);
    }
    D.curve(ctx, F.map((v, i) => [fx(i), fy(v)] as [number, number]), D.COL.accent, 3);
    F.forEach((v, i) => D.dot(ctx, fx(i), fy(v), g.current.drag === i ? 10 : 8, g.current.drag === i ? D.COL.amber : D.COL.accent));

    // ranking
    D.label(ctx, translate("closest shapes"), 760, 34, { size: 11, color: D.COL.muted });
    ranked.forEach(({ s, r }, k) => {
      const y = 56 + k * 34;
      D.label(ctx, translate(s.name), 650, y, { size: 11, align: "left", color: k === 0 && confident ? D.COL.good : D.COL.text });
      D.barGauge(ctx, 770, y - 9, 110, 18, Math.max(0, r), k === 0 ? D.COL.accent : D.COL.line, `${Math.round(Math.max(0, r) * 100)}`);
    });
    D.wrapText(ctx, translate(flat ? "barely any movement: fortune that never changes is not yet a shape" : best.s.gist), 650, 270, 230, 15, {
      size: 11,
      color: flat ? D.COL.bad : D.COL.amber,
    });
    D.pointer(ctx, g.current.x, g.current.y, g.current.held);
  };

  return (
    <>
      <SimCanvas
        width={900}
        height={320}
        draw={draw}
        onPointerDown={grab}
        onPointerMove={move}
        onPointerUp={release}
        label="Seven draggable points plotting the hero's fortune over the story, with a ranking of the six classic story shapes it most resembles"
      />
      <Controls>
        <div className="ctl-row">
          <label>{tl("Load a shape")}</label>
          {SHAPES.map((s) => (
            <button key={s.id} type="button" className="btn secondary small" onClick={() => setF(s.pts)}>
              {tl(s.name)}
            </button>
          ))}
        </div>
      </Controls>
      <Readouts>
        <Readout label="Shape" value={flat ? "no shape yet" : confident ? best.s.name : `${tl("somewhere near")} ${tl(best.s.name)}`} tone={confident ? "good" : "amber"} />
        <Readout label="Match" value={`${Math.round(Math.max(0, best.r) * 100)} %`} />
        <Readout label="Runner-up" value={ranked[1].s.name} />
      </Readouts>
    </>
  );
}

"use client";

import { useRef, useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Controls, Readout, Readouts, Segmented, Select, Slider, useTl } from "@/strata/components/controls";
import { drawTexture } from "@/strata/components/labs/labs-unit2";
import { clamp, rng } from "@/strata/lib/sim/helpers";
import * as D from "@/strata/lib/sim/draw";

/* =====================================================================
 * Lab 3.1 — Plate boundaries: choose what each plate is made of and how
 * the two move, and see the boundary that results in cross-section (or,
 * for a transform fault, from above).
 * ===================================================================== */

type Crust = "ocean" | "continent";
type Motion = "converge" | "diverge" | "transform";

const C = {
  sea: "#16385a",
  oceanCrust: "#4b5563",
  contCrust: "#9b7b55",
  lith: "#6b4b3a",
  asth: "#3a2219",
  magma: "#ff6b35",
  land: "#6f8f4e",
};

interface Boundary {
  name: string;
  forms: string;
  example: string;
  quakes: string;
  volcanoes: string;
  note?: string;
}

function describe(L: Crust, R: Crust, m: Motion): Boundary {
  if (m === "transform")
    return {
      name: "transform boundary",
      forms: "a long strike-slip fault; streams and roads offset in steps",
      example: "San Andreas Fault, California",
      quakes: "frequent, shallow (under 20 km)",
      volcanoes: "none",
    };
  if (m === "diverge") {
    if (L === "continent" && R === "continent")
      return {
        name: "continental rift",
        forms: "a rift valley with steep fault walls, lakes and volcanoes",
        example: "East African Rift",
        quakes: "shallow",
        volcanoes: "yes, along the rift",
      };
    return {
      name: "mid-ocean ridge",
      forms: "new ocean floor; a ridge with a central rift",
      example: "Mid-Atlantic Ridge, Iceland",
      quakes: "shallow, small",
      volcanoes: "yes, mostly underwater",
      note: L !== R ? "A ridge always splits ocean floor: the continent rides along on one plate, far from the boundary." : undefined,
    };
  }
  if (L === "continent" && R === "continent")
    return {
      name: "continental collision",
      forms: "a high mountain belt with very thick crust",
      example: "Himalaya and Tibet",
      quakes: "shallow to intermediate, spread wide",
      volcanoes: "almost none",
    };
  if (L === "ocean" && R === "ocean")
    return {
      name: "ocean–ocean subduction",
      forms: "a deep trench and a volcanic island arc",
      example: "Japan, Mariana Islands",
      quakes: "shallow to 700 km deep, along the sinking slab",
      volcanoes: "yes, an arc of islands",
    };
  return {
    name: "ocean–continent subduction",
    forms: "a trench offshore; volcanoes and mountains on the continent",
    example: "Andes, Cascades",
    quakes: "shallow to 700 km deep, along the sinking slab",
    volcanoes: "yes, a chain inland",
  };
}

export function PlateLab() {
  const tl = useTl();
  const [left, setLeft] = useState<Crust>("ocean");
  const [right, setRight] = useState<Crust>("continent");
  const [motion, setMotion] = useState<Motion>("converge");
  const [speed, setSpeed] = useState(5);
  const clock = useRef(0);

  const b = describe(left, right, motion);

  const draw = (ctx: CanvasRenderingContext2D, dt: number, time: number) => {
    clock.current += dt * speed;
    const t = clock.current;
    D.panel(ctx, 14, 14, 872, 404, "#0b1119");
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(15, 15, 870, 402, 8);
    ctx.clip();
    // earthquakes that flash: [x, y] candidates, a few lit each moment
    let hypos: Array<[number, number]> = [];
    const labels: Array<[string, number, number, string]> = [];

    if (motion === "transform") {
      // map view
      ctx.fillStyle = "#33402a";
      ctx.fillRect(15, 15, 435, 402);
      ctx.fillStyle = "#3d4a30";
      ctx.fillRect(450, 15, 435, 402);
      // elastic rebound: far from the fault the ground moves steadily; at the
      // locked fault nothing moves until the strain is too great — then it slips
      const Dsp = (t * 5) % 120;
      const slip = Math.floor(Dsp / 30) * 30;
      const disp = (x: number) => {
        const near = Math.exp(-Math.abs(x - 450) / 110);
        const d = slip / 2 + ((Dsp - slip) / 2) * (1 - near);
        return x < 450 ? -d : d;
      };
      const line = (y0: number, col: string, w: number) => {
        const L: Array<[number, number]> = [];
        const Rr: Array<[number, number]> = [];
        for (let x = 40; x <= 449; x += 8) L.push([x, y0 + disp(x)]);
        L.push([449, y0 + disp(449)]);
        Rr.push([451, y0 + disp(451)]);
        for (let x = 456; x <= 860; x += 8) Rr.push([x, y0 + disp(x)]);
        D.wire(ctx, L, col, w);
        D.wire(ctx, Rr, col, w);
      };
      line(230, C.sea, 5);
      line(330, "#b8a58a", 4);
      D.wire(ctx, [[450, 15], [450, 417]], D.COL.bad, 3);
      D.arrow(ctx, 250, 120, 250, 60, D.COL.accent, 3, 12);
      D.arrow(ctx, 650, 60, 650, 120, D.COL.accent, 3, 12);
      const sinceSlip = Dsp - slip;
      if (sinceSlip < 3) D.glow(ctx, 450, 280, 90, "#ffe066", 0.7 * (1 - sinceSlip / 3));
      labels.push(["view from above", 250, 34, D.COL.muted]);
      labels.push(["fault: locked, then it slips", 450, 400, D.COL.bad]);
      labels.push(["stream", 700, 214 + disp(700), D.COL.sky]);
      labels.push(["road", 700, 314 + disp(700), "#b8a58a"]);
      hypos = Array.from({ length: 12 }, (_, k) => [450 + ((k % 3) - 1) * 4, 40 + k * 32] as [number, number]);
    } else {
      // cross-section: sea, asthenosphere
      const seaY = 150;
      ctx.fillStyle = "#0d1724";
      ctx.fillRect(15, 15, 870, seaY - 15);
      ctx.fillStyle = C.sea;
      ctx.fillRect(15, seaY, 870, 80);
      ctx.fillStyle = C.asth;
      ctx.fillRect(15, 260, 870, 160);
      const plate = (x0: number, x1: number, crust: Crust) => {
        if (crust === "ocean") {
          ctx.fillStyle = C.lith;
          ctx.fillRect(x0, 220, x1 - x0, 42);
          ctx.fillStyle = C.oceanCrust;
          ctx.fillRect(x0, 206, x1 - x0, 14);
        } else {
          ctx.fillStyle = C.lith;
          ctx.fillRect(x0, 210, x1 - x0, 52);
          ctx.fillStyle = C.contCrust;
          ctx.fillRect(x0, 128, x1 - x0, 82);
          ctx.fillStyle = C.land;
          ctx.fillRect(x0, 124, x1 - x0, 6);
        }
      };
      const dir = motion === "converge" ? 1 : -1;
      if (motion === "diverge") {
        if (left === "continent" && right === "continent") {
          // rift valley: blocks stepping down to a central graben
          plate(15, 885, "continent");
          D.poly(ctx, [[380, 124], [400, 124], [420, 160], [480, 160], [500, 124], [520, 124], [520, 262], [380, 262]], "#7d6244");
          ctx.fillStyle = "#0d1724";
          D.poly(ctx, [[380, 120], [520, 120], [500, 124], [480, 160], [420, 160], [400, 124]], "#0d1724");
          ctx.fillStyle = C.sea;
          ctx.fillRect(425, 150, 50, 10);
          D.poly(ctx, [[440, 150], [452, 118], [464, 150]], "#5a3f2e");
          D.dashed(ctx, [[400, 124], [430, 230]], D.COL.bad, 1.5);
          D.dashed(ctx, [[500, 124], [470, 230]], D.COL.bad, 1.5);
          labels.push(["rift valley", 450, 100, D.COL.accent]);
          hypos = [[410, 170], [430, 200], [470, 190], [490, 160], [450, 220]];
        } else {
          plate(15, 885, "ocean");
          if (left === "continent") plate(15, 160, "continent");
          if (right === "continent") plate(740, 885, "continent");
          // the ridge: crust rises toward the axis; magnetic stripes move out
          for (let k = -12; k <= 12; k++) {
            const w = 26;
            const shift = (t * 4) % (2 * w);
            const xa = 450 + k * 2 * w + (k >= 0 ? shift : -shift);
            const col = Math.abs(k) % 2 === 0 ? "#5b6779" : "#3b4556";
            ctx.fillStyle = col;
            if (xa > 450) ctx.fillRect(xa, 206, w, 14);
            else ctx.fillRect(xa - w, 206, w, 14);
          }
          D.poly(ctx, [[330, 206], [450, 178], [570, 206]], C.oceanCrust);
          D.poly(ctx, [[430, 262], [450, 190], [470, 262]], C.magma);
          D.glow(ctx, 450, 250, 50, C.magma, 0.5);
          labels.push(["ridge", 450, 165, D.COL.accent]);
          labels.push(["magnetic stripes: new crust moves outward", 450, 244, D.COL.text]);
          hypos = [[445, 200], [455, 196], [440, 210], [462, 214]];
        }
      } else if (left === "continent" && right === "continent") {
        plate(15, 885, "continent");
        // thickened crust: mountains above, a deep root below
        D.poly(ctx, [[250, 128], [360, 70], [450, 40], [540, 70], [650, 128], [650, 210], [540, 300], [450, 330], [360, 300], [250, 210]], C.contCrust);
        D.poly(ctx, [[360, 70], [450, 40], [540, 70], [520, 80], [450, 56], [380, 80]], "#e8eef4");
        D.dashed(ctx, [[450, 60], [450, 320]], D.COL.bad, 1.5);
        labels.push(["mountain belt", 450, 26, D.COL.accent]);
        labels.push(["suture", 474, 300, D.COL.bad]);
        hypos = [[380, 150], [430, 200], [500, 180], [540, 140], [470, 240], [400, 110]];
      } else {
        // subduction: draw with the sinking (oceanic) plate on the left, mirror if needed
        const mirror = left === "continent";
        ctx.save();
        if (mirror) {
          ctx.translate(900, 0);
          ctx.scale(-1, 1);
        }
        const over: Crust = mirror ? left : right;
        // overriding plate
        plate(450, 885, over);
        // sinking slab: crust + lithosphere bending down
        const slab: Array<[number, number]> = [];
        for (let k = 0; k <= 30; k++) {
          const x = 430 + k * 12;
          const y = 220 + Math.max(0, (x - 430) ** 1.35 * 0.22);
          slab.push([x, y]);
        }
        const sx = (t * 3) % 24;
        ctx.fillStyle = C.lith;
        D.poly(ctx, [[15, 220], [430, 220], ...slab, [slab[slab.length - 1][0] - 40, slab[slab.length - 1][1] + 30], ...slab.slice().reverse().map(([x, y]) => [x - 18, y + 40] as [number, number]), [15, 262]], C.lith);
        ctx.fillStyle = C.oceanCrust;
        ctx.fillRect(15, 206, 415, 14);
        D.wire(ctx, slab, C.oceanCrust, 8);
        // motion ticks on the slab
        for (let k = 0; k < 18; k++) {
          const x = 30 + ((k * 24 + sx) % 400);
          D.wire(ctx, [[x, 209], [x, 217]], "rgba(255,255,255,0.25)", 1);
        }
        // trench
        D.poly(ctx, [[400, 206], [430, 232], [460, over === "continent" ? 210 : 206]], C.sea);
        // magma rising from the slab to the arc
        const arcX = 610;
        for (let k = 0; k < 6; k++) {
          const f = ((time * 0.25 + k / 6) % 1);
          D.dot(ctx, 640 - f * 30, 330 - f * 190, 5 - f * 2, C.magma);
        }
        const peak = over === "continent" ? 70 : 118;
        const base = over === "continent" ? 128 : 206;
        D.poly(ctx, [[arcX - 60, base], [arcX, peak], [arcX + 60, base]], over === "continent" ? "#6a5240" : "#5a463a");
        D.glow(ctx, arcX, peak, 18, C.magma, 0.6);
        ctx.restore();
        const X = (x: number) => (mirror ? 900 - x : x);
        labels.push(["trench", X(430), 246, D.COL.sky]);
        labels.push([over === "continent" ? "volcanic mountains" : "island arc", X(610), over === "continent" ? 54 : 104, D.COL.accent]);
        labels.push(["sinking slab", X(640), 380, D.COL.text]);
        hypos = slab.filter((_, k) => k % 2 === 0).map(([x, y]) => [X(x - 6), y + 6] as [number, number]);
      }
      // plate motion arrows
      D.arrow(ctx, 120, 290, 120 + 50 * dir, 290, D.COL.accent, 3, 11);
      D.arrow(ctx, 780, 290, 780 - 50 * dir, 290, D.COL.accent, 3, 11);
      if (left === "ocean" || right === "ocean") labels.push(["sea level", 60, seaY - 8, D.COL.muted]);
      labels.push(["asthenosphere: hot, slowly flowing mantle", 450, 404, D.COL.muted]);
      labels.push([left === "ocean" ? "oceanic plate" : "continental plate", 150, 316, D.COL.text]);
      labels.push([right === "ocean" ? "oceanic plate" : "continental plate", 750, 316, D.COL.text]);
    }
    // earthquakes: a few hypocentres light up in turn
    const r = rng(Math.floor(time * 3));
    for (let k = 0; k < 2 && hypos.length; k++) {
      const [x, y] = hypos[Math.floor(r() * hypos.length)];
      D.glow(ctx, x, y, 14, "#ffe066", 0.9);
      D.dot(ctx, x, y, 3, "#ffe066");
    }
    ctx.restore();
    for (const [txt, x, y, col] of labels) D.label(ctx, txt, x, y, { size: 11, bold: true, color: col, maxW: 300 });
    D.label(ctx, "flashing dots: earthquakes", 870, 34, { size: 10, color: "#ffe066", align: "right" });
    if (b.note) D.wrapText(ctx, b.note, 30, 352, 300, 15, { size: 11, color: D.COL.amber });
  };

  return (
    <>
      <SimCanvas width={900} height={432} draw={draw} label="Two tectonic plates meeting: choose their crust and motion to see a ridge, rift, subduction zone, collision or transform fault" />
      <Controls>
        <Segmented
          label="Left plate"
          options={[
            { value: "ocean", label: "ocean floor" },
            { value: "continent", label: "continent" },
          ]}
          value={left}
          onChange={setLeft}
        />
        <Segmented
          label="Right plate"
          options={[
            { value: "ocean", label: "ocean floor" },
            { value: "continent", label: "continent" },
          ]}
          value={right}
          onChange={setRight}
        />
        <Segmented
          label="Motion"
          options={[
            { value: "converge", label: "towards each other" },
            { value: "diverge", label: "apart" },
            { value: "transform", label: "sliding past" },
          ]}
          value={motion}
          onChange={setMotion}
        />
        <Slider label="Speed" min={1} max={15} step={1} value={speed} onChange={setSpeed} fmt={(v) => `${v} ${tl("cm/yr")}`} />
      </Controls>
      <Readouts>
        <Readout label="Boundary" value={b.name} tone="good" />
        <Readout label="What forms" value={b.forms} />
        <Readout label="Real example" value={b.example} tone="amber" />
        <Readout label="Earthquakes" value={b.quakes} />
        <Readout label="Volcanoes" value={b.volcanoes} />
        <Readout label="Distance in a million years" value={`${speed * 10} km`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.2 — Locate the epicentre: three seismograms, three S–P lags,
 * three circles. Where they cross is where the ground broke.
 * ===================================================================== */

const KM_PER_PX = 600 / 540; // the map shows 600 km across 540 px
const VP = 6; // km/s in the crust
const VS = 3.5;

interface Station {
  id: string;
  x: number;
  y: number;
  color: string;
}

const STATIONS: Station[] = [
  { id: "A", x: 110, y: 90, color: "#4cc9f0" },
  { id: "B", x: 480, y: 130, color: "#f6b26b" },
  { id: "C", x: 250, y: 370, color: "#c792ea" },
];

function seismoTrace(lagP: number, lagS: number, seed: number, t: number): number {
  // background noise, a sharp P arrival, a bigger, slower S arrival
  const n = Math.sin(t * 7.1 + seed) * 0.6 + Math.sin(t * 13.3 + seed * 2) * 0.4;
  let a = n * 0.08;
  if (t > lagP) a += Math.exp(-(t - lagP) / 6) * Math.sin((t - lagP) * 9) * 0.45;
  if (t > lagS) a += Math.exp(-(t - lagS) / 10) * Math.sin((t - lagS) * 4.5) * 1;
  return a;
}

export function EpicentreLab() {
  const tl = useTl();
  const [quake, setQuake] = useState({ x: 330, y: 230, n: 1 });
  const [radii, setRadii] = useState([150, 150, 150]);
  const [guess, setGuess] = useState<{ x: number; y: number } | null>(null);
  const [revealed, setRevealed] = useState(false);
  const hover = useRef<{ x: number; y: number } | null>(null);

  const dist = STATIONS.map((s) => Math.hypot(s.x - quake.x, s.y - quake.y) * KM_PER_PX);
  const lagP = dist.map((d) => d / VP);
  const lagS = dist.map((d) => d / VS);

  const draw = (ctx: CanvasRenderingContext2D) => {
    // map
    D.panel(ctx, 14, 14, 552, 412, "#14221a");
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(15, 15, 550, 410, 8);
    ctx.clip();
    ctx.strokeStyle = "rgba(255,255,255,0.05)";
    for (let x = 20; x < 566; x += 45) {
      ctx.beginPath();
      ctx.moveTo(x, 15);
      ctx.lineTo(x, 425);
      ctx.stroke();
    }
    for (let y = 20; y < 426; y += 45) {
      ctx.beginPath();
      ctx.moveTo(15, y);
      ctx.lineTo(565, y);
      ctx.stroke();
    }
    STATIONS.forEach((s, i) => {
      const r = radii[i] / KM_PER_PX;
      ctx.save();
      ctx.globalAlpha = 0.12;
      D.dot(ctx, s.x, s.y, r, s.color);
      ctx.restore();
      D.ring(ctx, s.x, s.y, r, s.color, 2);
    });
    ctx.restore();
    STATIONS.forEach((s) => {
      D.poly(ctx, [[s.x, s.y - 9], [s.x - 8, s.y + 6], [s.x + 8, s.y + 6]], s.color, "#0b1119", 1.5);
      D.label(ctx, s.id, s.x, s.y + 18, { size: 12, bold: true, color: s.color });
    });
    // scale bar
    D.wire(ctx, [[30, 405], [30 + 100 / KM_PER_PX, 405]], D.COL.text, 2);
    D.label(ctx, "100 km", 30 + 50 / KM_PER_PX, 394, { size: 10, color: D.COL.text });
    if (guess) {
      D.label(ctx, "✕", guess.x, guess.y, { size: 20, bold: true, color: D.COL.accent });
    }
    if (revealed) {
      D.glow(ctx, quake.x, quake.y, 26, "#ffe066", 0.8);
      D.label(ctx, "★", quake.x, quake.y, { size: 22, color: "#ffe066" });
    }
    if (hover.current && hover.current.x < 566) D.pointer(ctx, hover.current.x, hover.current.y, false);
    D.label(ctx, "click the map to mark your epicentre", 290, 30, { size: 10, color: D.COL.muted, maxW: 520 });

    // seismograms
    const px = 580;
    D.panel(ctx, px, 14, 306, 412);
    const T0 = 0;
    const T1 = 160;
    const tx = (t: number) => px + 14 + ((t - T0) / (T1 - T0)) * 276;
    STATIONS.forEach((s, i) => {
      const y0 = 70 + i * 120;
      D.label(ctx, `${tl("station")} ${s.id}`, px + 14, y0 - 38, { size: 11, bold: true, color: s.color, align: "left" });
      const pts: Array<[number, number]> = [];
      for (let k = 0; k <= 552; k++) {
        const t = T0 + (k / 552) * (T1 - T0);
        pts.push([tx(t), y0 + seismoTrace(lagP[i], lagS[i], i * 3 + quake.n, t) * 26]);
      }
      D.wire(ctx, pts, s.color, 1);
      // picks
      D.poly(ctx, [[tx(lagP[i]), y0 - 30], [tx(lagP[i]) - 4, y0 - 37], [tx(lagP[i]) + 4, y0 - 37]], D.COL.text);
      D.poly(ctx, [[tx(lagS[i]), y0 - 30], [tx(lagS[i]) - 4, y0 - 37], [tx(lagS[i]) + 4, y0 - 37]], D.COL.text);
      D.label(ctx, `P ${lagP[i].toFixed(1)} s`, tx(lagP[i]) + 6, y0 - 34, { size: 9, color: D.COL.text, align: "left" });
      D.label(ctx, `S ${lagS[i].toFixed(1)} s`, tx(lagS[i]) + 6, y0 - 22, { size: 9, color: D.COL.text, align: "left" });
      // time axis
      D.wire(ctx, [[tx(0), y0 + 34], [tx(160), y0 + 34]], D.COL.line, 1);
      for (let t = 0; t <= 160; t += 40) {
        D.wire(ctx, [[tx(t), y0 + 31], [tx(t), y0 + 37]], D.COL.line, 1);
        D.label(ctx, `${t} s`, tx(t), y0 + 45, { size: 8, color: D.COL.muted });
      }
    });
    D.label(ctx, "time after the earthquake", px + 153, 414, { size: 10, color: D.COL.muted });
  };

  const err = guess ? Math.hypot(guess.x - quake.x, guess.y - quake.y) * KM_PER_PX : null;
  const allRight = radii.every((r, i) => Math.abs(r - dist[i]) <= 10);

  return (
    <>
      <SimCanvas
        width={900}
        height={440}
        draw={draw}
        onPointerMove={(p) => (hover.current = p)}
        onClick={(p) => {
          if (p.x > 15 && p.x < 565 && p.y > 15 && p.y < 425) setGuess({ x: p.x, y: p.y });
        }}
        label="A map with three seismic stations and their seismograms; set a circle around each station and mark where they cross"
      />
      <Controls>
        {STATIONS.map((s, i) => (
          <Slider
            key={s.id}
            label={`${tl("Circle around")} ${s.id}`}
            min={0}
            max={700}
            step={5}
            value={radii[i]}
            onChange={(v) => setRadii((r) => r.map((x, j) => (j === i ? v : x)))}
            fmt={(v) => `${v} km`}
          />
        ))}
        <div className="ctl-row">
          <button type="button" className="btn small" onClick={() => setRevealed(true)}>
            {tl("★ Reveal the epicentre")}
          </button>{" "}
          <button
            type="button"
            className="btn small secondary"
            onClick={() => {
              setQuake((q) => ({ x: 60 + Math.random() * 460, y: 50 + Math.random() * 340, n: q.n + 1 }));
              setGuess(null);
              setRevealed(false);
            }}
          >
            {tl("💥 New earthquake")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Rule of thumb" value={tl("distance ≈ 8.4 km × S–P lag in seconds")} tone="amber" />
        <Readout label="Circles" value={allRight ? "all three meet at one point" : "not all through one point yet"} tone={allRight ? "good" : undefined} />
        <Readout
          label="Your mark"
          value={err === null ? "not placed yet" : revealed ? `${Math.round(err)} km ${tl("from the epicentre")}` : "placed — reveal to check"}
          tone={err !== null && revealed ? (err < 25 ? "good" : "warn") : undefined}
        />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.3 — The volcano: silica sets how sticky the magma is, gas sets
 * how much it wants to expand. Together they decide whether lava pours
 * out or the volcano explodes.
 * ===================================================================== */

interface Style {
  name: string;
  shape: "shield" | "strato" | "dome";
  example: string;
  vei: string;
  column: number; // km
  kind: "flow" | "fountain" | "blast" | "plinian" | "dome";
}

function eruption(logEta: number, gas: number): Style {
  if (logEta < 3.5) {
    if (gas < 2) return { name: "Hawaiian: runny lava flows", shape: "shield", example: "Kīlauea and Mauna Loa, Hawaiʻi", vei: "0–1", column: 0.2, kind: "flow" };
    return { name: "lava fountains and Strombolian bursts", shape: "shield", example: "Etna; Stromboli", vei: "1–2", column: 1.5, kind: "fountain" };
  }
  if (logEta < 6) {
    if (gas < 1.5) return { name: "thick, blocky lava flows", shape: "strato", example: "many Andean stratovolcanoes between explosions", vei: "0–1", column: 0.2, kind: "flow" };
    if (gas < 3.5) return { name: "Vulcanian: cannon-like blasts of ash and bombs", shape: "strato", example: "Sakurajima, Japan", vei: "2–3", column: 5, kind: "blast" };
    return { name: "Plinian: a towering column of ash and pumice", shape: "strato", example: "Mount St Helens, 18 May 1980", vei: "4–5", column: 22, kind: "plinian" };
  }
  if (gas < 1.5) return { name: "a lava dome: stiff lava piles up over the vent", shape: "dome", example: "Mount St Helens dome, 2004–2008", vei: "0–1 (but domes can collapse)", column: 0, kind: "dome" };
  if (gas < 3) return { name: "Vulcanian blasts and collapsing domes", shape: "dome", example: "Soufrière Hills, Montserrat", vei: "2–3", column: 8, kind: "blast" };
  return { name: "Plinian: a towering column of ash and pumice", shape: "strato", example: "Vesuvius AD 79; Pinatubo 1991", vei: "5–6", column: 35, kind: "plinian" };
}

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
function pow10(n: number) {
  const s = String(Math.round(n));
  return `10${s.replace("-", "⁻").replace(/\d/g, (d) => SUP[Number(d)])}`;
}

interface Bit {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  kind: "ash" | "lava" | "bubble";
}

export function VolcanoLab() {
  const tl = useTl();
  const [silica, setSilica] = useState(50);
  const [gas, setGas] = useState(1);
  const bits = useRef<Bit[]>([]);
  const rand = useRef<(() => number) | null>(null);

  const logEta = 1.5 + (silica - 45) * 0.25;
  const temp = Math.round(1200 - (silica - 45) * 13.3);
  const st = eruption(logEta, gas);

  const draw = (ctx: CanvasRenderingContext2D, dt: number, time: number) => {
    if (!rand.current) rand.current = rng(11);
    const R = rand.current;
    D.panel(ctx, 14, 14, 600, 420, "#0b1119");
    const base = 400;
    const cx = 330;
    // the volcano
    const half = st.shape === "shield" ? 250 : 150;
    const h = st.shape === "shield" ? 60 : 130;
    const top = base - h;
    // km scale on the left: column height above the summit, up to 40 km
    const kmY = (km: number) => top - (km / 40) * (top - 50);
    D.wire(ctx, [[40, kmY(0)], [40, kmY(40)]], D.COL.line, 1);
    for (let km = 0; km <= 40; km += 10) D.label(ctx, `${km} km`, 46, kmY(km), { size: 9, color: D.COL.muted, align: "left" });
    D.poly(ctx, [[cx - half, base], [cx - 14, top], [cx + 14, top], [cx + half, base]], st.shape === "shield" ? "#3a2a24" : "#4a3a32");
    // layered stratovolcano
    if (st.shape !== "shield") {
      for (let k = 1; k < 5; k++) {
        const y = top + (k * h) / 5;
        const w = 14 + ((half - 14) * k) / 5;
        D.wire(ctx, [[cx - w, y], [cx + w, y]], "rgba(0,0,0,0.25)", 2);
      }
    }
    // conduit and magma chamber
    const magmaCol = silica < 55 ? "#ff7a2f" : silica < 65 ? "#e0552b" : "#b8432e";
    ctx.fillStyle = magmaCol;
    ctx.fillRect(cx - 6, top, 12, base - top + 10);
    ctx.beginPath();
    ctx.ellipse(cx, base + 18, 90, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    if (st.shape === "dome") {
      D.poly(ctx, [[cx - 40, top + 4], [cx - 24, top - 22], [cx, top - 30], [cx + 24, top - 22], [cx + 40, top + 4]], "#5a463a", "#b8432e", 2);
    }
    // gas bubbles: rise fast in runny magma, crawl in sticky magma
    const rise = 120 / (1 + logEta * 1.4);
    if (R() < gas * 0.35) bits.current.push({ x: cx + (R() - 0.5) * 8, y: base + 10, vx: 0, vy: -rise, life: 99, kind: "bubble" });
    // eruption products
    const n = st.kind === "plinian" ? 14 : st.kind === "blast" ? (Math.sin(time * 1.3) > 0.85 ? 18 : 0) : st.kind === "fountain" ? 6 : st.kind === "flow" ? 2 : 0;
    for (let k = 0; k < n; k++) {
      if (st.kind === "plinian" || st.kind === "blast") {
        const vTop = st.kind === "plinian" ? 300 : 160;
        bits.current.push({ x: cx + (R() - 0.5) * 10, y: top, vx: (R() - 0.5) * 30, vy: -vTop * (0.6 + R() * 0.5), life: st.kind === "plinian" ? 1.6 + R() : 1 + R() * 0.5, kind: "ash" });
      } else if (st.kind === "fountain") {
        bits.current.push({ x: cx, y: top, vx: (R() - 0.5) * 70, vy: -120 - R() * 60, life: 2, kind: "lava" });
      } else {
        const side = R() < 0.5 ? -1 : 1;
        bits.current.push({ x: cx + side * 10, y: top + 2, vx: side * 22 * (st.shape === "shield" ? 1.6 : 0.5), vy: 0, life: 7, kind: "lava" });
      }
    }
    const colTop = kmY(st.column);
    const keep: Bit[] = [];
    for (const b of bits.current) {
      b.life -= dt;
      if (b.kind === "bubble") {
        b.y += b.vy * dt;
        if (b.y < top) continue;
        D.ring(ctx, b.x, b.y, 2 + (base - b.y) / 120, "rgba(255,240,220,0.7)", 1);
      } else if (b.kind === "ash") {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        // the column spreads into an umbrella at its top
        if (b.y < colTop) {
          b.vy = 0;
          b.vx = (b.vx >= 0 ? 1 : -1) * 70;
        }
        ctx.fillStyle = `rgba(150,140,130,${clamp(b.life, 0, 1) * 0.7})`;
        ctx.beginPath();
        ctx.arc(b.x, b.y, 6 + (top - b.y) / 30, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // lava: fountains arc and fall; flows run down the flank
        if (b.vy !== 0 || b.y < top - 1) {
          b.vy += 220 * dt;
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          const flank = top + ((Math.abs(b.x - cx) - 14) / (half - 14)) * h;
          if (b.y > flank && Math.abs(b.x - cx) > 14) {
            b.y = flank;
            b.vy = 0;
            b.vx = Math.sign(b.x - cx) * 18;
          }
        } else {
          b.x += b.vx * dt;
          b.y = top + ((Math.abs(b.x - cx) - 14) / (half - 14)) * h;
        }
        D.dot(ctx, b.x, b.y, 3, b.life > 3 ? "#ffb347" : "#ff6b35");
      }
      if (b.life > 0 && b.y < base + 40 && Math.abs(b.x - cx) < 300) keep.push(b);
    }
    bits.current = keep.slice(-700);
    D.label(ctx, st.column > 1 ? `${tl("column")} ≈ ${st.column} km` : st.kind === "dome" ? "no column: the lava piles up" : "low fountains, no ash column", cx, 32, { size: 12, bold: true, color: D.COL.text, maxW: 500 });

    // viscosity ladder
    const px = 630;
    D.panel(ctx, px, 14, 256, 420);
    D.label(ctx, "how runny? (viscosity, Pa·s)", px + 128, 34, { size: 11, color: D.COL.muted, maxW: 240 });
    const ly = (l: number) => 410 - ((l + 3) / 14) * 340;
    const ax = px + 118;
    D.wire(ctx, [[ax, ly(-3)], [ax, ly(11)]], D.COL.line, 3);
    for (const [l, name] of [
      [-3, "water"],
      [1, "honey"],
      [2.5, "peanut butter"],
    ] as Array<[number, string]>) {
      D.dot(ctx, ax, ly(l), 4, D.COL.muted);
      D.label(ctx, name, ax - 10, ly(l), { size: 10, align: "right", color: D.COL.muted, maxW: 95 });
    }
    for (let l = -2; l <= 10; l += 4) D.label(ctx, pow10(l), ax + 8, ly(l), { size: 9, align: "left", color: D.COL.muted });
    for (const [l0, l1, name, col] of [
      [1.5, 3.5, "basalt lava", "#ff7a2f"],
      [4, 6.5, "andesite lava", "#e0552b"],
      [7, 9, "rhyolite lava", "#b8432e"],
    ] as Array<[number, number, string, string]>) {
      ctx.fillStyle = col;
      ctx.fillRect(ax + 40, ly(l1), 10, ly(l0) - ly(l1));
      D.label(ctx, name, ax + 56, (ly(l0) + ly(l1)) / 2, { size: 10, align: "left", color: col, maxW: 80 });
    }
    D.wire(ctx, [[px + 14, ly(logEta)], [px + 242, ly(logEta)]], D.COL.accent, 2);
    D.label(ctx, `${tl("this magma")}: ${pow10(logEta)} Pa·s`, px + 16, ly(logEta) - 11, { size: 11, bold: true, align: "left", color: D.COL.accent, maxW: 136 });
  };

  return (
    <>
      <SimCanvas width={900} height={448} draw={draw} label="A volcano erupting: set the magma's silica and gas content and watch lava flows, fountains, blasts or an ash column" />
      <Controls>
        <Slider label="Silica in the magma" min={45} max={75} step={1} value={silica} onChange={setSilica} fmt={(v) => `${v} %`} />
        <Slider label="Dissolved gas" min={0.5} max={6} step={0.5} value={gas} onChange={setGas} fmt={(v) => `${v} %`} />
      </Controls>
      <Readouts>
        <Readout label="Magma" value={silica < 52 ? "basaltic" : silica < 63 ? "andesitic" : silica < 69 ? "dacitic" : "rhyolitic"} />
        <Readout label="Temperature" value={`≈ ${temp} °C`} />
        <Readout label="Viscosity" value={`${pow10(logEta)} Pa·s`} tone="amber" />
        <Readout label="Eruption" value={st.name} tone={st.kind === "plinian" || st.kind === "blast" ? "warn" : "good"} />
        <Readout label="Explosivity index (VEI)" value={st.vei} />
        <Readout label="Like" value={st.example} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.4 — The field key: a chain of yes-or-no questions that sorts a
 * rock in your hand into igneous, sedimentary or metamorphic and gives a
 * likely name. Practise on specimens first, then take it outside.
 * ===================================================================== */

type Kind = "igneous" | "sedimentary" | "metamorphic";

interface Leaf {
  leaf: string;
  kind: Kind;
}
interface Ask {
  q: string;
  yes: Node;
  no: Node;
}
type Node = Leaf | Ask;

const KEY: Node = {
  q: "Is it glassy, or full of gas holes?",
  yes: {
    q: "Is it glassy and shiny, breaking with curved, shell-like edges?",
    yes: { leaf: "obsidian", kind: "igneous" },
    no: {
      q: "Is it so frothy and light that it might float?",
      yes: { leaf: "pumice", kind: "igneous" },
      no: { leaf: "scoria (bubbly basalt)", kind: "igneous" },
    },
  },
  no: {
    q: "Does it fizz in vinegar?",
    yes: {
      q: "Is it a mosaic of sugary, interlocking crystals, without fossils?",
      yes: { leaf: "marble", kind: "metamorphic" },
      no: { leaf: "limestone or chalk", kind: "sedimentary" },
    },
    no: {
      q: "Does it show layers or bands, or split into sheets?",
      yes: {
        q: "Does it glitter with mica, show light and dark bands of crystals, or split into hard, thin sheets that ring when tapped?",
        yes: { leaf: "slate, schist or gneiss", kind: "metamorphic" },
        no: { leaf: "shale, siltstone or layered sandstone", kind: "sedimentary" },
      },
      no: {
        q: "Is it made of grains or pebbles cemented together — gritty to the touch?",
        yes: {
          q: "Are many of the pieces pebbles, bigger than a pea?",
          yes: { leaf: "conglomerate or breccia", kind: "sedimentary" },
          no: { leaf: "sandstone", kind: "sedimentary" },
        },
        no: {
          q: "Can you see interlocking crystals with the naked eye?",
          yes: {
            q: "Are there several minerals of different colours?",
            yes: {
              q: "Is it mostly light: pink, white or grey, with glassy quartz?",
              yes: { leaf: "granite", kind: "igneous" },
              no: { leaf: "gabbro or diorite", kind: "igneous" },
            },
            no: { leaf: "quartzite", kind: "metamorphic" },
          },
          no: {
            q: "Is it soft and earthy — scratched by a coin, smelling of clay when you breathe on it?",
            yes: { leaf: "mudstone", kind: "sedimentary" },
            no: {
              q: "Is it dark grey to black?",
              yes: { leaf: "basalt", kind: "igneous" },
              no: { leaf: "rhyolite or andesite", kind: "igneous" },
            },
          },
        },
      },
    },
  },
};

interface Specimen {
  id: string;
  tex: string;
  seen: string[];
  /** The answers this specimen gives, question by question. */
  answers: Record<string, boolean>;
}

const PRACTICE: Specimen[] = [
  { id: "A", tex: "granite", seen: ["interlocking crystals 3–8 mm", "pink feldspar, glassy grey quartz, black mica", "no fizz, no layers"], answers: { glassy: false, fizz: false, layers: false, grains: false, crystals: true, several: true, light: true } },
  { id: "B", tex: "slate", seen: ["dark grey, splits into thin, flat sheets", "rings when tapped", "no fizz"], answers: { glassy: false, fizz: false, layers: true, fabric: true } },
  { id: "C", tex: "limestone", seen: ["pale grey with bits of shell", "fizzes in vinegar", "scratched by a steel nail"], answers: { glassy: false, fizz: true, sugary: false } },
  { id: "D", tex: "obsidian", seen: ["black and shiny like bottle glass", "breaks with curved, shell-like edges", "no crystals, no holes"], answers: { glassy: true, shiny: true } },
  { id: "E", tex: "sandstone", seen: ["tan, gritty like sandpaper", "grains rub off under a fingernail", "no layers in this piece"], answers: { glassy: false, fizz: false, layers: false, grains: true, pebbles: false } },
  { id: "F", tex: "gneiss", seen: ["light and dark bands of crystals", "the bands are wavy", "no fizz"], answers: { glassy: false, fizz: false, layers: true, fabric: true } },
  { id: "G", tex: "basalt", seen: ["dark grey to black, heavy", "no crystals visible, even with a lens", "no fizz, no layers, hard"], answers: { glassy: false, fizz: false, layers: false, grains: false, crystals: false, earthy: false, dark: true } },
  { id: "H", tex: "marble", seen: ["white, sparkling, sugary crystals", "fizzes in vinegar", "no layers, no fossils"], answers: { glassy: false, fizz: true, sugary: true } },
  { id: "I", tex: "pumice", seen: ["pale grey and very light", "full of tiny gas holes", "floats on water"], answers: { glassy: true, shiny: false, floats: true } },
  { id: "J", tex: "shale", seen: ["soft, grey, splits along thin layers", "smells of clay when you breathe on it", "no fizz, no glitter"], answers: { glassy: false, fizz: false, layers: true, fabric: false } },
  { id: "K", tex: "conglomerate", seen: ["rounded pebbles set in sand", "pebbles up to 3 cm", "no fizz"], answers: { glassy: false, fizz: false, layers: false, grains: true, pebbles: true } },
  { id: "L", tex: "quartzite", seen: ["glassy grains welded tight — not gritty", "scratches glass", "no fizz, all one mineral"], answers: { glassy: false, fizz: false, layers: false, grains: false, crystals: true, several: false } },
  { id: "M", tex: "gabbro", seen: ["interlocking crystals 2–5 mm", "dark green-black and grey minerals", "heavy, no fizz"], answers: { glassy: false, fizz: false, layers: false, grains: false, crystals: true, several: true, light: false } },
];

/** Short ids for the questions, so specimens can say how they answer. */
const QID: Record<string, string> = {
  "Is it glassy, or full of gas holes?": "glassy",
  "Is it glassy and shiny, breaking with curved, shell-like edges?": "shiny",
  "Is it so frothy and light that it might float?": "floats",
  "Does it fizz in vinegar?": "fizz",
  "Is it a mosaic of sugary, interlocking crystals, without fossils?": "sugary",
  "Does it show layers or bands, or split into sheets?": "layers",
  "Does it glitter with mica, show light and dark bands of crystals, or split into hard, thin sheets that ring when tapped?": "fabric",
  "Is it made of grains or pebbles cemented together — gritty to the touch?": "grains",
  "Are many of the pieces pebbles, bigger than a pea?": "pebbles",
  "Can you see interlocking crystals with the naked eye?": "crystals",
  "Are there several minerals of different colours?": "several",
  "Is it mostly light: pink, white or grey, with glassy quartz?": "light",
  "Is it soft and earthy — scratched by a coin, smelling of clay when you breathe on it?": "earthy",
  "Is it dark grey to black?": "dark",
};

function walk(answers: boolean[]): Node {
  let n: Node = KEY;
  for (const a of answers) {
    if ("leaf" in n) break;
    n = a ? n.yes : n.no;
  }
  return n;
}

function expectedLeaf(s: Specimen): Leaf {
  let n: Node = KEY;
  while (!("leaf" in n)) n = s.answers[QID[n.q]] ? n.yes : n.no;
  return n;
}

const KIND_COL: Record<Kind, string> = { igneous: "#f26d6d", sedimentary: "#f6b26b", metamorphic: "#c792ea" };

export function FieldKeyLab() {
  const tl = useTl();
  const [spec, setSpec] = useState("A");
  const [answers, setAnswers] = useState<boolean[]>([]);
  const node = walk(answers);
  const sp = PRACTICE.find((p) => p.id === spec) ?? null;

  const draw = (ctx: CanvasRenderingContext2D) => {
    // the specimen
    D.panel(ctx, 14, 14, 300, 420);
    if (sp) {
      D.label(ctx, `${tl("specimen")} ${sp.id}`, 164, 36, { size: 14, bold: true, color: D.COL.accent });
      drawTexture(ctx, 74, 56, 180, sp.tex);
      D.label(ctx, "what you notice", 164, 262, { size: 10, color: D.COL.muted });
      let y = 284;
      for (const line of sp.seen) y = D.wrapText(ctx, `• ${tl(line)}`, 30, y, 270, 16, { size: 12 }) + 6;
    } else {
      D.label(ctx, "your own rock", 164, 36, { size: 14, bold: true, color: D.COL.accent });
      D.wrapText(ctx, "Hold it in good light, use a hand lens if you have one, and keep a steel nail, a copper coin and a little vinegar beside you. Look at a freshly broken surface: weathered skins hide the real colour.", 30, 70, 268, 18, { size: 12 });
    }

    // the trail of questions
    D.panel(ctx, 330, 14, 556, 420);
    let n: Node = KEY;
    let y = 40;
    answers.forEach((a) => {
      if ("leaf" in n) return;
      y = D.wrapText(ctx, n.q, 350, y, 430, 15, { size: 11, color: D.COL.muted });
      D.label(ctx, a ? "yes" : "no", 860, y - 15, { size: 11, bold: true, color: a ? D.COL.good : D.COL.bad, align: "right" });
      y += 6;
      n = a ? n.yes : n.no;
    });
    if (!("leaf" in node)) {
      D.label(ctx, `${tl("question")} ${answers.length + 1}`, 350, y + 10, { size: 10, color: D.COL.accent, align: "left" });
      D.wrapText(ctx, node.q, 350, y + 32, 516, 22, { size: 17, bold: true, color: D.COL.text });
    } else {
      const col = KIND_COL[node.kind];
      ctx.fillStyle = "#101825";
      ctx.strokeStyle = col;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(350, y + 6, 516, 110, 10);
      ctx.fill();
      ctx.stroke();
      D.label(ctx, "the key says", 608, y + 24, { size: 10, color: D.COL.muted });
      D.label(ctx, node.leaf, 608, y + 52, { size: 20, bold: true, color: col, maxW: 490 });
      D.label(ctx, node.kind, 608, y + 82, { size: 14, color: col });
      if (sp) {
        const exp = expectedLeaf(sp);
        const ok = exp.leaf === node.leaf;
        D.label(ctx, ok ? "✓ that matches the specimen" : `✗ ${tl("this specimen is")} ${tl(exp.leaf)} — ${tl("go back and look again")}`, 608, y + 140, { size: 13, bold: true, color: ok ? D.COL.good : D.COL.bad, maxW: 510 });
      }
    }
  };

  return (
    <>
      <SimCanvas width={900} height={448} draw={draw} label="A dichotomous field key: answer yes or no about a rock and the key names its type" />
      <Controls>
        <Select
          label="Rock"
          options={[...PRACTICE.map((p) => ({ value: p.id, label: `${tl("practice specimen")} ${p.id}` })), { value: "own", label: "my own rock" }]}
          value={spec}
          onChange={(v) => {
            setSpec(v);
            setAnswers([]);
          }}
        />
        <div className="ctl-row">
          <button type="button" className="btn small" disabled={"leaf" in node} onClick={() => setAnswers((a) => [...a, true])}>
            {tl("Yes")}
          </button>{" "}
          <button type="button" className="btn small" disabled={"leaf" in node} onClick={() => setAnswers((a) => [...a, false])}>
            {tl("No")}
          </button>{" "}
          <button type="button" className="btn small secondary" disabled={answers.length === 0} onClick={() => setAnswers((a) => a.slice(0, -1))}>
            {tl("← Back one step")}
          </button>{" "}
          <button type="button" className="btn small secondary" onClick={() => setAnswers([])}>
            {tl("↺ Start over")}
          </button>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Questions answered" value={String(answers.length)} />
        <Readout label="Result" value={"leaf" in node ? `${tl(node.leaf)} (${tl(node.kind)})` : "—"} tone={"leaf" in node ? "good" : undefined} />
      </Readouts>
    </>
  );
}

"use client";

import { useRef, useState } from "react";
import SimCanvas from "@/shared/SimCanvas";
import { Controls, PickSlider, Readout, Readouts, Segmented, Slider, useTl } from "@/orbit/components/controls";
import { clamp, fmtInt, fmtSig } from "@/orbit/lib/sim/helpers";
import * as D from "@/orbit/lib/sim/draw";

function solveKepler(M: number, e: number): number {
  let E = e < 0.8 ? M : Math.PI;
  for (let i = 0; i < 40; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
  return E;
}

/* =====================================================================
 * Lab 2.1 — Equal areas, equal times: an ellipse with the Sun at a focus,
 * wedges swept in equal slices of time, and every planet on the P² = a³
 * line in a log–log chart.
 * ===================================================================== */

const KEPLER_PRESETS = [
  { value: "mercury", label: "Mercury", a: 0.387, e: 0.206 },
  { value: "earth", label: "Earth", a: 1, e: 0.017 },
  { value: "mars", label: "Mars", a: 1.524, e: 0.093 },
  { value: "halley", label: "Halley", a: 17.8, e: 0.967 },
];

const PLANET_AP: Array<[string, number]> = [
  ["Mercury", 0.387],
  ["Venus", 0.723],
  ["Earth", 1],
  ["Mars", 1.524],
  ["Jupiter", 5.203],
  ["Saturn", 9.537],
  ["Uranus", 19.19],
  ["Neptune", 30.07],
];

const WEDGE_COLS = ["rgba(232,121,249,0.22)", "rgba(76,201,240,0.18)"];

export function KeplerLab() {
  const tl = useTl();
  const [a, setA] = useState(1.524);
  const [e, setE] = useState(0.4);
  const [wedges, setWedges] = useState("12");
  const [playing, setPlaying] = useState(true);
  const meanAnom = useRef(0);

  const P = a ** 1.5;
  const rp = a * (1 - e);
  const ra = a * (1 + e);
  const vp = 29.78 * Math.sqrt(2 / rp - 1 / a);
  const va = 29.78 * Math.sqrt(2 / ra - 1 / a);
  const N = Number(wedges);

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    if (playing) meanAnom.current = (meanAnom.current + (dt * 2 * Math.PI) / 12) % (2 * Math.PI);
    const M = meanAnom.current;

    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);

    /* ---- the orbit ---- */
    const sq = Math.sqrt(1 - e * e);
    const A = Math.min(255, 160 / sq);
    const B = A * sq;
    const cx = 285 - A * e * 0.5;
    const cy = 205;
    const fx = cx + A * e; // the Sun, at the focus on the perihelion side
    const at = (EE: number): [number, number] => [cx + A * Math.cos(EE), cy - B * Math.sin(EE)];

    // all wedges, faint, alternating colours
    for (let k = 0; k < N; k++) {
      const m0 = (k / N) * 2 * Math.PI;
      const m1 = ((k + 1) / N) * 2 * Math.PI;
      const pts: Array<[number, number]> = [[fx, cy]];
      for (let j = 0; j <= 24; j++) pts.push(at(solveKepler(m0 + ((m1 - m0) * j) / 24, e)));
      D.poly(ctx, pts, WEDGE_COLS[k % 2]);
    }
    // the wedge being swept now, bright
    const k = Math.floor((M / (2 * Math.PI)) * N);
    const m0 = (k / N) * 2 * Math.PI;
    const now: Array<[number, number]> = [[fx, cy]];
    for (let j = 0; j <= 24; j++) now.push(at(solveKepler(m0 + ((M - m0) * j) / 24, e)));
    D.poly(ctx, now, k % 2 ? "rgba(76,201,240,0.5)" : "rgba(232,121,249,0.55)");

    // the ellipse
    ctx.strokeStyle = "rgba(221,230,240,0.55)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cx, cy, A, B, 0, 0, Math.PI * 2);
    ctx.stroke();
    D.dashed(ctx, [[cx - A, cy], [cx + A, cy]], "rgba(143,160,179,0.35)", 1);

    // A stretched orbit runs off the left edge. A label whose point is still on
    // the canvas stays whole (left-aligned at the edge instead of centred on the
    // point); one whose point has left the canvas is not drawn.
    const edgeLabel = (text: string, x: number, y: number, size: number, color: string) => {
      if (x < 0) return;
      if (x < 48) D.label(ctx, text, Math.max(4, x - 20), y, { size, color, align: "left" });
      else D.label(ctx, text, x, y, { size, color });
    };

    // Sun, empty focus, perihelion and aphelion
    D.glow(ctx, fx, cy, 26, D.COL.sun, 0.7);
    D.dot(ctx, fx, cy, 8, D.COL.sun);
    if (e > 0.02) {
      const ex = cx - A * e;
      D.wire(ctx, [[ex - 4, cy - 4], [ex + 4, cy + 4]], D.COL.muted, 1.5);
      D.wire(ctx, [[ex - 4, cy + 4], [ex + 4, cy - 4]], D.COL.muted, 1.5);
      edgeLabel("empty focus", ex, cy + 16, 9, D.COL.muted);
    }
    D.label(ctx, "perihelion", cx + A, cy + 18, { size: 10, color: D.COL.amber });
    edgeLabel("aphelion", cx - A, cy + 18, 10, D.COL.sky);

    // the planet and its velocity arrow
    const E = solveKepler(M, e);
    const [px, py] = at(E);
    const r = a * (1 - e * Math.cos(E));
    const v = 29.78 * Math.sqrt(2 / r - 1 / a);
    const tx = -A * Math.sin(E);
    const ty = -B * Math.cos(E);
    const tlen = Math.hypot(tx, ty) || 1;
    const alen = 18 + 50 * (v / vp);
    D.arrow(ctx, px, py, px + (tx / tlen) * alen, py + (ty / tlen) * alen, D.COL.good, 2, 7);
    D.dot(ctx, px, py, 7, D.COL.earth);
    D.ring(ctx, px, py, 10, D.COL.accent, 1.5);
    D.label(ctx, "every wedge takes the same time to sweep", 16, 16, { size: 11, color: D.COL.muted, align: "left", maxW: 520 });
    D.meter(ctx, 16, 388, 170, "speed now", `${fmtSig(v, 3)} km/s`, D.COL.good);
    D.meter(ctx, 196, 388, 170, "distance now", `${fmtSig(r, 3)} ${tl("AU")}`, D.COL.accent);

    /* ---- P² = a³ on log–log axes ---- */
    const gx = 600;
    const gy = 40;
    const gw = 270;
    const gh = 330;
    D.panel(ctx, 575, 10, 315, 420);
    D.label(ctx, "P² = a³: every planet on one line", 732, 26, { size: 11, color: D.COL.muted, maxW: 300 });
    const lx = (au: number) => gx + ((Math.log10(au) + 0.7) / (Math.log10(50) + 0.7)) * gw;
    const ly = (yr: number) => gy + gh - ((Math.log10(yr) + 1.1) / (Math.log10(400) + 1.1)) * gh;
    D.axes(ctx, gx, gy, gw, gh);
    for (const au of [0.3, 1, 3, 10, 30]) D.label(ctx, `${au}`, lx(au), gy + gh + 10, { size: 9, color: D.COL.muted, mono: true });
    for (const yr of [0.1, 1, 10, 100]) D.label(ctx, `${yr}`, gx - 6, ly(yr), { size: 9, color: D.COL.muted, align: "right", mono: true });
    D.label(ctx, "a (AU) →", gx + gw, gy + gh + 22, { size: 9, color: D.COL.muted, align: "right" });
    D.label(ctx, "P (years) ↑", gx + 4, gy + 6, { size: 9, color: D.COL.muted, align: "left" });
    D.wire(ctx, [[lx(0.2), ly(0.2 ** 1.5)], [lx(50), ly(50 ** 1.5)]], "rgba(246,178,107,0.6)", 1.5);
    PLANET_AP.forEach(([nm, au], i) => {
      D.dot(ctx, lx(au), ly(au ** 1.5), 3.5, D.COL.text);
      D.label(ctx, nm, lx(au) + (i % 2 ? -6 : 6), ly(au ** 1.5) + (i % 2 ? 0 : 1), { size: 9, color: D.COL.muted, align: i % 2 ? "right" : "left" });
    });
    D.glow(ctx, lx(a), ly(P), 12, D.COL.accent, 0.8);
    D.dot(ctx, lx(a), ly(P), 5, D.COL.accent);
  };

  return (
    <>
      <SimCanvas width={900} height={440} draw={draw} label="A planet on an elliptical orbit sweeping out equal areas in equal times, and a log–log chart of period against distance for the planets" />
      <Controls>
        <Segmented
          label="Preset"
          options={KEPLER_PRESETS.map((p) => ({ value: p.value, label: p.label }))}
          value={KEPLER_PRESETS.find((p) => Math.abs(p.a - a) < 0.001 && Math.abs(p.e - e) < 0.0005)?.value ?? ""}
          onChange={(v) => {
            const p = KEPLER_PRESETS.find((k) => k.value === v);
            if (p) {
              setA(p.a);
              setE(p.e);
            }
          }}
        />
        <Slider label="Eccentricity" min={0} max={0.97} step={0.001} value={e} onChange={setE} fmt={(v) => v.toFixed(3)} />
        <Slider label="Semi-major axis" min={Math.log(0.2)} max={Math.log(50)} step={0.005} value={Math.log(a)} onChange={(v) => setA(Math.round(Math.exp(v) * 1000) / 1000)} fmt={() => `${fmtSig(a, 3)} ${tl("AU")}`} />
        <Segmented
          label="Wedges per orbit"
          options={[
            { value: "8", label: "8" },
            { value: "12", label: "12" },
            { value: "16", label: "16" },
          ]}
          value={wedges}
          onChange={setWedges}
        />
        <div className="ctl-row">
          <label>{tl("Motion")}</label>
          <div className="seg">
            <button type="button" className={`seg-btn${playing ? " active" : ""}`} onClick={() => setPlaying(!playing)}>
              {tl(playing ? "⏸ Pause" : "▶ Play")}
            </button>
          </div>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Orbital period" value={`${fmtSig(P, 3)} ${tl("years")}`} tone="amber" />
        <Readout label="Perihelion" value={`${fmtSig(rp, 3)} ${tl("AU")}`} />
        <Readout label="Aphelion" value={`${fmtSig(ra, 3)} ${tl("AU")}`} />
        <Readout label="Speed at perihelion" value={`${fmtSig(vp, 3)} km/s`} tone="good" />
        <Readout label="Speed at aphelion" value={`${fmtSig(va, 3)} km/s`} />
        <Readout label="Speed ratio, perihelion to aphelion" value={fmtSig(vp / va, 3)} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 2.2 — Newton's mountain: horizontal launches from a chosen altitude
 * under Earth's real GM. Fall, orbit or escape; up to five tracks kept.
 * ===================================================================== */

const GM = 3.986e14;
const RE = 6.371e6;
const HEIGHTS = [400, 2000, 20200, 35786]; // km
const HEIGHT_NAMES: Record<number, string> = {
  400: "ISS height",
  2000: "edge of low orbit",
  20200: "GPS height",
  35786: "geostationary height",
};
const TRACK_COLS = ["#e879f9", "#4cc9f0", "#f6b26b", "#47c26b", "#c792ea"];

interface Shot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  t: number;
  angle: number;
  pts: Array<[number, number]>;
  state: "flying" | "landed" | "orbiting" | "escaped";
  col: string;
}

export function CannonLab() {
  const tl = useTl();
  const [hIdx, setHIdx] = useState(0);
  const [v, setV] = useState(6);
  const shots = useRef<Shot[]>([]);
  const [count, setCount] = useState(0);

  const h = HEIGHTS[hIdx] * 1000;
  const r0 = RE + h;
  const vc = Math.sqrt(GM / r0) / 1000;
  const ve = Math.sqrt((2 * GM) / r0) / 1000;
  const vms = v * 1000;
  const energy = (vms * vms) / 2 - GM / r0;
  const semi = energy < 0 ? -GM / (2 * energy) : Infinity;
  const other = 2 * semi - r0; // the far (or near) point of the ellipse
  let outcome: string;
  let tone: "good" | "warn" | "amber" | undefined;
  if (energy >= 0) {
    outcome = "escapes — never comes back";
    tone = "amber";
  } else if (Math.min(other, r0) < RE) {
    outcome = "falls back to Earth";
    tone = "warn";
  } else if (Math.abs(v - vc) < 0.03) {
    outcome = "circular orbit";
    tone = "good";
  } else {
    outcome = "elliptical orbit";
    tone = "good";
  }
  const period = energy < 0 ? 2 * Math.PI * Math.sqrt(semi ** 3 / GM) : NaN;

  // view: Earth and the launch radius comfortably inside
  const viewR = 2.4 * r0;
  const warp = (2 * Math.PI * Math.sqrt(r0 ** 3 / GM)) / 5; // a circular orbit takes ~5 s

  const fire = () => {
    const list = shots.current.filter((s) => s.state !== "flying");
    for (const s of shots.current) if (s.state === "flying") list.push({ ...s, state: "landed" });
    const used = new Set(list.map((s) => s.col));
    const col = TRACK_COLS.find((c) => !used.has(c)) ?? TRACK_COLS[0];
    list.push({ x: 0, y: r0, vx: vms, vy: 0, t: 0, angle: 0, pts: [[0, r0]], state: "flying", col });
    shots.current = list.slice(-5);
    setCount(count + 1);
  };

  const draw = (ctx: CanvasRenderingContext2D, dt: number) => {
    const W = 620;
    const cx = 310;
    const cy = 225;
    const sc = 205 / viewR;
    const P2 = (x: number, y: number): [number, number] => [cx + x * sc, cy - y * sc];

    // integrate the flying shots
    for (const s of shots.current) {
      if (s.state === "landed" || s.state === "escaped") continue;
      const total = Math.min(dt, 0.05) * warp;
      const n = 400;
      const step = total / n;
      for (let i = 0; i < n; i++) {
        const rr = Math.hypot(s.x, s.y);
        const ax = (-GM * s.x) / rr ** 3;
        const ay = (-GM * s.y) / rr ** 3;
        s.vx += ax * step * 0.5;
        s.vy += ay * step * 0.5;
        const a0 = Math.atan2(s.y, s.x);
        s.x += s.vx * step;
        s.y += s.vy * step;
        const r2 = Math.hypot(s.x, s.y);
        s.vx += ((-GM * s.x) / r2 ** 3) * step * 0.5;
        s.vy += ((-GM * s.y) / r2 ** 3) * step * 0.5;
        let da = Math.atan2(s.y, s.x) - a0;
        if (da > Math.PI) da -= 2 * Math.PI;
        if (da < -Math.PI) da += 2 * Math.PI;
        s.angle += da;
        s.t += step;
        if (r2 < RE) {
          s.state = "landed";
          const k = RE / r2;
          s.x *= k;
          s.y *= k;
          break;
        }
        if (r2 > 8 * viewR) {
          s.state = "escaped";
          break;
        }
        if (s.state === "flying" && Math.abs(s.angle) >= 2 * Math.PI) s.state = "orbiting";
      }
      if (s.state === "flying" || s.state === "landed") {
        const last = s.pts[s.pts.length - 1];
        const [lx, ly] = P2(last[0], last[1]);
        const [nx, ny] = P2(s.x, s.y);
        if (Math.hypot(nx - lx, ny - ly) > 1.5 || s.state === "landed") s.pts.push([s.x, s.y]);
      }
    }

    ctx.fillStyle = D.COL.space;
    ctx.fillRect(0, 0, 900, 440);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, 440);
    ctx.clip();

    // Earth, the circular-orbit guide and the mountain
    D.glow(ctx, cx, cy, RE * sc * 1.12, "#4c8fe0", 0.35);
    D.dot(ctx, cx, cy, RE * sc, D.COL.earth);
    ctx.save();
    ctx.setLineDash([4, 6]);
    D.ring(ctx, cx, cy, r0 * sc, "rgba(71,194,107,0.35)", 1);
    ctx.restore();
    const mw = Math.max(10, RE * sc * 0.14);
    D.poly(ctx, [[cx - mw, cy - RE * sc + 3], [cx, cy - r0 * sc], [cx + mw, cy - RE * sc + 3]], "#6b5a46", "#8a7660", 1);
    D.wire(ctx, [[cx, cy - r0 * sc], [cx + 14, cy - r0 * sc]], D.COL.text, 4);

    // tracks
    for (const s of shots.current) {
      const pts = s.pts.map(([x, y]) => P2(x, y));
      if (s.state === "flying") pts.push(P2(s.x, s.y));
      D.wire(ctx, pts, s.col, 2);
      if (s.state !== "landed" && s.state !== "escaped") {
        const [bx, by] = P2(s.x, s.y);
        D.dot(ctx, bx, by, 5, s.col);
      }
      if (s.state === "landed") {
        const [bx, by] = P2(s.x, s.y);
        D.ring(ctx, bx, by, 6, s.col, 2);
      }
    }
    D.label(ctx, "circular-orbit height", cx + r0 * sc * 0.72 + 6, cy + r0 * sc * 0.72 + 6, { size: 9, color: D.COL.good, align: "left" });
    D.label(ctx, "no air · Earth's real mass and radius · mountain not to scale", 12, 430, { size: 10, color: D.COL.muted, align: "left", maxW: 600 });
    ctx.restore();

    /* ---- right panel ---- */
    D.panel(ctx, 630, 10, 260, 420);
    D.label(ctx, tl(HEIGHT_NAMES[HEIGHTS[hIdx]]), 760, 30, { size: 12, bold: true, color: D.COL.accent, maxW: 240 });
    D.meter(ctx, 645, 50, 230, "launch altitude", `${fmtInt(h / 1000)} km`, D.COL.accent);
    D.barGauge(ctx, 645, 112, 230, 22, v / 14, D.COL.accent, `${v.toFixed(2)} km/s`);
    D.label(ctx, "your speed", 760, 102, { size: 10, color: D.COL.muted });
    // speed scale with the two thresholds
    const mark = (val: number, col: string, txt: string, dy: number) => {
      const x = 645 + 1.5 + (227 * clamp(val, 0, 14)) / 14;
      D.wire(ctx, [[x, 108], [x, 138]], col, 2);
      D.label(ctx, txt, clamp(x, 690, 830), 146 + dy, { size: 9, color: col });
    };
    mark(vc, D.COL.good, `${tl("circular")} ${vc.toFixed(2)}`, 0);
    mark(ve, D.COL.amber, `${tl("escape")} ${ve.toFixed(2)}`, 13);
    const flying = shots.current.length ? shots.current[shots.current.length - 1] : undefined;
    if (flying) {
      const alt = (Math.hypot(flying.x, flying.y) - RE) / 1000;
      const sp = Math.hypot(flying.vx, flying.vy) / 1000;
      D.meter(ctx, 645, 190, 230, "altitude of the latest shot", `${fmtInt(alt)} km`, flying.col);
      D.meter(ctx, 645, 240, 230, "its speed", `${sp.toFixed(2)} km/s`, flying.col);
      D.meter(ctx, 645, 290, 230, "time since launch", `${fmtSig(flying.t / 60, 3)} min`, flying.col);
    } else {
      D.wrapText(ctx, "Set a speed and fire. Each shot keeps its track.", 650, 210, 220, 17, { size: 12, color: D.COL.muted });
    }
    D.wrapText(ctx, "Below circular speed the launch point is the highest point of the path; above it, the lowest.", 650, 352, 220, 15, { size: 10, color: D.COL.muted });
  };

  return (
    <>
      <SimCanvas width={900} height={440} draw={draw} label="Earth with an impossibly tall mountain firing cannonballs horizontally: slow shots fall back, faster ones orbit, the fastest escape" />
      <Controls>
        <PickSlider label="Launch altitude" values={HEIGHTS} index={hIdx} onChange={setHIdx} fmt={(km) => `${fmtInt(km)} km · ${tl(HEIGHT_NAMES[km])}`} />
        <Slider label="Launch speed" min={0} max={14} step={0.05} value={v} onChange={setV} fmt={(x) => `${x.toFixed(2)} km/s`} />
        <div className="ctl-row">
          <label>{tl("Cannon")}</label>
          <div className="seg">
            <button type="button" className="seg-btn active" onClick={fire}>
              {tl("▶ Fire")}
            </button>
            <button
              type="button"
              className="seg-btn"
              onClick={() => {
                shots.current = [];
                setCount(0);
              }}
            >
              {tl("↺ Clear tracks")}
            </button>
          </div>
        </div>
      </Controls>
      <Readouts>
        <Readout label="Circular speed here" value={`${vc.toFixed(2)} km/s`} tone="good" />
        <Readout label="Escape speed here" value={`${ve.toFixed(2)} km/s`} tone="amber" />
        <Readout label="This speed gives" value={outcome} tone={tone} />
        <Readout label="Orbital period" value={Number.isFinite(period) && outcome !== "falls back to Earth" ? `${fmtSig(period / 3600, 3)} h` : "—"} />
        <Readout label="Shots fired" value={String(count)} />
      </Readouts>
    </>
  );
}

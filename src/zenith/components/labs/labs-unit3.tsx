"use client";

import { useRef, useState } from "react";
import { hitRadius } from "@/shared/SimCanvas";
import { Actions, Controls, PickSlider, Readout, Readouts, Segmented, Slider, useTl } from "@/zenith/components/controls";
import { LabCanvas, SeedBar, SeedReadout, backdrop, divider, panelTitle, useClock, useSeed, type Region } from "@/zenith/components/labs/common";
import { focusRing, useCanvasKeys } from "@/zenith/components/labs/keys";
import { RAD, fmtDate, sunDeclination, transitAltitude } from "@/zenith/lib/sim/astro";
import { rng } from "@/zenith/lib/sim/rng";
import { clamp, fmtNum, fmtSig } from "@/zenith/lib/sim/helpers";
import { tl as ctl } from "@/zenith/lib/labStrings";
import * as D from "@/zenith/lib/sim/draw";
import * as P from "@/zenith/lib/sim/plot";

type Ctx = CanvasRenderingContext2D;

/* =====================================================================
 * Lab 3.1 — Steering a coelostat. The Sun moves 15° an hour; a flat
 * mirror that turns about the polar axis sends its light in a fixed
 * direction only if it turns at half that rate, because a reflected beam
 * swings by twice the angle the mirror turns.
 * ===================================================================== */

type Drive = "off" | "half" | "full";
const DRIVE_RATE: Record<Drive, number> = { off: 0, half: 7.5, full: 15 };
/** The Sun's disc is about 0.53° across. */
const SUN_DIAMETER = 0.53;
const CO_SCENE =
  "A coelostat in outline: sunlight falls on a flat mirror that can be turned, is sent on to a second, fixed mirror and down onto a table; beside it the white disc of the Sun on the table, with invented sunspots, drifting off as the Sun moves";
const CO_KEYS = "Left and right arrows turn the mirror by a fiftieth of a degree, with Shift by a fifth of a degree";

export function CoelostatLab() {
  const t = useTl();
  const [drive, setDrive] = useState<Drive>("half");
  const [running, setRunning] = useState(false);
  const [mirror, setMirror] = useState(0);
  const [minutes, setMinutes] = useClock(running, 1, 60);
  const drag = useRef({ x: 0, m: 0 });
  // pointing error of the beam in degrees: twice the mirror's angle, minus what the Sun has moved
  const error = 2 * mirror + ((2 * DRIVE_RATE[drive] - 15) / 60) * minutes;
  const offDiam = error / SUN_DIAMETER;
  const state = Math.abs(offDiam) < 0.1 ? "centred" : Math.abs(offDiam) < 2 ? "off centre" : "off the table";
  const turn = (d: number) => setMirror((m) => clamp(Math.round((m + d) * 100) / 100, -8, 8));
  const keys = useCanvasKeys(CO_SCENE, CO_KEYS, (key, shift) => {
    if (key === "arrowleft") turn(shift ? -0.2 : -0.02);
    else if (key === "arrowright") turn(shift ? 0.2 : 0.02);
    else return false;
    return true;
  });
  // the knob that turns the first mirror
  const KNOB: [number, number] = [118, 356];

  const draw = (ctx: Ctx, _dt: number, _t: number, view: { scale: number }) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "our model of a coelostat (angles enlarged eight times)");
    const m1: [number, number] = [150, 290];
    const m2: [number, number] = [340, 110];
    // the direction to the second mirror, and the Sun's direction, which moves
    const toM2 = Math.atan2(m2[1] - m1[1], m2[0] - m1[0]);
    const sunMoved = (15 / 60) * minutes * 8 * RAD;
    const sunDir = -2.05 + sunMoved; // from the mirror towards the Sun
    const normal0 = (toM2 + -2.05) / 2;
    const normal = normal0 + (mirror + (DRIVE_RATE[drive] / 60) * minutes) * 8 * RAD;
    const out = 2 * normal - sunDir;
    D.wire(ctx, [[m1[0] + Math.cos(sunDir) * 210, m1[1] + Math.sin(sunDir) * 210], m1], D.COL.sun, 3);
    D.glow(ctx, m1[0] + Math.cos(sunDir) * 210, m1[1] + Math.sin(sunDir) * 210, 30, D.COL.sun, 0.6);
    D.disc(ctx, m1[0] + Math.cos(sunDir) * 210, m1[1] + Math.sin(sunDir) * 210, 10, D.COL.sun);
    const len = Math.hypot(m2[0] - m1[0], m2[1] - m1[1]);
    const end: [number, number] = [m1[0] + Math.cos(out) * len, m1[1] + Math.sin(out) * len];
    D.wire(ctx, [m1, end], D.COL.sun, 3);
    const onSecond = Math.hypot(end[0] - m2[0], end[1] - m2[1]) < 30;
    if (onSecond) D.wire(ctx, [end, [end[0], 372]], D.COL.sun, 3);
    // mirrors
    const tx = Math.cos(normal + Math.PI / 2) * 34;
    const ty = Math.sin(normal + Math.PI / 2) * 34;
    D.wire(ctx, [[m1[0] - tx, m1[1] - ty], [m1[0] + tx, m1[1] + ty]], D.COL.sky, 6);
    D.wire(ctx, [[m2[0] - 30, m2[1] - 12], [m2[0] + 30, m2[1] + 12]], D.COL.sky, 6);
    D.label(ctx, "first mirror: turns", m1[0] + 78, m1[1] + 34, { size: 12, color: D.COL.sky, maxW: 150 });
    D.label(ctx, "second mirror: fixed", m2[0] - 6, m2[1] - 30, { size: 12, color: D.COL.sky, maxW: 170 });
    D.wire(ctx, [[280, 376], [400, 376]], D.COL.text, 4);
    D.label(ctx, "table", 340, 394, { size: 12, color: D.COL.muted });
    // the knob
    D.wire(ctx, [m1, KNOB], D.alpha(D.COL.muted, 0.7), 1.5);
    D.disc(ctx, KNOB[0] + clamp(mirror, -8, 8) * 4, KNOB[1], 13, D.COL.accent);
    D.label(ctx, "◀ ▶", KNOB[0] + clamp(mirror, -8, 8) * 4, KNOB[1] + 1, { size: 11.5, color: "#0b1020", bold: true });
    D.label(ctx, "drag the knob to turn the mirror", 150, 396, { size: 12, color: D.COL.muted, maxW: 240 });
    if (keys.focused) focusRing(ctx, KNOB[0] + clamp(mirror, -8, 8) * 4, KNOB[1], 17, view.scale);

    panelTitle(ctx, "the Sun's picture on the table", true);
    const cx = 675;
    const cy = 232;
    const R = 160;
    D.disc(ctx, cx, cy, R, "#1b1e24");
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.clip();
    const sx = cx + offDiam * 130;
    const g = ctx.createRadialGradient(sx, cy, 0, sx, cy, 65);
    g.addColorStop(0, "#fffdf2");
    g.addColorStop(0.8, "#fdf0c8");
    g.addColorStop(1, "#e9c98a");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(sx, cy, 65, 0, Math.PI * 2);
    ctx.fill();
    for (const [dx, dy, r] of [[-22, -14, 5], [-14, -10, 3], [18, 12, 4], [30, 20, 2.5]] as const) D.disc(ctx, sx + dx, cy + dy, r, "#4a3a2a");
    ctx.restore();
    D.circle(ctx, cx, cy, R, D.COL.line, 2);
    D.wire(ctx, [[cx - 10, cy], [cx + 10, cy]], D.alpha(D.COL.muted, 0.7), 1);
    D.wire(ctx, [[cx, cy - 10], [cx, cy + 10]], D.alpha(D.COL.muted, 0.7), 1);
    D.label(ctx, state, cx, 408, { size: 13, bold: true, color: state === "centred" ? D.COL.good : D.COL.amber, maxW: 300 });
  };

  return (
    <>
      <div {...keys.wrap}>
        <LabCanvas
          draw={draw}
          label={CO_SCENE}
          drag={{
            grab: (p) => {
              const hit = Math.hypot(p.x - (KNOB[0] + mirror * 4), p.y - KNOB[1]) < hitRadius(p, 18);
              if (hit) drag.current = { x: p.x, m: mirror };
              return hit;
            },
            move: (p) => setMirror(clamp(Math.round((drag.current.m + (p.x - drag.current.x) / 40) * 100) / 100, -8, 8)),
          }}
        />
      </div>
      <Controls>
        <Segmented
          label="Clock drive of the mirror"
          options={[
            { value: "off", label: "off" },
            { value: "half", label: "7.5° an hour" },
            { value: "full", label: "15° an hour" },
          ]}
          value={drive}
          onChange={setDrive}
        />
        <Slider label="Turn the mirror by hand" min={-8} max={8} step={0.01} value={mirror} onChange={setMirror} fmt={(v) => `${fmtNum(v, 2)}°`} />
        <Actions
          label="Fine steps"
          actions={[
            { label: "◀ 0.02°", onClick: () => turn(-0.02) },
            { label: "0.02° ▶", onClick: () => turn(0.02) },
          ]}
        />
        <Slider label="Time since the start" min={0} max={60} step={0.5} value={Math.round(minutes * 2) / 2} onChange={setMinutes} fmt={(v) => `${fmtNum(v, 1)} min`} />
        <Actions
          actions={[
            { label: running ? "Pause" : "Let time run", onClick: () => setRunning(!running), active: running },
            { label: "↺ Reset", onClick: () => { setRunning(false); setMinutes(0); setMirror(0); } },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Sun has moved across the sky by" value={`${fmtNum(0.25 * minutes, 2)}°`} />
        <Readout label="Mirror has turned by" value={`${fmtNum(mirror + (DRIVE_RATE[drive] / 60) * minutes, 2)}°`} />
        <Readout label="Beam points wrong by" value={`${fmtNum(error, 2)}°`} tone={Math.abs(error) < 0.06 ? "good" : "amber"} />
        <Readout label="Picture is off centre by" value={`${fmtNum(Math.abs(offDiam), 1)} ${t("Sun diameters")}`} />
        <Readout label="Picture on the table" value={state} tone={state === "centred" ? "good" : "amber"} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.1b — A sunspot record. Invented spots ride round the Sun at the
 * rate that fits their latitude (the Sun turns faster at its equator);
 * two marked days give the rotation rate.
 * ===================================================================== */

/** Degrees per day against the stars at heliographic latitude `lat`: a standard fit to sunspot and Doppler measurements. */
const solarRate = (lat: number) => 14.71 - 2.4 * Math.sin(lat * RAD) ** 2 - 1.79 * Math.sin(lat * RAD) ** 4;
/** The Earth moves on by this much a day, so from here the Sun seems to turn that much slower. */
const EARTH_RATE = 0.9856;
const SPOTS: Array<{ name: string; lat: number; lon0: number; size: number }> = [
  { name: "A", lat: 8, lon0: -78, size: 7 },
  { name: "B", lat: -22, lon0: -60, size: 5 },
  { name: "C", lat: 34, lon0: -82, size: 4 },
];

export function SunspotLab() {
  const t = useTl();
  const [day, setDay] = useState(2);
  const [which, setWhich] = useState("A");
  const [mark, setMark] = useState<{ day: number; lon: number; spot: string } | null>(null);
  const spot = SPOTS.find((s) => s.name === which) ?? SPOTS[0];
  const lonOf = (s: (typeof SPOTS)[number], d: number) => s.lon0 + (solarRate(s.lat) - EARTH_RATE) * d;
  const lon = lonOf(spot, day);
  const visible = Math.abs(lon) < 90;
  const measured = mark && mark.spot === which && day !== mark.day ? (lon - mark.lon) / (day - mark.day) : null;

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "the Sun's disc, day by day (invented spots)");
    const cx = 225;
    const cy = 236;
    const R = 160;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
    g.addColorStop(0, "#fffdf2");
    g.addColorStop(0.75, "#fdf0c8");
    g.addColorStop(1, "#e2bd78");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();
    D.wire(ctx, [[cx - R, cy], [cx + R, cy]], "rgba(90,70,40,0.5)", 1);
    D.wire(ctx, [[cx, cy - R], [cx, cy + R]], "rgba(90,70,40,0.5)", 1);
    for (const s of SPOTS) {
      const l = lonOf(s, day);
      if (Math.abs(l) >= 90) continue;
      const x = cx + R * Math.cos(s.lat * RAD) * Math.sin(l * RAD);
      const y = cy - R * Math.sin(s.lat * RAD);
      // a spot near the limb is seen at a slant and looks narrower
      D.ellipse(ctx, x, y, s.size * Math.max(0.25, Math.cos(l * RAD)), s.size, "#3a2c1e", 1, "#3a2c1e");
      D.label(ctx, s.name, x, y - s.size - 10, { size: 13, bold: true, color: s.name === which ? "#1b2a6b" : "#5a4630" });
    }
    D.label(ctx, "the axis is drawn upright; east limb on the left", cx, 412, { size: 11.5, color: D.COL.muted, maxW: 410 });

    panelTitle(ctx, "how fast the Sun turns at each latitude", true);
    const f: P.Frame = { x: 520, y: 70, w: 340, h: 280, x0: -60, x1: 60, y0: 11, y1: 15 };
    P.axes(ctx, f, { xTicks: [-60, -30, 0, 30, 60], yTicks: [11, 12, 13, 14, 15], xLabel: "latitude on the Sun, degrees", yLabel: "degrees a day" });
    P.curveOf(ctx, f, solarRate, D.COL.amber, 2.5);
    P.curveOf(ctx, f, (x) => solarRate(x) - EARTH_RATE, D.COL.sky, 2.5);
    P.mark(ctx, f, spot.lat, solarRate(spot.lat) - EARTH_RATE, D.COL.text, 6);
    P.legend(ctx, 520, 404, [[D.COL.amber, "against the stars"], [D.COL.sky, "as seen from the moving Earth"]]);
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="The disc of the Sun with three invented sunspots that move from the left edge to the right as the days pass; beside it a chart of how many degrees a day the Sun turns at each latitude"
      />
      <Controls>
        <Slider label="Day" min={0} max={14} step={1} value={day} onChange={setDay} fmt={(v) => String(v)} />
        <Segmented label="Follow spot" options={SPOTS.map((s) => ({ value: s.name, label: s.name }))} value={which} onChange={setWhich} />
        <Actions
          actions={[
            { label: "Mark this day", onClick: () => setMark({ day, lon, spot: which }), disabled: !visible },
            { label: "Clear the mark", onClick: () => setMark(null), disabled: !mark },
          ]}
        />
      </Controls>
      <Readouts>
        <Readout label="Latitude of the spot" value={`${fmtNum(spot.lat, 0)}°`} />
        <Readout label="Distance from the centre line today" value={visible ? `${fmtNum(lon, 1)}°` : "on the far side"} tone={visible ? undefined : "amber"} />
        <Readout label="Marked" value={mark && mark.spot === which ? `${t("day")} ${mark.day}: ${fmtNum(mark.lon, 1)}°` : "nothing yet"} />
        <Readout label="Moved per day since the mark" value={measured === null ? "–" : `${fmtNum(measured, 2)}°`} />
        <Readout label="One turn, as seen from Earth" value={measured === null ? "–" : `${fmtNum(360 / measured, 1)} ${t("days")}`} />
        <Readout label="One turn against the stars" value={measured === null ? "–" : `${fmtNum(360 / (measured + EARTH_RATE), 1)} ${t("days")}`} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.2 — Spectral lines as fingerprints. Each element has its own
 * set of wavelengths; an invented star shows some of them as dark lines.
 * ===================================================================== */

/** Strong visible lines in nanometres (rounded to a tenth), from the standard tables. */
const ELEMENTS: Array<{ id: string; name: string; lines: number[] }> = [
  { id: "H", name: "Hydrogen", lines: [410.2, 434.0, 486.1, 656.3] },
  { id: "He", name: "Helium", lines: [447.1, 471.3, 492.2, 501.6, 587.6, 667.8] },
  { id: "Na", name: "Sodium", lines: [589.0, 589.6] },
  { id: "Mg", name: "Magnesium", lines: [516.7, 517.3, 518.4] },
  { id: "Ca", name: "Calcium", lines: [393.4, 396.8, 422.7] },
  { id: "Fe", name: "Iron", lines: [438.4, 440.5, 495.8, 527.0, 532.8] },
];
const R_SPECTRA: Region[] = [{ x: 30, y: 0, w: 840, h: 440, padL: 8, padR: 8, sy: 0.9 }];

/** A rough colour for a wavelength of visible light. */
function hue(nm: number): string {
  let r = 0, g = 0, b = 0;
  if (nm < 440) { r = (440 - nm) / 60; b = 1; }
  else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
  else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
  else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
  else if (nm < 645) { r = 1; g = (645 - nm) / 65; }
  else r = 1;
  const edge = nm < 420 ? 0.35 + (0.65 * (nm - 380)) / 40 : nm > 680 ? 0.35 + (0.65 * (750 - nm)) / 70 : 1;
  const c = (v: number) => Math.round(255 * clamp(v, 0, 1) * clamp(edge, 0.2, 1));
  return `rgb(${c(r)},${c(g)},${c(b)})`;
}

export function SpectraLab() {
  const s = useSeed();
  const [pick, setPick] = useState("H");
  const [guess, setGuess] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);
  // the invented star: hydrogen and two or three other elements, from the seed
  const r = rng(s.seed * 31 + 7);
  const others = ELEMENTS.slice(1).map((e) => ({ e, k: r() })).sort((a, b) => a.k - b.k);
  const inStar = ["H", ...others.slice(0, 2 + (s.seed % 2)).map((o) => o.e.id)];
  const el = ELEMENTS.find((e) => e.id === pick) ?? ELEMENTS[0];
  const starLines = ELEMENTS.filter((e) => inStar.includes(e.id)).flatMap((e) => e.lines);
  const found = el.lines.filter((l) => starLines.includes(l)).length;
  const right = checked && guess.length === inStar.length && guess.every((g) => inStar.includes(g));
  const X = (nm: number) => 50 + ((nm - 380) / 340) * 800;

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    D.label(ctx, "light of an invented star, spread out by wavelength: dark lines where its gas absorbs", 450, 44, { size: 13, color: D.COL.muted, maxW: 800 });
    for (let x = 50; x < 850; x += 2) D.box(ctx, x, 62, 2.5, 90, hue(380 + ((x - 50) / 800) * 340));
    for (const l of starLines) D.wire(ctx, [[X(l), 62], [X(l), 152]], "#05070c", 2.5);
    D.label(ctx, `${ctl("glowing gas in the laboratory")}: ${ctl(el.name)}`, 450, 196, { size: 13, color: D.COL.muted, maxW: 800 });
    D.box(ctx, 50, 214, 800, 90, "#02040a", D.COL.line);
    for (const l of el.lines) {
      D.wire(ctx, [[X(l), 216], [X(l), 302]], hue(l), 3);
      D.wire(ctx, [[X(l), 152], [X(l), 214]], D.alpha(D.COL.text, 0.25), 1);
    }
    D.wire(ctx, [[50, 340], [850, 340]], D.COL.line, 1.5);
    for (let nm = 400; nm <= 700; nm += 50) {
      D.wire(ctx, [[X(nm), 340], [X(nm), 347]], D.COL.line, 1.5);
      D.label(ctx, String(nm), X(nm), 360, { size: 12, color: D.COL.muted, mono: true });
    }
    D.label(ctx, "wavelength in nanometres (violet on the left, red on the right)", 450, 388, { size: 12, color: D.COL.muted, maxW: 800 });
    D.label(ctx, "close pairs such as the two sodium lines merge at this scale", 450, 412, { size: 11.5, color: D.COL.muted, maxW: 800 });
  };

  return (
    <>
      <LabCanvas
        regions={R_SPECTRA}
        draw={draw}
        label="Two strips over the same wavelength scale: the rainbow of an invented star crossed by dark lines, and under it the bright lines of the chosen element on black, so that matching lines stand one above the other"
      />
      <Controls>
        <Segmented label="Laboratory gas" options={ELEMENTS.map((e) => ({ value: e.id, label: e.name }))} value={pick} onChange={setPick} />
        <Actions
          label="In the star, you think"
          actions={ELEMENTS.map((e) => ({
            label: e.name,
            active: guess.includes(e.id),
            onClick: () => {
              setChecked(false);
              setGuess(guess.includes(e.id) ? guess.filter((g) => g !== e.id) : [...guess, e.id]);
            },
          }))}
        />
        <Actions actions={[{ label: "Check my list", onClick: () => setChecked(true), disabled: guess.length === 0 }]} />
        <SeedBar s={{ ...s, next: () => { s.next(); setGuess([]); setChecked(false); }, first: () => { s.first(); setGuess([]); setChecked(false); } }} label="Another star" />
      </Controls>
      <Readouts>
        <Readout label="Lines of this gas" value={String(el.lines.length)} />
        <Readout label="Of these, found in the star" value={`${found} / ${el.lines.length}`} tone={found === el.lines.length ? "good" : undefined} />
        <Readout label="Elements on your list" value={String(guess.length)} />
        <Readout label="Your list" value={!checked ? "not checked yet" : right ? "exactly right" : "not yet: compare each gas again"} tone={!checked ? undefined : right ? "good" : "amber"} />
        <SeedReadout s={s} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.3 — The Hertzsprung–Russell diagram. Stars by surface
 * temperature and luminosity; a model star of chosen mass sits on the
 * main sequence (mass–luminosity and mass–radius rules) and a schematic
 * track shows where it goes afterwards.
 * ===================================================================== */

const SUN_T = 5772;
const MASSES = [0.1, 0.2, 0.5, 0.8, 1, 1.5, 2, 5, 10, 20, 40];
/** Rounded temperatures (K) and luminosities (Sun = 1) of well-known stars. */
const STARS: Array<[string, number, number]> = [
  ["Sun", 5772, 1], ["Sirius A", 9900, 25], ["Vega", 9600, 40], ["Rigel", 12000, 120000], ["Betelgeuse", 3600, 100000],
  ["Arcturus", 4300, 170], ["Aldebaran", 3900, 440], ["Proxima", 3000, 0.0016], ["Barnard's Star", 3100, 0.0035],
  ["Sirius B", 25000, 0.026], ["Spica", 25000, 20000], ["Pollux", 4600, 33],
];

/** Main-sequence luminosity (Sun = 1) for a mass in solar masses: the usual piecewise power law. */
function msLum(m: number): number {
  if (m < 0.43) return 0.23 * m ** 2.3;
  if (m < 2) return m ** 4;
  return 1.4 * m ** 3.5;
}
const msRadius = (m: number) => (m < 1 ? m ** 0.9 : m ** 0.8);
const tempOf = (lum: number, radius: number) => SUN_T * (lum / (radius * radius)) ** 0.25;

/** A star's colour for its surface temperature (rough). */
function starColour(T: number): string {
  const stops: Array<[number, [number, number, number]]> = [
    [2500, [255, 140, 80]], [4000, [255, 190, 120]], [5800, [255, 242, 224]], [7500, [246, 246, 255]], [10000, [205, 220, 255]], [30000, [160, 190, 255]],
  ];
  let i = 0;
  while (i < stops.length - 2 && T > stops[i + 1][0]) i++;
  const [t0, c0] = stops[i];
  const [t1, c1] = stops[i + 1];
  const k = clamp((T - t0) / (t1 - t0), 0, 1);
  return `rgb(${c0.map((v, j) => Math.round(v + (c1[j] - v) * k)).join(",")})`;
}

const R_HR: Region[] = [
  { x: 0, y: 0, w: 590, h: 440, square: true },
  { x: 590, y: 40, w: 310, h: 330, square: true },
];
const STAGES = ["main sequence", "giant", "the end"] as const;

export function HRLab() {
  const t = useTl();
  const [mi, setMi] = useState(4);
  const [stage, setStage] = useState(0);
  const m = MASSES[mi];
  const L0 = msLum(m);
  const R0 = msRadius(m);
  const T0 = tempOf(L0, R0);
  const life = (10 * m) / L0; // billions of years: fuel over burning rate, scaled to the Sun's ten
  const fate = m < 0.5 ? "none yet: it outlives the present age of the universe" : m < 8 ? "white dwarf" : "supernova";
  // schematic later stages
  const giant: [number, number] = m < 8 ? [4000, 1000 * m ** 0.8] : [3800, L0 * 1.6];
  const dwarf: [number, number] = [20000, 0.01];
  const track: Array<[number, number]> = [[T0, L0]];
  if (m >= 0.5) track.push(giant);
  if (m >= 0.5 && m < 8) track.push(dwarf);
  const at = track[Math.min(stage, track.length - 1)];
  const gone = stage === 2 && m >= 8;
  const radius = Math.sqrt(at[1]) / (at[0] / SUN_T) ** 2;

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    const f: P.Frame = { x: 84, y: 40, w: 480, h: 330, x0: 40000, x1: 2500, y0: 1e-4, y1: 1e6, logX: true, logY: true };
    P.axes(ctx, f, {
      xTicks: [40000, 20000, 10000, 5000, 2500],
      yTicks: [1e-4, 1e-2, 1, 100, 1e4, 1e6],
      xLabel: "surface temperature in kelvin (hot on the left)",
      yLabel: "luminosity, Sun = 1",
      fmtY: (v) => (v >= 1 ? String(v) : v === 0.01 ? "0.01" : "0.0001"),
    });
    // lines of equal radius
    for (const rr of [0.01, 1, 100]) {
      P.curveOf(ctx, f, (T) => clamp(rr * rr * (T / SUN_T) ** 4, 1e-4, 1e6), D.alpha(D.COL.muted, 0.45), 1, [4, 5], 40);
    }
    // the main sequence from the mass rules
    P.line(ctx, f, Array.from({ length: 60 }, (_, i) => {
      const mm = 0.1 * 400 ** (i / 59);
      return [tempOf(msLum(mm), msRadius(mm)), msLum(mm)] as [number, number];
    }), D.alpha(D.COL.sky, 0.55), 7);
    for (const [name, T, L] of STARS) {
      D.disc(ctx, P.px(f, T), P.py(f, L), 4.5, starColour(T));
      if (["Sun", "Rigel", "Betelgeuse", "Sirius B", "Proxima", "Vega"].includes(name)) D.label(ctx, name, P.px(f, T) + 8, P.py(f, L) - 9, { size: 11.5, color: D.COL.muted, align: "left" });
    }
    if (track.length > 1) P.line(ctx, f, track, D.alpha(D.COL.amber, 0.8), 1.5, [5, 4]);
    if (!gone) {
      D.ring(ctx, P.px(f, at[0]), P.py(f, at[1]), 10, D.COL.amber, 2.5);
      D.disc(ctx, P.px(f, at[0]), P.py(f, at[1]), 5, starColour(at[0]));
    }
    D.label(ctx, "blue band: main sequence · grey dashes: radius 0.01, 1 and 100 Suns · amber dashes: schematic later life", 324, 424, { size: 11.5, color: D.COL.muted, maxW: 560 });

    // the model star beside the Sun
    D.label(ctx, "our model star beside the Sun", 745, 62, { size: 13, color: D.COL.muted, maxW: 290 });
    const big = clamp(14 * radius ** 0.33, 3, 120);
    if (gone) D.label(ctx, "it has blown itself apart", 745, 210, { size: 13, color: D.COL.amber, bold: true, maxW: 280 });
    else {
      D.glow(ctx, 745, 210, big * 1.8, starColour(at[0]), 0.35);
      D.disc(ctx, 745, 210, big, starColour(at[0]));
    }
    D.disc(ctx, 630, 340, 14, starColour(SUN_T));
    D.label(ctx, "Sun", 630, 364, { size: 12, color: D.COL.muted });
    D.label(ctx, "sizes drawn compressed", 790, 352, { size: 11.5, color: D.COL.muted, maxW: 170 });
  };

  return (
    <>
      <LabCanvas
        regions={R_HR}
        draw={draw}
        label="A chart of stars by surface temperature, hot on the left, and luminosity, bright at the top: a band of main-sequence stars from upper left to lower right, giants above it and white dwarfs below; a model star of chosen mass is ringed, and drawn beside the Sun for size and colour"
      />
      <Controls>
        <PickSlider label="Mass of the star" values={MASSES} index={mi} onChange={(i) => { setMi(i); setStage(0); }} fmt={(v) => `${v} ${t("Suns")}`} />
        <Segmented label="Stage of its life" options={STAGES.map((s, i) => ({ value: String(i), label: s }))} value={String(stage)} onChange={(v) => setStage(Number(v))} />
      </Controls>
      <Readouts>
        <Readout label="Luminosity on the main sequence" value={`${fmtSig(L0, 2)} ${t("Suns")}`} />
        <Readout label="Surface temperature now" value={gone ? "–" : `${fmtSig(Math.round(at[0] / 100) * 100, 3)} K`} />
        <Readout label="Radius now" value={gone ? "–" : `${fmtSig(radius, 2)} ${t("Suns")}`} />
        <Readout label="Time on the main sequence" value={life >= 1 ? `${fmtSig(life, 2)} ${t("billion years")}` : `${fmtSig(life * 1000, 2)} ${t("million years")}`} />
        <Readout label="Ends as" value={fate} />
      </Readouts>
    </>
  );
}

/* =====================================================================
 * Lab 3.4 — The shadow stick. A stick and its shadow give the Sun's
 * height; at local noon that height, the date and the latitude are tied
 * together by height = 90° − latitude + declination.
 * ===================================================================== */

export function ShadowLab() {
  const t = useTl();
  const [stick, setStick] = useState(100);
  const [shadow, setShadow] = useState(42);
  const [lat, setLat] = useState(34);
  const [doy, setDoy] = useState(140);
  const alt = Math.atan2(stick, shadow) / RAD;
  const dec = sunDeclination(doy);
  const predicted = transitAltitude(lat, dec);
  const latFromShadow = 90 + dec - alt;

  const draw = (ctx: Ctx) => {
    backdrop(ctx);
    divider(ctx);
    panelTitle(ctx, "stick and shadow, to scale with each other");
    const scale = Math.min(280 / Math.max(shadow, 40), 280 / stick);
    const fx = 380;
    const fy = 360;
    D.wire(ctx, [[30, fy], [420, fy]], D.COL.line, 2);
    D.wire(ctx, [[fx, fy], [fx, fy - stick * scale]], D.COL.amber, 5);
    D.wire(ctx, [[fx, fy], [fx - shadow * scale, fy]], "#05070c", 7);
    D.dashed(ctx, [[fx - shadow * scale, fy], [fx, fy - stick * scale]], D.alpha(D.COL.sun, 0.9), 1.5, [6, 4]);
    ctx.beginPath();
    ctx.arc(fx - shadow * scale, fy, 34, -alt * RAD, 0);
    ctx.strokeStyle = D.COL.sun;
    ctx.lineWidth = 2;
    ctx.stroke();
    D.label(ctx, `${fmtNum(alt, 1)}°`, fx - shadow * scale + 58, fy - 14, { size: 13, color: D.COL.sun, bold: true });
    D.label(ctx, "stick", fx + 22, fy - (stick * scale) / 2, { size: 12, color: D.COL.amber });
    D.label(ctx, "shadow", fx - (shadow * scale) / 2, fy + 18, { size: 12, color: D.COL.muted });
    D.label(ctx, "never look at the Sun: look at the shadow", 225, 408, { size: 12, color: D.COL.muted, maxW: 410 });

    panelTitle(ctx, "the Sun's noon height through the year at your latitude", true);
    const f: P.Frame = { x: 512, y: 70, w: 350, h: 280, x0: 1, x1: 365, y0: 0, y1: 90 };
    P.axes(ctx, f, { xTicks: [1, 91, 182, 274, 365], yTicks: [0, 30, 60, 90], xLabel: "day of the year", yLabel: "height, degrees" });
    P.curveOf(ctx, f, (d) => clamp(transitAltitude(lat, sunDeclination(d)), 0, 90), D.COL.sky, 2.5);
    P.hline(ctx, f, clamp(alt, 0, 90), D.COL.sun, ctl("your shadow"));
    P.mark(ctx, f, doy, clamp(predicted, 0, 90), D.COL.amber, 6);
  };

  return (
    <>
      <LabCanvas
        draw={draw}
        label="A stick standing on level ground with its shadow and the angle of the sunlight; beside it a curve of the Sun's height at noon through the year for the chosen latitude, with the chosen day marked and the measured height drawn as a line"
      />
      <Controls>
        <Slider label="Length of the stick" min={10} max={150} step={1} value={stick} onChange={setStick} fmt={(v) => `${v} cm`} />
        <Slider label="Length of the shortest shadow" min={1} max={400} step={1} value={shadow} onChange={setShadow} fmt={(v) => `${v} cm`} />
        <Slider label="Your latitude" min={-66} max={66} step={0.5} value={lat} onChange={setLat} fmt={(v) => `${fmtNum(v, 1)}°`} />
        <Slider label="Date" min={1} max={365} step={1} value={doy} onChange={setDoy} fmt={(v) => fmtDate(v, t)} />
      </Controls>
      <Readouts>
        <Readout label="Sun's height from your shadow" value={`${fmtNum(alt, 1)}°`} />
        <Readout label="Sun's declination on that date" value={`${fmtNum(dec, 1)}°`} />
        <Readout label="Noon height expected at your latitude" value={`${fmtNum(predicted, 1)}°`} />
        <Readout label="Difference" value={`${fmtNum(alt - predicted, 1)}°`} tone={Math.abs(alt - predicted) < 2 ? "good" : "amber"} />
        <Readout label="Latitude your shadow gives (Sun to the south)" value={`${fmtNum(latFromShadow, 1)}°`} />
      </Readouts>
    </>
  );
}

/**
 * The particle model behind the gas labs: discs in a flat box.
 *
 * Every particle flies in a straight line, bounces elastically off the walls
 * and, if the discs have a radius, off the other discs (an elastic collision
 * along the line of centres, for any pair of masses). Nothing else is put in:
 * the pressure is measured from the momentum the walls receive, and the
 * temperature from the mean kinetic energy. A disc radius of 0 gives point
 * particles that pass through each other, which is the ideal gas exactly.
 *
 * The world is two-dimensional, so "pressure" is force per length of wall,
 * "volume" is the area of the box and each particle carries k·T of kinetic
 * energy on average (two directions of motion, ½·k·T each). The gas law keeps
 * its form: p·A = N·k·T.
 *
 * Units are the model's own: lengths in box units, masses in particle masses
 * and energies such that a particle of mass 1 at T = 300 K has a root mean
 * square speed of 100 box units per second (see kTof).
 */

import { rng, randNormal, type Rng } from "./rng";

/** k·T in model energy units for a temperature in kelvin. */
export const kTof = (kelvin: number) => (5000 * kelvin) / 300;
/** The temperature in kelvin that belongs to a mean kinetic energy per particle (2-D: ⟨E⟩ = k·T). */
export const kelvinOf = (meanKE: number) => (300 * meanKE) / 5000;

export interface Gas {
  n: number;
  x: Float64Array;
  y: Float64Array;
  vx: Float64Array;
  vy: Float64Array;
  m: Float64Array;
  /** Which side of the partition a particle belongs to (0 left, 1 right); all 0 without one. */
  side: Uint8Array;
  /** Disc radius; 0 for point particles (no collisions between particles). */
  r: number;
  /** Box: 0 … w across, 0 … h down. The right wall (the piston) may be moved by setting w. */
  w: number;
  h: number;
  /** A partition at x = px: "wall" keeps the two sides apart, "contact" lets discs touch across it, null: none. */
  part: null | { x: number; mode: "wall" | "contact" };
  /** Momentum given to the outer walls since the last reading, summed without sign. */
  impulse: number;
  /** Simulated seconds since the last reading, and in total. */
  window: number;
  time: number;
  /** Collisions between particles so far. */
  collisions: number;
}

export interface GasOpts {
  n: number;
  w: number;
  h: number;
  /** Temperature in kelvin (or one per side when there is a partition). */
  kelvin: number | [number, number];
  r?: number;
  seed: number;
  /** Mass of particle i (default 1). */
  mass?: (i: number) => number;
  /** Particles of side 0 (the rest are side 1), with a partition at `partX`. */
  left?: number;
  partX?: number;
  /** All particles start with the same kinetic energy in random directions, instead of a thermal spread. */
  sameSpeed?: boolean;
  /** All particles start inside x < startW (default: the whole box). */
  startW?: number;
}

/** Give particle i a velocity drawn for temperature `kelvin` (or the one speed that has the mean energy). */
function thermalise(g: Gas, i: number, kelvin: number, r: Rng, sameSpeed: boolean) {
  const kT = kTof(kelvin);
  if (sameSpeed) {
    const v = Math.sqrt((2 * kT) / g.m[i]);
    const a = 2 * Math.PI * r();
    g.vx[i] = v * Math.cos(a);
    g.vy[i] = v * Math.sin(a);
  } else {
    const s = Math.sqrt(kT / g.m[i]);
    g.vx[i] = s * randNormal(r);
    g.vy[i] = s * randNormal(r);
  }
}

export function makeGas(o: GasOpts): Gas {
  const n = o.n;
  const g: Gas = {
    n,
    x: new Float64Array(n),
    y: new Float64Array(n),
    vx: new Float64Array(n),
    vy: new Float64Array(n),
    m: new Float64Array(n),
    side: new Uint8Array(n),
    r: o.r ?? 0,
    w: o.w,
    h: o.h,
    part: o.partX === undefined ? null : { x: o.partX, mode: "wall" },
    impulse: 0,
    window: 0,
    time: 0,
    collisions: 0,
  };
  const r = rng(o.seed);
  const left = o.left ?? n;
  const pad = g.r + 0.5;
  for (let i = 0; i < n; i++) {
    g.m[i] = o.mass ? o.mass(i) : 1;
    g.side[i] = i < left ? 0 : 1;
    let lo = pad;
    let hi = (o.startW ?? o.w) - pad;
    if (g.part) {
      if (g.side[i] === 0) hi = g.part.x - pad - g.r;
      else lo = g.part.x + pad + g.r;
    }
    // a place that overlaps no disc already set (given up after a few tries: the first collisions sort it out)
    for (let attempt = 0; attempt < 60; attempt++) {
      g.x[i] = lo + (hi - lo) * r();
      g.y[i] = pad + (o.h - 2 * pad) * r();
      let free = true;
      for (let j = 0; j < i && free; j++) free = Math.hypot(g.x[i] - g.x[j], g.y[i] - g.y[j]) > 2 * g.r;
      if (free) break;
    }
    const kelvin = typeof o.kelvin === "number" ? o.kelvin : o.kelvin[g.side[i]];
    thermalise(g, i, kelvin, r, !!o.sameSpeed);
  }
  // exactly the temperature asked for, so that a small sample does not start a few per cent off
  if (typeof o.kelvin === "number") setTemperature(g, o.kelvin);
  else {
    setTemperature(g, o.kelvin[0], 0);
    setTemperature(g, o.kelvin[1], 1);
  }
  return g;
}

/** Mean kinetic energy per particle (of one side, or of all). In two dimensions this is k·T. */
export function meanKE(g: Gas, side?: number): number {
  let sum = 0;
  let count = 0;
  for (let i = 0; i < g.n; i++) {
    if (side !== undefined && g.side[i] !== side) continue;
    sum += 0.5 * g.m[i] * (g.vx[i] * g.vx[i] + g.vy[i] * g.vy[i]);
    count++;
  }
  return count ? sum / count : 0;
}

/** The temperature of the gas (or of one side) in kelvin, from its mean kinetic energy. */
export const temperature = (g: Gas, side?: number) => kelvinOf(meanKE(g, side));

/** Rescale all speeds (of one side, or of all) so that the temperature is `kelvin`: a thermostat. */
export function setTemperature(g: Gas, kelvin: number, side?: number) {
  const now = meanKE(g, side);
  if (now <= 0) return;
  const f = Math.sqrt(kTof(kelvin) / now);
  for (let i = 0; i < g.n; i++) {
    if (side !== undefined && g.side[i] !== side) continue;
    g.vx[i] *= f;
    g.vy[i] *= f;
  }
}

/** Advance the gas by `dt` seconds: free flight, walls, then collisions between discs. */
export function stepGas(g: Gas, dt: number) {
  const { n, x, y, vx, vy, m, r } = g;
  const part = g.part;
  for (let i = 0; i < n; i++) {
    x[i] += vx[i] * dt;
    y[i] += vy[i] * dt;
    let lo = r;
    let hi = g.w - r;
    if (part) {
      // "wall": the discs of the two sides cannot touch; "contact": their centres may come up to the partition
      const keep = part.mode === "wall" ? r + 0.01 : 0;
      if (g.side[i] === 0) hi = part.x - keep;
      else lo = part.x + keep;
    }
    if (x[i] < lo) {
      x[i] = 2 * lo - x[i];
      if (vx[i] < 0) {
        if (!part || g.side[i] === 0) g.impulse += 2 * m[i] * -vx[i];
        vx[i] = -vx[i];
      }
    } else if (x[i] > hi) {
      x[i] = Math.max(lo, 2 * hi - x[i]);
      if (vx[i] > 0) {
        if (!part || g.side[i] === 1) g.impulse += 2 * m[i] * vx[i];
        vx[i] = -vx[i];
      }
    }
    if (y[i] < r) {
      y[i] = 2 * r - y[i];
      if (vy[i] < 0) {
        g.impulse += 2 * m[i] * -vy[i];
        vy[i] = -vy[i];
      }
    } else if (y[i] > g.h - r) {
      y[i] = 2 * (g.h - r) - y[i];
      if (vy[i] > 0) {
        g.impulse += 2 * m[i] * vy[i];
        vy[i] = -vy[i];
      }
    }
  }
  if (r > 0) {
    const d2 = 4 * r * r;
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const dx = x[j] - x[i];
        if (dx > 2 * r || dx < -2 * r) continue;
        const dy = y[j] - y[i];
        const dist2 = dx * dx + dy * dy;
        if (dist2 >= d2 || dist2 === 0) continue;
        // only a pair that is still closing collides; one that already separates is left alone
        const dvn = (vx[j] - vx[i]) * dx + (vy[j] - vy[i]) * dy;
        if (dvn >= 0) continue;
        const k = (2 * dvn) / ((m[i] + m[j]) * dist2);
        vx[i] += k * m[j] * dx;
        vy[i] += k * m[j] * dy;
        vx[j] -= k * m[i] * dx;
        vy[j] -= k * m[i] * dy;
        g.collisions++;
      }
    }
  }
  g.window += dt;
  g.time += dt;
}

/** Length of outer wall the impulse is collected on. */
export const wallLength = (g: Gas) => 2 * (g.w + g.h);

/** The pressure since the last reading (momentum per second per length of wall); the reading starts a new window. */
export function readPressure(g: Gas): number {
  const p = g.window > 0 ? g.impulse / (g.window * wallLength(g)) : 0;
  g.impulse = 0;
  g.window = 0;
  return p;
}

/** What the gas law gives for the same gas: N·k·T / A, with T from the particles' own kinetic energy. */
export const idealPressure = (g: Gas) => (g.n * meanKE(g)) / (g.w * g.h);

/** Share of the box area covered by discs. */
export const packing = (g: Gas) => (g.n * Math.PI * g.r * g.r) / (g.w * g.h);

/** Move the piston: the right wall goes to `w`, and particles it passes are pushed back inside. */
export function setWidth(g: Gas, w: number) {
  g.w = w;
  for (let i = 0; i < g.n; i++) if (g.x[i] > w - g.r) g.x[i] = w - g.r - 0.01;
}

/** Speeds of all particles (or of those with mass `mass`). */
export function speeds(g: Gas, mass?: number): number[] {
  const out: number[] = [];
  for (let i = 0; i < g.n; i++) if (mass === undefined || g.m[i] === mass) out.push(Math.hypot(g.vx[i], g.vy[i]));
  return out;
}

/**
 * The Maxwell–Boltzmann speed distribution of a two-dimensional gas:
 * f(v) = (m·v / kT) · exp(−m·v² / 2kT). (In three dimensions the factor in
 * front is proportional to v² instead of v; the shape is alike.)
 */
export const maxwell2d = (v: number, mass: number, kelvin: number) => {
  const kT = kTof(kelvin);
  return ((mass * v) / kT) * Math.exp((-mass * v * v) / (2 * kT));
};

/** Mean speed of that distribution: √(π·kT / 2m). */
export const meanSpeed2d = (mass: number, kelvin: number) => Math.sqrt((Math.PI * kTof(kelvin)) / (2 * mass));

/** Reverse every velocity: the film runs backwards. */
export function reverse(g: Gas) {
  for (let i = 0; i < g.n; i++) {
    g.vx[i] = -g.vx[i];
    g.vy[i] = -g.vy[i];
  }
}

/** Turn every velocity by a small random angle (in degrees, at most ±`deg`), speeds unchanged. */
export function nudge(g: Gas, deg: number, seed: number) {
  const r = rng(seed);
  for (let i = 0; i < g.n; i++) {
    const a = ((2 * r() - 1) * deg * Math.PI) / 180;
    const c = Math.cos(a);
    const s = Math.sin(a);
    const vx = g.vx[i];
    g.vx[i] = c * vx - s * g.vy[i];
    g.vy[i] = s * vx + c * g.vy[i];
  }
}

/** How many particles are in the left half of the box. */
export function leftCount(g: Gas): number {
  let c = 0;
  for (let i = 0; i < g.n; i++) if (g.x[i] < g.w / 2) c++;
  return c;
}

/**
 * Ideal-gas processes and cycles, computed from the equations rather than
 * drawn: p·V = n·R·T with a constant ratio of heat capacities γ.
 *
 * Sign convention of the whole course: Q is heat that flows INTO the gas, W
 * is work done BY the gas, and the first law reads ΔU = Q − W.
 */

/** Molar gas constant in J/(mol·K). */
export const R = 8.314462618;

export type ProcessKind = "isothermal" | "isobaric" | "isochoric" | "adiabatic";

/** A state of the gas: volume in m³, pressure in Pa, temperature in K, entropy in J/K relative to a reference state. */
export interface GasState {
  V: number;
  p: number;
  T: number;
  S: number;
}

export interface Medium {
  /** Amount of gas in mol. */
  n: number;
  /** Ratio of heat capacities cp/cv: 5/3 for a monatomic gas, 1.4 for air. */
  gamma: number;
  /** Reference state for the entropy. */
  V0: number;
  T0: number;
}

export const cvOf = (med: Medium) => (med.n * R) / (med.gamma - 1);
export const cpOf = (med: Medium) => (med.gamma * med.n * R) / (med.gamma - 1);

/** The state at volume V and temperature T. */
export function stateVT(med: Medium, V: number, T: number): GasState {
  return {
    V,
    T,
    p: (med.n * R * T) / V,
    S: cvOf(med) * Math.log(T / med.T0) + med.n * R * Math.log(V / med.V0),
  };
}

export interface Step {
  kind: ProcessKind;
  from: GasState;
  to: GasState;
  /** Heat into the gas, work done by the gas and the change of internal energy, in J. */
  Q: number;
  W: number;
  dU: number;
}

/**
 * Take the gas from `a` along a process to a new volume (or, for the
 * isochoric process, where the volume cannot change, to a new temperature).
 */
export function process(med: Medium, a: GasState, kind: ProcessKind, target: number): Step {
  const cv = cvOf(med);
  let to: GasState;
  let W: number;
  switch (kind) {
    case "isothermal":
      to = stateVT(med, target, a.T);
      W = med.n * R * a.T * Math.log(target / a.V);
      break;
    case "isobaric":
      to = stateVT(med, target, (a.T * target) / a.V);
      W = a.p * (target - a.V);
      break;
    case "isochoric":
      to = stateVT(med, a.V, target);
      W = 0;
      break;
    case "adiabatic":
      to = stateVT(med, target, a.T * Math.pow(a.V / target, med.gamma - 1));
      W = -cv * (to.T - a.T);
      break;
  }
  const dU = cv * (to.T - a.T);
  return { kind, from: a, to, Q: dU + W, W, dU };
}

/** Points along a step, for drawing it on p–V and T–S axes. */
export function pathOf(med: Medium, s: Step, steps = 24): GasState[] {
  const out: GasState[] = [];
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    if (s.kind === "isochoric") out.push(stateVT(med, s.from.V, s.from.T + (s.to.T - s.from.T) * f));
    else {
      const V = s.from.V + (s.to.V - s.from.V) * f;
      out.push(process(med, s.from, s.kind, V).to);
    }
  }
  return out;
}

export interface Cycle {
  steps: Step[];
  /** Heat taken in, heat given off (both positive) and net work per cycle, in J. */
  Qin: number;
  Qout: number;
  W: number;
  /** W / Qin. */
  eta: number;
  Tmax: number;
  Tmin: number;
}

/**
 * Add up a closed chain of steps. `regenerated` marks steps whose heat is
 * stored in and taken back from a regenerator inside the engine (Stirling),
 * so that it is neither bought from the hot source nor dumped to the cold one.
 */
export function closeCycle(steps: Step[], regenerated: boolean[] = []): Cycle {
  let Qin = 0;
  let Qout = 0;
  let W = 0;
  steps.forEach((s, i) => {
    W += s.W;
    if (regenerated[i]) return;
    if (s.Q > 0) Qin += s.Q;
    else Qout -= s.Q;
  });
  const temps = steps.map((s) => s.from.T);
  return { steps, Qin, Qout, W, eta: Qin > 0 ? W / Qin : 0, Tmax: Math.max(...temps), Tmin: Math.min(...temps) };
}

/** Otto: adiabatic compression by the ratio r, heating at constant volume to Tmax, adiabatic expansion, cooling at constant volume. */
export function otto(med: Medium, V1: number, T1: number, r: number, Tmax: number): Cycle {
  const s1 = stateVT(med, V1, T1);
  const a = process(med, s1, "adiabatic", V1 / r);
  const b = process(med, a.to, "isochoric", Math.max(Tmax, a.to.T + 1));
  const c = process(med, b.to, "adiabatic", V1);
  const d = process(med, c.to, "isochoric", T1);
  return closeCycle([a, b, c, d]);
}

/** Diesel: adiabatic compression, heating at constant pressure to Tmax, adiabatic expansion, cooling at constant volume. */
export function diesel(med: Medium, V1: number, T1: number, r: number, Tmax: number): Cycle {
  const s1 = stateVT(med, V1, T1);
  const a = process(med, s1, "adiabatic", V1 / r);
  const T3 = Math.max(Tmax, a.to.T + 1);
  // the cut-off volume cannot pass the full cylinder
  const V3 = Math.min(V1, (a.to.V * T3) / a.to.T);
  const b = process(med, a.to, "isobaric", V3);
  const c = process(med, b.to, "adiabatic", V1);
  const d = process(med, c.to, "isochoric", T1);
  return closeCycle([a, b, c, d]);
}

/** Brayton (gas turbine): adiabatic compression by the pressure ratio rp, heating at constant pressure, adiabatic expansion, cooling at constant pressure. */
export function brayton(med: Medium, V1: number, T1: number, rp: number, Tmax: number): Cycle {
  const s1 = stateVT(med, V1, T1);
  const a = process(med, s1, "adiabatic", V1 * Math.pow(rp, -1 / med.gamma));
  const T3 = Math.max(Tmax, a.to.T + 1);
  const b = process(med, a.to, "isobaric", (a.to.V * T3) / a.to.T);
  const c = process(med, b.to, "adiabatic", b.to.V * Math.pow(rp, 1 / med.gamma));
  const d = process(med, c.to, "isobaric", V1);
  return closeCycle([a, b, c, d]);
}

/** Stirling: isothermal compression at Tc, heating at constant volume, isothermal expansion at Th, cooling at constant volume. */
export function stirling(med: Medium, V1: number, Tc: number, r: number, Th: number, regenerator: boolean): Cycle {
  const s1 = stateVT(med, V1, Tc);
  const a = process(med, s1, "isothermal", V1 / r);
  const b = process(med, a.to, "isochoric", Th);
  const c = process(med, b.to, "isothermal", V1);
  const d = process(med, c.to, "isochoric", Tc);
  return closeCycle([a, b, c, d], regenerator ? [false, true, false, true] : []);
}

/**
 * Carnot: isothermal expansion at Th from V1 by the ratio r, adiabatic
 * expansion down to Tc, isothermal compression, adiabatic compression back.
 */
export function carnot(med: Medium, V1: number, Th: number, r: number, Tc: number): Cycle {
  const s1 = stateVT(med, V1, Th);
  const a = process(med, s1, "isothermal", V1 * r);
  const k = Math.pow(Th / Tc, 1 / (med.gamma - 1));
  const b = process(med, a.to, "adiabatic", a.to.V * k);
  const c = process(med, b.to, "isothermal", V1 * k);
  const d = process(med, c.to, "adiabatic", V1);
  return closeCycle([a, b, c, d]);
}

/** The textbook efficiencies the labs compare their cycles with. */
export const etaCarnot = (Th: number, Tc: number) => 1 - Tc / Th;
export const etaOtto = (r: number, gamma: number) => 1 - Math.pow(r, 1 - gamma);
export const etaBrayton = (rp: number, gamma: number) => 1 - Math.pow(rp, -(gamma - 1) / gamma);
/** Diesel with compression ratio r and cut-off ratio rc = V3/V2. */
export const etaDiesel = (r: number, rc: number, gamma: number) =>
  1 - (Math.pow(r, 1 - gamma) * (Math.pow(rc, gamma) - 1)) / (gamma * (rc - 1));

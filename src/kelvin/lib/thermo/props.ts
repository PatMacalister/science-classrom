/**
 * Constants and material data of the course, in one place. Values are
 * rounded textbook figures; where a property depends on temperature, the
 * value near room temperature (or near the phase change) is used and the
 * labs say so.
 */

/** Boltzmann constant in J/K (exact since 2019). */
export const K_B = 1.380649e-23;
/** Stefan–Boltzmann constant in W/(m²·K⁴). */
export const SIGMA = 5.670374e-8;
/** Wien's displacement constant in m·K. */
export const WIEN_B = 2.897772e-3;
/** Planck constant in J·s and speed of light in m/s. */
export const H_PLANCK = 6.62607015e-34;
export const C_LIGHT = 2.99792458e8;
/** 0 °C in kelvin. */
export const T0C = 273.15;
/** Standard pressure in Pa. */
export const ATM = 101325;

/** Specific heat capacities in J/(kg·K). */
export const C_WATER = 4180;
export const C_ICE = 2100;
export const C_STEAM = 2000;

export interface Solid {
  id: string;
  name: string;
  /** Specific heat capacity in J/(kg·K). */
  c: number;
}

/** Things to drop into the calorimeter. */
export const SOLIDS: Solid[] = [
  { id: "aluminium", name: "Aluminium", c: 900 },
  { id: "iron", name: "Iron", c: 450 },
  { id: "copper", name: "Copper", c: 385 },
  { id: "lead", name: "Lead", c: 130 },
  { id: "water", name: "Hot water", c: C_WATER },
];

export interface Substance {
  id: string;
  name: string;
  /** Melting and boiling point at standard pressure, in °C. */
  melt: number;
  boil: number;
  /** Specific heats of solid, liquid and vapour in J/(kg·K). */
  cs: number;
  cl: number;
  cg: number;
  /** Latent heats of fusion and of vaporisation in J/kg. */
  Lf: number;
  Lv: number;
  /** Molar mass in kg/mol (for the shift of the boiling point with pressure). */
  M: number;
}

export const SUBSTANCES: Record<string, Substance> = {
  water: { id: "water", name: "Water", melt: 0, boil: 100, cs: C_ICE, cl: C_WATER, cg: C_STEAM, Lf: 334e3, Lv: 2256e3, M: 0.018015 },
  ethanol: { id: "ethanol", name: "Ethanol", melt: -114, boil: 78.4, cs: 1500, cl: 2440, cg: 1600, Lf: 108e3, Lv: 840e3, M: 0.04607 },
};

/**
 * Boiling point at pressure p (Pa), from the Clausius–Clapeyron equation with
 * a constant latent heat: good to about a degree between 0.3 and 3 bar.
 */
export function boilingPoint(s: Substance, p: number): number {
  const T1 = s.boil + T0C;
  return 1 / (1 / T1 - (8.314462618 * Math.log(p / ATM)) / (s.Lv * s.M)) - T0C;
}

/** Thermal conductivities in W/(m·K), typical values for building materials. */
export interface Material {
  id: string;
  name: string;
  lambda: number;
}
export const MATERIALS: Material[] = [
  { id: "concrete", name: "Concrete", lambda: 2.1 },
  { id: "brick", name: "Brick", lambda: 0.6 },
  { id: "wood", name: "Softwood", lambda: 0.13 },
  { id: "glass", name: "Glass", lambda: 1.0 },
  { id: "wool", name: "Mineral wool", lambda: 0.035 },
  { id: "air", name: "Still air (thin gap)", lambda: 0.026 },
  { id: "steel", name: "Steel", lambda: 50 },
];
/** Surface resistances inside and outside in m²·K/W (the usual standard values for a wall). */
export const R_SI = 0.13;
export const R_SE = 0.04;

/** Planck's law: spectral radiance per unit wavelength, W·sr⁻¹·m⁻³, for wavelength in m and T in K. */
export function planckLambda(lambda: number, T: number): number {
  const x = (H_PLANCK * C_LIGHT) / (lambda * K_B * T);
  if (x > 700) return 0;
  return (2 * H_PLANCK * C_LIGHT * C_LIGHT) / (Math.pow(lambda, 5) * Math.expm1(x));
}

/** Planck's law per unit frequency, W·sr⁻¹·m⁻²·Hz⁻¹, for frequency in Hz. */
export function planckNu(nu: number, T: number): number {
  const x = (H_PLANCK * nu) / (K_B * T);
  if (x > 700) return 0;
  return (2 * H_PLANCK * nu * nu * nu) / (C_LIGHT * C_LIGHT * Math.expm1(x));
}

/** Frequency of the peak of the spectrum per unit frequency: 58.79 GHz per kelvin. */
export const peakNu = (T: number) => 5.878926e10 * T;

/* ---- water and steam, for the power-plant lab (simple property models) ---- */

/** Critical temperature of water in K. */
export const T_CRIT_WATER = 647.1;

/** Saturation pressure of water in Pa at T in °C (Antoine equation, two ranges; within about 1 % from 1 to 370 °C). */
export function satPressureWater(tC: number): number {
  const [A, B, C] = tC < 100 ? [8.07131, 1730.63, 233.426] : [8.14019, 1810.94, 244.485];
  return Math.pow(10, A - B / (C + tC)) * 133.322;
}

/** Saturation (boiling) temperature of water in °C at pressure p in Pa: the inverse of satPressureWater. */
export function satTempWater(p: number): number {
  let lo = 1;
  let hi = 373.9;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    if (satPressureWater(mid) < p) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

/** Latent heat of vaporisation of water in J/kg at T in K (Watson's rule from the value at 100 °C). */
export function latentWater(T: number): number {
  if (T >= T_CRIT_WATER) return 0;
  return 2256e3 * Math.pow((T_CRIT_WATER - T) / (T_CRIT_WATER - 373.15), 0.38);
}

export interface Rankine {
  /** Boiling temperature in the boiler and the entropy-averaged temperature at which heat is taken in, in K. */
  Tsat: number;
  Tmean: number;
  /** Heat taken in and rejected per kg of steam, in J/kg. */
  qin: number;
  qout: number;
  /** Efficiency of the ideal cycle and with a real turbine. */
  eta: number;
  etaReal: number;
  /** Entropy gained per kg from feed water to live steam, split into the three parts of the boiler, J/(kg·K). */
  ds: [number, number, number];
  q: [number, number, number];
}

/**
 * An ideal Rankine cycle from simple property models: liquid water with a
 * constant mean specific heat, evaporation with Watson's latent heat, steam
 * with a constant mean specific heat. For a cycle without internal losses,
 * efficiency = 1 − Tcond · Δs / q_in (the heat rejected is Tcond · Δs); the
 * small work of the feed pump is neglected. `turbine` is the share of the
 * ideal work a real turbine delivers.
 */
export function rankine(pBoiler: number, tSuperC: number, tCondC: number, turbine = 0.87): Rankine {
  const Tc = tCondC + T0C;
  const Tsat = satTempWater(pBoiler) + T0C;
  const Tsh = Math.max(Tsat, tSuperC + T0C);
  const cw = 4400;
  const cs = 2100 + 9 * (pBoiler / 1e5); // steam near saturation at high pressure takes more heat per kelvin
  const q: [number, number, number] = [cw * (Tsat - Tc), latentWater(Tsat), cs * (Tsh - Tsat)];
  const ds: [number, number, number] = [cw * Math.log(Tsat / Tc), latentWater(Tsat) / Tsat, cs * Math.log(Tsh / Tsat)];
  const qin = q[0] + q[1] + q[2];
  const dsAll = ds[0] + ds[1] + ds[2];
  const qout = Tc * dsAll;
  const eta = 1 - qout / qin;
  return { Tsat, Tmean: qin / dsAll, qin, qout, eta, etaReal: eta * turbine, ds, q };
}

/** Saturation vapour pressure over water in hPa at T in °C (Magnus formula). */
export const magnus = (tC: number) => 6.112 * Math.exp((17.62 * tC) / (243.12 + tC));

/** Hawking temperature in K of a black hole of `solar` solar masses, and its evaporation time in years. */
export const hawkingT = (solar: number) => 6.17e-8 / solar;
export const hawkingYears = (solar: number) => 2.1e67 * solar * solar * solar;

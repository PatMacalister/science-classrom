/** Shared moist thermodynamics for the weather labs (Magnus formula, moist adiabat). */

/** Magnus formula over water: saturation vapour pressure in hPa at T in °C. */
export function satVap(T: number): number {
  return 6.112 * Math.exp((17.62 * T) / (243.12 + T));
}

/** Dew point (°C) for a vapour pressure e in hPa (inverse Magnus). */
export function dewPoint(e: number): number {
  const g = Math.log(Math.max(e, 1e-4) / 6.112);
  return (243.12 * g) / (17.62 - g);
}

/** Moist adiabatic lapse rate (°C per km) at temperature T (°C) and pressure p (hPa). */
export function moistLapse(T: number, p: number): number {
  const Tk = T + 273.15;
  const es = satVap(T);
  const r = (0.622 * es) / (p - es);
  const L = 2.5e6;
  const Rd = 287;
  const cp = 1004;
  return ((9.81 * (1 + (L * r) / (Rd * Tk))) / (cp + (L * L * r * 0.622) / (Rd * Tk * Tk))) * 1000;
}

/** Standard-ish pressure (hPa) at height z (km), scale height 8 km. */
export const pressureAtKm = (z: number) => 1013 * Math.exp(-z / 8);

/**
 * Temperature of a parcel lifted from the ground: dry adiabatic to its
 * condensation level, then moist adiabatic. Returns samples every `dz` km up
 * to `top` km, plus the condensation level (Infinity if never reached).
 */
export function parcelProfile(T0: number, Td0: number, top: number, dz = 0.01): { lcl: number; T: number[]; Td: number[] } {
  const e0 = satVap(Math.min(Td0, T0));
  const T: number[] = [];
  const Td: number[] = [];
  let lcl = Infinity;
  let t = T0;
  const n = Math.round(top / dz);
  for (let i = 0; i <= n; i++) {
    const z = i * dz;
    const p = pressureAtKm(z);
    if (!isFinite(lcl)) {
      t = T0 - 9.8 * z;
      const td = dewPoint((e0 * p) / 1013);
      if (td >= t) {
        lcl = z;
        t = td;
      }
      T.push(t);
      Td.push(Math.min(td, t));
    } else {
      t -= moistLapse(t, p) * dz;
      T.push(t);
      Td.push(t);
    }
  }
  return { lcl, T, Td };
}

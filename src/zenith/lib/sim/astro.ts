/**
 * The small amount of spherical astronomy the labs share: where the Sun is on
 * a given day, how high something stands for a place and a moment, how long a
 * day is, and how to draw a point of the sky dome on a flat screen. All
 * angles are in degrees. The formulas are the usual low-precision ones (good
 * to a fraction of a degree), which is far finer than a canvas can show.
 */

export const RAD = Math.PI / 180;
/** Tilt of Earth's axis against its orbit. */
export const OBLIQUITY = 23.44;
/** One turn of the Earth against the stars, in hours. */
export const SIDEREAL_DAY_H = 23.9345;

const sind = (d: number) => Math.sin(d * RAD);
const cosd = (d: number) => Math.cos(d * RAD);
export const norm360 = (d: number) => ((d % 360) + 360) % 360;
export const norm180 = (d: number) => norm360(d + 180) - 180;

/** Ecliptic longitude of the Sun on day `doy` of a year (1 = 1 January), from the mean longitude and the equation of centre. */
export function sunLongitude(doy: number): number {
  const n = doy - 1;
  const L = 280.46 + 0.9856474 * n;
  const g = 357.528 + 0.9856003 * n;
  return norm360(L + 1.915 * sind(g) + 0.02 * sind(2 * g));
}

/** Declination of a point on the ecliptic at longitude `lon`. */
export const eclipticDec = (lon: number) => Math.asin(sind(OBLIQUITY) * sind(lon)) / RAD;
/** Right ascension (degrees) of a point on the ecliptic at longitude `lon`. */
export const eclipticRA = (lon: number) => norm360(Math.atan2(cosd(OBLIQUITY) * sind(lon), cosd(lon)) / RAD);

export const sunDeclination = (doy: number) => eclipticDec(sunLongitude(doy));

/** Altitude and azimuth (from north through east) for latitude, declination and hour angle. */
export function altAz(lat: number, dec: number, hourAngle: number): { alt: number; az: number } {
  const sinAlt = sind(lat) * sind(dec) + cosd(lat) * cosd(dec) * cosd(hourAngle);
  const alt = Math.asin(Math.max(-1, Math.min(1, sinAlt))) / RAD;
  const az = norm360(Math.atan2(-cosd(dec) * sind(hourAngle), sind(dec) * cosd(lat) - cosd(dec) * sind(lat) * cosd(hourAngle)) / RAD);
  return { alt, az };
}

/** Altitude at the moment of crossing the meridian (upper culmination). */
export const transitAltitude = (lat: number, dec: number) => 90 - Math.abs(lat - dec);

/**
 * Hours a point of declination `dec` spends above altitude `h0` at latitude
 * `lat`: 0 if it never gets there, 24 if it never goes below.
 */
export function hoursAbove(lat: number, dec: number, h0 = 0): number {
  const c = (sind(h0) - sind(lat) * sind(dec)) / (cosd(lat) * cosd(dec));
  if (c >= 1) return 0;
  if (c <= -1) return 24;
  return (2 * Math.acos(c)) / RAD / 15;
}

/** Day and month (0 = January) of day `doy` of a common year. */
const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export function dateOf(doy: number): { day: number; month: number } {
  let d = Math.max(1, Math.min(365, Math.round(doy)));
  let m = 0;
  while (d > MONTH_DAYS[m]) {
    d -= MONTH_DAYS[m];
    m++;
  }
  return { day: d, month: m };
}

export const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "21 June", or "21. Juni" when the translator `t` is German. */
export function fmtDate(doy: number, t: (s: string) => string): string {
  const { day, month } = dateOf(doy);
  const name = t(MONTH_NAMES[month]);
  return `${day}${t("yes") !== "yes" ? "." : ""} ${name}`;
}

/**
 * A point of the sky dome on the screen, seen from outside by a camera at
 * azimuth `viewAz`, raised `viewEl` degrees above the horizon and looking at
 * the centre. x runs to the right and y down, both in units of the dome's
 * radius; `near` is positive on the half of the sphere that faces the camera.
 */
export function domePoint(az: number, alt: number, viewAz: number, viewEl: number): { x: number; y: number; near: number } {
  const xe = cosd(alt) * sind(az);
  const yn = cosd(alt) * cosd(az);
  const zu = sind(alt);
  const side = -xe * cosd(viewAz) + yn * sind(viewAz);
  const far = -xe * sind(viewAz) - yn * cosd(viewAz);
  return { x: side, y: -(zu * cosd(viewEl) + far * sind(viewEl)), near: zu * sind(viewEl) - far * cosd(viewEl) };
}

/** Rotate equatorial coordinates (RA and Dec in degrees) by `angle` degrees about the pole of the ecliptic: precession. */
export function precess(ra: number, dec: number, angle: number): { ra: number; dec: number } {
  // to ecliptic coordinates
  const x = cosd(dec) * cosd(ra);
  const y = cosd(dec) * sind(ra);
  const z = sind(dec);
  const ye = y * cosd(OBLIQUITY) + z * sind(OBLIQUITY);
  const ze = -y * sind(OBLIQUITY) + z * cosd(OBLIQUITY);
  const lon = Math.atan2(ye, x) / RAD + angle;
  const lat = Math.asin(Math.max(-1, Math.min(1, ze))) / RAD;
  // and back
  const x2 = cosd(lat) * cosd(lon);
  const y2e = cosd(lat) * sind(lon);
  const z2e = sind(lat);
  const y2 = y2e * cosd(OBLIQUITY) - z2e * sind(OBLIQUITY);
  const z2 = y2e * sind(OBLIQUITY) + z2e * cosd(OBLIQUITY);
  return { ra: norm360(Math.atan2(y2, x2) / RAD), dec: Math.asin(Math.max(-1, Math.min(1, z2))) / RAD };
}

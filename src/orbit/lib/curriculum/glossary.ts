/**
 * Symbol glossary for formula tooltips.
 *
 * `annotateFormulas` scans every `.formula` block (excluding its `.note`) and
 * wraps recognised symbols in a <span class="fvar" data-tip="…"> that CSS turns
 * into a hover tooltip. One dictionary covers every equation in the course.
 * Tips must not contain double quotes (they land in an HTML attribute).
 */

import type { Lang } from "@/orbit/lib/i18n";

interface GlossEntry {
  variants: string[];
  tip: string;
  de: string;
}

const ENTRIES: GlossEntry[] = [
  // --- multi-character first, so they match before single letters ---
  { variants: ["H₀"], tip: "the Hubble constant, about 70 km/s per megaparsec", de: "die Hubble-Konstante, etwa 70 km/s pro Megaparsec" },
  { variants: ["M☉"], tip: "one solar mass, 1.99 × 10³⁰ kg", de: "eine Sonnenmasse, 1,99 × 10³⁰ kg" },
  { variants: ["L☉"], tip: "the Sun's luminosity, 3.83 × 10²⁶ W", de: "die Leuchtkraft der Sonne, 3,83 × 10²⁶ W" },
  { variants: ["GM"], tip: "the attracting body's mass times G; for Earth 3.986 × 10¹⁴ m³/s²", de: "die Masse des anziehenden Körpers mal G; für die Erde 3,986 × 10¹⁴ m³/s²" },
  { variants: ["δ☉"], tip: "the Sun's declination: +23.4° in June, −23.4° in December", de: "die Deklination der Sonne: +23,4° im Juni, −23,4° im Dezember" },
  { variants: ["Δλ"], tip: "how far a spectral line has shifted", de: "wie weit sich eine Spektrallinie verschoben hat" },

  // --- single letters, boundary-guarded ---
  { variants: ["P"], tip: "orbital period — in years for P² = a³", de: "Umlaufzeit — in Jahren bei P² = a³" },
  { variants: ["a"], tip: "semi-major axis, the orbit's average distance — in AU for P² = a³", de: "große Halbachse, der mittlere Bahnabstand — in AE bei P² = a³" },
  { variants: ["e"], tip: "eccentricity: 0 for a circle, towards 1 for a long ellipse", de: "Exzentrizität: 0 für einen Kreis, gegen 1 für eine lange Ellipse" },
  { variants: ["d"], tip: "distance — or, for the pinhole, the image diameter", de: "Entfernung — oder, bei der Lochkamera, der Bilddurchmesser" },
  { variants: ["c"], tip: "the speed of light, 299,792 km/s", de: "die Lichtgeschwindigkeit, 299.792 km/s" },
  { variants: ["t"], tip: "time", de: "Zeit" },
  { variants: ["v"], tip: "speed — orbital, escape or along the line of sight", de: "Geschwindigkeit — auf der Bahn, zum Entkommen oder entlang der Sichtlinie" },
  { variants: ["r"], tip: "distance from the centre of the attracting mass", de: "Abstand vom Mittelpunkt der anziehenden Masse" },
  { variants: ["λ"], tip: "wavelength, usually in nanometres", de: "Wellenlänge, meist in Nanometern" },
  { variants: ["T"], tip: "temperature, in kelvin", de: "Temperatur, in Kelvin" },
  { variants: ["L"], tip: "luminosity, the total power a star radiates — or, for the pinhole, its distance to the screen", de: "Leuchtkraft, die gesamte Strahlungsleistung eines Sterns — oder, bei der Lochkamera, der Abstand zum Schirm" },
  { variants: ["R"], tip: "radius", de: "Radius" },
  { variants: ["M"], tip: "a mass; in m − M the absolute magnitude; in M = F ÷ f the magnification", de: "eine Masse; in m − M die absolute Helligkeit" },
  { variants: ["m"], tip: "apparent magnitude — or the mass of the smaller body", de: "scheinbare Helligkeit — oder die Masse des kleineren Körpers" },
  { variants: ["G"], tip: "the gravitational constant, 6.674 × 10⁻¹¹ N·m²/kg²", de: "die Gravitationskonstante, 6,674 × 10⁻¹¹ N·m²/kg²" },
  { variants: ["F"], tip: "gravitational force — or the telescope's focal length", de: "Gravitationskraft — oder die Brennweite des Teleskops" },
  { variants: ["f"], tip: "the eyepiece's focal length", de: "die Brennweite des Okulars" },
  { variants: ["V"], tip: "magnification", de: "Vergrößerung" },
  { variants: ["D"], tip: "aperture, the diameter of the main lens or mirror — or the Sun's diameter", de: "Öffnung, der Durchmesser von Hauptlinse oder -spiegel — oder der Durchmesser der Sonne" },
  { variants: ["φ"], tip: "your latitude: positive north, negative south", de: "deine geografische Breite: positiv im Norden, negativ im Süden" },
  { variants: ["δ"], tip: "declination, a star's angle north or south of the celestial equator", de: "Deklination, der Winkel eines Sterns nördlich oder südlich des Himmelsäquators" },
  { variants: ["θ"], tip: "the smallest angle the telescope can resolve", de: "der kleinste Winkel, den das Teleskop auflösen kann" },
  { variants: ["p"], tip: "parallax angle, in arcseconds", de: "Parallaxenwinkel, in Bogensekunden" },
  { variants: ["z"], tip: "redshift, Δλ ÷ λ", de: "Rotverschiebung, Δλ ÷ λ" },
  { variants: ["A"], tip: "albedo, the fraction of starlight reflected straight back", de: "Albedo, der Anteil des Sternlichts, der direkt zurückgeworfen wird" },
];

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

let compiled: { regex: RegExp; lookup: Map<string, GlossEntry> } | null = null;

function compile() {
  if (compiled) return compiled;
  const lookup = new Map<string, GlossEntry>();
  const multi: string[] = [];
  const single: string[] = [];
  for (const entry of ENTRIES) {
    for (const v of entry.variants) {
      lookup.set(v, entry);
      if (v.length === 1) single.push(v);
      else multi.push(v);
    }
  }
  multi.sort((a, b) => b.length - a.length);
  const parts = [
    ...multi.map(esc),
    ...single.map((c) => `(?<![\\w<&/₀-₉⁰-⁹])${esc(c)}(?![\\w>₀-₉⁰-⁹])`),
  ];
  compiled = { regex: new RegExp(parts.join("|"), "g"), lookup };
  return compiled;
}

const UNWRAP = /<span class="fvar" data-tip="[^"]*">([\s\S]*?)<\/span>/g;

/**
 * Wrap known symbols in every `.formula` under `root` with tooltip spans in the
 * given language. Formulas annotated in another language are unwrapped and
 * redone; same-language formulas are skipped.
 */
export function annotateFormulas(root: ParentNode, lang: Lang = "en") {
  const { regex, lookup } = compile();
  root.querySelectorAll<HTMLElement>(".formula").forEach((el) => {
    if (el.dataset.gloss === lang) return;
    if (el.dataset.gloss) {
      el.innerHTML = el.innerHTML.replace(UNWRAP, "$1");
    }
    el.dataset.gloss = lang;
    const html = el.innerHTML;
    const noteAt = html.indexOf('<span class="note"');
    const head = noteAt === -1 ? html : html.slice(0, noteAt);
    const tail = noteAt === -1 ? "" : html.slice(noteAt);
    el.innerHTML =
      head.replace(regex, (m) => {
        const entry = lookup.get(m);
        if (!entry) return m;
        const tip = lang === "de" ? entry.de : entry.tip;
        return `<span class="fvar" data-tip="${tip}">${m}</span>`;
      }) + tail;
  });
}

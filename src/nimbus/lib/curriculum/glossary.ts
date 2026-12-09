/**
 * Symbol glossary for formula tooltips.
 *
 * `annotateFormulas` scans every `.formula` block (excluding its `.note`) and
 * wraps recognised symbols in a <span class="fvar" data-tip="…"> that CSS turns
 * into a hover tooltip. One dictionary covers every equation in the course.
 * Tips must not contain double quotes (they land in an HTML attribute).
 */

import type { Lang } from "@/nimbus/lib/i18n";

interface GlossEntry {
  variants: string[];
  tip: string;
  de: string;
}

const ENTRIES: GlossEntry[] = [
  // --- multi-character first, so they match before single letters ---
  { variants: ["p₀"], tip: "pressure at sea level, 1013 hPa on average", de: "Luftdruck auf Meereshöhe, im Mittel 1013 hPa" },
  { variants: ["δ☉"], tip: "the latitude where the Sun is overhead that day: +23.4° in June, −23.4° in December", de: "die Breite, über der die Sonne an diesem Tag senkrecht steht: +23,4° im Juni, −23,4° im Dezember" },
  { variants: ["Δp"], tip: "pressure difference, in pascals or hectopascals", de: "Druckunterschied, in Pascal oder Hektopascal" },
  { variants: ["Δh"], tip: "height difference, in metres", de: "Höhenunterschied, in Metern" },
  { variants: ["Δn"], tip: "the distance between two isobars, along the ground", de: "der Abstand zweier Isobaren, am Boden gemessen" },
  { variants: ["Δt"], tip: "a time interval", de: "eine Zeitspanne" },
  { variants: ["ΔF"], tip: "radiative forcing: the change in the planet's energy budget, in W/m²", de: "Strahlungsantrieb: die Änderung der Energiebilanz des Planeten, in W/m²" },
  { variants: ["ΔT"], tip: "a temperature change", de: "eine Temperaturänderung" },
  { variants: ["Δf"], tip: "the Doppler shift: the change in the echo's frequency", de: "die Doppler-Verschiebung: die Frequenzänderung des Echos" },
  { variants: ["Δz"], tip: "the thickness of one layer", de: "die Dicke einer Schicht" },
  { variants: ["cₚ"], tip: "the specific heat of air at constant pressure, 1004 J/(kg·K)", de: "die spezifische Wärmekapazität der Luft bei konstantem Druck, 1004 J/(kg·K)" },
  { variants: ["Td"], tip: "the dew point: the temperature at which the air would be saturated", de: "der Taupunkt: die Temperatur, bei der die Luft gesättigt wäre" },
  { variants: ["RH"], tip: "relative humidity: vapour present ÷ the most the air could hold, in %", de: "relative Feuchte: vorhandener Dampf ÷ höchstmöglicher Dampf, in %" },
  { variants: ["eₛ"], tip: "saturation vapour pressure, which depends only on temperature", de: "Sättigungsdampfdruck, der nur von der Temperatur abhängt" },
  { variants: ["Γd"], tip: "the dry adiabatic lapse rate, 9.8 °C per km", de: "der trockenadiabatische Temperaturgradient, 9,8 °C pro km" },
  { variants: ["Γs"], tip: "the saturated (moist) adiabatic lapse rate, about 4–7 °C per km", de: "der feuchtadiabatische Temperaturgradient, etwa 4–7 °C pro km" },
  { variants: ["Γ"], tip: "the environmental lapse rate: how fast the surrounding air cools with height", de: "der Temperaturgradient der Umgebung: wie schnell die umgebende Luft mit der Höhe abkühlt" },
  { variants: ["S₀"], tip: "the solar constant, 1361 W/m² at Earth's distance", de: "die Solarkonstante, 1361 W/m² im Abstand der Erde" },
  { variants: ["Tₑ"], tip: "the effective radiating temperature seen from space", de: "die effektive Strahlungstemperatur, vom All aus gesehen" },
  { variants: ["Tₛ"], tip: "the surface temperature", de: "die Oberflächentemperatur" },
  { variants: ["C₀"], tip: "the reference CO₂ concentration, 280 ppm before industrialisation", de: "die CO₂-Bezugskonzentration, 280 ppm vor der Industrialisierung" },

  // --- single letters, boundary-guarded ---
  { variants: ["p"], tip: "air pressure", de: "Luftdruck" },
  { variants: ["ρ"], tip: "air density, about 1.2 kg/m³ near sea level", de: "Luftdichte, in Bodennähe etwa 1,2 kg/m³" },
  { variants: ["g"], tip: "gravitational acceleration, 9.81 m/s²", de: "Fallbeschleunigung, 9,81 m/s²" },
  { variants: ["h"], tip: "height — or, for the Sun, its elevation above the horizon", de: "Höhe — oder, bei der Sonne, ihre Höhe über dem Horizont" },
  { variants: ["H"], tip: "the scale height, about 8 km", de: "die Skalenhöhe, etwa 8 km" },
  { variants: ["e"], tip: "the actual vapour pressure of the water in the air", de: "der tatsächliche Dampfdruck des Wassers in der Luft" },
  { variants: ["T"], tip: "air temperature", de: "Lufttemperatur" },
  { variants: ["φ"], tip: "latitude: positive north, negative south", de: "geografische Breite: positiv im Norden, negativ im Süden" },
  { variants: ["Ω"], tip: "Earth's rotation rate, 7.29 × 10⁻⁵ per second", de: "die Drehrate der Erde, 7,29 × 10⁻⁵ pro Sekunde" },
  { variants: ["f"], tip: "the Coriolis parameter, 2Ω sin φ", de: "der Coriolis-Parameter, 2Ω sin φ" },
  { variants: ["v"], tip: "wind speed — or, for a radar, the speed towards or away from it", de: "Windgeschwindigkeit — oder, beim Radar, das Tempo auf es zu oder von ihm weg" },
  { variants: ["d"], tip: "distance", de: "Entfernung" },
  { variants: ["t"], tip: "time", de: "Zeit" },
  { variants: ["c"], tip: "the speed of light, 300,000 km/s", de: "die Lichtgeschwindigkeit, 300.000 km/s" },
  { variants: ["σ"], tip: "the Stefan–Boltzmann constant, 5.67 × 10⁻⁸ W/(m²·K⁴)", de: "die Stefan-Boltzmann-Konstante, 5,67 × 10⁻⁸ W/(m²·K⁴)" },
  { variants: ["α"], tip: "albedo, the fraction of sunlight reflected", de: "Albedo, der zurückgeworfene Anteil des Sonnenlichts" },
  { variants: ["ε"], tip: "the share of the surface's infrared the atmosphere absorbs (0 to 1)", de: "der Anteil der Infrarotstrahlung des Bodens, den die Atmosphäre schluckt (0 bis 1)" },
  { variants: ["λ"], tip: "the radar wavelength — or, in climate, the sensitivity parameter: warming per W/m² of forcing", de: "die Radarwellenlänge — oder, beim Klima, der Sensitivitätsparameter: Erwärmung pro W/m² Antrieb" },
  { variants: ["r"], tip: "range: the distance from the radar", de: "Entfernung vom Radar" },
  { variants: ["a"], tip: "acceleration", de: "Beschleunigung" },
  { variants: ["w"], tip: "the updraft speed", de: "die Aufwindgeschwindigkeit" },
  { variants: ["C"], tip: "the CO₂ concentration, in ppm", de: "die CO₂-Konzentration, in ppm" },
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

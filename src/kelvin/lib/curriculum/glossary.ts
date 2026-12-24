/**
 * Symbol glossary for formula tooltips.
 *
 * `annotateFormulas` scans every `.formula` block (excluding its `.note`) and
 * wraps recognised symbols in a <span class="fvar" data-tip="…"> that CSS turns
 * into a hover tooltip. One dictionary covers every equation in the course.
 * Tips must not contain double quotes (they land in an HTML attribute).
 */

import type { Lang } from "@/kelvin/lib/i18n";

interface GlossEntry {
  variants: string[];
  tip: string;
  de: string;
}

const ENTRIES: GlossEntry[] = [
  { variants: ["ΔU"], tip: "the change of internal energy, in joules", de: "die Änderung der inneren Energie, in Joule" },
  { variants: ["ΔS_total", "ΔS_gesamt"], tip: "the entropy change of everything involved, taken together", de: "die Entropieänderung von allem Beteiligten zusammen" },
  { variants: ["ΔS"], tip: "the change of entropy, in joules per kelvin", de: "die Änderung der Entropie, in Joule pro Kelvin" },
  { variants: ["ΔT"], tip: "the temperature change or difference, in kelvin", de: "die Temperaturänderung oder -differenz, in Kelvin" },
  { variants: ["ΔG"], tip: "the change of Gibbs free energy: negative means the process runs by itself", de: "die Änderung der freien Enthalpie (Gibbs-Energie): negativ heißt, der Vorgang läuft von selbst" },
  { variants: ["ΔH"], tip: "the change of enthalpy: the heat taken in at constant pressure", de: "die Änderung der Enthalpie: die bei konstantem Druck aufgenommene Wärme" },
  { variants: ["ΔV"], tip: "the change of volume, in cubic metres", de: "die Volumenänderung, in Kubikmetern" },
  { variants: ["Q_h"], tip: "the heat exchanged with the hot side per cycle: taken in by an engine, delivered by a heat pump", de: "die Wärme, die pro Umlauf auf der warmen Seite abgegeben wird" },
  { variants: ["Q_zu"], tip: "the heat taken in from the hot reservoir per cycle", de: "die Wärme, die pro Umlauf aus dem heißen Reservoir aufgenommen wird" },
  { variants: ["Q_ab"], tip: "the heat given off to the cold reservoir per cycle", de: "die Wärme, die pro Umlauf an das kalte Reservoir abgegeben wird" },
  { variants: ["Q_c", "Q_k"], tip: "the heat exchanged with the cold side per cycle: given off by an engine, taken in by a fridge", de: "die Wärme, die pro Umlauf der kalten Seite entnommen wird" },
  { variants: ["T_h"], tip: "the absolute temperature of the hot reservoir, in kelvin", de: "die absolute Temperatur des heißen Reservoirs (der warmen Seite), in Kelvin" },
  { variants: ["T_c", "T_k"], tip: "the absolute temperature of the cold reservoir, in kelvin", de: "die absolute Temperatur des kalten Reservoirs (der kalten Seite), in Kelvin" },
  { variants: ["T₀"], tip: "the absolute temperature of the surroundings", de: "die absolute Temperatur der Umgebung" },
  { variants: ["r_p"], tip: "the pressure ratio: highest pressure divided by lowest", de: "das Druckverhältnis: höchster Druck geteilt durch niedrigsten" },
  { variants: ["c_p"], tip: "the specific heat at constant pressure", de: "die spezifische Wärmekapazität bei konstantem Druck" },
  { variants: ["⟨v²⟩"], tip: "the mean of the squared speeds of the particles", de: "der Mittelwert der quadrierten Geschwindigkeiten der Teilchen" },
  { variants: ["Q"], tip: "heat: energy that flows because of a temperature difference, in joules; positive when it enters", de: "Wärme: Energie, die wegen eines Temperaturunterschieds fließt, in Joule; positiv, wenn sie hineinfließt" },
  { variants: ["W"], tip: "work in joules (positive when done by the gas); in S = k · ln W the number of microstates", de: "Arbeit in Joule (positiv, wenn das Gas sie verrichtet); in S = k · ln W die Zahl der Mikrozustände" },
  { variants: ["T"], tip: "the absolute temperature, in kelvin", de: "die absolute Temperatur, in Kelvin" },
  { variants: ["p"], tip: "the pressure, in pascals", de: "der Druck, in Pascal" },
  { variants: ["V"], tip: "the volume, in cubic metres", de: "das Volumen, in Kubikmetern" },
  { variants: ["n"], tip: "the amount of substance, in moles", de: "die Stoffmenge, in Mol" },
  { variants: ["N"], tip: "the number of particles", de: "die Zahl der Teilchen" },
  { variants: ["R"], tip: "the gas constant, 8.314 J/(mol·K)", de: "die Gaskonstante, 8,314\u00a0J/(mol·K)" },
  { variants: ["k"], tip: "the Boltzmann constant, 1.381 × 10⁻²³ J/K", de: "die Boltzmann-Konstante, 1,381 × 10⁻²³ J/K" },
  { variants: ["m"], tip: "the mass, in kilograms", de: "die Masse, in Kilogramm" },
  { variants: ["c"], tip: "the specific heat capacity, in J/(kg·K)", de: "die spezifische Wärmekapazität, in J/(kg·K)" },
  { variants: ["L"], tip: "the specific latent heat, in J/kg", de: "die spezifische Umwandlungswärme (latente Wärme), in J/kg" },
  { variants: ["S"], tip: "the entropy, in joules per kelvin", de: "die Entropie, in Joule pro Kelvin" },
  { variants: ["G"], tip: "the Gibbs free energy, H − T·S", de: "die freie Enthalpie (Gibbs-Energie), H − T·S" },
  { variants: ["H"], tip: "the enthalpy, U + p·V", de: "die Enthalpie, U + p·V" },
  { variants: ["A"], tip: "the area, in square metres", de: "die Fläche, in Quadratmetern" },
  { variants: ["P"], tip: "the power: energy per second, in watts", de: "die Leistung: Energie pro Sekunde, in Watt" },
  { variants: ["g"], tip: "the gravitational acceleration, 9.81 m/s²", de: "die Fallbeschleunigung, 9,81\u00a0m/s²" },
  { variants: ["r"], tip: "the compression ratio: largest volume divided by smallest", de: "das Verdichtungsverhältnis: größtes Volumen geteilt durch kleinstes" },
  { variants: ["η"], tip: "the efficiency: work delivered divided by heat taken in", de: "der Wirkungsgrad: abgegebene Arbeit geteilt durch aufgenommene Wärme" },
  { variants: ["γ"], tip: "the ratio of the heat capacities at constant pressure and constant volume: 5/3 for single atoms, 1.4 for air", de: "das Verhältnis der Wärmekapazitäten bei konstantem Druck und konstantem Volumen: 5/3 für einzelne Atome, 1,4 für Luft" },
  { variants: ["σ"], tip: "the Stefan–Boltzmann constant, 5.67 × 10⁻⁸ W/(m²·K⁴)", de: "die Stefan-Boltzmann-Konstante, 5,67 × 10⁻⁸ W/(m²·K⁴)" },
  { variants: ["ε"], tip: "the emissivity: 1 for a perfect black body, near 0 for polished metal", de: "der Emissionsgrad: 1 für einen idealen schwarzen Körper, nahe 0 für poliertes Metall" },
  { variants: ["λ"], tip: "the thermal conductivity in W/(m·K); in Wien's law the wavelength", de: "die Wärmeleitfähigkeit in W/(m·K); im Wienschen Gesetz die Wellenlänge" },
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

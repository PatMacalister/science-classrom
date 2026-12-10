/**
 * Symbol glossary for formula tooltips.
 *
 * `annotateFormulas` scans every `.formula` block (excluding its `.note`) and
 * wraps recognised symbols in a <span class="fvar" data-tip="…"> that CSS turns
 * into a hover tooltip. One dictionary covers every equation in the course.
 * Tips must not contain double quotes (they land in an HTML attribute).
 */

import type { Lang } from "@/strata/lib/i18n";

interface GlossEntry {
  variants: string[];
  tip: string;
  de: string;
}

const ENTRIES: GlossEntry[] = [
  // --- multi-character first, so they match before single letters ---
  { variants: ["t½"], tip: "the half-life: the time for half of the parent atoms to decay", de: "die Halbwertszeit: die Zeit, in der die Hälfte der Mutteratome zerfällt" },
  { variants: ["N₀"], tip: "the number of parent atoms when the clock started", de: "die Zahl der Mutteratome beim Start der Uhr" },
  { variants: ["D/P"], tip: "daughter atoms per remaining parent atom — the ratio a lab measures", de: "Tochteratome pro verbliebenem Mutteratom — das Verhältnis, das ein Labor misst" },
  { variants: ["m_air"], tip: "the sample's mass weighed in air", de: "die Masse der Probe, an der Luft gewogen" },
  { variants: ["m_water"], tip: "the sample's apparent mass while hanging under water", de: "die scheinbare Masse der Probe, unter Wasser hängend" },
  { variants: ["Δt"], tip: "the lag between the P and the S arrival, in seconds", de: "der Abstand zwischen P- und S-Einsatz, in Sekunden" },
  { variants: ["log₂"], tip: "logarithm base 2: how many halvings fit", de: "Logarithmus zur Basis 2: wie viele Halbierungen hineinpassen" },
  { variants: ["ELA"], tip: "equilibrium-line altitude: where a year's snowfall exactly balances a year's melt", de: "Höhe der Gleichgewichtslinie: wo der Schneefall eines Jahres die Schmelze eines Jahres genau ausgleicht" },

  // --- single letters, boundary-guarded ---
  { variants: ["N"], tip: "parent atoms still left now", de: "jetzt noch vorhandene Mutteratome" },
  { variants: ["t"], tip: "time — here, the age of the sample", de: "Zeit — hier das Alter der Probe; in der Abflussformel die mittlere Wassertiefe" },
  { variants: ["ρ"], tip: "density, in g/cm³ (water = 1)", de: "Dichte, in g/cm³ (Wasser = 1)" },
  { variants: ["Q"], tip: "discharge or flow: water volume passing per unit time — m³/s for a river, m³/day in Darcy’s law", de: "Abfluss oder Durchfluss: durchfließendes Wasservolumen pro Zeit — m³/s beim Fluss, m³/Tag im Darcy-Gesetz" },
  { variants: ["K"], tip: "hydraulic conductivity: how easily water moves through the rock, in m/day", de: "Durchlässigkeitsbeiwert: wie leicht Wasser durch das Gestein fließt, in m/Tag" },
  { variants: ["A"], tip: "cross-sectional area the water flows through, in m²", de: "durchflossene Querschnittsfläche, in m²" },
  { variants: ["i"], tip: "hydraulic gradient: drop in water-table height per metre travelled", de: "hydraulischer Gradient: Gefälle des Grundwasserspiegels pro Meter Fließweg" },
  { variants: ["n"], tip: "porosity: the fraction of the rock that is open space", de: "Porosität: der Anteil des Gesteins, der Hohlraum ist" },
  { variants: ["w"], tip: "channel width, in metres", de: "Gerinnebreite, in Metern" },
  { variants: ["d"], tip: "distance — or, in a channel, mean water depth", de: "Entfernung — oder, im Gerinne, mittlere Wassertiefe" },
  { variants: ["v"], tip: "speed — of a plate, a wave or the water", de: "Geschwindigkeit — einer Platte, einer Welle oder des Wassers" },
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
  const alternatives = [
    ...multi.map(esc),
    ...single.map((c) => `(?<![\\w<&/₀-₉⁰-⁹])${esc(c)}(?![\\w>₀-₉⁰-⁹])`),
  ];
  compiled = { regex: new RegExp(alternatives.join("|"), "g"), lookup };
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

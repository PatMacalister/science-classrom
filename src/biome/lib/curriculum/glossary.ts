/**
 * Symbol glossary for formula tooltips.
 *
 * `annotateFormulas` scans every `.formula` block (excluding its `.note`) and
 * wraps recognised symbols in a <span class="fvar" data-tip="…"> that CSS turns
 * into a hover tooltip. One dictionary covers every equation in the course.
 * Tips must not contain double quotes (they land in an HTML attribute).
 */

import type { Lang } from "@/biome/lib/i18n";

interface GlossEntry {
  variants: string[];
  tip: string;
  de: string;
}

const ENTRIES: GlossEntry[] = [
  // --- multi-character first, so they match before single letters ---
  { variants: ["dN/dt"], tip: "the change in population size per unit of time", de: "die Änderung der Populationsgröße pro Zeiteinheit" },
  { variants: ["dP/dt"], tip: "the change in the number of predators per unit of time", de: "die Änderung der Räuberzahl pro Zeiteinheit" },
  { variants: ["NPP"], tip: "net primary production: what producers store after their own respiration", de: "Nettoprimärproduktion: was Produzenten nach Abzug ihrer eigenen Atmung speichern" },
  { variants: ["GPP", "BPP"], tip: "gross primary production: all the energy fixed by photosynthesis", de: "Bruttoprimärproduktion: die gesamte durch Fotosynthese gebundene Energie" },
  { variants: ["MSY"], tip: "maximum sustainable yield: the largest harvest that could in theory be taken every year", de: "maximaler Dauerertrag: die größte Ernte, die theoretisch jedes Jahr möglich wäre" },
  { variants: ["2pq"], tip: "the share of heterozygous individuals (Aa)", de: "der Anteil der heterozygoten Individuen (Aa)" },
  { variants: ["p²"], tip: "the share of individuals with genotype AA", de: "der Anteil der Individuen mit dem Genotyp AA" },
  { variants: ["q²"], tip: "the share of individuals with genotype aa", de: "der Anteil der Individuen mit dem Genotyp aa" },
  { variants: ["h²"], tip: "heritability: the share of the variation that is passed on, between 0 and 1", de: "Heritabilität: der Anteil der Variation, der vererbt wird, zwischen 0 und 1" },
  { variants: ["H′"], tip: "the Shannon index of diversity", de: "der Shannon-Index der Diversität" },
  { variants: ["J′"], tip: "evenness: the Shannon index as a share of its highest possible value", de: "Evenness (Gleichverteilung): der Shannon-Index als Anteil seines Höchstwerts" },
  { variants: ["pᵢ"], tip: "the share of species i among all individuals", de: "der Anteil der Art i an allen Individuen" },
  { variants: ["N₀"], tip: "the population size at the start", de: "die Populationsgröße zu Beginn" },
  { variants: ["H₀"], tip: "the share of heterozygotes at the start", de: "der Anteil der Heterozygoten zu Beginn" },
  { variants: ["ln"], tip: "the natural logarithm", de: "der natürliche Logarithmus" },
  // --- single letters ---
  { variants: ["N"], tip: "the number of individuals: the size of the population, or the total counted in a sample", de: "die Zahl der Individuen: die Populationsgröße oder die Gesamtzahl einer Stichprobe" },
  { variants: ["K"], tip: "the carrying capacity: the largest population the environment supports in the long run", de: "die Kapazitätsgrenze: die größte Population, die die Umwelt auf Dauer trägt" },
  { variants: ["r"], tip: "the growth rate per individual, per year", de: "die Wachstumsrate pro Individuum und Jahr" },
  { variants: ["P"], tip: "the number of predators", de: "die Zahl der Räuber" },
  { variants: ["R"], tip: "the response to selection: the shift of the mean in the next generation", de: "der Selektionserfolg: die Verschiebung des Mittelwerts in der nächsten Generation" },
  { variants: ["S"], tip: "in the species–area formula the number of species; in R = h²·S the selection differential", de: "in der Arten-Areal-Formel die Artenzahl; in R = h²·S die Selektionsdifferenz" },
  { variants: ["A"], tip: "the area, here in km²", de: "die Fläche, hier in km²" },
  { variants: ["z"], tip: "the exponent of the species–area relationship, mostly 0.2 to 0.35 for islands", de: "der Exponent der Arten-Areal-Beziehung, bei Inseln meist 0,2 bis 0,35" },
  { variants: ["D"], tip: "the probability that two individuals drawn at random belong to the same kind", de: "die Wahrscheinlichkeit, dass zwei zufällig gezogene Individuen zur selben Art gehören" },
  { variants: ["p"], tip: "the frequency of allele A", de: "die Häufigkeit des Allels A" },
  { variants: ["q"], tip: "the frequency of allele a", de: "die Häufigkeit des Allels a" },
  { variants: ["Σ"], tip: "the sum over all species or groups", de: "die Summe über alle Arten oder Gruppen" },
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

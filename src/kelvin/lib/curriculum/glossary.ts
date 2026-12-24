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
  // --- multi-character first, so they match before single letters ---
  { variants: ["x̄"], tip: "the sample mean: the sum of the values divided by their number", de: "der Mittelwert der Stichprobe: die Summe der Werte geteilt durch ihre Anzahl" },
  { variants: ["ȳ"], tip: "the mean of the y values", de: "der Mittelwert der y-Werte" },
  { variants: ["ŷ"], tip: "the value the line predicts for y", de: "der Wert, den die Gerade für y vorhersagt" },
  { variants: ["SE"], tip: "the standard error: the standard deviation of a statistic across samples", de: "der Standardfehler: die Standardabweichung einer Kennzahl über Stichproben hinweg" },
  { variants: ["IQR"], tip: "the interquartile range: third quartile minus first quartile", de: "der Quartilsabstand (Interquartilsabstand): drittes Quartil minus erstes Quartil" },
  { variants: ["χ²"], tip: "chi-square: the summed squared gaps between observed and expected counts, each divided by the expected count", de: "Chi-Quadrat: die aufsummierten quadrierten Abstände zwischen beobachteten und erwarteten Häufigkeiten, jeweils geteilt durch die erwartete" },
  { variants: ["H₀"], tip: "the null hypothesis: no effect, no difference", de: "die Nullhypothese: kein Effekt, kein Unterschied" },
  { variants: ["σ²"], tip: "the variance of the population", de: "die Varianz der Grundgesamtheit" },
  { variants: ["s²"], tip: "the variance of the sample, with n − 1 in the denominator", de: "die Varianz der Stichprobe, mit n − 1 im Nenner" },
  { variants: ["Σ"], tip: "sum over all values", de: "Summe über alle Werte" },
  // --- single letters ---
  { variants: ["μ"], tip: "the mean of the population (or of the distribution)", de: "der Mittelwert der Grundgesamtheit (oder der Verteilung)" },
  { variants: ["σ"], tip: "the standard deviation of the population (or of the distribution)", de: "die Standardabweichung der Grundgesamtheit (oder der Verteilung)" },
  { variants: ["n"], tip: "the number of observations or trials", de: "die Zahl der Beobachtungen oder Versuche" },
  { variants: ["p"], tip: "a probability or a proportion, between 0 and 1", de: "eine Wahrscheinlichkeit oder ein Anteil, zwischen 0 und 1" },
  { variants: ["z"], tip: "the z-score: distance from the mean in standard deviations", de: "der z-Wert: Abstand vom Mittelwert in Standardabweichungen" },
  { variants: ["r"], tip: "the correlation coefficient, between −1 and +1", de: "der Korrelationskoeffizient, zwischen −1 und +1" },
  { variants: ["k"], tip: "the number of successes, or the number of things chosen", de: "die Zahl der Erfolge oder die Zahl der ausgewählten Dinge" },
  { variants: ["α"], tip: "the significance level: the accepted probability of a false alarm", de: "das Signifikanzniveau: die hingenommene Wahrscheinlichkeit eines Fehlalarms" },
  { variants: ["β"], tip: "the probability of missing an effect that exists", de: "die Wahrscheinlichkeit, einen vorhandenen Effekt zu übersehen" },
  { variants: ["λ"], tip: "the average number of events per interval", de: "die mittlere Zahl der Ereignisse pro Abschnitt" },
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

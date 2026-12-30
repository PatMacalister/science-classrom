/**
 * Symbol glossary for formula tooltips.
 *
 * `annotateFormulas` scans every `.formula` block (excluding its `.note`) and
 * wraps recognised symbols in a <span class="fvar" data-tip="…"> that CSS turns
 * into a hover tooltip. One dictionary covers every equation in the course.
 * Tips must not contain double quotes (they land in an HTML attribute).
 */

import type { Lang } from "@/carbon/lib/i18n";

interface GlossEntry {
  variants: string[];
  tip: string;
  de: string;
}

const ENTRIES: GlossEntry[] = [
  { variants: ["E_a", "E_A"], tip: "the activation energy: the height of the hill between starting materials and products, in kJ/mol", de: "die Aktivierungsenergie: die Höhe des Bergs zwischen Ausgangsstoffen und Produkten, in kJ/mol" },
  { variants: ["ΔH"], tip: "the enthalpy change: negative when the reaction gives off heat", de: "die Enthalpieänderung: negativ, wenn die Reaktion Wärme abgibt" },
  { variants: ["DBE", "DBÄ"], tip: "the number of rings plus double bonds (a triple bond counts twice)", de: "die Zahl der Ringe plus Doppelbindungen (eine Dreifachbindung zählt doppelt)" },
  { variants: ["R′", "R'"], tip: "a second carbon chain, which may differ from R", de: "eine zweite Kohlenstoffkette, die sich von R unterscheiden kann" },
  { variants: ["Nu"], tip: "a nucleophile: a particle that brings an electron pair", de: "ein Nukleophil: ein Teilchen, das ein Elektronenpaar mitbringt" },
  { variants: ["R"], tip: "any carbon chain: the rest of the molecule (in the Arrhenius equation: the gas constant, 8.314 J/(mol·K))", de: "eine beliebige Kohlenstoffkette: der Rest des Moleküls (in der Arrhenius-Gleichung: die Gaskonstante, 8,314\u00a0J/(mol·K))" },
  { variants: ["X"], tip: "a halogen: F, Cl, Br or I", de: "ein Halogen: F, Cl, Br oder I" },
  { variants: ["M"], tip: "the molar mass, in grams per mole", de: "die molare Masse, in Gramm pro Mol" },
  { variants: ["n"], tip: "a whole number: how many carbon atoms, or how many repeating units", de: "eine ganze Zahl: wie viele Kohlenstoffatome oder wie viele Wiederholeinheiten" },
  { variants: ["m"], tip: "the mass, in grams", de: "die Masse, in Gramm" },
  { variants: ["k"], tip: "the rate constant: how fast the reaction runs at given concentrations", de: "die Geschwindigkeitskonstante: wie schnell die Reaktion bei gegebenen Konzentrationen abläuft" },
  { variants: ["A"], tip: "the frequency factor: how often the particles meet in a suitable orientation", de: "der Häufigkeitsfaktor: wie oft die Teilchen in geeigneter Ausrichtung zusammentreffen" },
  { variants: ["T"], tip: "the absolute temperature, in kelvin", de: "die absolute Temperatur, in Kelvin" },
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

/* Subscripts: the monospace face has no subscript glyphs, so they are marked up instead of left to a fallback font. */
const SUB_CHARS = "₀₁₂₃₄₅₆₇₈₉ₙ₊₋";
const SUB_PLAIN = "0123456789n+−";
const toSub = (html: string) => html.replace(/[₀-₉ₙ₊₋]+/g, (m) => `<sub class="fs">${[...m].map((c) => SUB_PLAIN[SUB_CHARS.indexOf(c)]).join("")}</sub>`);
const fromSub = (html: string) => html.replace(/<sub class="fs">([^<]*)<\/sub>/g, (_, t: string) => [...t].map((c) => SUB_CHARS[SUB_PLAIN.indexOf(c)]).join(""));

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
      el.innerHTML = fromSub(el.innerHTML).replace(UNWRAP, "$1");
    }
    el.dataset.gloss = lang;
    const html = el.innerHTML;
    const noteAt = html.indexOf('<span class="note"');
    const head = noteAt === -1 ? html : html.slice(0, noteAt);
    const tail = noteAt === -1 ? "" : html.slice(noteAt);
    el.innerHTML =
      toSub(
        head.replace(regex, (m) => {
          const entry = lookup.get(m);
          if (!entry) return m;
          const tip = lang === "de" ? entry.de : entry.tip;
          return `<span class="fvar" data-tip="${tip}">${m}</span>`;
        }),
      ) + tail;
  });
}

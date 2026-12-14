/**
 * Symbol glossary for formula tooltips.
 *
 * `annotateFormulas` scans every `.formula` block (excluding its `.note`) and
 * wraps recognised symbols in a <span class="fvar" data-tip="…"> that CSS turns
 * into a hover tooltip. One dictionary covers every equation in the course.
 * Tips must not contain double quotes (they land in an HTML attribute).
 */

import type { Lang } from "@/kernel/lib/i18n";

interface GlossEntry {
  variants: string[];
  tip: string;
  de: string;
}

const ENTRIES: GlossEntry[] = [
  // --- multi-character first, so they match before single letters ---
  { variants: ["log₂"], tip: "the logarithm to base 2: how many times a number can be halved before reaching 1", de: "der Logarithmus zur Basis 2: wie oft sich eine Zahl halbieren lässt, bis 1 erreicht ist" },
  { variants: ["2ⁿ"], tip: "two to the power n: doubles every time n grows by one", de: "zwei hoch n: verdoppelt sich jedes Mal, wenn n um eins wächst" },
  { variants: ["n²"], tip: "n times n: four times as much when n doubles", de: "n mal n: das Vierfache, wenn n sich verdoppelt" },
  { variants: ["n!"], tip: "n factorial: 1 · 2 · 3 · … · n", de: "n Fakultät: 1 · 2 · 3 · … · n" },
  { variants: ["mod"], tip: "the remainder after division: 17 mod 5 is 2", de: "der Rest bei der Division: 17 mod 5 ist 2" },
  // --- single letters ---
  { variants: ["n"], tip: "the size of the input: the number of items, bits or cities", de: "die Größe der Eingabe: die Zahl der Elemente, Bits oder Städte" },
  { variants: ["O"], tip: "big-O: the growth rate of the step count for large inputs, ignoring constant factors", de: "Groß-O: die Wachstumsrate der Schrittzahl bei großen Eingaben, ohne konstante Faktoren" },
  { variants: ["m"], tip: "the number of slots in the hash table, or the length of the second word", de: "die Zahl der Plätze in der Hashtabelle oder die Länge des zweiten Wortes" },
  { variants: ["α"], tip: "the load factor: stored keys divided by slots", de: "der Füllgrad: gespeicherte Schlüssel geteilt durch Plätze" },
  { variants: ["V"], tip: "the number of nodes (vertices) of the graph", de: "die Zahl der Knoten des Graphen" },
  { variants: ["E"], tip: "the number of edges of the graph", de: "die Zahl der Kanten des Graphen" },
  { variants: ["p"], tip: "a prime number that everyone may know", de: "eine Primzahl, die jeder kennen darf" },
  { variants: ["g"], tip: "the public base whose powers are taken", de: "die öffentliche Basis, deren Potenzen gebildet werden" },
  { variants: ["h"], tip: "the estimate of the cost still to come (the heuristic)", de: "die Schätzung der noch ausstehenden Kosten (die Heuristik)" },
  { variants: ["f"], tip: "the priority A* sorts by: cost so far plus the estimate", de: "die Priorität, nach der A* sortiert: bisherige Kosten plus Schätzung" },
  { variants: ["H"], tip: "the entropy: the average information per symbol, in bits", de: "die Entropie: die mittlere Information pro Zeichen, in Bit" },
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

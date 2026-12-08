/**
 * Symbol glossary for formula tooltips.
 *
 * `annotateFormulas` scans every `.formula` block (excluding its `.note`) and
 * wraps recognised terms in a <span class="fvar" data-tip="…"> that CSS turns
 * into a hover tooltip. Saga's "formulas" are mostly story recipes and a few
 * honest pieces of arithmetic (act proportions, word counts, drafting days),
 * so the dictionary is short. Tips must not contain double quotes (they land
 * in an HTML attribute).
 */

import type { Lang } from "@/saga/lib/i18n";

interface GlossEntry {
  variants: string[];
  tip: string;
  de: string;
}

const ENTRIES: GlossEntry[] = [
  // --- multi-character first, so they match before single letters ---
  { variants: ["words/day", "Wörter/Tag"], tip: "your daily target, counted on writing days only", de: "dein Tagesziel, nur an Schreibtagen gezählt" },
  { variants: ["writing days", "Schreibtage"], tip: "days you actually write — the calendar minus days off", de: "Tage, an denen du wirklich schreibst — Kalender minus freie Tage" },
  { variants: ["total words", "Gesamtwörter"], tip: "the target length of the finished draft", de: "die Ziellänge der fertigen Rohfassung" },
  { variants: ["running time", "Laufzeit"], tip: "the length of the whole story, in minutes or pages", de: "die Länge der ganzen Geschichte, in Minuten oder Seiten" },
  { variants: ["WANT", "WUNSCH"], tip: "what the character consciously goes after", de: "was die Figur bewusst anstrebt" },
  { variants: ["OBSTACLE", "HINDERNIS"], tip: "what stands in the way — a person, a force, or the character themselves", de: "was im Weg steht — ein Mensch, eine Macht oder die Figur selbst" },
  { variants: ["CHANGE", "WANDEL"], tip: "how the character or their situation is different at the end", de: "worin sich Figur oder Lage am Ende unterscheiden" },
  { variants: ["GOAL", "ZIEL"], tip: "what the viewpoint character wants in this scene", de: "was die Perspektivfigur in dieser Szene will" },
  { variants: ["CONFLICT", "KONFLIKT"], tip: "the resistance the goal runs into", de: "der Widerstand, auf den das Ziel trifft" },
  { variants: ["DISASTER", "DESASTER"], tip: "the scene ends worse than it began", de: "die Szene endet schlimmer, als sie begann" },
];

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

let compiled: { regex: RegExp; lookup: Map<string, GlossEntry> } | null = null;

function compile() {
  if (compiled) return compiled;
  const lookup = new Map<string, GlossEntry>();
  const variants: string[] = [];
  for (const entry of ENTRIES) {
    for (const v of entry.variants) {
      lookup.set(v, entry);
      variants.push(v);
    }
  }
  variants.sort((a, b) => b.length - a.length);
  // word-boundary guarded so "ZIEL" never matches inside "ZIELE…"
  const parts = variants.map((v) => `(?<![\\wÄÖÜäöüß])${esc(v)}(?![\\wÄÖÜäöüß])`);
  compiled = { regex: new RegExp(parts.join("|"), "g"), lookup };
  return compiled;
}

const UNWRAP = /<span class="fvar" data-tip="[^"]*">([\s\S]*?)<\/span>/g;

/**
 * Wrap known terms in every `.formula` under `root` with tooltip spans in the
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

import type { Unit } from "./types";

/**
 * Presentation metadata for the course tiers. Units map to a tier via their
 * `track` field (no track = core). The home page renders one collapsible
 * block per tier, in this order. Display strings live in i18n.tsx; these are
 * the English fallback.
 */
export interface TierInfo {
  id: string;
  name: string;
  tagline: string;
}

export const TIERS: TierInfo[] = [
  {
    id: "core",
    name: "Core Course",
    tagline:
      "Information, algorithms and the machine — bits, text and compression, searching and sorting, how a program runs, the call stack and growth rates, arrays, lists and hash tables, ending with a card-sort race at your own table.",
  },
  {
    id: "advanced",
    name: "Advanced Course",
    tagline:
      "Structures, networks and limits — trees, graph search and dynamic programming, packets, the web and cryptography, concurrency and what computers cannot do quickly or at all, ending with your own program for the tiny machine.",
  },
];

export function tierIdOf(unit: Unit | undefined): string {
  return unit?.track ?? "core";
}

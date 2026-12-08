import type { Unit } from "./types";

/**
 * Presentation metadata for the course tiers. Units map to a tier via their
 * `track` field (no track = core). The home page renders one collapsible
 * block per tier, in this order. Display strings live in i18n.tsx; these are
 * the English fallback.
 *
 * Saga is one course with branches: the core tier is storytelling in
 * general, and each further tier is a branch that builds on it — the novel
 * branch rides the existing "advanced" track. Further branches (screenwriting,
 * short fiction…) would be appended here with their own track id and i18n
 * keys; nothing else assumes a fixed number of tiers.
 */
export interface TierInfo {
  id: string;
  name: string;
  tagline: string;
}

export const TIERS: TierInfo[] = [
  {
    id: "core",
    name: "Storytelling",
    tagline:
      "How any story works — want and obstacle, cause and effect, character, tension and structure — ending with a story you tell aloud to a real listener.",
  },
  {
    id: "advanced",
    name: "Novel Writing",
    tagline:
      "From a story to a book — premise, viewpoint, cast, outline, the long middle and the discipline of drafting and revising, ending with your first chapter written.",
  },
];

export function tierIdOf(unit: Unit | undefined): string {
  return unit?.track ?? "core";
}

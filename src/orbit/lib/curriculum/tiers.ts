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
      "The sky you can see — the turning sphere, the seasons, the Moon, the Solar System, orbits and telescopes, ending with a night of real observing.",
  },
  {
    id: "advanced",
    name: "Advanced Course",
    tagline:
      "The universe you have to infer — distances, the lives and deaths of stars, galaxies, the Big Bang and other worlds, ending with the sky measured by hand.",
  },
];

export function tierIdOf(unit: Unit | undefined): string {
  return unit?.track ?? "core";
}

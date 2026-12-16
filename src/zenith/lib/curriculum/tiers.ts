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
    name: "Core Tour",
    tagline:
      "The upper level — the lawn with its monument and sphere of rings, the pendulum and the painted ceiling of the rotunda, the Hall of the Eye with camera obscura, telescopes and Tesla coil, and the Hall of the Sky with seasons, Moon, tides, the solar telescope, spectra and the diagram of the stars, ending with a shadow measurement of your own.",
  },
  {
    id: "advanced",
    name: "Advanced Tour",
    tagline:
      "The domes and the lower level — the refractor and the planetarium, the corridor of cosmic time, meteorites, particle tracks and the Moon globe, planets to scale, a wall full of galaxies and the seismographs, ending with a planned night under the real sky.",
  },
];

export function tierIdOf(unit: Unit | undefined): string {
  return unit?.track ?? "core";
}

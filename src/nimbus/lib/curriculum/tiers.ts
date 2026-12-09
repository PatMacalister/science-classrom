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
      "The weather outside your window — air and sunlight, water and clouds, wind, and the highs, lows and fronts that carry it all, ending with a weather station of your own.",
  },
  {
    id: "advanced",
    name: "Advanced Course",
    tagline:
      "Storms, forecasts and climate — stability, thunderstorms and hurricanes, how forecasts are made and scored, and the energy balance of a warming planet, ending with forecasts of your own.",
  },
];

export function tierIdOf(unit: Unit | undefined): string {
  return unit?.track ?? "core";
}

"use client";

import { useLang } from "@/spark/lib/i18n";
import { LAB_DE } from "@/spark/lib/labStrings";

/**
 * Lab-string lookup for text a lab renders itself (button captions, row
 * labels, readout sentences). Subscribes to the language so the lab
 * re-renders on a switch; unknown strings pass through unchanged.
 */
export function useTl(): (s: string) => string {
  const { lang } = useLang();
  return lang === "de" ? (s: string) => LAB_DE[s] ?? s : (s: string) => s;
}

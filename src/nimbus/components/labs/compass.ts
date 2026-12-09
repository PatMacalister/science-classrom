import { useLang } from "@/nimbus/lib/i18n";

/** Compass letters: E is "O" (Ost) in German. Kept out of the lab dictionary
 *  on purpose, so a lone "E" elsewhere can never be turned into "O". */
export function useCompass() {
  const { lang } = useLang();
  return (d: "N" | "E" | "S" | "W") => (d === "E" && lang === "de" ? "O" : d);
}

/** Pressure-centre letters for weather maps: a high is "H" in both languages,
 *  a low is "L" in English and "T" (Tief) on German maps. Also kept out of the
 *  lab dictionary, for the same reason as the compass letters. */
export function usePressureLetter() {
  const { lang } = useLang();
  return (kind: "high" | "low") => (kind === "high" ? "H" : lang === "de" ? "T" : "L");
}

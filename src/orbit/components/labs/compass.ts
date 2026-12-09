import { useLang } from "@/orbit/lib/i18n";

/** Compass letters: E is "O" (Ost) in German. Kept out of the lab dictionary
 *  on purpose, so a lone "E" elsewhere can never be turned into "O". */
export function useCompass() {
  const { lang } = useLang();
  return (d: "N" | "E" | "S" | "W") => (d === "E" && lang === "de" ? "O" : d);
}

import type { Lesson, Unit } from "../types";

/**
 * German titles, subtitles and blurbs for every unit and lesson. The full
 * lesson bodies live in de/unitN.tsx and are merged by ../localize.tsx; this
 * metadata is what the home page, lesson navigation, review deck and
 * certificate show in German.
 */

export const unitMetaDe: Record<string, Partial<Unit>> = {
  u0: {
    title: "Der Werkzeugkasten des Kohlenstoffs",
    blurb:
      "Ein einziges Element baut die Moleküle aller Lebewesen, der Kraftstoffe, Kunststoffe und Arzneistoffe. Finde heraus, was Kohlenstoff dazu befähigt, lerne die Zickzack-Zeichnungen zu lesen, mit denen die Chemie seine Verbindungen darstellt, und lerne die einfachste Familie kennen: Moleküle nur aus Kohlenstoff und Wasserstoff.",
  },
  /*UNITS*/
};

export const lessonMetaDe: Record<string, Partial<Lesson>> = {
  "four-bonds": {
    title: "Vier Bindungen: Warum Kohlenstoff?",
    subtitle:
      "Vier Elektronen zum Teilen, vier Bindungen und Ketten, die halten: warum ein Element von über hundert einen ganzen Zweig der Chemie bekommt und welche Gestalt seine Bindungen einem Molekül geben.",
  },
  "drawing-molecules": {
    title: "Moleküle zeichnen",
    subtitle:
      "Summenformel, ausführliche Strukturformel, Halbstrukturformel und der Zickzack der Skelettformel: vier Schreibweisen für dasselbe Molekül, und wie man die Wasserstoffe findet, die niemand gezeichnet hat.",
  },
  hydrocarbons: {
    title: "Kohlenwasserstoffe: Alkane, Alkene, Alkine",
    subtitle:
      "Moleküle nur aus Kohlenstoff und Wasserstoff: drei Familien, je eine allgemeine Formel, und Siedepunkte, die mit jedem Kohlenstoff in der Kette steigen.",
  },
  /*LESSONS*/
};

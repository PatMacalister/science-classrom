import type { Lesson, Unit } from "../types";

/**
 * German titles, subtitles and blurbs for every unit and lesson. The full
 * lesson bodies live in de/unitN.tsx and are merged by ../localize.tsx; this
 * metadata is what the home page, lesson navigation, review deck and
 * certificate show in German.
 */

export const unitMetaDe: Record<string, Partial<Unit>> = {
  u0: {
    title: "Der Himmel über uns",
    blurb:
      "Vor Teleskopen, vor der Physik gibt es den Himmel selbst: eine Kuppel, die sich einmal am Tag dreht, eine Sonne, die mit den Jahreszeiten steigt und sinkt, und einen Mond, der jede Nacht seine Gestalt ändert. Lerne, alle drei allein aus der Geometrie zu lesen.",
  },
  u1: {
    title: "Das Sonnensystem",
    blurb:
      "Ein Stern, acht Planeten und ein Schwarm Überbleibsel. Bring zuerst den Maßstab in Ordnung — Größen und Abstände weigern sich, auf eine Seite zu passen —, dann sieh, warum felsige Welten nahe der Sonne kreisen, Riesen weiter draußen, und warum Kometen vom kalten Rand kommen.",
  },
  /* @units */
};

export const lessonMetaDe: Record<string, Partial<Lesson>> = {
  /* ---- unit 0 ---- */
  "celestial-sphere": {
    title: "Die Himmelskugel: Ein Himmel, der sich dreht",
    subtitle:
      "Jeder Stern geht auf, zieht über den Himmel und geht unter — außer denen, die um einen einzigen festen Punkt kreisen. Wo dieser Punkt steht, verrät dir, wo auf der Erde du stehst.",
  },
  seasons: {
    title: "Die Jahreszeiten: Es ist die Neigung, nicht der Abstand",
    subtitle:
      "Anfang Januar steht die Erde der Sonne am nächsten — mitten im Nordwinter. Die Jahreszeiten kommen von einer Schräglage von 23,4°, durch die die Sonne hoch steigt und lange verweilt oder tief streift und sich beeilt.",
  },
  "moon-phases-and-eclipses": {
    title: "Mondphasen und Finsternisse",
    subtitle:
      "Eine Hälfte des Mondes ist immer beleuchtet; die Phasen zeigen nur, wie viel davon dir zugewandt ist. Und wenn der Mond jeden Monat zwischen Erde und Sonne vorbeizieht — warum gibt es dann nicht jeden Monat eine Finsternis?",
  },
  /* ---- unit 1 ---- */
  "solar-system-scale": {
    title: "Der Maßstab des Sonnensystems",
    subtitle:
      "Wäre die Sonne ein Fußball, dann wäre die Erde ein Pfefferkorn in 24 Metern Entfernung und Neptun eine Erbse fast einen Kilometer weit weg. Jedes Bild des Sonnensystems, das du je gesehen hast, belügt dich darüber.",
  },
  planets: {
    title: "Gesteinswelten und Riesen: Wie die Planeten entstanden",
    subtitle:
      "Vier kleine, dichte Planeten innen, vier riesige, leichte außen. Die Zweiteilung ist kein Zufall — gezogen hat sie eine Temperaturgrenze in der jungen Scheibe: die Linie, an der Wasser gefriert.",
  },
  "small-bodies": {
    title: "Asteroiden, Kometen und Sternschnuppen",
    subtitle:
      "Die Reste des Planetenbaus: Geröll, das nie ein Planet wurde, Schneebälle vom kalten Rand, die Schweife bekommen, wenn sie zur Sonne fallen, und der Staub, den sie verlieren und der über unseren Himmel zischt.",
  },
  /* @lessons */
};

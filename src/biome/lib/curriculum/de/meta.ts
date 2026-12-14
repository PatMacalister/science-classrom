import type { Lesson, Unit } from "../types";

/**
 * German titles, subtitles and blurbs for every unit and lesson. The full
 * lesson bodies live in de/unitN.tsx and are merged by ../localize.tsx; this
 * metadata is what the home page, lesson navigation, review deck and
 * certificate show in German.
 */

export const unitMetaDe: Record<string, Partial<Unit>> = {
  u0: {
    title: "Leben an seinem Ort",
    blurb:
      "Kein Lebewesen lebt allein oder überall. Finde heraus, was entscheidet, wo eine Art leben kann, folge der Energie, die eine ganze Landschaft ernährt, vom Blatt bis zum Wolf, und zieh an einem Faden des Nahrungsnetzes, um zu sehen, was sich sonst noch bewegt.",
  },
  u1: {
    title: "Populationen",
    blurb:
      "Warum Bestände explodieren, sich einpendeln oder zusammenbrechen; warum Räuber und Beute einander in Zyklen folgen; und was geschieht, wenn zwei Arten dasselbe wollen. Drei einfache Modelle, jedes mit seinen Grenzen.",
  },
  u2: {
    title: "Kreisläufe, Klima und Wandel",
    blurb:
      "Energie durchläuft ein Ökosystem einmal; Stoffe kreisen. Folge Kohlenstoff und Stickstoff durch ihre Kreisläufe, lies aus einem Klimadiagramm die Vegetation ab und sieh zu, wie aus kahlem Boden Wald wird.",
  },
  u3: {
    title: "Evolution bei der Arbeit",
    blurb:
      "Populationen verändern sich über Generationen, und die Gründe lassen sich beobachten und messen. Sieh der natürlichen Selektion an einer Falterpopulation zu, wäge die Belege für die gemeinsame Abstammung und nimm das Werkzeug dann mit nach draußen, um selbst ein Stück Boden zu untersuchen.",
  },
  u4: {
    title: "Mechanismen der Evolution",
    blurb:
      "Selektion ist nur eine von mehreren Kräften, die die Gene einer Population verändern. Lerne den Zufall als eigene Kraft kennen, die Gleichung, die sagt, was geschieht, wenn gar keine Kraft wirkt, und folge zwei Populationen, bis sie sich nicht mehr kreuzen können.",
  },
  u5: {
    title: "Der Baum des Lebens",
    blurb:
      "Jede Art ist ein Zweig an einem einzigen verzweigten Baum. Lerne, einen solchen Stammbaum ohne die üblichen Fehler zu lesen, sieh, wie Arten die Evolution der jeweils anderen prägen, und finde heraus, warum Inseln die natürlichen Experimente der Evolution sind.",
  },
  u6: {
    title: "Der Mensch und die Biosphäre",
    blurb:
      "Wie zählt man die Vielfalt des Lebens, und wie nutzt man eine lebende Ressource, ohne sie zu zerstören? Beprobe eine Wiese, führe eine Fischerei durch gute und schlechte Jahre und schließe mit einem Selektionsexperiment auf dem eigenen Tisch ab.",
  },
};

export const lessonMetaDe: Record<string, Partial<Lesson>> = {
  /* ---- unit 0 ---- */
  ecosystems: {
    title: "Ökosysteme: Wer lebt wo, und warum?",
    subtitle:
      "Vom einzelnen Lebewesen bis zur ganzen Biosphäre, und die zwei Fragen, die die Ökologie immer wieder stellt: Welche Bedingungen erträgt eine Art, und welcher eine Mangel bremst sie?",
  },
  "energy-pyramids": {
    title: "Energiepyramiden: Was die Sonne bezahlt",
    subtitle:
      "Alles Leben läuft mit Energie, die Pflanzen und Algen zuerst eingefangen haben. Folge ihr die Trophieebenen hinauf, zähle die Verluste bei jedem Schritt und rechne aus, wie viele Wölfe sich eine Landschaft leisten kann.",
  },
  "food-webs": {
    title: "Nahrungsnetze: Zieh an einem Faden",
    subtitle:
      "Echte Fressbeziehungen bilden ein Netz, und was einer Art zustößt, läuft hindurch. Schlüsselarten, trophische Kaskaden und warum die berühmten Geschichten genaues Lesen verdienen.",
  },
  /* ---- unit 1 ---- */
  "population-growth": {
    title: "Populationswachstum: Explosion und Grenze",
    subtitle:
      "Jede Population kann exponentiell wachsen, und keine tut es lange. Zwei Gleichungen, eine für Wachstum ohne Grenzen und eine mit Deckel, erklären das meiste, was Populationen tun.",
  },
  "predator-prey": {
    title: "Räuber und Beute: Die Jagd in Zahlen",
    subtitle:
      "Mehr Beute ernährt mehr Räuber, die weniger Beute übrig lassen, sodass die Räuber hungern. Ein Modell aus zwei Zeilen macht aus dieser Schleife Zyklen, und neunzig Jahre Pelzstatistik zeigen, wie weit man ihm trauen kann.",
  },
  "living-together": {
    title: "Zusammenleben: Konkurrenz und Partnerschaft",
    subtitle:
      "Zwei Arten, die dasselbe knappe Gut brauchen, können nicht beide gewinnen. Sieh, wie ökologische Nischen Konkurrenten trennen und wie andere Arten mit-, von- und füreinander leben.",
  },
  /* ---- unit 2 ---- */
  "nutrient-cycles": {
    title: "Stoffkreisläufe: Kohlenstoff, Stickstoff, Phosphor",
    subtitle:
      "Die Atome deines Körpers waren schon in anderen Lebewesen. Verfolge ihre Wege zwischen Luft, Wasser, Gestein und Leben und sieh, was geschieht, wenn ein Strom aufgedreht wird.",
  },
  biomes: {
    title: "Biome: Das Klima zeichnet die Karte",
    subtitle:
      "Nenne einer Ökologin Temperatur und Niederschlag eines Ortes, Monat für Monat, und sie sagt dir ungefähr, was dort wächst. Lerne, ein Klimadiagramm genauso zu lesen.",
  },
  succession: {
    title: "Sukzession: Wie Lebensgemeinschaften sich wandeln",
    subtitle:
      "Lass einen Acker in Ruhe, und er bleibt kein Acker. Folge der Abfolge vom kahlen Boden zum Wald und finde heraus, was Feuer, Sturm und Hochwasser mit Vielfalt zu tun haben.",
  },
  /* ---- unit 3 ---- */
  "selection-in-action": {
    title: "Selektion in Aktion",
    subtitle:
      "Variation, Vererbung und ungleicher Erfolg genügen, um eine Population zu verändern. Folge dem Birkenspanner durch den Ruß, den Galápagos-Finken durch eine Dürre und Bakterien durch eine Antibiotikakur.",
  },
  "reading-the-evidence": {
    title: "Die Belege lesen",
    subtitle:
      "Fossilien, Körperbau, Verbreitung und DNA wurden von verschiedenen Leuten mit verschiedenen Methoden untersucht und erzählen dieselbe Geschichte der Abstammung. Sieh, was jede Art von Belegen leistet und wie sie einander prüfen.",
  },
  "patch-survey": {
    title: "Abschlussprojekt: Untersuche dein Stück Natur",
    subtitle:
      "Nimm die ersten vier Einheiten mit nach draußen. Stecke zwei kleine Flächen ab, halte fest, was dort lebt und unter welchen Bedingungen, zeichne das Nahrungsnetz und gib der Vielfalt eine Zahl.",
  },
  /* ---- unit 4 ---- */
  "genetic-drift": {
    title: "Gendrift: Evolution durch Zufall",
    subtitle:
      "In einer kleinen Population ist es teils Lotterie, welche Allele die nächste Generation erreichen. Sieh, wie allein das Ziehen einer Stichprobe ein Allel fixieren oder auslöschen kann und warum ein Flaschenhals noch nach Jahrtausenden Spuren hinterlässt.",
  },
  "hardy-weinberg": {
    title: "Hardy-Weinberg: Die Population, die stillsteht",
    subtitle:
      "Um zu sehen, dass sich etwas ändert, muss man wissen, wie keine Änderung aussieht. Eine kurze Gleichung beschreibt eine Population, in der nichts evolviert, und wird so zum Maßstab für alles, was sich doch verändert.",
  },
  speciation: {
    title: "Artbildung: Wie aus einer zwei werden",
    subtitle:
      "Eine Art spaltet sich, wenn zwei ihrer Populationen lange genug keine Gene mehr austauschen. Finde heraus, was als Art zählt, was Arten getrennt hält und was geschieht, wenn getrennte Populationen sich wieder begegnen.",
  },
  /* ---- unit 5 ---- */
  "reading-trees": {
    title: "Stammbäume lesen",
    subtitle:
      "Ein Stammbaum ist ein Diagramm davon, wer mit wem einen gemeinsamen Vorfahren hat. Er ist leicht zu zeichnen und erstaunlich leicht falsch zu lesen. Lerne, was die Verzweigungen bedeuten und wie solche Bäume erarbeitet werden.",
  },
  coevolution: {
    title: "Koevolution: Evolution im Gleichschritt",
    subtitle:
      "Für die meisten Arten besteht der wichtige Teil der Umwelt aus anderen Arten, und die evolvieren ebenfalls. Folge Wettrüsten, Partnerschaften und Täuschungen, in denen jede Seite die andere formt.",
  },
  islands: {
    title: "Inseln: Labore der Evolution",
    subtitle:
      "Inseln sind klein, isoliert und überschaubar. Deshalb lässt sich nirgends besser untersuchen, wie Arten ankommen, sich wandeln und verschwinden, und was man dort lernt, gilt für jedes isolierte Stück Lebensraum auf dem Festland.",
  },
  /* ---- unit 6 ---- */
  "measuring-biodiversity": {
    title: "Biodiversität messen",
    subtitle:
      "Niemand kann jedes Lebewesen eines Waldes zählen. Lerne, wie Ökologinnen und Ökologen Stichproben nehmen, auf welche Kennzahlen sie diese verdichten und was die Zahlen sagen und was nicht.",
  },
  conservation: {
    title: "Naturschutz: Nutzen, ohne aufzubrauchen",
    subtitle:
      "Arten gehen weit schneller verloren, als neue entstehen. Sieh, was die Verluste antreibt, warum selbst vorsichtige Nutzung im Zusammenbruch enden kann und welche Maßnahmen nachweislich wirken.",
  },
  "selection-experiment": {
    title: "Abschlussprojekt: Ein Selektionsexperiment",
    subtitle:
      "Lass natürliche Selektion auf der Tischplatte ablaufen. Papierbeute, ein gemustertes Tuch und ein hungriger Räuber genügen, um eine Population in fünf Generationen zu verändern, und eine Kontrolle zeigt, was der Zufall allein bewirkt.",
  },
};

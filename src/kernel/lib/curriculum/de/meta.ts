import type { Lesson, Unit } from "../types";

/**
 * German titles, subtitles and blurbs for every unit and lesson. The full
 * lesson bodies live in de/unitN.tsx and are merged by ../localize.tsx; this
 * metadata is what the home page, lesson navigation, review deck and
 * certificate show in German.
 */

export const unitMetaDe: Record<string, Partial<Unit>> = {
  u0: {
    title: "Information",
    blurb:
      "Alles, was ein Computer speichert, ist ein Muster aus zwei Zeichen. Sieh, wie aus Zahlen, Buchstaben, Bildern und Tönen Bits werden, warum ein Byte vier verschiedene Dinge bedeuten kann und wie sich eine Datei zusammenpressen lässt, ohne dass etwas verloren geht.",
  },
  u1: {
    title: "Algorithmen",
    blurb:
      "Ein Programm ist ein Rezept, das für eine Maschine genau genug ist. Lerne, eines Zeile für Zeile zu lesen, und begegne dann den zwei ältesten Aufgaben der Informatik, dem Suchen und dem Sortieren, und zähle, wie viel Arbeit jedes Verfahren wirklich macht.",
  },
  u2: {
    title: "Wie Programme laufen",
    blurb:
      "Unter jedem Programm liegt eine Maschine, die einen nummerierten Befehl nach dem anderen holt. Programmiere eine winzige, sieh zu, wie Funktionen sich stapeln und wieder abbauen, und lerne die Schreibweise, die sagt, wie die Arbeit eines Algorithmus wächst.",
  },
  u3: {
    title: "Datenstrukturen",
    blurb:
      "Dieselben Daten lassen sich im Speicher verschieden anordnen, und jede Anordnung macht manche Operationen billig und andere teuer. Vergleiche Arrays, verkettete Listen, Stapel, Warteschlangen und Hashtabellen und lass dann drei Sortierverfahren mit einem Kartenspiel gegeneinander antreten.",
  },
  u4: {
    title: "Bäume, Graphen und kluge Tabellen",
    blurb:
      "Daten mit Verzweigungen und mit Verbindungen. Halte einen Suchbaum im Gleichgewicht, finde mit vier verschiedenen Suchen den billigsten Weg über eine Karte und mach aus einer unmöglich langsamen Rekursion eine kleine Tabelle.",
  },
  u5: {
    title: "Netze und Geheimnisse",
    blurb:
      "Wie eine Nachricht ein Netz durchquert, das ihre Stücke verliert und vertauscht, was zwischen dem Druck auf die Eingabetaste und dem Erscheinen einer Webseite wirklich geschieht und wie zwei Fremde sich auf ein Geheimnis einigen können, während alle zuhören.",
  },
  u6: {
    title: "Grenzen und eine eigene Maschine",
    blurb:
      "Was schiefgeht, wenn zwei Dinge gleichzeitig geschehen, welche Probleme kein Computer schnell oder überhaupt lösen kann, und ein Abschlussprojekt: eigene Programme für die kleine Maschine, nachvollzogen und getestet.",
  },
};

export const lessonMetaDe: Record<string, Partial<Lesson>> = {
  /* ---- unit 0 ---- */
  "bits-and-numbers": {
    title: "Bits und Zahlen",
    subtitle:
      "Binär und hexadezimal, was eine feste Anzahl Bits fassen kann, wie negative Zahlen gespeichert werden und was geschieht, wenn ein Ergebnis nicht hineinpasst.",
  },
  "text-and-pictures": {
    title: "Text, Bilder und Ton",
    subtitle:
      "Wie aus Buchstaben Zahlen wurden, warum ein Emoji vier Bytes braucht, was ein Pixel ist und wie man die Größe einer Datei ausrechnet, bevor man sie anlegt.",
  },
  compression: {
    title: "Kompression",
    subtitle:
      "Warum sich die meisten Dateien verkleinern lassen, zwei Wege, das ohne den Verlust eines einzigen Bits zu tun, und warum manche Daten sich gar nicht pressen lassen.",
  },
  /* ---- unit 1 ---- */
  algorithms: {
    title: "Was ein Algorithmus ist",
    subtitle:
      "Sequenz, Verzweigung und Wiederholung; Variablen und Zustand; wie man ein Programm von Hand nachvollzieht; und warum korrekt und schnell zwei getrennte Fragen sind.",
  },
  searching: {
    title: "Suchen",
    subtitle:
      "Alles durchsehen oder das Problem halbieren: lineare Suche, binäre Suche und der Logarithmus, der eine Million Elemente wie zwanzig wirken lässt.",
  },
  sorting: {
    title: "Sortieren",
    subtitle:
      "Fünf Wege, eine Liste zu ordnen, warum drei davon auf langen Listen so stark nachlassen und was „stabil“ und „schlechtester Fall“ bedeuten.",
  },
  /* ---- unit 2 ---- */
  "the-machine": {
    title: "Die Maschine darunter",
    subtitle:
      "Speicher als nummerierte Zellen, ein Befehlszähler, ein Akkumulator und zehn Befehle: der Befehlszyklus aus Holen, Dekodieren und Ausführen auf einer Maschine, die klein genug ist, um ihr ganz zu folgen.",
  },
  "functions-and-the-stack": {
    title: "Funktionen und der Aufrufstapel",
    subtitle:
      "Wie ein Programm ein benanntes Stück seiner selbst aufruft und den Rückweg findet, warum Rekursion funktioniert und was ein Stapelüberlauf wirklich ist.",
  },
  "big-o": {
    title: "Schritte zählen: die O-Notation",
    subtitle:
      "Wie die Arbeit eines Algorithmus mit der Größe seiner Eingabe wächst, die Schreibweise dafür und warum ein schnellerer Computer einen exponentiellen Algorithmus nicht retten kann.",
  },
  /* ---- unit 3 ---- */
  "arrays-and-lists": {
    title: "Arrays und verkettete Listen",
    subtitle:
      "Zwei Arten, Elemente in einer Reihenfolge zu halten, was jede billig macht, und die zwei eingeschränkten Listen, die überall auftauchen: Stapel und Warteschlange.",
  },
  "hash-tables": {
    title: "Hashtabellen",
    subtitle:
      "Aus einem Schlüssel direkt eine Adresse machen: Hashfunktionen, Kollisionen, der Füllgrad und warum „konstante Zeit“ Kleingedrucktes hat.",
  },
  "card-sort-race": {
    title: "Abschlussprojekt: Das Kartensortier-Rennen",
    subtitle:
      "Sortiere echte Spielkarten nach drei Verfahren, zähle jeden Vergleich und sieh mit eigenen Händen, wie n² und n log n auseinanderlaufen.",
  },
  /* ---- unit 4 ---- */
  trees: {
    title: "Bäume",
    subtitle:
      "Binäre Suchbäume: sortierte Daten, die trotzdem wachsen können, warum ihre Form alles entscheidet, wie Rotationen sie im Gleichgewicht halten und vier Arten, jeden Knoten zu besuchen.",
  },
  "graphs-and-paths": {
    title: "Graphen und kürzeste Wege",
    subtitle:
      "Dinge und die Verbindungen zwischen ihnen: Breiten- und Tiefensuche, der Dijkstra-Algorithmus für gewichtete Wege und wie A* mit einer Schätzung weniger suchen muss.",
  },
  "dynamic-programming": {
    title: "Dynamische Programmierung",
    subtitle:
      "Wenn eine Rekursion immer wieder dieselben Teilprobleme löst, löse jedes einmal und schreib es in eine Tabelle. Die Editierdistanz zweier Wörter als durchgerechnetes Beispiel.",
  },
  /* ---- unit 5 ---- */
  packets: {
    title: "Pakete und Protokolle",
    subtitle:
      "Warum Daten in kleinen adressierten Stücken reisen, wie das Internet in Schichten gebaut ist und wie TCP aus einem unzuverlässigen Netz eine zuverlässige Verbindung macht.",
  },
  "the-web": {
    title: "Wie das Web funktioniert",
    subtitle:
      "Von einer Textzeile in der Adressleiste zur Seite auf dem Bildschirm: die Teile einer URL, DNS, die Handshakes von TCP und TLS sowie HTTP-Anfragen und -Antworten.",
  },
  cryptography: {
    title: "Kryptografie",
    subtitle:
      "Von Caesars Verschiebung zu öffentlich vereinbarten Schlüsseln: warum alte Chiffren am Buchstabenzählen scheitern, was das Rechnen auf der Uhr mit Geheimnissen zu tun hat und was die Spielzeugfassungen auslassen.",
  },
  /* ---- unit 6 ---- */
  concurrency: {
    title: "Nebenläufigkeit",
    subtitle:
      "Mehrere Arbeitsfäden zugleich: warum counter = counter + 1 Aktualisierungen verlieren kann, wie Sperren das reparieren und wie Sperren selbst alles zum Stillstand bringen können.",
  },
  "limits-of-computing": {
    title: "Die Grenzen des Berechenbaren",
    subtitle:
      "Probleme, die leicht zu überprüfen, aber nach allem, was man weiß, schwer zu lösen sind; die offene Frage P gegen NP; und ein Problem, das kein Programm je lösen kann.",
  },
  "machine-program": {
    title: "Abschlussprojekt: Programme für die kleine Maschine",
    subtitle:
      "Entwirf eigene Programme für eine Maschine mit 32 Zellen und zehn Befehlen, vollzieh sie von Hand nach, teste sie und miss ihren Aufwand, bis hin zu einem Programm, das sich selbst umschreibt.",
  },
};

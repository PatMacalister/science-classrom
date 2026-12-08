import type { Lesson, Unit } from "../types";

/**
 * German titles, subtitles and blurbs for every unit and lesson. The full
 * lesson bodies live in de/unitN.tsx and are merged by ../localize.tsx; this
 * metadata is what the home page, lesson navigation, review deck and
 * certificate show in German.
 */

export const unitMetaDe: Record<string, Partial<Unit>> = {
  u0: {
    title: "Was eine Geschichte ist",
    blurb:
      "Vor dem Handwerk eine Definition: Jemand will etwas, etwas steht im Weg, und der Kampf hinterlässt Spuren — und jedes Ereignis hängt am nächsten durch Ursache, nicht durch die Uhr.",
  },
  u1: {
    title: "Figuren",
    blurb:
      "Der Plot ist, was geschieht; Figuren sind der Grund, warum es uns kümmert. Ein Wunsch und ein tieferes Bedürfnis, die in verschiedene Richtungen ziehen, ein Verlust, den der Leser spürt, und eine Stimme, die nach niemand anderem klingt.",
  },
  u2: {
    title: "Struktur",
    blurb:
      "Wo der Druck steigt und wo er nachlässt. Spannung als Kurve, auf der der Leser mitfährt, das Drei-Akt-Gerüst mit seiner ehrlichen Arithmetik und die Handvoll Formen, die Geschichten immer wieder annehmen.",
  },
  u3: {
    title: "Erzählen",
    blurb:
      "Vom Skelett zur Haut: wann man in eine Szene abbremst und wann man in der Raffung darüber hinwegfegt, wie man pflanzt, was man später erntet — und dann die echte Probe: eine Geschichte, einem Menschen laut erzählt.",
  },
  u4: {
    title: "Von der Geschichte zum Roman",
    blurb:
      "Ein Roman ist keine lange Geschichte, sondern eine Geschichte mit Platz darin. Finde eine Idee, die groß genug ist, den Raum zu füllen, wähle die Kamera, die sie filmt, und bevölkere ihn mit Menschen, die selbst etwas wollen.",
  },
  u5: {
    title: "Architektur",
    blurb:
      "Wie ein Roman über dreihundert Seiten seine Form hält: wo die großen Wendungen liegen, wie Szenen einander den Schwung weiterreichen, wie man den Mittelteil übersteht und wie man eine Welt baut, ohne die Geschichte für Erklärungen anzuhalten.",
  },
  u6: {
    title: "Entwerfen und Überarbeiten",
    blurb:
      "Der unglamouröse Teil, durch den ein Roman überhaupt existiert: ihn Stück für Stück schreiben, bis er fertig ist, ihn dann in der richtigen Reihenfolge reparieren — und schließlich deinen eigenen beginnen.",
  },
};

export const lessonMetaDe: Record<string, Partial<Lesson>> = {
  /* ---- unit 0 ---- */
  "what-is-a-story": {
    title: "Wunsch, Hindernis, Wandel: Die kleinste Geschichte",
    subtitle:
      "„Ich ging in den Laden und kaufte Milch“ ist wahr, aber niemand beugt sich vor. Drei Zutaten machen aus einem Bericht eine Geschichte — und du kannst jede ein- und ausschalten, um zu spüren, was sie bewirkt.",
  },
  "but-and-therefore": {
    title: "Aber und deshalb: Geschichten laufen auf Ursachen",
    subtitle:
      "Passt zwischen deine Szenen ein „und dann“, hast du eine Liste. Passt nur ein „aber“ oder „deshalb“, hast du eine Geschichte — jedes Ereignis schiebt das nächste ins Leben.",
  },

  /* ---- unit 1 ---- */
  "want-and-need": {
    title: "Wunsch und Bedürfnis: Die zwei Geschichten in jedem Helden",
    subtitle:
      "Was eine Figur jagt und was sie wirklich braucht, ist selten dasselbe. Die Lücke dazwischen — offengehalten von einer Schwäche und einer Lüge, an die sie glaubt — ist der Ursprung von Figurenbögen.",
  },
  stakes: {
    title: "Einsatz: Was verloren geht, wenn sie scheitern",
    subtitle:
      "Das Ende der Welt kann einen Leser kaltlassen, während ein verlorener Hund ihm das Herz bricht. Einsatz ist keine Opferzahl — er ist das, was dieser Mensch, den wir kennen, nicht zurückbekommt.",
  },
  voice: {
    title: "Stimme: Wie eine Figur klingt",
    subtitle:
      "Gib zwei Figuren dieselbe überflutete Küche, und sie erzählen sie verschieden — andere Wörter, anderer Atem, andere Haltung. Stimme ist dieser Unterschied, so oft wiederholt, bis daraus ein Mensch wird.",
  },

  /* ---- unit 2 ---- */
  tension: {
    title: "Spannung: Steigende Handlung und Entladung",
    subtitle:
      "Leser folgen einer Geschichte nicht, weil sie laut ist, sondern weil sie sich ständig verändert. Spannung steigt in Stufen, atmet nach jedem Gipfel durch und hebt sich ihren höchsten Punkt für den Schluss auf.",
  },
  "three-acts": {
    title: "Drei Akte: Exposition, Konfrontation, Auflösung",
    subtitle:
      "Das älteste Gerüst des Handwerks — und ein Stück ehrlicher Arithmetik. Etwa ein Viertel zum Aufbauen, die Hälfte zum Kämpfen, ein Viertel zum Auflösen, mit den Angeln dort, wo die Geschichte kippt.",
  },
  "story-shapes": {
    title: "Geschichtsformen: Die Bögen, die Geschichten immer wieder schlagen",
    subtitle:
      "Zeichne das Glück des Helden vom Anfang bis zum Ende, und die Linie ist selten zufällig. Eine Handvoll Formen — der Aufstieg, der Fall, das Loch, aus dem man herausklettert — deckt erstaunlich viele Geschichten ab.",
  },

  /* ---- unit 3 ---- */
  "show-and-tell": {
    title: "Zeigen und Erzählen: Szene, Raffung und das sprechende Detail",
    subtitle:
      "„Zeigen statt behaupten“ ist eine halbe Regel. Jede Geschichte zeigt und erzählt; das Handwerk liegt in der Wahl, welche Zeitspanne eine ganze Seite bekommt und welche einen Satz — und darin, Details das Gefühl tragen zu lassen.",
  },
  "setup-and-payoff": {
    title: "Saat und Ernte: Enden, die verdient wirken",
    subtitle:
      "Ein befriedigendes Ende wirkt zugleich überraschend und unausweichlich. Der Trick wurde früher gepflanzt: Details, offen hingelegt, die der Höhepunkt brauchen wird — und nichts an der Wand, das nie losgeht.",
  },
  "tell-a-story": {
    title: "Abschlussprojekt: Erzähl einem echten Zuhörer eine Geschichte",
    subtitle:
      "Alles bisher in einer ehrlichen Probe: eine Geschichte von etwa fünfhundert Wörtern, einem Menschen in unter fünf Minuten laut erzählt. Beobachte sein Gesicht — es ist das genaueste Instrument, das eine Erzählerin je besitzen wird.",
  },

  /* ---- unit 4 ---- */
  "novel-premise": {
    title: "Die romantaugliche Idee: Prämisse und Länge",
    subtitle:
      "Die meisten gescheiterten Romane scheitern an der Idee: zu klein für dreihundert Seiten oder zu vage, um die erste zu schreiben. Eine Prämisse in einem Satz prüft die Idee, bevor du ein Jahr in sie steckst.",
  },
  "point-of-view": {
    title: "Erzählperspektive: Die Wahl der Kamera",
    subtitle:
      "Vor dem ersten Satz eines Romans entscheidest du, durch wessen Augen wir schauen und wie nah wir stehen. Diese Wahl bestimmt, was das Buch wissen kann, was es verbergen muss und wie nah es je kommen kann.",
  },
  "cast-and-subplots": {
    title: "Figurenensemble und Nebenstränge: A-, B- und C-Plot verweben",
    subtitle:
      "Die Nebenfiguren eines Romans sind kein Mobiliar; jede will etwas, und ihre Wünsche ergeben Nebenstränge. Gut verwoben kreuzen sich die Fäden, setzen einander unter Druck und kommen am Ende alle nach Hause.",
  },

  /* ---- unit 5 ---- */
  outlining: {
    title: "Gliedern: Planer, Entdecker und Beat Sheets",
    subtitle:
      "Manche planen jedes Kapitel; andere finden die Geschichte beim Schreiben. Beide brauchen am Ende dasselbe — ein Gespür dafür, wo in einem Manuskript von achtzigtausend Wörtern die großen Wendungen liegen.",
  },
  "scene-and-sequel": {
    title: "Szene und Nachszene: Der Motor eines Kapitels",
    subtitle:
      "Große Wendepunkte geben einem Roman seine Form; Szenen geben ihm Bewegung. Eine Szene stellt eine Frage und beantwortet sie schlecht; eine Nachszene lässt die Figur den Schlag spüren und entscheiden, was sie als Nächstes tut — das Ziel der nächsten Szene.",
  },
  "the-middle": {
    title: "Der Mittelteil: Wende, Versuch und Scheitern, Eskalation",
    subtitle:
      "Der Mittelteil ist das halbe Buch und der Ort, an dem die meisten Romane sterben. Er überlebt durch Versuche, die scheitern und jedes Mal mehr kosten, und durch eine Wende, die auf halber Strecke das Spiel verändert.",
  },
  worldbuilding: {
    title: "Weltenbau und Exposition: Der Eisberg",
    subtitle:
      "Jeder Roman hat eine Welt — ein Fantasy-Königreich oder eine Zahnarztpraxis in Bielefeld —, und der Leser muss genug davon wissen, um der Geschichte zu folgen, aber nie um den Preis, dass sie für Erklärungen anhält.",
  },

  /* ---- unit 6 ---- */
  drafting: {
    title: "Entwerfen: Tagesziele und Fertigwerden",
    subtitle:
      "Romane entstehen nicht in Schüben der Inspiration, sondern mit ein paar hundert bis ein paar tausend Wörtern pro Sitzung, an gewöhnlichen Tagen. Die Rechnung ist einfach — und die Gewohnheit ist alles.",
  },
  revision: {
    title: "Überarbeiten: Vom Großen zum Kleinen",
    subtitle:
      "Überarbeiten ist kein Polieren. Es heißt, das Buch neu zu sehen — und die Reihenfolge der Durchgänge entscheidet, ob deine Arbeit überlebt. Erst die Struktur, dann die Szenen, dann die Sätze.",
  },
  "start-your-novel": {
    title: "Abschlussprojekt: Beginne deinen Roman",
    subtitle:
      "Keine Lektion zum Lesen, sondern ein Monat zum Leben. Setz den ganzen Zweig für dein eigenes Buch ein: eine Prämisse, eine Gliederung, ein Ensemble, ein erstes Kapitel, ein Plan — und eine echte Leserin.",
  },
};

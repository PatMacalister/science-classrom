import type { Lesson, Unit } from "../types";

/**
 * German titles, subtitles and blurbs for every unit and lesson. The full
 * lesson bodies live in de/unitN.tsx and are merged by ../localize.tsx; this
 * metadata is what the home page, lesson navigation, review deck and
 * certificate show in German.
 */

export const unitMetaDe: Record<string, Partial<Unit>> = {
  u0: {
    title: "Der Planet",
    blurb:
      "Vor allen Gesteinen die zwei Zahlen, die alles einrahmen: wie alt die Erde ist und was unter deinen Füßen liegt. Lerne, in Millionen Jahren zu denken — und wie Erdbebenwellen einen Kern kartieren, den niemand je besuchen wird.",
  },
  u1: {
    title: "Minerale",
    blurb:
      "Gesteine bestehen aus Mineralen, und Minerale aus Atomen in vollkommener Ordnung. Lerne, was etwas zu einem Mineral macht, warum Kristalle ebene Flächen bekommen — und wie man eines mit Fingernagel, Münze und einem Tropfen Säure bestimmt.",
  },
  u2: {
    title: "Der Kreislauf der Gesteine",
    blurb:
      "Jedes Gestein gehört zu einer von drei Gruppen — magmatisch, sedimentär oder metamorph —, und jede kann zu den anderen werden. Lerne an seinem Aussehen abzulesen, wie ein Gestein entstanden ist, und folge dann einem Sandkorn durch den ganzen Kreislauf.",
  },
  u3: {
    title: "Eine unruhige Kruste",
    blurb:
      "Der Boden unter dir bewegt sich, etwa so schnell, wie deine Fingernägel wachsen. Lerne, wie Platten Erdbeben und Vulkane antreiben, orte ein Erdbeben aus drei Seismogrammen — und geh dann hinaus und suche deine eigenen Gesteine.",
  },
  u4: {
    title: "Die Überlieferung lesen",
    blurb:
      "Gesteine führen Tagebuch, von unten nach oben geschrieben. Lerne die Regeln, mit denen man Ereignisse ordnet, die radioaktiven Uhren, die ihnen Zahlen geben, und die Fossilien, mit denen man eine Klippe in Wales einer in New York zuordnet.",
  },
  u5: {
    title: "Die Oberfläche formen",
    blurb:
      "Gebirge werden von unten aufgebaut und von oben abgetragen. Verfolge Gestein, wie es zu Boden verwittert, Flüsse hinabwandert und von Eis abgeschürft wird — und verfolge das Wasser, das in den Boden unter deinen Füßen sickert.",
  },
  u6: {
    title: "Strukturen und Karten",
    blurb:
      "Schichten, die flach abgelagert wurden, enden verbogen, zerbrochen und hochkant gestellt. Lerne Falten und Verwerfungen zu lesen, eine geologische Karte in einen Schnitt durch den Untergrund zu verwandeln — und lies dann selbst einen echten Aufschluss.",
  },
};

export const lessonMetaDe: Record<string, Partial<Lesson>> = {
  /* ---- unit 0 ---- */
  "deep-time": {
    title: "Tiefenzeit: Denken in Millionen Jahren",
    subtitle:
      "Die Erde ist rund 4,5 Milliarden Jahre alt. Diese Zahl ist kein Quizwissen — sie ist das Werkzeug. Langsame Vorgänge mal gewaltige Zeit bauen Gebirge auf, öffnen Ozeane und schleifen sie wieder ab.",
  },
  "earth-layers": {
    title: "Das Erdinnere: Schichten, von Erdbeben enthüllt",
    subtitle:
      "Das tiefste je gebohrte Loch reichte 12 Kilometer hinab — 0,2 % des Wegs zum Mittelpunkt. Alles, was wir über den Rest wissen, stammt vom Lauschen auf Erdbebenwellen, die sich krümmen, abbremsen und verschwinden.",
  },
  /* ---- unit 1 ---- */
  "what-is-a-mineral": {
    title: "Was ist ein Mineral? Atome in Ordnung",
    subtitle:
      "Diamant und Bleistiftmine sind dasselbe Element. Was sie zu verschiedenen Mineralen macht, ist das Muster, in dem die Atome gestapelt sind — und dasselbe Muster ist der Grund, warum Kristalle ebene Flächen haben.",
  },
  "identifying-minerals": {
    title: "Minerale bestimmen: Der Detektivkoffer",
    subtitle:
      "Die Farbe lügt. Härte, Strich, Glanz, Spaltbarkeit und Dichte nicht. Mit Fingernagel, Münze, Nagel und Küchenwaage bestimmst du die meisten häufigen Minerale in Minuten.",
  },
  /* ---- unit 2 ---- */
  "igneous-rocks": {
    title: "Magmatische Gesteine: erstarrtes Feuer",
    subtitle:
      "Granit und Rhyolith können aus derselben Art Schmelze wachsen. Ob große Kristalle entstehen, winzige oder Glas, hängt von einem einzigen Umstand ab: wie viel Zeit die Schmelze zum Abkühlen hatte.",
  },
  "sedimentary-rocks": {
    title: "Sedimentgesteine: Seiten der Vergangenheit",
    subtitle:
      "Gebirge zerfallen, Flüsse tragen die Bruchstücke fort, und die Bruchstücke setzen sich in Schichten ab, die zu neuem Gestein werden. Die Korngröße verrät, wie schnell das Wasser floss.",
  },
  "metamorphic-rocks": {
    title: "Metamorphe Gesteine: verwandelt, ohne zu schmelzen",
    subtitle:
      "Versenke einen Tonstein zehn Kilometer tief in einem wachsenden Gebirge, und er wird zu Tonschiefer, dann zu Glimmerschiefer, dann zu Gneis — neue Minerale wachsen im festen Gestein.",
  },
  "the-rock-cycle": {
    title: "Der Gesteinskreislauf: keine Spur eines Anfangs",
    subtitle:
      "Jedes Atom im Gestein unter deinen Füßen war vermutlich schon Magma, Sand und Schiefer. Zwei Motoren — die Wärme der Erde und die der Sonne — halten das Material in Bewegung.",
  },
  /* ---- unit 3 ---- */
  "plate-tectonics": {
    title: "Plattentektonik: die bewegte Oberfläche",
    subtitle:
      "Südamerika und Afrika passen zusammen wie zerrissenes Papier. Es brauchte fünfzig Jahre, ein Echolot aus Kriegszeiten und einen magnetischen Strichcode auf dem Meeresboden, um zu beweisen, warum.",
  },
  "earthquakes": {
    title: "Erdbeben: den Bruch orten",
    subtitle:
      "Eine Verwerfung verhakt sich, verbiegt sich und schnellt plötzlich los. Drei Seismographen und eine Subtraktion verraten, wo — denn die langsame Welle kommt immer zu spät.",
  },
  "volcanoes": {
    title: "Vulkane: fließen oder explodieren",
    subtitle:
      "Der Kīlauea gießt Lavaströme aus; der Vesuv begrub zwei Städte unter Asche. Der Unterschied liegt nicht in Hitze oder Größe, sondern darin, wie zäh das Magma ist und wie viel Gas es enthält.",
  },
  "rock-hunt": {
    title: "Geländeaufgabe: die Gesteinssuche",
    subtitle:
      "Fünf Gesteine aus deiner Umgebung, ein Nagel, eine Münze und ein Schuss Essig. Teste sie, ordne sie ein und halte sie in einem Notizbuch fest — so, wie Geologen seit zwei Jahrhunderten arbeiten.",
  },
  /* ---- unit 4 ---- */
  "stratigraphy": {
    title: "Stratigraphie: Was kam zuerst?",
    subtitle:
      "Eine Klippe ist ein Geschichtsbuch mit der ältesten Seite unten. Eine Handvoll einfacher Regeln, die ersten aus dem 17. Jahrhundert, lassen dich darin lesen — selbst wenn das Buch gefaltet, zerrissen und einiger Seiten beraubt wurde.",
  },
  "radiometric-dating": {
    title: "Radiometrische Datierung: Uhren im Gestein",
    subtitle:
      "Kein einzelnes Atom weiß, wann es zerfällt. Ein Kristall mit einer Milliarde davon geht genauer als jede Uhr — und läuft seit dem Tag, an dem er entstand.",
  },
  "fossils-and-correlation": {
    title: "Fossilien und Korrelation: Die Seiten zuordnen",
    subtitle:
      "Ein Kanalbauer bemerkte, dass jede Gesteinsschicht ihre eigenen Fossilien enthielt, überall in derselben Reihenfolge. Diese eine Beobachtung ließ Geologen Gesteine quer durch ein Land zuordnen — und dann über Ozeane hinweg.",
  },
  /* ---- unit 5 ---- */
  "weathering-and-soil": {
    title: "Verwitterung und Boden: Gestein zerfällt",
    subtitle:
      "Jedes Sandkorn am Strand war einmal Teil eines festen Gesteins. Eis, Wasser, Säure und Wurzeln haben es zerlegt — und dabei den Boden geschaffen, der uns ernährt.",
  },
  "rivers": {
    title: "Flüsse: Abtragen und Aufbauen",
    subtitle:
      "Ein Fluss ist ein Förderband, das Gebirge Korn für Korn ins Meer trägt. Unterwegs gräbt er Täler, schwingt in Schlingen und lässt sie als Seen zurück.",
  },
  "glaciers-and-ice-ages": {
    title: "Gletscher und Eiszeiten",
    subtitle:
      "Vor zwanzigtausend Jahren bedeckte kilometerdickes Eis Skandinavien, Schottland und Kanada. Gletscher sind Eisströme, die Buch führen über Schnee, der kommt, und Schmelze, die geht — und dieses Buch folgt der Erdbahn.",
  },
  "groundwater": {
    title: "Grundwasser: Das verborgene Reservoir",
    subtitle:
      "Im Boden steckt hundertmal mehr Süßwasser als in allen Flüssen und Seen der Welt. Es liegt nicht in unterirdischen Seen — es füllt die winzigen Räume zwischen den Körnern und bewegt sich langsam hindurch.",
  },
  /* ---- unit 6 ---- */
  "folds-and-faults": {
    title: "Falten und Verwerfungen: Gestein unter Spannung",
    subtitle:
      "Derselbe Druck, der Gestein kilometertief zu Falten staucht, lässt es nahe der Oberfläche an Verwerfungen brechen. Was geschieht, hängt von Hitze, Druck und Zeit ab.",
  },
  "geologic-maps": {
    title: "Geologische Karten: In den Untergrund sehen",
    subtitle:
      "Eine geologische Karte zeigt überall, welches Gestein an der Oberfläche liegt. Mit ein paar Regeln und einigen Fallzeichen kannst du daraus zeichnen, was einen Kilometer tiefer liegt.",
  },
  "read-an-outcrop": {
    title: "Geländeaufgabe: Einen Aufschluss lesen",
    subtitle:
      "Finde die geologische Karte deines Wohnorts, besuche sicher und legal eine echte Felswand, miss sie ein, skizziere sie und schreib die Geschichte auf, die sie erzählt.",
  },
};

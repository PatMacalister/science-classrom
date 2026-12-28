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
  u1: {
    title: "Namen und Gestalten",
    blurb:
      "Millionen Verbindungen brauchen Namen, die sich nicht verwechseln lassen, und dieselbe Handvoll Atome lässt sich auf mehr Arten verknüpfen, als man denkt. Lerne die Regeln, die aus einer Struktur einen Namen machen und umgekehrt, spür jedes Isomer einer Formel auf und finde heraus, warum der Ring des Benzols nicht das ist, was seine Zeichnung behauptet.",
  },
  u2: {
    title: "Funktionelle Gruppen",
    blurb:
      "Eine Kohlenstoffkette allein tut sehr wenig. Bau einen Sauerstoff oder Stickstoff ein, und das Molekül siedet hundert Grad höher, mischt sich mit Wasser, wird sauer oder riecht nach Obst. Lerne die kleinen Atomgruppen kennen, die bestimmen, was ein organisches Molekül tut, und erkenne jede von ihnen auf einen Blick.",
  },
  u3: {
    title: "Reaktionen",
    blurb:
      "Organische Reaktionen sind keine Liste zum Auswendiglernen. Elektronen gehen von dort, wo viele sind, dorthin, wo wenige sind, und eine Handvoll Muster deckt das meiste ab: anlagern, tauschen, oxidieren, verknüpfen. Folge den Elektronen, sag Produkte vorher und schließ mit echten Versuchen am Küchentisch ab.",
  },
  u4: {
    title: "Drei Dimensionen und Belege",
    blurb:
      "Zwei Moleküle können dieselben Atome in derselben Reihenfolge verknüpft haben und doch so verschieden sein wie eine linke und eine rechte Hand. Lerne, warum das für deine Nase und für die Medizin zählt, wie man herausfindet, wie ein Molekül aussieht, ohne es je zu sehen, und was auf dem Weg vom Ausgangsstoff zum Produkt geschieht.",
  },
  u5: {
    title: "Große Moleküle",
    blurb:
      "Verknüpfe zehntausend kleine Moleküle Ende an Ende, und du erhältst einen Werkstoff: einen Beutel, eine Flasche, ein Seil, eine Antihaftpfanne. Sieh, wie Ketten wachsen, warum dasselbe Kohlenstoffgerüst, das Kunststoffe so nützlich macht, sie so schwer loszuwerden macht, und woher der Rohstoff für all das kommt.",
  },
  u6: {
    title: "Die Chemie des Lebens",
    blurb:
      "Zucker, Fett, Eiweiß: Die Wörter auf jedem Lebensmitteletikett sind funktionelle Gruppen bei der Arbeit. Sieh, warum Öl flüssig ist und Butter nicht, wie zwanzig Aminosäuren jedes Protein ergeben, das es gibt, und wie die Gestalt eines kleinen Moleküls entscheidet, ob es zum Arzneistoff wird. Schließ mit dem Porträt eines Moleküls deiner Wahl ab.",
  },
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
  naming: {
    title: "Nomenklatur: Ein Name, eine Struktur",
    subtitle:
      "Stamm, Endung, Zahlen und Seitengruppen: die wenigen Regeln, nach denen ein systematischer Name genau ein Molekül beschreibt, und wie man einen Namen zurück in eine Zeichnung liest.",
  },
  isomers: {
    title: "Isomere: Gleiche Atome, andere Moleküle",
    subtitle:
      "Auf wie viele Arten sich dieselben Atome verknüpfen lassen, warum die Zahl mit der Größe explodiert und was eine Doppelbindung, die sich nicht drehen lässt, mit einem Molekül macht.",
  },
  "rings-and-benzene": {
    title: "Ringe und Benzol",
    subtitle:
      "Ketten, die sich schließen, ein Sechsring, der nicht eben ist, und einer, der es ist: warum die drei Doppelbindungen des Benzols keine Doppelbindungen sind.",
  },
  "alcohols-and-ethers": {
    title: "Alkohole und Ether",
    subtitle:
      "Ein Sauerstoff, zwei Arten, ihn einzubauen: die OH-Gruppe, die Moleküle aneinander und an Wasser haften lässt, und die Etherbrücke, die das nicht kann.",
  },
  carbonyls: {
    title: "Die Carbonylfamilie",
    subtitle:
      "Ein C=O, fünf Familien: Aldehyde, Ketone, Carbonsäuren, Ester und Amide unterscheiden sich nur darin, was sonst noch am Carbonylkohlenstoff sitzt.",
  },
  "amines-and-amides": {
    title: "Amine und Amide",
    subtitle:
      "Stickstoff in der Kohlenstoffkette: die Basen, die nach Fisch riechen, und die Gruppe neben einem C=O, die jedes Protein zusammenhält.",
  },
  "how-reactions-happen": {
    title: "Wie Reaktionen ablaufen",
    subtitle:
      "Bindungen brechen und entstehen, weil Elektronen wandern. Finde die elektronenreiche und die elektronenarme Stelle, und du weißt, wo ein Molekül reagiert.",
  },
  "addition-and-substitution": {
    title: "Addition und Substitution",
    subtitle:
      "Alkene lagern an, Alkane und Halogenalkane tauschen aus. Zwei Muster, ein Produkt oder zwei, und eine Regel, die sagt, welcher Kohlenstoff was bekommt.",
  },
  "oxidation-and-esters": {
    title: "Oxidation und Ester",
    subtitle:
      "Die Leiter hinauf vom Alkohol über den Aldehyd zur Säure, und dann zur Seite: Säure plus Alkohol ergibt Ester und Wasser, und Wasser kann ihn wieder zerlegen.",
  },
  "project-kitchen-chemistry": {
    title: "Projekt: Küchenchemie",
    subtitle:
      "Drei echte Versuche mit Lebensmitteln aus dem Schrank: ein Indikator, der die Farbe wechselt, eine Emulsion und ein Test, was Hefe als Zucker gelten lässt. Erst vorhersagen, dann hinsehen.",
  },
  chirality: {
    title: "Chiralität: linke und rechte Moleküle",
    subtitle:
      "Einen Kohlenstoff mit vier verschiedenen Nachbarn gibt es in zwei spiegelbildlichen Formen, die kein Drehen gleich macht. Lebewesen können sie unterscheiden.",
  },
  "finding-the-structure": {
    title: "Die Struktur ermitteln",
    subtitle:
      "Niemand kann ein Molekül sehen. Masse, absorbiertes Infrarotlicht und die Signale seiner Wasserstoff- und Kohlenstoffatome sind die Hinweise, aus denen eine Struktur erschlossen wird.",
  },
  mechanisms: {
    title: "Mechanismen und Energieprofile",
    subtitle:
      "Was zwischen Anfang und Ende geschieht: Berge, Täler, kurzlebige Zwischenstufen, und warum der höchste Berg das Tempo bestimmt.",
  },
  polymers: {
    title: "Polymere: Ketten aus Tausenden",
    subtitle:
      "Zwei Wege, eine Kette wachsen zu lassen, durch Öffnen von Doppelbindungen oder durch Abspalten von Wasser, und wie Kettenlänge, Verzweigung und Vernetzung bestimmen, was der Werkstoff kann.",
  },
  "plastics-and-the-planet": {
    title: "Kunststoffe und der Planet",
    subtitle:
      "Das stabile Kohlenstoffgerüst, das Kunststoffe nützlich macht, lässt sie auch Jahrhunderte überdauern. Was sich recyceln lässt, was nicht, und warum.",
  },
  "fuels-and-petrochemistry": {
    title: "Kraftstoffe und Petrochemie",
    subtitle:
      "Rohöl wird nach dem Siedepunkt sortiert, durch Cracken zugeschnitten und dann größtenteils verbrannt. Folge dem Kohlenstoff von der Kolonne bis zum Auspuff.",
  },
  "sugars-and-fats": {
    title: "Zucker und Fette",
    subtitle:
      "Zucker sind Kohlenstoffketten voller OH-Gruppen, Fette sind Ester mit langen Kohlenwasserstoffschwänzen. Dieser Unterschied erklärt, was sich löst, was schmilzt und was die meiste Energie speichert.",
  },
  "amino-acids-and-proteins": {
    title: "Aminosäuren und Proteine",
    subtitle:
      "Ein Amin und eine Säure am selben Kohlenstoff, zwanzig verschiedene Seitenketten und die Amidbindung, die sie zu den Molekülen aufreiht, die in einer Zelle fast alles erledigen.",
  },
  "medicines-and-design": {
    title: "Arzneistoffe und Moleküldesign",
    subtitle:
      "Ein Arzneistoff ist ein kleines Molekül, das zu einem großen passt. Funktionelle Gruppen, Gestalt und Händigkeit entscheiden, ob es bindet, und warum der Tausch einer Gruppe alles ändern kann.",
  },
  "project-molecule-portrait": {
    title: "Projekt: Ein Molekülporträt",
    subtitle:
      "Such dir ein Molekül von einem Etikett zu Hause aus, zeichne es, lies seine Struktur so, wie man es in der Chemie tut, sag sein Verhalten vorher und prüf deine Vorhersagen an Messwerten.",
  },
};

/**
 * The Story Toolbox — Saga Academy's signature reference, the counterpart to
 * the sibling courses' reference tables.
 *
 * Storytellers reach for the same few dozen devices again and again: ways to
 * arrange time, kinds of character, engines of suspense, carriers of meaning
 * and turns of the sentence. Each entry carries a memory hook (`*stars*` mark
 * the load-bearing words), because recognising a red herring while reading is
 * easy and remembering to plant one while writing is not.
 *
 * Every entry has a unique `id`; the review deck keys drill cards as
 * `sd:<id>` (see DevicesDrill.tsx).
 */

export type DeviceKind = "structure" | "character" | "tension" | "meaning" | "style";

export interface DeviceEntry {
  /** Unique across the dataset — used in review-deck keys. */
  id: string;
  /** Tile glyph — every device gets a face. */
  glyph: string;
  name: string;
  nameDe: string;
  /** What the device does, in one clause (reads after "Which device …?"). */
  use: string;
  useDe: string;
  kind: DeviceKind;
  /** English memory hook; `*stars*` mark the emphasised words. */
  hook: string;
  /** German Eselsbrücke, same convention. */
  esel: string;
}

export const DEVICE_ENTRIES: DeviceEntry[] = [
  /* ---- structure & time: where the story starts, and in what order ---- */
  { id: "in-medias-res", glyph: "🏃", name: "in medias res", nameDe: "In medias res", kind: "structure",
    use: "opens in the middle of the action and explains later", useDe: "setzt mitten in der Handlung ein und erklärt später",
    hook: "Latin for *into the middle of things*: skip the weather and the breakfast, start where something is already going wrong. The reader catches up — and is hooked while doing it.",
    esel: "Latein für *mitten hinein*: Wetter und Frühstück überspringen, dort anfangen, wo schon etwas schiefläuft. Der Leser holt auf — und hängt am Haken, während er das tut." },
  { id: "frame-story", glyph: "🖼️", name: "frame story", nameDe: "Rahmenerzählung", kind: "structure",
    use: "wraps one story inside another told by a character", useDe: "bettet eine Geschichte in eine andere ein, die eine Figur erzählt",
    hook: "A *picture inside a picture frame*: someone sits down to tell a tale, and the tale is the real story. Scheherazade survives by keeping the frame alive one night at a time.",
    esel: "Ein *Bild im Bilderrahmen*: Jemand setzt sich hin und erzählt, und das Erzählte ist die eigentliche Geschichte. Scheherazade überlebt, indem sie den Rahmen Nacht für Nacht am Leben hält." },
  { id: "flashback", glyph: "⏪", name: "flashback", nameDe: "Rückblende", kind: "structure",
    use: "interrupts the present to show an earlier event", useDe: "unterbricht die Gegenwart, um ein früheres Ereignis zu zeigen",
    hook: "A *rewind button with a price*: every flashback stops the clock of the main story. Use one only when the past changes how we read the present — not to deliver a résumé.",
    esel: "Eine *Rückspultaste mit Preis*: Jede Rückblende hält die Uhr der Haupthandlung an. Nutze sie nur, wenn die Vergangenheit verändert, wie wir die Gegenwart lesen — nicht, um einen Lebenslauf abzuliefern." },
  { id: "flash-forward", glyph: "⏩", name: "flash-forward", nameDe: "Vorausblende", kind: "structure",
    use: "shows a future event before the story reaches it", useDe: "zeigt ein künftiges Ereignis, bevor die Geschichte dort ankommt",
    hook: "Tell them the ending and they read harder: the question shifts from *what* happens to *how on earth* we get there. Many crime stories open on the body and then go back.",
    esel: "Verrate das Ende, und sie lesen gespannter: Die Frage wechselt von *was* passiert zu *wie um Himmels willen* es dazu kommt. Viele Krimis beginnen mit der Leiche und springen dann zurück." },
  { id: "chekhovs-gun", glyph: "🔫", name: "Chekhov's gun", nameDe: "Tschechows Gewehr", kind: "structure",
    use: "makes every prominent detail pay off later", useDe: "sorgt dafür, dass jedes betonte Detail später eingelöst wird",
    hook: "*If a gun hangs on the wall in act one, it must go off by act three.* It cuts both ways: plant what you will use, and cut what you never fire.",
    esel: "*Hängt im ersten Akt ein Gewehr an der Wand, muss es im dritten losgehen.* Das gilt in beide Richtungen: Pflanze, was du brauchst, und streiche, was nie feuert." },
  { id: "bookends", glyph: "📚", name: "bookends", nameDe: "Klammer (Bookends)", kind: "structure",
    use: "ends on an image or scene that mirrors the opening", useDe: "endet mit einem Bild oder einer Szene, die den Anfang spiegelt",
    hook: "Same place, same gesture, *different person*: the echo of the opening makes the change visible without a word of explanation. The circle closes and the reader feels the distance travelled.",
    esel: "Gleicher Ort, gleiche Geste, *anderer Mensch*: Das Echo des Anfangs macht die Veränderung sichtbar, ohne ein Wort zu erklären. Der Kreis schließt sich, und der Leser spürt den zurückgelegten Weg." },

  /* ---- character: who carries the story ---- */
  { id: "foil", glyph: "🪞", name: "foil", nameDe: "Kontrastfigur (Folie)", kind: "character",
    use: "contrasts with the protagonist to make their traits stand out", useDe: "kontrastiert mit der Hauptfigur, damit deren Züge hervortreten",
    hook: "Jewellers set a gem on *shiny foil* so it sparkles more. A cautious friend makes the hero look reckless; a cheerful one makes the gloom visible.",
    esel: "Juweliere legen einen Edelstein auf *glänzende Folie*, damit er stärker funkelt. Ein vorsichtiger Freund lässt den Helden leichtsinnig wirken; ein fröhlicher macht seine Düsternis sichtbar." },
  { id: "unreliable-narrator", glyph: "🤥", name: "unreliable narrator", nameDe: "Unzuverlässiger Erzähler", kind: "character",
    use: "tells the story in a voice the reader learns not to trust", useDe: "erzählt mit einer Stimme, der der Leser zu misstrauen lernt",
    hook: "The narrator is a *witness on the stand* — and the reader is the jury. The fun is in the gap between what they say and what the details let slip.",
    esel: "Der Erzähler ist ein *Zeuge im Zeugenstand* — und der Leser die Jury. Der Reiz liegt in der Lücke zwischen dem, was er sagt, und dem, was die Details verraten." },
  { id: "antihero", glyph: "🦹", name: "antihero", nameDe: "Antiheld", kind: "character",
    use: "puts a protagonist without heroic virtues at the centre", useDe: "stellt eine Hauptfigur ohne Heldentugenden ins Zentrum",
    hook: "We follow them *not because they are good but because they are vivid* — and because they want something badly. Competence, wit or a wound buys the loyalty that virtue usually buys.",
    esel: "Wir folgen ihnen *nicht, weil sie gut sind, sondern weil sie lebendig sind* — und weil sie etwas unbedingt wollen. Können, Witz oder eine Wunde kaufen die Treue des Lesers, die sonst die Tugend kauft." },
  { id: "mentor", glyph: "🧙", name: "mentor", nameDe: "Mentor", kind: "character",
    use: "gives the hero knowledge or a gift, then steps aside", useDe: "gibt dem Helden Wissen oder eine Gabe und tritt dann zur Seite",
    hook: "The mentor's last job is to *leave* — by death, distance or departure — so the hero has to stand alone. A mentor who stays solves the climax for them.",
    esel: "Die letzte Aufgabe des Mentors ist zu *gehen* — durch Tod, Entfernung oder Abschied —, damit der Held allein bestehen muss. Ein Mentor, der bleibt, löst ihm den Höhepunkt." },
  { id: "tragic-flaw", glyph: "💔", name: "tragic flaw", nameDe: "Tragischer Fehler (Hamartia)", kind: "character",
    use: "gives the hero a weakness that drives their downfall", useDe: "gibt dem Helden eine Schwäche, die seinen Untergang antreibt",
    hook: "The crack the plot *leans on until it breaks*: pride, jealousy, ambition. The tragedy is that the same trait that makes them great makes them fall.",
    esel: "Der Riss, gegen den die Handlung *drückt, bis er bricht*: Stolz, Eifersucht, Ehrgeiz. Tragisch daran ist, dass derselbe Zug, der sie groß macht, sie stürzen lässt." },
  { id: "wound", glyph: "🩹", name: "the wound (ghost)", nameDe: "Die Wunde (Ghost)", kind: "character",
    use: "plants a past hurt that explains the character's lie", useDe: "setzt eine alte Verletzung, die die Lebenslüge der Figur erklärt",
    hook: "The *ghost that haunts the present*: something happened before page one, and the character built a false belief to never feel it again. The arc is the belief cracking.",
    esel: "Der *Geist, der in der Gegenwart spukt*: Vor Seite eins ist etwas passiert, und die Figur hat einen falschen Glauben gebaut, um es nie wieder zu fühlen. Der Bogen ist das Zerbrechen dieses Glaubens." },

  /* ---- tension & suspense: why the reader turns the page ---- */
  { id: "cliffhanger", glyph: "🧗", name: "cliffhanger", nameDe: "Cliffhanger", kind: "tension",
    use: "ends a chapter or episode at a moment of unresolved danger", useDe: "beendet ein Kapitel oder eine Folge im Moment ungelöster Gefahr",
    hook: "Leave the hero *hanging from the cliff edge* and cut. The question mark at the chapter end is the hook that pulls the reader into the next one — use it, don't abuse it.",
    esel: "Lass den Helden *an der Klippe hängen* und schneide. Das Fragezeichen am Kapitelende ist der Haken, der den Leser ins nächste zieht — benutzen, nicht missbrauchen." },
  { id: "dramatic-irony", glyph: "🎭", name: "dramatic irony", nameDe: "Dramatische Ironie", kind: "tension",
    use: "lets the reader know something a character does not", useDe: "lässt den Leser etwas wissen, was eine Figur nicht weiß",
    hook: "We see the *bomb under the table*; they keep chatting. Suspense is knowing more than the characters — surprise is knowing less. Suspense lasts longer.",
    esel: "Wir sehen die *Bombe unter dem Tisch*; sie plaudern weiter. Spannung heißt, mehr zu wissen als die Figuren — Überraschung, weniger. Spannung hält länger." },
  { id: "ticking-clock", glyph: "⏰", name: "ticking clock", nameDe: "Tickende Uhr", kind: "tension",
    use: "sets a deadline that squeezes the time left to act", useDe: "setzt eine Frist, die die Zeit zum Handeln zusammenpresst",
    hook: "Add a *countdown* and every scene doubles as a scene that costs time. The wedding is Saturday, the ship sails at dawn: urgency without a single explosion.",
    esel: "Füge einen *Countdown* hinzu, und jede Szene ist zugleich eine, die Zeit kostet. Die Hochzeit ist am Samstag, das Schiff legt im Morgengrauen ab: Dringlichkeit ohne eine einzige Explosion." },
  { id: "red-herring", glyph: "🐟", name: "red herring", nameDe: "Falsche Fährte", kind: "tension",
    use: "plants a misleading clue that points the wrong way", useDe: "legt einen irreführenden Hinweis, der in die falsche Richtung zeigt",
    hook: "A *smoked fish dragged across the trail* throws the hounds off the scent. Fair-play rule: the false clue must be honestly explainable once the truth comes out.",
    esel: "Ein *geräucherter Hering, über die Spur gezogen*, bringt die Hunde von der Fährte ab. Fairnessregel: Der falsche Hinweis muss sich ehrlich erklären lassen, sobald die Wahrheit herauskommt." },
  { id: "macguffin", glyph: "💼", name: "MacGuffin", nameDe: "MacGuffin", kind: "tension",
    use: "gives everyone an object to chase that matters only as a goal", useDe: "gibt allen ein Objekt zum Jagen, das nur als Ziel zählt",
    hook: "The *briefcase whose contents we never see*: the papers, the statue, the formula. It doesn't matter what it is — only that everyone wants it badly.",
    esel: "Der *Koffer, dessen Inhalt wir nie sehen*: die Papiere, die Statue, die Formel. Egal, was es ist — Hauptsache, alle wollen es unbedingt." },
  { id: "reversal", glyph: "🔄", name: "reversal (twist)", nameDe: "Umschlag (Twist)", kind: "tension",
    use: "turns the situation into its opposite in a single move", useDe: "verkehrt die Lage mit einem Schlag ins Gegenteil",
    hook: "*Surprising, yet inevitable*: the best twist is the one the reader could have seen coming and didn't. On a second read, every clue was already there.",
    esel: "*Überraschend und doch unvermeidlich*: Der beste Twist ist der, den der Leser hätte kommen sehen können und nicht sah. Beim zweiten Lesen lag jeder Hinweis schon da." },

  /* ---- meaning: what the story is about underneath ---- */
  { id: "motif", glyph: "🔁", name: "motif", nameDe: "Motiv (Leitmotiv)", kind: "meaning",
    use: "repeats an image or idea to tie the story together", useDe: "wiederholt ein Bild oder eine Idee, um die Geschichte zusammenzubinden",
    hook: "A *melody that keeps coming back*: rain at every funeral, mirrors in every lie. Each return gathers meaning from the last.",
    esel: "Eine *Melodie, die immer wiederkehrt*: Regen bei jeder Beerdigung, Spiegel bei jeder Lüge. Jede Wiederkehr sammelt Bedeutung aus der letzten." },
  { id: "symbol", glyph: "🕊️", name: "symbol", nameDe: "Symbol", kind: "meaning",
    use: "lets a concrete thing stand for an abstract idea", useDe: "lässt ein konkretes Ding für eine abstrakte Idee stehen",
    hook: "A *thing that works first as a thing*: the green light across the bay is a real lamp before it is longing. If the object doesn't work on the literal level, the symbol creaks.",
    esel: "Ein *Ding, das zuerst als Ding funktioniert*: Das grüne Licht über der Bucht ist eine echte Lampe, bevor es Sehnsucht ist. Funktioniert der Gegenstand nicht wörtlich, knarzt das Symbol." },
  { id: "theme", glyph: "🧭", name: "theme", nameDe: "Thema", kind: "meaning",
    use: "is the underlying question the whole story argues about", useDe: "ist die Grundfrage, über die die ganze Geschichte verhandelt",
    hook: "Not the topic but the *argument*: 'war' is a topic; 'loyalty can be a cage' is a theme. Ask it as a question and let the characters answer it differently.",
    esel: "Nicht das Sujet, sondern die *These*: „Krieg“ ist ein Sujet; „Loyalität kann ein Käfig sein“ ist ein Thema. Stell es als Frage und lass die Figuren es verschieden beantworten." },
  { id: "allegory", glyph: "🐷", name: "allegory", nameDe: "Allegorie", kind: "meaning",
    use: "tells a whole story that maps point by point onto another meaning", useDe: "erzählt eine ganze Geschichte, die Punkt für Punkt eine zweite Bedeutung abbildet",
    hook: "A symbol *stretched over the whole plot*: farm animals take over a farm, and every pig is a politician. One-to-one mapping — clear, powerful, and hard to surprise with.",
    esel: "Ein Symbol, *über den ganzen Plot gespannt*: Tiere übernehmen einen Bauernhof, und jedes Schwein ist ein Politiker. Eins-zu-eins-Zuordnung — klar, kraftvoll und schwer zu überraschen." },
  { id: "pathetic-fallacy", glyph: "⛈️", name: "pathetic fallacy", nameDe: "Wetter als Stimmung", kind: "meaning",
    use: "lets weather or landscape mirror a character's feelings", useDe: "lässt Wetter oder Landschaft die Gefühle einer Figur spiegeln",
    hook: "The *sky takes sides*: a storm breaks at the quarrel, the sun comes out at the reunion. Cheap when obvious — strong when the weather pointedly refuses to match.",
    esel: "Der *Himmel ergreift Partei*: Beim Streit bricht ein Gewitter los, beim Wiedersehen kommt die Sonne. Billig, wenn es offensichtlich ist — stark, wenn sich das Wetter demonstrativ weigert mitzuspielen." },
  { id: "epiphany", glyph: "💡", name: "epiphany", nameDe: "Epiphanie", kind: "meaning",
    use: "gives a character a sudden moment of deep insight", useDe: "schenkt einer Figur einen plötzlichen Moment tiefer Einsicht",
    hook: "The *light switches on* inside the character — often over something small: a smell, a glance, a song. It earns its weight only if everything before was quietly building to it.",
    esel: "In der Figur *geht das Licht an* — oft an etwas Kleinem: ein Geruch, ein Blick, ein Lied. Gewicht hat das nur, wenn alles davor still darauf hingearbeitet hat." },

  /* ---- style & voice: how the sentences do it ---- */
  { id: "metaphor", glyph: "🌉", name: "metaphor", nameDe: "Metapher", kind: "style",
    use: "describes one thing as if it were another", useDe: "beschreibt eine Sache, als wäre sie eine andere",
    hook: "A *bridge between two worlds*: 'the city was a held breath'. Pick the image from your character's world — a sailor's metaphors smell of salt, a baker's of yeast.",
    esel: "Eine *Brücke zwischen zwei Welten*: „Die Stadt war ein angehaltener Atem.“ Nimm das Bild aus der Welt deiner Figur — die Metaphern eines Seemanns riechen nach Salz, die einer Bäckerin nach Hefe." },
  { id: "subtext", glyph: "🧊", name: "subtext", nameDe: "Subtext", kind: "style",
    use: "lets characters mean more than they say", useDe: "lässt Figuren mehr meinen, als sie sagen",
    hook: "The *iceberg under the dialogue*: they argue about the dishes; they are talking about the marriage. Readers love doing the decoding themselves — don't do it for them.",
    esel: "Der *Eisberg unter dem Dialog*: Sie streiten über den Abwasch; sie reden über die Ehe. Leser entschlüsseln das gern selbst — nimm es ihnen nicht ab." },
  { id: "free-indirect", glyph: "🗯️", name: "free indirect speech", nameDe: "Erlebte Rede", kind: "style",
    use: "blends the narrator's voice with a character's thoughts", useDe: "verschmilzt die Stimme des Erzählers mit den Gedanken einer Figur",
    hook: "Third person *wearing the character's voice*: 'She looked at the bill. Twelve euros for a salad — honestly.' No 'she thought', yet we're inside her head.",
    esel: "Dritte Person *in der Stimme der Figur*: „Sie sah auf die Rechnung. Zwölf Euro für einen Salat — also wirklich.“ Kein „dachte sie“, und doch sind wir in ihrem Kopf." },
  { id: "rule-of-three", glyph: "3️⃣", name: "rule of three", nameDe: "Dreierregel", kind: "style",
    use: "uses a pattern of three, often with a twist on the third", useDe: "nutzt ein Dreiermuster, oft mit einer Wendung beim dritten",
    hook: "*One is an event, two is a pattern, three breaks it.* Three brothers, three wishes, three tries — the third is where the story turns or the joke lands.",
    esel: "*Eins ist ein Ereignis, zwei ein Muster, drei bricht es.* Drei Brüder, drei Wünsche, drei Versuche — beim dritten kippt die Geschichte oder zündet die Pointe." },
  { id: "understatement", glyph: "🤏", name: "understatement", nameDe: "Untertreibung", kind: "style",
    use: "says less than the situation warrants, for effect", useDe: "sagt weniger, als die Lage verdient — mit Absicht",
    hook: "The house is on fire; he says, *'Bit warm in here.'* Underplaying lets the reader feel the size of the thing themselves — and often hits harder than a scream.",
    esel: "Das Haus brennt; er sagt: *„Etwas warm hier drin.“* Wer untertreibt, lässt den Leser die Größe der Sache selbst spüren — und trifft oft härter als ein Schrei." },
  { id: "telling-detail", glyph: "🔍", name: "telling detail", nameDe: "Sprechendes Detail", kind: "style",
    use: "picks one specific detail that implies a whole picture", useDe: "wählt ein einziges konkretes Detail, das ein ganzes Bild andeutet",
    hook: "Not 'he was poor' but *the cardboard in his shoe*. One precise, surprising detail does the work of a paragraph of adjectives — the reader builds the rest.",
    esel: "Nicht „er war arm“, sondern *die Pappe in seinem Schuh*. Ein genaues, überraschendes Detail leistet die Arbeit eines Absatzes voller Adjektive — den Rest baut der Leser." },
];

export const DEVICE_BY_ID: Record<string, DeviceEntry> = Object.fromEntries(DEVICE_ENTRIES.map((e) => [e.id, e]));

export const KIND_ORDER: DeviceKind[] = ["structure", "character", "tension", "meaning", "style"];

export const KIND_VAR: Record<DeviceKind, string> = {
  structure: "--sd-structure",
  character: "--sd-character",
  tension: "--sd-tension",
  meaning: "--sd-meaning",
  style: "--sd-style",
};

export function kindVar(kind: DeviceKind): string {
  return `var(${KIND_VAR[kind]})`;
}

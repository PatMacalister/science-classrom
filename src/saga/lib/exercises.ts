/**
 * Daily Practice — short, repeatable writing exercises that turn the course
 * into a habit. Each exercise trains one skill, takes five to fifteen
 * minutes and draws today's prompt from a pool (at least eight) so it stays
 * fresh when repeated. Where an exercise drills what a lesson teaches,
 * `lesson` names that lesson's slug; the practice page links to it and the
 * lesson links back.
 *
 * Completion marks are stored by practice.ts as `practice:<id>:<YYYY-MM-DD>`
 * keys in the progress `checks` map — so every `id` here must stay stable.
 */

export type SkillId = "warmup" | "character" | "structure" | "scene" | "novel";

export interface Exercise {
  /** Unique and stable — part of the stored completion keys. */
  id: string;
  glyph: string;
  skill: SkillId;
  /** Suggested duration in minutes (also the timer's default). */
  minutes: number;
  title: string;
  titleDe: string;
  instructions: string;
  instructionsDe: string;
  /** Prompt pool; EN and DE are index-aligned. */
  prompts: string[];
  promptsDe: string[];
  /** Slug of the lesson this exercise reinforces, if any. */
  lesson?: string;
}

export const SKILL_ORDER: SkillId[] = ["warmup", "character", "structure", "scene", "novel"];

export const EXERCISES: Exercise[] = [
  /* ---- warm-ups: getting words onto the page at all ---- */
  {
    id: "freewrite",
    glyph: "🌊",
    skill: "warmup",
    minutes: 10,
    title: "Ten-minute freewrite",
    titleDe: "Zehn Minuten freies Schreiben",
    instructions:
      "Start from the prompt and keep your pen moving for the whole time. Don't stop, don't cross out, don't reread. If you get stuck, write the last word again until something new arrives. Quality is not the point; flow is.",
    instructionsDe:
      "Beginne beim Impuls und lass den Stift die ganze Zeit laufen. Nicht anhalten, nicht durchstreichen, nicht zurücklesen. Wenn du hängst, schreib das letzte Wort noch einmal, bis etwas Neues kommt. Es geht nicht um Qualität, sondern um Fluss.",
    prompts: [
      "The smell of a place you haven't been back to.",
      "Something you were wrong about for years.",
      "A door you were told never to open.",
      "The last time you ran — really ran.",
      "What your hands were doing at nine this morning.",
      "A sound that means home.",
      "An object you lost and still think about.",
      "Someone you saw once and never again.",
      "The first time you were truly afraid.",
      "A rule your family had that no one else did.",
    ],
    promptsDe: [
      "Der Geruch eines Ortes, an den du nie zurückgekehrt bist.",
      "Etwas, bei dem du dich jahrelang geirrt hast.",
      "Eine Tür, die du nie öffnen solltest.",
      "Das letzte Mal, dass du gerannt bist — wirklich gerannt.",
      "Was deine Hände heute um neun Uhr morgens getan haben.",
      "Ein Geräusch, das Zuhause bedeutet.",
      "Ein Gegenstand, den du verloren hast und an den du noch denkst.",
      "Jemand, den du einmal gesehen hast und nie wieder.",
      "Das erste Mal, dass du richtig Angst hattest.",
      "Eine Regel in deiner Familie, die es sonst nirgends gab.",
    ],
  },
  {
    id: "first-lines",
    glyph: "✒️",
    skill: "warmup",
    minutes: 5,
    title: "Five first lines",
    titleDe: "Fünf erste Sätze",
    instructions:
      "Write five opening sentences for five stories that don't exist yet, all sparked by the prompt. Each must contain a specific person and something already going wrong. Star the one you would most like to keep reading.",
    instructionsDe:
      "Schreib fünf erste Sätze für fünf Geschichten, die es noch nicht gibt, alle ausgelöst vom Impuls. Jeder muss eine konkrete Person enthalten und etwas, das schon schiefläuft. Markier den, bei dem du am liebsten weiterlesen würdest.",
    prompts: [
      "A wedding.",
      "A night train.",
      "A borrowed coat.",
      "A hospital corridor at 3 a.m.",
      "A letter that arrives twenty years late.",
      "A power cut.",
      "A dog that won't stop barking.",
      "The last day of school.",
      "A key that fits no lock in the house.",
    ],
    promptsDe: [
      "Eine Hochzeit.",
      "Ein Nachtzug.",
      "Ein geliehener Mantel.",
      "Ein Krankenhausflur um drei Uhr nachts.",
      "Ein Brief, der zwanzig Jahre zu spät ankommt.",
      "Ein Stromausfall.",
      "Ein Hund, der nicht aufhört zu bellen.",
      "Der letzte Schultag.",
      "Ein Schlüssel, der zu keinem Schloss im Haus passt.",
    ],
    lesson: "start-your-novel",
  },

  /* ---- character & voice ---- */
  {
    id: "three-voices",
    glyph: "🎭",
    skill: "character",
    minutes: 15,
    title: "One moment, three voices",
    titleDe: "Ein Moment, drei Stimmen",
    instructions:
      "Tell the moment in the prompt three times, about 80 words each, in the voices of three different people who were there. Change word choice, sentence length and attitude — not just the facts. Read them aloud: could you tell who is speaking without names?",
    instructionsDe:
      "Erzähl den Moment aus dem Impuls dreimal, je etwa 80 Wörter, in den Stimmen von drei verschiedenen Menschen, die dabei waren. Ändere Wortwahl, Satzlänge und Haltung — nicht nur die Fakten. Lies sie laut: Erkennst du ohne Namen, wer spricht?",
    prompts: [
      "A glass breaks at a family dinner.",
      "A bus leaves without the last passenger.",
      "A teacher reads out the exam results.",
      "Someone finds a wallet on a park bench.",
      "A storm knocks out the lights in a small shop.",
      "A wedding speech goes wrong.",
      "The football hits a neighbour's window.",
      "A stranger asks for directions in the rain.",
    ],
    promptsDe: [
      "Bei einem Familienessen zerbricht ein Glas.",
      "Ein Bus fährt ohne den letzten Fahrgast ab.",
      "Eine Lehrerin liest die Prüfungsergebnisse vor.",
      "Jemand findet eine Geldbörse auf einer Parkbank.",
      "Ein Sturm lässt in einem kleinen Laden das Licht ausgehen.",
      "Eine Hochzeitsrede geht schief.",
      "Der Fußball trifft das Fenster der Nachbarn.",
      "Ein Fremder fragt im Regen nach dem Weg.",
    ],
    lesson: "voice",
  },
  {
    id: "hidden-want",
    glyph: "🤐",
    skill: "character",
    minutes: 15,
    title: "Dialogue with a hidden want",
    titleDe: "Dialog mit verborgenem Wunsch",
    instructions:
      "Write a conversation between the two people in the prompt. Each wants something they never say out loud. Decide both wants first and write them at the top. No narration beyond 'she said' — the wants must show through what they say, avoid and repeat.",
    instructionsDe:
      "Schreib ein Gespräch zwischen den beiden Menschen aus dem Impuls. Jeder will etwas, das er nie laut ausspricht. Leg beide Wünsche zuerst fest und schreib sie oben hin. Keine Erzählung außer „sagte sie“ — die Wünsche müssen durchscheinen in dem, was sie sagen, vermeiden und wiederholen.",
    prompts: [
      "Two siblings clearing out their late mother's flat.",
      "A landlord and a tenant who is behind on rent.",
      "Two old friends who meet by chance at an airport.",
      "A coach and the player she is about to drop.",
      "A father teaching his adult daughter to drive.",
      "Two neighbours arguing about a fence.",
      "A job interview where the interviewer is nervous too.",
      "A couple choosing paint for the nursery.",
    ],
    promptsDe: [
      "Zwei Geschwister räumen die Wohnung ihrer verstorbenen Mutter aus.",
      "Ein Vermieter und eine Mieterin, die mit der Miete im Rückstand ist.",
      "Zwei alte Freunde treffen sich zufällig am Flughafen.",
      "Eine Trainerin und die Spielerin, die sie gleich aus dem Kader nimmt.",
      "Ein Vater bringt seiner erwachsenen Tochter das Autofahren bei.",
      "Zwei Nachbarn streiten über einen Zaun.",
      "Ein Vorstellungsgespräch, bei dem auch der Fragende nervös ist.",
      "Ein Paar sucht Farbe fürs Kinderzimmer aus.",
    ],
    lesson: "want-and-need",
  },
  {
    id: "raise-stakes",
    glyph: "⚖️",
    skill: "character",
    minutes: 10,
    title: "What could they lose?",
    titleDe: "Was könnten sie verlieren?",
    instructions:
      "Take the small situation in the prompt and write three short versions (three or four sentences each). In each, raise what one specific person stands to lose — but keep it personal, not bigger. Which version would you keep reading?",
    instructionsDe:
      "Nimm die kleine Situation aus dem Impuls und schreib drei kurze Fassungen (je drei, vier Sätze). Erhöhe in jeder, was eine bestimmte Person verlieren kann — aber persönlicher, nicht größer. Bei welcher Fassung würdest du weiterlesen?",
    prompts: [
      "Someone is late for a train.",
      "A cake has to be ready by six.",
      "A boy has to return a library book.",
      "Someone forgot a friend's birthday.",
      "A choir has one rehearsal left.",
      "A woman locks herself out of her car.",
      "A man must give a short speech at work.",
      "Two children have lost the family cat.",
    ],
    promptsDe: [
      "Jemand ist spät dran für einen Zug.",
      "Ein Kuchen muss um sechs fertig sein.",
      "Ein Junge muss ein Bibliotheksbuch zurückgeben.",
      "Jemand hat den Geburtstag eines Freundes vergessen.",
      "Ein Chor hat noch eine einzige Probe.",
      "Eine Frau sperrt sich aus ihrem Auto aus.",
      "Ein Mann muss bei der Arbeit eine kurze Rede halten.",
      "Zwei Kinder haben die Familienkatze verloren.",
    ],
    lesson: "stakes",
  },

  /* ---- structure & cause ---- */
  {
    id: "but-therefore",
    glyph: "⛓️",
    skill: "structure",
    minutes: 10,
    title: "A 'but / therefore' chain",
    titleDe: "Eine „aber / deshalb“-Kette",
    instructions:
      "Start from the situation in the prompt and write eight one-line beats. Every beat must begin with BUT or THEREFORE — never 'and then'. Stop when the eighth beat leaves the character changed.",
    instructionsDe:
      "Geh von der Situation im Impuls aus und schreib acht einzeilige Schritte. Jeder Schritt muss mit ABER oder DESHALB beginnen — nie mit „und dann“. Hör auf, wenn der achte Schritt die Figur verändert zurücklässt.",
    prompts: [
      "A woman finds a stranger asleep in her car.",
      "A boy wins a goldfish at a fair.",
      "A pilot is told the runway is closed.",
      "Someone receives a parcel addressed to a neighbour who died last year.",
      "A baker runs out of flour on the busiest day of the year.",
      "A girl is chosen to read the poem at the town's anniversary.",
      "A retired spy takes up birdwatching.",
      "A man's phone autocorrects a message to his boss.",
      "Two strangers book the same holiday cottage.",
    ],
    promptsDe: [
      "Eine Frau findet einen Fremden schlafend in ihrem Auto.",
      "Ein Junge gewinnt auf dem Jahrmarkt einen Goldfisch.",
      "Einem Piloten wird gesagt, dass die Landebahn gesperrt ist.",
      "Jemand bekommt ein Paket für eine Nachbarin, die letztes Jahr gestorben ist.",
      "Einem Bäcker geht am geschäftigsten Tag des Jahres das Mehl aus.",
      "Ein Mädchen soll beim Stadtjubiläum das Gedicht vorlesen.",
      "Ein pensionierter Spion fängt mit Vogelbeobachtung an.",
      "Das Handy eines Mannes korrigiert eine Nachricht an seine Chefin.",
      "Zwei Fremde haben dasselbe Ferienhaus gebucht.",
    ],
    lesson: "but-and-therefore",
  },
  {
    id: "hundred-words",
    glyph: "💯",
    skill: "structure",
    minutes: 15,
    title: "A 100-word complete story",
    titleDe: "Eine vollständige Geschichte in 100 Wörtern",
    instructions:
      "Write a whole story in exactly 100 words, built on the prompt. It needs a want, an obstacle and a change, and the last line must land. Count the words; cutting to exactly 100 is half the exercise.",
    instructionsDe:
      "Schreib eine ganze Geschichte in genau 100 Wörtern, aufgebaut auf dem Impuls. Sie braucht einen Wunsch, ein Hindernis und einen Wandel, und der letzte Satz muss sitzen. Zähl die Wörter; das Kürzen auf genau 100 ist die halbe Übung.",
    prompts: [
      "A second chance.",
      "The wrong suitcase.",
      "An apology that comes too late.",
      "A lie that turns out to be true.",
      "The last cup of coffee.",
      "Moving day.",
      "A photograph nobody remembers taking.",
      "A shortcut through the woods.",
      "The day the river froze.",
    ],
    promptsDe: [
      "Eine zweite Chance.",
      "Der falsche Koffer.",
      "Eine Entschuldigung, die zu spät kommt.",
      "Eine Lüge, die sich als wahr herausstellt.",
      "Die letzte Tasse Kaffee.",
      "Umzugstag.",
      "Ein Foto, an dessen Aufnahme sich niemand erinnert.",
      "Eine Abkürzung durch den Wald.",
      "Der Tag, an dem der Fluss zufror.",
    ],
    lesson: "what-is-a-story",
  },
  {
    id: "shape-sketch",
    glyph: "📈",
    skill: "structure",
    minutes: 10,
    title: "Sketch it in a shape",
    titleDe: "In einer Form skizzieren",
    instructions:
      "Outline a story in five bullet points that follows the shape named in the prompt. Mark each bullet up or down for the hero's fortune. Then ask: is the highest or lowest point where the shape needs it?",
    instructionsDe:
      "Skizziere eine Geschichte in fünf Stichpunkten, die der Form aus dem Impuls folgt. Markier bei jedem Stichpunkt, ob das Glück der Figur steigt oder fällt. Frag dann: Liegt der höchste oder tiefste Punkt dort, wo die Form ihn braucht?",
    prompts: [
      "Man in a hole — a chef who loses her restaurant.",
      "Rags to riches — a street musician.",
      "Icarus — a young politician.",
      "Cinderella — a substitute goalkeeper.",
      "Tragedy — a lighthouse keeper.",
      "Man in a hole — two brothers on a failed camping trip.",
      "Oedipus — a detective investigating her own family.",
      "Rags to riches — a dog at an animal shelter.",
    ],
    promptsDe: [
      "Mann im Loch — eine Köchin, die ihr Restaurant verliert.",
      "Vom Tellerwäscher zum Millionär — ein Straßenmusiker.",
      "Ikarus — ein junger Politiker.",
      "Aschenputtel — eine Ersatztorhüterin.",
      "Tragödie — ein Leuchtturmwärter.",
      "Mann im Loch — zwei Brüder auf einem missglückten Zeltausflug.",
      "Ödipus — eine Ermittlerin, die gegen die eigene Familie ermittelt.",
      "Vom Tellerwäscher zum Millionär — ein Hund im Tierheim.",
    ],
    lesson: "story-shapes",
  },

  /* ---- scene & detail ---- */
  {
    id: "one-sense",
    glyph: "👂",
    skill: "scene",
    minutes: 10,
    title: "A place through one sense",
    titleDe: "Ein Ort durch einen einzigen Sinn",
    instructions:
      "Describe the place in the prompt in about 150 words using only the sense named. No sight words unless sight is the sense. Find at least one detail that tells us something about the people who use the place.",
    instructionsDe:
      "Beschreib den Ort aus dem Impuls in etwa 150 Wörtern und nutze nur den genannten Sinn. Keine Seh-Wörter, außer Sehen ist der Sinn. Finde mindestens ein Detail, das etwas über die Menschen verrät, die den Ort nutzen.",
    prompts: [
      "A hospital waiting room — sound.",
      "A grandmother's kitchen — smell.",
      "A night bus — touch.",
      "A swimming pool changing room — smell.",
      "A forest after rain — sound.",
      "A market at closing time — sight, but only colours.",
      "An empty school in August — sound.",
      "A car on a long family drive — touch.",
      "A bakery at 4 a.m. — smell.",
    ],
    promptsDe: [
      "Ein Wartezimmer im Krankenhaus — Hören.",
      "Die Küche einer Großmutter — Riechen.",
      "Ein Nachtbus — Tasten.",
      "Eine Umkleide im Schwimmbad — Riechen.",
      "Ein Wald nach dem Regen — Hören.",
      "Ein Markt kurz vor Schluss — Sehen, aber nur Farben.",
      "Eine leere Schule im August — Hören.",
      "Ein Auto auf einer langen Familienfahrt — Tasten.",
      "Eine Bäckerei um vier Uhr morgens — Riechen.",
    ],
    lesson: "worldbuilding",
  },
  {
    id: "told-to-shown",
    glyph: "🎬",
    skill: "scene",
    minutes: 15,
    title: "Rewrite a told line as shown",
    titleDe: "Einen behaupteten Satz zeigen",
    instructions:
      "The prompt tells a feeling. Rewrite it as a short scene of about 150 words that never names the feeling. Use action, dialogue and one telling detail. Give it to someone and ask what the character feels.",
    instructionsDe:
      "Der Impuls behauptet ein Gefühl. Schreib daraus eine kurze Szene von etwa 150 Wörtern, die das Gefühl nie benennt. Nutze Handlung, Dialog und ein sprechendes Detail. Gib sie jemandem und frag, was die Figur fühlt.",
    prompts: [
      "She was jealous of her sister.",
      "He was terrified of the interview.",
      "They were bored with each other.",
      "She was proud of her son.",
      "He was lonely after the move.",
      "She was furious with her boss.",
      "He was in love with his best friend.",
      "They were relieved the operation went well.",
    ],
    promptsDe: [
      "Sie war eifersüchtig auf ihre Schwester.",
      "Er hatte panische Angst vor dem Vorstellungsgespräch.",
      "Sie langweilten sich miteinander.",
      "Sie war stolz auf ihren Sohn.",
      "Er war einsam nach dem Umzug.",
      "Sie war wütend auf ihren Chef.",
      "Er war in seinen besten Freund verliebt.",
      "Sie waren erleichtert, dass die Operation gut verlaufen war.",
    ],
    lesson: "show-and-tell",
  },
  {
    id: "plant-payoff",
    glyph: "🌱",
    skill: "scene",
    minutes: 10,
    title: "Plant it, pay it off",
    titleDe: "Pflanzen und ernten",
    instructions:
      "Write a short scene (about 200 words). Mention the object in the prompt casually in the first paragraph, as if it didn't matter. In the last paragraph, make it decide the outcome. Does the ending feel both surprising and inevitable?",
    instructionsDe:
      "Schreib eine kurze Szene (etwa 200 Wörter). Erwähne den Gegenstand aus dem Impuls im ersten Absatz beiläufig, als wäre er unwichtig. Lass ihn im letzten Absatz über den Ausgang entscheiden. Wirkt das Ende zugleich überraschend und unausweichlich?",
    prompts: [
      "A spare key under a flowerpot.",
      "A torch with weak batteries.",
      "A grandfather's pocket watch.",
      "A jar of honey.",
      "A broken umbrella.",
      "A child's drawing on the fridge.",
      "A ferry timetable.",
      "A bicycle bell.",
    ],
    promptsDe: [
      "Ein Ersatzschlüssel unter einem Blumentopf.",
      "Eine Taschenlampe mit schwachen Batterien.",
      "Die Taschenuhr eines Großvaters.",
      "Ein Glas Honig.",
      "Ein kaputter Regenschirm.",
      "Eine Kinderzeichnung am Kühlschrank.",
      "Ein Fährfahrplan.",
      "Eine Fahrradklingel.",
    ],
    lesson: "setup-and-payoff",
  },

  /* ---- the novel: keeping a long project moving ---- */
  {
    id: "next-250",
    glyph: "📖",
    skill: "novel",
    minutes: 15,
    title: "The next 250 words of your novel",
    titleDe: "Die nächsten 250 Wörter deines Romans",
    instructions:
      "Open your novel where you stopped and write the next 250 words — about one page. Don't reread more than the last paragraph. Today's prompt is a nudge if you're stuck; ignore it if you're not.",
    instructionsDe:
      "Öffne deinen Roman, wo du aufgehört hast, und schreib die nächsten 250 Wörter — etwa eine Seite. Lies nicht mehr als den letzten Absatz zurück. Der Impuls des Tages ist ein Schubs, falls du hängst; ignorier ihn, falls nicht.",
    prompts: [
      "Start with a line of dialogue.",
      "Something arrives that nobody ordered.",
      "Your viewpoint character notices one thing they have never noticed before.",
      "Make the current scene end worse than it began.",
      "Someone lies, and the reader knows it.",
      "Cut to the next morning.",
      "Let a minor character want something.",
      "Put the weather to work: make it get in someone's way.",
      "Write the scene you have been avoiding.",
    ],
    promptsDe: [
      "Beginne mit einer Zeile Dialog.",
      "Etwas kommt an, das niemand bestellt hat.",
      "Deine Perspektivfigur bemerkt etwas, das ihr noch nie aufgefallen ist.",
      "Lass die aktuelle Szene schlechter enden, als sie begann.",
      "Jemand lügt, und der Leser weiß es.",
      "Schneide zum nächsten Morgen.",
      "Lass eine Nebenfigur etwas wollen.",
      "Lass das Wetter arbeiten: Es soll jemandem im Weg stehen.",
      "Schreib die Szene, um die du dich drückst.",
    ],
    lesson: "drafting",
  },
  {
    id: "scene-card",
    glyph: "🗂️",
    skill: "novel",
    minutes: 10,
    title: "A scene card",
    titleDe: "Eine Szenenkarte",
    instructions:
      "For the situation in the prompt (or the next scene of your own novel), fill in six lines: GOAL, CONFLICT, DISASTER, then REACTION, DILEMMA, DECISION. The decision must give the next scene its goal.",
    instructionsDe:
      "Füll für die Situation aus dem Impuls (oder die nächste Szene deines eigenen Romans) sechs Zeilen aus: ZIEL, KONFLIKT, DESASTER, dann REAKTION, DILEMMA, ENTSCHEIDUNG. Die Entscheidung muss der nächsten Szene ihr Ziel geben.",
    prompts: [
      "A thief needs the night guard's keycard.",
      "A daughter wants her father to sign the care-home papers.",
      "A runner must qualify in the final heat.",
      "A teacher tries to stop a fight before the head arrives.",
      "A journalist needs one quote before the deadline.",
      "A climber wants to reach the hut before dark.",
      "A shop owner must persuade the bank to wait a month.",
      "A boy tries to get his brother home before their mother wakes.",
    ],
    promptsDe: [
      "Ein Dieb braucht die Schlüsselkarte des Nachtwächters.",
      "Eine Tochter will, dass ihr Vater die Pflegeheim-Papiere unterschreibt.",
      "Eine Läuferin muss sich im letzten Lauf qualifizieren.",
      "Ein Lehrer will eine Schlägerei beenden, bevor die Direktorin kommt.",
      "Eine Journalistin braucht vor Redaktionsschluss noch ein Zitat.",
      "Ein Bergsteiger will die Hütte vor Einbruch der Dunkelheit erreichen.",
      "Eine Ladenbesitzerin muss die Bank überreden, einen Monat zu warten.",
      "Ein Junge versucht, seinen Bruder nach Hause zu bringen, bevor die Mutter aufwacht.",
    ],
    lesson: "scene-and-sequel",
  },
  {
    id: "pov-switch",
    glyph: "🎥",
    skill: "novel",
    minutes: 15,
    title: "Switch the camera",
    titleDe: "Die Kamera wechseln",
    instructions:
      "Write the moment in the prompt twice, about 120 words each: once in close third person from one character, once from another. Each version may only reveal what its viewpoint character can know. What does each version hide?",
    instructionsDe:
      "Schreib den Moment aus dem Impuls zweimal, je etwa 120 Wörter: einmal personal aus der Sicht der einen Figur, einmal aus der Sicht der anderen. Jede Fassung darf nur zeigen, was ihre Perspektivfigur wissen kann. Was verbirgt jede Fassung?",
    prompts: [
      "A doctor gives a patient the test results.",
      "A shop assistant catches a customer shoplifting.",
      "A grandmother meets her grandson's new partner.",
      "A referee makes a call that ends the match.",
      "A waiter brings the wrong dish to a first date.",
      "A driving examiner fails a candidate.",
      "A ferry captain tells the passengers they must turn back.",
      "A neighbour returns a borrowed ladder — broken.",
    ],
    promptsDe: [
      "Eine Ärztin teilt einem Patienten die Testergebnisse mit.",
      "Ein Verkäufer erwischt eine Kundin beim Ladendiebstahl.",
      "Eine Großmutter lernt die neue Partnerin ihres Enkels kennen.",
      "Ein Schiedsrichter trifft eine Entscheidung, die das Spiel beendet.",
      "Ein Kellner bringt bei einem ersten Date das falsche Gericht.",
      "Ein Fahrprüfer lässt eine Kandidatin durchfallen.",
      "Eine Fährkapitänin sagt den Fahrgästen, dass sie umkehren müssen.",
      "Ein Nachbar bringt eine geliehene Leiter zurück — kaputt.",
    ],
    lesson: "point-of-view",
  },
  {
    id: "premise-sprint",
    glyph: "💡",
    skill: "novel",
    minutes: 5,
    title: "Premise sprint",
    titleDe: "Prämissen-Sprint",
    instructions:
      "In five minutes, write three one-sentence novel premises from the seed in the prompt: protagonist, want, obstacle, stakes. Make each one a different genre. Keep the best in a file — a premise collection is a writer's savings account.",
    instructionsDe:
      "Schreib in fünf Minuten drei Romanprämissen in je einem Satz aus dem Keim im Impuls: Hauptfigur, Wunsch, Hindernis, Einsatz. Jede in einem anderen Genre. Heb die beste in einer Datei auf — eine Prämissensammlung ist das Sparkonto einer Autorin.",
    prompts: [
      "An island with no children.",
      "A map that is wrong on purpose.",
      "The last speaker of a language.",
      "A wedding that must not happen.",
      "A town that votes on everything.",
      "A forger of famous letters.",
      "A heatwave that will not end.",
      "Twins separated at a border.",
      "A museum that opens only at night.",
    ],
    promptsDe: [
      "Eine Insel ohne Kinder.",
      "Eine Landkarte, die absichtlich falsch ist.",
      "Die letzte Sprecherin einer Sprache.",
      "Eine Hochzeit, die nicht stattfinden darf.",
      "Eine Stadt, die über alles abstimmt.",
      "Ein Fälscher berühmter Briefe.",
      "Eine Hitzewelle, die nicht enden will.",
      "Zwillinge, an einer Grenze getrennt.",
      "Ein Museum, das nur nachts öffnet.",
    ],
    lesson: "novel-premise",
  },
];

export const EXERCISE_BY_ID: Record<string, Exercise> = Object.fromEntries(EXERCISES.map((e) => [e.id, e]));

/** The first exercise that reinforces a given lesson, for the lesson's back-link. */
export function exerciseForLesson(slug: string): Exercise | undefined {
  return EXERCISES.find((e) => e.lesson === slug);
}

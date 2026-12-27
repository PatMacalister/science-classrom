"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/*
 * Kelvin Academy's interface dictionary. Same shape as the other courses:
 * `useLang()` for the language (shared across the whole site under one key),
 * `useT()` for lookups. Lesson bodies are localized separately in
 * curriculum/de/*. Placeholders use {name} and are filled by fmt().
 */

export type Lang = "en" | "de";

const LANG_KEY = "science-lang";

const EN = {
  /* topbar */
  complete: "{done} / {total} complete",
  lessonsWord: "lessons",
  refLink: "⚙️ Engine Room",
  searchTitle: "Search all lessons",
  /* home */
  heroTitlePre: "Learn thermodynamics",
  heroTitleZap: "by running the engine",
  heroLead: "A hands-on course in heat, work and entropy: what a thermometer measures, how heat travels, why a gas pushes back, what limits every engine and why time has a direction. Every lesson pairs readable theory with a simulation you operate yourself: bring two boxes of bouncing particles into contact and watch their speeds even out, heat a block of ice at constant power and see the plateaus draw themselves, drive a gas round a cycle on a p–V diagram and read off heat, work and efficiency, count the arrangements of a few dozen particles and see why mixing is one-way. The particle labs are real seeded simulations whose pressure is measured from the impacts on the walls; the engine labs compute every state from the ideal-gas equations; and each model says where it simplifies.",
  statLessons: "lessons",
  statUnits: "units",
  statBuilds: "hands-on projects",
  statRefs: "entries in the Engine Room",
  statCompleted: "completed",
  startLearning: "Start learning →",
  continueLearning: "Continue →",
  reviewDeck: "🃏 Review deck",
  reviewDue: "({n} due)",
  certificate: "🎓 Certificate",
  refButton: "⚙️ The Engine Room",
  unitWord: "UNIT",
  specIntro: "Parallel branches — take them in any order.",
  capstoneHead: "🎯 It ends with a thermometer in your own kitchen",
  capstoneBody: "The core course closes at the kitchen counter: warm and cold water mixed in a mug, the final temperature predicted with Q = m c ΔT before it is measured, and the heat the mug itself swallowed worked out from the gap. The advanced course closes with a measurement over time: the cooling curve of a cup of tea with and without a lid, or the efficiency of a kettle from its rating plate, with a short written report. Hot water scalds: both projects come with safety lines, and children do them with an adult.",
  progressSaved: "Progress is saved in this browser.",
  resetProgress: "Reset progress",
  resetConfirm: "Really reset all progress?",
  doneBadge: "✓ done",
  /* tiers */
  tierCore: "Core Course",
  tierCoreTag: "Heat you can feel — temperature and the zeroth law, specific and latent heat, conduction, convection and radiation, the gas laws from bouncing particles, the first law on a p–V diagram, heat engines, Carnot's limit, fridges and heat pumps, ending with a calorimetry experiment in your own kitchen.",
  tierAdvanced: "Advanced Course",
  tierAdvancedTag: "Entropy and beyond — microstates and the arrow of time, entropy and heat flow, free energy, steam power plants, real gases and phase diagrams, Stirling, Diesel and jet-engine cycles, the atmosphere as an engine, living things and the heat death of the universe, ending with a thermal measurement of your own.",
  badgeAdvanced: "ADVANCED",
  badgeExpert: "EXPERT",
  badgeMaster: "MASTER",
  badgeSpecialization: "SPECIALIZATION",
  /* lesson page */
  allLessons: "← All lessons",
  lessonWord: "LESSON",
  lessonPosition: "lesson {i} of {n} in this unit",
  buildsOn: "Builds on:",
  seeAlso: "Same idea, other course:",
  labWord: "Lab",
  previous: "← Previous",
  next: "Next →",
  courseComplete: "Course complete",
  branchComplete: "Branch complete",
  backToOverview: "Back to overview",
  chooseNextSpec: "Choose your next branch",
  notTranslated:
    "🇩🇪 This lesson's full text hasn't been translated yet — the theory below is in English. Titles, quizzes and the interface are already localized.",
  lessonNotFound: "Lesson not found",
  lessonNotFoundBody: "That lesson doesn't exist (yet).",
  backToCurriculum: "Back to the curriculum",
  /* quiz */
  quizHead: "Check your understanding",
  quizPassedBanner: "✓ Already passed with {score} / {total}. Retake it any time.",
  quizCheck: "Check answers",
  quizAnswerAll: "Answer all questions…",
  quizTryAgain: "Try again",
  quizPassed: "Passed — {score} / {total} correct. Lesson complete! 🎉",
  quizFailed: "{score} / {total} correct. You need {need} to pass — review the theory and try again.",
  quizCorrect: "✓ Correct. ",
  quizWrongIs: "✗ The answer is “{answer}”. ",
  /* problems */
  probHead: "Work it by hand — {solved} / {total}",
  probIntro: "No multiple choice here: compute the value and type it. Thousands separators, decimal commas and suffixes like 4.6k or 2.5e9 are understood; answers within ±{tol}% count.",
  probPlaceholder: "answer in {unit}",
  probPlaceholderNoUnit: "answer",
  probCheck: "Check",
  probHint: "Hint",
  probHideHint: "Hide hint",
  probWrong: "✗ Not quite — check your working and try again.",
  probReveal: "✗ Not quite — the answer is {answer}. {explain}",
  /* checklist */
  checklistHead: "Project checklist — {done} / {total}",
  checklistDoneHead: "🎉 Project complete! The measurements are yours.",
  checklistDoneBody: "From a page of theory to temperatures you read off a real thermometer — this task is complete. Keep the table: numbers with the method written down are real data, and the gap between the prediction and your reading is the most interesting line on the page, because that is where the heat you did not account for went.",
  /* sync panel */
  syncHead: "Progress & backup",
  syncBrowserOnly: "this browser only",
  syncSyncing: "syncing…",
  syncSynced: "synced ✓",
  syncError: "sync error — working offline",
  syncCodeLabel: "Sync code",
  syncCopy: "Copy",
  syncQr: "QR code",
  syncQrHide: "Hide QR",
  syncQrHint: "Scan with another device: the course opens and links itself automatically.",
  syncUnlink: "Unlink this device",
  syncAcross: "Sync across devices",
  syncEnable: "Enable sync",
  syncEnterCode: "…or enter a code from another device",
  syncLink: "Link",
  syncBackupFile: "Backup file",
  syncExport: "⬇ Export",
  syncImport: "⬆ Import",
  syncEnabled: "Sync is on. Your code is shown below — enter it on any other device to link it.",
  syncFailed: "Could not reach the sync server. Progress stays safe in this browser.",
  syncLinked: "Linked! Progress from both devices has been merged.",
  syncLinkFailed: "Linking failed.",
  syncImported: "Backup imported — merged with what was already here.",
  syncBadFile: "That file isn't a Kelvin Academy progress backup.",
  syncCopied: "Code copied to the clipboard.",
  syncCopyFailed: "Couldn't copy automatically — select the code and copy it by hand.",
  syncFootnote:
    "Progress lives in this browser; sync keeps a server copy reachable only by your code, and exports are plain files you own. Imports and links always merge — nothing is overwritten.",
  /* review */
  reviewTitle: "Review",
  reviewChip: "REVIEW DECK",
  reviewCard: "card {i} of {n} · from",
  reviewEmptyHead: "Nothing to review",
  reviewEmptyBody:
    "Miss a quiz question anywhere in the course and it lands here, on a spaced-repetition schedule, until you've beaten it three times.",
  reviewClearedHead: "Deck cleared 🎉",
  reviewClearedBody:
    "{right} right, {wrong} wrong this session. Missed ones return in 10 minutes; beaten ones move out a day or more.",
  reviewBackToCourse: "Back to the course",
  reviewBeaten: "✓ Beaten — it moves a box further out. ",
  reviewMissed: "✗ Back to the start of the ladder. ",
  reviewNext: "Next card →",
  reviewFinish: "Finish session",
  /* certificate */
  certChip: "CERTIFICATE",
  certAwaitsHead: "The certificate awaits",
  certAwaitsBody: "It unlocks when both hands-on projects are done — a calorimetry experiment in the kitchen with a prediction and a measured result, and a thermal measurement over time with a written report, not just quizzes on a screen.",
  certSub: "Kelvin Academy · Certificate of Completion",
  certTitle: "Thermodynamics, from Bouncing Particles to the Arrow of Time",
  certNamePlaceholder: "Your name, as it should appear",
  certBody: "has completed the curriculum ({done} of {total} lessons, from temperature, heat and phase changes through conduction, convection and radiation, the gas laws, kinetic theory and the first law to heat engines, Carnot's limit, heat pumps, entropy, free energy, power plants, phase diagrams, the atmosphere and the thermodynamics of living things and of the universe) and carried out both projects:",
  certBuild1: "🌡️ Kitchen Calorimetry (warm and cold water mixed, the final temperature predicted and measured, and the missing heat accounted for)",
  certBuild2: "📈 A Heat Study at Home (a cooling curve or a kettle's efficiency measured over time, plotted, compared with the model and written up with its limits)",
  certEvery: "Both done with a real thermometer, a written method and the safety rules kept.",
  certCompleted: "completed {date} · verify: the measurement table",
  certPrint: "🖨 Print / save as PDF",
  certChangeName: "Change name",
  certTypeName: "Type your name above, then print.",
  /* exam & stats */
  examChip: "FINAL EXAM",
  examTitle: "Final Exam",
  examLink: "📝 Final exam",
  examLead:
    "{n} questions drawn from the whole course, one at a time, no feedback until the end. {pct}% passes. Whatever you miss lands in the review deck.",
  examBestLine: "Best so far: {score} / {total} · attempts: {n}",
  examStart: "Start the exam →",
  examQuestionOf: "Question {i} of {n}",
  examNextQ: "Lock it in →",
  examFinishBtn: "Finish the exam",
  examPassed: "Passed — {score} / {total} ({pct}%)",
  examFailed: "Not passed — {score} / {total} ({pct}%). The bar is {pct2}%.",
  examPerfect: "A perfect run — nothing left to review.",
  examMissedHead: "What you missed",
  examMissedNote: "These {n} questions just joined the review deck.",
  examYour: "Your answer: {a}",
  examCorrect: "Correct: {a}",
  examRetake: "Take it again →",
  examToReview: "To the review deck →",
  statsChip: "STATS",
  statsLink: "📊 Stats",
  statsTitle: "Your Progress",
  statsLead:
    "The whole course at a glance — lessons, quiz results, the review deck's health and your exam record.",
  statsOverall: "{done} of {total} lessons complete",
  statsByUnit: "By unit",
  statsQuizAvg: "Ø quiz {pct}%",
  statsDeckHead: "Review deck",
  statsDeckEmpty: "Nothing in the deck — miss a question anywhere and it lands here.",
  statsDeckActive: "in rotation",
  statsDeckDue: "due right now",
  statsDeckDone: "graduated",
  statsDeckDrill: "drill cards among them",
  statsExamHead: "Final exam",
  statsExamNone: "Not attempted yet.",
  statsExamBest: "Best: {score} / {total} ({pct}%)",
  statsExamAttempts: "attempts: {n}",
  statsExamPassedBadge: "PASSED",
  /* reference page (the Engine Room) */
  refChip: "ENGINE ROOM",
  refTitle: "The Engine Room",
  refLead: "Thermodynamics runs on a compact kit: a few quantities, a handful of laws, the standard processes a gas can be put through, and the machines built from them. Each entry says what the thing is, gives its formula in plain notation with units, says when to reach for it and carries a memory hook, because “is it Q minus W or Q plus W?” is exactly the kind of fact that fades without one. Click any tile for the details, or switch to the drill.",
  refGridView: "Reference",
  refListView: "List",
  refDrillView: "Drill",
  refSearch: "Search: name, formula or hook…",
  refNoHit: "Nothing matches “{q}”.",
  kindQuantity: "quantities",
  kindLaw: "laws",
  kindProcess: "processes",
  kindMachine: "machines & cycles",
  refColSymbol: "Mark",
  refColMeaning: "What it is, formula, when to use it",
  drillBasics: "Quantities & laws",
  drillMachines: "Processes & machines",
  drillEverything: "Everything",
  drillPoolSize: "{n} in this set",
  drillWhichFact: "What is it?",
  drillWhichEntry: "Which one: {fact}?",
  drillRight: "✓ Correct.",
  drillWrong: "✗ Not quite — it is {answer}.",
  drillNext: "Next card →",
  drillStart: "Start the drill →",
  drillStartBody: "Pick a set above, then start. Quantities, laws, processes and machines with their key facts in both directions, four options a card — and the memory hook with every answer.",
  drillFoot:
    "Anything you miss joins the review deck and comes back on the spaced-repetition schedule, like a missed quiz question.",
  colName: "Name",
  colEsel: "Memory hook",
  /* footer */
  footer: "Kelvin Academy — an interactive path from a thermometer to the arrow of time, with particle simulations whose pressure is measured rather than drawn, engine cycles computed from the gas equations, and every simplification stated. Kitchen experiments involve hot water: read the safety lines first. Progress is saved locally in your browser.",
};

const DE: Record<keyof typeof EN, string> = {
  complete: "{done} / {total} abgeschlossen",
  lessonsWord: "Lektionen",
  refLink: "⚙️ Maschinenraum",
  searchTitle: "Alle Lektionen durchsuchen",
  heroTitlePre: "Lerne Thermodynamik,",
  heroTitleZap: "indem du die Maschine selbst fährst",
  heroLead: "Ein praxisnaher Kurs über Wärme, Arbeit und Entropie: was ein Thermometer misst, wie Wärme wandert, warum ein Gas zurückdrückt, was jede Maschine begrenzt und warum die Zeit eine Richtung hat. Jede Lektion verbindet lesbare Theorie mit einer Simulation, die du selbst bedienst: Bring zwei Kästen voller Teilchen in Kontakt und sieh zu, wie sich ihre Geschwindigkeiten angleichen, erwärme einen Eisblock mit konstanter Leistung und lass die Plateaus sich selbst zeichnen, fahre ein Gas im p-V-Diagramm durch einen Kreisprozess und lies Wärme, Arbeit und Wirkungsgrad ab, zähle die Anordnungen von ein paar Dutzend Teilchen und sieh, warum Mischen nur in eine Richtung läuft. Die Teilchenlabore sind echte Simulationen mit festem Zufallsstartwert, deren Druck aus den Stößen auf die Wände gemessen wird; die Maschinenlabore berechnen jeden Zustand aus den Gleichungen des idealen Gases; und jedes Modell sagt, wo es vereinfacht.",
  statLessons: "Lektionen",
  statUnits: "Einheiten",
  statBuilds: "Praxisprojekte",
  statRefs: "Einträge im Maschinenraum",
  statCompleted: "abgeschlossen",
  startLearning: "Jetzt loslegen →",
  continueLearning: "Weiter →",
  reviewDeck: "🃏 Wiederholung",
  reviewDue: "({n} fällig)",
  certificate: "🎓 Zertifikat",
  refButton: "⚙️ Der Maschinenraum",
  unitWord: "EINHEIT",
  specIntro: "Parallele Zweige — in beliebiger Reihenfolge.",
  capstoneHead: "🎯 Am Ende steht ein Thermometer in deiner eigenen Küche",
  capstoneBody: "Der Grundkurs endet an der Küchenzeile: warmes und kaltes Wasser in einem Becher gemischt, die Mischtemperatur mit Q = m c ΔT vorhergesagt, bevor sie gemessen wird, und aus der Abweichung die Wärme berechnet, die der Becher selbst geschluckt hat. Der Aufbaukurs endet mit einer Messung über die Zeit: die Abkühlkurve einer Tasse Tee mit und ohne Deckel oder der Wirkungsgrad eines Wasserkochers aus seinem Typenschild, mit einem kurzen schriftlichen Bericht. Heißes Wasser verbrüht: Beide Projekte haben Sicherheitshinweise, und Kinder machen sie mit einem Erwachsenen.",
  progressSaved: "Der Fortschritt wird in diesem Browser gespeichert.",
  resetProgress: "Fortschritt zurücksetzen",
  resetConfirm: "Wirklich den gesamten Fortschritt löschen?",
  doneBadge: "✓ fertig",
  tierCore: "Grundkurs",
  tierCoreTag: "Wärme zum Anfassen — Temperatur und der nullte Hauptsatz, spezifische und latente Wärme, Wärmeleitung, Konvektion und Strahlung, die Gasgesetze aus hüpfenden Teilchen, der erste Hauptsatz im p-V-Diagramm, Wärmekraftmaschinen, Carnots Grenze, Kühlschrank und Wärmepumpe, zum Abschluss ein Kalorimetrie-Versuch in der eigenen Küche.",
  tierAdvanced: "Aufbaukurs",
  tierAdvancedTag: "Entropie und mehr — Mikrozustände und der Zeitpfeil, Entropie und Wärmefluss, freie Enthalpie, Dampfkraftwerke, reale Gase und Phasendiagramme, Stirling-, Diesel- und Strahltriebwerksprozess, die Atmosphäre als Maschine, Lebewesen und der Wärmetod des Universums, zum Abschluss eine eigene thermische Messung.",
  badgeAdvanced: "AUFBAU",
  badgeExpert: "EXPERTE",
  badgeMaster: "MEISTER",
  badgeSpecialization: "SPEZIALISIERUNG",
  allLessons: "← Alle Lektionen",
  lessonWord: "LEKTION",
  lessonPosition: "Lektion {i} von {n} in dieser Einheit",
  buildsOn: "Aufbauend auf:",
  seeAlso: "Dieselbe Idee, anderer Kurs:",
  labWord: "Labor",
  previous: "← Zurück",
  next: "Weiter →",
  courseComplete: "Kurs abgeschlossen",
  branchComplete: "Zweig abgeschlossen",
  backToOverview: "Zurück zur Übersicht",
  chooseNextSpec: "Wähle deinen nächsten Zweig",
  notTranslated:
    "🇩🇪 Der volle Text dieser Lektion ist noch nicht übersetzt — die Theorie unten ist auf Englisch. Titel, Quiz und Oberfläche sind bereits lokalisiert.",
  lessonNotFound: "Lektion nicht gefunden",
  lessonNotFoundBody: "Diese Lektion existiert (noch) nicht.",
  backToCurriculum: "Zurück zum Lehrplan",
  quizHead: "Teste dein Verständnis",
  quizPassedBanner: "✓ Bereits bestanden mit {score} / {total}. Du kannst jederzeit wiederholen.",
  quizCheck: "Antworten prüfen",
  quizAnswerAll: "Beantworte alle Fragen…",
  quizTryAgain: "Nochmal versuchen",
  quizPassed: "Bestanden — {score} / {total} richtig. Lektion abgeschlossen! 🎉",
  quizFailed: "{score} / {total} richtig. Du brauchst {need} zum Bestehen — wiederhole die Theorie und versuch es nochmal.",
  quizCorrect: "✓ Richtig. ",
  quizWrongIs: "✗ Die Antwort ist „{answer}“. ",
  probHead: "Rechne von Hand — {solved} / {total}",
  probIntro: "Kein Multiple-Choice: Berechne den Wert und tippe ihn ein. Tausendertrennzeichen, Dezimalkomma und Suffixe wie 4.6k oder 2.5e9 werden verstanden; Antworten innerhalb von ±{tol}\u00a0% zählen.",
  probPlaceholder: "Antwort in {unit}",
  probPlaceholderNoUnit: "Antwort",
  probCheck: "Prüfen",
  probHint: "Tipp",
  probHideHint: "Tipp ausblenden",
  probWrong: "✗ Nicht ganz — prüfe deinen Rechenweg und versuch es nochmal.",
  probReveal: "✗ Nicht ganz — die Antwort ist {answer}. {explain}",
  checklistHead: "Projekt-Checkliste — {done} / {total}",
  checklistDoneHead: "🎉 Projekt komplett! Die Messwerte gehören dir.",
  checklistDoneBody: "Von einer Seite Theorie zu Temperaturen, die du an einem echten Thermometer abgelesen hast — diese Aufgabe ist geschafft. Heb die Tabelle auf: Zahlen mit aufgeschriebener Methode sind echte Daten, und der Abstand zwischen Vorhersage und Messwert ist die spannendste Zeile auf dem Blatt, denn dort steckt die Wärme, die du nicht mitgerechnet hast.",
  syncHead: "Fortschritt & Backup",
  syncBrowserOnly: "nur dieser Browser",
  syncSyncing: "synchronisiere…",
  syncSynced: "synchronisiert ✓",
  syncError: "Sync-Fehler — arbeite offline",
  syncCodeLabel: "Sync-Code",
  syncCopy: "Kopieren",
  syncQr: "QR-Code",
  syncQrHide: "QR ausblenden",
  syncQrHint: "Mit einem anderen Gerät scannen: Der Kurs öffnet sich und verbindet sich automatisch.",
  syncUnlink: "Gerät trennen",
  syncAcross: "Geräteübergreifend synchronisieren",
  syncEnable: "Sync aktivieren",
  syncEnterCode: "…oder Code von einem anderen Gerät eingeben",
  syncLink: "Verbinden",
  syncBackupFile: "Backup-Datei",
  syncExport: "⬇ Exportieren",
  syncImport: "⬆ Importieren",
  syncEnabled: "Sync ist aktiv. Dein Code steht unten — gib ihn auf jedem anderen Gerät ein, um es zu verbinden.",
  syncFailed: "Sync-Server nicht erreichbar. Der Fortschritt bleibt sicher in diesem Browser.",
  syncLinked: "Verbunden! Der Fortschritt beider Geräte wurde zusammengeführt.",
  syncLinkFailed: "Verbinden fehlgeschlagen.",
  syncImported: "Backup importiert — mit dem vorhandenen Stand zusammengeführt.",
  syncBadFile: "Diese Datei ist kein Kelvin-Academy-Fortschritts-Backup.",
  syncCopied: "Code in die Zwischenablage kopiert.",
  syncCopyFailed: "Automatisches Kopieren fehlgeschlagen — markiere den Code und kopiere ihn von Hand.",
  syncFootnote:
    "Der Fortschritt lebt in diesem Browser; Sync hält eine Server-Kopie, die nur über deinen Code erreichbar ist, und Exporte sind einfache Dateien, die dir gehören. Importe und Verbindungen führen immer zusammen — nichts wird überschrieben.",
  reviewTitle: "Wiederholung",
  reviewChip: "WIEDERHOLUNGSSTAPEL",
  reviewCard: "Karte {i} von {n} · aus",
  reviewEmptyHead: "Nichts zu wiederholen",
  reviewEmptyBody:
    "Verfehlst du irgendwo im Kurs eine Quizfrage, landet sie hier — nach Spaced-Repetition-Plan, bis du sie dreimal richtig beantwortet hast.",
  reviewClearedHead: "Stapel geleert 🎉",
  reviewClearedBody:
    "{right} richtig, {wrong} falsch in dieser Runde. Verfehlte kommen in 10 Minuten zurück; richtig beantwortete rücken einen Tag oder mehr nach hinten.",
  reviewBackToCourse: "Zurück zum Kurs",
  reviewBeaten: "✓ Geschafft — die Karte rückt eine Box weiter. ",
  reviewMissed: "✗ Zurück an den Anfang der Leiter. ",
  reviewNext: "Nächste Karte →",
  reviewFinish: "Runde beenden",
  certChip: "ZERTIFIKAT",
  certAwaitsHead: "Das Zertifikat wartet",
  certAwaitsBody: "Es wird freigeschaltet, wenn beide Praxisprojekte geschafft sind — ein Kalorimetrie-Versuch in der Küche mit Vorhersage und Messergebnis und eine thermische Messung über die Zeit mit schriftlichem Bericht, nicht nur Quiz auf dem Bildschirm.",
  certSub: "Kelvin Academy · Abschlusszertifikat",
  certTitle: "Thermodynamik, von hüpfenden Teilchen bis zum Zeitpfeil",
  certNamePlaceholder: "Dein Name, wie er erscheinen soll",
  certBody: "hat den Lehrplan abgeschlossen ({done} von {total} Lektionen, von Temperatur, Wärme und Phasenübergängen über Wärmeleitung, Konvektion und Strahlung, die Gasgesetze, die kinetische Gastheorie und den ersten Hauptsatz bis zu Wärmekraftmaschinen, Carnots Grenze, Wärmepumpen, Entropie, freier Enthalpie, Kraftwerken, Phasendiagrammen, der Atmosphäre und der Thermodynamik des Lebens und des Universums) und beide Projekte durchgeführt:",
  certBuild1: "🌡️ Kalorimetrie in der Küche (warmes und kaltes Wasser gemischt, die Mischtemperatur vorhergesagt und gemessen und die fehlende Wärme erklärt)",
  certBuild2: "📈 Eine Wärmestudie zu Hause (eine Abkühlkurve oder der Wirkungsgrad eines Wasserkochers über die Zeit gemessen, aufgetragen, mit dem Modell verglichen und mit ihren Grenzen aufgeschrieben)",
  certEvery: "Beides mit einem echten Thermometer, aufgeschriebener Methode und eingehaltenen Sicherheitsregeln erledigt.",
  certCompleted: "abgeschlossen am {date} · Nachweis: die Messtabelle",
  certPrint: "🖨 Drucken / als PDF speichern",
  certChangeName: "Namen ändern",
  certTypeName: "Gib oben deinen Namen ein, dann drucken.",
  examChip: "ABSCHLUSSPRÜFUNG",
  examTitle: "Abschlussprüfung",
  examLink: "📝 Abschlussprüfung",
  examLead:
    "{n} Fragen aus dem ganzen Kurs, eine nach der anderen, ohne Rückmeldung bis zum Schluss. Ab {pct}\u00a0% ist bestanden. Was du verfehlst, landet im Wiederholungsstapel.",
  examBestLine: "Bisher am besten: {score} / {total} · Versuche: {n}",
  examStart: "Prüfung starten →",
  examQuestionOf: "Frage {i} von {n}",
  examNextQ: "Festlegen →",
  examFinishBtn: "Prüfung abschließen",
  examPassed: "Bestanden — {score} / {total} ({pct}\u00a0%)",
  examFailed: "Nicht bestanden — {score} / {total} ({pct}\u00a0%). Die Hürde liegt bei {pct2}\u00a0%.",
  examPerfect: "Ein fehlerfreier Durchgang — nichts zu wiederholen.",
  examMissedHead: "Was du verfehlt hast",
  examMissedNote: "Diese {n} Fragen sind soeben in den Wiederholungsstapel gewandert.",
  examYour: "Deine Antwort: {a}",
  examCorrect: "Richtig: {a}",
  examRetake: "Noch einmal antreten →",
  examToReview: "Zum Wiederholungsstapel →",
  statsChip: "STATISTIK",
  statsLink: "📊 Statistik",
  statsTitle: "Dein Fortschritt",
  statsLead:
    "Der ganze Kurs auf einen Blick — Lektionen, Quizergebnisse, der Zustand des Wiederholungsstapels und deine Prüfungsbilanz.",
  statsOverall: "{done} von {total} Lektionen abgeschlossen",
  statsByUnit: "Nach Einheit",
  statsQuizAvg: "Ø Quiz {pct}\u00a0%",
  statsDeckHead: "Wiederholungsstapel",
  statsDeckEmpty: "Nichts im Stapel — verfehle irgendwo eine Frage, und sie landet hier.",
  statsDeckActive: "in Rotation",
  statsDeckDue: "jetzt fällig",
  statsDeckDone: "gemeistert",
  statsDeckDrill: "davon Übungskarten",
  statsExamHead: "Abschlussprüfung",
  statsExamNone: "Noch nicht versucht.",
  statsExamBest: "Bestleistung: {score} / {total} ({pct}\u00a0%)",
  statsExamAttempts: "Versuche: {n}",
  statsExamPassedBadge: "BESTANDEN",
  refChip: "MASCHINENRAUM",
  refTitle: "Der Maschinenraum",
  refLead: "Die Thermodynamik kommt mit einem überschaubaren Werkzeugsatz aus: ein paar Größen, eine Handvoll Gesetze, die Standardprozesse, durch die man ein Gas schicken kann, und die Maschinen, die daraus gebaut sind. Jeder Eintrag sagt, was die Sache ist, nennt die Formel in einfacher Schreibweise mit Einheiten und wann man sie braucht, und bringt eine Eselsbrücke mit, denn „heißt es Q minus W oder Q plus W?“ ist genau die Art von Wissen, die ohne Eselsbrücke verblasst. Klick eine Kachel für die Einzelheiten an oder wechsle zur Übung.",
  refGridView: "Nachschlagen",
  refListView: "Liste",
  refDrillView: "Üben",
  refSearch: "Suche: Name, Formel oder Eselsbrücke…",
  refNoHit: "Nichts passt zu „{q}“.",
  kindQuantity: "Größen",
  kindLaw: "Gesetze",
  kindProcess: "Prozesse",
  kindMachine: "Maschinen & Kreisprozesse",
  refColSymbol: "Zeichen",
  refColMeaning: "Was es ist, Formel, wann man es braucht",
  drillBasics: "Größen & Gesetze",
  drillMachines: "Prozesse & Maschinen",
  drillEverything: "Alles",
  drillPoolSize: "{n} in dieser Auswahl",
  drillWhichFact: "Was ist das?",
  drillWhichEntry: "Welches ist es: {fact}?",
  drillRight: "✓ Richtig.",
  drillWrong: "✗ Nicht ganz — es ist {answer}.",
  drillNext: "Nächste Karte →",
  drillStart: "Übung starten →",
  drillStartBody: "Wähle oben eine Auswahl und leg los. Größen, Gesetze, Prozesse und Maschinen mit ihren wichtigsten Tatsachen in beide Richtungen, vier Optionen pro Karte — und zu jeder Antwort die Eselsbrücke dazu.",
  drillFoot:
    "Was du verfehlst, wandert in den Wiederholungsstapel und kommt nach Spaced-Repetition-Plan zurück — wie eine verfehlte Quizfrage.",
  colName: "Name",
  colEsel: "Eselsbrücke",
  footer: "Kelvin Academy — ein interaktiver Weg vom Thermometer bis zum Zeitpfeil, mit Teilchensimulationen, deren Druck gemessen und nicht gezeichnet wird, Kreisprozessen, die aus den Gasgleichungen berechnet sind, und benannten Vereinfachungen. Küchenversuche arbeiten mit heißem Wasser: Lies zuerst die Sicherheitshinweise. Der Fortschritt wird lokal in deinem Browser gespeichert.",
};

export type UIKey = keyof typeof EN;

const DICTS: Record<Lang, Record<UIKey, string>> = { en: EN, de: DE };

/** Fill {name} placeholders. */
export function fmt(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}

interface LangStore {
  lang: Lang;
  setLang(l: Lang): void;
}

const LangContext = createContext<LangStore>({ lang: "en", setLang: () => {} });

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const loadedRef = useRef(false);

  useEffect(() => {
    if (loadedRef.current) return;
    loadedRef.current = true;
    try {
      const stored = localStorage.getItem(LANG_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration from localStorage
      if (stored === "de" || stored === "en") setLangState(stored);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    void import("./labStrings").then(({ setLabDictionary, LAB_DE }) =>
      setLabDictionary(lang === "de" ? LAB_DE : null)
    );
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(LANG_KEY, l);
    } catch {}
  }, []);

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

export function useLang(): LangStore {
  return useContext(LangContext);
}

/** UI-string lookup for the current language. */
export function useT(): (key: UIKey, vars?: Record<string, string | number>) => string {
  const { lang } = useLang();
  return useCallback(
    (key: UIKey, vars?: Record<string, string | number>) => {
      const s = DICTS[lang][key] ?? EN[key];
      return vars ? fmt(s, vars) : s;
    },
    [lang]
  );
}

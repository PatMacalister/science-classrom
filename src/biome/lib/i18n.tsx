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
 * Biome Academy's interface dictionary. Same shape as the other courses:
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
  guideLink: "🌿 Field guide",
  searchTitle: "Search all lessons",
  /* home */
  heroTitlePre: "Learn ecology and evolution",
  heroTitleZap: "by steering living systems",
  heroLead: "A hands-on course about how living things share a planet and how they came to be the way they are: every lesson pairs readable theory with a simulation you can steer — remove a predator from a food web, let a population overshoot its limits, shrink a gene pool until chance takes over — then a short quiz locks it in. Halfway through, you survey a square metre of real ground three times; at the end you run natural selection on your kitchen table and count what happened.",
  statLessons: "lessons",
  statUnits: "units",
  statBuilds: "field projects",
  statGuide: "entries in the field guide",
  statCompleted: "completed",
  startLearning: "Start learning →",
  continueLearning: "Continue →",
  reviewDeck: "🃏 Review deck",
  reviewDue: "({n} due)",
  certificate: "🎓 Certificate",
  guideButton: "🌿 The Field Guide",
  unitWord: "UNIT",
  specIntro: "Parallel branches — take them in any order.",
  capstoneHead: "🎯 It ends outdoors and at the kitchen table",
  capstoneBody: "The core course closes with a patch survey: one square metre of ground (or a window box, a pond edge or a single tree) visited three times in two weeks, everything living in it listed and counted, a food web of at least eight links sketched and a diversity figure worked out. The advanced course ends with a selection experiment: paper dots of four colours on patterned cloth, a \"predator\" picking against the clock, survivors reproducing — five generations on two cloths, tallied, charted and explained, including what chance did. No special kit: string, a notebook, paper, a hole punch and two pieces of cloth.",
  progressSaved: "Progress is saved in this browser.",
  resetProgress: "Reset progress",
  resetConfirm: "Really reset all progress?",
  doneBadge: "✓ done",
  /* tiers */
  tierCore: "Core Course",
  tierCoreTag: "How living systems work — ecosystems and energy, populations and their interactions, nutrient cycles, biomes and succession, and natural selection at work, ending with a surveyed patch of your own.",
  tierAdvanced: "Advanced Course",
  tierAdvancedTag: "Mechanisms, history and us — genetic drift, Hardy–Weinberg and speciation, reading the tree of life, islands, biodiversity and conservation, ending with a selection experiment of your own.",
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
  checklistDoneHead: "🎉 Project complete! You measured real life.",
  checklistDoneBody: "From a page of theory to numbers you collected yourself — this task is complete. Keep the notebook: counts made carefully, with the date, the place and the method written down, are real data, and the same patch surveyed again next year would be the start of a time series.",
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
  syncBadFile: "That file isn't a Biome Academy progress backup.",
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
  certAwaitsBody: "It unlocks when both hands-on projects are done — a patch of real ground surveyed three times and a selection experiment run and tallied, not just quizzes on a screen.",
  certSub: "Biome Academy · Certificate of Completion",
  certTitle: "Ecology and Evolution, from a Square Metre to the Tree of Life",
  certNamePlaceholder: "Your name, as it should appear",
  certBody: "has completed the curriculum ({done} of {total} lessons, from ecosystems, food webs and population growth through nutrient cycles, biomes and natural selection to genetic drift, speciation, phylogenetic trees, island biogeography and conservation) and proved it the only way that counts:",
  certBuild1: "🔎 the Patch Survey (one square metre surveyed three times, its inhabitants counted, a food web drawn and a diversity index computed)",
  certBuild2: "🎲 the Selection Experiment (five generations of the camouflage game on two cloths, tallied, charted and explained)",
  certEvery: "Both done with honest counts and a written method — and with the patch left as it was found.",
  certCompleted: "completed {date} · verify: the field notebook",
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
  /* field guide page */
  guideChip: "FIELD GUIDE",
  guideTitle: "The Field Guide",
  guideLead: "Ecology and evolution run on a compact vocabulary: the ways two species can affect each other, the handful of terms that describe a population, the great biomes, and the mechanisms and patterns of evolution. Each entry carries one fact worth keeping, a real example and a memory hook — because telling a bottleneck from a founder effect, or commensalism from mutualism, is exactly the kind of knowledge that fades.",
  guideGridView: "Reference",
  guideListView: "List",
  guideDrillView: "Drill",
  guideSearch: "Search: name, fact or hook…",
  guideNoHit: "Nothing matches “{q}”.",
  kindInteraction: "interactions",
  kindPopulation: "populations & communities",
  kindBiome: "biomes",
  kindEvolution: "evolution",
  guideColSymbol: "Mark",
  guideColMeaning: "Worth knowing",
  drillEcology: "Ecology",
  drillEvolution: "Evolution",
  drillEverything: "Everything",
  drillPoolSize: "{n} in this set",
  drillWhichFact: "What is it known for?",
  drillWhichEntry: "Which one: {fact}?",
  drillRight: "✓ Correct.",
  drillWrong: "✗ Not quite — it is {answer}.",
  drillNext: "Next card →",
  drillStart: "Start the drill →",
  drillStartBody: "Pick a set above, then start. Interactions, population terms, biomes and evolution terms with their key facts in both directions, four options a card — and the memory hook revealed with every answer.",
  drillFoot:
    "Anything you miss joins the review deck and comes back on the spaced-repetition schedule, like a missed quiz question.",
  colName: "Name",
  colEsel: "Memory hook",
  /* footer */
  footer: "Biome Academy — an interactive path from the life in one square metre to the history of all of it, with every model named and its limits stated. Progress is saved locally in your browser.",
};

const DE: Record<keyof typeof EN, string> = {
  complete: "{done} / {total} abgeschlossen",
  lessonsWord: "Lektionen",
  guideLink: "🌿 Feldführer",
  searchTitle: "Alle Lektionen durchsuchen",
  heroTitlePre: "Lerne Ökologie und Evolution,",
  heroTitleZap: "indem du lebende Systeme steuerst",
  heroLead: "Ein praxisnaher Kurs darüber, wie sich Lebewesen einen Planeten teilen und wie sie wurden, was sie sind: Jede Lektion verbindet lesbare Theorie mit einer Simulation, die du selbst steuerst — nimm einem Nahrungsnetz den Räuber, lass eine Population über ihre Grenzen schießen, lass einen Genpool schrumpfen, bis der Zufall übernimmt —, ein kurzes Quiz sichert das Gelernte. Auf halbem Weg kartierst du dreimal einen Quadratmeter echten Boden; am Ende lässt du natürliche Selektion auf dem Küchentisch laufen und zählst nach, was passiert ist.",
  statLessons: "Lektionen",
  statUnits: "Einheiten",
  statBuilds: "Feldprojekte",
  statGuide: "Einträge im Feldführer",
  statCompleted: "abgeschlossen",
  startLearning: "Jetzt loslegen →",
  continueLearning: "Weiter →",
  reviewDeck: "🃏 Wiederholung",
  reviewDue: "({n} fällig)",
  certificate: "🎓 Zertifikat",
  guideButton: "🌿 Der Feldführer",
  unitWord: "EINHEIT",
  specIntro: "Parallele Zweige — in beliebiger Reihenfolge.",
  capstoneHead: "🎯 Am Ende geht es nach draußen und an den Küchentisch",
  capstoneBody: "Der Grundkurs endet mit einer Flächenkartierung: ein Quadratmeter Boden (oder ein Balkonkasten, ein Teichufer oder ein einzelner Baum), in zwei Wochen dreimal besucht, alles Lebendige darin bestimmt und gezählt, ein Nahrungsnetz mit mindestens acht Verbindungen skizziert und eine Diversitätszahl berechnet. Der Aufbaukurs endet mit einem Selektionsexperiment: Papierpunkte in vier Farben auf gemustertem Stoff, ein „Räuber“, der gegen die Uhr sammelt, Überlebende, die sich vermehren — fünf Generationen auf zwei Stoffen, ausgezählt, als Diagramm gezeichnet und erklärt, samt dem Anteil des Zufalls. Kein Spezialgerät: Schnur, Notizbuch, Papier, ein Locher und zwei Stücke Stoff.",
  progressSaved: "Der Fortschritt wird in diesem Browser gespeichert.",
  resetProgress: "Fortschritt zurücksetzen",
  resetConfirm: "Wirklich den gesamten Fortschritt löschen?",
  doneBadge: "✓ fertig",
  tierCore: "Grundkurs",
  tierCoreTag: "Wie lebende Systeme funktionieren — Ökosysteme und Energie, Populationen und ihre Wechselwirkungen, Stoffkreisläufe, Biome und Sukzession und die natürliche Selektion bei der Arbeit, am Ende eine eigene kartierte Fläche.",
  tierAdvanced: "Aufbaukurs",
  tierAdvancedTag: "Mechanismen, Geschichte und wir — Gendrift, Hardy-Weinberg und Artbildung, Stammbäume lesen, Inseln, Artenvielfalt und Naturschutz, am Ende ein eigenes Selektionsexperiment.",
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
  checklistDoneHead: "🎉 Projekt komplett! Du hast echtes Leben vermessen.",
  checklistDoneBody: "Von einer Seite Theorie zu Zahlen, die du selbst erhoben hast — diese Aufgabe ist geschafft. Heb das Notizbuch auf: Sorgfältige Zählungen mit Datum, Ort und Methode sind echte Daten, und dieselbe Fläche im nächsten Jahr noch einmal kartiert wäre der Anfang einer Zeitreihe.",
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
  syncBadFile: "Diese Datei ist kein Biome-Academy-Fortschritts-Backup.",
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
  certAwaitsBody: "Es wird freigeschaltet, wenn beide Praxisprojekte geschafft sind — ein Stück echter Boden dreimal kartiert und ein Selektionsexperiment durchgeführt und ausgezählt, nicht nur Quiz auf dem Bildschirm.",
  certSub: "Biome Academy · Abschlusszertifikat",
  certTitle: "Ökologie und Evolution, vom Quadratmeter bis zum Stammbaum des Lebens",
  certNamePlaceholder: "Dein Name, wie er erscheinen soll",
  certBody: "hat den Lehrplan abgeschlossen ({done} von {total} Lektionen, von Ökosystemen, Nahrungsnetzen und Populationswachstum über Stoffkreisläufe, Biome und natürliche Selektion bis zu Gendrift, Artbildung, Stammbäumen, Inselbiogeografie und Naturschutz) und es auf die einzige Art bewiesen, die zählt:",
  certBuild1: "🔎 die Flächenkartierung (ein Quadratmeter dreimal kartiert, seine Bewohner gezählt, ein Nahrungsnetz gezeichnet und ein Diversitätsindex berechnet)",
  certBuild2: "🎲 das Selektionsexperiment (fünf Generationen des Tarnspiels auf zwei Stoffen, ausgezählt, als Diagramm gezeichnet und erklärt)",
  certEvery: "Beides mit ehrlichen Zählungen und aufgeschriebener Methode erledigt — und die Fläche so verlassen, wie sie vorgefunden wurde.",
  certCompleted: "abgeschlossen am {date} · Nachweis: das Feldbuch",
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
  guideChip: "FELDFÜHRER",
  guideTitle: "Der Feldführer",
  guideLead: "Ökologie und Evolution kommen mit einem überschaubaren Wortschatz aus: den Arten, auf die zwei Spezies einander beeinflussen können, einer Handvoll Begriffe für Populationen, den großen Biomen und den Mechanismen und Mustern der Evolution. Jeder Eintrag trägt eine Tatsache, die sich zu merken lohnt, ein echtes Beispiel und eine Eselsbrücke — denn Flaschenhals- und Gründereffekt oder Kommensalismus und Mutualismus auseinanderzuhalten ist genau die Art Wissen, die verblasst.",
  guideGridView: "Nachschlagen",
  guideListView: "Liste",
  guideDrillView: "Üben",
  guideSearch: "Suche: Name, Tatsache oder Eselsbrücke…",
  guideNoHit: "Nichts passt zu „{q}“.",
  kindInteraction: "Wechselbeziehungen",
  kindPopulation: "Populationen & Gemeinschaften",
  kindBiome: "Biome",
  kindEvolution: "Evolution",
  guideColSymbol: "Zeichen",
  guideColMeaning: "Wissenswert",
  drillEcology: "Ökologie",
  drillEvolution: "Evolution",
  drillEverything: "Alles",
  drillPoolSize: "{n} in dieser Auswahl",
  drillWhichFact: "Wofür ist es bekannt?",
  drillWhichEntry: "Welches ist es: {fact}?",
  drillRight: "✓ Richtig.",
  drillWrong: "✗ Nicht ganz — es ist {answer}.",
  drillNext: "Nächste Karte →",
  drillStart: "Übung starten →",
  drillStartBody: "Triff oben eine Auswahl und leg los. Wechselbeziehungen, Populationsbegriffe, Biome und Evolutionsbegriffe mit ihren wichtigsten Tatsachen in beide Richtungen, vier Optionen pro Karte — und zu jeder Antwort gibt es die Eselsbrücke.",
  drillFoot:
    "Was du verfehlst, wandert in den Wiederholungsstapel und kommt nach Spaced-Repetition-Plan zurück — wie eine verfehlte Quizfrage.",
  colName: "Name",
  colEsel: "Eselsbrücke",
  footer: "Biome Academy — ein interaktiver Weg vom Leben auf einem Quadratmeter bis zur Geschichte allen Lebens, jedes Modell benannt und seine Grenzen ausgesprochen. Der Fortschritt wird lokal in deinem Browser gespeichert.",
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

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
 * Orbit Academy's interface dictionary. Same shape as the other courses:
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
  atlasLink: "🔭 Sky atlas",
  searchTitle: "Search all lessons",
  /* home */
  heroTitlePre: "Learn astronomy",
  heroTitleZap: "by reading the sky",
  heroLead: "A hands-on course that starts with the stars wheeling over your own roof and ends with planets around other suns: every lesson pairs readable theory with an interactive lab you can tilt, launch, split, weigh and run forward in time — then a short quiz locks it in. Halfway through, you go out on a clear night and measure your own latitude from the stars.",
  statLessons: "lessons",
  statUnits: "units",
  statBuilds: "nights under the sky",
  statAtlas: "objects in the sky atlas",
  statCompleted: "completed",
  startLearning: "Start learning →",
  continueLearning: "Continue →",
  reviewDeck: "🃏 Review deck",
  reviewDue: "({n} due)",
  certificate: "🎓 Certificate",
  atlasButton: "🔭 The Sky Atlas",
  unitWord: "UNIT",
  specIntro: "Parallel branches — take them in any order.",
  capstoneHead: "🎯 It ends outdoors, under a real sky",
  capstoneBody: "The core course closes with a first night out: the pole star or the Southern Cross found by hand, your latitude measured with a home-made quadrant, five constellations and a planet identified, the Moon sketched over several nights and all of it kept in an observing log. The advanced course ends by measuring the sky itself: the sidereal day timed against a fixed sight line and the Sun's diameter worked out from a pinhole image. No telescope required — a protractor, a straw, a card and a clear night do the work.",
  progressSaved: "Progress is saved in this browser.",
  resetProgress: "Reset progress",
  resetConfirm: "Really reset all progress?",
  doneBadge: "✓ done",
  /* tiers */
  tierCore: "Core Course",
  tierCoreTag: "The sky you can see — the turning sphere, the seasons, the Moon, the Solar System, orbits and telescopes, ending with a night of real observing.",
  tierAdvanced: "Advanced Course",
  tierAdvancedTag: "The universe you have to infer — distances, the lives and deaths of stars, galaxies, the Big Bang and other worlds, ending with the sky measured by hand.",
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
  checklistHead: "Observing checklist — {done} / {total}",
  checklistDoneHead: "🎉 Observations logged! You measured the real sky.",
  checklistDoneBody: "From a page of theory to numbers you took yourself under the open sky — this observing task is complete. Keep the log: those angles, times and sketches are real measurements, made with the same geometry astronomers used for two thousand years.",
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
  syncBadFile: "That file isn't an Orbit Academy progress backup.",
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
  certAwaitsBody: "It unlocks when both observing tasks are done — a first night out logged and the sky measured by hand, not just quizzes on a screen.",
  certSub: "Orbit Academy · Certificate of Completion",
  certTitle: "Astronomy, from the Night Sky to Other Worlds",
  certNamePlaceholder: "Your name, as it should appear",
  certBody: "has completed the curriculum ({done} of {total} lessons, from the celestial sphere, the seasons and the Moon through the Solar System, orbits and telescopes to the lives of stars, galaxies, the expanding universe and exoplanets) and proved it the only way that counts:",
  certBuild1: "🌌 the First Night Out (latitude measured from the sky, constellations and a planet identified, the Moon logged)",
  certBuild2: "📐 the Sky Measured (the sidereal day timed and the Sun's diameter computed from a pinhole image)",
  certEvery: "Both done under the real sky, with the Sun observed only by projection.",
  certCompleted: "completed {date} · verify: the observing log",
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
  /* sky atlas page */
  atlasChip: "SKY ATLAS",
  atlasTitle: "The Sky Atlas",
  atlasLead: "Astronomy starts with a short list of objects you meet again and again: the worlds of the Solar System, the bright stars, the constellations that frame them and the clusters, nebulae and galaxies just beyond. Each entry carries one fact worth keeping, often how to find it, and a memory hook — because knowing at a glance which bright star is a red supergiant is exactly the kind of fact that fades.",
  atlasGridView: "Reference",
  atlasListView: "List",
  atlasDrillView: "Drill",
  atlasSearch: "Search: name, fact or hook…",
  atlasNoHit: "Nothing matches “{q}”.",
  kindWorld: "worlds of the Solar System",
  kindStar: "stars",
  kindConstellation: "constellations",
  kindDeepSky: "deep-sky objects",
  atlasColSymbol: "Mark",
  atlasColMeaning: "Worth knowing",
  drillWorlds: "Worlds",
  drillStars: "Stars & beyond",
  drillEverything: "Everything",
  drillPoolSize: "{n} in this set",
  drillWhichFact: "What is it known for?",
  drillWhichObject: "Which object: {fact}?",
  drillRight: "✓ Correct.",
  drillWrong: "✗ Not quite — it is {answer}.",
  drillNext: "Next card →",
  drillStart: "Start the drill →",
  drillStartBody: "Pick a set above, then start. Sky objects and their key facts in both directions, four options a card — and the memory hook revealed with every answer.",
  drillFoot:
    "Anything you miss joins the review deck and comes back on the spaced-repetition schedule, like a missed quiz question.",
  colName: "Name",
  colEsel: "Memory hook",
  /* footer */
  footer: "Orbit Academy — an interactive path from the turning sky above your roof to planets around other suns, with every number checked against the real sky. Progress is saved locally in your browser.",
};

const DE: Record<keyof typeof EN, string> = {
  complete: "{done} / {total} abgeschlossen",
  lessonsWord: "Lektionen",
  atlasLink: "🔭 Himmelsatlas",
  searchTitle: "Alle Lektionen durchsuchen",
  heroTitlePre: "Astronomie lernen —",
  heroTitleZap: "indem du den Himmel liest",
  heroLead: "Ein praxisnaher Kurs, der mit den Sternen beginnt, die über deinem eigenen Dach kreisen, und mit Planeten um fremde Sonnen endet: Jede Lektion verbindet lesbare Theorie mit einem interaktiven Labor zum Kippen, Starten, Trennen, Wiegen und Vorspulen — ein kurzes Quiz sichert das Gelernte. Auf halbem Weg gehst du in einer klaren Nacht hinaus und misst deine eigene geografische Breite an den Sternen.",
  statLessons: "Lektionen",
  statUnits: "Einheiten",
  statBuilds: "Nächte unter dem Himmel",
  statAtlas: "Objekte im Himmelsatlas",
  statCompleted: "abgeschlossen",
  startLearning: "Jetzt loslegen →",
  continueLearning: "Weiter →",
  reviewDeck: "🃏 Wiederholung",
  reviewDue: "({n} fällig)",
  certificate: "🎓 Zertifikat",
  atlasButton: "🔭 Der Himmelsatlas",
  unitWord: "EINHEIT",
  specIntro: "Parallele Zweige — in beliebiger Reihenfolge.",
  capstoneHead: "🎯 Am Ende stehst du draußen, unter einem echten Himmel",
  capstoneBody: "Der Grundkurs endet mit einer ersten Beobachtungsnacht: den Polarstern oder das Kreuz des Südens von Hand gefunden, die eigene Breite mit einem selbstgebauten Quadranten gemessen, fünf Sternbilder und ein Planet erkannt, der Mond über mehrere Nächte gezeichnet und alles in einem Beobachtungsbuch festgehalten. Der Aufbaukurs endet damit, den Himmel selbst zu vermessen: den Sterntag an einer festen Visierlinie gestoppt und den Sonnendurchmesser aus einem Lochkamerabild berechnet. Kein Teleskop nötig — Winkelmesser, Strohhalm, Karton und eine klare Nacht erledigen die Arbeit.",
  progressSaved: "Der Fortschritt wird in diesem Browser gespeichert.",
  resetProgress: "Fortschritt zurücksetzen",
  resetConfirm: "Wirklich den gesamten Fortschritt löschen?",
  doneBadge: "✓ fertig",
  tierCore: "Grundkurs",
  tierCoreTag: "Der Himmel, den du sehen kannst — die drehende Himmelskugel, die Jahreszeiten, der Mond, das Sonnensystem, Bahnen und Teleskope, am Ende eine Nacht echter Beobachtung.",
  tierAdvanced: "Aufbaukurs",
  tierAdvancedTag: "Das Universum, das man erschließen muss — Entfernungen, Leben und Tod der Sterne, Galaxien, der Urknall und andere Welten, am Ende der Himmel von Hand vermessen.",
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
  checklistHead: "Beobachtungs-Checkliste — {done} / {total}",
  checklistDoneHead: "🎉 Beobachtungen festgehalten! Du hast den echten Himmel vermessen.",
  checklistDoneBody: "Von einer Seite Theorie zu Zahlen, die du selbst unter freiem Himmel genommen hast — diese Beobachtungsaufgabe ist geschafft. Heb das Beobachtungsbuch auf: Diese Winkel, Zeiten und Skizzen sind echte Messungen, gemacht mit derselben Geometrie, die Astronomen seit zweitausend Jahren nutzen.",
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
  syncBadFile: "Diese Datei ist kein Orbit-Academy-Fortschritts-Backup.",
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
  certAwaitsBody: "Es wird freigeschaltet, wenn beide Beobachtungsaufgaben geschafft sind — eine erste Beobachtungsnacht festgehalten und der Himmel von Hand vermessen, nicht nur Quiz auf dem Bildschirm.",
  certSub: "Orbit Academy · Abschlusszertifikat",
  certTitle: "Astronomie, vom Nachthimmel bis zu fremden Welten",
  certNamePlaceholder: "Dein Name, wie er erscheinen soll",
  certBody: "hat den Lehrplan abgeschlossen ({done} von {total} Lektionen, von der Himmelskugel, den Jahreszeiten und dem Mond über das Sonnensystem, Bahnen und Teleskope bis zum Leben der Sterne, zu Galaxien, dem expandierenden Universum und Exoplaneten) und es auf die einzige Art bewiesen, die zählt:",
  certBuild1: "🌌 die erste Beobachtungsnacht (Breite am Himmel gemessen, Sternbilder und ein Planet erkannt, der Mond protokolliert)",
  certBuild2: "📐 der vermessene Himmel (Sterntag gestoppt und Sonnendurchmesser aus einem Lochkamerabild berechnet)",
  certEvery: "Beides unter dem echten Himmel erledigt, die Sonne nur per Projektion beobachtet.",
  certCompleted: "abgeschlossen am {date} · Nachweis: das Beobachtungsbuch",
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
  atlasChip: "HIMMELSATLAS",
  atlasTitle: "Der Himmelsatlas",
  atlasLead: "Astronomie beginnt mit einer kurzen Liste von Objekten, denen man immer wieder begegnet: den Welten des Sonnensystems, den hellen Sternen, den Sternbildern um sie herum und den Haufen, Nebeln und Galaxien gleich dahinter. Jeder Eintrag trägt eine Tatsache, die sich zu merken lohnt, oft dazu, wie man das Objekt findet, und eine Eselsbrücke — denn auf einen Blick zu wissen, welcher helle Stern ein Roter Überriese ist, ist genau die Sorte Wissen, die verblasst.",
  atlasGridView: "Nachschlagen",
  atlasListView: "Liste",
  atlasDrillView: "Üben",
  atlasSearch: "Suche: Name, Tatsache oder Eselsbrücke…",
  atlasNoHit: "Nichts passt zu „{q}“.",
  kindWorld: "Welten des Sonnensystems",
  kindStar: "Sterne",
  kindConstellation: "Sternbilder",
  kindDeepSky: "Deep-Sky-Objekte",
  atlasColSymbol: "Zeichen",
  atlasColMeaning: "Wissenswert",
  drillWorlds: "Welten",
  drillStars: "Sterne & mehr",
  drillEverything: "Alles",
  drillPoolSize: "{n} in dieser Auswahl",
  drillWhichFact: "Wofür ist es bekannt?",
  drillWhichObject: "Welches Objekt: {fact}?",
  drillRight: "✓ Richtig.",
  drillWrong: "✗ Nicht ganz — es ist {answer}.",
  drillNext: "Nächste Karte →",
  drillStart: "Übung starten →",
  drillStartBody: "Wähle oben eine Auswahl und leg los. Himmelsobjekte und ihre wichtigsten Tatsachen in beide Richtungen, vier Optionen pro Karte — und zu jeder Antwort die Eselsbrücke dazu.",
  drillFoot:
    "Was du verfehlst, wandert in den Wiederholungsstapel und kommt nach Spaced-Repetition-Plan zurück — wie eine verfehlte Quizfrage.",
  colName: "Name",
  colEsel: "Eselsbrücke",
  footer: "Orbit Academy — ein interaktiver Weg vom drehenden Himmel über deinem Dach zu Planeten um fremde Sonnen, jede Zahl am echten Himmel geprüft. Der Fortschritt wird lokal in deinem Browser gespeichert.",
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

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
 * Zenith Academy's interface dictionary. Same shape as the other courses:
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
  refLink: "🗺️ Floor plan",
  searchTitle: "Search all lessons",
  /* home */
  heroTitlePre: "Walk an observatory",
  heroTitleZap: "and run every exhibit yourself",
  heroLead: "An unofficial tour of the exhibits of Griffith Observatory in Los Angeles, from the monument on the lawn to the wall of galaxies on the lowest level. Each stop names the exhibit, says what our sources tell about it, and then hands you a working model of the idea behind it: let the Earth turn under a Foucault pendulum, tune a Tesla coil until the air gives way, keep the Sun on the table with a coelostat mirror, read the elements of a star from its lines, walk 13.8 billion years along a corridor. The labs are our own simulations and every drawing is our own schematic; nothing here is a copy of the real objects, and where we do not know a detail we say so.",
  statLessons: "lessons",
  statUnits: "units",
  statBuilds: "hands-on projects",
  statRefs: "stations on the floor plan",
  statCompleted: "completed",
  startLearning: "Start learning →",
  continueLearning: "Continue →",
  reviewDeck: "🃏 Review deck",
  reviewDue: "({n} due)",
  certificate: "🎓 Certificate",
  refButton: "🗺️ Walk the building",
  unitWord: "UNIT",
  specIntro: "Parallel branches — take them in any order.",
  capstoneHead: "🎯 It ends outside, under the real sky",
  capstoneBody: "The core tour closes with a stick and its shadow: mark the shadow's tip around midday, take the shortest one, and work out the Sun's height and your own latitude from it. The advanced tour closes with a planned night: sunset, twilight and the Moon's timetable from the planner, then twenty minutes in the dark, the pole, three constellations, the Moon and a count of stars as a measure of your sky.",
  progressSaved: "Progress is saved in this browser.",
  resetProgress: "Reset progress",
  resetConfirm: "Really reset all progress?",
  doneBadge: "✓ done",
  /* tiers */
  tierCore: "Core Tour",
  tierCoreTag: "The upper level — the lawn with its monument and sphere of rings, the pendulum and the painted ceiling of the rotunda, the Hall of the Eye with camera obscura, telescopes and Tesla coil, and the Hall of the Sky with seasons, Moon, tides, the solar telescope, spectra and the diagram of the stars, ending with a shadow measurement of your own.",
  tierAdvanced: "Advanced Tour",
  tierAdvancedTag: "The domes and the lower level — the refractor and the planetarium, the corridor of cosmic time, meteorites, particle tracks and the Moon globe, planets to scale, a wall full of galaxies and the seismographs, ending with a planned night under the real sky.",
  badgeAdvanced: "ADVANCED",
  badgeExpert: "EXPERT",
  badgeMaster: "MASTER",
  badgeSpecialization: "SPECIALIZATION",
  /* lesson page */
  allLessons: "← All stops",
  lessonWord: "LESSON",
  lessonPosition: "lesson {i} of {n} in this unit",
  buildsOn: "Builds on:",
  seeAlso: "Same idea, other course:",
  labWord: "The exhibit, simulated",
  previous: "← Previous",
  next: "Next stop →",
  courseComplete: "Tour complete",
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
  checklistDoneHead: "🎉 Project complete! The measurement is yours.",
  checklistDoneBody: "From a walk through a building to something you measured under the real sky — this task is complete. Keep your notes: a measurement with the method written down is real data, and the gap between what you predicted and what you found is the most interesting line on the page.",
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
  syncBadFile: "That file isn't a Zenith Academy progress backup.",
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
  certAwaitsBody: "It unlocks when both projects are done — your latitude from the shadow of a stick, and a planned night under the sky with your own notes, not just quizzes on a screen.",
  certSub: "Zenith Academy · Certificate of Completion",
  certTitle: "An Observatory Tour, from the Pendulum to the Galaxies",
  certNamePlaceholder: "Your name, as it should appear",
  certBody: "has completed the tour ({done} of {total} lessons, from the armillary sphere, the Foucault pendulum and the zodiac through the camera obscura, telescopes, the Tesla coil, seasons, Moon, tides, the solar telescope, spectra and the Hertzsprung–Russell diagram to the refractor, the planetarium, cosmic time, impacts, particle tracks, the Moon, the planets to scale, a field of galaxies and the seismograph) and carried out both projects:",
  certBuild1: "☀️ Your Latitude from a Shadow (the tip of a stick's shadow marked around midday, the shortest shadow measured, the Sun's height and the latitude worked out and compared with a map)",
  certBuild2: "🌙 A Night of Your Own (an evening planned with sunset, twilight and the Moon, twenty minutes of dark adaptation, the pole, three constellations, the Moon and a star count written down)",
  certEvery: "Both done outdoors, with notes and a written method.",
  certCompleted: "completed {date} · verify: the notebook",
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
  /* floor plan page */
  refChip: "FLOOR PLAN",
  refTitle: "The Floor Plan",
  refLead: "Every exhibit of the tour on one schematic, on two levels. Pick a station to see what the real exhibit is, what idea it shows and a memory hook, and open the lesson that simulates it. Stations whose lesson you have completed are ticked. There is also a list of all stations and a drill: which exhibit shows what?",
  refGridView: "Plan",
  refListView: "List",
  refDrillView: "Drill",
  refSearch: "Search: exhibit, room, idea or hook…",
  refNoHit: "Nothing matches “{q}”.",
  refColSymbol: "No.",
  refColMeaning: "What it is → what it shows",
  drillEverything: "Everything",
  drillPoolSize: "{n} in this set",
  drillWhichFact: "What does this exhibit show?",
  drillWhichEntry: "Which exhibit shows {fact}?",
  drillRight: "✓ Correct.",
  drillWrong: "✗ Not quite — the answer is: {answer}.",
  drillNext: "Next card →",
  drillStart: "Start the drill →",
  drillStartBody: "Pick a level above, then start. Each card asks which exhibit shows an idea, or what an exhibit shows, with four options — and the memory hook is revealed with every answer.",
  drillFoot:
    "Anything you miss joins the review deck and comes back on the spaced-repetition schedule, like a missed quiz question.",
  colName: "Name",
  colEsel: "Memory hook",
  /* footer */
  unofficial: "Unofficial: Zenith Academy is not affiliated with or endorsed by Griffith Observatory, the City of Los Angeles or the Griffith Observatory Foundation. Before a visit, check the observatory's own website.",
  areaGrounds: "Front lawn",
  areaRotunda: "Central rotunda",
  areaEye: "Hall of the Eye",
  areaSky: "Hall of the Sky",
  areaDomes: "Domes",
  areaConnection: "Cosmic Connection",
  areaEdge: "Edge of Space mezzanine",
  areaDepths: "Depths of Space",
  levelUpper: "Main level and grounds",
  levelLower: "Lower level",
  planLevelSwitch: "Level of the building",
  planSeen: "{n} of {total} stations visited",
  planVisited: "visited",
  planWhatIs: "What it is",
  planWhatShows: "What it shows",
  openExhibit: "Open the exhibit →",
  planPlanetarium: "Planetarium",
  planSmallRoom: "room beneath the Earth model",
  planNorthWall: "north wall",
  planNote: "Schematic, not to scale. It shows which rooms there are and what our sources place in them; where a station sits inside a room is our own arrangement. It is not a map for finding your way in the building.",
  planAltUpper: "Schematic of the main level: a lawn in front, a round rotunda in the middle with a wing on either side, the Hall of the Sky on the left and the Hall of the Eye on the right, and the round planetarium behind",
  planAltLower: "Schematic of the lower level: a long corridor on the left, a mezzanine at the top and a large hall below it with a small inner room and a photograph along one wall",
  drillUpper: "Main level and grounds",
  drillLower: "Lower level",
  footer: "Zenith Academy — an unofficial, independent tour of the exhibits of Griffith Observatory, each as a working simulation. Not affiliated with or endorsed by Griffith Observatory, the City of Los Angeles or the Griffith Observatory Foundation. All drawings are our own schematics. Progress is saved locally in your browser.",
};

const DE: Record<keyof typeof EN, string> = {
  complete: "{done} / {total} abgeschlossen",
  lessonsWord: "Lektionen",
  refLink: "🗺️ Grundriss",
  searchTitle: "Alle Lektionen durchsuchen",
  heroTitlePre: "Geh durch eine Sternwarte",
  heroTitleZap: "und bediene jedes Exponat selbst",
  heroLead: "Ein inoffizieller Rundgang durch die Exponate des Griffith Observatory in Los Angeles, vom Denkmal auf dem Rasen bis zur Wand voller Galaxien auf der untersten Ebene. Jede Station nennt das Exponat, sagt, was unsere Quellen darüber berichten, und gibt dir dann ein funktionierendes Modell der Idee dahinter in die Hand: Lass die Erde unter einem Foucaultschen Pendel wegdrehen, stimm eine Teslaspule ab, bis die Luft nachgibt, halte die Sonne mit dem Spiegel eines Zölostaten auf dem Tisch, lies die Elemente eines Sterns an seinen Linien ab, geh 13,8 Milliarden Jahre einen Gang entlang. Die Labore sind unsere eigenen Simulationen, und jede Zeichnung ist ein eigenes Schema; nichts hier ist eine Kopie der echten Objekte, und wo wir eine Einzelheit nicht kennen, sagen wir es.",
  statLessons: "Lektionen",
  statUnits: "Einheiten",
  statBuilds: "Praxisprojekte",
  statRefs: "Stationen im Grundriss",
  statCompleted: "abgeschlossen",
  startLearning: "Jetzt loslegen →",
  continueLearning: "Weiter →",
  reviewDeck: "🃏 Wiederholung",
  reviewDue: "({n} fällig)",
  certificate: "🎓 Zertifikat",
  refButton: "🗺️ Durchs Gebäude gehen",
  unitWord: "EINHEIT",
  specIntro: "Parallele Zweige — in beliebiger Reihenfolge.",
  capstoneHead: "🎯 Am Ende geht es nach draußen, unter den echten Himmel",
  capstoneBody: "Der Grundrundgang endet mit einem Stab und seinem Schatten: Markiere um die Mittagszeit die Schattenspitze, nimm den kürzesten Schatten und berechne daraus die Sonnenhöhe und deine eigene Breite. Der Aufbaurundgang endet mit einer geplanten Nacht: Sonnenuntergang, Dämmerung und der Fahrplan des Mondes aus dem Planer, dann zwanzig Minuten im Dunkeln, der Pol, drei Sternbilder, der Mond und eine Sternzählung als Maß für deinen Himmel.",
  progressSaved: "Der Fortschritt wird in diesem Browser gespeichert.",
  resetProgress: "Fortschritt zurücksetzen",
  resetConfirm: "Wirklich den gesamten Fortschritt löschen?",
  doneBadge: "✓ fertig",
  tierCore: "Grundrundgang",
  tierCoreTag: "Die obere Ebene — der Rasen mit Denkmal und Armillarsphäre, das Pendel und die bemalte Decke der Rotunde, die „Hall of the Eye“ (Halle des Auges) mit Camera obscura, Fernrohren und Teslaspule und die „Hall of the Sky“ (Halle des Himmels) mit Jahreszeiten, Mond, Gezeiten, Sonnenteleskop, Spektren und dem Diagramm der Sterne, am Ende eine eigene Schattenmessung.",
  tierAdvanced: "Aufbaurundgang",
  tierAdvancedTag: "Die Kuppeln und die untere Ebene — der Refraktor und das Planetarium, der Gang der kosmischen Zeit, Meteorite, Teilchenspuren und der Mondglobus, Planeten im Maßstab, eine Wand voller Galaxien und die Seismografen, am Ende eine geplante Nacht unter dem echten Himmel.",
  badgeAdvanced: "AUFBAU",
  badgeExpert: "EXPERTE",
  badgeMaster: "MEISTER",
  badgeSpecialization: "SPEZIALISIERUNG",
  allLessons: "← Alle Stationen",
  lessonWord: "LEKTION",
  lessonPosition: "Lektion {i} von {n} in dieser Einheit",
  buildsOn: "Aufbauend auf:",
  seeAlso: "Dieselbe Idee, anderer Kurs:",
  labWord: "Das Exponat als Simulation",
  previous: "← Zurück",
  next: "Nächste Station →",
  courseComplete: "Rundgang abgeschlossen",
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
  checklistDoneHead: "🎉 Projekt komplett! Die Messung gehört dir.",
  checklistDoneBody: "Von einem Gang durch ein Gebäude zu etwas, das du unter dem echten Himmel gemessen hast — diese Aufgabe ist geschafft. Heb deine Notizen auf: Eine Messung mit aufgeschriebener Methode liefert echte Daten, und der Abstand zwischen deiner Vorhersage und deinem Ergebnis ist die spannendste Zeile auf dem Blatt.",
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
  syncBadFile: "Diese Datei ist kein Zenith-Academy-Fortschritts-Backup.",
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
  certAwaitsBody: "Es wird freigeschaltet, wenn beide Projekte geschafft sind — deine Breite aus dem Schatten eines Stabs und eine geplante Nacht unter dem Himmel mit eigenen Notizen, nicht nur Quiz auf dem Bildschirm.",
  certSub: "Zenith Academy · Abschlusszertifikat",
  certTitle: "Ein Sternwarten-Rundgang, vom Pendel bis zu den Galaxien",
  certNamePlaceholder: "Dein Name, wie er erscheinen soll",
  certBody: "hat den Rundgang abgeschlossen ({done} von {total} Lektionen, von Armillarsphäre, Foucaultschem Pendel und Tierkreis über Camera obscura, Fernrohre, Teslaspule, Jahreszeiten, Mond, Gezeiten, Sonnenteleskop, Spektren und Hertzsprung-Russell-Diagramm bis zu Refraktor, Planetarium, kosmischer Zeit, Einschlägen, Teilchenspuren, Mond, Planeten im Maßstab, einem Galaxienfeld und dem Seismografen) und beide Projekte durchgeführt:",
  certBuild1: "☀️ Deine Breite aus einem Schatten (die Schattenspitze eines Stabs um die Mittagszeit markiert, den kürzesten Schatten gemessen, Sonnenhöhe und Breite berechnet und mit einer Karte verglichen)",
  certBuild2: "🌙 Eine eigene Nacht (ein Abend mit Sonnenuntergang, Dämmerung und Mond geplant, zwanzig Minuten Dunkeladaptation, der Pol, drei Sternbilder, der Mond und eine Sternzählung aufgeschrieben)",
  certEvery: "Beides draußen erledigt, mit Notizen und aufgeschriebener Methode.",
  certCompleted: "abgeschlossen am {date} · Nachweis: das Notizbuch",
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
  refChip: "GRUNDRISS",
  refTitle: "Der Grundriss",
  refLead: "Alle Exponate des Rundgangs in einem Schema, auf zwei Ebenen. Wähle eine Station und sieh, was das echte Exponat ist, welche Idee es zeigt und eine Eselsbrücke dazu, und öffne die Lektion, die es simuliert. Stationen, deren Lektion du abgeschlossen hast, sind abgehakt. Dazu gibt es eine Liste aller Stationen und eine Übung: Welches Exponat zeigt was?",
  refGridView: "Plan",
  refListView: "Liste",
  refDrillView: "Üben",
  refSearch: "Suche: Exponat, Raum, Idee oder Eselsbrücke…",
  refNoHit: "Nichts passt zu „{q}“.",
  refColSymbol: "Nr.",
  refColMeaning: "Was es ist → was es zeigt",
  drillEverything: "Alles",
  drillPoolSize: "{n} in dieser Auswahl",
  drillWhichFact: "Was zeigt dieses Exponat?",
  drillWhichEntry: "Welches Exponat zeigt {fact}?",
  drillRight: "✓ Richtig.",
  drillWrong: "✗ Nicht ganz — richtig ist: {answer}.",
  drillNext: "Nächste Karte →",
  drillStart: "Übung starten →",
  drillStartBody: "Wähle oben eine Ebene und leg los. Jede Karte fragt, welches Exponat eine Idee zeigt oder was ein Exponat zeigt, mit vier Optionen — und zu jeder Antwort gibt es die Eselsbrücke dazu.",
  drillFoot:
    "Was du verfehlst, wandert in den Wiederholungsstapel und kommt nach Spaced-Repetition-Plan zurück — wie eine verfehlte Quizfrage.",
  colName: "Name",
  colEsel: "Eselsbrücke",
  unofficial: "Inoffiziell: Zenith Academy steht in keiner Verbindung zum Griffith Observatory, zur Stadt Los Angeles oder zur Griffith Observatory Foundation und wird von ihnen nicht unterstützt. Sieh vor einem Besuch auf der Website der Sternwarte nach.",
  areaGrounds: "Rasen vor dem Haus",
  areaRotunda: "Zentrale Rotunde",
  areaEye: "Hall of the Eye",
  areaSky: "Hall of the Sky",
  areaDomes: "Kuppeln",
  areaConnection: "Cosmic Connection",
  areaEdge: "Empore „Edge of Space“",
  areaDepths: "Depths of Space",
  levelUpper: "Hauptebene und Gelände",
  levelLower: "Untere Ebene",
  planLevelSwitch: "Ebene des Gebäudes",
  planSeen: "{n} von {total} Stationen besucht",
  planVisited: "besucht",
  planWhatIs: "Was es ist",
  planWhatShows: "Was es zeigt",
  openExhibit: "Exponat öffnen →",
  planPlanetarium: "Planetarium",
  planSmallRoom: "Raum unter dem Erdmodell",
  planNorthWall: "Nordwand",
  planNote: "Schema, nicht maßstäblich. Es zeigt, welche Räume es gibt und was unsere Quellen dort ansiedeln; wo eine Station innerhalb eines Raums sitzt, haben wir selbst festgelegt. Es ist kein Plan, um sich im Gebäude zurechtzufinden.",
  planAltUpper: "Schema der Hauptebene: vorn ein Rasen, in der Mitte eine runde Rotunde mit je einem Flügel links und rechts, links die „Hall of the Sky“, rechts die „Hall of the Eye“, dahinter das runde Planetarium",
  planAltLower: "Schema der unteren Ebene: links ein langer Gang, oben eine Empore und darunter eine große Halle mit einem kleinen Innenraum und einem Foto entlang einer Wand",
  drillUpper: "Hauptebene und Gelände",
  drillLower: "Untere Ebene",
  footer: "Zenith Academy — ein inoffizieller, unabhängiger Rundgang durch die Exponate des Griffith Observatory, jedes als funktionierende Simulation. Keine Verbindung zum Griffith Observatory, zur Stadt Los Angeles oder zur Griffith Observatory Foundation und nicht von ihnen unterstützt. Alle Zeichnungen sind eigene Schemata. Der Fortschritt wird lokal in deinem Browser gespeichert.",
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

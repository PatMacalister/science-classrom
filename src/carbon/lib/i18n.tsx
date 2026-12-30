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
 * Carbon Academy's interface dictionary. Same shape as the other courses:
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
  refLink: "⬡ Group Table",
  searchTitle: "Search all lessons",
  /* home */
  heroTitlePre: "Learn organic chemistry",
  heroTitleZap: "by building the molecules",
  heroLead: "A hands-on course in the chemistry of carbon: why one element builds chains and rings without end, how to read and draw a structural formula, what each functional group does, why mirror images matter, how reactions move electrons, and how plastics, fuels, fats, sugars, proteins and medicines are put together. Every lesson pairs readable theory with a lab you operate yourself: draw a structure and have its atoms counted, hunt down every isomer, join an acid and an alcohol, turn a molecule in three dimensions. Then a short quiz.",
  statLessons: "lessons",
  statUnits: "units",
  statBuilds: "hands-on projects",
  statRefs: "entries on the Group Table",
  statCompleted: "completed",
  startLearning: "Start learning →",
  continueLearning: "Continue →",
  reviewDeck: "🃏 Review deck",
  reviewDue: "({n} due)",
  certificate: "🎓 Certificate",
  refButton: "⬡ The Group Table",
  unitWord: "UNIT",
  specIntro: "Parallel branches — take them in any order.",
  capstoneHead: "🎯 It ends at your kitchen table and with a label from your shelf",
  capstoneBody: "The core course closes with three safe kitchen experiments: red-cabbage juice as an acid–base indicator, oil and water with and without washing-up liquid, and yeast fed with different sugars, each written up with the structures of the molecules at work. The advanced course closes with a portrait of one everyday molecule picked from a label: drawn, its groups named, its properties predicted from the structure and then checked.",
  progressSaved: "Progress is saved in this browser.",
  resetProgress: "Reset progress",
  resetConfirm: "Really reset all progress?",
  doneBadge: "✓ done",
  /* tiers */
  tierCore: "Core Course",
  tierCoreTag: "Reading molecules — why carbon makes four bonds, full, condensed and skeletal formulas, alkanes, alkenes and alkynes, systematic names, isomers, rings and benzene, alcohols and ethers, the carbonyl family, amines and amides, how reactions move electrons, addition and substitution, oxidation and esters, ending with three experiments in your own kitchen.",
  tierAdvanced: "Advanced Course",
  tierAdvancedTag: "Handedness, analysis and big molecules — mirror-image molecules, how a structure is found from spectra, reaction mechanisms and energy profiles, polymers, plastics and what becomes of them, fuels and petrochemistry, sugars and fats, amino acids and proteins, medicines and how they fit their targets, ending with a portrait of a molecule of your choice.",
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
  probIntroExact: "No multiple choice here: work out the value and type it. The answers here are whole numbers and have to be exact.",
  probIntroMixed: "No multiple choice here: compute the value and type it. Thousands separators, decimal commas and suffixes like 4.6k or 2.5e9 are understood. Counts have to be exact; calculated values count within ±{tol}%.",
  probPlaceholder: "answer in {unit}",
  probPlaceholderNoUnit: "answer",
  probCheck: "Check",
  probHint: "Hint",
  probHideHint: "Hide hint",
  probWrong: "✗ Not quite — check your working and try again.",
  probReveal: "✗ Not quite — the answer is {answer}. {explain}",
  /* checklist */
  checklistHead: "Project checklist — {done} / {total}",
  checklistDoneHead: "🎉 Project complete! The observations are yours.",
  checklistDoneBody: "From a page of theory to something you saw happen in a glass on your own table — this task is complete. Keep the notes: an observation with the method written down and the structures drawn beside it is real chemistry, and the place where it disagreed with your prediction is the most interesting line on the page.",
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
  syncBadFile: "That file isn't a Carbon Academy progress backup.",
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
  certAwaitsBody: "It unlocks when both hands-on projects are done — three kitchen experiments observed and written up with structures, and a one-page portrait of an everyday molecule, not just quizzes on a screen.",
  certSub: "Carbon Academy · Certificate of Completion",
  certTitle: "Organic Chemistry, from Four Bonds to the Molecules of Life",
  certNamePlaceholder: "Your name, as it should appear",
  certBody: "has completed the curriculum ({done} of {total} lessons, from carbon's four bonds, structural formulas and hydrocarbons through naming, isomers and benzene, the functional groups and the reactions that connect them to chirality, structure analysis, mechanisms, polymers, fuels, sugars, fats, proteins and medicines) and carried out both hands-on projects:",
  certBuild1: "🥬 Kitchen Chemistry (red-cabbage indicator, oil and water with detergent, yeast and sugars: observed, explained with structures and written up)",
  certBuild2: "🖼️ A Molecule Portrait (one everyday molecule from a label: drawn, its groups named, its properties predicted from the structure and checked)",
  certEvery: "Both done with food-safe materials, a written method and the safety rules kept.",
  certCompleted: "completed {date} · verify: the lab notes",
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
  /* reference page (the Group Table) */
  refChip: "GROUP TABLE",
  refTitle: "The Group Table",
  refLead: "Organic chemistry has millions of compounds and only a few dozen ideas. Here they are on one page: the functional groups, the reactions that turn one into another, the concepts that explain them, and a shelf of molecules worth knowing by sight. Each entry shows a structure drawn by the course's own renderer, says what the thing is, how to spot it and what it typically does, and carries a memory hook.",
  refGridView: "Reference",
  refListView: "List",
  refDrillView: "Drill",
  refSearch: "Search: name, description or hook…",
  refNoHit: "Nothing matches “{q}”.",
  kindGroup: "functional groups",
  kindReaction: "reactions",
  kindConcept: "concepts",
  kindMolecule: "molecules",
  refColSymbol: "Mark",
  refColMeaning: "What it is, how to spot it, what it does",
  drillStructures: "Groups & molecules",
  drillIdeas: "Reactions & concepts",
  drillEverything: "Everything",
  drillPoolSize: "{n} in this set",
  drillWhichFact: "What is it?",
  drillWhichStructure: "Which entry does this structure show?",
  refSpot: "How to spot it",
  refDoes: "What it does",
  refStructure: "Structure of {name}",
  refExample: "Example: {name}",
  drillWhichEntry: "Which one: {fact}?",
  drillRight: "✓ Correct.",
  drillWrong: "✗ Not quite — it is {answer}.",
  drillNext: "Next card →",
  drillStart: "Start the drill →",
  drillStartBody: "Pick a set above, then start. Groups, reactions, concepts and molecules with their key facts in both directions, plus structures to recognise, four options a card — and the memory hook with every answer.",
  drillFoot:
    "Anything you miss joins the review deck and comes back on the spaced-repetition schedule, like a missed quiz question.",
  colName: "Name",
  colEsel: "Memory hook",
  /* footer */
  footer: "Carbon Academy — an interactive path from carbon's four bonds to the molecules of life, with every structure drawn by a molecule engine that counts atoms rather than trusting a picture, measured data labelled as measured and simplifications stated. Kitchen experiments use food-safe materials only. No instructions for making anything hazardous are given anywhere in the course.",
};

const DE: Record<keyof typeof EN, string> = {
  complete: "{done} / {total} abgeschlossen",
  lessonsWord: "Lektionen",
  refLink: "⬡ Gruppentafel",
  searchTitle: "Alle Lektionen durchsuchen",
  heroTitlePre: "Lerne organische Chemie,",
  heroTitleZap: "indem du die Moleküle selbst baust",
  heroLead: "Ein praxisnaher Kurs über die Chemie des Kohlenstoffs: warum ein einziges Element Ketten und Ringe ohne Ende baut, wie man eine Strukturformel liest und zeichnet, was jede funktionelle Gruppe tut, warum Spiegelbilder zählen, wie Reaktionen Elektronen verschieben und wie Kunststoffe, Kraftstoffe, Fette, Zucker, Proteine und Arzneistoffe aufgebaut sind. Jede Lektion verbindet lesbare Theorie mit einem Labor, das du selbst bedienst: eine Struktur zeichnen und ihre Atome zählen lassen, alle Isomere aufspüren, eine Säure mit einem Alkohol verbinden, ein Molekül in drei Dimensionen drehen. Danach ein kurzes Quiz.",
  statLessons: "Lektionen",
  statUnits: "Einheiten",
  statBuilds: "Praxisprojekte",
  statRefs: "Einträge auf der Gruppentafel",
  statCompleted: "abgeschlossen",
  startLearning: "Jetzt loslegen →",
  continueLearning: "Weiter →",
  reviewDeck: "🃏 Wiederholung",
  reviewDue: "({n} fällig)",
  certificate: "🎓 Zertifikat",
  refButton: "⬡ Die Gruppentafel",
  unitWord: "EINHEIT",
  specIntro: "Parallele Zweige — in beliebiger Reihenfolge.",
  capstoneHead: "🎯 Am Ende stehen dein Küchentisch und ein Etikett aus deinem Regal",
  capstoneBody: "Der Grundkurs endet mit drei ungefährlichen Küchenversuchen: Rotkohlsaft als Säure-Base-Indikator, Öl und Wasser mit und ohne Spülmittel und Hefe, die mit verschiedenen Zuckern gefüttert wird, jeweils aufgeschrieben mit den Strukturen der beteiligten Moleküle. Der Aufbaukurs endet mit dem Porträt eines Alltagsmoleküls von einem Etikett: gezeichnet, seine Gruppen benannt, seine Eigenschaften aus der Struktur vorhergesagt und dann überprüft.",
  progressSaved: "Der Fortschritt wird in diesem Browser gespeichert.",
  resetProgress: "Fortschritt zurücksetzen",
  resetConfirm: "Wirklich den gesamten Fortschritt löschen?",
  doneBadge: "✓ fertig",
  tierCore: "Grundkurs",
  tierCoreTag: "Moleküle lesen — warum Kohlenstoff vier Bindungen eingeht, ausführliche, Halbstruktur- und Skelettformeln, Alkane, Alkene und Alkine, systematische Namen, Isomere, Ringe und Benzol, Alkohole und Ether, die Carbonylfamilie, Amine und Amide, wie Reaktionen Elektronen verschieben, Addition und Substitution, Oxidation und Ester, zum Schluss drei Versuche in der eigenen Küche.",
  tierAdvanced: "Aufbaukurs",
  tierAdvancedTag: "Händigkeit, Analytik und große Moleküle — Spiegelbild-Moleküle, wie man eine Struktur aus Spektren ermittelt, Reaktionsmechanismen und Energieprofile, Polymere, Kunststoffe und was aus ihnen wird, Kraftstoffe und Petrochemie, Zucker und Fette, Aminosäuren und Proteine, Arzneistoffe und wie sie zu ihrem Ziel passen, zum Schluss das Porträt eines Moleküls deiner Wahl.",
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
  probIntroExact: "Kein Multiple-Choice: Ermittle den Wert und tippe ihn ein. Die Antworten hier sind ganze Zahlen und müssen genau stimmen.",
  probIntroMixed: "Kein Multiple-Choice: Berechne den Wert und tippe ihn ein. Tausendertrennzeichen, Dezimalkomma und Suffixe wie 4.6k oder 2.5e9 werden verstanden. Anzahlen müssen genau stimmen; berechnete Werte zählen innerhalb von ±{tol}\u00a0%.",
  probPlaceholder: "Antwort in {unit}",
  probPlaceholderNoUnit: "Antwort",
  probCheck: "Prüfen",
  probHint: "Tipp",
  probHideHint: "Tipp ausblenden",
  probWrong: "✗ Nicht ganz — prüfe deinen Rechenweg und versuch es nochmal.",
  probReveal: "✗ Nicht ganz — die Antwort ist {answer}. {explain}",
  checklistHead: "Projekt-Checkliste — {done} / {total}",
  checklistDoneHead: "🎉 Projekt komplett! Die Beobachtungen gehören dir.",
  checklistDoneBody: "Von einer Seite Theorie zu etwas, das du in einem Glas auf dem eigenen Tisch hast geschehen sehen — diese Aufgabe ist geschafft. Heb die Notizen auf: Eine Beobachtung mit aufgeschriebener Methode und den Strukturen daneben ist echte Chemie, und die Stelle, an der sie deiner Vorhersage widersprach, ist die spannendste Zeile der Seite.",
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
  syncBadFile: "Diese Datei ist kein Carbon-Academy-Fortschritts-Backup.",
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
  certAwaitsBody: "Es wird freigeschaltet, wenn beide Praxisprojekte geschafft sind — drei Küchenversuche, beobachtet und mit Strukturen aufgeschrieben, und das einseitige Porträt eines Alltagsmoleküls, nicht nur Quiz auf dem Bildschirm.",
  certSub: "Carbon Academy · Abschlusszertifikat",
  certTitle: "Organische Chemie, von vier Bindungen bis zu den Molekülen des Lebens",
  certNamePlaceholder: "Dein Name, wie er erscheinen soll",
  certBody: "hat den Lehrplan abgeschlossen ({done} von {total} Lektionen, von den vier Bindungen des Kohlenstoffs, Strukturformeln und Kohlenwasserstoffen über Nomenklatur, Isomere und Benzol, die funktionellen Gruppen und die Reaktionen, die sie verbinden, bis zu Chiralität, Strukturaufklärung, Mechanismen, Polymeren, Kraftstoffen, Zuckern, Fetten, Proteinen und Arzneistoffen) und beide Praxisprojekte durchgeführt:",
  certBuild1: "🥬 Küchenchemie (Rotkohl-Indikator, Öl und Wasser mit Spülmittel, Hefe und Zucker: beobachtet, mit Strukturen erklärt und aufgeschrieben)",
  certBuild2: "🖼️ Ein Molekülporträt (ein Alltagsmolekül von einem Etikett: gezeichnet, seine Gruppen benannt, seine Eigenschaften aus der Struktur vorhergesagt und überprüft)",
  certEvery: "Beides mit lebensmittelechten Materialien, aufgeschriebener Methode und eingehaltenen Sicherheitsregeln erledigt.",
  certCompleted: "abgeschlossen am {date} · Nachweis: die Versuchsnotizen",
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
  refChip: "GRUPPENTAFEL",
  refTitle: "Die Gruppentafel",
  refLead: "Die organische Chemie kennt Millionen Verbindungen und nur ein paar Dutzend Ideen. Hier stehen sie auf einer Seite: die funktionellen Gruppen, die Reaktionen, die eine in die andere verwandeln, die Konzepte, die sie erklären, und ein Regal voller Moleküle, die man vom Sehen kennen sollte. Jeder Eintrag zeigt eine Struktur, gezeichnet von der Molekül-Engine des Kurses, sagt, was die Sache ist, woran man sie erkennt und was sie typischerweise tut, und trägt eine Eselsbrücke.",
  refGridView: "Nachschlagen",
  refListView: "Liste",
  refDrillView: "Üben",
  refSearch: "Suche: Name, Beschreibung oder Eselsbrücke…",
  refNoHit: "Nichts passt zu „{q}“.",
  kindGroup: "Funktionelle Gruppen",
  kindReaction: "Reaktionen",
  kindConcept: "Konzepte",
  kindMolecule: "Moleküle",
  refColSymbol: "Zeichen",
  refColMeaning: "Was es ist, woran man es erkennt, was es tut",
  drillStructures: "Gruppen & Moleküle",
  drillIdeas: "Reaktionen & Konzepte",
  drillEverything: "Alles",
  drillPoolSize: "{n} in dieser Auswahl",
  drillWhichFact: "Was ist das?",
  drillWhichStructure: "Welchen Eintrag zeigt diese Struktur?",
  refSpot: "Woran man es erkennt",
  refDoes: "Was es tut",
  refStructure: "Struktur von {name}",
  refExample: "Beispiel: {name}",
  drillWhichEntry: "Welches ist es: {fact}?",
  drillRight: "✓ Richtig.",
  drillWrong: "✗ Nicht ganz — es ist {answer}.",
  drillNext: "Nächste Karte →",
  drillStart: "Übung starten →",
  drillStartBody: "Wähle oben eine Auswahl und leg los. Gruppen, Reaktionen, Konzepte und Moleküle mit ihren wichtigsten Tatsachen in beide Richtungen, dazu Strukturen zum Wiedererkennen, vier Optionen pro Karte — und zu jeder Antwort die Eselsbrücke.",
  drillFoot:
    "Was du verfehlst, wandert in den Wiederholungsstapel und kommt nach Spaced-Repetition-Plan zurück — wie eine verfehlte Quizfrage.",
  colName: "Name",
  colEsel: "Eselsbrücke",
  footer: "Carbon Academy — ein interaktiver Weg von den vier Bindungen des Kohlenstoffs bis zu den Molekülen des Lebens, mit Strukturen, die eine Molekül-Engine zeichnet und deren Atome sie zählt, statt einem Bild zu trauen, mit Messwerten, die als Messwerte ausgewiesen sind, und benannten Vereinfachungen. Küchenversuche verwenden nur lebensmittelechte Materialien. Anleitungen zur Herstellung gefährlicher Stoffe gibt es im ganzen Kurs nicht.",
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

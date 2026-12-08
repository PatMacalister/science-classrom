import type { LessonContentDe } from "../localize";

export const unit6De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  drafting: {
    Theory: () => (
      <>
        <h2>Die Arithmetik eines Romans</h2>
        <p>
          Ein Roman mit 80.000 Wörtern klingt gewaltig. Zerlegt ist er es nicht: Bei 1.000 Wörtern pro
          Sitzung — etwa vier gedruckte Seiten, für die meisten ein bis zwei Stunden — sind es 80
          Schreibtage. Fünf Sitzungen pro Woche ergeben 16 Wochen. Selbst bei 500 Wörtern am Tag dauert
          ein vollständiger Entwurf deutlich weniger als ein Jahr. Der Entwurf entsteht durch die
          Zahl der Sitzungen, nicht durch ihre Brillanz.
        </p>
        <div className="formula">
          Schreibtage = Zielwörter ÷ Wörter pro Sitzung · Wochen = Schreibtage ÷ Sitzungen pro Woche
          <span className="note">z. B. 80.000 ÷ 1.000 = 80 Tage; 80 ÷ 5 = 16 Wochen</span>
        </div>

        <h2>Ein Ziel, das du einhältst</h2>
        <ul>
          <li><strong>Klein und regelmäßig schlägt groß und selten.</strong> Ein Ziel, das du an fünf Tagen pro Woche erreichst, überholt eines, das du alle zwei Wochen einmal schaffst. Viele beginnen mit 300–500 Wörtern und lassen es wachsen.</li>
          <li><strong>Plane die Ausfälle ein.</strong> Krankheit, Familie, Arbeit: Du wirst Tage verpassen. Bau sie in den Plan ein, dann ist ein verpasster Tag ein Plan, der funktioniert, kein Plan, der scheitert.</li>
          <li><strong>Miss Ergebnisse, nicht Zeit.</strong> „Zwei Stunden am Schreibtisch“ können zwei Stunden Recherche und E-Mail sein. Fertige Wörter oder Szenen sind ehrlich.</li>
          <li><strong>Schütze das Zeitfenster.</strong> Gleiche Zeit, gleicher Ort, Handy woanders. Gewohnheit leistet, was Willenskraft nicht monatelang durchhält.</li>
        </ul>

        <h2>Schwung und der unordentliche Entwurf</h2>
        <p>
          Die einzige Aufgabe eines ersten Entwurfs ist, zu <strong>existieren</strong>. Kapitel eins
          wieder und wieder zu überarbeiten, bevor Kapitel zwei existiert, ist der häufigste Grund,
          warum erste Romane sterben. Wenn du ein Problem in früheren Kapiteln bemerkst, schreib eine
          Notiz („Schwester älter machen; Schlüssel in Kap. 3 platzieren“) und mach weiter,{" "}
          <em>als wäre es schon behoben</em>. Wenn du ein Detail nicht weißt, setz eine Markierung wie
          [NAME] oder [PRÜFEN] und schreib weiter.
        </p>
        <p>
          Hör jede Sitzung mitten in etwas auf, von dem du weißt, wie es weitergeht — eine halb
          geschriebene Szene, die nächste Zeile im Kopf. Morgen fällt der Anfang dann leichter. Ernest
          Hemingway gab eine Version dieses Rats; viele Schreibende schwören darauf.
        </p>
        <div className="callout note">
          <span className="co-title">Fertigwerden ist eine Fähigkeit</span>
          <p>
            Das letzte Viertel eines Entwurfs ist oft das schwerste: Das Ende ist unklar, und die
            frühen Kapitel sehen schon falsch aus. Schreib trotzdem durch. Ein fertiger, fehlerhafter
            Entwurf lässt sich überarbeiten; ein perfekter halber nicht. Die meisten veröffentlichten
            Romanautorinnen werden dir sagen, dass ihre ersten Entwürfe schlecht sind — der Unterschied
            ist, dass sie sie fertig schreiben.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der Schreibkalender",
      intro: (
        <>
          <p>Eine Ziellänge, eine tägliche Wortzahl, die Tage, an denen du schreibst, und die Tage, die das Leben dir nimmt. Der Kalender füllt sich Tag für Tag; die Kurve zeigt, wann der Entwurf fertig ist.</p>
          <ul>
            <li>Bleib bei 1.000 Wörtern pro Sitzung und fünf Tagen pro Woche, und setz die verpassten Tage auf null. Wann bist du fertig?</li>
            <li>Geh jetzt auf 500 Wörter pro Sitzung, schreib aber sieben Tage die Woche. Was wird zuerst fertig?</li>
            <li>Füg vier verpasste Tage pro Monat hinzu. Wie viel kostet das echte Leben — und ändert es, ob du innerhalb eines Jahres fertig wirst?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Du schreibst 1.000 Wörter pro Sitzung. Wie viele Schreibsitzungen braucht ein Entwurf mit 80.000 Wörtern?",
        answer: 80,
        unit: "Tage",
        hint: "Ziel ÷ Wörter pro Sitzung.",
        explain: "80.000 ÷ 1.000 = 80 Schreibtage.",
      },
      {
        prompt: "Diese 80 Sitzungen finden an fünf Tagen pro Woche statt. Wie viele Wochen sind das?",
        answer: 16,
        unit: "Wochen",
        hint: "Schreibtage ÷ Sitzungen pro Woche.",
        explain: "80 ÷ 5 = 16 Wochen — etwa vier Monate.",
      },
      {
        prompt: "Du willst einen Entwurf mit 90.000 Wörtern in 120 Schreibtagen. Wie viele Wörter pro Sitzung brauchst du?",
        answer: 750,
        unit: "Wörter",
        hint: "Ziel ÷ Zahl der Sitzungen.",
        explain: "90.000 ÷ 120 = 750 Wörter pro Sitzung — etwa drei Seiten.",
      },
    ],
    quiz: [
      {
        q: "Bei 1.000 Wörtern pro Sitzung und fünf Sitzungen pro Woche — wie lange dauert ein Entwurf mit 80.000 Wörtern?",
        choices: [
          "Etwa 16 Wochen",
          "Etwa 80 Wochen",
          "Etwa 5 Wochen",
          "Etwa 2 Jahre",
        ],
        answer: 0,
        explain:
          "80.000 ÷ 1.000 = 80 Sitzungen; 80 ÷ 5 = 16 Wochen.",
      },
      {
        q: "Mit welchem Ziel wird ein Entwurf am wahrscheinlichsten fertig?",
        choices: [
          "5.000 Wörter an jedem zweiten Wochenende",
          "Schreiben, wann immer die Inspiration kommt",
          "Ein bescheidenes Ziel, das an den meisten Tagen der Woche erreicht wird",
          "Zehn Stunden am Schreibtisch in den Ferien",
        ],
        answer: 2,
        explain:
          "Klein und regelmäßig schlägt groß und selten: Der Entwurf entsteht durch die Zahl der Sitzungen.",
      },
      {
        q: "Beim Schreiben von Kapitel zwölf bemerkst du ein Problem in Kapitel zwei. Was empfiehlt diese Lektion?",
        choices: [
          "Zurückgehen und Kapitel zwei reparieren, bevor du weiterschreibst",
          "Den Roman neu anfangen",
          "Kapitel zwei löschen",
          "Eine Notiz schreiben und weitermachen, als wäre es schon behoben",
        ],
        answer: 3,
        explain:
          "Frühe Kapitel zu überarbeiten, bevor der Entwurf existiert, ist der häufigste Grund, warum erste Romane sterben. Notieren und weiter.",
      },
      {
        q: "Warum eine Sitzung mitten in etwas beenden, von dem du weißt, wie es weitergeht?",
        choices: [
          "Es macht die Kapitel kürzer",
          "Der Einstieg in die nächste Sitzung fällt leichter",
          "Es zählt als verpasster Tag",
          "Lektorinnen mögen es lieber",
        ],
        answer: 1,
        explain:
          "Du setzt dich morgen hin und kennst die nächste Zeile schon — der schwerste Teil einer Sitzung, das Anfangen, ist erledigt.",
      },
      {
        q: "Was ist laut dieser Lektion die einzige Aufgabe eines ersten Entwurfs?",
        choices: [
          "Bereit für eine Agentur zu sein",
          "Im ersten Kapitel perfekt zu sein",
          "Zu existieren — fertig, auch wenn fehlerhaft",
          "Kürzer zu sein als das fertige Buch",
        ],
        answer: 2,
        explain:
          "Ein fertiger, fehlerhafter Entwurf lässt sich überarbeiten; ein perfekter halber nicht.",
      },
    ],
  },

  /* ================================================================ */
  revision: {
    Theory: () => (
      <>
        <h2>Neu sehen</h2>
        <p>
          Das englische Wort sagt es: „re-vision“ heißt <em>neu sehen</em>. Bevor du etwas änderst,
          lass den Entwurf ruhen — Wochen, wenn du kannst —, damit du ihn eher wie eine Fremde liest.
          Lies ihn dann in möglichst wenigen Sitzungen durch, mach Notizen, aber repariere nichts. Du
          suchst die Form, nicht die Kommas.
        </p>

        <h2>Die drei Durchgänge, der Reihe nach</h2>
        <ol>
          <li>
            <strong>Struktur</strong> — die großen Fragen. Wird die Prämisse eingelöst? Liegen die
            Wendepunkte, wo sie liegen sollten (die Rückwärts-Gliederung aus Einheit 5 hilft)? Kommt
            jeder Strang nach Hause? Welche Kapitel können weg, welche fehlen, welche stehen an der
            falschen Stelle?
          </li>
          <li>
            <strong>Szene</strong> — jede Szene für sich. Hat sie ein Ziel, einen Konflikt und eine
            Wendung? Beginnt sie spät und endet sie früh? Ist die Perspektive sauber? Ist die
            Exposition dosiert?
          </li>
          <li>
            <strong>Zeile</strong> — die Sätze. Rhythmus, Wortwahl, Wiederholungen, Klischees,
            Redebegleitsätze, Tippfehler.
          </li>
        </ol>
        <p>
          Die Reihenfolge zählt, weil <strong>spätere, gröbere Durchgänge frühere, feinere Arbeit
          wegwerfen</strong>. Ein schön polierter Absatz in einem Kapitel, das der Strukturdurchgang
          streicht, sind verlorene Stunden — schlimmer noch: Polierte Prosa streicht man ungern, also
          behalten Schreibende Kapitel, die gehen müssten. Arbeite vom Großen zum Kleinen, dann
          polierst du nur, was bleibt.
        </p>
        <div className="formula">
          Struktur → Szene → Zeile
          <span className="note">poliere nie einen Satz in einer Szene, die du vielleicht streichst</span>
        </div>

        <h2>Kürzen</h2>
        <p>
          Die meisten ersten Entwürfe sind an den falschen Stellen zu lang. Eine verbreitete Faustregel
          lautet, dass eine zweite Fassung merklich kürzer sein sollte als die erste. Kandidaten fürs
          Streichen: Szenen, in denen sich nichts ändert, eine zweite Szene, die dasselbe zeigt wie die
          erste, Exposition, die die Geschichte schon zeigt, die Aufwärmabsätze am Kapitelanfang und
          die Erklärung nach einem Moment, der schon gesessen hat. Leg eine Datei für Gestrichenes an —
          das Wissen, dass nichts für immer verloren ist, macht das Streichen leichter.
        </p>
        <div className="callout note">
          <span className="co-title">Leser kommen nach der Struktur</span>
          <p>
            Fremde Leser (Testleserinnen, eine Schreibgruppe) sind nach deinem eigenen
            Strukturdurchgang am nützlichsten, wenn das Buch ganz, aber noch nicht poliert ist. Stell
            ihnen konkrete Fragen — wo sie sich gelangweilt haben, was sie verwirrt hat, welche Figur
            ihnen wichtig war — und achte auf die Stellen, an denen mehrere übereinstimmen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Überarbeitungsreihenfolge",
      intro: (
        <>
          <p>Drei Überarbeitungsdurchgänge an einem Entwurf mit vierundzwanzig Kapiteln. Klick einen Durchgang an, um ihn mit seinem Nachbarn zu tauschen; rote Balken zeigen die Stunden, die ein späterer Durchgang wegwirft.</p>
          <ul>
            <li>Beginne mit „zuerst polieren“. Wie viele Stunden gehen verloren, und bei welchem Durchgang?</li>
            <li>Tausche, bis nichts mehr verloren geht. Gibt es mehr als eine Reihenfolge, die funktioniert?</li>
            <li>Erhöhe die Kapitelzahl. Der Verlust wächst — warum zählt das bei einem langen Buch mehr?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum einen Entwurf ruhen lassen, bevor man ihn überarbeitet?",
        choices: [
          "Damit man ihn eher wie eine Fremde liest",
          "Damit die Wortzahl wächst",
          "Weil Überarbeitung erst nach einem Monat erlaubt ist",
          "Damit man den Plot vergisst",
        ],
        answer: 0,
        explain:
          "Abstand macht aus der Schreiberin eine Leserin; Probleme, die unsichtbar waren, werden offensichtlich.",
      },
      {
        q: "In welcher Reihenfolge sollten die Überarbeitungsdurchgänge meist laufen?",
        choices: [
          "Zeile, Szene, Struktur",
          "Szene, Zeile, Struktur",
          "Struktur, Zeile, Szene",
          "Struktur, Szene, Zeile",
        ],
        answer: 3,
        explain:
          "Vom Großen zum Kleinen: erst die Form, dann die Szenen, dann die Sätze — so polierst du nur, was bleibt.",
      },
      {
        q: "Warum ist es Verschwendung, zuerst die Sätze zu polieren?",
        choices: [
          "Polierte Sätze sind zu kurz",
          "Spätere Struktur- und Szenenänderungen werfen polierte Arbeit weg",
          "Leser bemerken gute Sätze nicht",
          "Zeilenarbeit kostet keine Zeit",
        ],
        answer: 1,
        explain:
          "Ein Absatz, der in einem später gestrichenen Kapitel poliert wurde, sind verlorene Stunden — und polierte Prosa verleitet dazu, zu behalten, was gehen sollte.",
      },
      {
        q: "Welches davon ist ein typischer Kandidat fürs Streichen?",
        choices: [
          "Der Höhepunkt",
          "Das auslösende Ereignis",
          "Eine zweite Szene, die dasselbe zeigt wie die erste",
          "Der erste Plot Point",
        ],
        answer: 2,
        explain:
          "Wiederholungen, Szenen ohne Veränderung, Aufwärmabsätze und Erklärungen nach einem Moment, der schon gesessen hat, sind die üblichen Streichungen.",
      },
      {
        q: "Wann sind Testleser meist am nützlichsten?",
        choices: [
          "Bevor das erste Kapitel geschrieben ist",
          "Nach deinem eigenen Strukturdurchgang, vor dem Polieren",
          "Erst nach der Veröffentlichung",
          "Nur für das letzte Korrekturlesen",
        ],
        answer: 1,
        explain:
          "Das Buch ist ganz, also können sie seine Form beurteilen — und du hast noch keine Polierstunden in Teile gesteckt, die sich ändern könnten.",
      },
    ],
  },

  /* ================================================================ */
  "start-your-novel": {
    Theory: () => (
      <>
        <h2>Was dieses Abschlussprojekt ist</h2>
        <p>
          Niemand schreibt in einem Kurs einen Roman zu Ende. Was ein Kurs leisten kann: einen Roman
          richtig <strong>anfangen</strong> — mit den Grundlagen, die das Fertigwerden wahrscheinlich
          machen. Dieses Abschlussprojekt verlangt sechs Dinge, jedes gestützt auf eine Lektion dieses
          Zweigs. Zusammen sind sie das, was sich viele Schreibende gewünscht hätten, bevor ihr erster
          Versuch in Kapitel drei stecken blieb.
        </p>

        <h2>Die sechs Bausteine</h2>
        <ul>
          <li>
            <strong>Die Prämisse</strong> (Einheit 4): ein Satz, Hauptfigur, Wunsch, Hindernis,
            Einsatz. Wenn du ihn nicht schreiben kannst, bist du noch nicht bereit zu gliedern; spiel
            weiter mit der Idee.
          </li>
          <li>
            <strong>Eine einseitige Gliederung</strong> (Einheit 5): ein Absatz pro Akt und eine Zeile
            für jeden der fünf Wendepunkte. Mit Bleistift. Entdeckerinnen: nur die fünf Wendepunkte,
            dazu die beste Vermutung über das Ende.
          </li>
          <li>
            <strong>Ein Figurenblatt</strong> (Einheit 4): für die Hauptfigur und drei bis fünf
            Nebenfiguren — Name, Wunsch, wovor sie Angst haben, wie sie der Hauptfigur helfen oder sie
            behindern. Vermerke, welchen Nebenstrang jede trägt.
          </li>
          <li>
            <strong>Ein erstes Kapitel mit etwa 2.000 Wörtern</strong> (Einheiten 3–5): Beginne nah am
            Ärger; eine konkrete Figur, ein Problem, jetzt. Prüfe deine erste Seite mit der Anzeige
            unten.
          </li>
          <li>
            <strong>Ein 30-Tage-Schreibplan</strong> (Einheit 6): ein Tagesziel, die Tage, an denen du
            schreibst, das Zeitfenster, das du schützt, und die Ausfälle, mit denen du rechnest. Nutze
            den Schreibkalender aus der Lektion über das Entwerfen.
          </li>
          <li>
            <strong>Die Reaktion einer Leserin</strong>: Gib das erste Kapitel einer Person und stell
            zwei konkrete Fragen — „Wo wolltest du weiterlesen?“ und „Wo hast du das Interesse
            verloren?“ Notiere die Antworten; streite nicht mit ihnen.
          </li>
        </ul>

        <h2>Die erste Seite</h2>
        <p>
          Die erste Seite eines Romans hat eine Aufgabe: den Leser zur zweiten blättern zu lassen. Die
          klassischen schwachen Anfänge sind bekannt — das Wetter, der Wecker, ein Absatz
          Vorgeschichte —, nicht weil sie verboten wären, sondern weil sie den Moment hinauszögern, in
          dem die Geschichte beginnt. Die starken Zutaten sind ebenso bekannt: eine{" "}
          <strong>konkrete Figur</strong>, ein <strong>Problem, jetzt</strong>, und{" "}
          <strong>etwas Ungewöhnliches</strong>, das eine Frage aufwirft. Viele erste Entwürfe finden
          ihre echte erste Zeile ein, zwei Seiten weiter hinten; oft besteht die Lösung einfach darin,
          das Aufwärmen zu löschen.
        </p>
        <div className="callout note">
          <span className="co-title">Nach den dreißig Tagen</span>
          <p>
            Mach im selben Tempo weiter, und der Schreibkalender sagt dir ungefähr, wann du fertig
            bist. Lies dann die Lektion über das Überarbeiten noch einmal. Und was auch immer in der
            Mitte passiert — sie wird durchhängen; jede Mitte tut das —, schreib zu Ende.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Erste-Seite-Anzeige",
      intro: (
        <>
          <p>Sechs mögliche Sätze für den Anfang eines Romans — drei klassische Aufwärmer und drei starke Zutaten. Schalte sie ein und aus und sieh zu, wie fünf simulierte Leser entscheiden, ob sie umblättern.</p>
          <ul>
            <li>Die Seite beginnt mit allen drei Aufwärmern. Wie viele Leser bleiben?</li>
            <li>Füg die starken Zeilen eine nach der anderen hinzu und streich dann die Aufwärmer. Welche einzelne Änderung hilft am meisten?</li>
            <li>Sieh dir jetzt deine eigene erste Seite genauso an: Welcher ihrer Sätze ist die echte erste Zeile?</li>
          </ul>
        </>
      ),
    },
    checklist: [
      { id: "premise", text: "Schreib die Prämisse deines Romans in einem Satz: Hauptfigur, Wunsch, Hindernis und Einsatz." },
      { id: "outline", text: "Schreib eine einseitige Gliederung: ein Absatz pro Akt und eine Zeile für jeden der fünf Wendepunkte." },
      { id: "cast", text: "Leg ein Figurenblatt für die Hauptfigur und drei bis fünf Nebenfiguren an: Name, Wunsch, Angst und wie jede hilft oder behindert." },
      { id: "chapter-one", text: "Schreib ein erstes Kapitel mit etwa 2.000 Wörtern, das nah am Ärger beginnt." },
      { id: "plan", text: "Schreib einen 30-Tage-Schreibplan: Tagesziel, Schreibtage, geschütztes Zeitfenster und erwartete Ausfalltage." },
      { id: "reader", text: "Gib das erste Kapitel einer Leserin, frag, wo sie weiterlesen wollte und wo sie das Interesse verlor, und notiere die Antworten." },
    ],
  },
};

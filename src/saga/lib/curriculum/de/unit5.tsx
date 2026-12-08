import type { LessonContentDe } from "../localize";

export const unit5De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  outlining: {
    Theory: () => (
      <>
        <h2>Planer und Entdecker</h2>
        <p>
          Schreibende sortieren sich grob in zwei Lager. <strong>Planer</strong> (englisch
          „plotters“) entwerfen vor dem Schreiben eine Gliederung: Kapitellisten, Karteikarten,
          Tabellen. <strong>Entdeckerinnen</strong> (englisch „pantsers“, nach „seat of the pants“, aus
          dem Bauch heraus) beginnen mit einer Figur und einer Lage und finden den Plot beim Schreiben.
          Aus beiden Lagern kommen großartige Bücher, und die meisten sitzen irgendwo dazwischen.
        </p>
        <p>
          Jedes Lager hat sein typisches Scheitern. Planer gliedern eine Geschichte manchmal so eng,
          dass sich der Entwurf wie Formularausfüllen anfühlt und die Figuren niemanden mehr
          überraschen. Entdeckerinnen schreiben manchmal achtzigtausend Wörter, die mäandern, und
          stehen dann vor einer Überarbeitung, die einem zweiten Roman gleichkommt. Der praktische
          Mittelweg: Kenne deine <strong>Prämisse</strong>, dein <strong>Ende</strong> (oder eine
          Vermutung davon) und eine Handvoll <strong>großer Wendungen</strong> — und entdecke alles
          dazwischen.
        </p>

        <h2>Beat Sheets</h2>
        <p>
          Ein <strong>Beat Sheet</strong> (Wendepunktliste) zählt die wichtigsten Wendepunkte einer
          Geschichte auf und sagt, wo sie üblicherweise liegen — als Prozentanteil des Ganzen.
          Verschiedene Lehrer benennen und zählen sie unterschiedlich, aber fast alle einigen sich auf
          einen Kern, der aus der Drei-Akt-Struktur wächst:
        </p>
        <ul>
          <li><strong>Auslösendes Ereignis</strong> — um 10 %. Etwas stört die gewohnte Welt.</li>
          <li><strong>Erster Plot Point</strong> — um 25 %. Die Hauptfigur legt sich fest; es gibt kein Zurück. Akt II beginnt.</li>
          <li><strong>Mittelpunkt</strong> — um 50 %. Eine Enthüllung oder Umkehr verändert das Spiel; oft wechselt der Held vom Reagieren zum Handeln.</li>
          <li><strong>Zweiter Plot Point</strong> — um 75 %. Der dunkelste Moment oder ein letztes Puzzlestück leitet das Finale ein. Akt III beginnt.</li>
          <li><strong>Höhepunkt</strong> — um 90 %. Über den Wunsch wird entschieden, so oder so.</li>
        </ul>
        <div className="formula">
          Position in Wörtern = Prozentsatz × Manuskriptlänge
          <span className="note">Seite ≈ Wortposition ÷ 250 · z. B. liegt die Mitte von 80.000 Wörtern bei etwa Wort 40.000, Seite 160</span>
        </div>
        <p>
          Nimm die Prozentsätze als <strong>Diagnose</strong>, nicht als Schablone. Kommt dein erster
          Plot Point erst bei 40 %, ist der Anfang wahrscheinlich langsam; kommt der Höhepunkt bei
          70 %, ist das Ende wahrscheinlich lang. Viele gute Bücher brechen das Muster mit Absicht —
          aber ihre Autoren wissen, dass sie es brechen.
        </p>

        <h2>Wie viel Gliederung?</h2>
        <p>
          Eine brauchbare Gliederung für einen ersten Roman passt auf <strong>eine Seite</strong>: der
          Prämissensatz, ein Absatz pro Akt und eine Zeile für jeden der fünf Wendepunkte. Manche
          erweitern sie danach auf eine Zeile pro Kapitel. Schreib sie mit Bleistift: Der Entwurf wird
          dir Dinge beibringen, die die Gliederung nicht wusste, und eine Gliederung, die sich nicht
          ändern darf, ist ein Käfig, keine Landkarte.
        </p>
        <div className="callout note">
          <span className="co-title">Die Rückwärts-Gliederung</span>
          <p>
            Entdeckerinnen können <em>nach</em> dem Entwurf gliedern: eine Zeile pro Kapitel, was
            geschieht und was sich ändert. Die Rückwärts-Gliederung zeigt auf einen Blick Kapitel, in
            denen sich nichts ändert, Stränge, die verschwinden, und Wendepunkte zur falschen Zeit —
            das Rohmaterial der Überarbeitung.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der Wendepunkt-Planer",
      intro: (
        <>
          <p>Fünf Wendepunkte auf einem Manuskript von achtzigtausend Wörtern, durcheinander. Zieh jeden an seinen Platz und lies seine Position in Wörtern und Seiten ab.</p>
          <ul>
            <li>Schieb den ersten Plot Point in sein Fenster. Auf welcher Seite beginnt in einem Roman mit 80.000 Wörtern Akt II?</li>
            <li>Stell die Manuskriptlänge auf 120.000 Wörter. Die Prozente bleiben — was passiert mit den Seiten?</li>
            <li>Leg den zweiten Plot Point vor die Mitte und lies das Urteil.</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Dein Roman soll 80.000 Wörter haben. Bei etwa welchem Wort sollte der Mittelpunkt liegen?",
        answer: 40000,
        unit: "Wörter",
        hint: "Der Mittelpunkt liegt bei etwa 50 % des Manuskripts.",
        explain: "50 % von 80.000 = 40.000 Wörter.",
      },
      {
        prompt: "Ein Thriller mit 90.000 Wörtern. Bei etwa welchem Wort sollte der erste Plot Point liegen?",
        answer: 22500,
        unit: "Wörter",
        hint: "Der erste Plot Point liegt bei etwa 25 %.",
        explain: "25 % von 90.000 = 22.500 Wörter.",
      },
      {
        prompt: "Dein auslösendes Ereignis geschieht bei Wort 20.000. Auf welcher Seite ist das bei 250 Wörtern pro Seite?",
        answer: 80,
        unit: "Seiten",
        hint: "Teile die Wortposition durch die Wörter pro Seite.",
        explain: "20.000 ÷ 250 = Seite 80 — ein Viertel in ein Buch mit 80.000 Wörtern hinein, spät für ein auslösendes Ereignis.",
      },
    ],
    quiz: [
      {
        q: "Was ist eine Entdeckerin unter den Schreibenden?",
        choices: [
          "Jemand, der vor dem Schreiben Fakten recherchiert",
          "Jemand, der den Plot beim Schreiben findet, statt vorher zu gliedern",
          "Jemand, der nur Krimis schreibt",
          "Jemand, der jedes Kapitel überarbeitet, bevor es weitergeht",
        ],
        answer: 1,
        explain:
          "Entdeckerinnen beginnen mit einer Figur und einer Lage und finden die Geschichte beim Schreiben. Planer gliedern zuerst.",
      },
      {
        q: "Bei etwa welchem Prozentsatz des Manuskripts liegt der erste Plot Point meist?",
        choices: [
          "Bei etwa 5 %",
          "Bei etwa 50 %",
          "Bei etwa 90 %",
          "Bei etwa 25 %",
        ],
        answer: 3,
        explain:
          "Der erste Plot Point beendet Akt I nach etwa einem Viertel: Die Heldin legt sich fest, und es gibt kein Zurück.",
      },
      {
        q: "Was geschieht typischerweise am Mittelpunkt?",
        choices: [
          "Eine Enthüllung oder Umkehr verändert das Spiel, oft wechselt der Held vom Reagieren zum Handeln",
          "Die Geschichte endet",
          "Die gewohnte Welt wird vorgestellt",
          "Eine neue Hauptfigur übernimmt",
        ],
        answer: 0,
        explain:
          "Die Wende in der Mitte verhindert, dass sich der lange Mittelteil wiederholt.",
      },
      {
        q: "Dein erster Plot Point liegt bei 40 %. Was legt das Beat Sheet nahe?",
        choices: [
          "Der Höhepunkt kommt zu früh",
          "Nichts — Prozente spielen keine Rolle",
          "Der Anfang ist wahrscheinlich langsam",
          "Das Buch ist zu kurz",
        ],
        answer: 2,
        explain:
          "Als Diagnose gelesen, deutet ein später erster Plot Point auf eine lange Exposition, bevor die eigentliche Frage der Geschichte kommt.",
      },
      {
        q: "Was ist eine Rückwärts-Gliederung?",
        choices: [
          "Eine Gliederung, die vom Ende her geschrieben wird",
          "Eine Gliederung nach dem Entwurf, eine Zeile pro Kapitel, um seine Form zu sehen",
          "Eine Zusammenfassung für den Buchrücken",
          "Eine Gliederung des Plans des Antagonisten",
        ],
        answer: 1,
        explain:
          "Eine Zeile pro fertigem Kapitel — was geschieht, was sich ändert — zeigt tote Kapitel, verschwundene Stränge und schlecht getimte Wendepunkte.",
      },
    ],
  },

  /* ================================================================ */
  "scene-and-sequel": {
    Theory: () => (
      <>
        <h2>Zwei Einheiten der Bewegung</h2>
        <p>
          Ein Muster, das Schreiblehrer Mitte des zwanzigsten Jahrhunderts bekannt gemacht haben,
          beschreibt die meiste Unterhaltungsliteratur als Wechsel zweier Einheiten (im Englischen
          „scene“ und „sequel“):
        </p>
        <ul>
          <li>
            <strong>Szene</strong> — Handlung in erzählter Zeit: <strong>Ziel</strong> (die
            Perspektivfigur will etwas Bestimmtes, jetzt), <strong>Konflikt</strong> (etwas stellt
            sich dagegen), <strong>Desaster</strong> (die Szene endet schlechter, als sie begann — das
            Ziel ist blockiert, zu einem schrecklichen Preis erreicht, oder ein neues Problem taucht
            auf).
          </li>
          <li>
            <strong>Nachszene</strong> — die Folgen: <strong>Reaktion</strong> (die Figur spürt den
            Schlag), <strong>Dilemma</strong> (sie wägt schlechte Möglichkeiten ab),{" "}
            <strong>Entscheidung</strong> (sie wählt eine). Die Entscheidung wird zum Ziel der nächsten
            Szene.
          </li>
        </ul>
        <div className="formula">
          Ziel → Konflikt → Desaster → Reaktion → Dilemma → Entscheidung → (neues) Ziel → …
          <span className="note">das „aber“ und „deshalb“ aus Einheit 0, im Maßstab eines Kapitels</span>
        </div>

        <h2>Warum Desaster?</h2>
        <p>
          Eine Szene, die damit endet, dass die Figur einfach bekommt, was sie wollte, beantwortet die
          Frage des Lesers und löst die Spannung; er kann das Buch weglegen. Eine Szene, die mit „nein“
          endet, mit „ja, aber“ oder mit „nein, und obendrein“, wirft eine neue Frage auf. Glatte Siege
          gehören ans Ende des Buchs — oder gelegentlich als kurze Atempause vor einem größeren
          Verlust.
        </p>

        <h2>Warum Nachszenen?</h2>
        <p>
          Ohne Nachszenen wird ein Roman zur Aneinanderreihung von Action ohne Raum zum Fühlen — Leser
          stumpfen ab, und die Figuren scheinen zu handeln, ohne nachzudenken. In Nachszenen binden
          sich Leser an eine Figur: Sie sehen den Schmerz, das Abwägen, die Wahl. Aber eine Nachszene
          ohne vorheriges Desaster hat nichts, worauf sie reagieren könnte, und zwei Nachszenen
          hintereinander sind Grübeln. Nachszenen können ein Absatz sein oder ein Kapitel; in schnellen
          Genres schrumpfen sie, in literarischer Prosa wachsen sie.
        </p>
        <div className="callout note">
          <span className="co-title">Ein Kapitel prüfen</span>
          <p>
            Frag bei jeder Szene im Entwurf: <em>Was will die Perspektivfigur in dieser Szene? Was hält
            sie auf? Inwiefern ist das Ende schlechter als der Anfang?</em> Eine Szene ohne Antwort auf
            die erste Frage ist meist eine, in der „einfach Dinge passieren“ — der häufigste Grund,
            warum ein Kapitel langsam wirkt, obwohl viel los ist.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Szenenkette",
      intro: (
        <>
          <p>Sechs Karten in einer Kette, jede eine Szene oder Nachszene. Klick eine Karte an, um sie zu ändern, und folge der Schwungkurve darunter, Glied für Glied.</p>
          <ul>
            <li>Die Ausgangskette bleibt stecken. Lies die Notiz unter jeder Karte und repariere sie Glied für Glied.</li>
            <li>Probier „nur Action“. Warum sinkt der Schwung nach dem dritten Desaster in Folge?</li>
            <li>Bau die Wechselkette selbst und setz dann einen glatten Sieg in die Mitte. Was passiert mit der Kurve?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Aus welchen drei Teilen besteht eine Szene im Szene-Nachszene-Modell?",
        choices: [
          "Reaktion, Dilemma, Entscheidung",
          "Anfang, Mitte, Ende",
          "Schauplatz, Figur, Dialog",
          "Ziel, Konflikt, Desaster",
        ],
        answer: 3,
        explain:
          "Die Perspektivfigur will jetzt etwas, etwas stellt sich dagegen, und die Szene endet schlechter, als sie begann.",
      },
      {
        q: "Warum sollten die meisten Szenen mit einer Art Desaster enden statt mit einem glatten Sieg?",
        choices: [
          "Ein glatter Sieg beantwortet die Frage des Lesers und löst die Spannung",
          "Leser mögen keine glücklichen Figuren",
          "Desaster lassen sich leichter schreiben",
          "Verlage verlangen es",
        ],
        answer: 0,
        explain:
          "„Nein“ oder „ja, aber“ wirft eine neue Frage auf, die den Leser in die nächste Szene zieht.",
      },
      {
        q: "Was wird aus der Entscheidung am Ende einer Nachszene?",
        choices: [
          "Der Höhepunkt des Romans",
          "Das Ziel der nächsten Szene",
          "Das Thema des Buchs",
          "Der Titel des Kapitels",
        ],
        answer: 1,
        explain:
          "Die Kette schließt sich: Was die Figur wählt, verfolgt sie in der nächsten Szene.",
      },
      {
        q: "Ein Entwurf reiht Actionszene an Actionszene, ohne Pausen. Was ist die wahrscheinliche Wirkung?",
        choices: [
          "Immer weiter steigende Spannung",
          "Das Buch wird kürzer",
          "Die Leser stumpfen ab, und die Figuren scheinen zu handeln, ohne nachzudenken",
          "Die Perspektive wird unklar",
        ],
        answer: 2,
        explain:
          "Nachszenen geben Lesern Raum, die Schläge zu fühlen und der Figur beim Entscheiden zuzusehen — dort binden sie sich an sie.",
      },
      {
        q: "Ein Kapitel ist voller Ereignisse, wirkt aber langsam. Welche Frage findet das Problem am häufigsten?",
        choices: [
          "Ist das Kapitel lang genug?",
          "Was will die Perspektivfigur in dieser Szene?",
          "Gibt es genug Beschreibung?",
          "Steht das Kapitel im richtigen Tempus?",
        ],
        answer: 1,
        explain:
          "Ohne Szenenziel passieren der Figur einfach Dinge; es gibt nichts, wogegen sich der Konflikt richten könnte.",
      },
    ],
  },

  /* ================================================================ */
  "the-middle": {
    Theory: () => (
      <>
        <h2>Warum Mittelteile durchhängen</h2>
        <p>
          Anfänge haben Neuheit, Enden haben Einlösung; der Mittelteil bekommt beides nicht geschenkt.
          Ein durchhängender Mittelteil hat fast immer eine von drei Ursachen: Die Hauptfigur{" "}
          <strong>wartet</strong>, statt es zu versuchen, die Versuche <strong>wiederholen</strong> sich
          auf derselben Stufe, oder nichts <strong>verändert das Spiel</strong> zwischen erstem und
          zweitem Plot Point.
        </p>

        <h2>Versuch-und-Scheitern-Zyklen</h2>
        <p>
          Der Motor eines Mittelteils ist eine Folge von <strong>Versuch-und-Scheitern-Zyklen</strong>:
          Die Hauptfigur versucht zu bekommen, was sie will, scheitert (oder hat Erfolg auf eine Weise,
          die alles schlimmer macht), lernt etwas und versucht es erneut, anders und kühner. Jeder
          Zyklus besteht aus einer oder mehreren Szene-Nachszene-Ketten. Die entscheidende Regel ist
          die <strong>Eskalation</strong>: Jeder Versuch sollte mehr kosten als der vorige — mehr Geld,
          mehr Risiko, mehr Beziehungen, mehr vom Selbstbild der Figur. Eine Leiter, deren Sprossen auf
          einer Höhe bleiben, ist ein Laufband.
        </p>
        <div className="formula">
          Kosten(Versuch n+1) &gt; Kosten(Versuch n)
          <span className="note">und jedes Scheitern sollte der Figur etwas beibringen, das den nächsten Versuch prägt</span>
        </div>
        <p>
          Scheitern gibt es in nützlichen Spielarten: <strong>„nein“</strong> (der Versuch misslingt
          einfach), <strong>„ja, aber“</strong> (er gelingt, zu einem Preis) und{" "}
          <strong>„nein, und obendrein“</strong> (er misslingt und schafft ein neues Problem). Wer sie
          abwechselt, verhindert, dass die Zyklen mechanisch wirken.
        </p>

        <h2>Die Wende in der Mitte</h2>
        <p>
          Auf halber Strecke sollte sich die Art des Kampfes ändern. Gängige Wenden in der Mitte: eine{" "}
          <strong>Enthüllung</strong> (die Hauptfigur erfährt, was wirklich vor sich geht), eine{" "}
          <strong>Umkehr</strong> (ein falscher Sieg oder eine falsche Niederlage), eine{" "}
          <strong>Festlegung</strong> (die Heldin hört auf zu reagieren und fängt an zu handeln —
          beschließt, in die Offensive zu gehen). Nach der Mitte zielen die Versuche anders, und dieses
          neue Ziel trägt die zweite Hälfte des Mittelteils bis zum zweiten Plot Point.
        </p>
        <div className="callout note">
          <span className="co-title">Pinch Points</span>
          <p>
            Manche Beat Sheets fügen zwei <em>Pinch Points</em> (Druckpunkte) hinzu, um 37 % und
            62 %: Momente, die den Leser an die Stärke des Gegenspielers erinnern. Sie helfen, wenn die
            Gegenseite zu lange nicht auf der Bühne war — eine weitere Art, keinen Strang zu lange
            ruhen zu lassen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Eskalationsleiter",
      intro: (
        <>
          <p>Eine Buchhändlerin versucht fünfmal, ihren Laden zu retten. Zieh jeden Balken auf das, was sie der Versuch kostet; die Leiter markiert jede Sprosse, die nicht steigt.</p>
          <ul>
            <li>Der zweite und der vierte Versuch eskalieren nicht. Heb sie an, sodass jeder mehr kostet als der vorige.</li>
            <li>Schalte die Wende in der Mitte ein. Wie ändert sich der dritte Versuch — und warum macht das den vierten erst möglich?</li>
            <li>Zeig die eskalierende Mitte und senk dann die letzte Sprosse. Warum wirkt der Höhepunkt jetzt kleiner als der Mittelteil?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Welche dieser Ursachen lässt einen Mittelteil oft durchhängen?",
        choices: [
          "Zu viele Kapitel in Akt I",
          "Ein Ich-Erzähler",
          "Die Hauptfigur wartet, statt es zu versuchen",
          "Ein auslösendes Ereignis bei 10 %",
        ],
        answer: 2,
        explain:
          "Eine wartende Heldin erzeugt einen wartenden Leser. Der Mittelteil lebt von Versuchen.",
      },
      {
        q: "Was ist die entscheidende Regel der Versuch-und-Scheitern-Zyklen?",
        choices: [
          "Jeder Versuch sollte mehr kosten als der vorige",
          "Jeder Versuch sollte gleich sein, um ein Muster aufzubauen",
          "Der Held sollte beim zweiten Versuch Erfolg haben",
          "Versuche sollten gerafft erzählt werden",
        ],
        answer: 0,
        explain:
          "Eskalation: mehr Risiko, mehr Verlust, mehr vom eigenen Selbst. Gleich hohe Sprossen ergeben ein Laufband.",
      },
      {
        q: "Der Plan der Heldin geht auf — kostet sie aber das Vertrauen ihrer Schwester. Welche Art von Scheitern ist das?",
        choices: [
          "„Nein“",
          "„Nein, und obendrein“",
          "Ein glatter Sieg",
          "„Ja, aber“",
        ],
        answer: 3,
        explain:
          "Der Versuch gelingt zu einem Preis — ein klassischer Weg, damit ein Erfolg nicht die ganze Spannung löst.",
      },
      {
        q: "Welche dieser Wendungen ist eine typische Wende in der Mitte?",
        choices: [
          "Die Hauptfigur wird vorgestellt",
          "Der Held hört auf zu reagieren und beschließt, in die Offensive zu gehen",
          "Die Welt der Geschichte wird ausführlich beschrieben",
          "Der Epilog beginnt",
        ],
        answer: 1,
        explain:
          "Enthüllungen, Umkehrungen und Festlegungen ändern die Art des Kampfes und tragen die zweite Hälfte des Mittelteils.",
      },
      {
        q: "Der Antagonist war ein Drittel des Buchs lang nicht zu sehen. Was schlagen manche Beat Sheets vor?",
        choices: [
          "Einen Pinch Point, der den Leser an die Stärke der Gegenseite erinnert",
          "Den Antagonisten streichen",
          "Den Höhepunkt vorziehen",
          "Zur auktorialen Erzählung wechseln",
        ],
        answer: 0,
        explain:
          "Pinch Points um 37 % und 62 % halten die Gegenseite präsent — dieselbe Logik wie: keinen Strang zu lange ruhen lassen.",
      },
    ],
  },

  /* ================================================================ */
  worldbuilding: {
    Theory: () => (
      <>
        <h2>Der Eisberg</h2>
        <p>
          Ernest Hemingway beschrieb seine Methode als Eisberg: Die Würde seiner Bewegung rührt von
          den sieben Achteln unter Wasser. Für das Weltenbauen gilt dasselbe Prinzip:{" "}
          <strong>Wisse weit mehr, als du zeigst</strong>. Die Geschichte der Stadt, die Regeln der
          Magie, wie der Dienstplan im Krankenhaus funktioniert — du brauchst es, um sicher zu
          schreiben; der Leser braucht einen kleinen, gut gewählten Bruchteil davon, in dem Moment, in
          dem es zählt.
        </p>
        <p>
          „Welt“ gibt es nicht nur in der Fantasy. Ein Justizthriller hat die Welt der Gerichte, ein
          Campusroman die Welt der Universität, eine Familiensaga die Welt der ungeschriebenen Regeln
          einer Familie. Jede braucht denselben Umgang.
        </p>

        <h2>Exposition und wie sie schiefgeht</h2>
        <p>
          <strong>Exposition</strong> ist Information, die der Leser braucht, die aber nicht auf der
          Seite geschieht: Hintergrund, Vorgeschichte, wie Dinge funktionieren. Sie geht auf zwei
          klassische Arten schief:
        </p>
        <ul>
          <li><strong>Der Info-Dump</strong> — seitenweise Vorgeschichte vor oder mitten in der Handlung. Die Geschichte bleibt stehen; der Leser soll lernen.</li>
          <li><strong>„Wie du weißt, Bob“</strong> — Figuren erzählen einander Dinge, die beide längst wissen, nur damit der Leser mithören kann. Leser merken es; es klingt, als würde niemand so reden.</li>
        </ul>
        <p>
          Das Gegenteil ist ebenso ein Fehler: so wenig Exposition, dass der Leser sich nicht
          vorstellen kann, wo er ist oder warum irgendetwas zählt. Das Ziel ist eine{" "}
          <strong>Dosis</strong>, kein Verbot.
        </p>

        <h2>Wie man sie einspeist</h2>
        <ul>
          <li><strong>Bedürfnis vor Wissen.</strong> Erkläre etwas, wenn der Leser es wissen will — am besten kurz nachdem er neugierig darauf geworden ist.</li>
          <li><strong>Durch Handlung.</strong> Zeig die Regel in Aktion (sie bezahlt das Brot mit einer Erinnerung), bevor oder statt du sie benennst.</li>
          <li><strong>Durch die Perspektive.</strong> Eine Figur bemerkt, was <em>für sie</em> ungewöhnlich ist; eine Einheimische erklärt nicht ihre eigene Straße. Eine Außenseiterfigur (eine Neue, ein Lehrling) darf legitim fragen.</li>
          <li><strong>Durch Konflikt.</strong> Information, die in einem Streit fällt, trägt Spannung; Information in einem Vortrag trägt keine.</li>
          <li><strong>In kleinen Stücken.</strong> Hier ein Satz, dort ein Nebensatz. Leser setzen Welten mit erstaunlichem Geschick aus Bruchstücken zusammen.</li>
        </ul>
        <div className="formula">
          Regel in Aktion zeigen → Leser staunen lassen → nur erklären, was die nächste Szene braucht
        </div>
        <div className="callout note">
          <span className="co-title">Ein Test für jeden Expositionsabsatz</span>
          <p>
            Frag: <em>Braucht der Leser das, um die nächste Szene zu verstehen?</em> Wenn nicht, kann
            es fast immer warten — und oft hat die Geschichte es längst gezeigt, wenn es gebraucht
            würde.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Expositionsdosis",
      intro: (
        <>
          <p>Eine Stadt, in der Erinnerungen Geld sind. Stell ein, wie viel Weltwissen jede Seite trägt und wie es vermittelt wird, und beobachte Geduld und Orientierung des Lesers über die ersten dreißig Seiten.</p>
          <ul>
            <li>Beginne mit einem schweren Info-Dump. Wann bricht die Geduld ein?</li>
            <li>Senk die Dosis auf null. Der Leser ist geduldig — aber ist er orientiert?</li>
            <li>Wechsle zu „in die Handlung verwoben“ und erhöhe die Dosis. Warum kann verwobene Exposition viel mehr Welt tragen, bevor die Geduld leidet?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was bedeutet das Eisberg-Prinzip für das Weltenbauen?",
        choices: [
          "Nur kalte Schauplätze funktionieren in der Literatur",
          "Die ganze Geschichte der Welt gehört ins erste Kapitel",
          "Weit mehr über die Welt wissen, als man auf der Seite zeigt",
          "Den Schauplatz nie beschreiben",
        ],
        answer: 2,
        explain:
          "Dein Wissen macht das Schreiben sicher; der Leser bekommt einen kleinen, gut gewählten Bruchteil.",
      },
      {
        q: "Zwei Figuren erklären einander, wie die Währung ihrer Stadt funktioniert, obwohl beide ihr ganzes Leben dort verbracht haben. Wie nennt man das?",
        choices: [
          "Erlebte Rede",
          "Vorausdeutung",
          "Eine Nachszene",
          "„Wie du weißt, Bob“-Dialog",
        ],
        answer: 3,
        explain:
          "Figuren erzählen einander, was beide wissen, damit der Leser mithört — Leser bemerken die Künstlichkeit.",
      },
      {
        q: "Wann ist der beste Moment, etwas über die Welt zu erklären?",
        choices: [
          "Wenn der Leser neugierig darauf geworden ist und es für das Folgende braucht",
          "In einem Prolog, bevor die Geschichte beginnt",
          "In einem Anhang",
          "Wann immer es der Autorin einfällt",
        ],
        answer: 0,
        explain:
          "Bedürfnis vor Wissen: Eine Erklärung sitzt, wenn sie eine Frage beantwortet, die der Leser schon stellt.",
      },
      {
        q: "Warum ist eine Außenseiterfigur (eine Neue, ein Lehrling) für Exposition nützlich?",
        choices: [
          "Sie kann auktorial erzählen",
          "Sie darf legitim Fragen stellen, die eine Einheimische nie stellen würde",
          "Sie macht das Buch länger",
          "Sie ist immer die Schurkin",
        ],
        answer: 1,
        explain:
          "Eine Einheimische erklärt nicht ihre eigene Straße; eine Neue hat allen Grund zu fragen.",
      },
      {
        q: "Du streichst fast alle Exposition aus deinem Anfang. Was ist das Risiko?",
        choices: [
          "Keins — weniger ist immer besser",
          "Das Buch wird zu lang",
          "Die Perspektive verrutscht",
          "Leser können sich nicht vorstellen, wo sie sind oder warum etwas zählt",
        ],
        answer: 3,
        explain:
          "Das Ziel ist eine Dosis, kein Verbot. Zu wenig lässt Leser orientierungslos.",
      },
    ],
  },
};

import type { LessonContentDe } from "../localize";

export const unit2De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "normal-distribution": {
    Theory: () => (
      <>
        <h2>Eine Kurve statt Säulen</h2>
        <p>
          Miss etwas viele Male, die Länge eines Tisches oder die Dauer einer Pendelschwingung, und
          das Histogramm der Ergebnisse nimmt meist eine vertraute Form an: ein einzelner Gipfel in
          der Mitte, symmetrisch, nach beiden Seiten rasch dünner werdend. Wächst die Zahl der Werte
          und werden die Klassen schmaler, nähert sich die Treppe der Säulen einer glatten Kurve.
        </p>
        <p>
          Für eine stetige Größe ersetzt eine <strong>Dichtekurve</strong> die Liste der
          Wahrscheinlichkeiten. Die Wahrscheinlichkeit ist nicht mehr die Höhe einer Säule, sondern
          die <strong>Fläche</strong> unter der Kurve über einem Intervall; die Gesamtfläche ist 1.
          Die Wahrscheinlichkeit jedes einzelnen exakten Wertes ist null, und das ist kein
          Widerspruch: Niemand ist genau 170,000… cm groß.
        </p>

        <h2>Die Glockenkurve</h2>
        <p>
          Die wichtigste Dichtekurve ist die <strong>Normalverteilung</strong>. Zwei Zahlen legen sie
          fest: der Mittelwert μ, bei dem der Gipfel sitzt, und die Standardabweichung σ, die die
          Breite bestimmt. Ändert man μ, gleitet die Glocke seitwärts; ändert man σ, wird sie breit
          und flach oder schmal und hoch.
        </p>
        <p>
          Abraham de Moivre fand die Kurve 1733 als Näherung für die Binomialverteilung mit vielen
          Versuchen. Carl Friedrich Gauß beschrieb mit ihr 1809 die Fehler astronomischer Messungen,
          weshalb sie auch Gauß-Verteilung heißt. Warum gerade diese Kurve so oft auftaucht, erklärt
          der Zentrale Grenzwertsatz in der übernächsten Lektion.
        </p>

        <h2>z-Werte: ein Maßstab für alle Glocken</h2>
        <p>
          Alle Normalverteilungen sind dieselbe Kurve in verschiedenen Maßstäben. Um Werte aus
          verschiedenen Glocken zu vergleichen, drückt man jeden als Abstand vom Mittelwert in
          Standardabweichungen aus:
        </p>
        <div className="formula">
          z = (x − μ) / σ
          <span className="note">z = 2 heißt „zwei Standardabweichungen über dem Mittelwert“</span>
        </div>
        <p>
          Ein Ergebnis von 130 in einem Test mit Mittelwert 100 und Standardabweichung 15 hat z = 2.
          Eine Körpergröße von 186&nbsp;cm in einer Gruppe mit Mittelwert 170&nbsp;cm und Standardabweichung
          8&nbsp;cm hat ebenfalls z = 2. In ihrer jeweiligen Gruppe sind beide gleich ungewöhnlich.
        </p>

        <h2>68, 95, 99,7</h2>
        <p>In jeder Normalverteilung liegen</p>
        <ul>
          <li>etwa <strong>68&nbsp;%</strong> der Werte innerhalb einer Standardabweichung um den Mittelwert,</li>
          <li>etwa <strong>95&nbsp;%</strong> innerhalb von zwei (genauer: innerhalb von 1,96),</li>
          <li>etwa <strong>99,7&nbsp;%</strong> innerhalb von drei.</li>
        </ul>
        <p>
          Wegen der Symmetrie liegen etwa 2,5&nbsp;% mehr als zwei Standardabweichungen über dem
          Mittelwert und ebenso viele darunter. Werte jenseits von drei Standardabweichungen kommen
          etwa dreimal unter tausend vor. Diese <strong>Sigma-Regel</strong> (68-95-99,7-Regel)
          genügt für die meisten Abschätzungen; genaue Flächen für jedes z liefert eine Tabelle oder
          das Labor unten.
        </p>

        <h2>Ein Modell, kein Gesetz</h2>
        <p>
          Das Wort „normal“ ist unglücklich: Es legt nahe, Daten müssten so aussehen. Viele tun es
          nicht. Einkommen, Wartezeiten, die Größe von Städten und die Stärke von Erdbeben sind stark
          schief. Reaktionszeiten können nicht negativ sein. In solchen Daten kommen Werte „fünf Standardabweichungen weit draußen“, die das Normalmodell praktisch unmöglich nennt, regelmäßig
          vor.
        </p>
        <div className="callout warn">
          <span className="co-title">Erst hinsehen, dann modellieren</span>
          <p>
            Bevor du die 68-95-99,7-Regel auf Daten anwendest, zeichne das Histogramm. Ein Gipfel,
            ungefähr symmetrisch, kein langer Ausläufer? Dann ist die Regel eine gute Näherung. Sonst
            liefert sie selbstsichere falsche Antworten, und die Fehler sind in den Ausläufern am
            größten, genau dort, wo seltene und teure Ereignisse liegen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Fläche unter der Glocke",
      intro: (
        <>
          <p>
            Wähle zwei Grenzen in z und lies die Fläche dazwischen ab. Dasselbe Intervall wird auch
            als Testergebnis mit Mittelwert 100 und Standardabweichung 15 angegeben. Hinter die Kurve
            lässt sich ein Histogramm aus 500 erfundenen Werten legen, um Modell und Daten zu
            vergleichen.
          </p>
          <ul>
            <li>Benutze die Schnellintervalle ±&nbsp;1, ±&nbsp;2 und ±&nbsp;3. Erhältst du 68, 95 und 99,7&nbsp;%?</li>
            <li>Über welchem z liegen ungefähr 5&nbsp;% der Fläche? Und ungefähr 2,5&nbsp;%?</li>
            <li>Lege „Messfehler“ hinter die Kurve. Wie gut passt der Anteil in ±&nbsp;2 zum Modell?</li>
            <li>Nun „Wartezeiten“. Vergleiche Modell und Daten oberhalb von z = 2. Was ist größer, und um welchen Faktor?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Welche zwei Zahlen legen eine Normalverteilung vollständig fest?",
        choices: ["Minimum und Maximum", "Mittelwert und Standardabweichung", "Median und Spannweite", "Stichprobenumfang und Mittelwert"],
        answer: 1,
        explain: "μ setzt die Glocke an ihren Platz, σ bestimmt ihre Breite. Alles andere folgt daraus.",
      },
      {
        q: "Ein Test hat Mittelwert 100 und Standardabweichung 15. Welcher z-Wert gehört zum Ergebnis 85?",
        choices: ["−1", "−15", "0,85", "1"],
        answer: 0,
        explain: "z = (85 − 100) / 15 = −1: eine Standardabweichung unter dem Mittelwert.",
      },
      {
        q: "Welcher Anteil der Werte einer Normalverteilung liegt ungefähr innerhalb von zwei Standardabweichungen um den Mittelwert?",
        choices: ["50\u00a0%", "68\u00a0%", "99,7\u00a0%", "95\u00a0%"],
        answer: 3,
        explain: "Die mittlere Stufe der 68-95-99,7-Regel.",
      },
      {
        q: "Wie liest man bei einer stetigen Größe die Wahrscheinlichkeit eines Intervalls aus der Dichtekurve ab?",
        choices: [
          "Als Höhe der Kurve in der Mitte des Intervalls",
          "Als Breite des Intervalls",
          "Als Fläche unter der Kurve über dem Intervall",
          "Als Steilheit der Kurve",
        ],
        answer: 2,
        explain: "Wahrscheinlichkeit ist Fläche. Die Gesamtfläche unter einer Dichtekurve ist 1.",
      },
      {
        q: "Warum sollte man Haushaltseinkommen nicht mit der 68-95-99,7-Regel beschreiben?",
        choices: [
          "Weil Einkommen kategoriale Daten sind",
          "Weil ihre Verteilung stark schief ist, nicht glockenförmig",
          "Weil Einkommen keinen Mittelwert haben",
          "Weil die Regel nur für Stichproben mit weniger als 30 Haushalten gilt",
        ],
        answer: 1,
        explain: "Die Regel gehört zum Normalmodell. Einkommen haben einen langen rechten Ausläufer, den das Modell nicht hat.",
      },
    ],
    problems: [
      {
        prompt: "Die Körpergrößen einer Gruppe sind ungefähr normalverteilt mit Mittelwert 170\u00a0cm und Standardabweichung 8\u00a0cm. Welchen z-Wert hat 186\u00a0cm?",
        answer: 2,
        unit: "",
        hint: "z = (x − μ) / σ.",
        explain: "(186 − 170) / 8 = 2.",
      },
      {
        prompt: "Dieselbe Gruppe (Mittelwert 170\u00a0cm, Standardabweichung 8\u00a0cm). Welcher Anteil der Menschen ist nach der Sigma-Regel zwischen 162\u00a0cm und 178\u00a0cm groß? Gib eine Dezimalzahl an.",
        answer: 0.68,
        unit: "",
        tolerancePct: 2,
        hint: "162 und 178 liegen eine Standardabweichung links und rechts vom Mittelwert.",
        explain: "Innerhalb von ±\u00a01 σ liegen etwa 68\u00a0%, also 0,68.",
      },
      {
        prompt: "Ein Test hat Mittelwert 500 und Standardabweichung 100. Welches Ergebnis hat z = −1,5?",
        answer: 350,
        unit: "",
        hint: "x = μ + z · σ.",
        explain: "500 − 1,5 · 100 = 350.",
      },
    ],
  },

  /* ================================================================ */
  sampling: {
    Theory: () => (
      <>
        <h2>Der Teil und das Ganze</h2>
        <p>
          Fast jede statistische Frage betrifft eine Gruppe, die zu groß ist, um sie zu untersuchen:
          alle Wahlberechtigten, alle Bäume eines Waldes, alle Glühlampen, die eine Fabrik je
          herstellen wird. Diese Gruppe ist die <strong>Grundgesamtheit</strong>. Untersuchen kann
          man eine <strong>Stichprobe</strong>, einen Teil davon. Eine Zahl, die die Grundgesamtheit
          beschreibt (ihr Mittelwert μ, der Anteil p der Wähler einer Partei), ist ein
          <strong> Parameter</strong>. Er ist fest und unbekannt. Die entsprechende Zahl aus der
          Stichprobe (x̄, der Anteil in der Umfrage) ist eine <strong>Stichprobenkennzahl</strong>
          (Statistik). Sie ist bekannt, und mit einer anderen Stichprobe fiele sie anders aus.
        </p>
        <p>
          Schließende Statistik, das Thema des restlichen Kurses, ist die Kunst, aus der Kennzahl
          etwas über den Parameter zu sagen, und dazuzusagen, wie weit man danebenliegen könnte.
        </p>

        <h2>Zwei Arten, danebenzuliegen</h2>
        <p>
          Stell dir Bogenschützen vor, die auf eine Scheibe schießen. Die Pfeile der einen Gruppe
          sind weit verstreut, aber um die Mitte herum. Die Pfeile einer anderen sitzen eng
          beieinander, eine Handbreit links. Die erste hat <strong>Streuung</strong>
          (Stichprobenschwankung) und keine Verzerrung. Die zweite hat wenig Streuung und eine
          <strong> Verzerrung</strong> (Bias): einen systematischen Fehler in eine Richtung.
        </p>
        <p>
          Die beiden verhalten sich ganz verschieden. Streuung schrumpft, wenn die Stichprobe wächst.
          Der Verzerrung ist der Stichprobenumfang völlig gleichgültig: Fragt man zehnmal so viele
          Leute auf dem Sportplatz, wie viel Sport sie treiben, erhält man eine genauere falsche
          Antwort.
        </p>

        <h2>Warum zufällig?</h2>
        <p>
          In einer <strong>einfachen Zufallsstichprobe</strong> hat jedes Mitglied der
          Grundgesamtheit dieselbe Chance, ausgewählt zu werden, und die Auswahl trifft ein Zufallsverfahren, kein Mensch. Das hat zwei Folgen. Keine Eigenschaft der Leute, bekannt oder
          unbekannt, kann steuern, wer hineinkommt, also gibt es keine Verzerrung durch die Auswahl.
          Und weil der Zufall die einzige Fehlerquelle ist, lässt sich die Größe dieses Fehlers mit
          den Werkzeugen aus Einheit 1 berechnen.
        </p>
        <p>
          „Zufällig“ heißt nicht „wahllos“. Wer „zufällig“ Passanten anspricht, wählt in Wahrheit
          jene, die zugänglich aussehen und es nicht eilig haben.
        </p>

        <h2>Wie Stichproben schiefgehen</h2>
        <ul>
          <li><strong>Gelegenheitsstichproben</strong>: wer leicht zu erreichen ist. Freunde, Mitschüler, Besucher einer einzigen Website.</li>
          <li><strong>Selbstauswahl</strong>: Die Leute entscheiden selbst, ob sie mitmachen. An Online-Umfragen und Produktbewertungen beteiligen sich vor allem Leute mit starker Meinung.</li>
          <li><strong>Antwortausfall</strong>: Es wurde eine ordentliche Zufallsstichprobe gezogen, aber viele antworten nicht, und die Antwortenden unterscheiden sich von den anderen.</li>
          <li><strong>Untererfassung</strong>: Ein Teil der Grundgesamtheit kann gar nicht in die Stichprobe gelangen, etwa Menschen ohne Telefon bei einer Telefonumfrage.</li>
          <li><strong>Überlebensverzerrung</strong>: Sichtbar sind nur die, die es geschafft haben. Wer erfolgreiche Firmen untersucht, um das Erfolgsrezept zu finden, übersieht die gescheiterten, die demselben Rezept folgten.</li>
        </ul>
        <p>
          Ein berühmter Fall ist die Umfrage der amerikanischen Zeitschrift Literary Digest vor der
          Präsidentschaftswahl 1936. Mehr als zwei Millionen Menschen schickten ihre Stimmkarten
          zurück, und die Zeitschrift sagte einen klaren Sieg für Alf Landon voraus. Franklin
          Roosevelt errang einen Erdrutschsieg. Die Adressen stammten aus der eigenen Leserschaft der Zeitschrift, aus Telefonbüchern und
          Autozulassungen, Listen, die in der Wirtschaftskrise eher die Bessergestellten erfassten, und nur eine Minderheit der Angeschriebenen hatte geantwortet. George Gallup
          sagte mit einer viel kleineren, sorgfältiger gewählten Stichprobe den Sieger richtig
          voraus.
        </p>
        <div className="callout note">
          <span className="co-title">Die Größe der Grundgesamtheit spielt kaum eine Rolle</span>
          <p>
            Die Genauigkeit einer Zufallsstichprobe hängt vom Umfang der Stichprobe ab, nicht davon,
            welchen Bruchteil der Grundgesamtheit sie ausmacht. Tausend zufällig gewählte Menschen
            beschreiben ein Land mit 80 Millionen etwa so genau wie eine Stadt mit 80.000. Man muss
            nicht den ganzen Topf austrinken, um die Suppe zu kosten, sofern sie gut umgerührt ist.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Eine Stadt befragen",
      intro: (
        <>
          <p>
            Eine erfundene Stadt mit 400 Menschen; die Farbe jedes Punktes zeigt die Sportstunden
            dieses Menschen pro Woche. Du ziehst Stichproben und sammelst ihre Mittelwerte im Stapel
            rechts. Die grüne Linie ist der wahre Mittelwert, den im echten Leben niemand kennt.
          </p>
          <ul>
            <li>Ziehe einzelne Zufallsstichproben vom Umfang 10. Wie weit kann eine Stichprobe von der Wahrheit entfernt sein?</li>
            <li>Ziehe 200 davon. Wo liegt die Mitte des Stapels? Erhöhe dann den Stichprobenumfang auf 40 und vergleiche die Streuung.</li>
            <li>Frage nun, „wer gerade auf dem Sportplatz ist“. Was geschieht mit Verzerrung und Streuung?</li>
            <li>Repariert eine größere Stichprobe auf dem Sportplatz die Antwort?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Eine Umfrage fragt 1.200 zufällig gewählte Erwachsene eines Landes nach ihrem Schlaf. Was ist die Grundgesamtheit?",
        choices: ["Die 1.200 Befragten", "Die Menschen, die geantwortet haben", "Die durchschnittliche Schlafdauer", "Alle Erwachsenen des Landes"],
        answer: 3,
        explain: "Die Grundgesamtheit ist die ganze Gruppe, um die es in der Frage geht. Die 1.200 sind die Stichprobe.",
      },
      {
        q: "Was geschieht mit der Verzerrung einer Gelegenheitsstichprobe, wenn man die Stichprobe zehnmal so groß macht?",
        choices: [
          "Sie bleibt; nur die Streuung schrumpft",
          "Sie schrumpft auf etwa ein Drittel",
          "Sie schrumpft auf ein Zehntel",
          "Sie verwandelt sich in Streuung",
        ],
        answer: 0,
        explain: "Verzerrung ist systematisch. Mehr von derselben falschen Auswahl ergibt eine genauere falsche Antwort.",
      },
      {
        q: "Eine Website fragt ihre Besucher: „Soll die Stadt einen neuen Skatepark bauen?“ 84\u00a0% klicken auf Ja. Was ist das Hauptproblem?",
        choices: [
          "Die Teilnehmer haben sich selbst ausgewählt",
          "84\u00a0% sind zu viel, um wahr zu sein",
          "Die Frage hat nur zwei Antworten",
          "Online-Klicks lassen sich nicht genau zählen",
        ],
        answer: 0,
        explain: "Es macht mit, wem die Sache wichtig ist (und wer diese Seite besucht). Dieser Anteil sagt wenig über die Stadt.",
      },
      {
        q: "Was ist die kennzeichnende Eigenschaft einer einfachen Zufallsstichprobe?",
        choices: [
          "Sie enthält mindestens 1.000 Mitglieder",
          "Jedes Mitglied der Grundgesamtheit hat dieselbe Chance, ausgewählt zu werden",
          "Der Interviewer sucht sorgfältig Mitglieder aus, die typisch für die Grundgesamtheit wirken",
          "Sie enthält gleich viele Männer und Frauen",
        ],
        answer: 1,
        explain: "Der Zufall wählt, mit gleichen Chancen für alle. Das beseitigt die Auswahlverzerrung und macht den Fehler berechenbar.",
      },
      {
        q: "Eine Zufallsstichprobe von 1.000 beschreibt ein Land mit 80 Millionen etwa so gut wie eine Stadt mit 80.000. Warum?",
        choices: [
          "Weil die Menschen eines ganzen Landes einheitlicher sind als die einer einzelnen Stadt",
          "Weil 1.000 immer 1\u00a0% der Grundgesamtheit sind",
          "Weil große Grundgesamtheiten weniger streuen",
          "Weil die Genauigkeit vom Stichprobenumfang abhängt, nicht vom erfassten Bruchteil",
        ],
        answer: 3,
        explain: "Solange die Stichprobe ein kleiner Teil der Grundgesamtheit ist, zählt nur ihr eigener Umfang.",
      },
    ],
  },

  /* ================================================================ */
  "central-limit-theorem": {
    Theory: () => (
      <>
        <h2>Eine Verteilung, die man nie sieht</h2>
        <p>
          Ziehe eine Zufallsstichprobe vom Umfang 25 und berechne ihren Mittelwert. Ziehe weitere 25:
          ein etwas anderer Mittelwert. Stell dir vor, du tust das Tausende Male und zeichnest ein
          Histogramm aller Mittelwerte. Dieses Histogramm ist die
          <strong> Stichprobenverteilung</strong> des Mittelwerts. In der Praxis hat man eine
          Stichprobe und einen Mittelwert, man sieht sie also nie. Aber wer ihre Form kennt, weiß,
          wie weit der eine Mittelwert vermutlich von der Wahrheit entfernt ist, und darauf ruht die
          ganze schließende Statistik.
        </p>

        <h2>Ihre Mitte und ihre Breite</h2>
        <p>
          Zwei Tatsachen gelten für Zufallsstichproben aus jeder Grundgesamtheit mit Mittelwert μ und
          Standardabweichung σ. Erstens: Die Stichprobenmittel liegen um μ herum; das Stichprobenmittel ist unverzerrt (erwartungstreu). Zweitens: Ihre Standardabweichung ist
        </p>
        <div className="formula">
          SE = σ / √n
          <span className="note">der Standardfehler des Mittelwerts</span>
        </div>
        <p>
          Der <strong>Standardfehler</strong> ist eine Standardabweichung, nur nicht von Daten,
          sondern von einer Kennzahl. Beim Mitteln heben sich hohe und niedrige Werte auf, deshalb
          streuen Mittelwerte weniger als Einzelwerte. Die Wurzel bestimmt den Preis: Für den halben
          Standardfehler braucht man die vierfache Stichprobe, für ein Zehntel die hundertfache.
          Genauigkeit wird schnell teuer.
        </p>

        <h2>Der Satz</h2>
        <p>
          Die dritte Tatsache ist die überraschende. Welche Form die Grundgesamtheit auch hat (flach,
          schief, zweigipflig), die Stichprobenverteilung des Mittelwerts nähert sich mit wachsendem
          n einer Normalverteilung. Das ist der <strong>Zentrale Grenzwertsatz</strong>. Er geht auf
          de Moivres Arbeit über Münzwürfe zurück und wurde um 1810 von Pierre-Simon Laplace in eine allgemeine Form gebracht.
        </p>
        <p>
          Er erklärt, warum die Glockenkurve in der Natur so häufig ist. Eine Körpergröße, ein
          Messfehler oder ein Ernteertrag ist die Summe sehr vieler kleiner unabhängiger Einflüsse,
          und Summen verhalten sich wie Mittelwerte.
        </p>
        <p>
          Wie groß muss n sein? Das hängt von der Grundgesamtheit ab. Bei symmetrischen Daten genügt
          eine Handvoll. Bei stark schiefen Daten bleiben die Mittelwerte bei n = 10 sichtbar schief
          und sind bei n = 30 bis 100 nahe an einer Glocke. Das oft zitierte „n ≥ 30“ ist eine
          Faustregel, keine Grenze.
        </p>

        <h2>Wo er endet</h2>
        <p>
          Der Satz braucht unabhängige Werte und eine Grundgesamtheit mit endlicher
          Standardabweichung. Es gibt Verteilungen mit <strong>schweren Rändern</strong>, in denen
          Extremwerte so häufig sind, dass es eine solche Zahl nicht gibt. Bei ihnen kann ein
          einziger riesiger Wert jeden Durchschnitt beherrschen, und das Mitteln hilft weniger, als
          σ/√n verspricht. In den extremsten Fällen, etwa bei der Cauchy-Verteilung hinter der
          Einstellung „Schwere Ränder“ im Labor, streut der Mittelwert von hundert Werten genauso
          weit wie ein einzelner Wert. Die Höhe finanzieller Verluste oder das Ausmaß von Naturkatastrophen kommt diesem Verhalten unangenehm nahe. Mitteln zähmt nicht alles.
        </p>
        <div className="callout note">
          <span className="co-title">Drei verschiedene Streuungen</span>
          <p>
            Halte sie auseinander. σ ist die Streuung der Einzelwerte in der Grundgesamtheit. s ist
            die Streuung der Werte in deiner Stichprobe, deine Schätzung für σ. Der Standardfehler
            σ/√n ist die Streuung des Stichprobenmittels. Eine größere Stichprobe lässt σ, wo es
            ist, legt s genauer fest und verkleinert den Standardfehler.
          </p>
        </div>
        <p>
          Der Vector-Abschluss, die Messung von g mit einem Pendel, ist eine Gelegenheit, das
          anzuwenden: Das Mitteln wiederholter Zeitmessungen verringert die Unsicherheit des
          Ergebnisses mit der Wurzel aus ihrer Anzahl.
        </p>
      </>
    ),
    lab: {
      title: "Mittelwerte von Mittelwerten",
      intro: (
        <>
          <p>
            Die obere Kurve ist die Verteilung, aus der einzelne Werte stammen. Darunter ein
            Histogramm der Mittelwerte vieler Stichproben vom Umfang n, mit der Normalkurve, die der
            Satz vorhersagt. Die Anzeigen stellen die gemessene Streuung der Mittelwerte σ/√n
            gegenüber.
          </p>
          <ul>
            <li>Schiefe Daten: Gehe mit n durch 1, 2, 5, 10, 30. Ab welchem n würdest du das Histogramm eine Glocke nennen?</li>
            <li>Von n = 10 zu n = 100 ist die Stichprobe zehnmal so groß. Um welchen Faktor schrumpft die Streuung der Mittelwerte?</li>
            <li>Probiere die zweigipfligen Daten mit n = 2. Woher kommt der dritte Gipfel in der Mitte?</li>
            <li>Nun „Schwere Ränder“. Vergleiche die mittlere Hälfte der Mittelwerte bei n = 1 und n = 100. Was hat das Mitteln gebracht?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was ist die Stichprobenverteilung des Mittelwerts?",
        choices: [
          "Die Verteilung der einzelnen Werte innerhalb einer bestimmten Stichprobe",
          "Die Verteilung der Werte in der Grundgesamtheit",
          "Die Verteilung der Mittelwerte vieler Stichproben gleichen Umfangs",
          "Die Verteilung der Stichprobenumfänge",
        ],
        answer: 2,
        explain: "Sie beschreibt, wie die Kennzahl von Stichprobe zu Stichprobe schwankt.",
      },
      {
        q: "Eine Grundgesamtheit hat σ = 12. Wie groß ist der Standardfehler des Mittelwerts bei Stichproben mit n = 36?",
        choices: ["2", "12", "0,33", "6"],
        answer: 0,
        explain: "12 / √36 = 12 / 6 = 2.",
      },
      {
        q: "Um welchen Faktor muss eine Stichprobe wachsen, damit sich der Standardfehler halbiert?",
        choices: ["Um 2", "Um 4", "Um 8", "Um √2"],
        answer: 1,
        explain: "Der Standardfehler fällt mit √n, und √4 = 2.",
      },
      {
        q: "Was besagt der Zentrale Grenzwertsatz?",
        choices: [
          "Große Stichproben machen die Daten selbst normalverteilt",
          "Jede Grundgesamtheit ist ungefähr normalverteilt",
          "Das Stichprobenmittel ist bei großem n gleich dem Mittelwert der Grundgesamtheit",
          "Mittelwerte großer Zufallsstichproben sind ungefähr normalverteilt, welche Form die Grundgesamtheit auch hat",
        ],
        answer: 3,
        explain: "Es geht um die Mittelwerte, nicht um die Daten. Schiefe Daten bleiben schief, wie viele man auch sammelt.",
      },
      {
        q: "Bei welchen Daten kann es vorkommen, dass das Mitteln die Streuung gar nicht verringert?",
        choices: [
          "Bei schiefen Daten",
          "Bei zweigipfligen Daten",
          "Bei Daten aus einer Verteilung mit so schweren Rändern, dass sie keine endliche Standardabweichung hat",
          "Bei Daten mit Mittelwert null",
        ],
        answer: 2,
        explain: "Der Satz braucht ein endliches σ. Bei extrem schweren Rändern können Einzelwerte jeden Durchschnitt beherrschen; bei der Cauchy-Verteilung streut der Mittelwert von n Werten wie ein einzelner Wert.",
      },
    ],
  },
};

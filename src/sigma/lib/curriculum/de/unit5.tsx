import type { LessonContentDe } from "../localize";

export const unit5De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "comparing-groups": {
    Theory: () => (
      <>
        <h2>Die gesuchte Größe ist eine Differenz</h2>
        <p>
          Verkürzt Aufwärmen die Reaktionszeit? Wachsen Pflanzen mit Dünger höher? Die Antwort ist
          eine <strong>Differenz zweier Mittelwerte</strong>, und wie jede Schätzung braucht sie eine
          Fehlerspanne. Das Muster ist das bekannte, Schätzung ± Faktor × Standardfehler, mit einem
          Standardfehler, der die Unsicherheit beider Gruppen verbindet:
        </p>
        <div className="formula">
          (x̄₁ − x̄₂) ± t* · √( s₁²/n₁ + s₂²/n₂ )
        </div>
        <p>
          Die Varianzen addieren sich, obwohl die Mittelwerte subtrahiert werden: Zwei unsichere
          Zahlen ergeben eine Differenz, die unsicherer ist als jede von beiden. Schließt das
          Intervall die 0 aus, liefert der zugehörige Test, der <strong>Zweistichproben-t-Test</strong>,
          ein p unter 0,05. Gib das Intervall an. Es sagt, wie groß der Unterschied sein könnte, und
          das tut das bloße Urteil nicht.
        </p>

        <h2>Zwei Versuchspläne</h2>
        <p>
          Solche Daten lassen sich auf zwei Arten erheben, und sie verlangen verschiedene
          Auswertungen.
        </p>
        <p>
          <strong>Unabhängige Gruppen.</strong> Zwölf Menschen reagieren ohne Aufwärmen, zwölf
          <em> andere</em> Menschen mit. Der Unterschied zwischen den Gruppen muss sich gegen die
          volle Schwankung zwischen Menschen abheben, und Menschen unterscheiden sich stark.
        </p>
        <p>
          <strong>Verbundene Daten.</strong> Dieselben zwölf Menschen werden zweimal gemessen, einmal
          ohne und einmal mit Aufwärmen. Nun berechnet man für jeden Menschen die eigene Differenz
          und wertet diese zwölf Zahlen als eine einzige Stichprobe aus. Ob jemand grundsätzlich
          schnell oder langsam ist, fällt aus seiner Differenz heraus. Was bleibt, rauscht viel
          weniger, und das Intervall kann bei gleich vielen Messungen um ein Mehrfaches schmaler
          sein.
        </p>
        <div className="callout note">
          <span className="co-title">Der Versuchsplan bestimmt die Auswertung</span>
          <p>
            Verbundene Daten wie zwei unabhängige Gruppen zu behandeln verschenkt den größten Teil
            ihrer Information. Unabhängige Gruppen wie verbundene zu behandeln ist schlicht falsch,
            denn nichts verbindet Person 3 der einen Gruppe mit Person 3 der anderen. Das Verbinden
            hat seine eigene Falle: Die Reihenfolge der beiden Messungen (Übung, Ermüdung) muss abgewechselt oder ausgelost werden.
          </p>
        </div>

        <h2>Wie groß ist der Unterschied?</h2>
        <p>
          Ein Unterschied von 3 Hundertstelsekunden: Ist das viel? Eine <strong>Effektstärke</strong>
          setzt ihn ins Verhältnis. Cohens d teilt die Differenz der Mittelwerte durch die
          Standardabweichung der Einzelwerte:
        </p>
        <div className="formula">
          d = (x̄₁ − x̄₂) / s
        </div>
        <p>
          Grobe Richtwerte sind 0,2 für einen kleinen, 0,5 für einen mittleren und 0,8 für einen
          großen Effekt. Sie sind Krücken, vorgeschlagen für ein Fach ohne bessere Maßstäbe. Wo die
          Einheit etwas bedeutet (Minuten, Euro, Millimeter Quecksilbersäule), ist die schlichte
          Differenz mit ihrem Intervall meist die nützlichere Angabe.
        </p>

        <h2>Der Bootstrap</h2>
        <p>
          Die Formeln oben beruhen auf der t-Verteilung und auf Mittelwerten. Was ist mit dem Median,
          einem Verhältnis oder Daten, die unangenehm schief sind? 1979 schlug der amerikanische
          Statistiker Bradley Efron ein Verfahren vor, das die Formel durch Rechenleistung ersetzt.
        </p>
        <p>
          Die Idee: Die Stichprobe ist das beste Bild der Grundgesamtheit, das man hat. Also lass die
          Stichprobe für die Grundgesamtheit einspringen und ziehe aus ihr. Eine
          <strong> Bootstrap-Stichprobe</strong> ist eine Stichprobe desselben Umfangs n, gezogen aus
          den eigenen Daten <em>mit Zurücklegen</em>, sodass manche Werte zwei- oder dreimal
          vorkommen und andere gar nicht. Berechne die Kennzahl für diese neue Stichprobe. Wiederhole
          das zweitausendmal. Die Streuung der zweitausend Ergebnisse zeigt, wie stark die Kennzahl
          von Stichprobe zu Stichprobe schwankt, und die mittleren 95&nbsp;% davon sind ein
          Konfidenzintervall.
        </p>
        <p>
          Bei verbundenen Daten zieht man aus den Differenzen je Person. Bei zwei Gruppen zieht man
          aus jeder Gruppe getrennt. Das Vorgehen ist dasselbe für einen Mittelwert, einen Median
          oder alles andere, was sich berechnen lässt.
        </p>
        <p>
          Der Bootstrap ist keine Zauberei. Eine verzerrte Stichprobe kann er nicht reparieren, denn
          er kopiert die Verzerrung getreu, und bei sehr kleinen Stichproben (unter etwa zehn) sind
          die Daten ein zu grobes Bild der Grundgesamtheit, als dass man ihm trauen könnte. Der Name
          kommt von der englischen Redensart, sich an den eigenen Stiefelschlaufen hochzuziehen.
        </p>
      </>
    ),
    lab: {
      title: "Mit und ohne Aufwärmen",
      intro: (
        <>
          <p>
            Erfundene Reaktionszeiten in Hundertstelsekunden: zwölf ohne und zwölf mit Aufwärmen.
            Das Histogramm zeigt die Differenz der Mittelwerte in 2.000 Bootstrap-Stichproben; seine
            mittleren 95&nbsp;% sind das Intervall. Dieselben Zahlen lassen sich als zwei getrennte
            Gruppen lesen oder als dieselben zwölf Menschen, zweimal gemessen.
          </p>
          <ul>
            <li>Zwei getrennte Gruppen: Enthält das Intervall die 0? Was würdest du schließen?</li>
            <li>Sag dem Labor nun, dass die Reihen dieselben zwölf Menschen sind. Was geschieht mit der Breite des Intervalls, und warum ändert sich die Differenz selbst nicht?</li>
            <li>Vergleiche in beiden Ansichten das Bootstrap-Intervall mit dem t-Intervall.</li>
            <li>Ziehe mehrmals neue Daten. Wie oft sind sich die beiden Versuchspläne uneins, ob die 0 im Intervall liegt?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Zwölf Läufer werden über 100\u00a0m in alten und in neuen Schuhen gestoppt. Wie sollten die Daten ausgewertet werden?",
        choices: [
          "Als zwei unabhängige Gruppen von je zwölf Läufern",
          "Als eine Stichprobe von 24 Zeiten",
          "Durch Vergleich der zwei schnellsten Zeiten",
          "Als zwölf verbundene Differenzen, eine je Läufer",
        ],
        answer: 3,
        explain: "Jeder Läufer ist sein eigener Vergleich. Die Differenzen entfernen die große Schwankung zwischen den Läufern.",
      },
      {
        q: "Warum ist das Intervall bei verbundenen Daten oft viel schmaler?",
        choices: [
          "Weil verbundene Daten mehr Messungen enthalten",
          "Weil die Unterschiede zwischen den Menschen aus jedem Paar herausfallen",
          "Weil ein kleinerer Faktor verwendet wird",
          "Weil verbundene Daten immer um ihren Mittelwert herum normalverteilt sind",
        ],
        answer: 1,
        explain: "Übrig bleibt nur die Schwankung innerhalb eines Menschen, und die ist meist viel kleiner.",
      },
      {
        q: "Wie wird eine Bootstrap-Stichprobe gezogen?",
        choices: [
          "n Werte aus der Stichprobe selbst, mit Zurücklegen",
          "n neue Werte aus der Grundgesamtheit",
          "Die Hälfte der Stichprobe, ohne Zurücklegen",
          "n Werte aus einer Normalverteilung mit demselben Mittelwert",
        ],
        answer: 0,
        explain: "Die Stichprobe springt für die Grundgesamtheit ein. Durch das Zurücklegen fällt jede Ziehung anders aus.",
      },
      {
        q: "Das 95-%-Intervall für die Differenz zweier Mittelwerte reicht von −1,2 bis 6,8. Was folgt daraus?",
        choices: [
          "Die Differenz ist sicher positiv",
          "Es gibt sicher keinen Unterschied",
          "Die Daten sind mit „kein Unterschied“ verträglich, aber auch mit einem beträchtlichen positiven",
          "Die Studie muss mit verbundenen Daten wiederholt werden",
        ],
        answer: 2,
        explain: "Die 0 liegt im Intervall, also ist „kein Unterschied“ nicht auszuschließen, ein Unterschied von 6 aber ebenso wenig.",
      },
      {
        q: "Was sagt Cohens d = 0,5?",
        choices: [
          "Der p-Wert beträgt 0,5",
          "Die Hälfte der Menschen hat sich verbessert",
          "Die Mittelwerte unterscheiden sich um eine halbe Standardabweichung",
          "Die Korrelation zwischen den Ergebnissen der beiden Gruppen beträgt genau 0,5",
        ],
        answer: 2,
        explain: "d drückt die Differenz der Mittelwerte in Einheiten der Standardabweichung der Einzelwerte aus.",
      },
    ],
  },

  /* ================================================================ */
  "categorical-data": {
    Theory: () => (
      <>
        <h2>Anzahlen in einer Tabelle</h2>
        <p>
          Sind beide Merkmale Kategorien, gibt es keine Mittelwerte zu vergleichen. Die Daten sind
          Anzahlen in einer <strong>Kreuztabelle</strong> (Kontingenztafel). Ein erfundenes Beispiel:
          100 Kinder werden gefragt, ob sie ein Haustier haben und ob sie lieber in die Berge oder
          ans Meer fahren.
        </p>
        <table>
          <thead>
            <tr><th></th><th>Berge</th><th>Meer</th><th>Summe</th></tr>
          </thead>
          <tbody>
            <tr><td>Haustier</td><td>30</td><td>20</td><td>50</td></tr>
            <tr><td>Kein Haustier</td><td>20</td><td>30</td><td>50</td></tr>
            <tr><td>Summe</td><td>50</td><td>50</td><td>100</td></tr>
          </tbody>
        </table>
        <p>
          Vergleiche <strong>Anteile innerhalb der Zeilen</strong>, nicht rohe Anzahlen: 60&nbsp;% der
          Kinder mit Haustier bevorzugen die Berge, 40&nbsp;% der anderen. Ist das ein Zusammenhang oder
          das, was der Zufall mit 100 Kindern anstellt?
        </p>

        <h2>Wie sähe „kein Zusammenhang“ aus?</h2>
        <p>
          Wären die beiden Merkmale unabhängig, teilte sich jede Zeile im selben Verhältnis wie die
          ganze Tabelle. Die Hälfte aller Kinder bevorzugt die Berge, also sollte es die Hälfte jeder
          Zeile tun: 25 in jedem Feld. Allgemein ist die <strong>erwartete Häufigkeit</strong> eines
          Feldes
        </p>
        <div className="formula">
          E = Zeilensumme · Spaltensumme / Gesamtsumme
        </div>
        <p>
          Das ist die Multiplikationsregel für unabhängige Ereignisse aus Einheit 1, in Anzahlen
          geschrieben.
        </p>

        <h2>Die Chi-Quadrat-Prüfgröße</h2>
        <p>
          Nun misst man, wie weit die beobachteten Häufigkeiten O von den erwarteten entfernt sind:
        </p>
        <div className="formula">
          χ² = Σ (O − E)² / E
          <span className="note">summiert über alle Felder</span>
        </div>
        <p>
          Das Quadrieren lässt jede Abweichung positiv zählen; das Teilen durch E setzt sie ins
          Verhältnis, denn eine Abweichung von 5 ist viel neben erwarteten 10 und wenig neben
          erwarteten 1.000. Im Beispiel liegt jedes Feld um 5 daneben: χ² = 4 · 25/25 = 4.
        </p>
        <p>
          Ist 4 groß? Hängen die Merkmale nicht zusammen, folgt χ² der
          <strong> Chi-Quadrat-Verteilung</strong>, deren Form von den <strong>Freiheitsgraden</strong>
          abhängt: (Zeilen − 1) · (Spalten − 1). Das ist die Zahl der Felder, die man frei ausfüllen
          kann, bevor die Summen den Rest festlegen; in einer 2 × 2-Tabelle (Vierfeldertafel) eines. Bei einem
          Freiheitsgrad kommen Werte über 3,84 in 5&nbsp;% der Fälle vor. χ² = 4 ergibt also einen p-Wert
          knapp unter 0,05. Eingeführt wurde der Test 1900 von Karl Pearson.
        </p>
        <p>
          Die Chi-Quadrat-Kurve ist eine Näherung, die funktioniert, wenn die Häufigkeiten nicht zu
          klein sind. Die übliche Regel: Jede erwartete Häufigkeit sollte mindestens 5 betragen. Für
          kleinere Tabellen gibt Mischen (wie beim Permutationstest) die ehrliche Antwort, und das
          Labor zeigt beides. In kleinen Tabellen können die beiden merklich voneinander abweichen,
          weil nur wenige verschiedene Tabellen möglich sind und die glatte Kurve den Stufen nicht
          folgen kann.
        </p>
        <p>
          Ein signifikantes χ² spricht dafür, dass es irgendeinen Zusammenhang gibt. Es sagt nicht, wo in der
          Tabelle, wie stark oder in welche Richtung. Dafür geht man zurück zu den Zeilenanteilen.
        </p>

        <h2>Relatives und absolutes Risiko</h2>
        <p>
          In der Medizin hat eine 2 × 2-Tabelle oft die Zeilen „behandelt“ und „nicht behandelt“ und
          die Spalten „krank“ und „nicht krank“. Ihre Botschaft lässt sich auf zwei Arten fassen.
          Angenommen (erfundene Zahlen), 2 von 1.000 Unbehandelten und 1 von 1.000 Behandelten
          erkranken.
        </p>
        <ul>
          <li><strong>Relatives Risiko</strong>: Die Behandlung halbiert das Risiko; eine Senkung um 50&nbsp;%.</li>
          <li><strong>Absolute Risikosenkung</strong>: Das Risiko sinkt um eins von tausend; 0,1 Prozentpunkte.</li>
        </ul>
        <p>
          Beide Aussagen sind wahr. Die erste klingt nach Durchbruch, die zweite nach Fußnote, und
          Schlagzeilen wählen regelmäßig die erste. Die absolute Zahl beantwortet die praktische
          Frage: Tausend Menschen müssen behandelt werden, damit einer davon profitiert. Begegnet dir
          „verdoppelt das Risiko“ oder „halbiert das Risiko“, frage immer: von wie viel auf wie viel?
        </p>
        <div className="callout note">
          <span className="co-title">Prozent und Prozentpunkte</span>
          <p>
            Ein Anstieg von 10&nbsp;% auf 12&nbsp;% ist ein Anstieg um 2 <em>Prozentpunkte</em> und um 20
            <em> Prozent</em>. Die beiden zu verwechseln gehört zu den häufigsten Fehlern in
            Berichten über Zahlen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Ist die Tabelle bloß Zufall?",
      intro: (
        <>
          <p>
            Tippe Anzahlen in eine Tabelle mit zwei oder drei Gruppen und Ausgängen. Unter jeder
            Anzahl steht die Häufigkeit, die zu erwarten wäre, wenn Gruppen und Ausgänge nichts
            miteinander zu tun hätten. Das Histogramm zeigt die Chi-Quadrat-Werte von 2.000
            gemischten Tabellen mit denselben Summen, die Linie den Wert deiner Tabelle.
          </p>
          <ul>
            <li>Beginne mit der vorgegebenen 2 × 2-Tabelle. Prüfe eine erwartete Häufigkeit und den Chi-Quadrat-Wert von Hand.</li>
            <li>Vergleiche den p-Wert aus der Kurve mit dem Anteil aus dem Mischen. Warum weichen sie in einer so kleinen Tabelle voneinander ab?</li>
            <li>Multipliziere jede Anzahl mit 4. Die Zeilenanteile bleiben gleich. Was geschieht mit Chi-Quadrat und mit p?</li>
            <li>Trage eine Tabelle mit relativem Risiko 2 und einer absoluten Differenz von weniger als einem Prozentpunkt ein.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Eine Tabelle hat Zeilensumme 40, Spaltensumme 30 und Gesamtsumme 120. Wie groß ist die erwartete Häufigkeit dieses Feldes, wenn die Merkmale nicht zusammenhängen?",
        choices: ["10", "30", "40", "12"],
        answer: 0,
        explain: "40 · 30 / 120 = 10.",
      },
      {
        q: "Wie viele Freiheitsgrade hat der Chi-Quadrat-Test für eine Tabelle mit 3 Zeilen und 4 Spalten?",
        choices: ["12", "7", "6", "11"],
        answer: 2,
        explain: "(3 − 1) · (4 − 1) = 6.",
      },
      {
        q: "Ein Chi-Quadrat-Test für eine große Tabelle ergibt p = 0,001. Was ist gezeigt?",
        choices: [
          "Der Zusammenhang ist stark",
          "Die Daten sprechen deutlich gegen „kein Zusammenhang“; Stärke und Richtung zeigen erst die Anteile",
          "Ein Merkmal verursacht das andere",
          "Alle Felder weichen von ihren erwarteten Häufigkeiten ab",
        ],
        answer: 1,
        explain: "Der Test sagt nur, dass ein solches Muster selten wäre, wenn es keinen Zusammenhang gäbe. Bei vielen Fällen ergibt schon ein schwacher Zusammenhang ein winziges p.",
      },
      {
        q: "Ein Medikament senkt das Risiko einer Krankheit von 4 auf 2 von 10.000. Welche Aussage stimmt?",
        choices: [
          "Das relative Risiko sinkt um 2\u00a0% und das absolute um 50\u00a0%",
          "Relatives und absolutes Risiko sinken beide um 50\u00a0%",
          "Relatives und absolutes Risiko sinken beide um denselben Betrag, 0,02 Prozentpunkte",
          "Das relative Risiko sinkt um 50\u00a0% und das absolute um 0,02 Prozentpunkte",
        ],
        answer: 3,
        explain: "Relativ das halbe Risiko; absolut 2 von 10.000, das sind 0,02 Prozentpunkte.",
      },
      {
        q: "Wann ist die Chi-Quadrat-Kurve eine unzuverlässige Näherung?",
        choices: [
          "Wenn die Tabelle mehr als vier Felder oder mehr als zwei Zeilen hat",
          "Wenn der p-Wert klein ist",
          "Wenn die Zeilen verschiedene Summen haben",
          "Wenn erwartete Häufigkeiten klein sind, etwa unter 5",
        ],
        answer: 3,
        explain: "Bei kleinen erwarteten Häufigkeiten nimmt die Prüfgröße nur wenige verschiedene Werte an, und die glatte Kurve passt schlecht.",
      },
    ],
    problems: [
      {
        prompt: "Zeilen: 80 Mädchen und 120 Jungen. Spalten: 50 Kinder spielen Schach, 150 nicht. Wie viele Mädchen wären als Schachspielerinnen zu erwarten, wenn Geschlecht und Schach nicht zusammenhingen?",
        answer: 20,
        unit: "",
        hint: "Zeilensumme · Spaltensumme / Gesamtsumme.",
        explain: "80 · 50 / 200 = 20.",
      },
      {
        prompt: "Eine 2 × 2-Tabelle hat die beobachteten Häufigkeiten 30, 20 (erste Zeile) und 20, 30 (zweite Zeile). Alle erwarteten Häufigkeiten sind 25. Wie groß ist χ²?",
        answer: 4,
        unit: "",
        hint: "Jedes Feld trägt (O − E)² / E = 25 / 25 bei.",
        explain: "Vier Felder mit je 1: χ² = 4.",
      },
      {
        prompt: "Von 400 Behandelten erkranken 12, von 400 Unbehandelten 30. Wie groß ist das relative Risiko der Behandelten im Vergleich zu den Unbehandelten?",
        answer: 0.4,
        unit: "",
        hint: "Teile die beiden Anteile: 12/400 durch 30/400.",
        explain: "0,03 / 0,075 = 0,4. Die Behandelten haben 40\u00a0% des Risikos der Unbehandelten.",
      },
    ],
  },

  /* ================================================================ */
  "experiments-and-causation": {
    Theory: () => (
      <>
        <h2>Beobachten und Eingreifen</h2>
        <p>
          Menschen, die Vitamintabletten nehmen, sind im Schnitt gesünder als Menschen, die keine
          nehmen. Wirken die Tabletten? In einer <strong>Beobachtungsstudie</strong> sieht die
          Forscherin nur zu, wer was tut. Die Menschen, die sich für Tabletten entscheiden, treiben
          meist auch mehr Sport, rauchen weniger und haben mehr Geld. Jedes davon kann der Grund für
          ihre Gesundheit sein.
        </p>
        <p>
          Eine Größe, die sowohl mit der vermuteten Ursache als auch mit dem Ergebnis verbunden ist,
          ist eine <strong>Störvariable</strong> (Confounder). Sie mischt ihre eigene Wirkung in den
          Vergleich, und die Daten allein können die beiden nicht trennen.
        </p>

        <h2>Das Simpson-Paradoxon</h2>
        <p>
          Störvariablen können mehr als übertreiben. Sie können ein Ergebnis umkehren. Ein bekanntes
          Beispiel stammt aus einer Studie über die Behandlung von Nierensteinen, die 1986 im British
          Medical Journal erschien (Charig, Webb, Payne und Wickham). Behandlung A, die offene
          Operation, war bei kleinen Steinen, den leichten Fällen, besser (93&nbsp;% der Patienten
          wurden erfolgreich behandelt gegenüber 87&nbsp;%) und bei großen Steinen, den schweren
          Fällen, ebenfalls (73&nbsp;% gegenüber 69&nbsp;%). Trotzdem schnitt in der Gesamtzahl
          Behandlung B, ein schonenderer Eingriff, besser ab: 83&nbsp;% gegenüber 78&nbsp;%. Wie das?
        </p>
        <p>
          Die Ärzte gaben die stärkere Behandlung A vor allem schweren Fällen und B vor allem
          leichten. Die Gesamtquote von A wird von Patienten bestimmt, die ohnehin schlechte
          Aussichten hatten, die von B von Patienten mit guten. Die Gesamtzahlen vergleichen nicht A mit B, sondern
          schwere Fälle mit leichten. Die Schwere des Falls ist die Störvariable.
        </p>
        <p>
          Die Umkehrung ist nach dem britischen Statistiker Edward Simpson benannt, der sie 1951
          beschrieb; anderen war sie schon vorher aufgefallen. Sie lehrt, dass eine Tabelle ihre
          Botschaft ändern kann, wenn man sie nach einem dritten Merkmal aufteilt, und dass keine
          Rechenregel sagt, welcher Fassung zu glauben ist. Dazu braucht es Wissen darüber, wie die
          Daten entstanden sind. Hier beeinflusst die Schwere sowohl die Wahl der Behandlung als auch
          die Genesung, also sind die aufgeteilten Tabellen die, denen man trauen sollte.
        </p>

        <h2>Der Münzwurf</h2>
        <p>
          Man könnte versuchen, alle Störvariablen aufzulisten und jede herauszurechnen. Aber die
          Liste ist nie vollständig; die wichtigste ist vielleicht etwas, das niemand gemessen hat.
          Es gibt einen Weg um das ganze Problem herum. In einem
          <strong> randomisierten Experiment</strong> entscheidet die Forscherin, wer die Behandlung
          bekommt, und sie entscheidet durch Zufall.
        </p>
        <p>
          Teilt eine Münze die Behandlung zu, kann nichts an einem Menschen beeinflussen, in welcher
          Gruppe er landet: nicht Fitness, nicht Wohlstand, nichts Unbekanntes. Die beiden Gruppen
          sind dann im Schnitt in jeder Hinsicht gleich, gemessen oder nicht, und unterscheiden sich
          systematisch nur in einem, der Behandlung. Ein Unterschied im Ergebnis, der über das
          hinausgeht, was der Zufall erklärt, lässt sich ihr zuschreiben. Die zufällige Zuteilung
          macht auch berechenbar, wie groß „was der Zufall erklärt“ ist; das ist genau die Logik des
          Permutationstests.
        </p>
        <p>
          Entwickelt wurde die Idee in den 1920er-Jahren von Fisher für landwirtschaftliche
          Feldversuche. In der Medizin wird meist eine 1948 in Großbritannien veröffentlichte Studie
          zu Streptomycin gegen Tuberkulose als erste moderne randomisierte kontrollierte Studie
          genannt.
        </p>
        <p>Gute Experimente fügen weitere Sicherungen hinzu:</p>
        <ul>
          <li>eine <strong>Kontrollgruppe</strong>, denn ohne Vergleich gehen die Regression zur Mitte und die natürliche Genesung als Wirkung durch;</li>
          <li>ein <strong>Placebo</strong>, damit die Erwartung, behandelt zu werden, in beiden Gruppen gleich ist;</li>
          <li><strong>Verblindung</strong>: Weder die Teilnehmenden noch die, die das Ergebnis beurteilen, wissen, wer was bekommen hat (doppelblind);</li>
          <li>genügend Teilnehmende, denn die zufällige Zuteilung gleicht Gruppen nur im Schnitt an, und kleine Gruppen können Pech haben.</li>
        </ul>

        <h2>Wenn kein Experiment möglich ist</h2>
        <p>
          Niemand darf per Münzwurf dazu bestimmt werden, dreißig Jahre zu rauchen. Trotzdem beruht
          viel wichtiges Wissen auf Beobachtungsdaten. Dass Rauchen Lungenkrebs verursacht, wurde ab
          den 1950er-Jahren ohne randomisiertes Experiment am Menschen nachgewiesen, durch Belege,
          die zusammenpassten: ein sehr starker Zusammenhang, immer wieder gefunden in verschiedenen
          Bevölkerungen; mehr Rauchen, mehr Risiko; die Ursache vor der Wirkung; sinkendes Risiko
          nach dem Aufhören; ein plausibler biologischer Mechanismus; und keine der vorgeschlagenen Störvariablen konnte das Muster wegerklären.
        </p>
        <div className="callout note">
          <span className="co-title">Fragen an eine Kausalbehauptung</span>
          <p>
            War es ein Experiment oder eine Beobachtung? Falls es eine Beobachtung war: Was unterscheidet die
            Gruppen sonst noch? Könnte die Wirkung die „Ursache“ verursachen? Geht mehr von der
            Ursache mit mehr von der Wirkung einher? Hat jemand dasselbe in anderen Daten gefunden?
          </p>
        </div>
      </>
    ),
    lab: {
      title: "In jeder Gruppe besser, insgesamt schlechter",
      intro: (
        <>
          <p>
            Zwei Behandlungen mit je 400 Patienten. Die vier Genesungsquoten sind die der
            Nierenstein-Studie aus der Lektion, und sie ändern sich nie: A hat die höhere Quote bei
            leichten und bei schweren Fällen. Die Patientenzahlen sind ausgedacht. Du entscheidest,
            wie viele schwere Fälle jede Behandlung bekommt.
          </p>
          <ul>
            <li>Beginne mit gleichen Anteilen schwerer Fälle. Welche Behandlung sieht insgesamt besser aus?</li>
            <li>Gib A vor allem schwere Fälle und B vor allem leichte. Ab wann kippt das Gesamtbild?</li>
            <li>Kannst du A insgesamt mit größerem Vorsprung dastehen lassen, als es ihn innerhalb einer der beiden Fallgruppen hat?</li>
            <li>Welchen Vergleich würde eine zufällige Zuteilung der Patienten ergeben?</li>
          </ul>
        </>
      ),
    },
    extraLab: {
      title: "Wer bekommt die Behandlung?",
      intro: (
        <>
          <p>
            Eine erfundene Studie mit 200 Menschen und einer Behandlung, deren wahre Wirkung du
            einstellst. Die Hälfte der Menschen ist von Anfang an fit und schneidet in jedem Fall
            besser ab. Entweder entscheidet eine Münze, wer behandelt wird, oder die Menschen wählen
            selbst.
          </p>
          <ul>
            <li>Münze, mehrere neue Studien: Wie nah kommt die beobachtete Differenz der wahren Wirkung?</li>
            <li>Lass die Menschen wählen. Um wie viel liegt die Studie nun daneben? Decke die verborgene Größe auf, um zu sehen, warum.</li>
            <li>Setze die wahre Wirkung auf 0 und lass die Menschen wählen. Was würde eine Zeitung berichten?</li>
            <li>Macht die Münze die beiden Gruppen in der Fitness genau gleich oder nur ungefähr?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was ist eine Störvariable?",
        choices: [
          "Eine Größe, die sowohl mit der vermuteten Ursache als auch mit dem Ergebnis zusammenhängt",
          "Ein Messfehler beim Ergebnis",
          "Ein Teilnehmer, der aus der Studie ausscheidet",
          "Eine Größe, die mit nichts anderem zusammenhängt",
        ],
        answer: 0,
        explain: "Weil sie mit der vermuteten Ursache mitläuft und das Ergebnis beeinflusst, hält man ihren Einfluss für den der Ursache.",
      },
      {
        q: "Warum erlaubt die zufällige Zuteilung einen Schluss auf die Ursache?",
        choices: [
          "Weil sie die Stichprobe vergrößert",
          "Weil sie Messfehler beseitigt",
          "Weil sie die Gruppen im Schnitt in allem außer der Behandlung gleich macht",
          "Weil sie ein signifikantes Ergebnis garantiert",
        ],
        answer: 2,
        explain: "Den Zufall kann keine Eigenschaft der Teilnehmenden beeinflussen, ob bekannt oder unbekannt.",
      },
      {
        q: "Behandlung A hat bei leichten wie bei schweren Fällen die höhere Erfolgsquote, insgesamt aber die niedrigere. Wie ist das möglich?",
        choices: [
          "Es ist ein Rechenfehler; mit richtigen Zahlen kann so etwas grundsätzlich nicht vorkommen",
          "A wurde vor allem schweren Fällen gegeben, deren Aussichten ohnehin schlechter sind",
          "Die Stichprobe ist zu klein",
          "Die Erfolgsquoten wurden gerundet",
        ],
        answer: 1,
        explain: "Simpson-Paradoxon: Die Gesamtzahlen vermischen die Wirkung der Behandlung mit der ungleichen Zusammensetzung der Gruppen.",
      },
      {
        q: "Wozu dient eine Placebogruppe?",
        choices: [
          "Um Medikamente zu sparen",
          "Um die Stichprobe zu vergrößern",
          "Um allen Teilnehmenden wenigstens irgendeinen Nutzen aus der Teilnahme zu geben",
          "Um die Erwartung, behandelt zu werden, in beiden Gruppen gleich zu halten",
        ],
        answer: 3,
        explain: "Menschen fühlen sich oft schon besser, weil sie behandelt werden. Das Placebo hält das gleich, sodass der Unterschied dem Medikament zuzuschreiben ist.",
      },
      {
        q: "Eine Beobachtungsstudie findet, dass Menschen, die frühstücken, bessere Noten haben. Was ist der vorsichtigste Schluss?",
        choices: [
          "Beides geht miteinander einher; ob das Frühstück die Ursache ist, können die Daten nicht sagen",
          "Gute Noten machen morgens hungrig",
          "Frühstück verbessert die Noten",
          "Die Korrelation ist bedeutungslos",
        ],
        answer: 0,
        explain: "Familien, die für ein regelmäßiges Frühstück sorgen, können sich in vielem anderen unterscheiden. Es ist eine prüfenswerte Spur, kein Beweis.",
      },
    ],
  },
};

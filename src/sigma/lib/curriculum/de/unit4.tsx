import type { LessonContentDe } from "../localize";

export const unit4De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "confidence-intervals": {
    Theory: () => (
      <>
        <h2>Eine Schätzung braucht eine Spanne</h2>
        <p>
          Eine Stichprobe von 25 Glühlampen brennt im Schnitt 1.180 Stunden. Wie lange halten die
          Lampen der Fabrik? „1.180 Stunden“ ist die beste einzelne Vermutung, eine
          <strong> Punktschätzung</strong>, und sie stimmt fast sicher nicht genau. Eine brauchbare
          Antwort sagt, wie weit sie danebenliegen kann: 1.180 Stunden, plus oder minus 40. Dieser
          Bereich ist ein <strong>Konfidenzintervall</strong> (Vertrauensintervall).
        </p>

        <h2>Das Intervall bauen</h2>
        <p>
          Der Zentrale Grenzwertsatz sagt, dass Stichprobenmittel ungefähr normalverteilt um den
          wahren Mittelwert μ streuen, mit Standardfehler σ/√n. In etwa 95&nbsp;% aller Stichproben landet
          x̄ also innerhalb von zwei Standardfehlern um μ. Dreh diesen Satz um: In etwa 95&nbsp;% aller
          Stichproben liegt μ innerhalb von zwei Standardfehlern um x̄.
        </p>
        <div className="formula">
          x̄ ± t* · s / √n
          <span className="note">Schätzung ± Faktor × Standardfehler; der Teil hinter ± ist die Fehlerspanne</span>
        </div>
        <p>
          Zwei praktische Einzelheiten. Niemand kennt σ, also tritt das s der Stichprobe an seine
          Stelle. Das bringt zusätzliche Unsicherheit, besonders bei kleinen Stichproben, und der
          Faktor muss etwas größer sein als die 1,96 der Normalkurve. Den richtigen Faktor t* liefert
          die <strong>t-Verteilung</strong> mit n − 1 Freiheitsgraden: 2,78 für n = 5, 2,26 für
          n = 10, 2,05 für n = 30, und mit wachsendem n nähert er sich 1,96.
        </p>
        <p>
          Die t-Verteilung wurde 1908 von William Sealy Gosset veröffentlicht, einem Chemiker der
          Guinness-Brauerei in Dublin, der aus kleinen Stichproben, etwa von Gerste, Schlüsse ziehen musste.
          Sein Arbeitgeber erlaubte Angestellten nicht, unter eigenem Namen zu veröffentlichen, also
          zeichnete er als „Student“.
        </p>

        <h2>Was die 95&nbsp;% bedeuten</h2>
        <p>
          Hier ist Sorgfalt nötig. Der wahre Mittelwert μ ist eine feste Zahl. Ein bestimmtes
          Intervall, etwa 1.140 bis 1.220, enthält ihn oder enthält ihn nicht. Zufällig ist die
          Stichprobe und mit ihr das Intervall. Die 95&nbsp;% beschreiben das <strong>Verfahren</strong>:
        </p>
        <div className="callout note">
          <span className="co-title">Das Versprechen eines Konfidenzintervalls</span>
          <p>
            Würde dasselbe Vorgehen mit immer neuen Stichproben wiederholt, enthielten etwa 95&nbsp;% der
            so erzeugten Intervalle den wahren Wert. Du hast eines dieser Intervalle und weißt nicht,
            ob es eines der 95 ist oder eines der 5.
          </p>
        </div>
        <p>
          Der verlockende Satz „Mit 95&nbsp;% Wahrscheinlichkeit liegt der wahre Mittelwert zwischen 1.140
          und 1.220“ sagt etwas anderes, nämlich eine Wahrscheinlichkeit für μ, nachdem man die Daten gesehen hat. Das liefert das Verfahren nicht; eine Aussage dieser Art braucht den bayesschen
          Ansatz aus Einheit 6. Im Alltag führen beide Lesarten oft zu ähnlichen Entscheidungen, aber
          es sind verschiedene Behauptungen, und Prüfungsfragen wie sorgfältige Fachartikel halten
          sie auseinander.
        </p>
        <p>Weitere häufige Fehldeutungen:</p>
        <ul>
          <li>Das Intervall enthält nicht 95&nbsp;% der <em>Daten</em>. Es geht um den Mittelwert, und es ist viel schmaler als die Daten.</li>
          <li>Es sagt nicht, dass 95&nbsp;% künftiger Stichprobenmittel hineinfallen.</li>
          <li>Es deckt nur den Stichprobenfehler ab. Die Verzerrung einer schlechten Stichprobe ist nicht enthalten, und keine Formel findet sie.</li>
        </ul>

        <h2>Breite</h2>
        <p>
          Drei Dinge bestimmen die Breite. Mehr Streuung in den Daten: breiter. Größere Stichproben:
          schmaler, aber nur mit √n, also viermal so viele Daten für die halbe Breite. Höheres
          Konfidenzniveau: breiter. Ein 99-%-Intervall muss länger sein als ein 95-%-Intervall, weil
          es seltener danebenliegen soll. Sicherheit und Genauigkeit werden gegeneinander getauscht;
          eine Aussage wie „zwischen 0 und 100.000 Stunden“ ist sehr sicher und nutzlos.
        </p>

        <h2>Intervalle für Anteile</h2>
        <p>
          Für einen Anteil aus einer Umfrage gilt dasselbe Muster mit dem Standardfehler
          √(p̂(1 − p̂)/n). Für Anteile nahe ein halb ergibt das eine 95-%-Fehlerspanne von rund 1/√n:
          etwa ±&nbsp;3 Prozentpunkte bei 1.000 Befragten. Ein Vorsprung von einem Punkt ist in einer
          solchen Umfrage kein Vorsprung.
        </p>
        <p>
          Das Verfahren setzt eine Zufallsstichprobe voraus und bei kleinem n Daten, die nicht stark
          schief sind. Das Labor zeigt, was aus dem Versprechen wird, wenn die zweite Annahme nicht
          gilt.
        </p>
      </>
    ),
    lab: {
      title: "Hundert Intervalle",
      intro: (
        <>
          <p>
            Jeder senkrechte Strich ist ein Konfidenzintervall aus einer eigenen Zufallsstichprobe.
            Die waagerechte Linie ist der wahre Mittelwert, den das Labor kennt und ein Forscher
            nicht kennen würde. Intervalle, die ihn verfehlen, sind rot. Jeder Druck auf die
            Schaltfläche zieht 100 neue Stichproben und zählt sie zur laufenden Summe.
          </p>
          <ul>
            <li>Glockenförmige Grundgesamtheit, 95&nbsp;%: Wie viele von 100 Intervallen liegen daneben? Ziehe neue Serien, bis sich der laufende Anteil beruhigt.</li>
            <li>Sieht man einem Intervall an, ob es eines derer ist, die danebenliegen?</li>
            <li>Ändere das Niveau auf 80&nbsp;% und auf 99&nbsp;%. Was geschieht mit der Breite und mit der Zahl der Fehlgriffe?</li>
            <li>Nun die schiefe Grundgesamtheit mit n = 5. Hält das Verfahren sein Versprechen? Und mit n = 100?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was sagt „95\u00a0% Konfidenz“ über ein Konfidenzintervall aus?",
        choices: [
          "95\u00a0% der Daten liegen im Intervall",
          "Der wahre Wert liegt mit 95\u00a0% Wahrscheinlichkeit in diesem Intervall",
          "Das Verfahren liefert Intervalle, die den wahren Wert in etwa 95\u00a0% der Wiederholungen enthalten",
          "95\u00a0% künftiger Stichprobenmittel fallen in das Intervall",
        ],
        answer: 2,
        explain: "Die Prozentzahl gehört zum Verfahren. Ein einzelnes Intervall enthält den wahren Wert oder nicht.",
      },
      {
        q: "Eine Stichprobe wird viermal so groß gemacht; alles andere bleibt. Was geschieht mit der Breite des Intervalls?",
        choices: ["Sie halbiert sich ungefähr", "Sie schrumpft auf ein Viertel", "Sie bleibt gleich", "Sie verdoppelt sich"],
        answer: 0,
        explain: "Der Standardfehler fällt mit √n, und √4 = 2.",
      },
      {
        q: "Warum ist der Faktor t* bei kleinen Stichproben größer als 1,96?",
        choices: [
          "Weil kleine Stichproben immer zu einer Seite verzerrt sind",
          "Weil die Grundgesamtheit kleiner ist",
          "Weil der Mittelwert schwerer zu berechnen ist",
          "Weil s nur eine unsichere Schätzung für σ ist",
        ],
        answer: 3,
        explain: "σ durch s zu ersetzen bringt Unsicherheit; die t-Verteilung gleicht das mit einem größeren Faktor aus.",
      },
      {
        q: "Aus denselben Daten werden ein 99-%- und ein 95-%-Intervall berechnet. Was stimmt?",
        choices: [
          "Beide sind gleich breit",
          "Das 99-%-Intervall ist breiter",
          "Das 99-%-Intervall ist schmaler",
          "Es hängt vom Mittelwert ab",
        ],
        answer: 1,
        explain: "Um seltener danebenzuliegen, muss das Intervall einen größeren Bereich abdecken.",
      },
      {
        q: "Eine Umfrage unter 1.000 zufällig gewählten Menschen ergibt 31\u00a0% für Partei A und 30\u00a0% für Partei B. Was ist die vernünftige Lesart?",
        choices: [
          "A liegt vorn",
          "B wird aufholen",
          "Bei einer Fehlerspanne von etwa ±\u00a03 Punkten kann die Umfrage nicht sagen, wer vorn liegt",
          "Die Umfrage muss ungültig sein, weil die beiden Anteile zusammen bei Weitem nicht 100\u00a0% ergeben",
        ],
        answer: 2,
        explain: "Die Fehlerspanne für n = 1.000 beträgt etwa 3 Prozentpunkte; ein Abstand von 1 Punkt liegt deutlich innerhalb dieser Spanne.",
      },
    ],
    problems: [
      {
        prompt: "Eine Stichprobe mit n = 25 hat Mittelwert 50 und Standardabweichung s = 10. Wie groß ist mit t* = 2,064 die Fehlerspanne des 95-%-Intervalls?",
        answer: 4.128,
        unit: "",
        tolerancePct: 1,
        hint: "Fehlerspanne = t* · s / √n.",
        explain: "2,064 · 10 / 5 = 4,128. Das Intervall ist 50 ±\u00a04,13.",
      },
      {
        prompt: "In einer Zufallsumfrage mit n = 600 sagen 40\u00a0% Ja. Wie groß ist die 95-%-Fehlerspanne als Dezimalzahl? Benutze 1,96 · √(p̂(1 − p̂)/n).",
        answer: 0.0392,
        unit: "",
        tolerancePct: 2,
        hint: "0,4 · 0,6 / 600 = 0,0004, und die Wurzel daraus ist 0,02.",
        explain: "1,96 · 0,02 = 0,0392, etwa ±\u00a03,9 Prozentpunkte.",
      },
      {
        prompt: "Eine Studie mit n = 100 hat eine Fehlerspanne von 6. Wie groß muss n für eine Fehlerspanne von 3 sein, wenn sonst alles gleich bleibt?",
        answer: 400,
        unit: "",
        hint: "Die halbe Fehlerspanne braucht die vierfache Stichprobe.",
        explain: "Die Fehlerspanne fällt mit √n: 100 · 4 = 400.",
      },
    ],
  },

  /* ================================================================ */
  "hypothesis-tests": {
    Theory: () => (
      <>
        <h2>Könnte es Zufall sein?</h2>
        <p>
          Zehn Menschen lernen eine Wortliste und halten ein Nickerchen; zehn andere bleiben wach.
          Eine Stunde später erinnert sich die Nickerchen-Gruppe im Schnitt an 4,9 Wörter mehr. Hilft
          ein Nickerchen dem Gedächtnis? Bevor man antwortet, muss eine langweiligere Erklärung ausgeräumt werden: Menschen sind verschieden, und teilt man zwanzig Menschen zufällig in zwei
          Gruppen, unterscheiden sich die Gruppenmittelwerte ein wenig, auch wenn überhaupt niemand
          schläft.
        </p>
        <p>
          Ein Hypothesentest macht aus dieser Sorge eine Rechnung. Er hat die Logik eines
          Widerspruchsbeweises, abgemildert durch Wahrscheinlichkeit.
        </p>
        <ol>
          <li>Formuliere die <strong>Nullhypothese</strong> H₀: Es ist nichts los. Das Nickerchen macht keinen Unterschied; der beobachtete Unterschied ist Zufall.</li>
          <li>Ermittle, welche Unterschiede der Zufall allein hervorbrächte, wenn H₀ wahr wäre.</li>
          <li>Sieh nach, wo der beobachtete Unterschied unter ihnen liegt.</li>
        </ol>

        <h2>Die Etiketten mischen</h2>
        <p>
          Schritt 2 braucht keine Formel. Wenn das Nickerchen nichts bewirkt, sind die Etiketten
          „Nickerchen“ und „kein Nickerchen“ beliebige Aufkleber auf zwanzig Ergebnissen. Schreib
          also die zwanzig Ergebnisse auf Karten, mische, verteile je zehn auf zwei Stapel und
          notiere die Differenz der Mittelwerte. Wiederhole das einige tausend Male. Das Ergebnis ist
          ein Bild einer Welt, in der H₀ gilt: Die Differenzen häufen sich um null, und große sind
          selten. Das ist ein <strong>Permutationstest</strong>.
        </p>

        <h2>Der p-Wert</h2>
        <div className="formula">
          p = P( ein mindestens so extremes Ergebnis wie das beobachtete | H₀ ist wahr )
        </div>
        <p>
          Im Bild des Mischens ist der <strong>p-Wert</strong> einfach der Anteil der Mischungen,
          deren Differenz mindestens so groß ist wie die echte. Ein kleines p sagt: Wäre nichts los,
          wären Daten wie diese selten. Das spricht gegen H₀. Ein großes p sagt, die Daten sind von
          der Art, die der Zufall ständig hervorbringt.
        </p>
        <p>
          Klassische Tests wie der t-Test kommen durch eine Formel statt durch Mischen zur selben
          Zahl: Sie teilen die beobachtete Differenz durch ihren Standardfehler und schlagen das
          Ergebnis in der t-Verteilung nach. Das Labor zeigt beides nebeneinander.
        </p>
        <div className="callout warn">
          <span className="co-title">Was ein p-Wert nicht ist</span>
          <p>
            Er ist <strong>nicht</strong> die Wahrscheinlichkeit, dass die Nullhypothese wahr ist,
            und 1 − p ist nicht die Wahrscheinlichkeit, dass der Effekt echt ist. Der p-Wert wird
            <em> unter der Annahme</em> von H₀ berechnet; er kann nicht zugleich sagen, wie
            wahrscheinlich H₀ ist. Das wäre
            P(H₀ | Daten), und der p-Wert ist eine Aussage der Art P(Daten | H₀): die
            Wahrscheinlichkeit mindestens so extremer Daten, wenn H₀ gilt. Die
            Lektion über bedingte Wahrscheinlichkeit hat gezeigt, wie verschieden zwei solche Zahlen
            sein können.
          </p>
        </div>
        <p>Ebenso wenig misst p die Größe oder Bedeutung eines Effekts, und ein großes p beweist nicht, dass es keinen Effekt gibt. Fehlende Belege sind kein Beleg für das Fehlen, am wenigsten in einer kleinen Studie.</p>

        <h2>Die Schwelle 0,05</h2>
        <p>
          Oft wird vorab eine Schwelle α festgelegt, das Signifikanzniveau, und ein Ergebnis mit p unter α heißt
          <strong> statistisch signifikant</strong>. Die übliche Wahl ist α = 0,05. Sie ist eine
          Konvention ohne tiefere Begründung. Ronald Fisher schlug 1925 in einem Handbuch für
          Forschende eins von zwanzig als bequeme Grenze vor, und der Vorschlag verfestigte sich zur
          Gewohnheit. (Fisher prägte die moderne Statistik wie wenige andere; er war auch
          überzeugter Eugeniker.) Fächer, die es sich leisten können, verwenden viel strengere
          Schwellen: Die Teilchenphysik verlangt fünf Standardabweichungen, bevor sie eine Entdeckung
          verkündet.
        </p>
        <p>
          „Signifikant“ ist hier ein Fachwort. Es bedeutet „so extreme Daten wären selten, wenn H₀
          wahr wäre“, nicht „groß“ und nicht „wichtig“. p = 0,049 und p = 0,051 sind praktisch
          derselbe Beleg, und kein vernünftiger Schluss sollte zwischen ihnen kippen. Ein guter
          Bericht nennt die geschätzte Größe des Effekts mit einem Konfidenzintervall und den p-Wert,
          kein bloßes Urteil. 2016 hielt es die American Statistical Association für nötig, eine
          Stellungnahme zu veröffentlichen, die Forschende an genau diese Punkte erinnert.
        </p>

        <h2>Tests und Intervalle</h2>
        <p>
          Die beiden Werkzeuge stimmen überein. Enthält das 95-%-Konfidenzintervall für eine
          Differenz die 0 nicht, liefert der Test auf „kein Unterschied“ p &lt; 0,05, und umgekehrt.
          Das Intervall sagt mehr: Es zeigt, welche Effektstärken mit den Daten verträglich sind.
        </p>
      </>
    ),
    lab: {
      title: "Misch die Etiketten",
      intro: (
        <>
          <p>
            Ein erfundenes Experiment: gemerkte Wörter von zehn Menschen mit Nickerchen und zehn
            ohne. Jedes Mischen verteilt dieselben zwanzig Ergebnisse zufällig auf zwei neue Gruppen
            und trägt die Differenz ihrer Mittelwerte in das Histogramm rechts ein.
          </p>
          <ul>
            <li>Mische einmal, mehrmals, und beobachte die unteren Reihen. Wie groß sind die Differenzen, die der Zufall hervorbringt?</li>
            <li>Mische 1.000-mal. Wie viele Mischungen sind mindestens so extrem wie das echte Experiment?</li>
            <li>Vergleiche deinen p-Wert mit dem des t-Tests.</li>
            <li>Wechsle zu „Kein echter Unterschied“ und ziehe mehrmals neue Daten. Wie oft bekommst du trotzdem einen p-Wert unter 0,05?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was behauptet die Nullhypothese üblicherweise?",
        choices: [
          "Dass die Idee der Forscherin stimmt und der Effekt echt ist",
          "Dass es keinen Effekt gibt und jeder Unterschied Zufall ist",
          "Dass die Stichprobe zu klein ist",
          "Dass der Effekt mindestens 5\u00a0% beträgt",
        ],
        answer: 1,
        explain: "H₀ ist die langweilige Erklärung, gegen die die Daten ankommen müssen.",
      },
      {
        q: "Eine Studie meldet p = 0,03. Was bedeutet das?",
        choices: [
          "Die Nullhypothese ist mit 3\u00a0% Wahrscheinlichkeit wahr",
          "Der Effekt ist mit 97\u00a0% Wahrscheinlichkeit echt",
          "Der Effekt ist 3\u00a0% groß",
          "Gäbe es keinen Effekt, kämen mindestens so extreme Daten in etwa 3\u00a0% der Studien vor",
        ],
        answer: 3,
        explain: "Der p-Wert wird unter der Annahme berechnet, dass H₀ gilt. Er ist nicht die Wahrscheinlichkeit von H₀.",
      },
      {
        q: "Was wird bei einem Permutationstest wiederholt getan?",
        choices: [
          "Die Gruppenetiketten werden zufällig auf die beobachteten Werte verteilt",
          "Es werden neue Teilnehmer angeworben, und das ganze Experiment wird wiederholt",
          "Ausreißer werden entfernt",
          "Die beobachtete Differenz wird verdoppelt",
        ],
        answer: 0,
        explain: "Ist H₀ wahr, sind die Etiketten beliebig; sie neu zu mischen zeigt, was der Zufall allein hervorbringt.",
      },
      {
        q: "Woher kommt die Schwelle 0,05?",
        choices: [
          "Sie folgt aus dem Zentralen Grenzwertsatz",
          "Sie ist der kleinste p-Wert, der sich aus einer Stichprobe überhaupt berechnen lässt",
          "Sie ist eine Konvention, die auf einen Vorschlag von Fisher zurückgeht",
          "Sie ist für medizinische Studien gesetzlich festgelegt",
        ],
        answer: 2,
        explain: "Eins von zwanzig wurde als bequeme Grenze vorgeschlagen und blieb. Andere Fächer verwenden andere Schwellen.",
      },
      {
        q: "Eine kleine Studie findet p = 0,40 für eine neue Unterrichtsmethode. Was darf man schließen?",
        choices: [
          "Die Daten sind mit „kein Effekt“ verträglich, aber ein Effekt ist nicht ausgeschlossen",
          "Die Methode wirkt mit 60\u00a0% Wahrscheinlichkeit",
          "Es ist gezeigt, dass die Methode nicht wirkt",
          "Die Studie wurde fehlerhaft durchgeführt",
        ],
        answer: 0,
        explain: "Ein großes p heißt, die Daten sprechen nicht gegen H₀. Eine kleine Studie kann einen echten Effekt leicht verfehlen.",
      },
    ],
  },

  /* ================================================================ */
  "power-and-pitfalls": {
    Theory: () => (
      <>
        <h2>Zwei Arten von Fehlern</h2>
        <p>Ein Test endet mit einer Entscheidung, und eine Entscheidung kann auf zwei Arten falsch sein.</p>
        <table>
          <thead>
            <tr><th></th><th>In Wahrheit: kein Effekt</th><th>In Wahrheit: ein Effekt</th></tr>
          </thead>
          <tbody>
            <tr><td>Test sagt „signifikant“</td><td><strong>Fehler 1. Art</strong> (Fehlalarm)</td><td>richtig</td></tr>
            <tr><td>Test sagt „nicht signifikant“</td><td>richtig</td><td><strong>Fehler 2. Art</strong> (übersehen)</td></tr>
          </tbody>
        </table>
        <p>
          Die Wahrscheinlichkeit eines Fehlers 1. Art, wenn es keinen Effekt gibt, ist die gewählte
          Schwelle α: Bei α = 0,05 fällt jeder zwanzigste Test auf einen nicht vorhandenen Effekt
          „signifikant“ aus. Die Wahrscheinlichkeit eines Fehlers 2. Art heißt β. Diese Sicht auf
          Tests, als Entscheidungen mit zwei Fehlerraten, entwickelten Jerzy Neyman und Egon Pearson
          um 1930.
        </p>
        <p>
          Die beiden Fehler lassen sich nur gegeneinander tauschen. Ein strengeres α bedeutet weniger Fehlalarme und mehr Übersehenes, wie bei einem Rauchmelder, den man unempfindlicher einstellt. Welcher Fehler
          schlimmer ist, hängt vom Fall ab: eine gefährliche Nebenwirkung zu übersehen oder wegen
          einer harmlosen Alarm zu schlagen?
        </p>

        <h2>Teststärke</h2>
        <p>
          Die <strong>Teststärke</strong> (Power) eines Tests ist die Wahrscheinlichkeit, dass er
          einen Effekt entdeckt, den es wirklich gibt: 1 − β. Sie hängt von drei Dingen ab.
        </p>
        <ul>
          <li>Von der <strong>Effektstärke</strong>. Große Effekte sind leicht zu sehen. Ein übliches Maß ist Cohens d, die Differenz der beiden Mittelwerte geteilt durch die Standardabweichung.</li>
          <li>Vom <strong>Stichprobenumfang</strong>. Mehr Daten bedeuten einen kleineren Standardfehler, also hebt sich derselbe Effekt deutlicher ab.</li>
          <li>Von der Schwelle α. Eine strengere Schwelle kostet Teststärke.</li>
        </ul>
        <p>
          Üblicherweise plant man eine Studie auf eine Teststärke von 80&nbsp;%. Für einen mittleren Effekt von d = 0,5 bei α = 0,05 braucht man dafür etwa 64 Menschen je Gruppe; für einen kleinen
          Effekt von d = 0,2 etwa 400 je Gruppe. Viele veröffentlichte Studien sind weit kleiner.
          Eine Studie mit zu geringer Teststärke ist eine schlechte Wette: Sie wird einen echten
          Effekt vermutlich übersehen, und wenn sie doch einen signifikanten meldet, ist die
          Schätzung meist übertrieben, weil in einer kleinen Studie nur ein ungewöhnlich großes
          Zufallsergebnis die Schwelle überspringt.
        </p>

        <h2>Viele Tests</h2>
        <p>
          Ein Test auf einen nicht vorhandenen Effekt schlägt mit Wahrscheinlichkeit 0,05 falschen
          Alarm. Zwanzig solche Tests ergeben mit Wahrscheinlichkeit 1 − 0,95²⁰ ≈ 0,64 mindestens
          einen Fehlalarm. Wer genug testet, findet etwas „Signifikantes“.
        </p>
        <p>
          Das geschieht offen, wenn eine Studie zwanzig Zielgrößen misst, und verdeckt, wenn jemand
          verschiedene Untergruppen, verschiedene Ausreißerregeln und verschiedene Abbruchzeitpunkte
          ausprobiert und die Fassung berichtet, die funktioniert hat. Das zweite heißt
          <strong> p-Hacking</strong>, und wer es tut, empfindet es selten als Betrug. Zusammen mit
          der Gewohnheit von Fachzeitschriften, signifikante Ergebnisse zu drucken und den Rest in
          der Schublade zu lassen (<strong>Publikationsverzerrung</strong>), ist es ein Hauptgrund
          dafür, dass sich viele aufsehenerregende Befunde nicht wieder zeigten, als andere Gruppen
          die Studien wiederholten.
        </p>
        <p>Es gibt Gegenmittel. Hypothese und Auswertung aufschreiben, bevor Daten gesammelt werden (Präregistrierung). Die Zahl der Tests berücksichtigen, am einfachsten, indem man α durch diese Zahl teilt (Bonferroni-Korrektur). Ein einzelnes überraschendes Ergebnis als Spur behandeln, bis es repliziert wurde.</p>

        <h2>Signifikant heißt nicht wichtig</h2>
        <p>
          Mit einer genügend großen Stichprobe wird jeder Unterschied signifikant, der nicht exakt
          null ist. Eine Studie mit 200.000 Menschen mag mit p &lt; 0,001 finden, dass eine Diät das
          Gewicht um 80 Gramm senkt. Der Effekt ist echt und belanglos. Umgekehrt kann
          eine kleine Studie die Signifikanz für einen Effekt verfehlen, der sehr viel ausmachen
          würde.
        </p>
        <div className="callout note">
          <span className="co-title">Drei Fragen an jedes Ergebnis</span>
          <p>
            Wie groß ist der Effekt, in Einheiten, die etwas bedeuten? Wie genau ist er bekannt (das
            Konfidenzintervall)? Und wie viele andere Vergleiche wurden unterwegs angestellt? Der
            p-Wert allein beantwortet keine davon.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Zwanzig Tests auf nichts",
      intro: (
        <>
          <p>
            Jede Kachel ist ein Test, der zwei Gruppen aus derselben Grundgesamtheit vergleicht; hier
            ist also jede Nullhypothese wahr und jedes „signifikante“ Ergebnis ein Fehlalarm. Jeder
            Druck auf die Schaltfläche führt 20 neue Tests durch und zählt sie zu den Summen.
          </p>
          <ul>
            <li>Führe zehn Serien durch. In wie vielen ist mindestens eine Kachel signifikant?</li>
            <li>Welcher Anteil aller einzelnen Tests ist signifikant? Welcher Zahl nähert er sich?</li>
            <li>Wechsle zu „0,05 aufgeteilt auf 20 Tests“. Was geschieht mit den Serien mit einer Entdeckung?</li>
            <li>Was würde diese Korrektur kosten, wenn einer der zwanzig Effekte echt wäre?</li>
          </ul>
        </>
      ),
    },
    extraLab: {
      title: "Tausend Experimente",
      intro: (
        <>
          <p>
            Diesmal gibt es einen echten Effekt, dessen Größe du einstellst. Tausend Experimente
            werden simuliert; das Histogramm zeigt ihre p-Werte, die Kurve die Teststärke für jede
            Gruppengröße.
          </p>
          <ul>
            <li>Mit d = 0,5 und 64 je Gruppe: Welcher Anteil der Experimente findet den Effekt?</li>
            <li>Verkleinere die Gruppen auf 20. Wie viele Experimente übersehen nun einen Effekt, der wirklich da ist?</li>
            <li>Setze d auf 0. Welche Form hat das Histogramm der p-Werte, und welcher Anteil liegt unter α?</li>
            <li>Wie viele Menschen je Gruppe braucht d = 0,2 für 80&nbsp;% Teststärke? Reicht der Schieberegler so weit?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was ist ein Fehler 1. Art?",
        choices: [
          "Einen Effekt signifikant zu nennen, obwohl es keinen gibt",
          "Einen vorhandenen Effekt zu übersehen, weil die Studie zu klein war",
          "Eine zu kleine Stichprobe zu verwenden",
          "Den p-Wert falsch zu berechnen",
        ],
        answer: 0,
        explain: "Der Fehlalarm. Seine Wahrscheinlichkeit, wenn es keinen Effekt gibt, ist α.",
      },
      {
        q: "Was bedeutet eine Teststärke von 80\u00a0%?",
        choices: [
          "80\u00a0% der signifikanten Ergebnisse sind wahr",
          "Die Nullhypothese ist mit 80\u00a0% Wahrscheinlichkeit falsch",
          "Der Effekt erklärt 80\u00a0% der Schwankung",
          "Gibt es den angenommenen Effekt, entdeckt ihn die Studie mit 80\u00a0% Wahrscheinlichkeit",
        ],
        answer: 3,
        explain: "Teststärke ist P(signifikant | Effekt vorhanden) = 1 − β.",
      },
      {
        q: "Eine Studie prüft 20 voneinander unabhängige Zielgrößen bei α = 0,05, und in Wahrheit wirkt nichts. Wie wahrscheinlich ist mindestens ein signifikantes Ergebnis?",
        choices: ["Etwa 5\u00a0%", "Etwa 64\u00a0%", "Etwa 20\u00a0%", "Genau 100\u00a0%"],
        answer: 1,
        explain: "1 − 0,95²⁰ ≈ 0,64.",
      },
      {
        q: "Eine Studie mit 200.000 Menschen findet einen hochsignifikanten Effekt (p < 0,001). Was sagt das über die Größe des Effekts?",
        choices: [
          "Er muss groß sein",
          "Er muss medizinisch wichtig sein, sonst wäre er nicht so deutlich entdeckt worden",
          "Nichts; bei so vielen Menschen wird auch ein winziger Effekt signifikant",
          "Er beträgt genau 0,1\u00a0%",
        ],
        answer: 2,
        explain: "In der Signifikanz stecken Effektstärke und Stichprobenumfang zugleich. Frage immer nach der Effektstärke selbst.",
      },
      {
        q: "Welche Maßnahme erhöht die Teststärke einer geplanten Studie, ohne die Fehlalarmrate zu erhöhen?",
        choices: [
          "α von 0,05 auf 0,10 anheben",
          "Die Stichprobe vergrößern",
          "Mehr Zielgrößen prüfen",
          "Aufhören, sobald p unter 0,05 fällt",
        ],
        answer: 1,
        explain: "Mehr Daten verkleinern den Standardfehler. Die anderen Antworten erkaufen scheinbaren Erfolg mit mehr Fehlalarmen.",
      },
    ],
  },
};

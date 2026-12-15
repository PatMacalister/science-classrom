import type { LessonContentDe } from "../localize";

export const unit6De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "bayesian-thinking": {
    Theory: () => (
      <>
        <h2>Eine bedingte Wahrscheinlichkeit umdrehen</h2>
        <p>
          Die Lektion über bedingte Wahrscheinlichkeit endete mit einer Tabelle aus tausend Menschen.
          Sie lieferte P(krank | positiv) aus den drei Zahlen, die tatsächlich bekannt sind: wie
          häufig die Krankheit ist und wie sich der Test bei Kranken und bei Gesunden verhält. Die
          Tabelle ist ein Sonderfall einer Regel, die die beiden Richtungen einer bedingten
          Wahrscheinlichkeit verbindet:
        </p>
        <div className="formula">
          P(H | D) = P(D | H) · P(H) / P(D)
          <span className="note">H: eine Hypothese · D: die beobachteten Daten</span>
        </div>
        <p>
          Das ist der <strong>Satz von Bayes</strong>. Benannt ist er nach Thomas Bayes, einem
          englischen Pfarrer, dessen Aufsatz zum Thema 1763 erschien, zwei Jahre nach seinem Tod,
          herausgegeben von seinem Freund Richard Price. Pierre-Simon Laplace fand die Regel
          unabhängig davon und machte sie zu einem Arbeitswerkzeug.
        </p>

        <h2>Prior, Likelihood, Posterior</h2>
        <p>Jedes Stück der Formel hat einen Namen und eine Aufgabe.</p>
        <ul>
          <li>P(H) ist der <strong>Prior</strong> (die A-priori-Wahrscheinlichkeit): wie plausibel die Hypothese vor diesen Daten war. Im Testbeispiel die Basisrate.</li>
          <li>P(D | H) ist die <strong>Likelihood</strong>: wie gut die Hypothese die Daten vorhersagt, die man gesehen hat.</li>
          <li>P(H | D) ist der <strong>Posterior</strong> (die A-posteriori-Wahrscheinlichkeit): wie plausibel die Hypothese danach ist.</li>
        </ul>
        <p>
          Der Nenner P(D) sorgt nur dafür, dass die Posteriors aller konkurrierenden Hypothesen
          zusammen 1 ergeben. In Worten: <em>Der Posterior ist proportional zu Prior mal
          Likelihood</em>. Belege verschieben die Überzeugung zu den Hypothesen hin, die sie gut
          vorhergesagt haben. Eine Hypothese, die von vornherein sehr unplausibel war, braucht starke
          Belege, und das ist wieder die Lehre von der Basisrate.
        </p>
        <p>
          Und der Vorgang wiederholt sich. Der Posterior von heute ist der Prior von morgen. Die
          Überzeugung wird Stück für Stück angepasst, während Daten eintreffen, und die Reihenfolge,
          in der sie eintreffen, spielt keine Rolle.
        </p>

        <h2>Eine Münze mit unbekannter Schlagseite</h2>
        <p>
          Jemand gibt dir eine Münze, die verbogen sein könnte. Ihre Chance auf Kopf könnte irgendwo
          zwischen 0 und 1 liegen. Statt zweier Hypothesen gibt es nun einen ganzen Bereich, und der
          Prior ist eine Kurve über diesem Bereich. Eine flache Kurve sagt „keine Ahnung“; ein Hügel
          um 0,5 sagt „vermutlich eine gewöhnliche Münze“.
        </p>
        <p>
          Jeder Wurf formt die Kurve um. Kopf multipliziert sie mit der Chance auf Kopf und schiebt
          Gewicht nach rechts; Zahl schiebt nach links. Nach einer Handvoll Würfen ist die Kurve
          breit und erinnert sich noch an den Prior. Nach Hunderten ist sie ein schmaler Gipfel nahe
          dem beobachteten Anteil von Kopf, und Leute, die mit sehr verschiedenen Priors begonnen
          haben, sind sich am Ende einig. Bei wenig Daten zählt der Prior; bei vielen gewinnen die
          Daten.
        </p>
        <p>
          Bei flachem Prior ist der Posterior-Mittelwert nach h-mal Kopf in n Würfen (h + 1) / (n + 2).
          Nach dreimal Kopf in drei Würfen sind das 0,8, nicht 1: eine vernünftige Scheu davor, aus drei Würfen Gewissheit abzuleiten.
        </p>

        <h2>Glaubwürdigkeitsintervalle</h2>
        <p>
          Das Intervall, das die mittleren 95&nbsp;% der Posterior-Kurve enthält, ist ein
          <strong> Glaubwürdigkeitsintervall</strong> (Kredibilitätsintervall). Für dieses Intervall stimmt der
          Satz, der bei Konfidenzintervallen verboten war: Bei gegebenem Prior und gegebenen Daten
          liegt die Chance auf Kopf mit 95&nbsp;% Wahrscheinlichkeit in diesem Intervall.
        </p>
        <table>
          <thead>
            <tr><th></th><th>Klassisch (frequentistisch)</th><th>Bayessch</th></tr>
          </thead>
          <tbody>
            <tr><td>Der unbekannte Wert ist</td><td>fest; nur die Daten sind zufällig</td><td>durch eine Wahrscheinlichkeitskurve beschrieben</td></tr>
            <tr><td>Wahrscheinlichkeit heißt</td><td>Häufigkeit auf lange Sicht</td><td>Grad der Überzeugung</td></tr>
            <tr><td>Braucht einen Prior</td><td>nein</td><td>ja</td></tr>
            <tr><td>95&nbsp;% beziehen sich auf</td><td>das Verfahren über viele Wiederholungen</td><td>dieses Intervall, bei gegebenem Prior und gegebenen Daten</td></tr>
          </tbody>
        </table>
        <p>
          Der Preis der direkten Aussage ist der Prior. Zwei Menschen mit verschiedenen Priors
          erhalten aus denselben Daten verschiedene Posteriors, und Kritiker nennen das subjektiv.
          Verteidiger antworten, dass die Annahmen wenigstens auf dem Tisch liegen und dass eine gute
          Auswertung zeigt, wie stark der Schluss von ihnen abhängt. Mit reichlich Daten kommen beide
          Schulen meist zu fast denselben Zahlen. Beide sind im täglichen Gebrauch, die bayessche zum
          Beispiel in Spamfiltern und bei der Bewertung medizinischer Tests.
        </p>
        <div className="callout note">
          <span className="co-title">Eine Gewohnheit, die sich lohnt</span>
          <p>
            Auch ganz ohne Rechnung ist der Satz von Bayes eine gute Denkgewohnheit. Bevor du einen neuen
            Beleg beurteilst, frage: Wie plausibel war das vorher? Wie viel wahrscheinlicher ist
            dieser Beleg, wenn die Behauptung stimmt, als wenn sie falsch ist? Überraschende
            Behauptungen brauchen Belege, die auf anderem Weg schwer zu bekommen wären.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Eine Münze mit unbekannter Schlagseite",
      intro: (
        <>
          <p>
            Die gestrichelte Kurve ist die Überzeugung über die Chance der Münze auf Kopf vor jedem
            Wurf, die durchgezogene die Überzeugung nach den bisherigen Würfen, mit schattierten
            mittleren 95&nbsp;%. Die grüne Linie ist die wirkliche Chance der Münze, die du einstellen
            kannst und die der „Beobachter“ nicht kennt.
          </p>
          <ul>
            <li>Flacher Prior: Wirf einmal und noch einmal und beobachte die Kurve nach jedem der ersten fünf Würfe.</li>
            <li>Gehe auf 100 und dann auf 1.000 Würfe. Wie ändert sich die Breite des Glaubwürdigkeitsintervalls?</li>
            <li>Gehe zurück auf 0, wähle „Vermutlich fair“ und wirf 10-mal. Wie unterscheidet sich die Kurve vom flachen Start? Und nach 1.000?</li>
            <li>Liegt der wirkliche Wert im 95-%-Intervall? Probiere mehrere neue Wurfserien.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was ist der Prior im Satz von Bayes?",
        choices: [
          "Die Wahrscheinlichkeit der Daten, wenn die Hypothese stimmt",
          "Die Plausibilität der Hypothese vor den neuen Daten",
          "Die Plausibilität der Hypothese nach den neuen Daten",
          "Die Wahrscheinlichkeit der Daten unter allen Hypothesen zusammen",
        ],
        answer: 1,
        explain: "Prior: vorher. Likelihood: wie gut die Hypothese die Daten vorhersagt. Posterior: nachher.",
      },
      {
        q: "Zwei Beobachter beginnen mit sehr verschiedenen Priors und sehen dann dieselben 1.000 Münzwürfe. Was geschieht mit ihren Posteriors?",
        choices: [
          "Sie bleiben so weit auseinander wie die Priors",
          "Sie entfernen sich weiter voneinander",
          "Sie werden fast gleich",
          "Sie werden flach",
        ],
        answer: 2,
        explain: "Bei vielen Daten beherrscht die Likelihood das Ergebnis, und der Prior zählt kaum noch.",
      },
      {
        q: "Eine Münze mit flachem Prior zeigt in drei Würfen dreimal Kopf. Wie groß ist der Posterior-Mittelwert für ihre Chance auf Kopf?",
        choices: ["0,8", "1", "0,5", "0,75"],
        answer: 0,
        explain: "(h + 1) / (n + 2) = 4 / 5 = 0,8.",
      },
      {
        q: "Welche Aussage über ein 95-%-Glaubwürdigkeitsintervall stimmt?",
        choices: [
          "Es enthält 95\u00a0% der Daten",
          "Es ist grundsätzlich immer schmaler als ein Konfidenzintervall, das aus denselben Daten berechnet wurde",
          "Es braucht keine Annahmen",
          "Bei gegebenem Prior und gegebenen Daten liegt der unbekannte Wert mit 95\u00a0% Wahrscheinlichkeit darin",
        ],
        answer: 3,
        explain: "Diese direkte Aussage bietet der bayessche Ansatz, um den Preis, einen Prior angeben zu müssen.",
      },
      {
        q: "Eine Studie meldet schwache Belege für eine Behauptung, die gut geprüftem Wissen widerspricht. Was rät bayessches Denken?",
        choices: [
          "Die Behauptung annehmen, denn Beleg ist Beleg",
          "Die Studie ignorieren, denn Priors ändern sich nie",
          "Die Überzeugung ein wenig verschieben; eine sehr unplausible Behauptung braucht starke Belege",
          "Warten, bis der p-Wert unter 0,05 fällt",
        ],
        answer: 2,
        explain: "Der Posterior verbindet Prior und Likelihood. Schwache Belege bewegen einen starken Prior nur wenig.",
      },
    ],
  },

  /* ================================================================ */
  "reading-statistics": {
    Theory: () => (
      <>
        <h2>Zahlen mit einer Botschaft</h2>
        <p>
          Die meisten Statistiken, denen du je begegnest, kommen in einem Satz daher, den jemand
          geschrieben hat, der möchte, dass du etwas Bestimmtes denkst. Das ist kein Vorwurf.
          Journalistinnen brauchen eine Geschichte, Pressestellen wollen Aufmerksamkeit,
          Kampagnen haben ein Anliegen, und jeder wählt aus. Schlicht falsche Zahlen sind selten. Das
          übliche Problem ist eine wahre Zahl in einem irreführenden Rahmen. Diese Lektion sammelt
          die Fragen, die solche Rahmen aufbrechen. Alles darin wurde in früheren Lektionen vorbereitet.
        </p>

        <h2>1. Verglichen womit?</h2>
        <p>
          Eine Zahl allein sagt nichts. „300 Unfälle“ sind viel oder wenig, je nach Vorjahr, nach
          anderen Städten, nach der Verkehrsmenge. „Verdoppelt das Risiko“ braucht seinen
          Ausgangspunkt: Von 2 auf 4 von 10.000 ist eine Verdopplung und ein Unterschied von zwei
          Menschen. Frage hinter jeder relativen Zahl nach den <strong>absoluten</strong> Zahlen und
          beachte den Unterschied zwischen Prozent und Prozentpunkten.
        </p>

        <h2>2. Von wie vielen?</h2>
        <p>
          Anzahlen brauchen einen <strong>Nenner</strong>. Anderthalbmal so viele Unfälle bei doppelt so vielen
          gefahrenen Kilometern bedeuten ein sinkendes Risiko je Kilometer. Mehr Fälle einer Krankheit können
          mehr Krankheit bedeuten, mehr Tests oder mehr Menschen. Großstädte führen jede Liste
          absoluter Zahlen an, bei Verbrechen wie bei guten Taten. Vergleichen lassen sich Raten je
          Person, je Kilometer oder je Versuch.
        </p>

        <h2>3. Welcher Durchschnitt?</h2>
        <p>
          Bei schiefen Größen erzählen Mittelwert und Median verschiedene Geschichten, und wer
          berichtet, kann wählen. Das „durchschnittliche“ Gehalt steigt, wenn das Gehalt der Chefin
          steigt. Frage, welcher Durchschnitt verwendet wurde und wie die Werte darum streuen.
        </p>

        <h2>4. Wer wurde gezählt, und wer fehlt?</h2>
        <p>
          Gab es eine Zufallsstichprobe, oder haben sich die Teilnehmenden selbst ausgewählt? Wer ist
          nie in die Daten gelangt? Erfolgsgeschichten befragen die Überlebenden: die Gründer, die es
          geschafft haben, die Anleger, die den Markt geschlagen haben, die Alten, die ihr Leben lang
          geraucht haben. Die Gescheiterten, die demselben Rezept folgten, stehen für Interviews
          nicht zur Verfügung.
        </p>

        <h2>5. Wie sicher ist das?</h2>
        <p>
          Jede Zahl aus einer Stichprobe hat eine Fehlerspanne, ob sie gedruckt wird oder nicht. Bei
          1.000 Befragten sind es für einen Anteil etwa drei Prozentpunkte; bei 100 etwa zehn.
          Veränderungen, die kleiner sind als die Spanne, sind Rauschen. Bei Studien: Wie viele
          Teilnehmende? Gibt es ein Intervall? Eine kleine Studie mit überraschendem Ergebnis ist
          eine Spur. Mehrere unabhängige Studien, die übereinstimmen, sind Wissen.
        </p>

        <h2>6. Was könnte es sonst erklären?</h2>
        <p>
          Gehe bei jedem „X hängt mit Y zusammen“ die Alternativen durch: Störvariablen, umgekehrte
          Richtung, Zufall, Regression zur Mitte. War es ein Experiment mit zufälliger Zuteilung? War
          die Studie an Mäusen oder im Reagenzglas, ist die Schlagzeile über Menschen eine Hoffnung,
          kein Befund.
        </p>

        <h2>7. Wie vieles wurde ausprobiert?</h2>
        <p>
          Eine Studie, die fünfzig Lebensmittel untersucht und eines gefunden hat, das mit einer
          Krankheit „zusammenhängt“, hat gefunden, was der Zufall verspricht. Frage, ob das Ergebnis die Antwort auf die Frage ist, die die Studie stellen wollte, oder nur der auffälligste von vielen Vergleichen. Dasselbe gilt für Diagramme, die in einem verdächtig passenden Jahr beginnen.
        </p>

        <h2>8. Wer sagt das, und wo ist die Quelle?</h2>
        <p>
          Wer hat die Studie bezahlt, und wer zitiert sie? Das entscheidet nicht, ob sie stimmt, aber
          es sagt dir, wo du genau hinsehen solltest. Lässt sich das Original finden, und steht
          darin, was die Schlagzeile sagt? Sehr oft ist der Fachartikel weit vorsichtiger als die
          Pressemitteilung und die Pressemitteilung vorsichtiger als die Schlagzeile.
        </p>
        <div className="callout note">
          <span className="co-title">Zweifel in beide Richtungen</span>
          <p>
            Das Ziel ist nicht, nichts zu glauben. Wer jede Statistik abtut, lässt sich ebenso leicht lenken wie jemand, der alle glaubt, denn er kann gute Belege nicht mehr von schlechten
            unterscheiden. Stelle die Fragen mit derselben Strenge an Zahlen, die dir gefallen, wie
            an die, die dir nicht gefallen. Dieser letzte Teil ist der schwere.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Hinter der Schlagzeile",
      intro: (
        <>
          <p>
            Fünf erfundene Schlagzeilen von der Art, wie sie dir jede Woche begegnen. Überlege bei
            jeder zuerst, was du gern wüsstest. Decke dann die Tabelle dahinter auf und wähle den
            Satz, der die Zahlen am fairsten wiedergibt. Das Labor sagt dir, warum.
          </p>
          <ul>
            <li>Bevor du eine Tabelle aufdeckst: Welche der acht Fragen aus der Lektion passt zu dieser Schlagzeile?</li>
            <li>Die Balken zeichnen die Zahlen in einem ehrlichen Maßstab. Wie verhält sich das Bild zur Schlagzeile?</li>
            <li>Sieh dir die zwei Sätze an, die nicht die fairsten sind. Einer übertreibt. Was tut der andere?</li>
            <li>Schreibe jede Schlagzeile so um, dass sie stimmt und sich trotzdem zu drucken lohnt.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "„Der Verzehr von Produkt X erhöht das Risiko für Krankheit Y um 20\u00a0%.“ Welche Angabe braucht man am dringendsten, um das zu beurteilen?",
        choices: [
          "Wie groß das Risiko ohne Produkt X ist",
          "Wer Produkt X herstellt",
          "Wie Produkt X schmeckt",
          "In welchem Land die Studie durchgeführt wurde",
        ],
        answer: 0,
        explain: "20\u00a0% mehr von einem winzigen Risiko ist immer noch winzig. Die absoluten Zahlen entscheiden, ob es etwas ausmacht.",
      },
      {
        q: "Eine Stadt meldet 15\u00a0% mehr Fahrradunfälle als vor fünf Jahren. Welche Angabe könnte die Botschaft umkehren?",
        choices: [
          "Die Namen der betroffenen Straßen",
          "Das Wetter an dem Tag, an dem die Stadt die Meldung veröffentlicht hat",
          "Die Farbe der beteiligten Fahrräder",
          "Dass der Radverkehr in derselben Zeit um 60\u00a0% gewachsen ist",
        ],
        answer: 3,
        explain: "Bei viel mehr Radverkehr ist das Risiko je Kilometer gesunken. Anzahlen brauchen einen Nenner.",
      },
      {
        q: "Eine Zeitschrift porträtiert zehn Menschen, die mit einer riskanten Anlagestrategie reich wurden. Wo liegt der Fehler?",
        choices: [
          "Zehn Menschen sind zu viele",
          "Wer mit derselben Strategie Geld verloren hat, kommt nicht vor",
          "Reiche Menschen geben unzuverlässige Antworten",
          "Die Strategie wird nicht genau genug beschrieben, um sie nachzumachen",
        ],
        answer: 1,
        explain: "Überlebensverzerrung: Sichtbar sind nur die Gewinner, wie viele Verlierer es auch gab.",
      },
      {
        q: "In zwei Umfragen unter je 1.000 Menschen steigt eine Partei von 24\u00a0% auf 25\u00a0%. Was lässt sich sagen?",
        choices: [
          "Die Partei hat Wähler gewonnen",
          "Die Partei hat etwa 4\u00a0% mehr Wähler gewonnen",
          "Eine der beiden Umfragen muss falsch sein",
          "Die Veränderung liegt innerhalb der Fehlerspanne; daraus lässt sich nichts ablesen",
        ],
        answer: 3,
        explain: "Die Fehlerspanne bei 1.000 Befragten beträgt etwa drei Punkte. Ein Punkt ist Rauschen.",
      },
      {
        q: "Eine Studie hat 40 Lebensmittel untersucht und meldet, eines davon hänge „signifikant“ mit besserem Schlaf zusammen. Warum ist Vorsicht geboten?",
        choices: [
          "Weil sich Schlaf nicht messen lässt",
          "Weil signifikante Ergebnisse immer falsch sind",
          "Weil 40 Lebensmittel zu wenige sind",
          "Weil bei 40 Tests einige signifikante Ergebnisse allein durch Zufall zu erwarten sind",
        ],
        answer: 3,
        explain: "Bei α = 0,05 fallen etwa zwei von 40 Tests ohne echten Effekt signifikant aus. Der Befund braucht eine Replikation.",
      },
    ],
  },

  /* ================================================================ */
  "own-study": {
    Theory: () => (
      <>
        <h2>Das Projekt</h2>
        <p>
          Du hast die Zahlen anderer Leute auseinandergenommen. Nun erzeuge eigene. Die Studie wird
          klein sein, und darum geht es: Im Kleinen musst du jede Entscheidung einer echten Studie
          selbst treffen, und du wirst sehen, wie viele es sind.
        </p>

        <h2>Schritt 1: eine Frage, die Zahlen beantworten können</h2>
        <p>
          Wähle etwas, das du selbst messen oder zählen kannst, mindestens dreißigmal, ohne
          besondere Geräte und ohne jemanden zu stören. Einige Möglichkeiten:
        </p>
        <ul>
          <li>Wie viele Minuten Verspätung hat mein Bus am Morgen?</li>
          <li>Wie lang sind die Sätze in meinem Lieblingsbuch (Wörter je Satz)?</li>
          <li>Wie viele Autos fahren in fünf Minuten am Fenster vorbei?</li>
          <li>Wie viele Sekunden können die Menschen in meiner Familie mit geschlossenen Augen auf einem Bein stehen?</li>
          <li>Wie viel wiegt eine „500-g-Packung“ wirklich?</li>
        </ul>
        <p>
          Formuliere die Frage genau. Aus „Ist der Bus zu spät?“ wird „Um wie viele Minuten verspätet
          fährt der Bus um 7:42 Uhr an Schultagen von meiner Haltestelle ab?“. Lege fest, was genau
          gemessen wird, in welcher Einheit und wie: welche Uhr, von wann bis wann.
        </p>

        <h2>Schritt 2: planen, bevor du hinsiehst</h2>
        <p>
          Schreibe auf, bevor du irgendetwas sammelst: Was ist die Grundgesamtheit (alle Sätze des
          Buches; alle Morgen an Schultagen in diesem Halbjahr)? Wie wird die Stichprobe gewählt? Beim Buch
          sind zufällige Seitenzahlen aus einem Zufallsgenerator und der erste vollständige Satz auf
          jeder Seite besser als „Seiten, die typisch aussehen“. Was erwartest du zu finden? Und was
          wirst du mit ungewöhnlichen Werten tun? Das erst hinterher zu entscheiden ist der Weg, auf
          dem Ergebnisse verbogen werden.
        </p>
        <p>
          Sind Menschen beteiligt, frage sie vorher, halte keine Namen fest und miss nichts, was
          jemandem peinlich sein könnte.
        </p>

        <h2>Schritt 3: sammeln</h2>
        <p>
          Führe ein Protokoll mit Datum und Uhrzeit, dem Wert und Bemerkungen („Baustelle“,
          „Stoppuhr zu spät gestartet“). Halte jede Beobachtung fest, auch die unbequemen. Misslingt
          eine Messung, notiere sie als misslungen und ersetze sie nicht stillschweigend. Dreißig
          sind das Minimum; fünfzig sind besser.
        </p>

        <h2>Schritt 4: beschreiben</h2>
        <p>
          Trage die Werte in die Werkbank unten ein. Sieh dir zuerst das Punktdiagramm an. Ein Gipfel
          oder zwei? Schief? Ausreißer? Wähle dann die Zusammenfassung, die zur Form passt:
          Mittelwert und Standardabweichung für einen ungefähr symmetrischen Gipfel, sonst Median und
          Quartilsabstand. Bei einem Ausreißer geh zurück ins Protokoll. Ein Tippfehler wird
          berichtigt; ein echter Wert bleibt drin, so unbequem er ist.
        </p>

        <h2>Schritt 5: wie sicher?</h2>
        <p>
          Deine dreißig Werte sind eine Stichprobe. Die Werkbank legt ein 95-%-Bootstrap-Intervall um
          den Mittelwert oder den Median und stellt zum Vergleich das klassische t-Intervall daneben.
          Gib das Ergebnis mit dem Intervall an: „Der Bus fuhr im Schnitt 3,6 Minuten zu spät ab (95-%-Intervall 2,4 bis
          5,0, n = 32)“. Denk daran, was das Intervall abdeckt, den
          Stichprobenfehler, und was nicht: alles, was mit der Stichprobe nicht stimmte.
        </p>

        <h2>Schritt 6: der ehrliche Bericht</h2>
        <p>Eine Seite mit diesen Teilen:</p>
        <ol>
          <li><strong>Frage</strong> und was du erwartet hast.</li>
          <li><strong>Methode</strong>: was gemessen wurde, wie, wann, wie die Stichprobe gewählt wurde.</li>
          <li><strong>Ergebnis</strong>: ein Diagramm, Mitte und Streuung, das Intervall.</li>
          <li><strong>Grenzen</strong>: Für wen oder was gelten die Ergebnisse? Was könnte sie verzerrt haben? Nur morgens? Nur eine Jahreszeit? Nur Menschen, die einverstanden waren?</li>
          <li><strong>Ausblick</strong>: Was würdest du mit mehr Zeit anders machen?</li>
        </ol>
        <div className="callout note">
          <span className="co-title">Der Abschnitt über die Grenzen ist das Gütezeichen</span>
          <p>
            Ein Bericht, der seine eigenen Schwächen aufzählt, ist kein schwacher Bericht. Er ist
            einer, dem man trauen kann, weil der Leser sieht, dass die Verfasserin nach den Schwachstellen gesucht hat. Das ist die Gewohnheit, die Statistik von Überredung trennt.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Studien-Werkbank",
      intro: (
        <>
          <p>
            Tippe deine Beobachtungen ein oder füge sie ein, getrennt durch Leerzeichen oder
            Zeilenumbrüche; Dezimalpunkte und Dezimalkommas werden beide angenommen. Die Werkbank
            zeichnet sie, fasst sie zusammen und legt ein Bootstrap-Intervall um den Mittelwert oder
            den Median. Zum Ausprobieren lässt sich ein erfundenes Beispiel mit 32 Busverspätungen
            laden.
          </p>
          <ul>
            <li>Lade das Beispiel. Welche Form hat die Verteilung, und welche Zusammenfassung passt dazu?</li>
            <li>Vergleiche die Intervalle für den Mittelwert und für den Median. Welches wird von den zwei größten Werten stärker beeinflusst?</li>
            <li>Lösche den größten Wert und beobachte Mittelwert, Median und beide Intervalle. Wäre das Löschen gerechtfertigt?</li>
            <li>Leere dann das Feld und trage deine eigenen Daten ein.</li>
          </ul>
        </>
      ),
    },
    checklist: [
      { id: "os-question", text: "Eine Frage gewählt, die ich beantworten kann, indem ich etwas mindestens dreißigmal messe oder zähle, und sie genau aufgeschrieben." },
      { id: "os-measure", text: "Festgelegt, was genau gemessen wird, in welcher Einheit und mit welchem Werkzeug." },
      { id: "os-plan", text: "Die Grundgesamtheit, die Auswahl der Stichprobe und meine Erwartung aufgeschrieben, bevor ich etwas gesammelt habe." },
      { id: "os-consent", text: "Falls Menschen beteiligt sind: sie vorher gefragt und keine Namen festgehalten." },
      { id: "os-collect", text: "Mindestens dreißig Beobachtungen gesammelt und jede mit Datum und Bemerkungen protokolliert, ohne eine auszulassen." },
      { id: "os-plot", text: "Die Daten in die Werkbank eingetragen und die Form der Verteilung in Worten beschrieben." },
      { id: "os-summary", text: "Mitte und Streuung passend zur Form gewählt und die Wahl begründet." },
      { id: "os-outliers", text: "Ungewöhnliche Werte mit dem Protokoll abgeglichen und mit Begründung entschieden, was mit jedem geschieht." },
      { id: "os-interval", text: "Das Ergebnis mit einem 95-%-Intervall und der Zahl der Beobachtungen angegeben." },
      { id: "os-limits", text: "Mindestens zwei Dinge benannt, die das Ergebnis verzerrt haben könnten, und gesagt, für wen oder was es gilt." },
      { id: "os-report", text: "Den einseitigen Bericht geschrieben: Frage, Methode, Ergebnis mit Diagramm, Grenzen, Ausblick." },
    ],
  },
};

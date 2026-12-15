import type { LessonContentDe } from "../localize";

export const unit3De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  correlation: {
    Theory: () => (
      <>
        <h2>Zwei Zahlen je Fall</h2>
        <p>
          Bisher trug jeder Fall eine Zahl. Nun werden an jedem Fall zwei Dinge gemessen:
          Körpergröße und Armspannweite jedes Kindes, Sonnenstunden und Eisverkauf jedes Tages. Das
          Bild für solche Daten ist das <strong>Streudiagramm</strong>: ein Punkt je Fall, ein
          Merkmal an jeder Achse.
        </p>
        <p>Drei Dinge lassen sich aus der Punktwolke ablesen.</p>
        <ul>
          <li><strong>Richtung.</strong> Von links nach rechts steigend: Große Werte gehen mit großen Werten einher, ein <em>positiver</em> Zusammenhang. Fallend: ein <em>negativer</em>.</li>
          <li><strong>Form.</strong> Folgen die Punkte einem geraden Band, einer Kurve oder nichts Erkennbarem?</li>
          <li><strong>Stärke.</strong> Wie eng schmiegen sie sich an diese Form?</li>
        </ul>
        <p>Und wie immer: Achte auf Punkte, die abseits der übrigen liegen.</p>

        <h2>Eine Zahl für einen geradlinigen Zusammenhang</h2>
        <p>
          Der <strong>Korrelationskoeffizient</strong> r misst Richtung und Stärke eines
          <em> linearen</em> Zusammenhangs. Wandle beide Merkmale in z-Werte um, multipliziere die
          beiden z-Werte jedes Falls und mittle die Produkte (geteilt durch n − 1):
        </p>
        <div className="formula">
          r = Σ( z_x · z_y ) / (n − 1)
        </div>
        <p>
          Ein Fall, der in beiden Merkmalen über dem Durchschnitt liegt oder in beiden darunter,
          trägt ein positives Produkt bei. Ein Fall, der in einem hoch und im anderen niedrig liegt,
          ein negatives. Überwiegen die positiven, ist r positiv.
        </p>
        <ul>
          <li>r liegt immer zwischen −1 und 1.</li>
          <li>r = 1 oder r = −1 heißt, dass alle Punkte genau auf einer steigenden oder fallenden Geraden liegen.</li>
          <li>r nahe 0 heißt: kein <em>geradliniger</em> Trend.</li>
          <li>r hat keine Einheit und ändert sich nicht, wenn man Zentimeter durch Zoll ersetzt.</li>
          <li>r ist keine Steigung: r = 0,9 sagt, dass die Punkte nahe an irgendeiner Geraden liegen, nicht, wie steil sie ist.</li>
        </ul>
        <p>
          Der Koeffizient wurde in den 1890er-Jahren von Karl Pearson ausgearbeitet, aufbauend auf
          Ideen von Francis Galton; oft heißt er Pearsons r. Beide Männer waren auch führende
          Verfechter der Eugenik, einer Lehre, die großen Schaden angerichtet hat und heute
          diskreditiert ist.
        </p>

        <h2>Was r nicht sehen kann</h2>
        <p>
          Eine einzelne Zahl kann das Bild nicht ersetzen. 1973 veröffentlichte der Statistiker
          Francis Anscombe vier kleine Datensätze mit praktisch gleichen Mittelwerten,
          Standardabweichungen und Korrelationen, deren Streudiagramme völlig verschieden aussehen.
          Das Labor unten folgt seiner Idee mit vier erfundenen Datensätzen, die alle r = 0,70 haben:
        </p>
        <ul>
          <li>eine gleichmäßige Wolke, für die r eine faire Zusammenfassung ist;</li>
          <li>eine saubere Kurve, ein perfekter Zusammenhang, den r unterschätzt, weil er nicht gerade ist;</li>
          <li>ein formloser Haufen und <strong>ein ferner Punkt</strong>, der die ganze Korrelation allein erzeugt;</li>
          <li>zwei getrennte Gruppen ohne Trend innerhalb der einen oder der anderen.</li>
        </ul>
        <p>
          Weil r aus Mittelwerten und Standardabweichungen gebaut ist, erbt er deren Empfindlichkeit
          gegen Ausreißer. Und r = 0 heißt nicht „kein Zusammenhang“: Punkte auf einem perfekten U
          haben r = 0.
        </p>

        <h2>Korrelation und Kausalität</h2>
        <p>
          Eine Korrelation zwischen X und Y verträgt sich mit mehreren Geschichten. X kann Y
          verursachen. Y kann X verursachen. Eine dritte Größe kann beide antreiben: Eisverkauf und
          Badeunfälle steigen gemeinsam, weil beide dem Sommer folgen. Oder das Muster ist Zufall in
          einer kleinen Stichprobe.
        </p>
        <div className="callout note">
          <span className="co-title">Ein Hinweis, kein Beweis</span>
          <p>
            „Korrelation ist nicht Kausalität“ stimmt, aber damit ist das Gespräch nicht zu Ende.
            Eine Korrelation ist oft das erste Anzeichen einer echten Ursache, und ein großer Teil
            der Wissenschaft begann mit einer. Sie ist ein Beleg, der weitere Arbeit verlangt: die
            anderen Geschichten ausschließen, am besten mit einem Experiment. Einheit 5 zeigt, wie.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Gleiches r, vier Bilder",
      intro: (
        <>
          <p>
            Vier erfundene Punktmengen, jede mit r = 0,70. Zieh einen beliebigen Punkt (oder wähle
            ihn aus und benutze die Schieberegler oder Pfeiltasten), füge Punkte hinzu oder entferne
            sie, und r wird sofort neu berechnet.
          </p>
          <ul>
            <li>Sieh dir zuerst alle vier Mengen an. Für welche ist „r = 0,70“ eine ehrliche Zusammenfassung?</li>
            <li>„Ein ferner Punkt“: Entferne den fernen Punkt. Was bleibt von der Korrelation?</li>
            <li>„Gleichmäßige Wolke“: Zieh einen einzelnen Punkt in die ferne Ecke. Wie weit kann ein Punkt r bewegen?</li>
            <li>Baue ein Bild mit einem klaren Muster und r nahe 0.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was sagt ein Korrelationskoeffizient von r = −0,9?",
        choices: [
          "Es gibt fast keinen Zusammenhang",
          "Die Punkte liegen nahe an einer fallenden Geraden",
          "Y fällt um genau 0,9 Einheiten für jede Einheit von X",
          "90\u00a0% der Punkte liegen auf einer Geraden",
        ],
        answer: 1,
        explain: "Das Vorzeichen gibt die Richtung, der Betrag die Nähe zu einer Geraden. r ist weder eine Steigung noch ein Anteil.",
      },
      {
        q: "Körpergrößen werden von Zentimetern in Zoll umgerechnet. Was geschieht mit der Korrelation zwischen Größe und Gewicht?",
        choices: ["Sie wird durch 2,54 geteilt", "Sie wird mit 2,54 multipliziert", "Sie wechselt das Vorzeichen", "Sie bleibt gleich"],
        answer: 3,
        explain: "r wird aus z-Werten berechnet, und z-Werte hängen nicht von der Einheit ab.",
      },
      {
        q: "Punkte liegen genau auf einer U-förmigen Kurve. Wie groß ist r ungefähr?",
        choices: ["Etwa 0", "Etwa 1", "Etwa −1", "Etwa 0,5"],
        answer: 0,
        explain: "Die fallende und die steigende Hälfte heben sich auf. r sieht nur geradlinige Trends, also immer das Diagramm ansehen.",
      },
      {
        q: "Über viele Städte hinweg korreliert die Zahl der Löschfahrzeuge bei einem Brand mit dem Schaden. Was ist die vernünftige Erklärung?",
        choices: [
          "Löschfahrzeuge verursachen Schaden",
          "Schaden lockt nachträglich Löschfahrzeuge an",
          "Die Größe des Brandes treibt beides an",
          "Die Korrelation muss ein Rechenfehler sein",
        ],
        answer: 2,
        explain: "Eine dritte Größe: Große Brände brauchen mehr Fahrzeuge und richten mehr Schaden an.",
      },
      {
        q: "Ein Streudiagramm zeigt einen formlosen Haufen und einen Punkt weit rechts oben. r = 0,7. Was solltest du tun?",
        choices: [
          "r = 0,7 als starken Zusammenhang der beiden Merkmale melden",
          "Den fernen Punkt kommentarlos löschen",
          "Den fernen Punkt prüfen und r mit und ohne ihn angeben",
          "r durch den Mittelwert beider Merkmale ersetzen",
        ],
        answer: 2,
        explain: "Ein einzelner Punkt trägt die Korrelation. Er kann ein Fehler sein oder ein echter, interessanter Fall; in beiden Fällen muss der Leser es wissen.",
      },
    ],
  },

  /* ================================================================ */
  regression: {
    Theory: () => (
      <>
        <h2>Eine Gerade zum Vorhersagen</h2>
        <p>
          Folgen die Punkte eines Streudiagramms einem geraden Band, lässt sich mit einer Geraden
          durch das Band y aus x vorhersagen. Welche Gerade? Nach Augenmaß zeichnen zehn Leute zehn
          Geraden. Es braucht eine Regel.
        </p>
        <p>
          Für jede denkbare Gerade hat jeder Punkt ein <strong>Residuum</strong>: den senkrechten
          Abstand zwischen dem beobachteten y und dem Wert ŷ, den die Gerade vorhersagt.
        </p>
        <div className="formula">
          Residuum = y − ŷ
          <span className="note">ŷ liest man „y Dach“: der vorhergesagte Wert</span>
        </div>
        <p>
          Die <strong>Ausgleichsgerade</strong> (Kleinste-Quadrate-Gerade) ist die eine Gerade, die
          die Summe der quadrierten Residuen so klein wie möglich macht. Das Quadrieren behandelt
          Punkte oberhalb und unterhalb gleich und bestraft große Fehlgriffe hart. Veröffentlicht
          wurde die Methode 1805 von Adrien-Marie Legendre und 1809 von Gauß, der angab, sie schon
          früher benutzt zu haben.
        </p>

        <h2>Steigung und Achsenabschnitt</h2>
        <div className="formula">
          ŷ = a + b · x        b = r · s_y / s_x        a = ȳ − b · x̄
        </div>
        <p>
          Die <strong>Steigung</strong> b sagt, um wie viel sich die Vorhersage ändert, wenn x um
          eine Einheit wächst. Sie hat eine Einheit: Euro pro Stunde, Zentimeter pro Jahr. Der
          <strong> Achsenabschnitt</strong> a ist die Vorhersage für x = 0, die oft keine praktische
          Bedeutung hat (niemand ist 0&nbsp;cm groß). Die Gerade geht immer durch den Punkt der
          Mittelwerte (x̄ | ȳ).
        </p>
        <p>
          Beachte den Faktor r in der Steigung. In z-Werten lautet die Gerade einfach ẑ_y = r · z_x.
          Für einen Fall, der in x zwei Standardabweichungen über dem Mittelwert liegt, sagt die
          Gerade in y nur r · 2 Standardabweichungen über dem Mittelwert vorher. Solange r nicht ±1
          ist, sind Vorhersagen weniger extrem als die Werte, von denen sie ausgehen.
        </p>

        <h2>Wie gut passt die Gerade?</h2>
        <p>
          Das Quadrat der Korrelation, <strong>r²</strong> (das Bestimmtheitsmaß), ist der Anteil der
          Schwankung von y, den die Gerade erklärt. Bei r = 0,7 ist r² = 0,49: Etwa die Hälfte des
          Auf und Ab von y geht mit x einher, die Hälfte bleibt übrig. Ein
          <strong> Residuendiagramm</strong> (Residuen über x aufgetragen) sollte wie ein formloses Band
          aussehen. Eine Kurve darin bedeutet, dass eine Gerade das falsche Modell war.
        </p>
        <div className="callout warn">
          <span className="co-title">Nicht extrapolieren</span>
          <p>
            Die Gerade beschreibt die Daten in dem Bereich, in dem es Daten gab. Eine Gerade, die an
            Kinder von 4 bis 12 Jahren angepasst wurde, sagt für einen Vierzigjährigen eine Körpergröße von
            mehr als drei Metern vorher. Nichts in der Rechnung warnt dich; das tut nur Sachkenntnis.
          </p>
        </div>

        <h2>Regression zur Mitte</h2>
        <p>
          Die weniger extremen Vorhersagen haben eine verblüffende Folge. Nimm das beste Zehntel
          einer Klasse in einem ersten Test und sieh dir an, wie diese Kinder im zweiten Test abschneiden: Im Schnitt sind sie immer noch gut, aber nicht mehr so gut. Das schlechteste Zehntel schneidet beim zweiten Mal
          besser ab. Mit niemandem ist etwas geschehen. Ein Ergebnis ist teils Können und teils
          Glück, und bei einem extremen Ergebnis wies das Glück vermutlich in dieselbe Richtung. Das
          Können bleibt; das Glück wird neu gezogen.
        </p>
        <p>
          Galton beobachtete das in den 1880er-Jahren an den Körpergrößen von Eltern und ihren
          erwachsenen Kindern und nannte es „Regression zur Mittelmäßigkeit“; daher hat die Methode
          ihren seltsamen Namen.
        </p>
        <p>
          Die Regression zur Mitte führt Menschen ständig in die Irre. Eine Mannschaft mit einer
          Rekordsaison schneidet im nächsten Jahr schlechter ab („der Fluch des Erfolgs“). Patienten lassen sich behandeln, wenn ihre Beschwerden am schlimmsten sind, und fühlen sich danach
          besser, was auch immer die Behandlung war. Blitzer werden dort aufgestellt, wo die Unfälle
          gerade einen Höchststand hatten, und die Unfälle gehen danach zurück. In jedem dieser Fälle
          wäre ein Teil der Veränderung ganz ohne Ursache gekommen, und das ist ein Grund, warum
          Experimente eine Vergleichsgruppe brauchen.
        </p>
      </>
    ),
    lab: {
      title: "Deine Gerade gegen die kleinsten Quadrate",
      intro: (
        <>
          <p>
            Vierzehn erfundene Punkte und eine Gerade mit einem Griff an jedem Ende. Das Residuum
            jedes Punktes ist als Quadrat gezeichnet; die Säule rechts zeigt ihre Gesamtfläche. Mach
            sie so klein, wie du kannst, und decke dann die Ausgleichsgerade auf.
          </p>
          <ul>
            <li>Lege die Gerade zuerst nach Augenmaß. Um wie viel Prozent liegst du über dem Minimum?</li>
            <li>Kippe die Gerade um ihre Mitte. Welche Quadrate wachsen am schnellsten?</li>
            <li>Decke die Ausgleichsgerade auf. Durch welchen Punkt der Wolke geht sie?</li>
            <li>Ziehe neue Daten und versuche es noch einmal. Wird dein Augenmaß besser?</li>
          </ul>
        </>
      ),
    },
    extraLab: {
      title: "Zwei Tests, keine Ursache",
      intro: (
        <>
          <p>
            Zweihundert erfundene Menschen schreiben zwei Tests. Jedes Ergebnis ist Können plus
            Glück, und zwischen den Tests ändert sich nichts. Das beste und das schlechteste Zehntel
            des ersten Tests werden bis in den zweiten verfolgt.
          </p>
          <ul>
            <li>Ganz ohne Glück: Wie schneiden die beiden Gruppen im zweiten Test ab?</li>
            <li>Erhöhe den Glücksanteil. Wie verändern sich die Korrelation und der Rückgang des besten Zehntels gemeinsam?</li>
            <li>Angenommen, das schlechteste Zehntel hätte zwischen den Tests Nachhilfe bekommen. Was würde seine Verbesserung scheinbar beweisen?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was macht die Ausgleichsgerade möglichst klein?",
        choices: [
          "Die Summe der quadrierten senkrechten Abstände der Punkte von der Geraden",
          "Die Anzahl der Punkte, die nicht auf der Geraden liegen",
          "Den größten einzelnen Abstand eines Punktes von der Geraden",
          "Die Summe der quadrierten waagerechten Abstände der Punkte von der Geraden",
        ],
        answer: 0,
        explain: "Senkrecht, weil y vorhergesagt wird; quadriert, damit Vorzeichen sich nicht aufheben und große Fehlgriffe schwer wiegen.",
      },
      {
        q: "Eine Gerade für das wöchentliche Taschengeld (Euro) in Abhängigkeit vom Alter (Jahre) lautet ŷ = 1 + 0,8 · x. Was bedeutet 0,8?",
        choices: [
          "Ein Neugeborenes bekommt 0,80 Euro pro Woche, und dabei bleibt es dann",
          "80\u00a0% der Kinder bekommen Taschengeld",
          "Die Korrelation beträgt 0,8",
          "Im Schnitt 0,80 Euro mehr pro Woche für jedes weitere Jahr",
        ],
        answer: 3,
        explain: "Die Steigung ist die Änderung der Vorhersage je Einheit von x, in Euro pro Jahr.",
      },
      {
        q: "r = 0,6 zwischen zwei Merkmalen. Welchen Anteil der Schwankung von y erklärt die Regressionsgerade?",
        choices: ["60\u00a0%", "36\u00a0%", "40\u00a0%", "77\u00a0%"],
        answer: 1,
        explain: "r² = 0,6² = 0,36.",
      },
      {
        q: "Die 20 Kinder mit den schlechtesten Ergebnissen eines Tests hören einen Motivationsvortrag. Im nächsten Test sind sie im Schnitt besser. Was folgt daraus?",
        choices: [
          "Der Vortrag hat gewirkt",
          "Der zweite Test war leichter",
          "Nichts Sicheres: Ein Teil der Verbesserung war wegen der Regression zur Mitte zu erwarten",
          "Der erste Test wurde falsch bewertet",
        ],
        answer: 2,
        explain: "Eine extreme Gruppe rückt bei erneuter Messung auch ohne jeden Eingriff zur Mitte. Es braucht eine Vergleichsgruppe.",
      },
      {
        q: "Eine Gerade, angepasst an Daten von Kindern zwischen 4 und 12 Jahren, wird benutzt, um die Größe eines 40-Jährigen vorherzusagen. Wie heißt dieser Fehler?",
        choices: ["Extrapolation", "Regression zur Mitte", "Auswahlverzerrung", "Ein Ausreißer"],
        answer: 0,
        explain: "Die Gerade wird weit außerhalb des Datenbereichs benutzt. Dort kann der Zusammenhang ganz anders sein.",
      },
    ],
    problems: [
      {
        prompt: "Eine Regressionsgerade lautet ŷ = 20 + 0,5 · x. Was sagt sie für x = 60 vorher?",
        answer: 50,
        unit: "",
        hint: "Setze x = 60 ein.",
        explain: "20 + 0,5 · 60 = 50.",
      },
      {
        prompt: "Für dieselbe Gerade ŷ = 20 + 0,5 · x hat ein Fall x = 60 und ein beobachtetes y = 58. Wie groß ist sein Residuum?",
        answer: 8,
        unit: "",
        hint: "Residuum = beobachtet − vorhergesagt.",
        explain: "58 − 50 = 8. Der Punkt liegt 8 über der Geraden.",
      },
      {
        prompt: "r = 0,6, die Standardabweichung von x ist 5 und die von y ist 10. Wie groß ist die Steigung der Ausgleichsgeraden?",
        answer: 1.2,
        unit: "",
        hint: "b = r · s_y / s_x.",
        explain: "0,6 · 10 / 5 = 1,2.",
      },
    ],
  },

  /* ================================================================ */
  "kitchen-table-chance": {
    Theory: () => (
      <>
        <h2>Das Projekt</h2>
        <p>
          Alles aus dem Grundkurs lässt sich mit zwei Würfeln und einem Bleistift prüfen. Du sagst
          vorher, wie die Augensumme zweier Würfel verteilt ist, würfelst 200-mal und vergleichst,
          was geschah, mit dem, was geschehen sollte. Interessant ist nicht, dass Theorie und Daten übereinstimmen, sondern wie genau sie es tun, und dass du dabei lernst, wie ein ganz gewöhnliches Maß an Abweichung aussieht.
        </p>
        <h2>Was du brauchst</h2>
        <ul>
          <li>Zwei Würfel (hast du nur einen, wirf ihn für jeden Versuch zweimal).</li>
          <li>Einen Becher zum Schütteln und ein Tablett oder einen Schachteldeckel, damit die Würfel nicht davonrollen.</li>
          <li>Papier und Bleistift für eine Strichliste, etwa 30 Minuten und am besten eine zweite Person: Eine würfelt, eine schreibt.</li>
        </ul>

        <h2>Schritt 1: vorhersagen, bevor du würfelst</h2>
        <p>
          Schreibe die 36 gleich wahrscheinlichen Paare auf und zähle, wie viele jede Summe ergeben.
          Du solltest 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 Möglichkeiten für die Summen 2 bis 12 finden.
          Daraus die erwarteten Anzahlen in 200 Würfen: 200 · 6/36 ≈ 33,3 Siebenen und nur
          200/36 ≈ 5,6 Zweien. Schreibe außerdem eine Schätzung auf: Wie viele Siebenen wirst du
          wohl wirklich bekommen, mindestens und höchstens? Die Vorhersage vorher aufzuschreiben ist
          wichtig. Hinterher sieht alles so aus, als hätte man es erwartet.
        </p>

        <h2>Schritt 2: würfeln und Striche machen</h2>
        <p>
          Bereite ein Blatt mit einer Zeile für jede Summe von 2 bis 12 vor. Würfle in
          <strong> Blöcken von 20</strong>. Mach nach jedem Wurf einen Strich in der Zeile der Summe;
          zieh nach jedem Block eine Linie quer über das Blatt und notiere, wie viele Siebenen der
          Block enthielt. Schüttle jedes Mal ordentlich und zähle jeden Wurf, auch die, die „falsch“
          aussehen. Ein Würfel, der vom Tisch fällt, wird neu geworfen; ein Ergebnis, das dir nicht
          gefällt, nicht.
        </p>

        <h2>Schritt 3: vergleichen</h2>
        <p>
          Trage deine Anzahlen in die Strichliste unten ein. Sie stellt deine Anteile den theoretischen gegenüber und zeichnet den laufenden Anteil der Siebenen nach jedem Block. Beantworte dann für
          dich:
        </p>
        <ul>
          <li>Hat dein Histogramm die Dreiecksform? Wo weicht es am stärksten ab?</li>
          <li>Wie viele Siebenen enthielten die einzelnen Blöcke? Der Erwartungswert ist 3,3 je Block, aber alles von 1 bis 6 ist völlig gewöhnlich.</li>
          <li>Wie verhielt sich der laufende Anteil der Siebenen: anfangs wild, später ruhiger?</li>
          <li>Stimmte deine eigene Schätzung für die Zahl der Siebenen? Eine Standardabweichung von √(200 · 1/6 · 5/6) ≈ 5,3 bedeutet, dass Ergebnisse zwischen etwa 23 und 44 unauffällig sind.</li>
        </ul>

        <h2>Schritt 4: Stimmt etwas mit den Würfeln nicht?</h2>
        <p>
          Angenommen, du hast 41 Siebenen gezählt statt 33. Ein gezinkter Würfel? Das sind etwa 1,5
          Standardabweichungen über der Erwartung, etwas, das mit völlig fairen Würfeln in ungefähr
          einer von elf Serien vorkommt. Kein Beleg. Bei 60 Siebenen (fünf Standardabweichungen)
          sähe die Sache anders aus. Zu entscheiden, wo „gewöhnlich“ endet, ist genau das, was die
          Hypothesentests in Einheit 4 präzisieren.
        </p>
        <div className="callout note">
          <span className="co-title">Keine Würfel zur Hand?</span>
          <p>
            Das Blatt kann sich mit 200 simulierten Würfen selbst füllen, damit du siehst, was es
            tut. Für den Abschluss würfle mit echten Würfeln. Simulierte Würfe sind in der Anzeige
            als solche gekennzeichnet.
          </p>
        </div>
        <h2>Schreib es auf</h2>
        <p>
          Eine halbe Seite genügt: was du vorhergesagt hast, was herauskam, ein Diagramm und zwei
          Sätze dazu, ob die Unterschiede größer sind, als der Zufall allein erklären würde. Gib an,
          wie viele Würfe du gemacht hast und wie. Das ist schon das Gerüst jedes statistischen
          Berichts.
        </p>
      </>
    ),
    lab: {
      title: "Die Strichliste",
      intro: (
        <>
          <p>
            Trage ein, wie oft jede Summe in deinen 200 Würfen vorkam und wie viele Siebenen jeder
            Block von 20 enthielt. Das linke Diagramm stellt deine Anteile der Theorie gegenüber; das
            rechte folgt dem Anteil der Siebenen Block für Block.
          </p>
          <ul>
            <li>Trage die Anzahlen aller elf Summen ein; die Anzeige sagt dir, wann sie zusammen 200 ergeben.</li>
            <li>Welche Summe ist am weitesten von ihrem theoretischen Anteil entfernt, und um wie viele Prozentpunkte?</li>
            <li>Wie groß war der Anteil der Siebenen nach dem ersten Block, wie groß nach dem zehnten?</li>
            <li>Leere zum Vergleich das Blatt und lass es einige Male simulierte Würfe eintragen. Sind deine eigenen Daten unregelmäßiger als die simulierten oder weniger?</li>
          </ul>
        </>
      ),
    },
    checklist: [
      { id: "ktc-pairs", text: "Die 36 Paare zweier Würfel aufgeschrieben und gezählt, auf wie viele Arten jede Summe von 2 bis 12 entsteht." },
      { id: "ktc-predict", text: "Die erwarteten Anzahlen für 200 Würfe berechnet und eine Schätzung für die kleinste und größte Zahl von Siebenen aufgeschrieben, die ich für glaubhaft halte." },
      { id: "ktc-sheet", text: "Eine Strichliste mit einer Zeile für jede Summe und Platz für zehn Blöcke von 20 Würfen vorbereitet." },
      { id: "ktc-roll", text: "Zwei Würfel 200-mal geworfen, jedes Mal geschüttelt, und jeden Wurf notiert, ohne einen auszulassen." },
      { id: "ktc-blocks", text: "Die Zahl der Siebenen in jedem Block von 20 notiert." },
      { id: "ktc-enter", text: "Die Anzahlen in die Strichliste eingetragen und geprüft, dass sie zusammen 200 ergeben." },
      { id: "ktc-shape", text: "Meine Anteile mit den theoretischen verglichen und die Summe mit der größten Abweichung benannt." },
      { id: "ktc-running", text: "Beschrieben, wie sich der laufende Anteil der Siebenen vom ersten bis zum letzten Block verhielt." },
      { id: "ktc-judge", text: "Berechnet, wie viele Standardabweichungen meine Zahl der Siebenen von 33,3 entfernt war, und beurteilt, ob das ungewöhnlich ist." },
      { id: "ktc-report", text: "Eine halbe Seite geschrieben: Vorhersage, Ergebnis, ein Diagramm und ob die Unterschiede mehr als Zufall sind." },
    ],
  },
};

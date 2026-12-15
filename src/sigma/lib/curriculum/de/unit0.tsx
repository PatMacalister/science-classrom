import type { LessonContentDe } from "../localize";

export const unit0De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "data-and-distributions": {
    Theory: () => (
      <>
        <h2>Eine Tabelle ist noch kein Bild</h2>
        <p>
          Statistik beginnt mit einer Tabelle: eine Zeile für jedes Ding, das beobachtet wurde, eine
          Spalte für jede Eigenschaft, die man festgehalten hat. Die Zeilen heißen
          <strong> Fälle</strong> (Menschen, Tage, Pflanzen, Spiele), die Spalten
          <strong> Merkmale</strong> oder Variablen. Eine einzelne Zelle ist ein <strong>Wert</strong>.
          Schon eine Tabelle mit 120 Zeilen ist zu lang, um sie durch Lesen zu erfassen. Die erste
          Aufgabe ist, sie sichtbar zu machen.
        </p>

        <h2>Zwei Arten von Merkmalen</h2>
        <p>
          Ein <strong>kategoriales</strong> Merkmal sortiert Fälle in Gruppen: Augenfarbe,
          Verkehrsmittel, ja oder nein. Man kann zählen, wie viele Fälle in jede Gruppe fallen, aber
          man kann die Gruppen nicht mitteln. Ein <strong>numerisches</strong> (metrisches) Merkmal
          ist eine Zahl, mit der sich rechnen lässt: Körpergröße, Wartezeit, Anzahl der Geschwister.
          Numerische Merkmale sind <strong>diskret</strong>, wenn sie in Stufen vorkommen
          (Geschwister), und <strong>stetig</strong>, wenn in einem Bereich jeder Wert möglich ist
          (Körpergröße).
        </p>
        <p>
          Die Art entscheidet über das Bild. Kategorien bekommen ein <strong>Säulendiagramm</strong>,
          eine Säule je Gruppe. Zahlen bekommen ein Punktdiagramm oder ein Histogramm, und um die
          geht es in dieser Lektion. Vorsicht bei Zahlen, die eigentlich Etiketten sind: Eine
          Postleitzahl oder eine Rückennummer ist kategorial, wie viele Ziffern sie auch hat.
        </p>

        <h2>Punktdiagramme und Histogramme</h2>
        <p>
          Ein <strong>Punktdiagramm</strong> zeichnet einen Zahlenstrahl und setzt für jeden Wert
          einen Punkt darüber; gleiche Werte stapeln sich. Nichts geht verloren: Jeden Wert könnte
          man aus dem Bild zurücklesen. Das geht mit hundert Werten. Bei zehntausend verschmelzen die
          Punkte zu einem Fleck.
        </p>
        <p>
          Ein <strong>Histogramm</strong> teilt den Zahlenstrahl in gleich breite Abschnitte, die
          <strong> Klassen</strong>, und zeichnet über jeder Klasse eine Säule, deren Höhe die Anzahl
          der Werte darin ist. Die einzelnen Werte sind fort, und übrig bleibt die
          <strong> Verteilung</strong>: welche Werte häufig sind, welche selten und wo die Daten
          enden.
        </p>
        <div className="callout note">
          <span className="co-title">Ein Histogramm ist kein Säulendiagramm</span>
          <p>
            Die beiden sehen ähnlich aus und bedeuten Verschiedenes. Im Säulendiagramm stehen die
            Säulen für getrennte Kategorien, die Reihenfolge ist oft beliebig, und zwischen ihnen
            sind Lücken. Im Histogramm ist die waagerechte Achse ein Zahlenstrahl, die Säulen
            berühren sich, weil die Klassen sich berühren, und die Reihenfolge lässt sich nicht
            ändern.
          </p>
        </div>

        <h2>Die Wörter für die Form</h2>
        <ul>
          <li><strong>Symmetrisch</strong>: Die linke Hälfte spiegelt die rechte. Viele Messfehler sehen so aus.</li>
          <li><strong>Rechtsschief</strong>: ein langer Ausläufer zu den großen Werten hin. Einkommen, Wartezeiten und Einwohnerzahlen von Orten sehen so aus. (Die Schiefe ist nach der Seite des Ausläufers benannt, nicht nach der Seite des Gipfels.)</li>
          <li><strong>Zweigipflig</strong> (bimodal): zwei Gipfel. Meist heißt das, dass zwei verschiedene Gruppen vermischt wurden, etwa die Körpergrößen von Kindern und Erwachsenen in einer Liste.</li>
          <li><strong>Ausreißer</strong>: einzelne Werte weit weg von allen anderen. Sie können Fehler sein oder die interessantesten Fälle im Datensatz. Erst hinsehen, dann löschen.</li>
        </ul>

        <h2>Die Klassenbreite ist eine Entscheidung</h2>
        <p>
          Nichts in den Daten sagt, wie breit die Klassen sein sollen, und die Wahl hat Folgen. Zu
          breite Klassen verschlucken die Form: Zwei Gipfel können zu einer einzigen Säule
          verschmelzen. Zu schmale Klassen machen aus zufälligen Lücken scheinbare Struktur, mit
          einem Gipfel überall dort, wo zufällig drei Werte zusammenfallen. Eine einzige richtige
          Breite gibt es nicht. Eine gute Gewohnheit ist, mehrere auszuprobieren und nur den Auffälligkeiten zu trauen, die bestehen bleiben: Ein zweiter Gipfel, der bei einer Breite
          erscheint und bei der nächsten verschwindet, war vermutlich nie da.
        </p>
        <p>
          Auch wo die erste Klasse beginnt, spielt aus demselben Grund eine Rolle. Ein Histogramm ist
          eine Zusammenfassung, die jemand gewählt hat, und wer sorgfältig liest, fragt, was eine
          andere Wahl gezeigt hätte.
        </p>
      </>
    ),
    lab: {
      title: "Ein Datensatz, viele Histogramme",
      intro: (
        <>
          <p>
            Die obere Reihe zeigt 120 erfundene Werte als Punkte, die untere dieselben Werte als
            Histogramm. Ändere die Klassenbreite, und nur das untere Bild ändert sich. Die Anzeigen
            zählen die Klassen und die Gipfel, die das Histogramm zu zeigen scheint.
          </p>
          <ul>
            <li>Beginne mit den symmetrischen Daten und gehe von den breitesten Klassen zu den schmalsten. Bei welchen Breiten würdest du die Form „ein Gipfel“ nennen?</li>
            <li>Wechsle zu „Zwei Gruppen“. Welche Klassenbreiten verbergen den zweiten Gipfel ganz?</li>
            <li>Wie viele Gipfel zählt die Anzeige bei Klassenbreite 1? Ziehe neue Daten: Sind die Gipfel an denselben Stellen?</li>
            <li>Vergleiche bei den schiefen Daten Mittelwert und Median. Welcher wird zum langen Ausläufer hingezogen?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Welches dieser Merkmale ist kategorial?",
        choices: ["Körpergröße, gemessen in Zentimetern", "Die Postleitzahl einer Wohnadresse", "Zeit für einen 100-Meter-Lauf", "Anzahl der Tore in einem Spiel"],
        answer: 1,
        explain: "Eine Postleitzahl ist ein Etikett aus Ziffern. Postleitzahlen zu mitteln ergibt keinen Sinn, also ist sie kategorial.",
      },
      {
        q: "Was zeigt die Höhe einer Säule im Histogramm?",
        choices: [
          "Den größten Wert in dieser Klasse",
          "Den Mittelwert der Werte in dieser Klasse",
          "Wie breit die Klasse ist",
          "Wie viele Werte in diese Klasse fallen",
        ],
        answer: 3,
        explain: "Ein Histogramm zählt: Jede Säule ist die Anzahl der Werte in ihrem Abschnitt.",
      },
      {
        q: "Ein Histogramm von Monatseinkommen hat links einen Gipfel und rechts einen langen dünnen Ausläufer. Wie heißt diese Form?",
        choices: ["Rechtsschief", "Linksschief", "Symmetrisch", "Zweigipflig"],
        answer: 0,
        explain: "Die Schiefe heißt nach der Seite des langen Ausläufers. Einkommen haben ihren Ausläufer typischerweise rechts.",
      },
      {
        q: "Ein Histogramm zeigt zwei deutliche Gipfel. Was ist die wahrscheinlichste Erklärung?",
        choices: [
          "Die Klassen sind zu breit",
          "In den Daten wurde zweimal derselbe Rechenfehler gemacht",
          "In den Daten sind zwei verschiedene Gruppen vermischt",
          "Die Stichprobe ist zu groß",
        ],
        answer: 2,
        explain: "Zwei Gipfel bedeuten meist zwei Gruppen in einer Liste. Breite Klassen verbergen Gipfel; sie erzeugen keine.",
      },
      {
        q: "Mit sehr schmalen Klassen zeigt ein Histogramm neun kleine Gipfel. Mit neuen Daten aus derselben Quelle liegen die Gipfel an anderen Stellen. Was folgt daraus?",
        choices: [
          "Die Quelle hat wirklich neun typische Werte, die man berichten sollte",
          "Die Gipfel sind zufällige Lücken, keine echte Struktur",
          "Schmale Klassen sind immer die ehrliche Wahl",
          "Das Histogramm wurde falsch gezeichnet",
        ],
        answer: 1,
        explain: "Eine Auffälligkeit, die eine andere Klassenbreite oder eine neue Stichprobe nicht übersteht, ist Rauschen.",
      },
    ],
  },

  /* ================================================================ */
  "centre-and-spread": {
    Theory: () => (
      <>
        <h2>Zwei Zahlen für eine ganze Verteilung</h2>
        <p>
          Ein Histogramm zeigt alles, aber es passt in keinen Satz. Um zwei Schulklassen, zwei Jahre oder
          zwei Behandlungen zu vergleichen, braucht man eine Zahl dafür, wo die Daten liegen, die
          <strong> Mitte</strong> (Lage), und eine Zahl dafür, wie weit sie darum verstreut sind, die
          <strong> Streuung</strong>. Für beides gibt es mehrere Kandidaten, und sie verhalten sich
          nicht gleich.
        </p>

        <h2>Drei Arten von Mitte</h2>
        <p>
          Der <strong>Mittelwert</strong> (das arithmetische Mittel) ist das, was die meisten den
          Durchschnitt nennen: alle Werte addieren, durch ihre Anzahl teilen.
        </p>
        <div className="formula">
          x̄ = (x₁ + x₂ + … + xₙ) / n
          <span className="note">x̄ liest man „x quer“</span>
        </div>
        <p>
          Stell dir die Werte als gleiche Gewichte auf einem Lineal vor: Der Mittelwert ist der
          Punkt, an dem das Lineal im Gleichgewicht ist. Das Bild erklärt seine Schwäche. Schiebt
          man ein Gewicht weit hinaus, wandert der Gleichgewichtspunkt mit.
        </p>
        <p>
          Der <strong>Median</strong> ist der mittlere Wert, sobald die Daten sortiert sind. Bei
          einer geraden Anzahl ist er der Mittelwert der beiden mittleren. Die Hälfte der Daten liegt
          darunter, die Hälfte darüber. Er achtet nur auf die Reihenfolge; ob der größte Wert 60 oder
          60.000 beträgt, ändert den Median nicht. Kennzahlen mit dieser Eigenschaft heißen
          <strong> robust</strong>.
        </p>
        <p>
          Der <strong>Modus</strong> (Modalwert) ist der häufigste Wert. Er ist die einzige Mitte,
          die es für Kategorien gibt, und bei Zahlen sagt er, wo der Gipfel liegt.
        </p>
        <p>
          In einer symmetrischen Verteilung stimmen Mittelwert und Median überein. In einer schiefen
          wird der Mittelwert zum Ausläufer hingezogen. Deshalb nennen Berichte über Einkommen oder
          Hauspreise den Median: Wenige sehr reiche Haushalte heben den Mittelwert weit über das,
          was ein typischer Haushalt hat.
        </p>

        <h2>Drei Arten von Streuung</h2>
        <p>
          Die <strong>Spannweite</strong> ist der größte Wert minus der kleinste. Sie ist einfach und
          anfällig, denn über sie entscheiden die zwei ungewöhnlichsten Werte der Daten.
        </p>
        <p>
          Die <strong>Quartile</strong> teilen die sortierten Daten in vier gleich große Teile: Ein
          Viertel der Werte liegt unter dem ersten Quartil Q1, die Hälfte unter dem Median, drei
          Viertel unter Q3. Der <strong>Quartilsabstand</strong> (Interquartilsabstand, IQR) ist die
          Breite der mittleren Hälfte.
        </p>
        <div className="formula">
          IQR = Q3 − Q1
        </div>
        <p>
          Wie der Median ist er robust. (Lehrbücher und Programme verwenden für die Quartile kleiner
          Datensätze leicht verschiedene Regeln. Die Unterschiede sind klein; erschrick also nicht,
          wenn zwei Werkzeuge in der ersten Nachkommastelle voneinander abweichen.)
        </p>
        <p>
          Die <strong>Standardabweichung</strong> beantwortet die Frage „Wie weit ist ein typischer
          Wert vom Mittelwert entfernt?“. Nimm den Abstand jedes Wertes vom Mittelwert, quadriere
          ihn, mittle die Quadrate (bei einer Stichprobe wird durch n − 1 geteilt) und ziehe die
          Wurzel:
        </p>
        <div className="formula">
          s = √( Σ(x − x̄)² / (n − 1) )
          <span className="note">die Größe unter der Wurzel ist die Varianz s²</span>
        </div>
        <p>
          Das Quadrieren verhindert, dass positive und negative Abstände sich aufheben, und die
          Wurzel bringt die Einheit von Quadratzentimetern zurück zu Zentimetern. Wegen der Quadrate
          zählen weit entfernte Werte stark: Die Standardabweichung ist gegen Ausreißer noch
          empfindlicher als der Mittelwert. Dass durch n − 1 statt durch n geteilt wird, gleicht aus,
          dass der Mittelwert aus denselben Daten berechnet wurde, wodurch die Abstände im Schnitt
          etwas zu klein ausfallen.
        </p>

        <h2>Welches Paar man angibt</h2>
        <table>
          <thead>
            <tr><th>Form der Daten</th><th>Mitte</th><th>Streuung</th></tr>
          </thead>
          <tbody>
            <tr><td>Ungefähr symmetrisch, keine Ausreißer</td><td>Mittelwert</td><td>Standardabweichung</td></tr>
            <tr><td>Schief oder mit Ausreißern</td><td>Median</td><td>Quartilsabstand</td></tr>
            <tr><td>Kategorien</td><td>Modus</td><td>(eine Tabelle der Anteile)</td></tr>
          </tbody>
        </table>
        <div className="callout warn">
          <span className="co-title">Ein Durchschnitt ist kein Mensch</span>
          <p>
            Ein Mittelwert von 1,6 Kindern je Familie beschreibt keine einzige Familie. Eine Mitte
            ohne Streuung verschweigt, ob alle nahe bei ihr liegen oder niemand. Frage immer nach
            beidem, und nach dem Bild.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Zieh einen Punkt, beobachte die Kennzahlen",
      intro: (
        <>
          <p>
            Neun Werte liegen auf einem Zahlenstrahl. Zieh einen beliebigen davon (oder wähle einen
            aus und benutze den Schieberegler oder die Pfeiltasten), und Mittelwert, Median,
            Standardabweichung und Boxplot werden sofort neu berechnet.
          </p>
          <ul>
            <li>Schiebe den größten Punkt auf 100. Um wie viel bewegt sich der Mittelwert, um wie viel der Median?</li>
            <li>Was ändert sich prozentual stärker: die Standardabweichung oder der Quartilsabstand?</li>
            <li>Ordne die Punkte so an, dass Mittelwert und Median gleich sind, die Streuung aber so groß wie möglich ist.</li>
            <li>Kannst du einen Punkt so verschieben, dass sich der Median ändert und der Mittelwert nicht? Warum nicht?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Fünf Freunde haben 2, 3, 3, 4 und 38 Euro in der Tasche. Welche Aussage stimmt?",
        choices: [
          "Mittelwert und Median sind beide 3",
          "Der Mittelwert ist 3 und der Median 10",
          "Der Mittelwert ist 10 und der Median 3",
          "Mittelwert und Median sind beide 10",
        ],
        answer: 2,
        explain: "Die Summe ist 50, der Mittelwert also 10. Der mittlere Wert der sortierten Liste ist 3. Ein reicher Freund bewegt nur den Mittelwert.",
      },
      {
        q: "Warum nennen Berichte über Haushaltseinkommen meist den Median und nicht den Mittelwert?",
        choices: [
          "Wenige sehr hohe Einkommen ziehen den Mittelwert über das Typische",
          "Der Median lässt sich bei sehr großen Datensätzen viel leichter berechnen",
          "Für Geld lässt sich kein Mittelwert berechnen",
          "Der Median ist immer größer als der Mittelwert",
        ],
        answer: 0,
        explain: "Einkommen sind rechtsschief. Der Mittelwert folgt dem Ausläufer; der Median bleibt beim typischen Haushalt.",
      },
      {
        q: "Was misst der Quartilsabstand?",
        choices: [
          "Den Abstand zwischen dem kleinsten und dem größten Wert",
          "Den typischen Abstand eines Wertes vom Mittelwert",
          "Die Anzahl der Werte zwischen den Quartilen",
          "Die Breite der mittleren Hälfte der Daten",
        ],
        answer: 3,
        explain: "IQR = Q3 − Q1: der Bereich, der die mittleren 50\u00a0% der Werte enthält.",
      },
      {
        q: "Jeder Wert eines Datensatzes wird um 10 erhöht. Was geschieht mit der Standardabweichung?",
        choices: ["Sie wächst um 10", "Sie bleibt gleich", "Sie wird mit 10 multipliziert", "Sie wächst um √10"],
        answer: 1,
        explain: "Verschiebt man alle Werte, wandert auch der Mittelwert um 10, also bleibt jeder Abstand vom Mittelwert unverändert.",
      },
      {
        q: "Welches Kennzahlenpaar ist die bessere Wahl für Daten mit einem langen rechten Ausläufer und einigen extremen Werten?",
        choices: [
          "Median und Quartilsabstand",
          "Mittelwert und Spannweite",
          "Mittelwert und Standardabweichung",
          "Modus und Standardabweichung",
        ],
        answer: 0,
        explain: "Median und IQR hängen von der Reihenfolge der Werte ab, nicht davon, wie extrem die Extreme sind.",
      },
    ],
    problems: [
      {
        prompt: "Gegeben sind die Werte 4, 8, 6, 5, 7. Wie groß ist ihr Mittelwert?",
        answer: 6,
        unit: "",
        hint: "Addiere die fünf Werte und teile durch 5.",
        explain: "4 + 8 + 6 + 5 + 7 = 30, und 30 / 5 = 6.",
      },
      {
        prompt: "Für dieselben Werte 4, 8, 6, 5, 7: Wie groß ist die Standardabweichung der Stichprobe (geteilt durch n − 1)? Gib zwei Nachkommastellen an.",
        answer: 1.58,
        unit: "",
        tolerancePct: 1,
        hint: "Die Abstände vom Mittelwert 6 sind −2, 2, 0, −1, 1. Quadrieren, addieren, durch 4 teilen, Wurzel ziehen.",
        explain: "Quadrate: 4 + 4 + 0 + 1 + 1 = 10. Varianz 10 / 4 = 2,5. Wurzel: √2,5 ≈ 1,58.",
      },
      {
        prompt: "Acht Werte, sortiert: 3, 5, 6, 8, 10, 11, 15, 40. Wie groß ist der Median?",
        answer: 9,
        unit: "",
        hint: "Bei acht Werten ist der Median der Mittelwert des vierten und des fünften.",
        explain: "(8 + 10) / 2 = 9. Die 40 hat keinen Einfluss darauf.",
      },
    ],
  },

  /* ================================================================ */
  "honest-graphs": {
    Theory: () => (
      <>
        <h2>Fünf Zahlen in einer Zeichnung</h2>
        <p>
          Um mehrere Gruppen nebeneinander zu vergleichen, brauchen Histogramme zu viel Platz. Der
          <strong> Boxplot</strong> (Kastengrafik), in den 1970er-Jahren vom amerikanischen
          Statistiker John Tukey eingeführt, presst eine Verteilung in fünf Zahlen: den kleinsten
          Wert, das erste Quartil, den Median, das dritte Quartil und den größten Wert.
        </p>
        <ul>
          <li>Die <strong>Box</strong> reicht von Q1 bis Q3 und enthält also die mittlere Hälfte der Daten. Ihre Länge ist der Quartilsabstand.</li>
          <li>Ein Strich in der Box markiert den <strong>Median</strong>.</li>
          <li>Die <strong>Antennen</strong> (Whisker) reichen bis zu den äußersten Werten, die noch höchstens das 1,5-Fache des IQR von der Box entfernt sind.</li>
          <li>Werte jenseits davon werden einzeln als mögliche <strong>Ausreißer</strong> gezeichnet.</li>
        </ul>
        <p>
          Die Regel 1,5 × IQR ist eine Vereinbarung, um Werte zu markieren, die einen zweiten Blick
          verdienen, kein Gesetz darüber, welche Daten falsch sind. Ein Boxplot hat außerdem einen
          blinden Fleck: Er kann zwei Gipfel nicht zeigen. Eine zweigipflige und eine flache
          Verteilung können dieselbe Box haben. Nimm ihn zum Vergleichen und ein Histogramm zum
          genauen Hinsehen.
        </p>

        <h2>Gruppen vergleichen</h2>
        <p>
          Stehen zwei Boxplots an derselben Achse, stelle drei Fragen. Sind die Mediane verschieden? Ist der
          Unterschied groß im Vergleich zur Länge der Boxen? Überlappen sich die Boxen? Zwei Gruppen,
          deren Mediane sich um zwei Punkte unterscheiden, während ihre Boxen zwanzig Punkte lang
          sind, überlappen sich größtenteils: Die Gruppe zu kennen sagt wenig über den einzelnen
          Fall.
        </p>

        <h2>Wie ein Diagramm täuscht, ohne zu lügen</h2>
        <p>
          In einem irreführenden Diagramm kann jede Zahl stimmen. Die Täuschung liegt in der
          Zeichnung. Vier Tricks erklären die meisten Fälle.
        </p>
        <p>
          <strong>Die abgeschnittene Achse.</strong> Eine Säule sagt: „Meine Länge ist mein Wert.“
          Beginnt die Werteachse bei 80 statt bei 0, ist eine Säule für 86 dreimal so lang wie eine
          für 82, und ein Unterschied von fünf Prozent sieht aus wie ein Erdrutsch. Für
          Säulendiagramme gilt die Regel streng: Die Achse beginnt bei null. Bei Liniendiagrammen von
          Größen ohne natürlichen Nullpunkt (Temperatur in °C, ein Index) ist eine abgeschnittene
          Achse vertretbar, sofern sie deutlich gekennzeichnet ist und niemand zum Vergleichen von
          Höhen eingeladen wird.
        </p>
        <p>
          <strong>Die gestreckte Form.</strong> Dieselbe Linie wirkt in einem hohen, schmalen Rahmen
          dramatisch und in einem breiten, flachen verschlafen. Die Steigung auf dem Papier ist keine
          Eigenschaft der Daten.
        </p>
        <p>
          <strong>Der ausgesuchte Ausschnitt.</strong> Fast jede schwankende Reihe enthält ein Stück,
          das steigt, und ein Stück, das fällt. Nur die Monate zu zeigen, die zur Behauptung passen,
          ist der älteste Trick von allen. Frage, was geschah, bevor das Diagramm beginnt.
        </p>
        <p>
          <strong>Das wachsende Bild.</strong> Verdoppelt sich eine Ernte und wird der gezeichnete
          Apfel doppelt so hoch und doppelt so breit, bedeckt er die vierfache Fläche, und das Auge
          liest Flächen. Bilder sollten in der Fläche wachsen oder besser durch Säulen ersetzt
          werden.
        </p>
        <div className="callout note">
          <span className="co-title">Eine Prüfliste für jedes Diagramm</span>
          <p>
            Wo beginnt jede Achse? Welche Einheiten haben die Achsen? Welcher Ausschnitt wurde gewählt, und was
            liegt außerhalb? Wer hat das Diagramm erstellt, und was soll ich daraus schließen? Wie
            sähen dieselben Zahlen anders gezeichnet aus?
          </p>
        </div>

        <h2>Worauf man sonst achten sollte</h2>
        <p>
          Mit zwei senkrechten Achsen in verschiedenen Maßstäben kann man zwei beliebige Linien einander kreuzen, berühren oder parallel laufen lassen, ganz nach Wunsch des Gestalters. Dreidimensionale
          Tortendiagramme vergrößern die vorderen Stücke. Und ein Diagramm mit Anzahlen, wo Anteile
          nötig wären (mehr Unfälle in einer größeren Stadt), führt in die Irre, bevor jemand einen
          Stift anfasst. Nichts davon braucht böse Absicht: Die Voreinstellungen von
          Diagrammprogrammen erzeugen ständig abgeschnittene Achsen.
        </p>
      </>
    ),
    lab: {
      title: "Gleiche Zahlen, zwei Geschichten",
      intro: (
        <>
          <p>
            Drei kleine Diagramme aus erfundenen Daten. Jedes lässt sich ehrlich zeichnen oder mit
            einer der klassischen Verzerrungen. Die Anzeigen stellen gegenüber, was die Zahlen sagen
            und was die Zeichnung zeigt.
          </p>
          <ul>
            <li>Zwei Säulen: Schneide die Achse bei 80&nbsp;% ab. Wie viel höher sieht Säule B aus, und um wie viel größer ist ihr Wert wirklich?</li>
            <li>Trendlinie: Zeige nur die Monate 14 bis 19. Was würde ein Leser über die zwei Jahre insgesamt schließen?</li>
            <li>Behalte alle 24 Monate und wechsle zwischen breitem und hohem Diagramm. Welche Anzeige ändert sich, welche nicht?</li>
            <li>Bilder: Lass den Apfel in Höhe und Breite wachsen. Warum zeigt die Flächenanzeige × 4 bei einer Ernte, die sich verdoppelt hat?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was enthält die Box eines Boxplots?",
        choices: ["Alle Werte außer den Ausreißern", "Die Werte innerhalb einer Standardabweichung um den Mittelwert", "Das kleinste Viertel der Daten", "Die mittlere Hälfte der Daten"],
        answer: 3,
        explain: "Die Box reicht vom ersten bis zum dritten Quartil: die mittleren 50\u00a0%.",
      },
      {
        q: "Ein Säulendiagramm vergleicht 82\u00a0% und 86\u00a0%, und seine Werteachse beginnt bei 80\u00a0%. Wie verhalten sich die Säulenlängen?",
        choices: [
          "Die zweite Säule ist nur etwa 5\u00a0% länger",
          "Die zweite Säule ist dreimal so lang",
          "Die zweite Säule ist doppelt so lang",
          "Beide Säulen sind gleich lang",
        ],
        answer: 1,
        explain: "Die gezeichneten Längen sind 2 und 6 Einheiten: ein Verhältnis von 3 bei einem echten Unterschied von etwa 5\u00a0%.",
      },
      {
        q: "Welche Eigenschaft einer Verteilung kann ein Boxplot NICHT zeigen?",
        choices: ["Den Median", "Den Quartilsabstand", "Ob es zwei Gipfel gibt", "Mögliche Ausreißer"],
        answer: 2,
        explain: "Ein Boxplot verdichtet die Daten auf fünf Zahlen. Zwei Gipfel und ein flacher Hügel können dieselben fünf ergeben.",
      },
      {
        q: "Ein Wert verdoppelt sich, und ein Bildsymbol wird doppelt so hoch und doppelt so breit gezeichnet. Welchen Eindruck bekommt der Leser?",
        choices: ["Dass sich der Wert vervierfacht hat", "Dass sich der Wert verdoppelt hat", "Dass der Wert um die Hälfte gewachsen ist", "Dass der Wert gleich geblieben ist"],
        answer: 0,
        explain: "Höhe und Breite zu verdoppeln vervierfacht die Fläche, und das Auge beurteilt Flächen.",
      },
      {
        q: "Ein Diagramm zeigt steil steigende Verkäufe in den letzten sechs Monaten. Welche Frage ist am nützlichsten?",
        choices: [
          "Welche Farbe die Linie hat",
          "Wie die Verkäufe in den Monaten vor Beginn des Diagramms waren",
          "Ob die Linie mit dem Lineal gezogen wurde",
          "Aus wie vielen einzelnen Datenpunkten die Linie im Diagramm besteht",
        ],
        answer: 1,
        explain: "Ein kurzer Ausschnitt kann gewählt worden sein, weil er steigt. Die längere Reihe erzählt vielleicht etwas anderes.",
      },
    ],
  },
};

import type { LessonContentDe } from "../localize";

export const unit3De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "arrays-and-lists": {
    Theory: () => (
      <>
        <h2>Was eine Datenstruktur ist</h2>
        <p>
          Eine <strong>Datenstruktur</strong> ist eine Art, Daten im Speicher anzuordnen, zusammen mit
          den Operationen, die sie unterstützt. Die Wahl zählt so viel wie die Wahl des Algorithmus,
          denn keine Anordnung ist in allem gut. Die Frage ist immer dieselbe: Welche Operationen wird
          das Programm am häufigsten ausführen, und was kostet jede davon hier?
        </p>

        <h2>Das Array</h2>
        <p>
          Ein <strong>Array</strong> (Feld) legt seine Elemente in benachbarten Speicherzellen ab,
          eines nach dem anderen. Jedes Element wird über seinen <strong>Index</strong> gefunden,
          seine Position, gezählt ab 0. Beginnt das Array bei Adresse 1.000 und belegt jedes Element
          4 Bytes, liegt Element i bei Adresse 1.000 + 4 · i. Eine Multiplikation und eine Addition
          führen direkt zu jedem Element, wie lang das Array auch ist. Das ist
          <strong> wahlfreier Zugriff</strong> in O(1), und er ist die große Stärke des Arrays.
        </p>
        <p>
          Die Schwäche kommt aus derselben Eigenschaft. Die Elemente müssen nebeneinander bleiben;
          ein neues Element vorn einzufügen heißt also, jedes andere um eine Zelle zu verschieben:
          O(n). Löschen hinterlässt eine Lücke, die auf dieselbe Weise geschlossen werden muss. Nur am
          Ende ist Anfügen und Entfernen billig.
        </p>

        <h2>Wenn das Array voll ist</h2>
        <p>
          Ein Array hat eine feste Größe, denn die Zellen dahinter können etwas anderem gehören. Ein
          <strong> dynamisches Array</strong>, also das, was die meisten Sprachen unter dem Namen
          &bdquo;Liste&ldquo; oder &bdquo;Vektor&ldquo; anbieten, reserviert mehr Zellen, als es
          gerade braucht. Sind sie aufgebraucht, fordert es einen neuen, <em>doppelt</em> so großen
          Block an, kopiert alles hinüber und gibt den alten frei.
        </p>
        <p>
          Eine einzelne solche Kopie kostet O(n). Weil sich die Größe aber jedes Mal verdoppelt,
          werden Kopien immer seltener: Während n Elemente eines nach dem anderen angefügt werden,
          werden insgesamt weniger als 2n Elemente kopiert. Über alle Anfügungen gemittelt sind die
          Kosten pro Anfügung konstant. Das heißt <strong>amortisiert</strong> O(1): gelegentlich
          teuer, im Mittel billig.
        </p>

        <h2>Die verkettete Liste</h2>
        <p>
          Eine <strong>verkettete Liste</strong> gibt die Nachbarschaft auf. Jedes Element sitzt in
          einem eigenen kleinen Block, einem <strong>Knoten</strong>, irgendwo im Speicher, und der
          Knoten speichert außerdem einen <strong>Zeiger</strong>: die Adresse des nächsten Knotens.
          Nur diese Zeiger halten die Liste zusammen; der letzte zeigt nirgendwohin.
        </p>
        <p>
          Einfügen heißt jetzt, zwei Zeiger zu ändern, ohne irgendetwas zu verschieben: O(1), sobald
          man an der richtigen Stelle ist. Aber dorthin zu kommen ist der Haken. Für die Adresse des
          500. Knotens gibt es keine Formel; man muss beim ersten anfangen und 500 Zeigern folgen.
          Der Zugriff nach Position ist O(n), und binäre Suche ist unmöglich.
        </p>
        <table>
          <thead>
            <tr><th>Operation</th><th>Array</th><th>Verkettete Liste</th></tr>
          </thead>
          <tbody>
            <tr><td>Element Nummer i lesen</td><td>O(1)</td><td>O(n)</td></tr>
            <tr><td>vorn einfügen oder löschen</td><td>O(n)</td><td>O(1)</td></tr>
            <tr><td>in der Mitte einfügen oder löschen</td><td>O(n) Verschieben</td><td>O(n) Hinlaufen, dann O(1)</td></tr>
            <tr><td>am Ende anfügen</td><td>O(1) amortisiert</td><td>O(1) mit Zeiger auf den letzten Knoten</td></tr>
            <tr><td>zusätzlicher Speicher pro Element</td><td>keiner</td><td>ein Zeiger</td></tr>
          </tbody>
        </table>
        <div className="callout note">
          <span className="co-title">Was die Tabelle verschweigt</span>
          <p>
            Auf echten Maschinen sind Arrays oft schneller, als die Tabelle vermuten lässt.
            Prozessoren halten kürzlich benutzte Speicherstücke in einem kleinen, sehr schnellen
            Zwischenspeicher, dem Cache, und ein Array, das an einem Stück liegt, nutzt ihn gut. Die
            verstreuten Knoten einer verketteten Liste tun das nicht. Die O-Notation zählt Schritte,
            nicht, wie lange jeder Schritt dauert.
          </p>
        </div>

        <h2>Stapel und Warteschlange</h2>
        <p>
          Zwei der nützlichsten Strukturen sind Listen, auf denen nur wenige Operationen erlaubt sind.
        </p>
        <ul>
          <li>
            Ein <strong>Stapel</strong> (Stack) erlaubt Auflegen (<em>push</em>) und Abnehmen
            (<em>pop</em>) nur an einem Ende, oben. Das zuletzt aufgelegte Element kommt zuerst
            wieder herunter: <strong>LIFO</strong> (last in, first out). Der Aufrufstapel der letzten
            Einheit ist einer; ebenso der &bdquo;Rückgängig&ldquo;-Verlauf eines Editors.
          </li>
          <li>
            Eine <strong>Warteschlange</strong> (Queue) fügt hinten an (<em>enqueue</em>) und
            entnimmt vorn (<em>dequeue</em>). Das zuerst eingereihte Element kommt zuerst heraus:
            <strong> FIFO</strong> (first in, first out). Druckaufträge, Netzwerkpakete, die an einem
            Router warten, und Tastendrücke, die auf ihre Verarbeitung warten, stehen alle in
            Warteschlangen.
          </li>
        </ul>
        <p>
          Beide lassen sich aus einem Array oder einer verketteten Liste so bauen, dass jede Operation
          O(1) ist. Die Einschränkung ist der Sinn der Sache: Über eine Struktur, die weniger kann,
          lässt sich leichter nachdenken, und die Reihenfolge, in der die Dinge herauskommen, ist
          garantiert.
        </p>
      </>
    ),
    lab: {
      title: "Zwei Arten, eine Liste zu führen",
      intro: (
        <>
          <p>
            Dieselben Elemente liegen als Array (oben) und als verkettete Liste (unten) vor. Wähle
            eine Position und füge ein oder lösche: Das Array zeigt bernsteinfarben jede Zelle, die es
            verschieben musste, die verkettete Liste blau jeden Knoten, an dem sie vorbeilaufen
            musste. Die Anzeigen führen die Summen. Die zweite Ansicht gibt dieselben Zahlen in einen
            Stapel und eine Warteschlange.
          </p>
          <ul>
            <li>Füge mehrmals an Position 0 ein. Welche Struktur zahlt, und wie ändert sich der Preis, wenn die Liste wächst?</li>
            <li>Füge nun immer am Ende ein. Welche Struktur zahlt jetzt?</li>
            <li>Füge an, bis das Array voll ist. Was passiert beim nächsten Einfügen, und wie groß ist die neue Kapazität?</li>
            <li>Setz zurück und füge dann elf Elemente an. Zähle alle Elemente zusammen, die kopiert wurden, weil das Array voll war, und vergleiche mit der Zahl der Elemente.</li>
            <li>Gib in der zweiten Ansicht die Zahlen bis 6 hinein und leere dann beide. In welcher Reihenfolge kommen sie jeweils heraus?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum kann ein Array das Element Nummer i in konstanter Zeit erreichen?",
        choices: [
          "Weil es seine Elemente sortiert hält",
          "Weil sich die Adresse des Elements aus i berechnen lässt",
          "Weil jedes Element einen Zeiger auf alle anderen speichert",
          "Weil Arrays immer klein sind",
        ],
        answer: 1,
        explain: "Die Elemente liegen nebeneinander, also Adresse = Anfang + i × Elementgröße. Gesucht werden muss nicht.",
      },
      {
        q: "Ein Array enthält 1.000 Elemente. Ganz vorn wird ein neues eingefügt. Wie viele vorhandene Elemente müssen bewegt werden?",
        choices: ["Keines", "1", "500", "1.000"],
        answer: 3,
        explain: "Jedes vorhandene Element muss eine Zelle weiterrücken, um bei Index 0 Platz zu machen.",
      },
      {
        q: "Was enthält ein Knoten einer verketteten Liste?",
        choices: [
          "Ein Element und die Adresse des nächsten Knotens",
          "Ein Element und seinen Index",
          "Nur die Adresse des nächsten Knotens",
          "Alle Elemente der Liste von dieser Position bis zum Ende",
        ],
        answer: 0,
        explain: "Wert plus Zeiger. Der Index ist nirgends gespeichert; deshalb muss man zum i-ten Knoten hinlaufen.",
      },
      {
        q: "Die Zahlen 1, 2, 3 werden in dieser Reihenfolge auf einen Stapel gelegt und dann alle abgenommen. In welcher Reihenfolge kommen sie herunter?",
        choices: ["1, 2, 3", "2, 1, 3", "3, 2, 1", "3, 1, 2"],
        answer: 2,
        explain: "Zuletzt hinein, zuerst hinaus: Die 3 wurde zuletzt aufgelegt und wird zuerst abgenommen.",
      },
      {
        q: "Ein volles dynamisches Array verdoppelt seine Kapazität, wenn ein weiteres Element angefügt wird. Was sagt „amortisiert O(1)“ über das Anfügen?",
        choices: [
          "Jedes einzelne Anfügen dauert gleich kurz",
          "Über viele Anfügungen gemittelt sind die Kosten pro Anfügung konstant, obwohl einzelne teuer sind",
          "Anfügen kostet im Mittel O(n)",
          "Das Array muss seine Elemente nie kopieren",
        ],
        answer: 1,
        explain: "Die seltenen O(n)-Kopien verteilen sich auf die vielen billigen Anfügungen dazwischen; der Mittelwert bleibt konstant.",
      },
    ],
  },

  /* ================================================================ */
  "hash-tables": {
    Theory: () => (
      <>
        <h2>Nachschlagen nach Namen</h2>
        <p>
          Sehr oft will ein Programm Werte unter einem <strong>Schlüssel</strong> ablegen und über
          diesen Schlüssel wiederfinden: eine Telefonnummer unter einem Namen, einen Preis unter einer
          Artikelnummer, die Bedeutung eines Wortes unter dem Wort. Eine Struktur, die das leistet,
          heißt Wörterbuch oder assoziatives Array (englisch map). Mit einer unsortierten Liste kostet
          das Nachschlagen O(n), mit einem sortierten Array und binärer Suche O(log n). Eine
          <strong> Hashtabelle</strong> schafft es im Mittel in O(1): Die Zeit wächst nicht mit der
          Zahl der Einträge.
        </p>

        <h2>Die Idee: die Adresse ausrechnen</h2>
        <p>
          Ein Array findet Element i sofort, weil die Adresse aus i folgt. Eine Hashtabelle wendet
          denselben Trick auf Schlüssel an, die keine Zahlen sind. Eine <strong>Hashfunktion</strong>
          macht aus jedem Schlüssel eine Zahl, die willkürlich aussieht, aber für denselben Schlüssel
          immer dieselbe ist. Diese Zahl, auf den Bereich der Tabelle verkleinert, ist der Index des
          Platzes, an dem der Eintrag liegt:
        </p>
        <div className="formula">
          Index = hash(Schlüssel) mod m
          <span className="note">m ist die Anzahl der Plätze in der Tabelle</span>
        </div>
        <p>
          Um einen Schlüssel später nachzuschlagen, rechne denselben Hashwert aus und geh direkt zu
          diesem Platz. Kein Suchen, kein Vergleichen mit anderen Schlüsseln unterwegs.
        </p>

        <h2>Kollisionen sind unvermeidlich</h2>
        <p>
          Es gibt weit mehr mögliche Schlüssel als Plätze, also bekommen zwei verschiedene Schlüssel
          manchmal denselben Index. Das ist eine <strong>Kollision</strong>, und sie tritt viel früher
          auf, als die Intuition meint. In einer Gruppe von nur 23 Personen liegt die
          Wahrscheinlichkeit, dass zwei am selben Tag Geburtstag haben, schon über 50 Prozent, obwohl es
          365 &bdquo;Plätze&ldquo; gibt. Eine Hashtabelle braucht also einen Plan. Zwei sind üblich:
        </p>
        <ul>
          <li>
            <strong>Verkettung</strong>: Jeder Platz hält eine kurze Liste aller Einträge, die dort
            gelandet sind. Das Nachschlagen geht zum Platz und durchsucht diese Liste.
          </li>
          <li>
            <strong>Offene Adressierung</strong>, in der einfachsten Form
            <strong> lineares Sondieren</strong>: Ist der Platz besetzt, probiere den nächsten und den
            nächsten, bis ein freier gefunden ist. Das Nachschlagen folgt derselben Spur.
          </li>
        </ul>

        <h2>Was eine gute Hashfunktion ausmacht</h2>
        <p>
          Eine Hashfunktion muss schnell sein, für denselben Schlüssel immer dasselbe liefern und die
          Schlüssel gleichmäßig über die Plätze verteilen. Am letzten Punkt scheitern schlechte
          Funktionen. &bdquo;Länge des Wortes&ldquo; ist eine gültige Hashfunktion, aber die meisten
          Wörter haben drei bis acht Buchstaben, also türmt sich fast alles auf wenigen Plätzen.
          &bdquo;Summe der Zeichencodes&ldquo; ist besser, gibt aber allen Wörtern aus denselben
          Buchstaben denselben Wert, etwa <em>lemon</em> und <em>melon</em>. Eine Funktion, die den
          laufenden Wert vor jedem neuen Zeichen mit einer Zahl wie 31 multipliziert, lässt die
          Position jedes Buchstabens zählen.
        </p>

        <h2>Der Füllgrad</h2>
        <p>
          Wie gut eine Tabelle arbeitet, hängt davon ab, wie voll sie ist. Der
          <strong> Füllgrad</strong> (Belegungsfaktor) ist
        </p>
        <div className="formula">
          α = n / m
          <span className="note">n Einträge auf m Plätzen</span>
        </div>
        <p>
          Mit Verkettung und einer guten Hashfunktion sieht ein erfolgreiches Nachschlagen im Mittel
          etwa 1 + α/2 Einträge an: 1,25 bei α = 0,5. Beim linearen Sondieren ballen sich die
          besetzten Plätze zu langen Läufen, und die Kosten steigen steil, wenn die Tabelle sich
          füllt: etwa 1,5 bei α = 0,5, aber 5,5 bei α = 0,9. Echte Hashtabellen beobachten deshalb
          ihren Füllgrad. Überschreitet er eine Schwelle, oft um 0,7, legen sie eine doppelt so große
          Tabelle an und fügen jeden Eintrag neu ein: <strong>Rehashing</strong>, einmal teuer und
          über viele Einfügungen amortisiert, genau wie das Verdoppeln eines dynamischen Arrays.
        </p>

        <div className="callout warn">
          <span className="co-title">Das Kleingedruckte zu O(1)</span>
          <p>
            &bdquo;Hashtabellen sind O(1)&ldquo; ist eine Aussage über das <strong>Mittel</strong>,
            und sie setzt eine Hashfunktion voraus, die die Schlüssel gut verteilt. Im schlechtesten
            Fall landet jeder Schlüssel auf demselben Platz, und das Nachschlagen verkommt zur
            linearen Suche: O(n). Mit einer schlechten Hashfunktion oder mit Schlüsseln, die
            absichtlich kollidierend gewählt wurden, tritt dieser schlechteste Fall wirklich ein.
          </p>
        </div>

        <h2>Was eine Hashtabelle nicht kann</h2>
        <p>
          Die Hashfunktion verstreut die Schlüssel mit Absicht; die Reihenfolge der Einträge in der
          Tabelle bedeutet also nichts. Fragen nach der Ordnung (der kleinste Schlüssel, alle
          Schlüssel zwischen &bdquo;A&ldquo; und &bdquo;F&ldquo;, die Einträge in alphabetischer
          Folge) lassen sich nur beantworten, indem man alles ansieht. Dafür ist ein sortiertes Array
          oder ein Suchbaum die richtige Struktur; der Aufbaukurs beginnt mit Bäumen.
        </p>
      </>
    ),
    lab: {
      title: "Eine Hashtabelle füllen",
      intro: (
        <>
          <p>
            Zwölf Wörter werden, eines pro Schritt, in eine echte Hashtabelle eingefügt. Das Feld
            rechts zeigt die Rechnung für den letzten Schlüssel: seinen Hashwert, den Rest, der seinen
            Heimatplatz ergibt, und ob dieser Platz frei war. Du wählst die Tabellengröße, eine von
            drei Hashfunktionen und die Behandlung von Kollisionen und kannst einen eigenen Schlüssel
            ergänzen.
          </p>
          <ul>
            <li>Nimm &bdquo;Länge des Schlüssels&ldquo; mit 7 Plätzen. Wie viele Plätze bleiben leer, und wie lang ist die längste Kette?</li>
            <li>Wechsle zur Summe der Zeichencodes und ergänze &bdquo;mit&ldquo; als eigenen Schlüssel. Wo landet er im Vergleich zu &bdquo;tim&ldquo;, bei jeder Tabellengröße, und warum? Probiere dann die Polynomfunktion.</li>
            <li>Vergleiche die Polynomfunktion bei den Größen 8 und 7 sowie 16 und 13. Ändert die Größe viel an der Zahl der Kollisionen?</li>
            <li>Wähle lineares Sondieren mit 13 Plätzen und füge alle zwölf Schlüssel ein. Beobachte die Anzeige &bdquo;angesehene Einträge pro Nachschlagen&ldquo;, während der Füllgrad steigt. Dann probiere 16 Plätze.</li>
            <li>Was geschieht beim Sondieren mit 11 Plätzen mit dem zwölften Schlüssel?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was tut eine Hashfunktion in einer Hashtabelle?",
        choices: [
          "Sie sortiert die Schlüssel, damit binär gesucht werden kann",
          "Sie verschlüsselt die Schlüssel, damit niemand außer dem Besitzer sie lesen kann",
          "Sie macht aus einem Schlüssel eine Zahl, aus der der Platz berechnet wird",
          "Sie zählt, wie viele Schlüssel die Tabelle enthält",
        ],
        answer: 2,
        explain: "Schlüssel → Zahl → Index. Derselbe Schlüssel ergibt immer dieselbe Zahl, also lässt sich der Eintrag direkt wiederfinden.",
      },
      {
        q: "Was ist eine Kollision?",
        choices: [
          "Zwei verschiedene Schlüssel werden demselben Platz zugewiesen",
          "Derselbe Schlüssel wird zweimal eingefügt",
          "Die Tabelle hat mehr Plätze als Schlüssel",
          "Die Hashfunktion liefert für einen Schlüssel zwei verschiedene Ergebnisse",
        ],
        answer: 0,
        explain: "Verschiedene Schlüssel, gleicher Index. Bei mehr möglichen Schlüsseln als Plätzen lässt sich das nicht vermeiden, nur behandeln.",
      },
      {
        q: "Eine Tabelle mit 200 Plätzen enthält 150 Einträge. Wie groß ist ihr Füllgrad?",
        choices: ["1,33", "50", "0,25", "0,75"],
        answer: 3,
        explain: "α = n / m = 150 / 200 = 0,75.",
      },
      {
        q: "Welche Aussage über das Tempo des Nachschlagens in einer Hashtabelle stimmt?",
        choices: [
          "Es ist in jedem Fall O(1)",
          "Es ist mit einer guten Hashfunktion im Mittel O(1) und im schlechtesten Fall O(n)",
          "Es ist O(log n), wie die binäre Suche",
          "Es ist im Mittel O(n)",
        ],
        answer: 1,
        explain: "Konstante Zeit ist das Mittel bei guter Verteilung. Kollidieren alle Schlüssel, wird das Nachschlagen zur linearen Suche.",
      },
      {
        q: "Für welche Aufgabe ist eine Hashtabelle eine schlechte Wahl?",
        choices: [
          "Prüfen, ob ein Benutzername schon vergeben ist",
          "Zählen, wie oft jedes einzelne Wort in einem sehr langen Text vorkommt",
          "Alle Einträge mit Schlüsseln zwischen zwei Werten geordnet auflisten",
          "Den Preis zu einer Artikelnummer nachschlagen",
        ],
        answer: 2,
        explain: "Eine Hashtabelle verstreut ihre Schlüssel; sie hat keine brauchbare Ordnung. Bereichs- und Ordnungsfragen brauchen eine sortierte Struktur.",
      },
    ],
  },

  /* ================================================================ */
  "card-sort-race": {
    Theory: () => (
      <>
        <h2>Das Projekt</h2>
        <p>
          Du hast fünf Sortierverfahren auf dem Bildschirm kennengelernt und eine Schreibweise dafür,
          wie ihre Arbeit wächst. In diesem Abschlussprojekt wirst du selbst zum Computer. Mit einem
          Kartenspiel sortierst du 8, 16 und 32 Karten nach drei Verfahren, zählst jeden Vergleich
          und prüfst, ob deine Zahlen so wachsen, wie die Theorie sagt. Du brauchst nur ein
          Kartenspiel, Papier und einen Stift; eine Stoppuhr und eine zweite Person für die
          Strichliste sind nützlich.
        </p>

        <h2>Die Regeln der Maschine</h2>
        <p>
          Ein Computer kann nicht auf ein Blatt Karten schauen und die kleinste sehen. Er kann zwei
          Werte auf einmal ansehen und sagen, welcher größer ist. Um herauszufinden, was die Verfahren
          wirklich kosten, musst du unter derselben Einschränkung arbeiten:
        </p>
        <ul>
          <li>Lege die Karten verdeckt in eine Reihe. Du darfst <strong>zwei</strong> Karten auf einmal aufdecken, vergleichen und wieder umdrehen.</li>
          <li>Jeder solche Blick ist ein <strong>Vergleich</strong>. Mach für jeden einen Strich.</li>
          <li>Dann darfst du Karten tauschen oder verschieben, wie das Verfahren es sagt. Bewegungen werden hier nicht gezählt.</li>
        </ul>
        <p>
          Nimm eine Farbe nach der anderen, damit keine zwei Karten gleich sind: für 8 Karten Ass bis
          8 einer Farbe; für 16 Karten dazu Ass bis 8 einer zweiten Farbe, mit der Abmachung, dass die
          zweite Farbe über der ersten steht; für 32 Karten Ass bis 8 aller vier Farben mit einer
          festen Rangfolge der Farben. Mische vor jedem Durchgang gut.
        </p>

        <h2>Die drei Verfahren, für Karten</h2>
        <p>
          <strong>Selectionsort.</strong> Lege eine Münze auf die erste Karte als &bdquo;bisher
          kleinste&ldquo;. Vergleiche sie der Reihe nach mit jeder anderen Karte; ist die andere
          kleiner, wandert die Münze dorthin. Am Ende der Reihe tauschst du die Karte mit der Münze
          gegen die erste Karte. Wiederhole das für den Rest der Reihe, beginnend bei der zweiten
          Karte, und so weiter.
        </p>
        <p>
          <strong>Insertionsort.</strong> Die erste Karte ist eine sortierte Reihe der Länge 1. Nimm
          die nächste Karte und vergleiche sie mit ihrer linken Nachbarin. Ist sie kleiner, tausche
          die beiden und vergleiche wieder mit der neuen linken Nachbarin. Hör auf, sobald sie nicht
          kleiner ist oder ganz vorn angekommen ist. Dann nimm die nächste Karte.
        </p>
        <p>
          <strong>Mergesort.</strong> Behandle jede Karte als sortierten Stapel aus einer Karte. Führe
          die Stapel paarweise zusammen: Vergleiche die beiden obersten Karten (die kleinste jedes
          Stapels), lege die kleinere auf den neuen Stapel und wiederhole das, bis ein Stapel leer
          ist; dann leg den Rest ohne Vergleich dazu. Aus 8 Einerstapeln werden 4 Zweierstapel, dann
          2 Viererstapel, dann ein Stapel aus acht.
        </p>

        <h2>Was zu erwarten ist</h2>
        <table>
          <thead>
            <tr><th>Karten</th><th>Selectionsort (immer)</th><th>Insertionsort (etwa)</th><th>Mergesort (etwa)</th></tr>
          </thead>
          <tbody>
            <tr><td>8</td><td>28</td><td>19</td><td>16</td></tr>
            <tr><td>16</td><td>120</td><td>73</td><td>46</td></tr>
            <tr><td>32</td><td>496</td><td>276</td><td>121</td></tr>
          </tbody>
        </table>
        <p>
          Die Zahlen für Selectionsort sind exakt: n(n − 1)/2. Die anderen hängen vom Mischen ab; die
          Tabelle nennt Mittelwerte über viele Mischungen, und ein einzelner Durchgang kann leicht um
          ein Fünftel abweichen. Deutlich zeigen sollte sich das <em>Wachstum</em>. Bei den beiden
          quadratischen Verfahren vervierfacht sich die Zahl von 16 auf 32 Karten ungefähr. Bei
          Mergesort wächst sie nur um einen Faktor von etwa 2,6.
        </p>
        <div className="callout note">
          <span className="co-title">Wenn die Zählung nicht stimmt</span>
          <p>
            Ist deine Selectionsort-Zahl für 8 Karten nicht genau 28, wurde ein Vergleich ausgelassen
            oder doppelt gezählt. Dafür ist eine exakte Zahl gut: Sie prüft das Zählen, bevor du den
            übrigen Ergebnissen traust. Echte Experimente nutzen denselben Kniff.
          </p>
        </div>

        <h2>Zeit ist eine andere Messung</h2>
        <p>
          Stoppst du auch die Zeit, wirst du wahrscheinlich feststellen, dass Mergesort in Sekunden
          nicht so weit vorn liegt wie in Vergleichen und bei 8 Karten sogar verlieren kann: Stapel zu
          handhaben dauert länger, als Nachbarn zu tauschen. Das ist der konstante Faktor, den die
          O-Notation weglässt. Deine Hände sind eine Maschine, auf der Bewegen teuer ist. Schreib es
          auf; es ist ein echtes Ergebnis.
        </p>
      </>
    ),
    lab: {
      title: "Zählbogen",
      intro: (
        <>
          <p>
            Trage die Vergleiche ein, die du für jedes Verfahren und jede Kartenzahl gezählt hast. Das
            Diagramm zeigt deine Zahlen als Punkte und als gestrichelte Linien den Mittelwert aus 200
            gemischten Durchläufen der kurseigenen Implementierungen derselben drei Verfahren. Die
            Anzeigen nennen den Faktor, um den jede deiner Zahlen von 16 auf 32 Karten gewachsen ist.
            Stell den Zählbogen auf Sekunden um, um auch Zeiten festzuhalten.
          </p>
        </>
      ),
    },
    checklist: [
      { id: "csr-deck", text: "Die Karten vorbereitet: 8, 16 und 32 Karten ohne zwei gleiche, und eine feste Rangfolge der Farben aufgeschrieben." },
      { id: "csr-rules", text: "Die Regel „immer nur zwei Karten aufdecken“ mit 8 Karten geübt, bis das Zählen der Vergleiche zuverlässig war." },
      { id: "csr-selection", text: "8, 16 und 32 gemischte Karten mit Selectionsort sortiert und jedes Mal die Vergleiche gezählt." },
      { id: "csr-check", text: "Die Selectionsort-Zahlen mit n(n − 1)/2 = 28, 120 und 496 verglichen und bei Abweichungen neu gezählt." },
      { id: "csr-insertion", text: "8, 16 und 32 gemischte Karten mit Insertionsort sortiert und die Vergleiche gezählt." },
      { id: "csr-merge", text: "8, 16 und 32 gemischte Karten mit Mergesort sortiert und die Vergleiche gezählt." },
      { id: "csr-tally", text: "Alle neun Zahlen in den Zählbogen eingetragen und mit den gestrichelten Linien verglichen." },
      { id: "csr-growth", text: "Berechnet, um welchen Faktor die Zahl jedes Verfahrens von 16 auf 32 Karten gewachsen ist, und jeden Faktor n² oder n log n zugeordnet." },
      { id: "csr-special", text: "Insertionsort einmal auf 16 schon sortierte Karten und einmal auf 16 umgekehrt geordnete angewandt und die beiden Zahlen erklärt." },
      { id: "csr-time", text: "Mindestens ein Verfahren bei allen drei Größen gestoppt und aufgeschrieben, warum Sekunden und Vergleiche nicht ganz dieselbe Geschichte erzählen." },
    ],
  },
};

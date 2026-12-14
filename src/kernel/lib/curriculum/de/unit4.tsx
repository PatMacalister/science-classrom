import type { LessonContentDe } from "../localize";

export const unit4De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  trees: {
    Theory: () => (
      <>
        <h2>Daten mit Verzweigungen</h2>
        <p>
          Ein <strong>Baum</strong> besteht aus <strong>Knoten</strong>, die durch Kanten verbunden
          sind. Ein Knoten, die <strong>Wurzel</strong>, steht ganz oben (in der Informatik zeichnet
          man Bäume kopfüber). Jeder Knoten kann <strong>Kinder</strong> unter sich haben, und jeder
          Knoten außer der Wurzel hat genau einen <strong>Elternknoten</strong>. Ein Knoten ohne
          Kinder ist ein <strong>Blatt</strong>. Die Ordner auf einer Festplatte bilden einen Baum,
          ebenso die Elemente einer Webseite und die Aufrufe einer rekursiven Funktion.
        </p>
        <p>
          In einem <strong>Binärbaum</strong> hat jeder Knoten höchstens zwei Kinder, ein linkes und
          ein rechtes. Die <strong>Höhe</strong> eines Baums ist die Anzahl der Ebenen von der Wurzel
          bis zum tiefsten Blatt.
        </p>

        <h2>Der binäre Suchbaum</h2>
        <p>
          Ein <strong>binärer Suchbaum</strong> hält seine Schlüssel durch eine Regel in Ordnung, die
          an jedem Knoten gilt:
        </p>
        <div className="formula">
          alles im linken Teilbaum &lt; Schlüssel des Knotens &lt; alles im rechten Teilbaum
        </div>
        <p>
          Die Suche nach einem Schlüssel ist dann binäre Suche in Baumform. Beginne an der Wurzel. Ist
          der gesuchte Schlüssel kleiner, geh nach links; ist er größer, nach rechts; ist er gleich,
          hast du ihn gefunden. Fällst du unten heraus, ist der Schlüssel nicht vorhanden. Einfügen
          geht genauso: Lauf hinunter, als würdest du suchen, und hänge den neuen Schlüssel als Blatt
          an die Stelle, an der du herausfällst.
        </p>
        <p>
          Damit ist das Problem des sortierten Arrays gelöst. Ein sortiertes Array lässt sich in
          O(log n) durchsuchen, aber Einfügen kostet wegen des Verschiebens O(n). Eine verkettete
          Liste fügt in O(1) ein, lässt sich aber nicht schnell durchsuchen. Ein Suchbaum schafft
          beides in einer Zeit, die proportional zu seiner Höhe ist.
        </p>

        <h2>Die Form entscheidet</h2>
        <p>
          Und die Höhe hängt davon ab, in welcher Reihenfolge die Schlüssel ankamen. Ein Baum mit n
          Knoten kann so niedrig sein wie ⌊log₂ n⌋ + 1 Ebenen: 1.000.000 Schlüssel in 20 Ebenen. Fügst
          du die Schlüssel aber sortiert ein, 5, 10, 15, 20, …, ist jeder neue größer als alle davor
          und kommt rechts an den letzten. Das Ergebnis ist ein einziger langer Ast der Höhe n. Das
          ist eine schräg gezeichnete verkettete Liste, und sie zu durchsuchen ist O(n).
        </p>
        <div className="callout warn">
          <span className="co-title">Der schlechteste Fall ist ein gewöhnlicher Fall</span>
          <p>
            Daten, die schon sortiert ankommen, sind kein seltenes Pech. Namen aus einer
            alphabetischen Datei, Zeitstempel, aufsteigende Rechnungsnummern: Das gehört zu den
            häufigsten Eingaben überhaupt. Ein einfacher binärer Suchbaum ist nur im Mittel
            O(log n), für Schlüssel in zufälliger Reihenfolge.
          </p>
        </div>

        <h2>Balancierte Bäume</h2>
        <p>
          Ein <strong>selbstbalancierender</strong> Baum repariert seine Form nach jedem Einfügen. Die
          älteste Art, der <strong>AVL-Baum</strong> (1962 von Adelson-Velski und Landis
          veröffentlicht), hält diese Regel ein: An jedem Knoten unterscheiden sich die Höhen des
          linken und des rechten Teilbaums um höchstens eins. Verletzt ein Einfügen die Regel, wird
          der Baum durch eine oder zwei <strong>Rotationen</strong> in Ordnung gebracht. Eine Rotation
          hebt ein Kind an die Stelle seines Elternknotens und reicht einen Teilbaum hinüber; sie
          ändert nur wenige Zeiger und stört nie die Links-rechts-Ordnung der Schlüssel.
        </p>
        <p>
          Mit dieser Regel kann die Höhe nie über etwa 1,44 · log₂ n steigen; Suchen, Einfügen und
          Löschen sind also im <em>schlechtesten</em> Fall O(log n), in welcher Reihenfolge die
          Eingabe auch kommt. Andere balancierte Bäume erreichen mit anderen Regeln dasselbe:
          Rot-Schwarz-Bäume in den sortierten Wörterbüchern vieler Programmiersprachen, B-Bäume mit
          Hunderten Kindern pro Knoten in Datenbanken und Dateisystemen.
        </p>

        <h2>Jeden Knoten besuchen</h2>
        <p>
          Eine <strong>Traversierung</strong> (ein Durchlauf) besucht jeden Knoten einmal. Weil ein
          Baum aus kleineren Bäumen besteht, schreibt man sie am natürlichsten rekursiv, und die drei
          klassischen Reihenfolgen unterscheiden sich nur darin, wann der Knoten selbst an die Reihe
          kommt:
        </p>
        <ul>
          <li><strong>Inorder</strong>: linker Teilbaum, dann der Knoten, dann der rechte Teilbaum. Bei einem Suchbaum ergibt das die Schlüssel in sortierter Folge.</li>
          <li><strong>Preorder</strong>: erst der Knoten, dann links, dann rechts. Nützlich, um einen Baum zu kopieren: Eltern kommen vor ihren Kindern.</li>
          <li><strong>Postorder</strong>: links, rechts und der Knoten zuletzt. Nützlich, wenn Kinder zuerst fertig sein müssen, etwa beim Berechnen der Größe eines Ordners.</li>
        </ul>
        <p>
          Eine vierte Reihenfolge, <strong>Ebene für Ebene</strong> von oben, ist nicht rekursiv. Sie
          benutzt eine Warteschlange: Nimm vorn einen Knoten heraus, stell seine Kinder hinten an.
          Dieselbe Idee begegnet dir in der nächsten Lektion unter dem Namen Breitensuche wieder.
        </p>
      </>
    ),
    lab: {
      title: "Einen Suchbaum wachsen lassen",
      intro: (
        <>
          <p>
            Füge Schlüssel einzeln ein und sieh zu, wohin jeder kommt. Der Baum ist ein echter binärer
            Suchbaum; mit eingeschaltetem Schalter ist er ein echter AVL-Baum, der nach jedem Einfügen
            rotiert. Die bernsteinfarbenen Knoten sind die, mit denen bei der Suche nach dem Schlüssel
            auf dem Regler verglichen wird. Der Schrittregler läuft in der gewählten Reihenfolge durch
            den Baum.
          </p>
          <ul>
            <li>Leere den Baum und füge von Hand 50, 30, 70, 20, 40 ein. Sag den Platz jedes Schlüssels voraus, bevor du den Knopf drückst.</li>
            <li>Drücke &bdquo;5, 10, 15 … der Reihe nach einfügen&ldquo; ohne Balancieren. Wie hoch ist der Baum, und wie viele Vergleiche braucht ein Nachschlagen im Mittel?</li>
            <li>Schalte nun für dieselben Schlüssel das Balancieren ein. Vergleiche Höhe, mittlere Vergleiche und die Zahl der Rotationen.</li>
            <li>Füge dieselben Schlüssel mehrmals gemischt ein, ohne Balancieren. Wie nah kommt der Zufall an die kleinstmögliche Höhe?</li>
            <li>Geh eine Inorder-Traversierung eines beliebigen Baums schrittweise durch. Was fällt dir an der Folge auf? Sag dann die ersten fünf Knoten einer Preorder-Traversierung voraus.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Welche Regel definiert einen binären Suchbaum?",
        choices: [
          "An jedem Knoten sind alle Schlüssel im linken Teilbaum kleiner und alle im rechten Teilbaum größer",
          "Jeder Knoten hat genau zwei Kinder",
          "Die Wurzel enthält den kleinsten Schlüssel",
          "Alle Blätter liegen auf derselben Ebene",
        ],
        answer: 0,
        explain: "Die Ordnungsregel an jedem Knoten macht das Suchen durch Links- oder Rechtsgehen erst korrekt.",
      },
      {
        q: "Die Schlüssel 1, 2, 3, …, 100 werden in dieser Reihenfolge in einen binären Suchbaum ohne Balancierung eingefügt. Wie hoch ist er?",
        choices: ["7", "50", "100", "10"],
        answer: 2,
        explain: "Jeder Schlüssel ist größer als alle früheren und wird rechtes Kind des vorigen: ein Ast mit 100 Ebenen.",
      },
      {
        q: "Was bewirkt eine Rotation in einem balancierten Baum?",
        choices: [
          "Sie sortiert die Schlüssel von Grund auf neu",
          "Sie löscht das tiefste Blatt",
          "Sie vertauscht den linken und rechten Teilbaum der Wurzel",
          "Sie ändert wenige Verbindungen, sodass der Baum niedriger wird und die Ordnung der Schlüssel gültig bleibt",
        ],
        answer: 3,
        explain: "Eine Rotation ordnet lokal einige Zeiger um. Die Links-rechts-Ordnung aller Schlüssel bleibt erhalten.",
      },
      {
        q: "Welche Traversierung eines binären Suchbaums liefert die Schlüssel in sortierter Reihenfolge?",
        choices: ["Preorder", "Inorder", "Postorder", "Ebene für Ebene"],
        answer: 1,
        explain: "Linker Teilbaum (alles Kleinere), dann der Knoten, dann der rechte Teilbaum (alles Größere): Inorder.",
      },
      {
        q: "Ein balancierter Suchbaum enthält eine Million Schlüssel. Wie viele Vergleiche braucht ein Nachschlagen ungefähr höchstens?",
        choices: ["Etwa 1.000", "Etwa eine halbe Million", "Etwa 20 bis 30", "Genau 2"],
        answer: 2,
        explain: "Die Höhe liegt nahe bei log₂ von einer Million, also etwa 20; ein AVL-Baum ist höchstens etwa 1,44-mal so hoch.",
      },
    ],
  },

  /* ================================================================ */
  "graphs-and-paths": {
    Theory: () => (
      <>
        <h2>Knoten und Kanten</h2>
        <p>
          Ein <strong>Graph</strong> besteht aus <strong>Knoten</strong> und <strong>Kanten</strong>,
          die Paare von Knoten verbinden. Städte und Straßen, Menschen und Freundschaften, Webseiten
          und Links, die Felder eines Spielbretts und die Züge zwischen ihnen: Wann immer die Frage
          lautet &bdquo;was ist womit verbunden&ldquo;, sind die Daten ein Graph. Ein Baum ist ein
          besonderer Graph ohne geschlossene Rundwege. Eine Kante kann ein <strong>Gewicht</strong>
          haben: eine Länge, eine Zeit, einen Preis. Ein <strong>Pfad</strong> (Weg) ist eine Folge
          von Kanten, die von einem Knoten zu einem anderen führt.
        </p>
        <p>
          Im Computer wird ein Graph meist als <strong>Adjazenzliste</strong> gespeichert: zu jedem
          Knoten die Liste seiner Nachbarn. Das Labor benutzt ein Raster aus Feldern, in dem jedes
          Feld ein Knoten ist, verbunden mit seinen bis zu vier Nachbarn.
        </p>

        <h2>Zwei Arten zu erkunden</h2>
        <p>
          Um herauszufinden, was von einem Startknoten aus erreichbar ist, muss ein Programm die
          Knoten systematisch besuchen und sich merken, welche es schon gesehen hat, sonst läuft es
          ewig im Kreis. Es gibt zwei grundlegende Reihenfolgen, und der einzige Unterschied zwischen
          ihnen ist die Datenstruktur, die die noch wartenden Knoten hält.
        </p>
        <ul>
          <li>
            Die <strong>Breitensuche</strong> (BFS) hält sie in einer <em>Warteschlange</em>. Sie
            besucht alle Knoten einen Schritt vom Start entfernt, dann alle zwei Schritte entfernt
            und so weiter, wie eine Welle, die sich im Wasser ausbreitet. Wenn sie einen Knoten zum
            ersten Mal erreicht, hat sie einen Weg dorthin mit der kleinstmöglichen Zahl von Kanten
            gefunden.
          </li>
          <li>
            Die <strong>Tiefensuche</strong> (DFS) hält sie in einem <em>Stapel</em> oder benutzt
            einfach Rekursion. Sie folgt einem Weg, so weit er führt, und kehrt erst in einer
            Sackgasse um. Sie findet <em>einen</em> Weg, wenn es einen gibt, aber meist keinen
            kurzen. Für andere Fragen ist sie das richtige Werkzeug: Gibt es einen Rundweg, welche
            Teile hängen zusammen, in welcher Reihenfolge müssen Aufgaben erledigt werden.
          </li>
        </ul>
        <p>Beide besuchen jeden Knoten und jede Kante höchstens einmal: O(V + E) bei V Knoten und E Kanten.</p>

        <h2>Wenn Schritte verschieden viel kosten</h2>
        <p>
          Die wenigsten Kanten sind nicht dasselbe wie der billigste Weg. Eine Strecke über drei
          Autobahnabschnitte kann schneller sein als eine über zwei Bergpfade. Für gewichtete Graphen
          ist das klassische Verfahren der <strong>Dijkstra-Algorithmus</strong>, 1959 von Edsger
          Dijkstra veröffentlicht:
        </p>
        <ol>
          <li>Gib dem Start die Entfernung 0 und jedem anderen Knoten die Entfernung &bdquo;unbekannt&ldquo; (unendlich).</li>
          <li>Nimm unter den noch nicht abgeschlossenen Knoten den mit der kleinsten Entfernung. Seine Entfernung ist jetzt endgültig.</li>
          <li>Prüfe für jeden seiner Nachbarn, ob der Weg über diesen Knoten eine kürzere Entfernung ergibt, als der Nachbar bisher hat. Wenn ja, schreib den kleineren Wert auf und merke dir, von welchem Knoten er kam.</li>
          <li>Wiederhole ab Schritt 2, bis das Ziel abgeschlossen ist.</li>
        </ol>
        <p>
          Schritt 2 ist der Kern. Der nächstgelegene nicht abgeschlossene Knoten kann über einen
          Umweg durch weiter entfernte Knoten nicht billiger erreicht werden, <em>sofern keine Kante
          ein negatives Gewicht hat</em>. Mit negativen Gewichten versagt die Begründung, und man
          braucht andere Verfahren. &bdquo;Nimm den kleinsten&ldquo; erledigt eine
          Prioritätswarteschlange, meist ein Heap, und das ergibt eine Laufzeit von O((V + E) · log V).
        </p>

        <h2>A*: Suchen mit Richtungssinn</h2>
        <p>
          Der Dijkstra-Algorithmus breitet sich gleichmäßig in alle Richtungen aus, auch geradewegs
          vom Ziel weg. Weiß man etwas darüber, wo das Ziel liegt, ist das verschwendete Mühe.
          <strong> A*</strong> (&bdquo;A-Stern&ldquo;, 1968 von Hart, Nilsson und Raphael
          veröffentlicht) ordnet die wartenden Knoten nicht nach der bisher zurückgelegten Strecke g,
          sondern nach
        </p>
        <div className="formula">
          f = g + h
          <span className="note">g: Kosten vom Start bis zu diesem Knoten · h: geschätzte Kosten von hier bis zum Ziel</span>
        </div>
        <p>
          Die Schätzung h heißt <strong>Heuristik</strong>. Auf einem Raster mit Zügen in vier
          Richtungen bietet sich die <strong>Manhattan-Distanz</strong> an: die Zahl der Spalten plus
          die Zahl der Zeilen, die noch fehlen, ohne Rücksicht auf Hindernisse.
        </p>
        <div className="callout note">
          <span className="co-title">Die Bedingung, die A* ehrlich hält</span>
          <p>
            A* findet garantiert einen billigsten Weg, wenn die Heuristik die wahren Restkosten nie
            <em> überschätzt</em>. Eine solche Heuristik heißt <strong>zulässig</strong>. Die
            Manhattan-Distanz ist zulässig, solange jeder Schritt mindestens 1 kostet. Mit h = 0
            überall ist A* genau der Dijkstra-Algorithmus. Eine Heuristik, die überschätzt, macht die
            Suche oft noch schneller, aber der gelieferte Weg ist dann womöglich nicht mehr der beste.
          </p>
        </div>
        <p>
          Routenplaner, Roboter und die Figuren in Computerspielen finden ihren Weg alle mit
          Verwandten dieser vier Suchverfahren.
        </p>
      </>
    ),
    lab: {
      title: "Vier Suchen, eine Karte",
      intro: (
        <>
          <p>
            Ein Raster mit einem Start S und einem Ziel G. Mauern sind unpassierbar; ein Feld mit
            Schlamm zu betreten kostet 5 statt 1. Zeichne mit dem Mauszeiger oder dem Finger auf die Karte
            oder lade eine fertige. Alle vier Suchen laufen wirklich auf der Karte, wie sie gezeichnet
            ist; der Schrittregler spielt die Reihenfolge ab, in der die gewählte Suche ihre Felder
            abgeschlossen hat, und die Tabelle darunter vergleicht alle vier.
          </p>
          <p>
            Mit der Tastatur: Setz den Fokus auf die Karte, dann bewegen die Pfeiltasten einen weißen
            Rahmen von Feld zu Feld. Leertaste oder Enter baut auf dem eingerahmten Feld eine Mauer
            oder reißt sie ab, M wechselt den Untergrund von frei über Schlamm zu Mauer und zurück, E
            löscht, S setzt den Start dorthin und G das Ziel. Die Anzeige &bdquo;Cursorfeld&ldquo;
            nennt, wo der Rahmen steht und was dort liegt.
          </p>
          <ul>
            <li>Geh auf dem offenen Feld die Breitensuche und dann A* schrittweise durch. Beschreibe die beiden Formen. Wie viele Felder schließt jede ab?</li>
            <li>Vergleiche bei &bdquo;Mauer mit einer Lücke&ldquo; den Weg der Tiefensuche mit den anderen. Ist es ein Weg? Ist es ein guter?</li>
            <li>Lade &bdquo;Schlamm im Weg&ldquo;. Breitensuche und Dijkstra sind sich jetzt uneins. Welcher Weg hat weniger Schritte, welcher kostet weniger, und warum?</li>
            <li>Finde eine Karte, auf der A* fast so viele Felder abschließt wie Dijkstra. Was macht die Heuristik dort nutzlos?</li>
            <li>Mauere das Ziel vollständig ein. Was meldet jede Suche, und wie viele Felder brauchte sie, um sicher zu sein?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Welche Datenstruktur hält bei der Breitensuche die wartenden Knoten?",
        choices: ["Ein Stapel", "Eine Hashtabelle", "Ein sortiertes Array", "Eine Warteschlange"],
        answer: 3,
        explain: "Zuerst hinein, zuerst hinaus: Die Knoten werden in der Reihenfolge besucht, in der sie entdeckt wurden, und das ergibt das Wellenmuster.",
      },
      {
        q: "Alle Kanten eines Graphen haben dasselbe Gewicht. Welche Suche findet garantiert einen Weg mit den wenigsten Kanten?",
        choices: [
          "Die Tiefensuche",
          "Die Breitensuche",
          "Keine von beiden; dafür braucht man den Dijkstra-Algorithmus",
          "Diejenige, die zuerst gestartet wird",
        ],
        answer: 1,
        explain: "Die Breitensuche erreicht die Knoten in der Reihenfolge ihrer Schrittzahl vom Start; der erste Weg zum Ziel ist also ein kürzester.",
      },
      {
        q: "Bei welchen Graphen kann der Dijkstra-Algorithmus falsche Antworten liefern?",
        choices: [
          "Bei Graphen mit negativen Kantengewichten",
          "Bei Graphen mit mehr als tausend Knoten",
          "Bei Graphen, die Rundwege enthalten",
          "Bei Graphen, in denen alle Gewichte gleich sind",
        ],
        answer: 0,
        explain: "Der Algorithmus behandelt den nächstgelegenen offenen Knoten als endgültig. Eine negative Kante könnte ihn später billiger machen, und das zerstört die Begründung.",
      },
      {
        q: "Was fügt A* dem Dijkstra-Algorithmus hinzu?",
        choices: [
          "Es ignoriert die Gewichte der Kanten",
          "Es sucht gleichzeitig vom Ziel und vom Start aus und trifft sich in der Mitte",
          "Eine Schätzung der Restkosten bis zum Ziel, addiert zu den bisherigen Kosten",
          "Es besucht die Knoten in zufälliger Reihenfolge",
        ],
        answer: 2,
        explain: "A* ordnet die Knoten nach f = g + h. Die Schätzung h zieht die Suche zum Ziel hin.",
      },
      {
        q: "Wann heißt eine Heuristik für A* zulässig?",
        choices: [
          "Wenn sie schnell zu berechnen ist",
          "Wenn sie die wahren Restkosten nie überschätzt",
          "Wenn sie immer genau stimmt",
          "Wenn sie die wahren Restkosten nie unterschätzt",
        ],
        answer: 1,
        explain: "Nie zu hoch. Dann lässt sich A* nicht von einem billigsten Weg weglocken, und seine Antwort ist optimal.",
      },
    ],
  },

  /* ================================================================ */
  "dynamic-programming": {
    Theory: () => (
      <>
        <h2>Dieselbe Arbeit, wieder und wieder</h2>
        <p>
          Die einfache rekursive Fibonacci-Funktion machte für fib(25) eine Viertelmillion Aufrufe,
          obwohl es nur 26 verschiedene Werte zu berechnen gibt, fib(0) bis fib(25). Dieselben kleinen
          Probleme wurden tausendfach gelöst. Von Problemen mit dieser Eigenschaft sagt man, sie
          haben <strong>überlappende Teilprobleme</strong>, und sie sind häufig: überall dort, wo ein
          großes Problem aus den Antworten auf kleinere zusammengesetzt wird und dieselben kleineren
          an vielen Stellen gebraucht werden.
        </p>
        <p>
          <strong>Dynamische Programmierung</strong> ist die Abhilfe: Löse jedes Teilproblem genau
          einmal und behalte die Antwort. Das geht auf zwei Arten.
        </p>
        <ul>
          <li><strong>Von oben nach unten (Memoisation)</strong>: Behalte die rekursive Funktion, aber lass sie zuerst in einer Tabelle nachsehen. Steht die Antwort dort, gib sie zurück; wenn nicht, berechne sie und schreib sie auf.</li>
          <li><strong>Von unten nach oben (Tabellierung)</strong>: Lass die Rekursion weg. Fülle die Tabelle in einer Reihenfolge, in der alles, was eine Zelle braucht, schon da ist, beginnend bei den kleinsten Teilproblemen.</li>
        </ul>
        <p>
          Der Name beschreibt übrigens nichts. Der Mathematiker Richard Bellman wählte ihn in den
          1950er-Jahren, nach eigener Darstellung auch, weil er eindrucksvoll klang;
          &bdquo;Programmierung&ldquo; hieß Planung, nicht das Schreiben von Code.
        </p>

        <h2>Ein echtes Problem: Wie verschieden sind zwei Wörter?</h2>
        <p>
          Eine Rechtschreibprüfung muss entscheiden, welches Wort im Wörterbuch dem Getippten am
          nächsten ist. Ein gängiges Maß ist die <strong>Editierdistanz</strong>
          (Levenshtein-Distanz, nach Wladimir Lewenstein, 1965): die kleinste Zahl von Änderungen an
          einzelnen Buchstaben, die das eine Wort in das andere verwandeln. Drei Änderungen sind
          erlaubt: einen Buchstaben <strong>einfügen</strong>, einen <strong>löschen</strong>, einen
          durch einen anderen <strong>ersetzen</strong>. Von &bdquo;kitten&ldquo; nach
          &bdquo;sitting&ldquo; sind es 3: k durch s ersetzen, e durch i ersetzen, g einfügen.
        </p>

        <h2>Die Rekursionsgleichung finden</h2>
        <p>
          Sei d(i, j) die Editierdistanz zwischen den ersten i Buchstaben von Wort A und den ersten j
          Buchstaben von Wort B. Betrachte die letzten Buchstaben dieser beiden Stücke. Wie die beste
          Folge von Änderungen auch aussieht, sie endet auf eine von drei Arten:
        </p>
        <ul>
          <li>Der letzte Buchstabe des Stücks von A wird <strong>gelöscht</strong>: Kosten d(i − 1, j) + 1;</li>
          <li>der letzte Buchstabe des Stücks von B wird <strong>eingefügt</strong>: Kosten d(i, j − 1) + 1;</li>
          <li>die beiden letzten Buchstaben werden <strong>einander zugeordnet</strong>: Kosten d(i − 1, j − 1), plus 1, wenn sie verschieden sind (eine Ersetzung), und plus 0, wenn sie gleich sind.</li>
        </ul>
        <div className="formula">
          d(i, j) = das Kleinste dieser drei
          <span className="note">mit d(i, 0) = i und d(0, j) = j: Ein Stück zu leeren oder aufzubauen kostet eine Änderung pro Buchstabe</span>
        </div>
        <p>
          Das funktioniert wegen einer Eigenschaft namens <strong>optimale Teilstruktur</strong>: Die
          beste Lösung des ganzen Problems enthält beste Lösungen seiner Teilprobleme. Führt der Weg
          zu d(i, j) über d(i − 1, j), muss er einen besten Weg dorthin benutzen; einen schlechteren
          könnte man gegen einen besseren austauschen.
        </p>

        <h2>Von der Rekursion zur Tabelle</h2>
        <p>
          Als einfache rekursive Funktion geschrieben, macht jeder Aufruf drei weitere. Für zwei
          Wörter mit zehn Buchstaben sind das viele Millionen Aufrufe. Es gibt aber nur 11 × 11 = 121
          verschiedene Paare (i, j). Also leg eine Tabelle an, mit einer Zeile für jedes i und einer
          Spalte für jedes j, fülle Zeile 0 und Spalte 0 direkt aus und dann den Rest Zeile für
          Zeile. Jede Zelle braucht nur ihre Nachbarn oben, links und schräg links oben, und die sind
          schon da.
        </p>
        <p>
          Die Antwort steht in der Ecke unten rechts. Die Arbeit ist ein Schritt konstanter Zeit pro
          Zelle: O(m · n) für Wörter der Längen m und n, statt exponentiell. Das ist der ganze Trick,
          und er gehört zu den mächtigsten des Fachs.
        </p>

        <h2>Die Änderungen ablesen</h2>
        <p>
          Die Tabelle enthält mehr als die Zahl. Beginne in der Ecke unten rechts und geh zurück,
          jedes Mal zu dem Nachbarn, von dem der Wert der Zelle stammt: schräg (übernehmen oder
          ersetzen), nach oben (löschen) oder nach links (einfügen). Die Schritte, rückwärts gelesen,
          sind eine kürzeste Folge von Änderungen, und sie zeigen, wie die beiden Wörter aneinander
          ausgerichtet sind.
        </p>
        <div className="callout note">
          <span className="co-title">Dieselbe Tabelle anderswo</span>
          <p>
            Der Vergleich zweier Fassungen einer Datei (&bdquo;diff&ldquo;), das Ausrichten zweier
            DNA-Sequenzen in der Biologie und das Kürzeste-Wege-Verfahren für Graphen mit negativen
            Gewichten sind alle dynamische Programmierung über einer Tabelle von Teilproblemen. Die
            Teilprobleme sehen zu lernen ist die Kunst; die Tabelle ergibt sich dann.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Editiertabelle füllen",
      intro: (
        <>
          <p>
            Tippe zwei Wörter mit bis zu neun Buchstaben. Die Tabelle ist die echte Tabelle der
            dynamischen Programmierung für sie, aufgedeckt mit einer Zelle pro Schritt. Für die
            aktuelle Zelle zeigt das Feld rechts die drei Kandidaten und welcher der kleinste ist, und
            der Satz unter der Tabelle beschreibt denselben Schritt in Worten. Nach der letzten Zelle wird der Weg zurückverfolgt, und die beiden Wörter erscheinen
            aneinander ausgerichtet.
          </p>
          <ul>
            <li>Rechne vor dem ersten Schritt die erste Zeile innerer Zellen für &bdquo;kitten&ldquo; und &bdquo;sitting&ldquo; von Hand aus und prüfe dann.</li>
            <li>Vergleiche die Anzeigen &bdquo;Zellen der ganzen Tabelle&ldquo; und &bdquo;Aufrufe der einfachen Rekursion&ldquo;. Verlängere beide Wörter Buchstabe für Buchstabe und beobachte die zwei Zahlen.</li>
            <li>Probiere ein Wort und dasselbe Wort mit einem fehlenden Buchstaben in der Mitte. Welche Änderung zeigt die Ausrichtung?</li>
            <li>Wie groß ist die Editierdistanz zwischen einem Wort und seiner Umkehrung, etwa &bdquo;stressed&ldquo; und &bdquo;desserts&ldquo;? Kannst du sagen, warum sie nicht größer als die Länge sein kann?</li>
            <li>Finde zwei Wörter mit fünf Buchstaben und Editierdistanz 5. Was muss für sie gelten?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Welche Eigenschaft eines Problems macht dynamische Programmierung lohnend?",
        choices: [
          "Seine Eingabe ist sortiert",
          "Es hat keine rekursive Beschreibung",
          "Dieselben Teilprobleme treten immer wieder auf",
          "Es lässt sich nur näherungsweise lösen, nie exakt",
        ],
        answer: 2,
        explain: "Überlappende Teilprobleme: Jedes einmal zu lösen und die Antwort zu speichern beseitigt die wiederholte Arbeit.",
      },
      {
        q: "Was ist Memoisation?",
        choices: [
          "Das Ergebnis jedes Teilproblems bei der ersten Berechnung speichern und danach wiederverwenden",
          "Einen Algorithmus auswendig lernen",
          "Eine Tabelle durch eine rekursive Funktion ersetzen",
          "Die Teilprobleme nach Größe sortieren",
        ],
        answer: 0,
        explain: "Dynamische Programmierung von oben nach unten: Die Rekursion bleibt, aber jede Antwort wird nur einmal berechnet.",
      },
      {
        q: "Wie groß ist die Editierdistanz zwischen „cat“ und „cart“?",
        choices: ["0", "2", "4", "1"],
        answer: 3,
        explain: "Eine Einfügung (das r) macht aus „cat“ das Wort „cart“.",
      },
      {
        q: "Zwei Wörter haben 8 und 6 Buchstaben. Wie viele Zellen hat die Editierdistanz-Tabelle, Zeile 0 und Spalte 0 mitgezählt?",
        choices: ["48", "63", "14", "56"],
        answer: 1,
        explain: "(8 + 1) × (6 + 1) = 63.",
      },
      {
        q: "Von welchen Zellen hängt eine innere Zelle der Editierdistanz-Tabelle ab?",
        choices: [
          "Von allen Zellen der Zeile darüber",
          "Nur von der einen Zelle direkt links daneben in der Zeile",
          "Von jeder bisher gefüllten Zelle",
          "Von den Zellen oben, links und schräg links oben",
        ],
        answer: 3,
        explain: "Löschen (oben), Einfügen (links), Übernehmen oder Ersetzen (schräg): drei Nachbarn, also kostet jede Zelle konstante Zeit.",
      },
    ],
  },
};

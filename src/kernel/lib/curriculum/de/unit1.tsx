import type { LessonContentDe } from "../localize";

export const unit1De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  algorithms: {
    Theory: () => (
      <>
        <h2>Ein Rezept ohne Spielraum</h2>
        <p>
          Ein <strong>Algorithmus</strong> ist eine endliche Folge eindeutiger Schritte, die aus einer
          Eingabe eine Ausgabe macht. Ein Kuchenrezept ist beinahe einer, aber &bdquo;backen, bis er
          goldbraun ist&ldquo; überlässt dem Koch ein Urteil. Ein Algorithmus lässt keines offen: Jeder
          Schritt muss so klar sein, dass jemand, der den Zweck nicht versteht, oder eine Maschine ihn
          ausführen kann. Und er muss nach endlich vielen Schritten <em>anhalten</em>.
        </p>
        <p>
          Das Wort geht auf den Namen des persischen Mathematikers al-Chwarizmi zurück, der im
          neunten Jahrhundert ein Buch über das Rechnen mit indischen Ziffern schrieb. Die Idee ist
          noch älter. Das Verfahren, das Euklid um 300 v. Chr. für den größten gemeinsamen Teiler
          zweier Zahlen beschrieb, ist ein Algorithmus im vollen heutigen Sinn und noch immer in
          Gebrauch.
        </p>

        <h2>Drei Bausteine</h2>
        <p>Jeder Algorithmus, wie groß auch immer, besteht aus drei Arten von Strukturen:</p>
        <ul>
          <li><strong>Sequenz</strong> (Folge): Tu dies, dann dies, dann dies, der Reihe nach.</li>
          <li><strong>Verzweigung</strong> (Auswahl): <em>Wenn</em> eine Bedingung gilt, tu das eine, sonst das andere.</li>
          <li><strong>Wiederholung</strong>: Tu etwas immer wieder, <em>solange</em> eine Bedingung gilt, oder einmal für jedes Element einer Liste. Ein solcher wiederholter Block ist eine <strong>Schleife</strong>.</li>
        </ul>
        <p>
          Dieser Kurs schreibt Algorithmen in <strong>Pseudocode</strong>: gegliedertem Halbdeutsch,
          das sich um die Grammatik einer bestimmten Programmiersprache nicht kümmert. Die Einrückung
          zeigt, welche Schritte in eine Schleife oder Verzweigung gehören.
        </p>

        <h2>Variablen und Zustand</h2>
        <p>
          Eine <strong>Variable</strong> ist ein benanntes Fach, das einen Wert enthält. Der Pfeil in
          <code> a ← b</code> ist eine <strong>Zuweisung</strong>: Rechne die rechte Seite aus und lege
          das Ergebnis in das Fach links; was dort war, wird ersetzt. Das ist eine Handlung, keine
          Aussage; <code>n ← n + 1</code> ist völlig sinnvoll und heißt &bdquo;mach n um eins
          größer&ldquo;.
        </p>
        <p>
          Die Werte aller Variablen in einem Augenblick sind der <strong>Zustand</strong> des
          Programms. Ein Programm auszuführen heißt, Schritt für Schritt von Zustand zu Zustand zu
          gehen. Mehr geschieht nicht. Wer den Zustand und die nächste Zeile kennt, weiß genau, was
          als Nächstes kommt.
        </p>

        <h2>Von Hand nachvollziehen</h2>
        <p>
          Die nützlichste Fertigkeit beim Programmieren ist, Computer zu spielen: die Zeilen einzeln
          durchzugehen und nach jeder den Zustand aufzuschreiben. Hier ist der euklidische Algorithmus
          und seine <strong>Ablauftabelle</strong> (Trace-Tabelle) für die Eingaben 48 und 18:
        </p>
        <pre>{`1  Eingabe a, b
2  solange b ≠ 0
3      r ← a mod b
4      a ← b
5      b ← r
6  Ausgabe a`}</pre>
        <table>
          <thead>
            <tr><th>nach Zeile</th><th>a</th><th>b</th><th>r</th></tr>
          </thead>
          <tbody>
            <tr><td>1</td><td>48</td><td>18</td><td>–</td></tr>
            <tr><td>3, 4, 5</td><td>18</td><td>12</td><td>12</td></tr>
            <tr><td>3, 4, 5</td><td>12</td><td>6</td><td>6</td></tr>
            <tr><td>3, 4, 5</td><td>6</td><td>0</td><td>0</td></tr>
            <tr><td>6</td><td colSpan={3}>Ausgabe: 6</td></tr>
          </tbody>
        </table>
        <p>
          Dabei ist <code>a mod b</code> der Rest, wenn man a durch b teilt. Eine Ablauftabelle fängt
          die meisten Fehler ab, lange bevor ein Computer im Spiel ist, und so wirst du im
          Abschlussprojekt dieses Kurses deine eigenen Programme prüfen.
        </p>

        <h2>Erst korrekt, dann schnell</h2>
        <p>
          An jeden Algorithmus lassen sich zwei Fragen stellen. Ist er <strong>korrekt</strong>:
          Liefert er für <em>jede</em> erlaubte Eingabe die richtige Ausgabe, und hält er immer an?
          Und wie viel Arbeit macht er? Die beiden Fragen sind unabhängig. Ein Verfahren kann richtig
          und hoffnungslos langsam sein oder schnell und bei einer von einer Million Eingaben falsch.
        </p>
        <p>
          Testen hilft bei der ersten Frage, kann sie aber nicht entscheiden. Zehn Eingaben
          auszuprobieren zeigt, dass der Algorithmus für diese zehn funktioniert. Der Informatiker
          Edsger Dijkstra sagte es so: Durch Testen lässt sich die Anwesenheit von Fehlern zeigen, nie
          ihre Abwesenheit. Für Gewissheit braucht es eine Begründung. Bei Euklid: Der Rest r ist
          immer kleiner als b, also schrumpft b in jeder Runde und muss 0 erreichen, und die
          gemeinsamen Teiler von a und b sind dieselben wie die von b und r, also geht die Antwort
          unterwegs nie verloren.
        </p>
        <div className="callout note">
          <span className="co-title">Das erste veröffentlichte Programm</span>
          <p>
            1843 veröffentlichte Ada Lovelace Anmerkungen zu Charles Babbages geplanter Analytical
            Engine. Sie enthalten einen schrittweisen Plan, mit dem die Maschine eine Folge namens
            Bernoulli-Zahlen berechnen sollte, samt einer Tabelle, wie sich ihre Variablen ändern;
            er gilt oft als das erste veröffentlichte Computerprogramm. Die Maschine selbst wurde nie
            fertiggestellt.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Computer spielen",
      intro: (
        <>
          <p>
            Drei kurze Programme in nummeriertem Pseudocode. Geh eines schrittweise durch: Die
            aktuelle Zeile ist im Listing markiert, die Ablauftabelle wächst mit jeder ausgeführten
            Zeile um eine Reihe, und das Bild darunter zeigt die Variablen. Der Tracer führt den
            echten Algorithmus aus; jede Eingabe, die du wählst, ergibt also einen wahren Ablauf.
          </p>
          <ul>
            <li>Sag vor jedem Schritt des euklidischen Algorithmus an, was a, b und r sein werden. Fang mit 48 und 18 an.</li>
            <li>Finde zwei Eingaben unter 200, für die Euklid möglichst viele Runden braucht. Was haben solche Paare gemeinsam?</li>
            <li>Wie oft wird bei &bdquo;größte Zahl&ldquo; die Zeile 5 ausgeführt, wenn die Liste schon aufsteigend geordnet ist? Und absteigend?</li>
            <li>Wie viele Zeilen führt der Primzahltest für 97 aus, wie viele für 98? Warum genügt es, Teiler bis zur Quadratwurzel zu probieren?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was wird von einem Algorithmus NICHT verlangt?",
        choices: [
          "Jeder Schritt ist so eindeutig, dass er ohne eigenes Urteil ausführbar ist",
          "Er ist in einer Programmiersprache geschrieben",
          "Er hält nach endlich vielen Schritten an",
          "Er erzeugt aus seiner Eingabe eine Ausgabe",
        ],
        answer: 1,
        explain: "Ein Algorithmus ist das Verfahren, nicht seine Formulierung. Euklids Verfahren stand in griechischer Prosa, mehr als zweitausend Jahre vor jeder Programmiersprache.",
      },
      {
        q: "Was bewirkt die Zeile n ← n + 1?",
        choices: [
          "Sie behauptet eine Gleichung, die nie wahr sein kann, und ist ein Fehler",
          "Sie vergleicht n mit n + 1 und liefert „falsch“",
          "Sie legt eine zweite Variable namens n + 1 an",
          "Sie rechnet n + 1 aus und speichert das Ergebnis wieder in n",
        ],
        answer: 3,
        explain: "Der Pfeil ist eine Zuweisung: die rechte Seite mit dem alten Wert auswerten, dann den Inhalt von n ersetzen.",
      },
      {
        q: "Der euklidische Algorithmus beginnt mit a = 30 und b = 12. Welche Werte haben a und b nach der ersten Runde der Schleife?",
        choices: ["a = 12, b = 6", "a = 18, b = 12", "a = 6, b = 0", "a = 12, b = 30"],
        answer: 0,
        explain: "r = 30 mod 12 = 6; dann bekommt a das alte b (12) und b bekommt r (6).",
      },
      {
        q: "„Wiederhole, solange die Liste nicht sortiert ist“ ist ein Beispiel für welchen Baustein?",
        choices: ["Sequenz", "Verzweigung", "Wiederholung", "Zuweisung"],
        answer: 2,
        explain: "Ein Block, der immer wieder ausgeführt wird, solange eine Bedingung gilt, ist eine Schleife: Wiederholung.",
      },
      {
        q: "Ein Programm liefert für alle zwanzig getesteten Eingaben die richtige Antwort. Was weißt du?",
        choices: [
          "Dass es für jede Eingabe derselben Art korrekt ist",
          "Dass es für diese zwanzig Eingaben korrekt ist, und über die übrigen nichts Sicheres",
          "Dass es außer korrekt auch schnell ist",
          "Dass es für jede mögliche Eingabe anhält",
        ],
        answer: 1,
        explain: "Tests zeigen, was bei den getesteten Eingaben geschieht. Korrektheit für alle Eingaben braucht eine Begründung, nicht nur Beispiele.",
      },
    ],
  },

  /* ================================================================ */
  searching: {
    Theory: () => (
      <>
        <h2>Der einfachste Weg: alles ansehen</h2>
        <p>
          Du hast eine Liste und willst wissen, ob ein bestimmtes Element, das <strong>Ziel</strong>,
          darin vorkommt und wo. Die <strong>lineare Suche</strong> tut das Naheliegende:
        </p>
        <pre>{`für i von 0 bis n − 1
    wenn L[i] = Ziel
        Ausgabe i und Ende
Ausgabe "nicht gefunden"`}</pre>
        <p>
          Sie funktioniert auf jeder Liste, in jeder Reihenfolge. Ihre Kosten sind leicht anzugeben.
          Ist das Ziel das erste Element, genügt ein Vergleich. Ist es das letzte oder fehlt es,
          werden alle n Elemente verglichen. Im Mittel, für ein Ziel irgendwo in der Liste, etwa die
          Hälfte: (n + 1) / 2.
        </p>

        <h2>Ein besserer Weg, wenn die Liste sortiert ist</h2>
        <p>
          Denk an das Ratespiel &bdquo;Ich denke mir eine Zahl zwischen 1 und 100&ldquo; mit den
          Antworten &bdquo;höher&ldquo; und &bdquo;tiefer&ldquo;. Niemand rät 1, 2, 3 … Du rätst 50, und
          wie die Antwort auch lautet, die Hälfte der Zahlen scheidet aus. Die
          <strong> binäre Suche</strong> wendet das auf eine sortierte Liste an:
        </p>
        <pre>{`lo ← 0, hi ← n − 1
solange lo ≤ hi
    mid ← (lo + hi) div 2
    wenn L[mid] = Ziel: Ausgabe mid und Ende
    wenn L[mid] < Ziel: lo ← mid + 1
    sonst:              hi ← mid − 1
Ausgabe "nicht gefunden"`}</pre>
        <p>
          Die Variablen lo und hi markieren den Teil der Liste, in dem das Ziel noch liegen kann. Jeder
          Vergleich mit dem mittleren Element findet das Ziel oder halbiert diesen Teil.
        </p>
        <div className="callout warn">
          <span className="co-title">Die Vorbedingung</span>
          <p>
            Die binäre Suche ist nur auf einer <strong>sortierten</strong> Liste korrekt. Der Schritt
            &bdquo;das mittlere Element ist zu klein, also muss das Ziel rechts liegen&ldquo; ist ein
            Schluss aus der Ordnung. Auf einer unsortierten Liste läuft der Algorithmus trotzdem,
            hält trotzdem an und meldet womöglich &bdquo;nicht gefunden&ldquo; für ein Element, das
            vorhanden ist.
          </p>
        </div>

        <h2>Halbieren und Logarithmen</h2>
        <p>
          Wie oft kann man n halbieren, bis nur ein Element übrig ist? Diese Zahl ist der
          <strong> Logarithmus zur Basis 2</strong> von n, geschrieben log₂ n. Er ist die Umkehrung des
          Verdoppelns: 2¹⁰ = 1.024, also log₂ 1.024 = 10. Logarithmen wachsen äußerst langsam. Eine
          doppelt so lange Liste kostet nur einen Schritt mehr.
        </p>
        <div className="formula">
          höchste Zahl der Vergleiche bei der binären Suche = ⌊log₂ n⌋ + 1
          <span className="note">⌊ ⌋ bedeutet: auf eine ganze Zahl abrunden</span>
        </div>
        <table>
          <thead>
            <tr><th>Elemente n</th><th>Lineare Suche, schlechtester Fall</th><th>Binäre Suche, schlechtester Fall</th></tr>
          </thead>
          <tbody>
            <tr><td>16</td><td>16</td><td>5</td></tr>
            <tr><td>1.000</td><td>1.000</td><td>10</td></tr>
            <tr><td>1.000.000</td><td>1.000.000</td><td>20</td></tr>
            <tr><td>1.000.000.000</td><td>1.000.000.000</td><td>30</td></tr>
          </tbody>
        </table>
        <p>
          Tausendmal mehr Daten kosten die binäre Suche zehn Vergleiche mehr. Das ist in diesem Kurs
          das erste Beispiel für etwas, das immer wiederkehrt: Die Wahl des Algorithmus kann weit mehr
          ausmachen als die Geschwindigkeit der Maschine.
        </p>

        <h2>Lohnt es sich, erst zu sortieren?</h2>
        <p>
          Die binäre Suche gibt es nicht umsonst, denn jemand muss die Liste sortieren und sortiert
          halten. Für eine einzige Suche in einer unsortierten Liste ist die lineare Suche das richtige
          Werkzeug. Wird dieselbe Liste oft durchsucht, macht sich einmaliges Sortieren schnell
          bezahlt. Darum sind Wörterbücher, Telefonbücher und das Register hinten im Buch alphabetisch
          geordnet, und darum führen Datenbanken sortierte Indizes ihrer Tabellen.
        </p>
      </>
    ),
    lab: {
      title: "Finde die Karte",
      intro: (
        <>
          <p>
            Eine sortierte Reihe von Karten liegt verdeckt. Wähle ein Ziel und ein Verfahren und decke
            dann Vergleich für Vergleich Karten auf. Bei der binären Suche wird der ausgeschlossene
            Teil der Reihe dunkel. Beide Verfahren sind die echten Algorithmen; die Anzeigen zählen
            die Vergleiche und nennen den schlechtesten Fall für die aktuelle Größe.
          </p>
          <ul>
            <li>Bei welcher Zielposition muss die lineare Suche unter 16 Karten am meisten arbeiten? Bei welcher die binäre?</li>
            <li>Suche mit beiden Verfahren nach einem Ziel, das fehlt. Wie viele Vergleiche braucht jedes, um sicher zu sein?</li>
            <li>Geh von 16 auf 32, 64 und 128 Karten. Wie ändert sich jeder schlechteste Fall bei jeder Verdopplung?</li>
            <li>Ist die binäre Suche jemals langsamer als die lineare? Finde ein Ziel, bei dem sie es ist.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Eine Liste mit 200 Elementen wird linear nach einem Ziel durchsucht, das nicht darin vorkommt. Wie viele Elemente werden verglichen?",
        choices: ["100", "8", "200", "1"],
        answer: 2,
        explain: "Um sicher zu sein, dass das Ziel fehlt, muss die lineare Suche jedes Element ansehen.",
      },
      {
        q: "Was muss für eine Liste gelten, bevor man die binäre Suche auf sie anwenden darf?",
        choices: [
          "Sie muss sortiert sein",
          "Ihre Länge muss eine Zweierpotenz sein",
          "Sie darf kein Element doppelt enthalten",
          "Sie muss das Ziel enthalten",
        ],
        answer: 0,
        explain: "Jeder Schritt verwirft die halbe Liste aufgrund der Ordnung. Ohne Ordnung ist dieser Schluss falsch.",
      },
      {
        q: "Wie groß ist log₂ 64?",
        choices: ["8", "32", "128", "6"],
        answer: 3,
        explain: "64 = 2⁶: Sechsmal halbiert ergibt 64 den Wert 1.",
      },
      {
        q: "Eine sortierte Liste wächst von 1.000 auf 2.000 Elemente. Wie ändert sich der schlechteste Fall der binären Suche?",
        choices: [
          "Er verdoppelt sich, von 10 auf 20 Vergleiche",
          "Er wächst um einen Vergleich, von 10 auf 11",
          "Er bleibt genau gleich",
          "Er wächst um tausend Vergleiche",
        ],
        answer: 1,
        explain: "Eine zusätzliche Halbierung erledigt eine doppelt so lange Liste: ⌊log₂ 2000⌋ + 1 = 11.",
      },
      {
        q: "Du musst einen Namen ein einziges Mal in einer unsortierten Liste mit 500 Namen nachschlagen. Welches Verfahren ist vernünftig?",
        choices: [
          "Die Liste sortieren, dann binär suchen",
          "Direkt binär suchen, denn das braucht in jedem Fall höchstens 9 Vergleiche",
          "Lineare Suche: Vorher zu sortieren würde mehr kosten, als es spart",
          "Ohne Sortieren ist es nicht möglich",
        ],
        answer: 2,
        explain: "500 Namen zu sortieren kostet Tausende Vergleiche; eine einzelne lineare Suche höchstens 500. Sortieren lohnt sich erst, wenn man oft sucht.",
      },
    ],
    problems: [
      {
        prompt: "Wie viele Vergleiche kann die binäre Suche auf einer sortierten Liste mit 1.000 Elementen höchstens brauchen?",
        answer: 10,
        unit: "Vergleiche",
        tolerancePct: 0.1,
        hint: "⌊log₂ n⌋ + 1. Welche ist die größte Zweierpotenz, die 1.000 nicht übersteigt?",
        explain: "2⁹ = 512 ≤ 1.000 < 1.024 = 2¹⁰, also ⌊log₂ 1.000⌋ = 9, und 9 + 1 = 10.",
      },
      {
        prompt: "Und auf einer sortierten Liste mit 1.000.000 Elementen?",
        answer: 20,
        unit: "Vergleiche",
        tolerancePct: 0.1,
        hint: "2²⁰ = 1.048.576.",
        explain: "2¹⁹ = 524.288 ≤ 1.000.000 < 2²⁰, also ⌊log₂ n⌋ = 19, und die Antwort ist 20.",
      },
      {
        prompt: "Ein Ziel liegt sicher irgendwo in einer unsortierten Liste mit 500 Elementen, jede Position gleich wahrscheinlich. Wie viele Vergleiche braucht die lineare Suche im Mittel?",
        answer: 250.5,
        unit: "Vergleiche",
        tolerancePct: 1,
        hint: "Der Mittelwert von 1, 2, 3, …, n ist (n + 1) / 2.",
        explain: "(500 + 1) / 2 = 250,5.",
      },
      {
        prompt: "Wie groß ist log₂ 4.096?",
        answer: 12,
        unit: "",
        tolerancePct: 0.1,
        hint: "Halbiere 4.096 immer wieder und zähle mit, oder denk an 2¹⁰ = 1.024.",
        explain: "1.024 × 4 = 4.096, also 4.096 = 2¹⁰ × 2² = 2¹².",
      },
      {
        prompt: "Ein Computer schafft 10 Millionen Vergleiche pro Sekunde. Wie viele Sekunden dauert eine lineare Suche durch 1 Milliarde Elemente im schlechtesten Fall?",
        answer: 100,
        unit: "s",
        tolerancePct: 1,
        hint: "Teile die Anzahl der Vergleiche durch die Vergleiche pro Sekunde.",
        explain: "1.000.000.000 / 10.000.000 = 100 Sekunden. Die binäre Suche braucht auf denselben Daten, wenn sie sortiert sind, 30 Vergleiche: drei Millionstel Sekunden.",
      },
    ],
  },

  /* ================================================================ */
  sorting: {
    Theory: () => (
      <>
        <h2>Warum das Sortieren eine eigene Lektion bekommt</h2>
        <p>
          Sortierte Daten lassen sich durch Halbieren durchsuchen, Doppelte liegen nebeneinander, und
          das größte und das kleinste Element sind sofort gefunden. Sortieren gehört deshalb zu den
          häufigsten Aufgaben eines Computers. Es ist auch das klassische Beispiel dafür, dass
          verschiedene Algorithmen für dieselbe Aufgabe enorm verschieden viel Arbeit machen. Alle
          fünf Verfahren unten bestehen aus zwei Operationen: zwei Elemente <strong>vergleichen</strong>
          und Elemente <strong>bewegen</strong>.
        </p>

        <h2>Drei einfache Verfahren</h2>
        <p>
          <strong>Bubblesort</strong> geht durch die Liste und vertauscht jedes Nachbarpaar, das falsch
          herum steht. Nach einem Durchgang ist das größte Element ans Ende gewandert, nach dem
          nächsten das zweitgrößte und so weiter. Macht ein Durchgang gar keinen Tausch, ist die Liste
          sortiert, und der Algorithmus kann aufhören.
        </p>
        <p>
          <strong>Insertionsort</strong> (Sortieren durch Einfügen) ist die Art, wie die meisten
          Menschen ein Kartenblatt ordnen. Halte den linken Teil sortiert. Nimm das nächste Element
          und schiebe es nach links, an jedem größeren vorbei, bis es an seinem Platz sitzt. In einer
          Liste, die schon fast geordnet ist, bewegt sich jedes Element kaum, und das Verfahren ist
          sehr schnell.
        </p>
        <p>
          <strong>Selectionsort</strong> (Sortieren durch Auswählen) sucht im unsortierten Teil das
          kleinste Element und tauscht es nach vorn; dann dasselbe mit dem Rest. Es macht sehr wenige
          Tauschvorgänge, höchstens n − 1, aber immer gleich viele Vergleiche, n(n − 1)/2, selbst wenn
          die Liste schon sortiert war.
        </p>
        <p>
          Bei allen dreien wächst die Zahl der Vergleiche auf einer gemischten Liste mit dem
          <em> Quadrat</em> von n. Zehnmal so viele Elemente bedeuten etwa hundertmal so viel Arbeit.
        </p>

        <h2>Zwei schnelle Verfahren</h2>
        <p>
          <strong>Mergesort</strong> beruht auf einer Beobachtung: Zwei bereits sortierte Listen lassen
          sich in einem einzigen Durchgang zu einer sortierten Liste <em>mischen</em>, indem man immer
          das kleinere der beiden vordersten Elemente nimmt. Also: die Liste halbieren, jede Hälfte
          sortieren (nach demselben Verfahren, also wieder halbieren) und mischen. Eine Liste aus n
          Elementen lässt sich log₂ n-mal halbieren, und jede Ebene kostet etwa n Vergleiche fürs
          Mischen, insgesamt etwa n · log₂ n. Das gilt für jede Eingabe. Der Preis ist ein zweites
          Feld gleicher Größe, in das gemischt wird.
        </p>
        <p>
          <strong>Quicksort</strong>, um 1960 von Tony Hoare erfunden, wählt ein Element als
          <strong> Pivot</strong>, bringt alles Kleinere nach links und alles Größere nach rechts und
          sortiert dann beide Seiten auf dieselbe Weise. Teilen die Pivots die Liste ungefähr in der
          Mitte, ist die Arbeit wieder etwa n · log₂ n, und in der Praxis ist Quicksort oft das
          schnellste Verfahren überhaupt, weil es die Elemente innerhalb der Liste bewegt und kein
          zweites Feld braucht. Aber das Pivot kann schlecht gewählt sein. Die Fassung im Labor nimmt
          immer das letzte Element des Bereichs; bei einer schon sortierten Liste ist das jedes Mal
          das größte, eine Seite bleibt leer, und die Arbeit steigt auf n²/2. Echte Bibliotheken
          wählen das Pivot sorgfältiger, etwa den Median dreier Elemente oder ein zufälliges.
        </p>

        <h2>Bester, mittlerer und schlechtester Fall</h2>
        <table>
          <thead>
            <tr><th>Verfahren</th><th>Bester Fall</th><th>Mittel</th><th>Schlechtester Fall</th><th>Stabil?</th></tr>
          </thead>
          <tbody>
            <tr><td>Bubblesort</td><td>n (schon sortiert)</td><td>n²</td><td>n²</td><td>ja</td></tr>
            <tr><td>Insertionsort</td><td>n (schon sortiert)</td><td>n²</td><td>n² (umgekehrt)</td><td>ja</td></tr>
            <tr><td>Selectionsort</td><td>n²</td><td>n²</td><td>n²</td><td>nein</td></tr>
            <tr><td>Mergesort</td><td>n log n</td><td>n log n</td><td>n log n</td><td>ja</td></tr>
            <tr><td>Quicksort</td><td>n log n</td><td>n log n</td><td>n² (schlechte Pivots)</td><td>nein</td></tr>
          </tbody>
        </table>
        <p>
          Die Tabelle nennt Wachstumsraten, keine genauen Anzahlen: &bdquo;n²&ldquo; steht für
          &bdquo;wächst wie n²&ldquo;, ob die genaue Zahl nun n²/2 oder n²/4 ist. Eine spätere Lektion
          macht diese Schreibweise exakt. Frag immer, auf welchen Fall sich eine Aussage bezieht.
          &bdquo;Quicksort ist n log n&ldquo; stimmt im Mittel, nicht im schlechtesten Fall.
        </p>

        <h2>Stabilität</h2>
        <p>
          Ein Sortierverfahren ist <strong>stabil</strong>, wenn Elemente mit gleichem Schlüssel ihre
          bisherige Reihenfolge behalten. Das zählt, wenn Datensätze nacheinander nach mehreren
          Feldern sortiert werden. Sortiere eine Schülerliste nach Namen und dann mit einem stabilen
          Verfahren nach Klasse: Innerhalb jeder Klasse stehen die Namen noch alphabetisch. Mit einem
          instabilen Verfahren können sie durcheinandergeraten.
        </p>
        <div className="callout note">
          <span className="co-title">Geht es schneller als n log n?</span>
          <p>
            Nicht durch Vergleichen. Ein Verfahren, das über die Ordnung nur durch Vergleiche von
            Paaren etwas erfährt, braucht im schlechtesten Fall größenordnungsmäßig n · log₂ n
            Vergleiche, denn n Elemente haben n! mögliche Reihenfolgen, und jeder Vergleich kann die
            noch offenen Möglichkeiten bestenfalls halbieren. Mergesort ist also bis auf einen
            konstanten Faktor so gut, wie ein solches Verfahren sein kann.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Sortierbank",
      intro: (
        <>
          <p>
            Balken stehen für die Elemente; ihre Höhe ist der Wert. Wähle einen Algorithmus und eine
            Eingabe, dann geh schrittweise vor. Jeder Vergleich lässt zwei Balken bernsteinfarben
            leuchten, jeder Tausch rot, und die Zähler führen Buch. Jeder Algorithmus läuft wirklich,
            und seine Operationen werden abgespielt, die Zahlen sind also exakt. &bdquo;Neu
            mischen&ldquo; ergibt eine andere Zufallsreihenfolge; über die Mischnummer kommst du zu
            einer zurück.
          </p>
          <ul>
            <li>Sortiere dieselben 16 gemischten Elemente mit allen fünf Verfahren und notiere die Vergleiche. Dann mit 32. Welche Zahlen verdoppeln sich ungefähr, welche vervierfachen sich?</li>
            <li>Gib Insertionsort eine schon sortierte Liste, dann eine umgekehrte. Vergleiche mit Selectionsort bei denselben zwei Eingaben.</li>
            <li>Finde die Eingabe, die für das Quicksort des Labors am schlechtesten ist. Warum ist es gerade die, bei der man es am wenigsten erwartet?</li>
            <li>Wähle &bdquo;wenige verschiedene Werte&ldquo; mit 16 Elementen. Die kleinen Buchstaben markieren gleiche Werte in ihrer ursprünglichen Reihenfolge. Welche Verfahren lassen die Buchstaben in Ordnung?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Welches Verfahren macht immer gleich viele Vergleiche, egal wie die Eingabe geordnet ist?",
        choices: ["Bubblesort", "Insertionsort", "Quicksort", "Selectionsort"],
        answer: 3,
        explain: "Selectionsort durchsucht jedes Mal den ganzen unsortierten Teil nach dem Minimum: n(n − 1)/2 Vergleiche, sortierte Eingabe oder nicht.",
      },
      {
        q: "Eine Liste ist schon fast sortiert, nur wenige Elemente stehen leicht daneben. Welches einfache Verfahren wird am schnellsten fertig?",
        choices: [
          "Insertionsort, weil jedes Element nur ein kurzes Stück wandert",
          "Selectionsort, weil es wenige Tauschvorgänge macht",
          "Selectionsort, weil es die Reihenfolge der Eingabe ignoriert",
          "Keines: Alle einfachen Verfahren brauchen hier etwa n² Vergleiche",
        ],
        answer: 0,
        explain: "Insertionsort arbeitet im Verhältnis dazu, wie weit die Elemente von ihrem Platz entfernt sind. Bei fast sortierter Eingabe braucht es nur etwa n Vergleiche.",
      },
      {
        q: "Was bedeutet es, dass ein Sortierverfahren stabil ist?",
        choices: [
          "Es braucht nie mehr als n log n Vergleiche",
          "Es liefert bei jedem neuen Lauf mit denselben Daten exakt dasselbe Ergebnis",
          "Elemente mit gleichem Schlüssel behalten ihre ursprüngliche Reihenfolge",
          "Es braucht keinen zusätzlichen Speicher",
        ],
        answer: 2,
        explain: "Stabilität betrifft Gleichstände: Gleiche Schlüssel kommen in der Reihenfolge heraus, in der sie hineingingen. Mit Tempo oder Speicher hat das nichts zu tun.",
      },
      {
        q: "„Quicksort braucht etwa n · log₂ n Vergleiche.“ Welchen Fall beschreibt das?",
        choices: [
          "Jeden Fall",
          "Den mittleren Fall; mit unglücklichen Pivots braucht es etwa n²",
          "Nur den besten Fall; im Mittel braucht es etwa n² Vergleiche, also viel mehr",
          "Nur Listen, die schon sortiert sind",
        ],
        answer: 1,
        explain: "Im Mittel und mit vernünftigen Pivots ist Quicksort n log n. Sein schlechtester Fall, wenn jedes Pivot das größte oder kleinste Element ist, ist n².",
      },
      {
        q: "1.000 Elemente mit Bubblesort zu sortieren kostet etwa 500.000 Vergleiche. Wie viele ungefähr bei 10.000 Elementen?",
        choices: ["5.000.000", "1.000.000", "500.000.000", "50.000.000"],
        answer: 3,
        explain: "Die Arbeit wächst mit n². Zehnmal so viele Elemente bedeuten hundertmal so viele Vergleiche: etwa 50 Millionen.",
      },
    ],
  },
};

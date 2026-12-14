import type { LessonContentDe } from "../localize";

export const unit2De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "the-machine": {
    Theory: () => (
      <>
        <h2>Speicher: eine Reihe nummerierter Zellen</h2>
        <p>
          Nimm in Gedanken den Deckel von irgendeinem Computer ab, und der Arbeitsspeicher ist eine
          sehr lange Reihe von Zellen. Jede Zelle hat eine Nummer, ihre <strong>Adresse</strong>, und
          enthält einen Wert. Die Maschine kann mit einer Zelle genau zwei Dinge tun: den Wert an
          einer Adresse lesen oder einen neuen Wert dorthin schreiben. Mehr ist Speicher nicht.
        </p>
        <p>
          Der entscheidende Gedanke: Das <em>Programm selbst</em> liegt im selben Speicher, als
          Zahlen. Ein Befehl wie &bdquo;addiere den Inhalt von Zelle 14&ldquo; ist als Zahl abgelegt;
          welche Zahl welchen Befehl bedeutet, legt der Entwurf des Prozessors fest. Das ist das
          Prinzip des <strong>gespeicherten Programms</strong>. Weil ein Programm aus Daten besteht,
          kann ein Computer im Nu ein anderes laden, und Programme (Compiler zum Beispiel) können
          andere Programme schreiben.
        </p>
        <div className="callout note">
          <span className="co-title">Wessen Idee?</span>
          <p>
            Der Entwurf heißt meist <strong>Von-Neumann-Architektur</strong>, nach einem Bericht von
            John von Neumann aus dem Jahr 1945 über den geplanten Rechner EDVAC. Der Name ist ein
            bequemes Etikett, keine gerechte Würdigung: Der Bericht ging aus der Arbeit einer ganzen
            Gruppe hervor, darunter J. Presper Eckert und John Mauchly, und Alan Turing hatte schon
            1936 eine universelle Maschine beschrieben, die ihr Programm als Daten liest.
          </p>
        </div>

        <h2>Der Prozessor: zwei Register und ein Zyklus</h2>
        <p>
          Der Prozessor hat einige eigene Speicherplätze, die <strong>Register</strong>. Bei der
          kleinen Maschine dieses Kurses kommt es auf zwei an:
        </p>
        <ul>
          <li>den <strong>Befehlszähler</strong> (englisch program counter, PC), der die Adresse des nächsten Befehls enthält;</li>
          <li>den <strong>Akkumulator</strong>, der die Zahl enthält, mit der gerade gerechnet wird.</li>
        </ul>
        <p>Der Prozessor wiederholt dann drei Schritte, solange er eingeschaltet ist:</p>
        <ol>
          <li><strong>Holen</strong> (fetch): die Zelle lesen, auf die der Befehlszähler zeigt, und den Befehlszähler um 1 erhöhen.</li>
          <li><strong>Dekodieren</strong> (decode): die geholte Zahl in eine Operation und eine Adresse zerlegen.</li>
          <li><strong>Ausführen</strong> (execute): die Operation durchführen.</li>
        </ol>
        <p>
          Das ist der <strong>Befehlszyklus</strong> (Fetch-Decode-Execute-Zyklus). Ein moderner
          Prozessor durchläuft ihn Milliarden Male pro Sekunde, mit vielen Verfeinerungen, aber in
          derselben Reihenfolge.
        </p>

        <h2>Zehn Befehle</h2>
        <p>
          Die kleine Maschine hat 32 Speicherzellen und zehn Befehle. Jeder Befehl ist als die Zahl
          <em> Code × 100 + Adresse</em> gespeichert; <code>3 14</code> → 314 heißt also
          &bdquo;addiere Zelle 14&ldquo;.
        </p>
        <table>
          <thead>
            <tr><th>Code</th><th>Befehl</th><th>Wirkung</th></tr>
          </thead>
          <tbody>
            <tr><td>1</td><td>LOAD a</td><td>Zelle a in den Akkumulator kopieren</td></tr>
            <tr><td>2</td><td>STORE a</td><td>den Akkumulator in Zelle a kopieren</td></tr>
            <tr><td>3</td><td>ADD a</td><td>Zelle a zum Akkumulator addieren</td></tr>
            <tr><td>4</td><td>SUB a</td><td>Zelle a vom Akkumulator abziehen</td></tr>
            <tr><td>5</td><td>JUMP a</td><td>den Befehlszähler auf a setzen</td></tr>
            <tr><td>6</td><td>JZ a</td><td>nach a springen, wenn der Akkumulator null ist</td></tr>
            <tr><td>7</td><td>JNEG a</td><td>nach a springen, wenn der Akkumulator negativ ist</td></tr>
            <tr><td>8</td><td>IN</td><td>den nächsten Eingabewert in den Akkumulator lesen</td></tr>
            <tr><td>9</td><td>OUT</td><td>den Akkumulator in die Ausgabe schreiben</td></tr>
            <tr><td>0</td><td>HALT</td><td>anhalten</td></tr>
          </tbody>
        </table>
        <p>
          Die Zahlen direkt hinzuschreiben ist <strong>Maschinencode</strong>. Die Kurznamen zu
          schreiben, und Namen statt Adressen, ist <strong>Assemblersprache</strong>; das Programm, das
          sie in Zahlen übersetzt, ist ein <strong>Assembler</strong>. Eine Zeile wie
          <code> one: DAT 1</code> ist kein Befehl: Sie reserviert eine Zelle mit dem Inhalt 1 und
          gibt deren Adresse den Namen <code>one</code>.
        </p>

        <h2>Sprünge machen Schleifen und Entscheidungen</h2>
        <p>
          Normalerweise zählt der Befehlszähler einfach hoch, und das ergibt die <em>Sequenz</em>. Ein
          Sprung schreibt eine neue Adresse hinein. Ein Sprung zurück lässt die Maschine Befehle
          wiederholen: eine Schleife. Ein <strong>bedingter Sprung</strong> (JZ, JNEG) findet nur
          statt, wenn der Akkumulator eine Prüfung besteht: eine Verzweigung. Sequenz, Verzweigung,
          Wiederholung: Die drei Bausteine der letzten Einheit sind alle da, gemacht aus nichts als
          einem Zähler, den man überschreiben kann.
        </p>
        <pre>{`        IN          ; eine Zahl lesen
loop:   OUT         ; ausgeben
        JZ done     ; null? dann fertig
        SUB one     ; sonst 1 abziehen
        JUMP loop   ; und noch eine Runde
done:   HALT
one:    DAT 1`}</pre>
        <p>
          Alles, was eine höhere Sprache bietet, etwa <code>while</code>, <code>if</code> oder
          Variablen mit Namen, wird am Ende in Befehle dieser Art übersetzt.
        </p>

        <h2>Nichts trennt Programm und Daten</h2>
        <p>
          Weil Befehle und Daten sich einen Speicher teilen, kann die Maschine sie nicht
          unterscheiden. Läuft der Befehlszähler in eine Zelle, die als Datum gedacht war, versucht
          der Prozessor, sie auszuführen. Lass das HALT weg, und genau das passiert. Bei der kleinen
          Maschine ist das nur ein Rätsel. In echten Systemen war es eine der häufigsten Quellen von
          Sicherheitslücken, einen Prozessor zum Ausführen von Daten zu verleiten, und moderne
          Prozessoren und Betriebssysteme kennzeichnen Speicherbereiche deshalb als &bdquo;Daten,
          niemals ausführen&ldquo;.
        </p>
        <p>
          Die Zahlen dieser Maschine sind 16-Bit-Werte im Zweierkomplement, von −32.768 bis 32.767,
          und sie laufen an den Enden genauso über wie in der ersten Lektion.
        </p>
      </>
    ),
    lab: {
      title: "Die kleine Maschine",
      intro: (
        <>
          <p>
            Ein vollständiger Computer mit 32 Speicherzellen. Im Editor steht ein Assemblerprogramm;
            es wird schon beim Tippen in die Zahlen übersetzt, die du im Speicher siehst. Jeder
            Schritt ist ein Befehlszyklus eines echten Interpreters. Die Zelle, auf die der
            Befehlszähler zeigt, ist rosa umrandet, eine gerade gelesene blau, eine gerade
            beschriebene bernsteinfarben.
          </p>
          <ul>
            <li>Geh &bdquo;Countdown&ldquo; mit der Eingabe 5 schrittweise durch. Sag vor jedem Zyklus Befehlszähler und Akkumulator voraus.</li>
            <li>Lade &bdquo;Multiplizieren&ldquo; mit den Eingaben 6 und 7. Wie viele Zyklen braucht es? Und für 7 und 6? Warum der Unterschied?</li>
            <li>Lösche die HALT-Zeile des Countdown-Programms. Was tut die Maschine dann, und warum?</li>
            <li>Multipliziere 200 mit 200. Erkläre das Ergebnis mit dem, was du über 16-Bit-Zahlen weißt.</li>
            <li>Ändere den Countdown so, dass er in Zweierschritten herunterzählt. Was passiert bei einer ungeraden Eingabe?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was enthält der Befehlszähler?",
        choices: [
          "Die Adresse des nächsten zu holenden Befehls",
          "Die Anzahl der seit dem Start ausgeführten Befehle",
          "Das Ergebnis der letzten Rechnung",
          "Die Anzahl der noch freien Speicherzellen",
        ],
        answer: 0,
        explain: "Der Befehlszähler zeigt auf den nächsten Befehl. Das Holen erhöht ihn um 1; ein Sprung überschreibt ihn.",
      },
      {
        q: "Was bedeutet in der kleinen Maschine die Zahl 314, wenn sie als Befehl geholt wird?",
        choices: ["Den Inhalt von Zelle 3 laden und die Zahl 14 addieren", "Nach Zelle 314 springen", "Den Inhalt von Zelle 14 zum Akkumulator addieren", "3 in Zelle 14 speichern"],
        answer: 2,
        explain: "Code 3 ist ADD, und die letzten beiden Ziffern sind die Adresse: addiere Zelle 14.",
      },
      {
        q: "Wie wiederholt eine Maschine mit nur diesen zehn Befehlen einen Block von Befehlen?",
        choices: [
          "Sie hat einen versteckten elften Befehl, der nur für Schleifen da ist",
          "Ein Sprung schreibt eine frühere Adresse in den Befehlszähler",
          "Der Assembler kopiert den Block so oft wie nötig",
          "Der Akkumulator zählt die Wiederholungen von selbst",
        ],
        answer: 1,
        explain: "Eine Schleife ist ein Sprung zurück. Ein bedingter Sprung entscheidet dann, wann sie verlassen wird.",
      },
      {
        q: "Was ist das Prinzip des gespeicherten Programms?",
        choices: [
          "Programme liegen auf einer Platte und Daten im Arbeitsspeicher",
          "Jedes Programm ist fest im Prozessor verdrahtet",
          "Programme müssen gespeichert werden, bevor man sie starten kann",
          "Befehle liegen als Zahlen im selben Speicher wie die Daten",
        ],
        answer: 3,
        explain: "Programm und Daten teilen sich einen Speicher, und Befehle sind nur Zahlen. Deshalb kann ein Computer jedes Programm laden.",
      },
      {
        q: "Ein Programm hat kein HALT, und der Befehlszähler erreicht eine Zelle, die als Datum gedacht war. Was passiert?",
        choices: [
          "Der Prozessor versucht, das Datum als Befehl auszuführen",
          "Der Prozessor bemerkt, dass es ein Datum ist, und hält an",
          "Der Prozessor überspringt die Zelle und macht weiter",
          "Das Programm beginnt wieder bei Zelle 0",
        ],
        answer: 0,
        explain: "Der Prozessor kann Daten und Befehle nicht unterscheiden. Er dekodiert, worauf der Befehlszähler zeigt.",
      },
    ],
  },

  /* ================================================================ */
  "functions-and-the-stack": {
    Theory: () => (
      <>
        <h2>Einem Programmstück einen Namen geben</h2>
        <p>
          Eine <strong>Funktion</strong> ist ein Stück Programm mit einem Namen. Sie nimmt Eingaben
          entgegen, ihre <strong>Parameter</strong>, tut ihre Arbeit und gibt ein Ergebnis zurück,
          ihren <strong>Rückgabewert</strong>. Ist <code>gcd(a, b)</code> einmal geschrieben, kann der
          Rest des Programms sie benutzen, ohne an ihr Innenleben zu denken, so oft er will.
          Funktionen sind das wichtigste Mittel, große Programme verständlich zu halten.
        </p>
        <p>
          Eine Funktion zu benutzen ist ein <strong>Aufruf</strong>. Für die Maschine ist ein Aufruf
          ein Sprung zum ersten Befehl der Funktion. Aber da ist eine Schwierigkeit: Eine Funktion
          kann von vielen Stellen aus aufgerufen werden; wo soll die Maschine weitermachen, wenn sie
          fertig ist?
        </p>

        <h2>Der Aufrufstapel</h2>
        <p>
          Die Antwort: den Rückweg aufschreiben, bevor man springt. Bei jedem Aufruf legt die Maschine
          einen <strong>Stapelrahmen</strong> (Stack-Frame) an: einen Speicherblock mit der
          <strong> Rücksprungadresse</strong> (wo es danach weitergeht), den Parametern und den
          <strong> lokalen Variablen</strong> der Funktion. Kehrt die Funktion zurück, wird ihr Rahmen
          weggeworfen, und die Maschine springt zur Rücksprungadresse.
        </p>
        <p>
          Ruft eine Funktion eine andere auf, kommt ein zweiter Rahmen auf den ersten und so weiter.
          Die Rahmen bilden einen <strong>Stapel</strong> (Stack): Wie bei Tellern wird der zuletzt
          aufgelegte zuerst wieder abgenommen. Diese Reihenfolge ist genau richtig, denn die zuletzt
          aufgerufene Funktion ist immer die, die zuerst fertig wird.
        </p>
        <p>
          Jeder Aufruf hat seinen eigenen Rahmen und damit eigene Exemplare der lokalen Variablen.
          Zwei Funktionen dürfen beide eine Variable <code>i</code> verwenden, ohne einander zu
          stören.
        </p>

        <h2>Rekursion: eine Funktion, die sich selbst aufruft</h2>
        <p>
          Nichts verbietet einer Funktion, <em>sich selbst</em> aufzurufen. Das ist
          <strong> Rekursion</strong>, und sie ist die natürliche Schreibweise für jedes Problem, das
          eine kleinere Kopie seiner selbst enthält. Die Fakultät n! = n · (n − 1) · … · 1 ist das
          Standardbeispiel, denn n! = n · (n − 1)!:
        </p>
        <pre>{`Funktion fact(n)
    wenn n ≤ 1
        gib 1 zurück
    gib n · fact(n − 1) zurück`}</pre>
        <p>Eine rekursive Funktion braucht zweierlei:</p>
        <ul>
          <li>einen <strong>Basisfall</strong>, der direkt beantwortet wird, ohne weiteren Aufruf;</li>
          <li>einen <strong>rekursiven Fall</strong>, der die Funktion mit einem <em>kleineren</em> Problem aufruft, sodass der Basisfall am Ende erreicht wird.</li>
        </ul>
        <p>
          Bei fact(4) wächst der Stapel auf vier Rahmen: fact(4) wartet auf fact(3), das auf fact(2)
          wartet, das auf fact(1) wartet. Dann kommen die Antworten in umgekehrter Folge zurück: 1, 2,
          6, 24. Multipliziert wird <em>auf dem Rückweg</em>, und jeder Rahmen hat sich sein eigenes n
          so lange gemerkt.
        </p>

        <h2>Stapelüberlauf</h2>
        <p>
          Der Stapel liegt in einem Speicherbereich begrenzter Größe. Fehlt der Basisfall oder wird er
          nie erreicht, ruft die Funktion sich endlos selbst auf, Rahmen türmt sich auf Rahmen, und
          der Bereich ist aufgebraucht. Das Programm wird dann mit einem
          <strong> Stapelüberlauf</strong> (Stack Overflow) abgebrochen. Dasselbe geschieht bei
          korrekter Rekursion, die einfach zu tief geht, etwa einem rekursiven Gang durch eine Liste
          mit zehn Millionen Elementen.
        </p>

        <h2>Wenn die Rekursion sich wiederholt</h2>
        <p>
          Die Fibonacci-Zahlen 0, 1, 1, 2, 3, 5, 8, 13, … beginnen mit fib(0) = 0 und fib(1) = 1;
          danach gilt fib(n) = fib(n − 1) + fib(n − 2). Direkt hingeschrieben ergibt das eine
          Funktion, die sich zweimal selbst aufruft:
        </p>
        <pre>{`Funktion fib(n)
    wenn n ≤ 1
        gib n zurück
    gib fib(n − 1) + fib(n − 2) zurück`}</pre>
        <p>
          Sie ist korrekt und arg verschwenderisch. fib(5) ruft fib(4) und fib(3) auf; fib(4) ruft
          wieder fib(3) auf und so weiter: Dieselben kleinen Probleme werden immer wieder gelöst. Die
          Zahl der Aufrufe wächst etwa so schnell wie die Fibonacci-Zahlen selbst. fib(25) braucht
          242.785 Aufrufe; fib(50) bräuchte rund 40 Milliarden.
        </p>
        <p>
          Beachte: Der Stapel wird hier nie tief, höchstens n Rahmen. Der Preis ist Zeit, nicht
          Speicher. Und die Abhilfe ist einfach: Merke dir jedes Ergebnis, wenn es zum ersten Mal
          berechnet wird. Dann wird jedes fib(k) einmal ausgerechnet, und die Zahl der Aufrufe sinkt
          auf 2n − 1. Die Lektion über dynamische Programmierung im Aufbaukurs macht aus dieser Idee
          ein ganzes Verfahren.
        </p>
        <div className="callout note">
          <span className="co-title">Rekursion oder Schleife?</span>
          <p>
            Alles, was sich rekursiv schreiben lässt, lässt sich auch mit einer Schleife und einem
            ausdrücklichen Stapel schreiben, und umgekehrt. Die Wahl ist eine Frage der Klarheit. Bei
            Strukturen, die selbst rekursiv sind, etwa Bäumen, ist die rekursive Form meist viel
            kürzer und leichter richtig hinzubekommen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Dem Stapel zusehen",
      intro: (
        <>
          <p>
            Die beiden Funktionen aus dem Text laufen wirklich, und jeder Aufruf und jede Rückkehr
            wird aufgezeichnet. Das Labor beginnt bei Schritt 1, der erste Aufruf liegt also schon auf
            dem Stapel. Geh den Rest der Aufzeichnung schrittweise durch: Links wird für jeden Aufruf
            ein Rahmen aufgelegt und bei jeder Rückkehr abgenommen; rechts wächst der Baum der
            bisherigen Aufrufe. Aufrufe, die noch auf dem Stapel warten, sind rosa, fertige grün. Der
            letzte Regler und die zwei Anzeigen daneben zählen Aufrufe für größere Fibonacci-Zahlen,
            ohne sie zu zeichnen.
          </p>
          <ul>
            <li>Geh fact(4) schrittweise durch. Bei welchem Schritt wird die erste Multiplikation tatsächlich ausgeführt?</li>
            <li>Wie hängen bei fact(n) die Zahl der Aufrufe und die größte Stapeltiefe von n ab?</li>
            <li>Geh fib(5) schrittweise durch. Wie oft wird fib(3) berechnet? Wie oft fib(2)?</li>
            <li>Bei fib(6) hat der Baum 25 Aufrufe, aber wie viele Rahmen liegen höchstens auf dem Stapel? Warum so wenige?</li>
            <li>Erhöhe den Aufrufzähler in Einerschritten von 10 auf 20. Um welchen Faktor wächst die Zahl der einfachen Aufrufe jedes Mal?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was steht in einem Stapelrahmen?",
        choices: [
          "Das ganze Programm, damit man es neu starten kann",
          "Nur das Ergebnis der Funktion",
          "Eine vollständige Kopie des Inhalts aller Speicherzellen zum Zeitpunkt des Aufrufs",
          "Die Rücksprungadresse, die Parameter und die lokalen Variablen eines Aufrufs",
        ],
        answer: 3,
        explain: "Ein Rahmen pro Aufruf: wohin es zurückgeht, was übergeben wurde, und die eigenen Variablen des Aufrufs.",
      },
      {
        q: "Funktion A ruft B auf, und B ruft C auf. In welcher Reihenfolge werden die drei fertig?",
        choices: ["A, dann B, dann C", "C, dann B, dann A", "B, dann C, dann A", "Alle drei im selben Augenblick"],
        answer: 1,
        explain: "Zuletzt hinein, zuerst hinaus: C wurde zuletzt aufgerufen und kehrt zuerst zurück, dann kann B weitermachen, dann A.",
      },
      {
        q: "Was braucht jede korrekte rekursive Funktion?",
        choices: [
          "Mindestens zwei Aufrufe ihrer selbst",
          "Eine Schleife um den rekursiven Aufruf",
          "Einen Basisfall, der ohne weiteren Aufruf erreicht wird",
          "Einen Parameter, der mit jedem weiteren Aufruf um eins wächst",
        ],
        answer: 2,
        explain: "Ohne einen Basisfall, der irgendwann erreicht wird, enden die Aufrufe nie. Der rekursive Fall muss sich auf ihn zubewegen.",
      },
      {
        q: "Eine rekursive Funktion hat keinen Basisfall. Was passiert, wenn sie aufgerufen wird?",
        choices: [
          "Die Rahmen türmen sich, bis der Speicher des Stapels aufgebraucht ist: ein Stapelüberlauf",
          "Sie gibt nach dem ersten Aufruf 0 zurück",
          "Der Prozessor bemerkt den Fehler vor der Ausführung",
          "Sie läuft ewig, ohne mehr Speicher zu verbrauchen",
        ],
        answer: 0,
        explain: "Jeder Aufruf legt einen Rahmen auf, und keiner wird je abgenommen. Der Stapelbereich ist endlich, also wird das Programm abgebrochen.",
      },
      {
        q: "Warum ist das einfache rekursive fib(n) für große n so langsam?",
        choices: [
          "Weil die Addition eine langsame Operation ist",
          "Weil der Stapel extrem tief wird",
          "Weil Rekursion grundsätzlich immer langsamer ist als eine Schleife",
          "Weil es dieselben kleinen Werte immer wieder berechnet",
        ],
        answer: 3,
        explain: "Der Stapel ist höchstens n tief. Der Preis ist die riesige Zahl wiederholter Aufrufe, und die verschwindet, wenn man sich Ergebnisse merkt.",
      },
    ],
  },

  /* ================================================================ */
  "big-o": {
    Theory: () => (
      <>
        <h2>Schritte zählen, nicht Sekunden</h2>
        <p>
          Wie lange braucht ein Programm? In Sekunden hängt das vom Computer ab, von der
          Programmiersprache und davon, was die Maschine sonst gerade tut. Solche Zahlen sind binnen
          eines Jahres veraltet. Was gültig bleibt, ist, wie die Arbeit <em>wächst</em>, wenn die
          Eingabe wächst. Also zählen wir Grundschritte, etwa Vergleiche, in Abhängigkeit von der
          Eingabegröße n, und fragen: Was geschieht mit dieser Zahl, wenn n sich verdoppelt oder
          tausendmal so groß wird? Das Ergebnis heißt <strong>Laufzeit</strong> oder
          <strong> Zeitkomplexität</strong> des Algorithmus.
        </p>

        <h2>Nur das Wachstum zählt</h2>
        <p>
          Selectionsort macht n(n − 1)/2 = ½n² − ½n Vergleiche. Für große n ist ½n² gegenüber ½n
          übermächtig: Bei n = 1.000 sind es 500.000 gegen 500. Und der Faktor ½ ändert nichts daran,
          was beim Verdoppeln geschieht: viermal so viel Arbeit, so oder so. Also behalten wir den am
          schnellsten wachsenden Term, lassen seinen konstanten Faktor weg und schreiben
        </p>
        <div className="formula">
          ½n² − ½n ist O(n²)
          <span className="note">gelesen: &bdquo;von der Ordnung n Quadrat&ldquo; oder &bdquo;groß O von n Quadrat&ldquo;</span>
        </div>
        <p>
          Genau heißt &bdquo;die Schrittzahl ist O(n²)&ldquo;: Von einer gewissen Größe an ist sie
          höchstens eine Konstante mal n². Die O-Notation ist eine
          <strong> obere Schranke für das Wachstum</strong>.
        </p>

        <h2>Die üblichen Klassen</h2>
        <table>
          <thead>
            <tr><th>Klasse</th><th>Name</th><th>Beispiel</th><th>Wenn n sich verdoppelt</th></tr>
          </thead>
          <tbody>
            <tr><td>O(1)</td><td>konstant</td><td>ein Feldelement lesen</td><td>unverändert</td></tr>
            <tr><td>O(log n)</td><td>logarithmisch</td><td>binäre Suche</td><td>ein Schritt mehr</td></tr>
            <tr><td>O(n)</td><td>linear</td><td>lineare Suche</td><td>doppelte Arbeit</td></tr>
            <tr><td>O(n log n)</td><td>&bdquo;n log n&ldquo;</td><td>Mergesort</td><td>etwas mehr als doppelt</td></tr>
            <tr><td>O(n²)</td><td>quadratisch</td><td>Bubblesort</td><td>viermal</td></tr>
            <tr><td>O(2ⁿ)</td><td>exponentiell</td><td>jede Teilmenge von n Dingen probieren</td><td>die Arbeit wird quadriert</td></tr>
          </tbody>
        </table>
        <p>
          Bei einer Nanosekunde pro Schritt und n = 1.000.000: log₂ n dauert 20 Nanosekunden, n eine
          Millisekunde, n log₂ n 20 Millisekunden und n² fast 17 Minuten. Bei 2ⁿ würde schon n = 100
          etwa 4 × 10¹³ Jahre dauern, einige Tausend Mal das Alter des Universums.
        </p>

        <h2>Was die O-Notation nicht sagt</h2>
        <div className="callout warn">
          <span className="co-title">Wachstum ist nicht Geschwindigkeit</span>
          <p>
            Die O-Notation verbirgt konstante Faktoren und sagt nichts über kleine Eingaben. Ein
            O(n²)-Verfahren kann ein O(n log n)-Verfahren auf kurzen Listen schlagen: Insertionsort
            ist bei einem Dutzend Elementen schneller als Mergesort, und echte Sortierbibliotheken
            wechseln für kleine Stücke dorthin. Die O-Notation sagt, welches Verfahren
            <em> irgendwann</em> gewinnt und wie hoch das andere verliert.
          </p>
        </div>
        <p>
          Eine Aussage in O-Notation sollte auch sagen, welchen Fall sie beschreibt. Quicksort ist
          O(n log n) im Mittel und O(n²) im schlechtesten Fall; beide Aussagen stimmen und beantworten
          verschiedene Fragen. Ist nichts anderes gesagt, meint die O-Notation meist den schlechtesten
          Fall.
        </p>
        <p>
          Und Zeit ist nicht die einzige Ressource. Dieselbe Schreibweise beschreibt den Speicher:
          Mergesort braucht O(n) zusätzlichen Platz, Quicksort nur O(log n) für seinen Stapel. Oft
          lässt sich das eine gegen das andere tauschen.
        </p>

        <h2>Warum ein schnellerer Computer nicht die Antwort ist</h2>
        <p>
          Angenommen, ein Programm bewältigt in einer Stunde Eingaben bis zur Größe N, und du kaufst
          einen tausendmal schnelleren Computer. Welche Größe schafft er nun in derselben Stunde?
        </p>
        <ul>
          <li>O(n): tausendmal größer, 1.000 · N.</li>
          <li>O(n²): etwa 32-mal größer, denn 32² ≈ 1.000.</li>
          <li>O(2ⁿ): N + 10. Zehn Elemente mehr, denn 2¹⁰ ≈ 1.000.</li>
        </ul>
        <p>
          Bei exponentiellen Algorithmen macht die Hardware fast keinen Unterschied. Ob es für ein
          Problem einen <strong>polynomiellen</strong> Algorithmus gibt (O(n), O(n²), O(n³), …),
          entscheidet darüber, ob große Fälle überhaupt lösbar sind. Die letzte Einheit dieses Kurses
          kommt auf diese Frage zurück; sie enthält eines der großen ungelösten Probleme der
          Mathematik.
        </p>
      </>
    ),
    lab: {
      title: "Wachstum, gemessen",
      intro: (
        <>
          <p>
            Die Kurven sind keine Formeln. Es sind Schrittzahlen, aufgezeichnet beim Ausführen des
            kurseigenen Such- und Sortiercodes und der einfachen rekursiven Fibonacci-Funktion auf
            Eingaben der Größe n. Die Tabelle unter den Anzeigen schätzt dann mit den reinen
            Wachstumsgesetzen Zeiten für Größen, die viel zu groß sind, um sie hier laufen zu lassen.
          </p>
          <ul>
            <li>Welche Kurven sind auf logarithmischen Achsen Geraden? Vergleiche die Steigungen von linearer Suche und Bubblesort.</li>
            <li>Wechsle auf lineare Achsen. Welche Kurven lassen sich noch vom unteren Rand unterscheiden?</li>
            <li>Stelle n von 64 auf 128 auf 256. Um welchen Faktor wächst jede Zahl pro Verdopplung? Ordne jede einer Klasse aus der Tabelle im Text zu.</li>
            <li>Bei welchem n macht Bubblesort zehnmal so viel Arbeit wie Mergesort? Hundertmal?</li>
            <li>Stelle die Zeittabelle auf eine Million und dann auf eine Milliarde. Welche Zeilen wechseln von &bdquo;gar keine Zeit&ldquo; zu &bdquo;nicht in einem Menschenleben&ldquo;?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Ein Algorithmus braucht 3n² + 20n + 500 Schritte. Was ist das in O-Notation?",
        choices: ["O(3n² + 20n)", "O(n)", "O(n²)", "O(500)"],
        answer: 2,
        explain: "Behalte den am schnellsten wachsenden Term und lass seinen konstanten Faktor weg: n².",
      },
      {
        q: "Ein O(n²)-Algorithmus braucht 2 Sekunden für 10.000 Elemente. Wie lange ungefähr für 30.000 Elemente?",
        choices: ["18 Sekunden", "6 Sekunden", "4 Sekunden", "60 Sekunden"],
        answer: 0,
        explain: "Dreimal so viel Eingabe bedeutet 3² = 9-mal so viel Arbeit: etwa 18 Sekunden.",
      },
      {
        q: "Algorithmus A ist O(n log n), Algorithmus B ist O(n²). Welche Aussage stimmt sicher?",
        choices: [
          "A ist für jede Eingabe schneller als B",
          "Ab einer gewissen Eingabegröße braucht A weniger Schritte als B im ungünstigsten Wachstum",
          "B ist nie die bessere Wahl",
          "A braucht weniger Speicher als B",
        ],
        answer: 1,
        explain: "Die O-Notation vergleicht das Wachstum für große n. Bei kleinen Eingaben können die verborgenen Konstanten B schneller machen, und der Speicher ist eine eigene Frage.",
      },
      {
        q: "Was bedeutet O(1)?",
        choices: [
          "Der Algorithmus braucht genau einen Schritt",
          "Der Algorithmus funktioniert nur für Eingaben der Größe 1",
          "Die Arbeit wächst um einen Schritt, wenn n sich verdoppelt",
          "Die Arbeit wächst nicht mit der Eingabegröße",
        ],
        answer: 3,
        explain: "Konstant: eine feste Anzahl Schritte, ob es zehn Elemente sind oder zehn Millionen.",
      },
      {
        q: "Ein O(2ⁿ)-Programm schafft n = 40 in einer Stunde. Welches n schafft es auf einem 1.000-mal schnelleren Computer in einer Stunde?",
        choices: ["Etwa 50", "Etwa 40.000", "Etwa 1.300", "Etwa 80"],
        answer: 0,
        explain: "2¹⁰ ≈ 1.000; das Tausendfache an Tempo bringt also zehn Elemente mehr: n ≈ 50.",
      },
    ],
    problems: [
      {
        prompt: "Wie viele Vergleiche macht Selectionsort auf einer Liste mit 2.000 Elementen? (Es sind immer n(n − 1)/2.)",
        answer: 1999000,
        unit: "Vergleiche",
        tolerancePct: 0.1,
        hint: "2.000 × 1.999 / 2.",
        explain: "2.000 × 1.999 / 2 = 1.999.000: knapp zwei Millionen.",
      },
      {
        prompt: "Ein O(n²)-Algorithmus braucht 0,5 s für 4.000 Elemente. Schätze seine Zeit für 20.000 Elemente.",
        answer: 12.5,
        unit: "s",
        tolerancePct: 2,
        hint: "Die Eingabe ist 5-mal so groß. Was passiert mit n²?",
        explain: "5² = 25-mal so viel Arbeit: 0,5 s × 25 = 12,5 s.",
      },
      {
        prompt: "Wie viele Sekunden dauern n² Schritte für n = 100.000 bei einer Nanosekunde pro Schritt?",
        answer: 10,
        unit: "s",
        tolerancePct: 1,
        hint: "n² = 10¹⁰ Schritte, und 10⁹ Nanosekunden sind eine Sekunde.",
        explain: "(10⁵)² = 10¹⁰ Schritte × 10⁻⁹ s = 10 s.",
      },
      {
        prompt: "Und wie viele Sekunden dauern n · log₂ n Schritte für dasselbe n = 100.000 (log₂ 100.000 ≈ 16,6)? Gib die Antwort in Sekunden an.",
        answer: 0.00166,
        unit: "s",
        tolerancePct: 3,
        hint: "100.000 × 16,6 Schritte, jeder 10⁻⁹ s.",
        explain: "1,66 × 10⁶ Schritte × 10⁻⁹ s = 0,00166 s, etwa 1,7 Millisekunden: sechstausendmal schneller als n².",
      },
      {
        prompt: "Ein Programm muss alle 2ⁿ Teilmengen von n Elementen probieren und kann 1.000.000 Teilmengen pro Sekunde prüfen. Welches ist das größte n, mit dem es innerhalb einer Stunde fertig wird?",
        answer: 31,
        unit: "",
        tolerancePct: 0.1,
        hint: "Eine Stunde erlaubt 3,6 × 10⁹ Prüfungen. Vergleiche mit 2³¹ ≈ 2,15 × 10⁹ und 2³² ≈ 4,29 × 10⁹.",
        explain: "3.600 s × 10⁶ = 3,6 × 10⁹ Prüfungen. 2³¹ ≈ 2,15 × 10⁹ passt hinein, 2³² ≈ 4,29 × 10⁹ nicht: n = 31.",
      },
    ],
  },
};

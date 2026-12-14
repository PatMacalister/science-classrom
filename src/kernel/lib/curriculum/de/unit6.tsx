import type { LessonContentDe } from "../localize";

export const unit6De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  concurrency: {
    Theory: () => (
      <>
        <h2>Vieles zugleich</h2>
        <p>
          Ein Computer spielt Musik, lädt eine Seite und sieht nach Nachrichten, scheinbar alles zur
          selben Zeit. Laufende Programme heißen <strong>Prozesse</strong>; innerhalb eines Prozesses
          kann es mehrere <strong>Threads</strong> geben, unabhängige Befehlsfolgen, die sich
          denselben Speicher teilen. Der Teil des Betriebssystems, der entscheidet, wer wann läuft,
          ist der <strong>Scheduler</strong>.
        </p>
        <p>
          Mit einem Prozessorkern lässt der Scheduler jeden Thread einige Millisekunden laufen und
          wechselt dann zum nächsten, so schnell, dass es gleichzeitig aussieht. Mit mehreren Kernen,
          wie sie in PCs in der zweiten Hälfte der 2000er-Jahre üblich wurden und 2011 die Smartphones
          erreichten, laufen Threads wirklich im selben Augenblick. Für die Programmiererin bringen beide Fälle dieselbe
          Schwierigkeit mit sich. Zwischen zwei beliebigen Befehlen eines Threads kann ein anderer Thread an
          die Reihe kommen, und niemand kann vorhersagen, wo. Ein Programm, dessen Teile sich so
          zeitlich überlappen können, ist <strong>nebenläufig</strong>; das Gebiet heißt
          <strong> Nebenläufigkeit</strong>.
        </p>

        <h2>Eine Zeile, drei Schritte</h2>
        <p>
          Nimm die harmloseste Anweisung, die sich denken lässt: <code>counter ← counter + 1</code>.
          Auf der Maschine aus Einheit 2 ist das nicht ein Schritt, sondern drei:
        </p>
        <pre>{`r ← counter      (den Wert in ein Register laden)
r ← r + 1        (eins addieren)
counter ← r      (das Ergebnis zurückspeichern)`}</pre>
        <p>
          Lass nun zwei Threads A und B diese drei Schritte je einmal ausführen, bei einem Zählerstand
          von 0. Ist A fertig, bevor B anfängt, ist das Ergebnis 2. Aber betrachte diese Reihenfolge:
        </p>
        <table>
          <thead>
            <tr><th>Schritt</th><th>Register von A</th><th>Register von B</th><th>counter</th></tr>
          </thead>
          <tbody>
            <tr><td>A lädt</td><td>0</td><td>–</td><td>0</td></tr>
            <tr><td>B lädt</td><td>0</td><td>0</td><td>0</td></tr>
            <tr><td>A addiert, speichert</td><td>1</td><td>0</td><td>1</td></tr>
            <tr><td>B addiert, speichert</td><td>1</td><td>1</td><td>1</td></tr>
          </tbody>
        </table>
        <p>
          Zwei Erhöhungen, und der Zähler steht auf 1. B hat den alten Wert gelesen, bevor A den neuen
          geschrieben hatte, und dann das Ergebnis von A überschrieben: eine <strong>verlorene
          Aktualisierung</strong> (lost update). Von den 20 möglichen Reihenfolgen dieser sechs
          Schritte liefern nur 2 die richtige Antwort.
        </p>

        <h2>Wettlaufsituationen</h2>
        <p>
          Eine <strong>Wettlaufsituation</strong> (Race Condition) ist ein Fehler, dessen Auftreten
          vom Timing der Threads abhängt. Das macht ihn zur unangenehmsten Sorte Fehler. Das Programm
          besteht vielleicht tausend Tests, weil die unglückliche Reihenfolge auf der Testmaschine
          zufällig nicht vorkommt, und versagt dann einmal im Monat bei einer Kundin. Ein neuer Lauf
          bringt den Fehler nicht wieder zum Vorschein. Ihn genau zu betrachten, mit einem Debugger, der einen
          Thread verlangsamt, kann ihn verschwinden lassen.
        </p>
        <p>
          Testen ist hier also noch schwächer als sonst. Nebenläufige Programme müssen als korrekt
          <em> begründet</em> werden: Für jedes gemeinsam benutzte Datum muss man sagen können, warum
          keine schädliche Überlappung möglich ist.
        </p>

        <h2>Sperren</h2>
        <p>
          Die drei Schritte gehören zusammen. Ein Stück Code, das nicht mit dem Zugriff eines anderen
          Threads auf dieselben Daten verzahnt werden darf, ist ein <strong>kritischer
          Abschnitt</strong>. Der übliche Schutz ist eine <strong>Sperre</strong> (Lock oder Mutex,
          für &bdquo;mutual exclusion&ldquo;, gegenseitiger Ausschluss). Eine Sperre hält höchstens
          ein Thread zur selben Zeit. Ein Thread nimmt die Sperre vor dem kritischen Abschnitt und
          gibt sie danach frei; jeder andere Thread, der dieselbe Sperre inzwischen will, muss
          warten.
        </p>
        <pre>{`lock L
r ← counter
r ← r + 1
counter ← r
unlock L`}</pre>
        <p>
          Der Scheduler darf weiterhin überall die Threads wechseln, aber der andere Thread kommt
          nicht in seinen eigenen kritischen Abschnitt, bevor der erste ihn verlassen hat. Die drei
          Schritte sind <strong>atomar</strong> geworden: Von außen sehen sie aus wie ein unteilbarer
          Schritt. Der Preis: Threads warten jetzt manchmal, und zu viel Sperren verschenkt den Nutzen
          mehrerer Kerne.
        </p>

        <h2>Verklemmung</h2>
        <p>
          Sperren bringen eine eigene Gefahr mit. Angenommen, Thread A braucht die Sperren X und Y und
          nimmt zuerst X, während Thread B dieselben zwei braucht und zuerst Y nimmt. Hält A die
          Sperre X und B die Sperre Y, wartet jeder auf die Sperre, die der andere hat. Keiner kann
          weiter, und keiner lässt je los. Das ist eine <strong>Verklemmung</strong> (Deadlock).
          Nichts stürzt ab, und kein Fehler wird gemeldet; das Programm bewegt sich einfach nicht
          mehr.
        </p>
        <p>
          Eine Verklemmung braucht einen Kreis des Wartens. Am einfachsten schließt man sie mit einer
          Regel aus, die jeder Thread befolgt: <strong>Sperren immer in derselben festen Reihenfolge
          nehmen</strong>, etwa X vor Y. Dann kann niemand Y halten und auf X warten, und kein Kreis
          kann entstehen.
        </p>
        <div className="callout note">
          <span className="co-title">Nicht nur innerhalb eines Computers</span>
          <p>
            Dieselben Probleme treten überall auf, wo mehrere Parteien gemeinsame Daten ändern: zwei
            Menschen, die den letzten Platz in einem Flug buchen, zwei Geldautomaten, die von einem
            Konto abheben, zwei Bearbeiter, die dasselbe Dokument speichern. Datenbanken lösen sie
            mit <em>Transaktionen</em>, Gruppen von Änderungen, die ganz oder gar nicht wirksam
            werden, aufgebaut auf den Ideen dieser Lektion.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Du bist der Scheduler",
      intro: (
        <>
          <p>
            Zwei Threads, A und B, jeder mit einer kurzen Liste von Schritten, und ein Zähler, den sie
            sich teilen. Du entscheidest, welcher Thread seinen nächsten Schritt macht. Der Zustand
            ist das Ergebnis deines Ablaufplans, durch eine echte Schrittfunktion geschickt, und die
            Anzeigen berichten über <em>jeden</em> möglichen Ablaufplan, gezählt durch Ausprobieren
            aller.
          </p>
          <ul>
            <li>Im ersten Szenario erhöht jeder Thread zweimal; der Zähler sollte also bei 4 enden. Lass A bis zum Ende laufen, dann B. Dann wechsle streng ab. Was kommt heraus?</li>
            <li>Finde einen Ablaufplan, der bei 2 endet. Wie viele aller möglichen Ablaufpläne liefern das richtige Ergebnis?</li>
            <li>Wechsle zum Szenario mit einer Sperre. Versuche, ein falsches Ergebnis zu erzeugen. Was passiert, wenn du einen Thread weiterschalten willst, der die Sperre will, während der andere sie hält?</li>
            <li>Finde bei &bdquo;zwei Sperren in entgegengesetzter Reihenfolge&ldquo; die zwei Schritte, die in die Verklemmung führen. Wie viele Ablaufpläne vermeiden sie?</li>
            <li>Vergleiche mit &bdquo;zwei Sperren in derselben Reihenfolge&ldquo;. Warum ist dort keine Verklemmung möglich?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum ist counter ← counter + 1 gefährlich, wenn zwei Threads es ausführen?",
        choices: [
          "Weil die Addition auf einem Computer nicht exakt ist",
          "Weil immer nur ein Thread eine Variable lesen darf",
          "Weil der Zähler überlaufen könnte",
          "Weil es in Wahrheit Laden, Addieren und Speichern ist und ein anderer Thread dazwischen laufen kann",
        ],
        answer: 3,
        explain: "Drei Maschinenschritte. Laden beide Threads, bevor einer speichert, geht eine Erhöhung verloren.",
      },
      {
        q: "Was ist eine Wettlaufsituation (Race Condition)?",
        choices: [
          "Zwei Threads wetteifern darum, zuerst fertig zu sein, und der schnellere hat recht",
          "Ein Fehler, der je nach Timing der Threads auftritt oder nicht",
          "Ein Programm, das auf mehreren Kernen schneller läuft",
          "Eine Schleife, die nie endet",
        ],
        answer: 1,
        explain: "Das Ergebnis hängt von einer Reihenfolge der Ereignisse ab, die das Programm nicht in der Hand hat.",
      },
      {
        q: "Was garantiert eine Sperre?",
        choices: [
          "Dass höchstens ein Thread zur selben Zeit in dem Abschnitt ist, den sie schützt",
          "Dass die Threads immer einer nach dem anderen in alphabetischer Reihenfolge laufen",
          "Dass das Programm schneller läuft",
          "Dass kein Thread je warten muss",
        ],
        answer: 0,
        explain: "Gegenseitiger Ausschluss. Andere Threads, die dieselbe Sperre wollen, warten, bis sie freigegeben ist.",
      },
      {
        q: "Thread A hält die Sperre X und wartet auf Y. Thread B hält Y und wartet auf X. Wie heißt das, und was passiert?",
        choices: [
          "Eine Wettlaufsituation; einer der beiden gewinnt",
          "Ein Stapelüberlauf; das Programm wird abgebrochen",
          "Eine Verklemmung; beide warten für immer",
          "Eine verlorene Aktualisierung; der Zähler ist zu klein",
        ],
        answer: 2,
        explain: "Jeder hält, was der andere braucht. Keiner kommt weiter, und keiner gibt frei: Verklemmung.",
      },
      {
        q: "Welche Regel verhindert die Verklemmung aus der vorigen Frage?",
        choices: [
          "Mehr Threads verwenden",
          "Jeder Thread hält jede seiner Sperren so lange wie irgend möglich",
          "Nie mehr als eine Variable benutzen",
          "Alle Threads nehmen die Sperren in derselben festen Reihenfolge",
        ],
        answer: 3,
        explain: "Mit einer vereinbarten Reihenfolge kann niemand Y halten und auf X warten; ein Kreis des Wartens kann nicht entstehen.",
      },
    ],
  },

  /* ================================================================ */
  "limits-of-computing": {
    Theory: () => (
      <>
        <h2>Machbar und nicht machbar</h2>
        <p>
          Die Lektion über die O-Notation endete mit einer Trennlinie. Algorithmen, deren Laufzeit
          durch ein Polynom in der Eingabegröße beschränkt ist, etwa n, n log n oder n³, lassen sich
          auf große Eingaben anwenden. Algorithmen, die exponentielle Zeit brauchen, etwa 2ⁿ, nicht,
          gleich mit welcher Hardware. Die wichtige Frage zu einem <em>Problem</em> ist also, ob es
          überhaupt einen Algorithmus mit polynomieller Laufzeit hat. Das Sortieren hat einen.
          Kürzeste Wege haben einen. Für eine große Familie alltäglicher Probleme weiß es niemand.
        </p>

        <h2>Der Handlungsreisende</h2>
        <p>
          Ein Handlungsreisender muss n Städte je einmal besuchen und nach Hause zurückkehren. Welche
          Rundreise ist die kürzeste? Das naheliegende Verfahren probiert alle durch. Von der
          Heimatstadt aus gibt es (n − 1)! Reihenfolgen für den Rest, und jede Rundreise wird doppelt
          gezählt, einmal in jeder Richtung:
        </p>
        <div className="formula">
          Anzahl verschiedener Rundreisen = (n − 1)! / 2
        </div>
        <p>
          Für 10 Städte sind das 181.440. Für 20 Städte etwa 6 × 10¹⁶, und das dauert bei einer
          Million Routen pro Sekunde fast zweitausend Jahre. Für 30 Städte reicht das Alter des
          Universums bei Weitem nicht. Es gibt klügere exakte Verfahren, aber jedes bekannte braucht
          im schlechtesten Fall immer noch exponentielle Zeit.
        </p>

        <h2>P und NP</h2>
        <p>
          Um Probleme genau zu vergleichen, formuliert man sie als Ja-Nein-Fragen
          (<em>Entscheidungsprobleme</em>). Beim Handlungsreisenden: &bdquo;Gibt es eine Rundreise
          der Länge höchstens L?&ldquo;
        </p>
        <ul>
          <li>
            <strong>P</strong> ist die Klasse der Entscheidungsprobleme, die sich in polynomieller
            Zeit <em>lösen</em> lassen.
          </li>
          <li>
            <strong>NP</strong> ist die Klasse der Entscheidungsprobleme, bei denen sich eine
            vorgeschlagene Lösung in polynomieller Zeit <em>überprüfen</em> lässt. Reicht dir jemand
            eine Rundreise, ist ihre Länge schnell addiert und mit L verglichen, wie schwer sie auch
            zu finden war.
          </li>
        </ul>
        <div className="callout warn">
          <span className="co-title">Ein häufiges Missverständnis</span>
          <p>
            NP steht <em>nicht</em> für &bdquo;nicht polynomiell&ldquo;. Es steht für
            &bdquo;nichtdeterministisch polynomielle Zeit&ldquo;, eine technische Ausdrucksweise für
            &bdquo;schnell zu überprüfen&ldquo;. Jedes Problem in P liegt auch in NP: Was sich schnell
            lösen lässt, lässt sich erst recht schnell überprüfen. NP ist nicht die Klasse der
            schweren Probleme; sie enthält auch die leichten.
          </p>
        </div>
        <p>
          Die Frage ist, ob NP irgendetwas enthält, das <em>nicht</em> in P liegt. Ist eine Lösung zu
          finden manchmal grundsätzlich schwerer, als eine zu überprüfen? Die Erfahrung sagt ja: Ein
          ausgefülltes Sudoku ist in einer Minute geprüft, und es zu lösen dauert länger. Aber
          bewiesen hat es niemand. <strong>P gegen NP</strong> ist offen, seit Stephen Cook die Frage
          1971 formulierte (Leonid Levin kam unabhängig auf dieselben Ideen), und sie ist eines der
          sieben Millennium-Probleme, für die das Clay Mathematics Institute im Jahr 2000 je eine
          Million Dollar auslobte. Die meisten Forschenden erwarten, dass P ≠ NP gilt. Das ist eine
          Überzeugung, kein bewiesener Satz.
        </p>

        <h2>Die schwersten Probleme in NP</h2>
        <p>
          Cooks Ergebnis war mehr als eine Frage. Manche Probleme in NP sind
          <strong> NP-vollständig</strong>: Jedes andere Problem in NP lässt sich in polynomieller
          Zeit in sie übersetzen. Ein schneller Algorithmus für ein einziges von ihnen wäre also ein
          schneller Algorithmus für ganz NP. Die Entscheidungsfassung des Problems des
          Handlungsreisenden ist NP-vollständig. Tausende andere sind es auch: einen Rucksack auf
          einen vorgegebenen Wert packen, eine Landkarte mit drei Farben färben, einen Stundenplan
          ohne Überschneidungen bauen, verallgemeinertes Sudoku. Entweder haben sie alle Algorithmen
          mit polynomieller Laufzeit oder keines, und in mehr als fünfzig Jahren hat niemand einen
          gefunden oder gezeigt, dass es keinen gibt.
        </p>

        <h2>Mit schweren Problemen leben</h2>
        <p>
          Pakete werden trotzdem zugestellt und Stundenpläne trotzdem gemacht. &bdquo;Schwer&ldquo;
          bezieht sich darauf, für <em>jede</em> mögliche Eingabe die <em>garantiert beste</em>
          Antwort zu finden. In der Praxis gibt man davon ein wenig auf:
        </p>
        <ul>
          <li>Eine <strong>Heuristik</strong> ist eine Faustregel, die schnell und meist gut ist, ohne Garantie. Für den Handlungsreisenden: Fahre immer zur nächstgelegenen noch nicht besuchten Stadt.</li>
          <li><strong>Lokale Verbesserung</strong> nimmt irgendeine Route und repariert sie. Das Verfahren 2-opt entfernt zwei Strecken, die sich kreuzen, und verbindet die Route ohne die Kreuzung neu, solange sie dadurch kürzer wird.</li>
          <li><strong>Approximationsalgorithmen</strong> bringen einen Beweis mit, dass die Antwort höchstens um einen bestimmten Faktor schlechter ist als die beste.</li>
        </ul>
        <p>
          Auf diese Weise findet man für viele Tausend Städte Routen, die nur wenige Prozent über der
          bestmöglichen liegen. Und die Kryptografie dreht die Lage um: Sie verlässt sich darauf, dass
          bestimmte Probleme schwer sind, damit niemand einen Schlüssel findet, der ihn nicht schon
          kennt.
        </p>

        <h2>Was kein Programm kann</h2>
        <p>
          Es gibt eine noch härtere Grenze. 1936, bevor es elektronische Computer gab, fragte Alan
          Turing, ob ein Programm jedes andere Programm samt dessen Eingabe untersuchen und
          entscheiden könnte, ob es irgendwann anhält oder ewig läuft. Das ist das
          <strong> Halteproblem</strong>, und Turing bewies, dass es ein solches Programm nicht geben
          kann.
        </p>
        <p>
          Die Begründung ist kurz. Angenommen, es gäbe eine Funktion <code>halts(P, x)</code>, die
          immer richtig antwortet. Baue ein Programm Q, das ein Programm P als Eingabe nimmt,
          <code> halts(P, P)</code> fragt und dann das Gegenteil tut: Lautet die Antwort &bdquo;hält
          an&ldquo;, läuft Q in eine Endlosschleife; lautet sie &bdquo;läuft ewig&ldquo;, hält Q an.
          Lass nun Q auf sich selbst laufen. Hält Q an, dann läuft es nach seiner eigenen Bauart
          ewig. Läuft es ewig, dann hält es an. Beides ist unmöglich, also kann es <code>halts</code>
          nicht geben.
        </p>
        <p>
          Das Halteproblem ist <strong>unentscheidbar</strong>: nicht langsam, sondern von keinem
          Algorithmus lösbar, auf keiner Maschine, in keiner noch so langen Zeit. Das Ergebnis
          betrifft ein Verfahren, das für <em>alle</em> Programme funktioniert. Für viele einzelne
          Programme ist die Frage leicht, und Werkzeuge, die manche Endlosschleifen finden, sind
          nützlich und verbreitet. Was es nicht geben kann, ist ein Werkzeug, das immer recht hat.
          Dasselbe gilt für fast jede interessante Frage darüber, was ein Programm tun wird, und
          deshalb lässt sich Software nicht einfach von anderer Software auf Fehler prüfen.
        </p>
      </>
    ),
    lab: {
      title: "Der Handlungsreisende",
      intro: (
        <>
          <p>
            Eine Karte mit einer Handvoll Städte, die du mit der Maus oder dem Finger verschieben
            kannst. Mit der Tastatur setzt du den Fokus auf die Karte: Die Pfeiltasten verschieben die
            gewählte Stadt (mit Umschalt in kleinen Schritten), N oder Enter wählt die nächste Stadt
            und P die vorige. Dasselbe geht mit den Reglern und Knöpfen unter der Karte; dort kannst du
            auch eine Stadt hinzufügen oder die gewählte entfernen. Für bis zu neun Städte
            probiert das Labor wirklich jede Rundreise und zeigt die beste. Für jede Anzahl führt es
            zwei echte Heuristiken aus: nächster Nachbar, und 2-opt, angewandt auf dessen Ergebnis.
            Die Anzeigen nennen die Längen, die Zahl der existierenden Rundreisen und wie lange es
            bei einer Million pro Sekunde dauern würde, alle zu probieren.
          </p>
          <ul>
            <li>Vergleiche bei 7 Städten die drei Routen. Um wie viel Prozent verfehlt der nächste Nachbar die beste? Probiere mehrere Karten.</li>
            <li>Verschiebe Städte, bis die Nächster-Nachbar-Route sich selbst kreuzt. Was macht 2-opt mit der Kreuzung?</li>
            <li>Findest du eine Karte mit neun Städten, auf der 2-opt die beste Route nicht erreicht?</li>
            <li>Erhöhe die Zahl der Städte einzeln von 9 auf 14. Schreib die Zahl der Rundreisen und die Zeit zum Durchprobieren auf.</li>
            <li>Die Heuristiken antworten auch bei 14 Städten sofort. Was hast du für dieses Tempo aufgegeben?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was bedeutet es, dass ein Entscheidungsproblem in NP liegt?",
        choices: [
          "Es ist bewiesen, dass es sich niemals in polynomieller Zeit lösen lässt",
          "Es lässt sich von keinem Algorithmus lösen",
          "Eine vorgeschlagene Lösung lässt sich in polynomieller Zeit überprüfen",
          "Es braucht einen Quantencomputer",
        ],
        answer: 2,
        explain: "Bei NP geht es ums Überprüfen. Das spricht nicht dagegen, dass das Problem auch schnell lösbar ist; P ist ein Teil von NP.",
      },
      {
        q: "Wie ist der heutige Stand der Frage „P gegen NP“?",
        choices: [
          "Sie ist offen: Niemand hat P = NP oder P ≠ NP bewiesen",
          "1971 wurde bewiesen, dass P ≠ NP gilt",
          "2000 wurde bewiesen, dass P = NP gilt",
          "Sie hat sich inzwischen als sinnlose Frage herausgestellt",
        ],
        answer: 0,
        explain: "Die meisten Forschenden erwarten P ≠ NP, aber es gibt keinen Beweis in die eine oder andere Richtung. Es ist ein Millennium-Problem.",
      },
      {
        q: "Wie viele verschiedene Rundreisen gibt es nach der Formel (n − 1)! / 2 durch 6 Städte?",
        choices: ["720", "60", "120", "15"],
        answer: 1,
        explain: "5! = 120, und jede Rundreise wird in beiden Richtungen gezählt: 120 / 2 = 60.",
      },
      {
        q: "Was gibst du auf, wenn du für das Problem des Handlungsreisenden eine Heuristik wie „nächster Nachbar“ verwendest?",
        choices: [
          "Die Route besucht nicht mehr jede Stadt",
          "Das Verfahren funktioniert überhaupt nur für weniger als zehn Städte",
          "Das Ergebnis ändert sich bei jedem Lauf",
          "Die Garantie, dass die gefundene Route die kürzestmögliche ist",
        ],
        answer: 3,
        explain: "Eine Heuristik ist schnell und meist gut, ohne Garantie für die beste Antwort.",
      },
      {
        q: "Was genau hat Turing über das Halteproblem bewiesen?",
        choices: [
          "Kein Programm kann je erkennen, ob irgendein anderes Programm anhält",
          "Kein einzelnes Programm kann für jedes Programm und jede Eingabe richtig entscheiden, ob es anhält",
          "Zu entscheiden, ob ein Programm anhält, braucht exponentielle Zeit",
          "Jedes Programm hält irgendwann an, wenn man lange genug wartet",
        ],
        answer: 1,
        explain: "Unmöglich ist ein allgemeines Verfahren, das immer recht hat. Viele einzelne Fälle sind leicht zu entscheiden.",
      },
    ],
  },

  /* ================================================================ */
  "machine-program": {
    Theory: () => (
      <>
        <h2>Das Projekt</h2>
        <p>
          In Einheit 2 bist du Programme schrittweise durchgegangen, die dir vorgegeben waren. Jetzt
          ist der Editor leer. Du schreibst vier Programme wachsender Schwierigkeit für die kleine
          Maschine und behandelst jedes so, wie es sich gehört: in Pseudocode planen, von Hand
          nachvollziehen, bevor es läuft, mit Eingaben testen, die es zum Scheitern bringen sollen,
          und zählen, was es kostet. Hier kommt alles aus dem Kurs zusammen: Algorithmen,
          Ablauftabellen, Zahlendarstellung, die Maschine und das Zählen von Schritten.
        </p>

        <h2>Was die Maschine dir bietet</h2>
        <p>
          32 Speicherzellen, einen Akkumulator und die zehn Befehle, die unter dem Labor aufgelistet
          sind. Es gibt keine Multiplikation, keinen Vergleich zweier Zahlen und keine Variablennamen
          außer den Marken, die du definierst. Drei Muster decken fast alles ab:
        </p>
        <pre>{`; a und b vergleichen: abziehen und das Vorzeichen ansehen
        LOAD a
        SUB b
        JNEG less     ; a − b < 0, also a < b
        JZ equal      ; a − b = 0, also a = b
        ...           ; sonst a > b

; Schleife, solange x nicht null ist
loop:   LOAD x
        JZ done
        ...           ; Rumpf, der x ändern muss
        JUMP loop
done:   ...

; eine Variable ist eine Zelle mit einer Marke
x:      DAT 0`}</pre>
        <p>
          Ein verlässlicher Arbeitsweg ist der, den Compiler gehen: Schreib den Algorithmus zuerst in
          Pseudocode, übersetze ihn dann Zeile für Zeile mit diesen Mustern, und kümmere dich erst
          danach darum, ihn kürzer zu machen.
        </p>

        <h2>Die vier Programme</h2>
        <ol>
          <li>
            <strong>Summe bis null.</strong> Lies Eingabewerte nacheinander und addiere sie. Wird der
            Wert 0 gelesen, gib die Summe aus und halte an.
          </li>
          <li>
            <strong>Division mit Rest.</strong> Lies zwei positive Zahlen a und b. Gib den Quotienten
            und dann den Rest von a geteilt durch b aus, indem du b wiederholt abziehst und
            mitzählst.
          </li>
          <li>
            <strong>Euklid auf der Maschine.</strong> Lies zwei positive Zahlen und gib ihren größten
            gemeinsamen Teiler aus. Die Fassung mit Resten braucht deine Division; es gibt auch eine,
            die nur subtrahiert: Solange a ≠ b ist, ersetze die größere Zahl durch die Differenz.
          </li>
          <li>
            <strong>Ein Programm, das sich selbst umschreibt.</strong> Lege mit DAT fünf Zahlen in den
            Speicher und gib mit einer Schleife ihre Summe aus, ohne fünf ADD-Befehle zu schreiben.
          </li>
        </ol>

        <h2>Der Trick hinter dem vierten Programm</h2>
        <p>
          Die Maschine hat keinen Befehl für &bdquo;addiere die Zelle, deren Adresse in einer anderen
          Zelle steht&ldquo;, und genau den bräuchte man, um durch eine Liste zu gehen. Aber erinnere
          dich, was die erste Lektion über die Maschine sagte: Befehle sind Zahlen im Speicher, und
          das Programm kann in den Speicher schreiben. <code>ADD 20</code> ist als 320 gespeichert.
          Lade diese Zelle, addiere 1, speichere sie zurück, und aus dem Befehl ist 321 geworden:
          <code> ADD 21</code>.
        </p>
        <pre>{`step:   ADD first     ; dieser Befehl wird verändert
        ...
        LOAD step     ; den Befehl als Zahl holen
        ADD one       ; nächste Adresse
        STORE step    ; zurückschreiben`}</pre>
        <p>
          Das ist <strong>selbstmodifizierender Code</strong>, und frühe Computer wurden wirklich so
          programmiert, um Felder zu durchlaufen, bis Prozessoren Indexregister und indirekte
          Adressierung bekamen. Es führt auch anschaulich das Prinzip des gespeicherten Programms vor
          und zeigt, warum es gefährlich ist, Code und Daten zu mischen: Das Programm ist ein falsches
          STORE davon entfernt, sich selbst zu zerstören.
        </p>

        <h2>Testen als Versuch, es kaputtzumachen</h2>
        <p>
          Ein Test, von dem du erwartest, dass dein Programm ihn besteht, lehrt wenig. Wähle Eingaben an den
          Rändern: null, gleiche Werte, die kleinsten und größten sinnvollen Zahlen, eine leere
          Liste. Für die Division: Was, wenn a kleiner ist als b? Was, wenn sie gleich sind? Was
          sollte bei b = 0 geschehen, und was tut dein Programm tatsächlich? Eine ehrliche Notiz
          &bdquo;hält bei b = 0 nicht an&ldquo; ist ein besseres Ergebnis als die ungeprüfte
          Behauptung, es funktioniere.
        </p>
        <div className="callout note">
          <span className="co-title">Zyklen zählen</span>
          <p>
            Die Anzeige &bdquo;ausgeführte Zyklen&ldquo; ist das Zeitmaß dieser Maschine. Bei einer
            Schleife wächst sie regelmäßig mit der Eingabe. Das Multiplikationsprogramm aus Einheit 2
            etwa braucht 8 · b + 9 Zyklen, um mit b zu multiplizieren: linear im <em>Wert</em> von b.
            Da eine Zahl mit k Bits bis zu 2ᵏ groß sein kann, ist das exponentiell in der Länge der
            Eingabe, und deshalb multiplizieren echte Prozessoren nicht so.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Deine Werkbank",
      intro: (
        <>
          <p>
            Die kleine Maschine mit leerem Editor. Tippe ein Programm; es wird beim Tippen übersetzt,
            und Fehler werden mit ihrer Zeilennummer gemeldet. Gib die Eingabewerte an, dann geh
            schrittweise vor oder lass es laufen. Die Tabelle der Befehle steht unter den Anzeigen.
            Die Seite speichert deine Programme nicht; bewahre also von jedem eine Kopie auf Papier
            oder in einer Textdatei auf.
          </p>
        </>
      ),
    },
    checklist: [
      { id: "mp-warmup", text: "Zum Aufwärmen aus dem leeren Editor ein Programm geschrieben, das zwei Zahlen liest und ihre Summe ausgibt, und es laufen lassen." },
      { id: "mp-sum", text: "„Summe bis null“ in Pseudocode geschrieben, übersetzt und vor dem ersten Lauf von Hand für die Eingaben 4, 7, 0 nachvollzogen." },
      { id: "mp-sum-test", text: "„Summe bis null“ mit einer 0 als allererster Eingabe, mit negativen Werten und ganz ohne 0 getestet und jeweils notiert, was passiert." },
      { id: "mp-div", text: "Das Divisionsprogramm geschrieben und geprüft, dass 17 und 5 den Quotienten 3 und den Rest 2 ergeben." },
      { id: "mp-div-edge", text: "Die Division mit a < b, mit a = b und mit b = 0 getestet und aufgeschrieben, was das Programm in jedem Fall tut." },
      { id: "mp-gcd", text: "Ein Programm für den größten gemeinsamen Teiler geschrieben und bestätigt, dass 48 und 18 den Wert 6 und 17 und 5 den Wert 1 ergeben." },
      { id: "mp-cycles", text: "Für ein Programm die Zyklen bei mindestens vier Eingaben wachsender Größe festgehalten und beschrieben, wie die Zahl wächst." },
      { id: "mp-self", text: "Das Programm geschrieben, das fünf DAT-Werte in einer Schleife summiert, indem es seinen eigenen ADD-Befehl ändert, und zugesehen, wie sich der Befehl im Speicher ändert." },
      { id: "mp-limit", text: "Herausgefunden, was schiefgeht, wenn die selbstmodifizierende Schleife eine Runde zu viel läuft, und es erklärt." },
      { id: "mp-own", text: "Ein weiteres Programm eigener Wahl innerhalb der 32 Zellen entworfen, geschrieben und getestet und die Listings aller Programme gesichert." },
    ],
  },
};

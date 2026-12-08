import type { LessonContentDe } from "../localize";

export const unit2De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  tension: {
    Theory: () => (
      <>
        <h2>Spannung ist eine offene Frage unter Druck</h2>
        <p>
          <strong>Spannung</strong> ist das, was ein Leser fühlt, wenn eine Frage, die ihm wichtig ist,
          offen bleibt und die Antwort immer schwerer vorherzusagen ist. Sie braucht die Zutaten der
          ersten beiden Einheiten: einen Wunsch (die Frage), einen Einsatz (den Grund, sich zu
          kümmern) und Hindernisse, verbunden durch „aber“ und „deshalb“ (den Druck). Jede
          Komplikation zieht die Schraube an; jede Teilantwort lockert sie ein wenig — bis die
          nächste Komplikation sie noch fester anzieht.
        </p>

        <h2>Steigende Handlung: Treppe, keine Rampe</h2>
        <p>
          Die Mitte der meisten Geschichten ist <strong>steigende Handlung</strong>: eine Folge von
          Komplikationen, jede ernster als die vorige. Als Kurve gezeichnet, sieht gute steigende
          Handlung weniger wie eine gerade Rampe aus als wie eine <em>Treppe mit Absätzen</em>: Die
          Spannung springt, hält oder sinkt kurz und springt dann höher. Die Senken zählen. Ein Leser
          kann einen Anstieg nur an einem tieferen Punkt messen, und er kann zweihundert Seiten
          Höchstalarm so wenig durchhalten, wie ein Zuhörer ein Lied genießt, das durchgehend in
          voller Lautstärke läuft.
        </p>
        <div className="formula">
          Komplikation ↑ · Atempause ↓ · größere Komplikation ↑↑ · Atempause ↓ · Höhepunkt ↑↑↑ · Auflösung ↓
          <span className="note">Spannung als Rhythmus: Anstiege, getrennt durch kurze Entlastungen, der höchste Gipfel kurz vor Schluss</span>
        </div>

        <h2>Entlastung: Warum die Atempause keine Pause ist</h2>
        <p>
          Nach einem Gipfel <strong>entlasten</strong> gute Geschichten: eine ruhige Szene, ein Witz,
          ein zärtlicher Moment, eine Figur, die verarbeitet, was gerade geschah. In der Entlastung
          verdaut der Leser den Gipfel, und die Figur reagiert und entscheidet — Einheit 5 nennt das
          <em> Sequel</em>. Das ist keine tote Zeit, sondern der Kontrast, der den nächsten Anstieg
          lesbar macht. Was Leser nicht verzeihen, ist ein <em>Absacken, das nichts verdient hat</em>:
          eine Geschichte, die erschlafft, ohne vorher gestiegen zu sein.
        </p>

        <h2>Zwei Arten, einen Leser zu verlieren</h2>
        <p>
          Spannung scheitert in zwei entgegengesetzte Richtungen, und beide sehen im Gesicht des
          Lesers gleich aus:
        </p>
        <ul>
          <li>
            <strong>Flachheit</strong> — dasselbe Spannungsniveau, Station für Station. Nichts ändert
            sich, also ist nichts neu; die Aufmerksamkeit sickert weg.
          </li>
          <li>
            <strong>Abstumpfung</strong> — Höchstspannung, Station für Station. Dauernde Explosionen,
            Verfolgungsjagden und Geschrei werden zu ihrer eigenen Sorte Flachheit. Leser gewöhnen sich
            an jedes Alarmniveau; nur <em>Veränderung</em> kommt an.
          </li>
        </ul>
        <p>
          Ein dritter, leiserer Fehler: den <strong>höchsten Gipfel zu früh</strong> zu setzen. Liegt
          der intensivste Moment der Geschichte in der Mitte, fühlt sich alles danach wie ein Abstieg
          an, so gut es auch geschrieben ist.
        </p>

        <div className="callout note">
          <span className="co-title">Spannung gegen Überraschung</span>
          <p>
            Überraschung ist ein Ruck — eine Bombe geht hoch, der Leser zuckt. Spannung heißt: Der Leser
            weiß, dass die Bombe unter dem Tisch liegt, während die Figuren plaudern. Überraschung
            schenkt dir eine Sekunde, Spannung die ganze Szene. Wenn du kannst, lass den Leser mehr
            wissen als die Figuren.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Spannungskurve",
      intro: (
        <>
          <p>Neun Stationen und ein simulierter Leser. Zieh die rosa Punkte, um die Spannung zu formen; die blaue Kurve ist die Aufmerksamkeit des Lesers, die Veränderung belohnt und Gleichförmigkeit bestraft.</p>
          <ul>
            <li>Lade „flach“, dann „nur Action“. Beide verlieren den Leser — finde heraus, bei welcher Station und warum die Notizen sich unterscheiden.</li>
            <li>Lade „steigend mit Atempausen“ und sieh, wie der Leser bleibt. Jetzt zieh Station 4 ganz nach oben: Was passiert mit dem Ende?</li>
            <li>Bau deine eigene: Hältst du den Leser auch mit lauter kleinen Anstiegen, wenn auf jeden eine Atempause folgt?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum verliert eine Geschichte, die durchgehend „nur Action“ in Höchstspannung ist, trotzdem Leser?",
        choices: [
          "Actionszenen sind immer schlecht geschrieben",
          "Leser gewöhnen sich an jedes gleichbleibende Niveau; nur Veränderung der Spannung kommt an",
          "Leser mögen keine Gewalt",
          "Actionszenen sind zu kurz",
        ],
        answer: 1,
        explain:
          "Dauerhafter Höchstalarm ist eine eigene Sorte Flachheit. Spannung wird als Veränderung gefühlt, also brauchen Gipfel tiefere Punkte um sich herum.",
      },
      {
        q: "Was leistet eine Entlastung (eine ruhige Station nach einem Gipfel)?",
        choices: [
          "Sie verschwendet Zeit und sollte gestrichen werden",
          "Sie beendet die Geschichte vorzeitig",
          "Sie schafft Kontrast und lässt die Figur reagieren, damit der nächste Anstieg spürbar wird",
          "Sie ersetzt den Höhepunkt",
        ],
        answer: 2,
        explain:
          "In der Entlastung wird der Gipfel verdaut, und neue Entscheidungen fallen. Sie macht die Treppe lesbar.",
      },
      {
        q: "Wo sollte der höchste Spannungspunkt in der Regel liegen?",
        choices: [
          "Kurz vor Schluss, beim Höhepunkt",
          "Im ersten Kapitel, um den Leser zu packen",
          "Genau in der Mitte",
          "Das ist egal",
        ],
        answer: 0,
        explain:
          "Kommt der größte Moment früh, fühlt sich alles danach wie ein Abstieg an. Heb den höchsten Gipfel für den Höhepunkt auf.",
      },
      {
        q: "Der Leser weiß, dass unter dem Tisch eine Bombe liegt; die Figuren wissen es nicht. Das erzeugt…",
        choices: [
          "Überraschung",
          "eine Rückblende",
          "ein Logikloch",
          "Spannung (Suspense)",
        ],
        answer: 3,
        explain:
          "Mehr zu wissen als die Figuren erzeugt Spannung, die die ganze Szene trägt. Überraschung ist ein Ruck von einer Sekunde.",
      },
      {
        q: "Gute steigende Handlung stellt man sich am besten vor als…",
        choices: [
          "eine flache Linie auf hohem Niveau",
          "eine gerade Rampe vom Anfang bis zum Ende",
          "eine Treppe mit Absätzen — Anstiege, kurze Senken, höhere Anstiege",
          "eine einzelne Spitze in der Mitte",
        ],
        answer: 2,
        explain:
          "Komplikationen eskalieren in Stufen, getrennt durch kurze Entlastungen, damit jeder neue Anstieg an einem tieferen Punkt gemessen wird.",
      },
    ],
  },

  /* ================================================================ */
  "three-acts": {
    Theory: () => (
      <>
        <h2>Anfang, Mitte und Ende — mit Aufgaben</h2>
        <p>
          Aristoteles stellte fest, dass eine Handlung einen Anfang, eine Mitte und ein Ende hat —
          was zu selbstverständlich klingt, um es zu sagen, bis man bemerkt, wie viele Entwürfe nur
          zwei der drei haben. Die Drei-Akt-Struktur gibt jedem Teil eine <em>Aufgabe</em>:
        </p>
        <ul>
          <li>
            <strong>Akt I — Exposition.</strong> Stell die Figur in ihrer gewohnten Welt vor, zeig, was
            sie will und was nicht stimmt, und ende mit einem Ereignis, das sie in die Geschichte
            einschließt: dem <em>ersten Wendepunkt</em>. Danach gibt es kein Zurück zum Vorher.
          </li>
          <li>
            <strong>Akt II — Konfrontation.</strong> Das lange Ringen. Hindernisse eskalieren, Pläne
            scheitern, der Einsatz steigt. Irgendwo in der Mitte kommt ein <em>Mittelpunkt</em>, der
            die Spielregeln ändert; gegen Ende kommt der Tiefpunkt und ein <em>zweiter Wendepunkt</em>,
            der das Finale einläutet.
          </li>
          <li>
            <strong>Akt III — Auflösung.</strong> Der Höhepunkt, an dem die zentrale Frage beantwortet
            wird, und ein kurzes Danach, das zeigt, was sich verändert hat.
          </li>
        </ul>

        <h2>Die Proportionen</h2>
        <p>
          In der Praxis sind die Akte nicht gleich lang. Die klassische Aufteilung, seit Jahrzehnten
          von Drehbuchautoren genutzt und in sehr vielen Romanen zu finden, lautet ungefähr:
        </p>
        <div className="formula">
          Akt I ≈ 25 % · Akt II ≈ 50 % · Akt III ≈ 25 %
          <span className="note">erster Aktwechsel bei etwa einem Viertel der Laufzeit, zweiter bei etwa drei Vierteln</span>
        </div>
        <p>
          Weil es Anteile sind, lassen sie sich in Minuten oder Seiten umrechnen. Ein 120-Minuten-Film
          erreicht seinen ersten Wendepunkt um Minute 30 und den zweiten um Minute 90. Ein Roman mit
          320 Seiten geht um Seite 80 in den zweiten Akt, erreicht um Seite 160 seinen Mittelpunkt und
          betritt um Seite 240 den dritten Akt. Eine Geschichte, die man in fünf Minuten erzählt, hat
          rund 75 Sekunden für ihre Exposition.
        </p>
        <p>
          Die Zahlen sind ein <em>Diagnosewerkzeug</em>, kein Gesetz. Viele große Geschichten biegen sie
          — ein langer erster Akt in einem stillen literarischen Roman, ein gedrängter dritter in einem
          Thriller. Aber wenn sich ein Entwurf falsch anfühlt, zeigt das Ausmessen der Akte oft,
          warum.
        </p>

        <h2>Was an jedem Scharnier schiefgeht</h2>
        <ul>
          <li><strong>Akt I zu lang</strong> — der Leser wartet noch darauf, dass die Geschichte anfängt. Oft ist der „echte“ Anfang der erste Wendepunkt, und Kapitel voller Vorrede können weg.</li>
          <li><strong>Akt I zu kurz</strong> — der Ärger kommt, bevor wir den Menschen kennen oder mögen, dem er passiert.</li>
          <li><strong>Akt II dünn oder durchhängend</strong> — zu wenig Ringen, um den Wandel zu verdienen, oder dasselbe Ringen ohne Steigerung wiederholt. Einheit 5 widmet sich ganz der Mitte.</li>
          <li><strong>Akt III zu kurz</strong> — ein gehetzter Höhepunkt ohne Raum zum Landen; zu lang — eine Geschichte, die immer weiter endet.</li>
        </ul>

        <div className="callout note">
          <span className="co-title">Fünf Akte, acht Sequenzen, vier Viertel</span>
          <p>
            Dir werden andere Schemata begegnen: Shakespeares fünf Akte, das Acht-Sequenzen-Modell des
            Films, Beat Sheets mit fünfzehn benannten Stationen. Die meisten sind das Drei-Akt-Skelett
            mit einer weiter unterteilten langen Mitte. Lern dieses zuerst; die anderen ergeben dann
            als Verfeinerungen Sinn.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Akt-Zeitleiste",
      intro: (
        <>
          <p>Eine Zeitleiste, durch zwei verschiebbare Wechsel in drei Akte geteilt. Wähle ein Medium und eine Länge und lies die Anteile in Prozent und in Minuten oder Seiten ab.</p>
          <ul>
            <li>Die Wechsel stehen anfangs unausgewogen. Zieh sie, bis die Diagnose „klassische Proportionen“ sagt, und vergleiche mit den Marken bei 25 % und 75 %.</li>
            <li>Wechsle zu einem 320-Seiten-Roman: Auf welcher Seite beginnt Akt III? Wo liegt der Mittelpunkt?</li>
            <li>Probier eine Geschichte, die in fünf Minuten erzählt wird: Wie viele Sekunden bekommt die Exposition? Diese Zahl zählt beim Abschlussprojekt.</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Ein Spielfilm läuft 120 Minuten. Bei welcher Minute ungefähr sollte nach der 25/50/25-Aufteilung Akt II beginnen?",
        answer: 30,
        unit: "Minuten",
        hint: "Akt I nimmt das erste Viertel der Laufzeit ein.",
        explain: "25 % von 120 = 30. Der erste Wendepunkt kommt etwa nach einer halben Stunde.",
      },
      {
        prompt: "Ein Roman hat 320 Seiten. Auf welcher Seite ungefähr sollte Akt III beginnen?",
        answer: 240,
        unit: "Seiten",
        hint: "Akt III beginnt nach 25 % + 50 % = 75 % des Buches.",
        explain: "75 % von 320 = 240. Das letzte Viertel — rund 80 Seiten — gehört dem Höhepunkt und dem Danach.",
      },
      {
        prompt: "Du erzählst eine Geschichte in 5 Minuten. Wie viele Sekunden gibt die klassische Aufteilung deiner Exposition?",
        answer: 75,
        unit: "Sekunden",
        hint: "5 Minuten = 300 Sekunden; nimm ein Viertel.",
        explain: "300 × 0,25 = 75 Sekunden. Das ist knapp: ein, zwei Sätze gewohnte Welt, dann Wunsch und Ärger.",
      },
    ],
    quiz: [
      {
        q: "Was ist die Aufgabe des ersten Wendepunkts am Ende von Akt I?",
        choices: [
          "Die Vorgeschichte des Bösewichts vorzustellen",
          "Die Figur in die Geschichte einzuschließen, sodass sie nicht zum Vorher zurückkann",
          "Die zentrale Frage aufzulösen",
          "Die Exposition zusammenzufassen",
        ],
        answer: 1,
        explain:
          "Der erste Wendepunkt bindet die Heldin. Danach ist die gewohnte Welt fort, und die Konfrontation beginnt.",
      },
      {
        q: "Wie viel der Laufzeit nimmt Akt II in den klassischen Proportionen ungefähr ein?",
        choices: [
          "Ein Viertel",
          "Ein Drittel",
          "Drei Viertel",
          "Die Hälfte",
        ],
        answer: 3,
        explain:
          "Etwa 25 % Exposition, 50 % Konfrontation, 25 % Auflösung. Die Mitte ist mit Abstand der längste Akt.",
      },
      {
        q: "Testleser sagen: „Es kam ewig nicht in Gang.“ Nachgemessen ist Akt I 40 % des Buches lang. Was ist eine wahrscheinliche Lösung?",
        choices: [
          "Später einsteigen — vieles an Vorrede vor dem ersten Wendepunkt kann weg",
          "Einen Prolog hinzufügen",
          "Akt III zum Ausgleich verlängern",
          "Den Höhepunkt in die Mitte verschieben",
        ],
        answer: 0,
        explain:
          "Ein überlanger erster Akt bedeutet meist, dass der echte Anfang der erste Wendepunkt ist. Kürze auf ihn zu.",
      },
      {
        q: "Was passiert gewöhnlich gegen Ende von Akt II?",
        choices: [
          "Die gewohnte Welt der Figur wird vorgestellt",
          "Die Geschichte endet",
          "Ein Tiefpunkt und ein zweiter Wendepunkt, der das Finale einläutet",
          "Nichts — Akt II endet leise",
        ],
        answer: 2,
        explain:
          "Akt II steigt zu einem Tiefpunkt (oft „dunkler Moment“ genannt) und einer Wende, die die Geschichte in den Höhepunkt treibt.",
      },
      {
        q: "Wie sollte man mit den 25/50/25-Proportionen umgehen?",
        choices: [
          "Als Gesetz, das jede Geschichte exakt befolgen muss",
          "Als nutzlos — Struktur tötet Kreativität",
          "Als Regel, die nur für Filme gilt",
          "Als Diagnosewerkzeug, das oft erklärt, warum sich ein Entwurf falsch anfühlt",
        ],
        answer: 3,
        explain:
          "Große Geschichten biegen die Zahlen, aber das Ausmessen der Akte findet schnell einen zähen Anfang oder ein gehetztes Ende.",
      },
    ],
  },

  /* ================================================================ */
  "story-shapes": {
    Theory: () => (
      <>
        <h2>Glück über die Zeit</h2>
        <p>
          Nimm eine beliebige Geschichte und zeichne ein einfaches Diagramm: die Zeit nach rechts, das{" "}
          <strong>Glück</strong> der Hauptfigur nach oben — wie gut es ihr geht, vom Elend bis zur
          Seligkeit. Der Schriftsteller Kurt Vonnegut zeichnete solche Kurven gern an die Tafel und
          behauptete, die Formen wiederholten sich. Jahrzehnte später prüften Forscher die Idee, indem
          sie den Gefühlston der Wörter Abschnitt für Abschnitt in mehr als tausend Büchern maßen.
          Die Bögen bündelten sich zu einer kleinen Familie von Grundformen.
        </p>

        <h2>Die sechs Grundformen</h2>
        <ul>
          <li><strong>Vom Tellerwäscher zum Millionär</strong> — ein stetiger Aufstieg. Der Außenseiter klettert.</li>
          <li><strong>Tragödie</strong> — ein stetiger Fall. Der langsame Ruin.</li>
          <li><strong>Mann im Loch</strong> — Fall, dann Aufstieg, meist höher als zuvor. Ärger kommt und wird überwunden. Wahrscheinlich die häufigste Form überhaupt, vom Märchen bis zur Kumpelkomödie.</li>
          <li><strong>Ikarus</strong> — Aufstieg, dann Fall. Erfolg, der den Keim des eigenen Untergangs trägt.</li>
          <li><strong>Aschenputtel</strong> — Aufstieg, grausamer Rückschlag, dann ein größerer Aufstieg. Das Märchen ist das Lehrbuchbeispiel: der Ball, Mitternacht, der Schuh.</li>
          <li><strong>Ödipus</strong> — Fall, ein Aufstieg falscher Hoffnung, dann ein tieferer Fall.</li>
        </ul>
        <div className="formula">
          auf · ab · ab–auf · auf–ab · auf–ab–auf · ab–auf–ab
          <span className="note">die sechs Formen, als Folge ihrer Wendungen geschrieben</span>
        </div>

        <h2>Wozu Formen nützen</h2>
        <p>
          Eine Form ist keine Schablone zum Ausfüllen, sondern ein Versprechen über den{" "}
          <em>emotionalen Rhythmus</em>. Ist eine Geschichte erst in ein Loch gefallen, erwartet der
          Leser den Aufstieg; ist sie zu leicht gestiegen, ahnt er den kommenden Fall. Wer die Form
          kennt, die er baut, kann:
        </p>
        <ul>
          <li><strong>die Wendungen setzen</strong> — eine Aschenputtel-Geschichte braucht ihren grausamen Rückschlag spät genug, damit der letzte Aufstieg der Höhepunkt ist;</li>
          <li><strong>das Ende prüfen</strong> — eine Ikarus-Geschichte, die auf einem Aufstieg endet, ist still und heimlich etwas anderes geworden;</li>
          <li><strong>gegen die Erwartung spielen</strong> — den Leser den Aufstieg aus dem Loch erwarten lassen und dann einen Ödipus liefern.</li>
        </ul>

        <h2>Formen in Formen</h2>
        <p>
          Echte Geschichten sind selten eine reine Kurve. Nebenhandlungen tragen ihre eigenen Formen;
          die äußere Geschichte kann steigen, während die innere fällt (der hohle Sieg aus Einheit 1
          ist genau das); ein Roman kann ein Mann-im-Loch aus lauter kleineren Mann-im-Loch-Kapiteln
          sein. Die sechs Formen sind ein Wortschatz für den großen Schwung — kein Käfig.
        </p>

        <div className="callout note">
          <span className="co-title">Flach ist keine Form</span>
          <p>
            Eine Geschichte, in der sich das Glück der Hauptfigur kaum bewegt, hat keinen Bogen zum
            Einordnen, und Leser spüren das als „Da passiert ja nichts“. Selbst stille literarische
            Prosa bewegt das Glück ihrer Figuren — die Ausschläge sind innerlich und klein, aber sie
            sind da.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der Glücksplotter",
      intro: (
        <>
          <p>Sieben Momente einer Geschichte und das Glück der Hauptfigur in jedem. Zieh die Punkte; der Klassifikator vergleicht deine Kurve mit den sechs klassischen Formen und blendet die ähnlichste dahinter ein.</p>
          <ul>
            <li>Zeichne eine Geschichte, die du kennst — einen Film, den du neulich gesehen hast —, aus dem Gedächtnis. Als welche Form kommt sie heraus?</li>
            <li>Lade „Mann im Loch“ und zieh die letzten beiden Punkte nach unten. Ab wann wird daraus Ödipus?</li>
            <li>Leg alles auf die Mittellinie und lies, was der Klassifikator sagt.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Ärger kommt, die Heldin sinkt, dann steigt sie höher als zuvor. Welche Form ist das?",
        choices: [
          "Ikarus",
          "Tragödie",
          "Mann im Loch",
          "Ödipus",
        ],
        answer: 2,
        explain:
          "Fall, dann Aufstieg: der Mann im Loch, wahrscheinlich die häufigste Form des Erzählens.",
      },
      {
        q: "Welche Form ist „Aufstieg, grausamer Rückschlag, größerer Aufstieg“?",
        choices: [
          "Aschenputtel",
          "Vom Tellerwäscher zum Millionär",
          "Ikarus",
          "Ödipus",
        ],
        answer: 0,
        explain:
          "Der Ball, Mitternacht, der Schuh: Aufstieg, Fall, Triumph.",
      },
      {
        q: "Ein Aufstieg des Erfolgs, der den Keim seines Untergangs trägt und in einem Fall endet, ist…",
        choices: [
          "Aschenputtel",
          "Mann im Loch",
          "Vom Tellerwäscher zum Millionär",
          "Ikarus",
        ],
        answer: 3,
        explain:
          "Aufstieg, dann Fall — benannt nach dem Jungen, der der Sonne zu nahe kam.",
      },
      {
        q: "Was ist der wichtigste praktische Nutzen, die Form der eigenen Geschichte zu kennen?",
        choices: [
          "Sie verrät, wie viele Kapitel man schreiben muss",
          "Sie weckt Erwartungen an den emotionalen Rhythmus, sodass man Wendungen setzen oder bewusst gegen sie spielen kann",
          "Sie garantiert, dass sich das Buch verkauft",
          "Sie ersetzt Figurenbögen",
        ],
        answer: 1,
        explain:
          "Eine Form ist ein Versprechen über Rhythmus. Wer sie kennt, setzt die Wendungen und prüft das Ende — oder unterläuft Erwartungen mit Absicht.",
      },
      {
        q: "Das Glück der Hauptfigur ändert sich vom Anfang bis zum Ende kaum. Was werden Leser am ehesten empfinden?",
        choices: [
          "Dass es eine Tragödie ist",
          "Dass es eine perfekte Aschenputtel-Geschichte ist",
          "Dass nichts passiert",
          "Dass das Ende eine Überraschung ist",
        ],
        answer: 2,
        explain:
          "Flaches Glück hat keine Form. Selbst stille Geschichten bewegen das Glück ihrer Figuren, und sei es nur innerlich.",
      },
    ],
  },
};

import type { LessonContentDe } from "../localize";

export const unit4De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "entropy-as-counting": {
    Theory: () => (
      <>
        <h2>Ein Film, der nur in eine Richtung läuft</h2>
        <p>
          Filme zwei Billardkugeln beim Zusammenstoß und spiel den Film rückwärts ab: Niemand merkt
          es. Die Bewegungsgesetze funktionieren in beide Richtungen gleich gut. Filme einen Tropfen
          Tinte, der sich in Wasser ausbreitet, oder Gas, das in eine leere Flasche strömt, und der
          umgekehrte Film sieht absurd aus. Dabei sind Tinte und Gas nur Teilchen, die denselben
          umkehrbaren Gesetzen gehorchen. Woher kommt die Richtung?
        </p>
        <p>Ludwig Boltzmanns Antwort aus den 1870er-Jahren: Sie kommt vom Zählen.</p>

        <h2>Mikrozustände und Makrozustände</h2>
        <p>
          Nimm einen Kasten mit N Teilchen und einer gedachten Linie in der Mitte. Ein
          <strong> Mikrozustand</strong> ist die vollständige Beschreibung: welches Teilchen auf
          welcher Seite ist (und, ganz genau, jeder Ort und jede Geschwindigkeit). Ein
          <strong> Makrozustand</strong> ist, was man von außen sieht: wie viele Teilchen links sind.
          Zu einem Makrozustand gehören viele Mikrozustände. Bei vier Teilchen:
        </p>
        <table>
          <thead>
            <tr><th>Links</th><th>4</th><th>3</th><th>2</th><th>1</th><th>0</th></tr>
          </thead>
          <tbody>
            <tr><td>Zahl der Mikrozustände W</td><td>1</td><td>4</td><td>6</td><td>4</td><td>1</td></tr>
          </tbody>
        </table>
        <p>
          Insgesamt gibt es 2⁴ = 16 Mikrozustände, und die gleichmäßige Aufteilung hat die meisten.
          Bei vier Teilchen kommt „alle links“ noch in einem von sechzehn Fällen vor. Aber die Zahlen
          laufen schnell davon. Bei 100 Teilchen decken Aufteilungen zwischen 40 und 60 links mehr
          als 96&nbsp;% aller Mikrozustände ab, und „alle links“ ist ein Mikrozustand von 2¹⁰⁰ ≈ 10³⁰. Bei
          den 10²² Molekülen in einem Atemzug Luft ist die Chance eins zu einer Zahl mit etwa
          3 × 10²¹ Stellen.
        </p>
        <p>
          Nun ist die Richtung der Zeit kein Rätsel mehr. Die Teilchen wandern blind von Mikrozustand
          zu Mikrozustand. Fast alle Mikrozustände sehen aus wie „gleichmäßig verteilt“, also findet
          man das Gas fast immer dort. Ein Gas, das in einer Hälfte beginnt, breitet sich aus, nicht
          weil ein Gesetz es schiebt, sondern weil es überwältigend viel mehr Möglichkeiten gibt,
          ausgebreitet zu sein.
        </p>

        <h2>Boltzmanns Formel</h2>
        <div className="formula">
          S = k · ln W
          <span className="note">S: Entropie in J/K; k = 1,381 × 10⁻²³ J/K; W: die Zahl der Mikrozustände des Makrozustands</span>
        </div>
        <p>
          <strong>Entropie</strong> ist der Logarithmus der Zahl der Möglichkeiten. Der Logarithmus
          sorgt dafür, dass sich Entropien addieren, wo sich Möglichkeiten multiplizieren: Zwei
          Systeme zusammen haben W₁ · W₂ Anordnungen und die Entropie S₁ + S₂. Die Formel steht auf
          Boltzmanns Grabstein in Wien. In dieser Sprache lautet der zweite Hauptsatz: <strong>Ein
          abgeschlossenes System bewegt sich auf den Makrozustand mit den meisten Mikrozuständen zu,
          und seine Entropie nimmt nicht ab</strong>.
        </p>
        <p>
          Ein Gas, das sein Volumen verdoppelt, gibt jedem Teilchen doppelt so viele Aufenthaltsorte;
          W wächst also um den Faktor 2ᴺ und die Entropie um N·k·ln 2. Für ein Mol sind das
          R · ln 2 = 5,76&nbsp;J/K, genau das, was die nächste Lektion aus Wärme und Temperatur erhält,
          ohne Teilchen überhaupt zu erwähnen.
        </p>

        <h2>Könnte es rückwärts laufen?</h2>
        <p>
          Im Prinzip ja. Kehre jede Geschwindigkeit exakt um, und das Gas läuft seinen Weg zurück in
          die Ecke; im Labor kannst du es tun. Josef Loschmidt hielt Boltzmann diesen Einwand 1876
          entgegen. Die Antwort: Solche Zustände gibt es, aber sie sind absurd speziell. Der kleinste
          Fehler in den Geschwindigkeiten, und das Gas breitet sich stattdessen wieder aus. Im Labor
          genügen schon die Rundungsfehler des Rechners, ein paar Teile in 10¹⁶, um die Rückkehr nach
          einigen hundert Stößen zu verderben. Der zweite Hauptsatz ist statistisch. Eine Abnahme ist
          nicht verboten; aber bei allem, was groß genug ist, um es zu sehen, müsste man viele
          Weltalter warten, um eine zu beobachten.
        </p>

        <h2>Die andere Entropie</h2>
        <p>
          1948 brauchte Claude Shannon ein Maß für die Information in einer Nachricht und kam auf
          H = −Σ p·log₂ p, das er ebenfalls Entropie nannte. Die Kernel Academy bestimmt damit, wie
          weit sich eine Datei komprimieren lässt. Beides ist dieselbe Idee in verschiedenen
          Einheiten. Sind alle W Mikrozustände gleich wahrscheinlich, ergibt Shannons Formel
          H = log₂ W: die Zahl der Ja-Nein-Fragen, die man bräuchte, um den Mikrozustand festzulegen.
          Boltzmanns Entropie ist diese <em>fehlende Information</em>, multipliziert mit k · ln 2.
          Ein im Kasten verteiltes Gas hat hohe Entropie, weil das Wissen „es ist gleichmäßig
          verteilt“ fast nichts darüber sagt, wo jedes Teilchen ist.
        </p>
        <p>
          Die Verbindung ist physikalisch, nicht bloß ein Wortspiel. Rolf Landauer argumentierte
          1961, dass beim Löschen eines Bits Information mindestens k·T·ln 2 an Wärme frei werden muss,
          etwa 3 × 10⁻²¹ J bei Raumtemperatur. Das ist der Preis, der den Maxwellschen Dämon, ein
          gedachtes Wesen, das schnelle von langsamen Molekülen trennt, daran hindert, den zweiten
          Hauptsatz zu schlagen: Früher oder später muss er sein Gedächtnis löschen.
        </p>
      </>
    ),
    lab: {
      title: "Linke Hälfte, rechte Hälfte",
      intro: (
        <>
          <p>
            Alle Teilchen starten in der linken Hälfte des Kastens. Das obere Diagramm verfolgt die
            Zahl links; das untere zeigt für jede mögliche Aufteilung, welcher Anteil aller 2ᴺ
            Anordnungen zu ihr gehört. Der Lauf endet nach 60 Sekunden.
          </p>
          <ul>
            <li>Mit 50 Teilchen: Wie lange dauert es, bis die Aufteilung fast gleichmäßig ist? Kehrt das Gas je von selbst zu „alle links“ zurück?</li>
            <li>Starte neu und drück nach drei oder vier Sekunden „Alle Geschwindigkeiten umkehren“. Was tut das Gas? Was geschieht mit ln W auf dem Rückweg und danach?</li>
            <li>Starte neu und nimm stattdessen die Umkehr mit kleinem Fehler. Ein halbes Grad ist sehr wenig. Reicht es?</li>
            <li>Warte fünfzehn Sekunden oder länger vor der exakten Umkehr. Jetzt scheitert auch sie. Nichts wurde absichtlich verändert; was hat sie verdorben?</li>
            <li>Wie groß sind bei 10 Teilchen die Schwankungen um die gleichmäßige Aufteilung? Und bei 200?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Sechs Teilchen sind in einem Kasten. Wie viele Mikrozustände haben genau drei Teilchen in der linken Hälfte?",
        answer: 20,
        unit: "",
        hint: "Die Zahl der Möglichkeiten, 3 aus 6 zu wählen: 6·5·4 / (3·2·1).",
        explain: "C(6, 3) = 20, von insgesamt 2⁶ = 64 Mikrozuständen.",
      },
      {
        prompt: "Zehn Teilchen bewegen sich zufällig in einem Kasten. Wie groß ist die Wahrscheinlichkeit in Prozent, in einem gegebenen Augenblick alle zehn in der linken Hälfte zu finden?",
        answer: 0.098,
        unit: "%",
        tolerancePct: 3,
        hint: "Ein Mikrozustand von 2¹⁰.",
        explain: "1 / 1.024 ≈ 0,00098 = 0,098\u00a0%.",
      },
      {
        prompt: "Ein Mol eines idealen Gases dehnt sich ins Vakuum aus, bis es das doppelte Volumen füllt. Um wie viel steigt seine Entropie, in J/K? (R = 8,314\u00a0J/(mol·K))",
        answer: 5.76,
        unit: "J/K",
        hint: "ΔS = N·k·ln 2 = n·R·ln 2.",
        explain: "8,314 · 0,693 = 5,76\u00a0J/K.",
      },
    ],
    quiz: [
      {
        q: "Was ist ein Makrozustand?",
        choices: [
          "Der genaue Ort und die genaue Geschwindigkeit jedes einzelnen Teilchens im Kasten",
          "Ein Zustand, den nur sehr große Systeme haben",
          "Was man von außen sieht, etwa wie viele Teilchen in jeder Hälfte sind",
          "Der Zustand mit der niedrigsten Energie",
        ],
        answer: 2,
        explain: "Ein Makrozustand ist die grobe Beschreibung. Zu jedem gehören viele Mikrozustände, die vollständigen Beschreibungen.",
      },
      {
        q: "Warum verteilt sich ein Gas, das in einer Ecke freigesetzt wird, im ganzen Kasten?",
        choices: [
          "Weil weit mehr Mikrozustände gleichmäßig verteilt aussehen als zusammengeballt",
          "Weil sich die Teilchen gegenseitig abstoßen",
          "Weil eine Kraft jedes Teilchen in den leeren Raum zieht, bis dieser gleichmäßig gefüllt ist",
          "Weil die Teilchen beim Ausbreiten Energie verlieren",
        ],
        answer: 0,
        explain: "Die Teilchen bewegen sich blind. Fast alle Anordnungen, die sie erreichen können, sind ausgebreitete.",
      },
      {
        q: "Was ist W in S = k · ln W?",
        choices: [
          "Die vom System in einem Schritt an der Umgebung verrichtete Arbeit",
          "Die Zahl der Mikrozustände, die zum Makrozustand gehören",
          "Die Zahl der Teilchen",
          "Das Volumen des Behälters",
        ],
        answer: 1,
        explain: "Entropie ist der Logarithmus der Zahl der Möglichkeiten, den Makrozustand zu verwirklichen.",
      },
      {
        q: "Im Labor scheitert die exakte Umkehr aller Geschwindigkeiten, wenn man zu lange wartet. Warum?",
        choices: [
          "Die Teilchen haben bis dahin Energie an die Wände verloren",
          "Der zweite Hauptsatz verbietet die Umkehr nach einer festen Zeit",
          "Die Teilchen stoßen mit der Zeit seltener zusammen",
          "Winzige Rundungsfehler werden von jedem Stoß vervielfacht, bis der Rückweg verloren ist",
        ],
        answer: 3,
        explain: "Zustände, die zurückführen, sind extrem speziell. Jeder Fehler, selbst in der sechzehnten Stelle, wächst mit jedem Stoß und endet in einem gewöhnlichen ausgebreiteten Zustand.",
      },
      {
        q: "Wie hängen Boltzmanns Entropie und Shannons Informationsentropie zusammen?",
        choices: [
          "Sie tragen nur zufällig denselben Namen",
          "Shannons Entropie misst Energie und Boltzmanns misst Temperatur, die beiden haben also nur den Namen gemeinsam",
          "Die thermodynamische Entropie misst die fehlende Information über den Mikrozustand, in anderen Einheiten",
          "Sie sind Gegensätze: Die eine steigt, wenn die andere fällt",
        ],
        answer: 2,
        explain: "Bei W gleich wahrscheinlichen Mikrozuständen fehlen log₂ W Bit Information, und S ist das k · ln 2-Fache davon.",
      },
    ],
  },

  /* ================================================================ */
  "entropy-and-heat": {
    Theory: () => (
      <>
        <h2>Entropie ohne Atome</h2>
        <p>
          Rudolf Clausius führte die Entropie 1865 ein, Jahre vor Boltzmanns Zählen und ohne jeden
          Bezug auf Teilchen. Ihm war aufgefallen, dass für eine Carnot-Maschine
          Q<sub>zu</sub>/T<sub>h</sub> = Q<sub>ab</sub>/T<sub>k</sub> gilt: Etwas, das mit der Wärme auf
          der heißen Seite hineinkommt, geht in gleicher Menge auf der kalten Seite hinaus. Er gab
          diesem Etwas einen Namen:
        </p>
        <div className="formula">
          ΔS = Q / T
          <span className="note">Wärme Q, reversibel ausgetauscht bei der absoluten Temperatur T; Einheit J/K</span>
        </div>
        <p>
          Nimmt ein Körper bei der Temperatur T die Wärme Q auf, steigt seine Entropie um Q/T. Gibt
          er Wärme ab, sinkt seine Entropie. Dasselbe Joule trägt bei tiefer Temperatur mehr Entropie
          als bei hoher. Die Entropie ist eine Eigenschaft des Zustands, wie die innere Energie; die
          Änderung zwischen zwei Zuständen lässt sich also auf jedem bequemen reversiblen Weg
          berechnen. 1&nbsp;kg Eis bei 273&nbsp;K schmelzen: ΔS = 334.000&nbsp;J / 273&nbsp;K = 1.223&nbsp;J/K. Ändert sich
          die Temperatur unterwegs, summieren sich die kleinen Portionen zu einem Logarithmus:
          ΔS = m·c·ln(T<sub>Ende</sub>/T<sub>Anfang</sub>).
        </p>

        <h2>Die Bilanz eines Wärmestroms</h2>
        <p>
          Lass 1.000&nbsp;J Wärme von einem Körper mit 400&nbsp;K zu einem Körper mit 250&nbsp;K fließen, beide so
          groß, dass sich ihre Temperaturen kaum ändern.
        </p>
        <ul>
          <li>Der heiße Körper verliert 1.000/400 = 2,5&nbsp;J/K.</li>
          <li>Der kalte Körper gewinnt 1.000/250 = 4,0&nbsp;J/K.</li>
          <li>Zusammen: +1,5&nbsp;J/K.</li>
        </ul>
        <p>
          Die Energie blieb erhalten, und Entropie wurde <strong>erzeugt</strong>. Liefe der Strom
          andersherum, wäre die Summe −1,5&nbsp;J/K, und genau das verbietet Clausius’ Fassung des zweiten
          Hauptsatzes. So bekommt der Satz seine knappe Form:
        </p>
        <div className="formula">
          ΔS_gesamt ≥ 0
          <span className="note">für alles Beteiligte zusammen; gleich null nur im reversiblen Grenzfall</span>
        </div>
        <p>
          Die Entropie kann an einem Ort sinken (im heißen Körper, im Inneren eines Kühlschranks, in
          einem zufrierenden Teich), solange sie anderswo mindestens ebenso stark steigt.
        </p>

        <h2>Maschinen in der Bilanz</h2>
        <p>
          Eine Maschine nimmt Q<sub>zu</sub> bei T<sub>h</sub> auf und darf die Gesamtentropie nicht
          sinken lassen. Das heiße Reservoir verliert Q<sub>zu</sub>/T<sub>h</sub>, das kalte muss also
          mindestens so viel erhalten: Q<sub>ab</sub>/T<sub>k</sub> ≥ Q<sub>zu</sub>/T<sub>h</sub>. Die
          abgegebene Wärme ist der billigste Weg, die Entropie fortzuschaffen, und sie ist
          unvermeidlich. In η = 1 − Q<sub>ab</sub>/Q<sub>zu</sub> eingesetzt, ist das wieder Carnots
          Grenze. Die ganze zweite Hälfte von Einheit 3 ist eine Zeile Buchführung.
        </p>
        <p>
          Im T-S-Diagramm ist Wärme eine Fläche: Q = T·ΔS unter jedem Wegstück. Der Carnot-Prozess
          ist ein Rechteck; seine Fläche ist die Arbeit.
        </p>

        <h2>Was erzeugte Entropie kostet</h2>
        <p>
          Wann immer Entropie erzeugt wird, ist Arbeit, die man hätte gewinnen können, für immer
          verloren. Hat die Umgebung die Temperatur T₀, beträgt der Verlust
        </p>
        <div className="formula">
          W_verloren = T₀ · S_erzeugt
        </div>
        <p>
          Im Beispiel oben, mit dem kalten Körper von 250&nbsp;K als Umgebung, bedeuten 1,5&nbsp;J/K einen
          Verlust von 375&nbsp;J: genau die Arbeit, die eine Carnot-Maschine aus jenen 1.000&nbsp;J geliefert
          hätte (1 − 250/400 = 37,5&nbsp;%). Wärme einfach über einen Temperaturunterschied fließen zu
          lassen heißt, einen Wasserfall zu verschwenden. Das ist das eigentliche Argument dagegen,
          ein Haus zu heizen, indem man Gas bei 1.500&nbsp;°C verbrennt, um Wasser von 50&nbsp;°C zu machen,
          und für Wärmepumpen und Kraft-Wärme-Kopplung. Das Labor vergleicht die beiden Wege für ein
          Paar Blöcke.
        </p>

        <h2>Beide Bilder stimmen überein</h2>
        <p>
          Clausius’ Entropie aus der Wärme und Boltzmanns Entropie aus dem Zählen sind dieselbe
          Größe. Die freie Ausdehnung der letzten Lektion, n·R·ln 2 aus dem Zählen, kommt genauso aus
          Q/T entlang einer reversiblen isothermen Ausdehnung zwischen denselben beiden Zuständen
          heraus: Dort nimmt das Gas Q = n·R·T·ln 2 auf. Wärme erhöht die Entropie, weil sie den
          Teilchen mehr Energie zum Verteilen gibt und damit mehr Möglichkeiten, sie zu verteilen;
          bei tiefer Temperatur, wo wenige Möglichkeiten offenstehen, fügt dieselbe Wärme
          verhältnismäßig mehr hinzu.
        </p>
      </>
    ),
    lab: {
      title: "Die Entropiebilanz",
      intro: (
        <>
          <p>
            Ein heißer Block (Wärmekapazität 1.000&nbsp;J/K) wird mit einem kalten Block oder mit der
            Umgebung auf eine gemeinsame Temperatur gebracht. Entweder berühren sich die beiden
            einfach, oder eine ideale Maschine sitzt dazwischen und entnimmt dem Strom Arbeit. Die
            Balken zeigen die Entropieänderung jeder Seite und die Summe.
          </p>
          <ul>
            <li>Direkter Kontakt, 400&nbsp;K und 250&nbsp;K, gleiche Blöcke. Welcher Balken ist länger, der Verlust des heißen Blocks oder der Gewinn des kalten? Ist die Summe unterwegs jemals negativ?</li>
            <li>Schalte auf die ideale Maschine. Wie groß ist die Summe jetzt? Warum ist die Endtemperatur niedriger als bei direktem Kontakt?</li>
            <li>Vergleiche die Arbeit, die die Maschine liefert, mit der Anzeige „verlorene Arbeit“ des direkten Wegs. Mit der Umgebung als kalter Seite stimmen beide genau überein, mit zwei Blöcken nur ungefähr, weil sich der kalte Block unterwegs erwärmt.</li>
            <li>Mach die Anfangstemperaturen fast gleich. Was geschieht mit der erzeugten Entropie?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Um wie viel steigt die Entropie von 1\u00a0kg Eis, wenn es bei 273\u00a0K schmilzt? (Schmelzwärme 334\u00a0kJ/kg; Antwort in J/K.)",
        answer: 1223,
        unit: "J/K",
        tolerancePct: 1,
        hint: "ΔS = Q / T.",
        explain: "334.000\u00a0J / 273\u00a0K ≈ 1.223\u00a0J/K.",
      },
      {
        prompt: "600\u00a0J Wärme fließen von einem großen Körper mit 300\u00a0K zu einem großen Körper mit 200\u00a0K. Wie viel Entropie wird erzeugt, in J/K?",
        answer: 1,
        unit: "J/K",
        hint: "−600/300 + 600/200.",
        explain: "−2\u00a0J/K + 3\u00a0J/K = +1\u00a0J/K.",
      },
      {
        prompt: "Ein Vorgang erzeugt 2\u00a0J/K Entropie in einer Umgebung von 300\u00a0K. Wie viel Arbeit, die man hätte gewinnen können, geht verloren, in J?",
        answer: 600,
        unit: "J",
        hint: "W_verloren = T₀ · S_erzeugt.",
        explain: "300\u00a0K · 2\u00a0J/K = 600\u00a0J.",
      },
    ],
    quiz: [
      {
        q: "Ein Körper nimmt bei konstant 250\u00a0K die Wärme 500\u00a0J auf. Um wie viel ändert sich seine Entropie?",
        choices: ["+0,5\u00a0J/K", "+2\u00a0J/K", "−2\u00a0J/K", "+125.000\u00a0J/K"],
        answer: 1,
        explain: "ΔS = Q/T = 500\u00a0J / 250\u00a0K = 2\u00a0J/K.",
      },
      {
        q: "Wärme fließt von einem heißen zu einem kalten Körper. Was geschieht mit den Entropien?",
        choices: [
          "Beide steigen",
          "Die des heißen Körpers sinkt, die des kalten steigt um denselben Betrag",
          "Beide bleiben gleich, weil die Energie erhalten bleibt",
          "Die des heißen Körpers sinkt, die des kalten steigt stärker",
        ],
        answer: 3,
        explain: "Dieselbe Wärme, geteilt durch die niedrigere Temperatur, ergibt die größere Entropieänderung; die Summe ist also positiv.",
      },
      {
        q: "Wasser, das in einem Teich gefriert, verliert Entropie. Warum verletzt das den zweiten Hauptsatz nicht?",
        choices: [
          "Die abgegebene Wärme erhöht die Entropie der kälteren Luft stärker",
          "Der zweite Hauptsatz gilt nicht für Wasser",
          "Eis hat mehr Entropie als flüssiges Wasser",
          "Gefrieren ist bei jeder Temperatur ein reversibler Vorgang, die Entropie zählt also nicht",
        ],
        answer: 0,
        explain: "Der Satz betrifft die Summe. Die Umwandlungswärme geht an eine Umgebung unter 0\u00a0°C, wo sie mehr Entropie hinzufügt, als das Wasser verloren hat.",
      },
      {
        q: "Warum muss jede Wärmekraftmaschine Wärme an ein kaltes Reservoir abgeben?",
        choices: [
          "Wegen der Reibung in ihren Lagern",
          "Weil Brennstoffe immer unvollständig verbrennen",
          "Weil die mit der Wärme aufgenommene Entropie irgendwohin weitergereicht werden muss",
          "Weil sonst die Energie über einen vollständigen Umlauf der Maschine nicht erhalten bliebe",
        ],
        answer: 2,
        explain: "Arbeit trägt keine Entropie. Die Entropie Q_zu/T_h muss mit Wärme auf der kalten Seite hinaus, mindestens Q_ab = T_k · Q_zu/T_h.",
      },
      {
        q: "Was stellt in einem Temperatur-Entropie-Diagramm die von einem Kreisprozess umschlossene Fläche dar?",
        choices: [
          "Die pro Umlauf erzeugte Entropie",
          "Die Nettoarbeit des Kreisprozesses",
          "Den Wirkungsgrad",
          "Den Temperaturunterschied der Reservoire",
        ],
        answer: 1,
        explain: "Wärme ist T·ΔS, die Fläche unter einem Weg; zugeführte minus abgegebene Wärme, die umschlossene Fläche, ist die Arbeit.",
      },
    ],
  },

  /* ================================================================ */
  "free-energy": {
    Theory: () => (
      <>
        <h2>Eine Frage, die die Energie nicht beantworten kann</h2>
        <p>
          Welche Vorgänge laufen von selbst ab? „Die, die Energie freisetzen“ ist eine verlockende
          Antwort und eine falsche. Eis schmilzt auf dem Tisch und nimmt dabei Wärme auf. Salz, das
          sich in Wasser löst, kann das Glas kälter machen. Der zweite Hauptsatz gibt das wahre
          Kriterium: Die Gesamtentropie muss steigen. Aber zur Summe gehört die Umgebung, und niemand
          will über das ganze Labor Buch führen. Die freie Enthalpie ist das Hilfsmittel, das die ganze
          Rechnung ins System selbst verlegt.
        </p>

        <h2>Enthalpie</h2>
        <p>
          Die meisten Vorgänge auf dem Labortisch oder in einer lebenden Zelle laufen bei konstantem
          Druck ab, offen zur Atmosphäre. Die unter diesen Bedingungen aufgenommene Wärme ist die
          Änderung der <strong>Enthalpie</strong>, H = U + p·V. ΔH ist negativ bei einem exothermen
          Vorgang (Wärme wird abgegeben) und positiv bei einem endothermen. Die Umwandlungswärmen aus
          Einheit 0 sind Enthalpieänderungen; Catalyst benutzt ΔH für die Wärme von Reaktionen.
        </p>

        <h2>Gibbs’ Kombination</h2>
        <p>
          Ein Vorgang laufe bei konstanter Temperatur T und konstantem Druck ab, mit ΔH und ΔS für
          das System. Die Umgebung erhält die Wärme −ΔH, ihre Entropie ändert sich also um −ΔH/T. Der
          zweite Hauptsatz verlangt
        </p>
        <div className="formula">
          ΔS_gesamt = ΔS − ΔH / T ≥ 0
        </div>
        <p>Mit −T multipliziert lautet die Bedingung</p>
        <div className="formula">
          ΔG = ΔH − T · ΔS ≤ 0
          <span className="note">G = H − T·S ist die freie Enthalpie (Gibbs-Energie); alles auf der rechten Seite bezieht sich allein auf das System</span>
        </div>
        <p>
          Josiah Willard Gibbs veröffentlichte das in den 1870er-Jahren. <strong>Ein Vorgang bei
          konstanter Temperatur und konstantem Druck läuft genau dann von selbst ab, wenn ΔG negativ
          ist.</strong> Bei ΔG = 0 halten sich die beiden Richtungen die Waage: Gleichgewicht. Und ΔG
          hat eine zweite Bedeutung: −ΔG ist die größte Menge nutzbarer Arbeit (elektrischer Arbeit
          zum Beispiel), die der Vorgang liefern kann. Das zapft eine Batterie oder eine
          Brennstoffzelle an.
        </p>

        <h2>Das Tauziehen</h2>
        <p>
          Zwei Bestrebungen ringen miteinander: die Enthalpie zu senken (Wärme abzugeben, was die
          Entropie der Umgebung erhöht) und die eigene Entropie des Systems zu erhöhen. Die
          Temperatur legt den Wechselkurs zwischen ihnen fest.
        </p>
        <table>
          <thead>
            <tr><th>ΔH</th><th>ΔS</th><th>Läuft von selbst …</th><th>Beispiel</th></tr>
          </thead>
          <tbody>
            <tr><td>−</td><td>+</td><td>bei jeder Temperatur</td><td>Holz verbrennen</td></tr>
            <tr><td>+</td><td>−</td><td>bei keiner Temperatur</td><td>Ozon aus Sauerstoff bilden</td></tr>
            <tr><td>+</td><td>+</td><td>oberhalb von T = ΔH/ΔS</td><td>Schmelzen, Sieden, Kalkstein brennen</td></tr>
            <tr><td>−</td><td>−</td><td>unterhalb von T = ΔH/ΔS</td><td>Gefrieren, Ammoniak bilden</td></tr>
          </tbody>
        </table>
        <p>
          Eis schmelzen: ΔH = +6,01&nbsp;kJ/mol, ΔS = +22,0&nbsp;J/(mol·K). Die beiden halten sich bei
          6.010/22,0 = 273&nbsp;K die Waage. Darüber gewinnt der Entropieterm, und Eis schmilzt; darunter
          gewinnt der Enthalpieterm, und Wasser gefriert. Der Schmelzpunkt ist nichts anderes als die
          Temperatur, bei der ΔG das Vorzeichen wechselt. Für siedendes Wasser: 40.700/109 = 373&nbsp;K.
          Phasenübergänge sind das sichtbar gemachte Tauziehen.
        </p>

        <h2>Was ΔG nicht sagt</h2>
        <ul>
          <li>
            <strong>Nichts über die Geschwindigkeit.</strong> Ein Gemisch aus Wasserstoff und
            Sauerstoff hat ein gewaltig negatives ΔG für die Bildung von Wasser und kann jahrelang
            unverändert stehen, bis ein Funke kommt. Diamant ist bei Raumbedingungen gegenüber
            Graphit instabil. Geschwindigkeiten sind ein eigenes Thema (Aktivierungsenergie,
            Katalysatoren).
          </li>
          <li>
            <strong>„Von selbst“ heißt nicht „vollständig“.</strong> Während eine Reaktion abläuft,
            ändern sich die Konzentrationen und damit ΔG, bis es im Gleichgewicht null erreicht, mit
            etwas von allem. Die Zahlen im Labor sind Standardwerte, für alle Stoffe bei
            Standarddruck.
          </li>
          <li>
            <strong>ΔH und ΔS gelten hier als konstant.</strong> Über einige hundert Kelvin ist das
            eine brauchbare Näherung, über Tausende nicht.
          </li>
        </ul>
      </>
    ),
    lab: {
      title: "Energie gegen Entropie",
      intro: (
        <>
          <p>
            ΔG = ΔH − T·ΔS ist über der Temperatur eine Gerade: Sie beginnt bei ΔH, und ihre Steigung
            ist −ΔS. Unterhalb der Nulllinie läuft der Vorgang von selbst ab. Die Beispiele nutzen
            gerundete Standardwerte und behandeln ΔH und ΔS als temperaturunabhängig.
          </p>
          <ul>
            <li>„Eis schmilzt“: Bei welcher Temperatur schneidet die Gerade die Nulllinie? Mach dasselbe für siedendes Wasser.</li>
            <li>„Ammoniak entsteht“ gibt Wärme ab. Warum läuft es bei hoher Temperatur nicht mehr von selbst? Wo liegt die Grenze?</li>
            <li>„Kalkstein zerfällt“ ist der erste Schritt der Zementherstellung. Wie heiß muss der Ofen mindestens sein?</li>
            <li>Stell ΔH positiv und ΔS negativ ein. Gibt es eine Temperatur, die hilft? Sieh auf die letzte Anzeige.</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Für einen Vorgang gilt ΔH = +44\u00a0kJ/mol und ΔS = +118\u00a0J/(mol·K). Wie groß ist ΔG bei 298\u00a0K, in kJ/mol?",
        answer: 8.8,
        unit: "kJ/mol",
        tolerancePct: 2,
        hint: "ΔS in kJ umrechnen: 0,118\u00a0kJ/(mol·K). ΔG = ΔH − T·ΔS.",
        explain: "44 − 298 · 0,118 = 44 − 35,2 = +8,8\u00a0kJ/mol: Bei Standardbedingungen läuft er nicht von selbst ab.",
      },
      {
        prompt: "Eine Reaktion hat ΔH = +178\u00a0kJ/mol und ΔS = +161\u00a0J/(mol·K). Oberhalb welcher Temperatur (in K) läuft sie von selbst ab?",
        answer: 1106,
        unit: "K",
        tolerancePct: 1,
        hint: "ΔG = 0 bei T = ΔH / ΔS, beide in derselben Energieeinheit.",
        explain: "178.000 / 161 ≈ 1.106\u00a0K, etwa 830\u00a0°C.",
      },
      {
        prompt: "Bildung von Ammoniak: ΔH = −92\u00a0kJ/mol, ΔS = −199\u00a0J/(mol·K). Wie groß ist ΔG bei 298\u00a0K, in kJ/mol?",
        answer: -32.7,
        unit: "kJ/mol",
        tolerancePct: 2,
        hint: "−92 − 298 · (−0,199).",
        explain: "−92 + 59,3 = −32,7\u00a0kJ/mol: Sie läuft bei Raumtemperatur von selbst ab (ohne Katalysator allerdings viel zu langsam).",
      },
    ],
    quiz: [
      {
        q: "Bei konstanter Temperatur und konstantem Druck läuft ein Vorgang von selbst ab, wenn …",
        choices: ["ΔH negativ ist", "ΔS des Systems positiv ist", "ΔG positiv ist", "ΔG negativ ist"],
        answer: 3,
        explain: "ΔG < 0 ist der zweite Hauptsatz (die Gesamtentropie steigt), geschrieben mit Größen des Systems allein.",
      },
      {
        q: "Ein Vorgang ist endotherm (ΔH > 0) und erhöht die Entropie des Systems (ΔS > 0). Wann läuft er von selbst ab?",
        choices: [
          "Nur bei genügend hoher Temperatur",
          "Nur bei ausreichend tiefer Temperatur",
          "Bei jeder Temperatur",
          "Bei keiner Temperatur",
        ],
        answer: 0,
        explain: "Der Term −T·ΔS wächst mit der Temperatur und überwiegt oberhalb von T = ΔH/ΔS das positive ΔH. Schmelzen und Sieden sind von dieser Art.",
      },
      {
        q: "Was ist am Schmelzpunkt von Eis aus Sicht der freien Enthalpie besonders?",
        choices: [
          "ΔH des Schmelzens ist dort null",
          "ΔG des Schmelzens ist dort null: Eis und Wasser sind im Gleichgewicht",
          "Die Entropie des Eises und die des Wassers sind dort genau gleich groß",
          "ΔG hat dort seinen größten Wert",
        ],
        answer: 1,
        explain: "Bei 273\u00a0K gilt ΔH = T·ΔS. Darüber hat das Schmelzen ΔG < 0, darunter das Gefrieren.",
      },
      {
        q: "Wasserstoff und Sauerstoff lassen sich bei Raumtemperatur mischen, ohne zu reagieren, obwohl ΔG für die Bildung von Wasser stark negativ ist. Warum?",
        choices: [
          "Weil ΔG nur oberhalb von 100\u00a0°C gilt",
          "Weil das Gemisch bei Raumtemperatur schon im Gleichgewicht ist",
          "Weil ΔG sagt, ob ein Vorgang ablaufen kann, nicht wie schnell",
          "Weil die Reaktion endotherm ist",
        ],
        answer: 2,
        explain: "Die Reaktion braucht Aktivierungsenergie zum Start. Die Thermodynamik gibt die Richtung, die Kinetik die Geschwindigkeit.",
      },
      {
        q: "Woher kommt der Term ΔH/T in der Herleitung von ΔG?",
        choices: [
          "Von der Arbeit der Atmosphäre",
          "Von der Bewegungsenergie der Moleküle",
          "Von der Wärmekapazität des Systems",
          "Von der Entropieänderung der Umgebung, die die Wärme −ΔH erhält",
        ],
        answer: 3,
        explain: "Die Umgebung gewinnt die Entropie −ΔH/T. Addiert man ΔS des Systems und verlangt eine positive Summe, folgt ΔG ≤ 0.",
      },
    ],
  },
};

import type { LessonContentDe } from "../localize";

export const unit0De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "bits-and-numbers": {
    Theory: () => (
      <>
        <h2>Zwei Zeichen genügen</h2>
        <p>
          Ein <strong>Bit</strong> ist die kleinste Einheit der Information: eine Entscheidung zwischen
          zwei Möglichkeiten, geschrieben 0 oder 1. Wie eine Maschine ein Bit festhält (als Spannung,
          als magnetisierte Stelle, als Vertiefung in einer Scheibe), ist eine Frage der Elektronik.
          Dieser Kurs nimmt das Bit als gegeben und fragt, was sich daraus bauen lässt. Die Antwort:
          alles, was ein Computer tut.
        </p>
        <p>
          Ein Bit unterscheidet zwei Dinge. Zwei Bits unterscheiden vier (00, 01, 10, 11), drei Bits
          acht. Jedes weitere Bit verdoppelt die Anzahl:
        </p>
        <div className="formula">
          n Bits können 2ⁿ verschiedene Dinge unterscheiden
          <span className="note">8 Bits: 256 · 16 Bits: 65.536 · 32 Bits: rund 4,3 Milliarden</span>
        </div>
        <p>
          Eine Gruppe von acht Bits ist ein <strong>Byte</strong>. Bits tragen von sich aus keine
          Bedeutung. Dasselbe Byte kann eine Zahl sein, ein Buchstabe oder ein Teil einer Farbe; was es
          <em> ist</em>, hängt allein davon ab, wie das lesende Programm es vereinbarungsgemäß deutet.
        </p>

        <h2>Stellenwerte zur Basis zwei</h2>
        <p>
          In der Dezimalzahl 407 stehen die Ziffern für 4 Hunderter, 0 Zehner und 7 Einer: Jede Stelle
          ist zehnmal so viel wert wie die rechts daneben. Das <strong>Binärsystem</strong> (Dualsystem)
          funktioniert genauso, nur ist jede Stelle <em>doppelt</em> so viel wert wie ihre rechte
          Nachbarin:
        </p>
        <table>
          <thead>
            <tr><th>Stellenwert</th><th>128</th><th>64</th><th>32</th><th>16</th><th>8</th><th>4</th><th>2</th><th>1</th></tr>
          </thead>
          <tbody>
            <tr><td>Bits</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td><td>1</td><td>1</td><td>0</td></tr>
          </tbody>
        </table>
        <p>
          Zähle die Stellenwerte unter den Einsen zusammen: 128 + 32 + 16 + 4 + 2 = 182. So gelesen,
          als <strong>vorzeichenlose</strong> Zahl, reicht ein Byte von 0000 0000 = 0 bis
          1111 1111 = 255. In der Gegenrichtung ziehst du immer wieder den größten Stellenwert ab, der
          noch hineinpasst.
        </p>

        <h2>Hexadezimal: Binär für Menschen</h2>
        <p>
          Lange Bitfolgen liest niemand gern, deshalb fasst man sie zu Vierergruppen zusammen. Vier
          Bits haben 16 mögliche Muster, und das <strong>Hexadezimalsystem</strong> gibt jedem Muster
          eine Ziffer: 0 bis 9, dann A bis F für zehn bis fünfzehn. Ein Byte sind genau zwei
          Hex-Ziffern: 1011 0110 ist B6, und 1111 1111 ist FF. Hex ist keine andere Art von Zahl, nur
          eine kürzere Schreibweise für dieselben Bits. Du triffst es in Farbangaben (#FF8800),
          Speicheradressen und Fehlermeldungen.
        </p>

        <h2>Negative Zahlen: das Zweierkomplement</h2>
        <p>
          Um negative ganze Zahlen zu speichern, verwendet fast jeder Computer das
          <strong> Zweierkomplement</strong>. Die Idee ist klein: Das oberste Bit behält seinen Betrag,
          zählt aber <em>negativ</em>. In einem Byte ist die oberste Stelle −128 wert statt +128, und
          der Bereich reicht von −128 bis 127.
        </p>
        <ul>
          <li>0111 1111 = 127, der größte Wert;</li>
          <li>1000 0000 = −128, der kleinste;</li>
          <li>1111 1111 = −128 + 127 = −1.</li>
        </ul>
        <p>
          Um das Vorzeichen einer Zahl umzukehren, kippst du jedes Bit und addierst 1: 5 ist
          0000 0101, gekippt 1111 1010, plus eins 1111 1011 = −5. Der große Vorteil: Die Addition
          braucht keine Sonderfälle. Die Schaltung, die vorzeichenlose Zahlen addiert, liefert auch
          für vorzeichenbehaftete das richtige Ergebnis, und deshalb hat sich das Verfahren
          durchgesetzt.
        </p>

        <h2>Wenn das Ergebnis nicht hineinpasst</h2>
        <p>
          Ein Register hat eine feste Anzahl Bits, und beim Rechnen können mehr entstehen. Addiere 200
          und 100 in einem Byte, und das wahre Ergebnis 300 braucht neun Bits. Das neunte Bit, der
          <strong> Übertrag</strong>, fällt am Ende heraus, und im Byte steht 44. Liest man die Bytes
          mit Vorzeichen, kann etwas anderes schiefgehen: 100 + 50 ergibt das Bitmuster von 150, und
          das bedeutet als vorzeichenbehaftetes Byte −106. Zwei positive Zahlen haben eine negative
          ergeben. Das ist ein <strong>Überlauf</strong>.
        </p>
        <div className="callout warn">
          <span className="co-title">Überläufe haben Folgen</span>
          <p>
            Die Maschine beschwert sich nicht; sie rechnet mit dem falschen Wert weiter. 1996 ging die
            erste Ariane-5-Rakete rund vierzig Sekunden nach dem Start verloren, weil eine
            64-Bit-Zahl in eine vorzeichenbehaftete 16-Bit-Zahl umgewandelt wurde, in die sie nicht
            passte. Sorgfältige Programme prüfen den Bereich, bevor sie umwandeln.
          </p>
        </div>

        <h2>Ein Wort zu Kommazahlen</h2>
        <p>
          Zahlen mit Nachkommastellen werden meist als <strong>Gleitkommazahl</strong> gespeichert: ein
          Vorzeichen, eine feste Anzahl gültiger Binärziffern und eine Zweierpotenz, wie die
          wissenschaftliche Schreibweise zur Basis zwei. So wie ein Drittel keine endliche
          Dezimaldarstellung hat (0,333…), hat ein Zehntel keine endliche <em>binäre</em>. Also wird
          0,1 als der nächstliegende darstellbare Wert gespeichert, und es entstehen winzige Fehler:
          In den meisten Sprachen ergibt 0,1 + 0,2 den Wert 0,30000000000000004. Das ist kein
          Programmfehler, sondern eine Folge des Formats. Wo es auf Genauigkeit ankommt, etwa bei
          Geld, rechnen Programme in ganzen Cent.
        </p>
      </>
    ),
    lab: {
      title: "Ein Byte, vier Lesarten",
      intro: (
        <>
          <p>
            Zwei Bytes, A und B. Klicke oder tippe ein Bit an, um es zu kippen, oder nimm die Regler.
            Jede Zeile zeigt dieselben acht Bits als vorzeichenlose Zahl, als Zahl im Zweierkomplement
            und als zwei Hex-Ziffern. Unter dem Strich werden die beiden Bytes spaltenweise addiert;
            jeder Übertrag steht über der Spalte, in die er übertragen wird.
          </p>
          <p>
            Mit der Tastatur: Setz den Fokus auf das Bild, dann bewegen die Pfeiltasten einen weißen
            Rahmen von Bit zu Bit und zwischen A und B, Leertaste oder Enter kippt das eingerahmte
            Bit, und 0 und 1 setzen es.
          </p>
          <ul>
            <li>Stelle A auf 1111 1111. Was ist das vorzeichenlos, was mit Vorzeichen? Addiere B = 1 und erkläre das Ergebnis in beiden Lesarten.</li>
            <li>Finde zwei positive Zahlen mit Vorzeichen, deren Summe negativ herauskommt. Welches ist das kleinste solche Paar?</li>
            <li>Addiere 200 und 100. Welche Warnung erscheint, und wie groß ist die wahre Summe minus der Anzeige im Byte?</li>
            <li>Stelle A = 65 ein. Welches Zeichen ist das? Was ändert sich an den Bits beim Schritt von A zu a (97)?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wie viele verschiedene Werte können 10 Bits unterscheiden?",
        choices: ["20", "1.024", "100", "512"],
        answer: 1,
        explain: "Jedes Bit verdoppelt die Anzahl: 2¹⁰ = 1.024.",
      },
      {
        q: "Welche Dezimalzahl ist die Hexadezimalzahl 3C?",
        choices: ["312", "36", "42", "60"],
        answer: 3,
        explain: "3 × 16 + 12 = 60. C steht für zwölf.",
      },
      {
        q: "Das Byte 1111 1111 wird als Zahl im Zweierkomplement gelesen. Welchen Wert hat es?",
        choices: ["−1", "255", "−127", "−255"],
        answer: 0,
        explain: "Das oberste Bit zählt −128, die übrigen sieben ergeben zusammen 127, also ist der Wert −1. Vorzeichenlos gelesen bedeuten dieselben Bits 255.",
      },
      {
        q: "In einem Byte wird 100 + 50 gerechnet und das Ergebnis als Zahl mit Vorzeichen gelesen. Was passiert?",
        choices: [
          "Im Byte steht 150, denn 150 ist kleiner als 255",
          "Der Computer hält mit einer Fehlermeldung an",
          "Das Ergebnis liest sich als −106: Die Summe hat den Vorzeichenbereich überschritten",
          "Ein Übertrag verlässt das Byte nach links, und das Ergebnis liest sich stattdessen als 22",
        ],
        answer: 2,
        explain: "Das Bitmuster ist das von 150, aber ein Byte mit Vorzeichen reicht nur bis 127; das oberste Bit ist gesetzt, also liest man 150 − 256 = −106. Es verlässt kein Übertrag das Byte, und von selbst hält nichts an.",
      },
      {
        q: "Warum ergibt 0,1 + 0,2 in den meisten Programmiersprachen nicht genau 0,3?",
        choices: [
          "Weil Prozessoren jede Addition runden, um Zeit zu sparen",
          "Weil 0,1 und 0,2 keine endliche Binärdarstellung haben und nur genähert gespeichert werden",
          "Weil Gleitkommazahlen nur ganze und halbe Zahlen aufnehmen können",
          "Weil das Ergebnis die größte darstellbare Zahl des Formats überschreitet und abgeschnitten wird",
        ],
        answer: 1,
        explain: "Ein Zehntel ist binär, was ein Drittel dezimal ist: Es hört nie auf. Gespeichert werden die nächstliegenden darstellbaren Werte, und die kleinen Fehler zeigen sich in der Summe.",
      },
    ],
    problems: [
      {
        prompt: "Welche vorzeichenlose Dezimalzahl ist die Binärzahl 1011 0110?",
        answer: 182,
        unit: "",
        tolerancePct: 0.1,
        hint: "Die Stellenwerte sind 128, 64, 32, 16, 8, 4, 2, 1. Addiere die, unter denen eine 1 steht.",
        explain: "128 + 32 + 16 + 4 + 2 = 182.",
      },
      {
        prompt: "Wie viele verschiedene Werte kann eine 12-Bit-Zahl annehmen?",
        answer: 4096,
        unit: "Werte",
        tolerancePct: 0.1,
        hint: "Jedes Bit verdoppelt die Anzahl: 2 hoch 12.",
        explain: "2¹² = 4.096; eine vorzeichenlose 12-Bit-Zahl reicht also von 0 bis 4.095.",
      },
      {
        prompt: "Welche Dezimalzahl ist die Hexadezimalzahl A7?",
        answer: 167,
        unit: "",
        tolerancePct: 0.1,
        hint: "A ist zehn. Die linke Ziffer zählt Sechzehner.",
        explain: "10 × 16 + 7 = 167.",
      },
      {
        prompt: "Das Byte 1111 0110 wird im Zweierkomplement gelesen. Welchen Wert hat es?",
        answer: -10,
        unit: "",
        tolerancePct: 0.1,
        hint: "Lies es zuerst vorzeichenlos und zieh dann 256 ab, weil das oberste Bit gesetzt ist.",
        explain: "Vorzeichenlos sind es 246; 246 − 256 = −10. Probe: Kippe die Bits von 0000 1010 (zehn) zu 1111 0101 und addiere eins: 1111 0110.",
      },
      {
        prompt: "In einem vorzeichenlosen Byte steht 200. Du addierst 100. Was steht danach im Byte?",
        answer: 44,
        unit: "",
        tolerancePct: 0.1,
        hint: "Die wahre Summe braucht neun Bits. Das neunte Bit ist 256 wert und geht verloren.",
        explain: "200 + 100 = 300, und 300 − 256 = 44. Das verlorene Bit ist der Übertrag.",
      },
    ],
  },

  /* ================================================================ */
  "text-and-pictures": {
    Theory: () => (
      <>
        <h2>Eine Tabelle, auf die sich alle einigen</h2>
        <p>
          Um Text zu speichern, musste man sich nur einigen, welche Zahl für welches Zeichen steht. Die
          Vereinbarung, die sich hielt, war <strong>ASCII</strong>, 1963 in den USA erstmals
          veröffentlicht; die Kleinbuchstaben kamen mit der Überarbeitung von 1967 hinzu.
          ASCII verwendet sieben Bits und hat daher 128 Einträge: die Großbuchstaben von 65 (A) bis
          90 (Z), die Kleinbuchstaben von 97 bis 122, die Ziffern 0 bis 9 auf 48 bis 57, Satzzeichen
          und 33 Steuerzeichen wie &bdquo;neue Zeile&ldquo;.
        </p>
        <p>
          Zwei Dinge fallen an der Tabelle auf. Die Ziffer &bdquo;7&ldquo; wird als Zahl 55
          gespeichert, nicht als 7: Ein Zeichen, das wie eine Zahl aussieht, bleibt ein Zeichen. Und
          ein Großbuchstabe und sein Kleinbuchstabe unterscheiden sich um genau 32, ein einziges Bit.
        </p>

        <h2>Unicode: eine Nummer für jedes Zeichen</h2>
        <p>
          ASCII kennt kein ä, kein é, kein Griechisch und kein Chinesisch. Jahrzehntelang benutzte jede
          Region ihre eigene Erweiterung der Tabelle, und ein Text, der mit der einen geschrieben war,
          erschien mit einer anderen als Zeichensalat. <strong>Unicode</strong> hat das beendet: Jedes
          Zeichen jedes Schriftsystems bekommt eine Nummer, seinen <strong>Codepunkt</strong>,
          geschrieben etwa U+00E4 für ä. Platz ist für mehr als eine Million Codepunkte; weit über
          hunderttausend sind vergeben, Emojis eingeschlossen.
        </p>
        <p>
          Ein Codepunkt ist nur eine Zahl. Wie diese Zahl in Bytes abgelegt wird, ist eine zweite
          Entscheidung, die <strong>Kodierung</strong>. Die Kodierung des Webs ist
          <strong> UTF-8</strong>, und sie hat eine geschickte Eigenschaft: Sie braucht für
          verschiedene Zeichen verschieden viele Bytes.
        </p>
        <table>
          <thead>
            <tr><th>Codepunkte</th><th>Bytes</th><th>Beispiele</th></tr>
          </thead>
          <tbody>
            <tr><td>U+0000 bis U+007F</td><td>1</td><td>A, z, 7, ? (genau die ASCII-Tabelle)</td></tr>
            <tr><td>U+0080 bis U+07FF</td><td>2</td><td>ä, ö, ü, ß, é, Griechisch, Kyrillisch</td></tr>
            <tr><td>U+0800 bis U+FFFF</td><td>3</td><td>€, die meisten chinesischen und japanischen Zeichen</td></tr>
            <tr><td>ab U+10000</td><td>4</td><td>Emojis wie 😀, seltene Schriften</td></tr>
          </tbody>
        </table>
        <p>
          Ein ASCII-Text ist damit Byte für Byte schon gültiges UTF-8, und englischer Text braucht
          nicht mehr Platz als zuvor. Der Preis: Die Anzahl der Bytes und die Anzahl der Zeichen sind
          nicht mehr dasselbe. &bdquo;Grüße&ldquo; hat fünf Zeichen und sieben Bytes.
        </p>

        <h2>Bilder: ein Raster aus Zahlen</h2>
        <p>
          Ein digitales Bild ist ein Raster aus <strong>Pixeln</strong>, und jedes Pixel ist eine Zahl,
          die sagt, welche Farbe zu zeigen ist. Die Anzahl der Bits pro Pixel, die
          <strong> Farbtiefe</strong>, entscheidet, wie viele Farben möglich sind: 1 Bit ergibt Schwarz
          oder Weiß, 8 Bits ergeben 256 Abstufungen, und die üblichen 24 Bits, je ein Byte für Rot,
          Grün und Blau, ergeben rund 16,7 Millionen Farben.
        </p>
        <div className="formula">
          Rohgröße in Bits = Breite × Höhe × Bits pro Pixel
          <span className="note">geteilt durch 8 ergibt Bytes</span>
        </div>
        <p>
          Ein Full-HD-Bildschirm mit 1920 × 1080 Pixeln bei 24 Bits enthält 1920 × 1080 × 3 =
          6.220.800 Bytes, rund 6 Megabyte, für ein einziges unkomprimiertes Bild. Deshalb ist fast
          jedes Bild, das dir begegnet, komprimiert; darum geht es in der nächsten Lektion.
        </p>

        <h2>Ton, in einem Absatz</h2>
        <p>
          Schall ist ein Druck, der sich stetig mit der Zeit ändert. Um ihn zu speichern, misst ein
          Wandler den Druck viele Male pro Sekunde und schreibt jeden Messwert als Zahl auf; das ist
          die <strong>Abtastung</strong>. Eine Musik-CD nimmt 44.100 Abtastwerte pro Sekunde, jeder
          16 Bits, für zwei Kanäle: 44.100 × 16 × 2 = 1.411.200 Bits, rund 176 Kilobyte, für jede
          Sekunde Musik.
        </p>

        <div className="callout note">
          <span className="co-title">Kilo heißt tausend, meistens</span>
          <p>
            Ein Kilobyte (kB) sind 1.000 Bytes und ein Megabyte (MB) eine Million, wie bei jeder
            anderen Einheit. Speichergrößen werden aber oft in Zweierpotenzen gezählt: Ein Kibibyte
            (KiB) sind 1.024 Bytes, ein Mebibyte (MiB) 1.048.576. Viele Programme schreiben
            &bdquo;MB&ldquo; und meinen MiB; das erklärt, warum ein neues Laufwerk kleiner wirkt als
            die Zahl auf der Verpackung.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Zeichen und Pixel, nachgezählt",
      intro: (
        <>
          <p>
            In der Textansicht tippst du irgendetwas ein. Jedes Zeichen erscheint mit seinem Codepunkt
            und den Bytes, die ein echter UTF-8-Kodierer dafür erzeugt; die Farbe zeigt, wie viele
            Bytes es gebraucht hat. In der Bildansicht wird eine kleine Szene mit der Auflösung und
            Farbtiefe abgetastet, die du wählst, und die Anzeigen nennen die Größe der Rohdaten.
          </p>
          <ul>
            <li>Tippe deinen Namen. Ist die Anzahl der Bytes gleich der Anzahl der Zeichen? Füge einen Umlaut oder einen Akzent hinzu und prüfe noch einmal.</li>
            <li>Vergleiche A und a, dann 7 und die Zahl sieben. Welche Bytewerte siehst du?</li>
            <li>Wie viele Bytes braucht ein Emoji? Wie viele bräuchte derselbe Text bei festen vier Bytes pro Zeichen?</li>
            <li>Geh im Bild von 16 auf 32 Pixel Kantenlänge. Um welchen Faktor wächst die Größe? Dann von 8 auf 24 Bits pro Pixel.</li>
            <li>Finde die kleinsten Einstellungen, bei denen du die Szene noch erkennst.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wie wird das Zeichen „7“ in ASCII und UTF-8 gespeichert?",
        choices: [
          "Als die Zahl 7, genau wie jede andere Sieben in einer Rechnung",
          "Als das Bitmuster 0111, vier Bits lang",
          "Als die Zahl 55, der Eintrag dieses Zeichens in der Tabelle",
          "Gar nicht; nur Buchstaben haben Codes",
        ],
        answer: 2,
        explain: "Ein Zeichen wird als seine Position in der Tabelle gespeichert. Die Ziffer 7 steht auf Platz 55; die Zahl sieben ist etwas anderes.",
      },
      {
        q: "Was ist der Unterschied zwischen Unicode und UTF-8?",
        choices: [
          "Unicode gibt jedem Zeichen eine Nummer; UTF-8 ist eine Art, diese Nummern als Bytes zu schreiben",
          "Unicode ist für europäische Sprachen da und UTF-8 für asiatische",
          "Es sind zwei Namen für dieselbe Tabelle mit 256 Zeichen",
          "UTF-8 ist der ältere Standard, den Unicode inzwischen abgelöst hat",
        ],
        answer: 0,
        explain: "Unicode ist die Liste der Codepunkte. UTF-8 ist eine Kodierung dafür, mit einem bis vier Bytes pro Zeichen.",
      },
      {
        q: "Wie viele Bytes braucht das Wort „Müll“ in UTF-8?",
        choices: ["4", "8", "16", "5"],
        answer: 3,
        explain: "M, l und l sind ASCII und brauchen je ein Byte; ü liegt außerhalb von ASCII und braucht zwei. 1 + 2 + 1 + 1 = 5.",
      },
      {
        q: "Ein Bild hat 100 × 100 Pixel bei 24 Bits pro Pixel. Wie groß sind die Rohdaten?",
        choices: ["240.000 Bytes", "30.000 Bytes", "10.000 Bytes", "2.400 Bytes"],
        answer: 1,
        explain: "100 × 100 × 24 Bits = 240.000 Bits, das sind 30.000 Bytes. Die erste Antwort vergisst, durch 8 zu teilen.",
      },
      {
        q: "Du verdoppelst Breite und Höhe eines Bildes und behältst die Farbtiefe bei. Die Rohgröße …",
        choices: ["verdoppelt sich", "bleibt gleich", "wird viermal so groß", "wird achtmal so groß"],
        answer: 2,
        explain: "Die Größe geht mit Breite × Höhe. Beides zu verdoppeln vervierfacht die Anzahl der Pixel.",
      },
    ],
    problems: [
      {
        prompt: "Ein Foto hat 4.000 × 3.000 Pixel bei 24 Bits pro Pixel. Wie groß sind die Rohdaten in Megabyte (1 MB = 1.000.000 Bytes)?",
        answer: 36,
        unit: "MB",
        tolerancePct: 1,
        hint: "24 Bits sind 3 Bytes. Multipliziere Breite, Höhe und 3.",
        explain: "4.000 × 3.000 × 3 = 36.000.000 Bytes = 36 MB. Das JPEG einer Kamera von diesem Foto hat meist ein Zehntel davon oder weniger.",
      },
      {
        prompt: "CD-Ton hat 44.100 Abtastwerte pro Sekunde, 16 Bits pro Abtastwert und 2 Kanäle. Wie viele Megabyte hat eine Minute (1 MB = 1.000.000 Bytes)?",
        answer: 10.584,
        unit: "MB",
        tolerancePct: 1,
        hint: "Erst die Bits pro Sekunde, dann durch 8 teilen, dann mal 60.",
        explain: "44.100 × 16 × 2 = 1.411.200 Bits = 176.400 Bytes pro Sekunde; × 60 = 10.584.000 Bytes, rund 10,6 MB.",
      },
      {
        prompt: "Der Text „Fünf €“ (F, ü, n, f, ein Leerzeichen und das Eurozeichen) wird in UTF-8 gespeichert. Wie viele Bytes?",
        answer: 9,
        unit: "Bytes",
        tolerancePct: 0.1,
        hint: "ASCII-Zeichen brauchen 1 Byte, ü braucht 2 und € braucht 3. Das Leerzeichen zählt mit.",
        explain: "F 1 + ü 2 + n 1 + f 1 + Leerzeichen 1 + € 3 = 9 Bytes für 6 Zeichen.",
      },
      {
        prompt: "Ein Icon hat 64 × 64 Pixel mit 8 Bits pro Pixel. Wie viele Kibibyte (1 KiB = 1.024 Bytes) haben die Rohdaten?",
        answer: 4,
        unit: "KiB",
        tolerancePct: 1,
        hint: "8 Bits sind ein Byte, die Größe in Bytes ist also die Anzahl der Pixel.",
        explain: "64 × 64 = 4.096 Bytes = 4 KiB.",
      },
    ],
  },

  /* ================================================================ */
  compression: {
    Theory: () => (
      <>
        <h2>Herausgepresst wird die Redundanz</h2>
        <p>
          Die letzte Lektion gab jedem Zeichen gleich viele Bits, ob es ein häufiges <em>e</em> oder
          ein seltenes <em>q</em> war, und jedem Pixel seine eigene Zahl, selbst in einem Himmel, der
          tausend Pixel lang dasselbe Blau hat. Solche Daten enthalten <strong>Redundanz</strong>:
          Teile, die sich aus dem Rest vorhersagen ließen. <strong>Kompression</strong> schreibt die
          Daten so um, dass die vorhersagbaren Teile weniger Bits kosten. Ein
          <strong> verlustfreies</strong> Verfahren erlaubt es, das Original exakt wiederherzustellen;
          die ZIP-Datei ist das bekannte Beispiel.
        </p>

        <h2>Lauflängenkodierung</h2>
        <p>
          Die einfachste Idee: Statt ein Symbol viele Male zu schreiben, schreib es einmal und dazu,
          wie oft es sich wiederholt. Aus der Pixelzeile
        </p>
        <div className="formula">
          WWWWWWWWWWBBBWWWWWW → 10 W, 3 B, 6 W
          <span className="note">aus 19 Symbolen werden drei Paare</span>
        </div>
        <p>
          Die <strong>Lauflängenkodierung</strong> eignet sich für Zeichnungen, Icons und gescannte
          Seiten mit großen einfarbigen Flächen und wurde in Faxgeräten verwendet. Bei Daten ohne
          lange Läufe geht sie nach hinten los: Aus &bdquo;abc&ldquo; wird &bdquo;1a 1b 1c&ldquo;, und
          das ist länger als vorher.
        </p>

        <h2>Huffman-Kodierung: kurze Codes für häufige Symbole</h2>
        <p>
          Eine andere Quelle von Redundanz: Manche Symbole kommen schlicht häufiger vor als andere.
          Alfred Vail, der Mitarbeiter von Samuel Morse, baute das um 1840 in den Morsecode ein: E ist
          ein einzelner Punkt, und Q ist vier Zeichen lang. 1952 veröffentlichte David Huffman ein
          Verfahren, das er im Jahr zuvor als Student am MIT gefunden hatte. Es liefert für
          beliebige Häufigkeiten den bestmöglichen Code dieser Art:
        </p>
        <ol>
          <li>Zähle, wie oft jedes Symbol vorkommt. Mach aus jedem Symbol einen eigenen kleinen Baum, beschriftet mit seiner Anzahl.</li>
          <li>Nimm die beiden Bäume mit den kleinsten Anzahlen und hänge sie unter einen neuen Knoten, dessen Anzahl ihre Summe ist.</li>
          <li>Wiederhole Schritt 2, bis ein einziger Baum übrig ist.</li>
          <li>Lies den Code jedes Symbols am Weg von der Wurzel ab: 0 für jedes Abbiegen nach links, 1 für jedes nach rechts.</li>
        </ol>
        <p>
          Seltene Symbole werden früh zusammengefasst und landen tief im Baum, mit langen Codes;
          häufige werden spät zusammengefasst und sitzen nah an der Wurzel, mit kurzen Codes. Weil
          Symbole immer nur an den Blättern stehen, ist kein Code der Anfang eines anderen. Ein
          solcher <strong>präfixfreier</strong> Code braucht keine Trennzeichen: Die Bits 0 1 0 1 1
          lassen sich nur auf eine Weise in Codes zerlegen.
        </p>
        <p>
          Für <em>abracadabra</em> mit seinen fünf verschiedenen Buchstaben braucht ein Code fester
          Länge 3 Bits pro Buchstabe und insgesamt 33 Bits. Huffmans Code gibt dem a (fünfmal
          vorhanden) ein einziges Bit und braucht 23 Bits. Der Empfänger muss den Baum natürlich
          kennen; echte Formate speichern ihn oder die Häufigkeiten deshalb vor den Daten.
        </p>

        <h2>Verlustfrei und verlustbehaftet</h2>
        <p>
          Bei Text, Programmen und Kontodaten muss jedes Bit zurückkommen. Bei Fotos, Musik und Video
          nicht: Auge und Ohr bemerken nicht alles. <strong>Verlustbehaftete</strong> Verfahren wie
          JPEG und MP3 werfen Einzelheiten weg, die Menschen kaum wahrnehmen, und komprimieren den
          Rest dann verlustfrei, oft mit einer Huffman-Kodierung als letztem Schritt. Sie erreichen
          ein Zehntel der Größe oder weniger, aber das Weggeworfene ist endgültig weg, und ein JPEG
          immer wieder neu zu speichern macht es jedes Mal schlechter.
        </p>

        <h2>Die Grenze</h2>
        <p>
          Lässt sich alles komprimieren? Nein, und der Grund ist eine Frage des Abzählens. Es gibt 2ⁿ
          verschiedene Dateien aus n Bits, aber weniger als 2ⁿ Dateien, die kürzer sind. Ein
          verlustfreies Verfahren, das jede Datei verkleinert, müsste zwei verschiedene Dateien auf
          dasselbe Ergebnis abbilden und könnte sie danach nicht mehr unterscheiden. Also macht jeder
          verlustfreie Kompressor manche Eingaben größer.
        </p>
        <p>
          1948 zeigte Claude Shannon, wo die Grenze liegt. Er definierte die <strong>Entropie</strong>
          einer Quelle: die mittlere Information pro Symbol in Bits; sie ist klein, wenn wenige
          Symbole überwiegen, und am größten, wenn alle gleich wahrscheinlich sind. Kein verlustfreier
          Code kommt im Mittel mit weniger Bits pro Symbol aus als die Entropie, und Huffmans Code
          liegt nie mehr als ein Bit pro Symbol darüber. Daten, in denen alle Symbole gleich
          wahrscheinlich und unabhängig sind, etwa gute Zufallszahlen oder eine bereits komprimierte
          Datei, enthalten keine Redundanz mehr. Deshalb bringt es nichts, eine ZIP-Datei zu zippen.
        </p>
      </>
    ),
    lab: {
      title: "Ein Huffman-Baum wächst",
      intro: (
        <>
          <p>
            Tippe eine Nachricht. Das Labor zählt ihre Symbole und beginnt mit einem Blatt pro Symbol.
            Jeder Schritt verbindet die beiden leichtesten Bäume, genau wie im Rezept oben. Ist ein
            Baum übrig, erscheinen die Codes unter den Blättern, und die Anzeigen vergleichen die
            Gesamtlänge mit einem Code fester Länge, mit schlichten 8 Bits pro Zeichen und mit
            Shannons unterer Schranke.
          </p>
          <ul>
            <li>Geh <em>abracadabra</em> schrittweise durch. Welche zwei Symbole werden zuerst verbunden, und welches Symbol bekommt den kürzesten Code?</li>
            <li>Probiere <em>aaaaaaaabbbbccd</em>. Wie nah kommt Huffman an die Entropieschranke?</li>
            <li>Tippe einen Text, in dem jeder Buchstabe einmal vorkommt. Wie viel spart Huffman jetzt gegenüber dem Code fester Länge?</li>
            <li>Finde eine Nachricht, bei der die Lauflängenkodierung Huffman schlagen würde, und eine, bei der sie aussichtslos wäre.</li>
            <li>Findest du eine Nachricht, deren Huffman-Länge unter der Entropieschranke liegt? Warum nicht?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was garantiert ein verlustfreies Kompressionsverfahren?",
        choices: [
          "Dass jede Datei dabei wenigstens ein kleines bisschen kleiner wird",
          "Dass das Ergebnis immer weniger als halb so groß ist",
          "Dass Menschen keinen Unterschied sehen oder hören",
          "Dass sich das Original Bit für Bit wiederherstellen lässt",
        ],
        answer: 3,
        explain: "Verlustfrei heißt exakte Wiederherstellung. Jede Datei verkleinern kann es nicht, und „kein sichtbarer Unterschied“ ist das Versprechen verlustbehafteter Verfahren.",
      },
      {
        q: "Bei welchen Daten wirkt die Lauflängenkodierung am besten?",
        choices: [
          "Ein Schwarz-Weiß-Scan einer Textseite mit breiten Rändern",
          "Eine Datei voller Zufallszahlen",
          "Ein langer Roman, als reiner Text ohne Formatierung gespeichert",
          "Eine Datei, die schon gezippt wurde",
        ],
        answer: 0,
        explain: "Die Lauflängenkodierung braucht lange Läufe desselben Symbols, und eine gescannte Seite besteht vor allem aus langen weißen Läufen.",
      },
      {
        q: "Welche zwei Bäume verbindet Huffmans Algorithmus in jedem Schritt?",
        choices: [
          "Die beiden mit den größten Anzahlen",
          "Den ersten und den letzten im Alphabet",
          "Die beiden mit den kleinsten Anzahlen",
          "Zwei zufällig gewählte",
        ],
        answer: 2,
        explain: "Verbunden werden die beiden leichtesten; so landen die seltensten Symbole am tiefsten im Baum und bekommen die längsten Codes.",
      },
      {
        q: "Warum lässt sich eine Huffman-kodierte Nachricht ohne Trennzeichen zwischen den Codes dekodieren?",
        choices: [
          "Weil alle Codes gleich lang sind",
          "Weil kein Code der Anfang eines anderen Codes ist",
          "Weil die Codes in alphabetischer Reihenfolge vergeben sind",
          "Weil jeder Code mit einer 1 endet",
        ],
        answer: 1,
        explain: "Symbole sitzen nur an den Blättern des Baums; kein Code ist Präfix eines anderen, und der Bitstrom lässt sich nur auf eine Weise zerlegen.",
      },
      {
        q: "Warum wird eine bereits gezippte Datei durch erneutes Zippen kaum kleiner?",
        choices: [
          "ZIP-Programme erkennen ihre eigenen Dateien und verweigern die Arbeit",
          "Der zweite Durchgang verwendet ein schwächeres Verfahren",
          "Gezippte Dateien sind gegen weitere Änderungen geschützt",
          "Der erste Durchgang hat die Redundanz entfernt, und ohne Redundanz gibt es nichts herauszupressen",
        ],
        answer: 3,
        explain: "Gut komprimierte Daten sehen fast zufällig aus: Ihre Symbole sind nahezu gleich wahrscheinlich. Nach Shannons Schranke lassen sich solche Daten nicht kürzer machen.",
      },
    ],
  },
};

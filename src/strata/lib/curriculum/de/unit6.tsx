import type { LessonContentDe } from "../localize";

export const unit6De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "folds-and-faults": {
    Theory: () => (
      <>
        <h2>Spannung und Verformung</h2>
        <p>
          Bewegte Platten drücken, ziehen und zerren am Gestein zwischen ihnen. Die Kraft pro
          Quadratmeter Gestein ist die <strong>Spannung</strong>; die Formänderung, die sie
          bewirkt, die <strong>Verformung</strong>. Es gibt drei Arten von Spannung:
        </p>
        <ul>
          <li><strong>Kompression</strong> drückt Gestein zusammen und verkürzt es — typisch, wo Platten kollidieren.</li>
          <li><strong>Dehnung</strong> zieht Gestein auseinander und verlängert es — typisch, wo Platten auseinanderdriften oder Kruste gestreckt wird.</li>
          <li><strong>Scherung</strong> schiebt einen Teil des Gesteins seitlich am anderen vorbei — typisch, wo Platten aneinander vorbeigleiten.</li>
        </ul>

        <h2>Biegen oder brechen?</h2>
        <p>
          Nahe der Oberfläche ist Gestein kalt und steht unter geringem Druck. Es verhält sich{" "}
          <strong>spröde</strong>: Es bleibt starr, bis es bricht, wie ein Keks. Tief in der
          Kruste, wo es heiß ist und der Druck hoch, ist dasselbe Gestein{" "}
          <strong>duktil</strong>: Es biegt sich und fließt langsam, ohne zu brechen, wie warme
          Knetmasse. Langsame Verformung begünstigt ebenfalls das Biegen, plötzliche das Brechen.
          Ein Gebirge hat darum in der Tiefe Falten und nahe der Oberfläche Verwerfungen — und die
          Erosion legt schließlich beides frei.
        </p>

        <h2>Falten</h2>
        <p>
          Zusammengedrückte duktile Schichten knicken zu <strong>Falten</strong> aus. Eine
          Aufwölbung nach oben ist ein <strong>Sattel</strong> (Antiklinale), eine Einmuldung nach
          unten eine <strong>Mulde</strong> (Synklinale). Die beiden Seiten einer Falte sind ihre{" "}
          <em>Schenkel</em>, die Linie der stärksten Krümmung ist ihr <em>Scharnier</em>.
        </p>
        <p>
          Hat die Erosion eine Falte eingeebnet, verrät sie das Altersmuster. In einem Sattel
          liegen die <em>ältesten</em> Gesteine in der Mitte, jüngere zu beiden Seiten, und die
          Schichten fallen von der Mitte weg ein. In einer Mulde liegen die <em>jüngsten</em>{" "}
          Gesteine in der Mitte, und die Schichten fallen zu ihr hin ein.
        </p>

        <h2>Verwerfungen</h2>
        <p>
          Eine <strong>Verwerfung</strong> ist ein Bruch, an dem sich das Gestein beider Seiten
          gegeneinander bewegt hat. Bei einer geneigten Verwerfung heißt der Block über der
          Bruchfläche <strong>Hangendscholle</strong>, der darunter <strong>Liegendscholle</strong>{" "}
          — Begriffe aus dem Bergbau: Der Bergmann hatte das eine über sich hängen und lag oder
          stand auf dem anderen.
        </p>
        <table>
          <thead>
            <tr>
              <th>Verwerfung</th>
              <th>Spannung</th>
              <th>Bewegung</th>
              <th>Beispiel</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Abschiebung</td>
              <td>Dehnung</td>
              <td>Hangendscholle gleitet abwärts; die Kruste wird länger</td>
              <td>Oberrheingraben, Ostafrikanischer Graben</td>
            </tr>
            <tr>
              <td>Aufschiebung (Überschiebung, wenn flach geneigt)</td>
              <td>Kompression</td>
              <td>Hangendscholle wird hinaufgeschoben; die Kruste wird kürzer, und älteres Gestein kann auf jüngerem landen</td>
              <td>Alpen, Himalaya</td>
            </tr>
            <tr>
              <td>Blattverschiebung</td>
              <td>Scherung</td>
              <td>die Blöcke gleiten seitlich aneinander vorbei</td>
              <td>San-Andreas-Verwerfung, Nordanatolische Verwerfung</td>
            </tr>
          </tbody>
        </table>
        <p>
          Wo zwei Abschiebungen einander zugewandt sind, sinkt der Block dazwischen zu einem langen
          Tal ab, einem <em>Graben</em>; die stehen gebliebenen Blöcke zu beiden Seiten sind{" "}
          <em>Horste</em>. Der Rhein zwischen Basel und Frankfurt fließt in einem solchen Graben.
          Jede Verwerfung, die sich plötzlich bewegt, löst ein Erdbeben aus — die elastische
          Rückfederung aus der Lektion über Erdbeben.
        </p>

        <h2>Streichen und Fallen</h2>
        <p>Um festzuhalten, wie eine geneigte Schicht oder Verwerfung liegt, messen Geologen zweierlei:</p>
        <ul>
          <li>
            <strong>Streichen</strong> — die Kompassrichtung einer waagerechten Linie auf der
            Schichtfläche. Stell dir die Linie vor, an der die Schicht die ruhige Oberfläche eines
            Sees schneiden würde.
          </li>
          <li>
            <strong>Fallen</strong> — der Winkel zwischen Schicht und Waagerechter, gemessen
            rechtwinklig zum Streichen nach unten, zusammen mit der Richtung, in die sie abfällt. Es
            ist der Weg, den eine Murmel nehmen würde.
          </li>
        </ul>
        <p>
          Eine gängige Schreibweise ist Streichen/Fallen nach der <em>Rechte-Hand-Regel</em>: Schau
          so in Streichrichtung, dass die Schicht nach rechts abfällt. „030/25“ bedeutet dann ein
          Streichen von 030° und ein Fallen von 25° nach Südosten. Auf einer Karte zeichnet man es
          als langen Strich in Streichrichtung, einen kurzen Strich zur Fallrichtung und den
          Fallwinkel.
        </p>
      </>
    ),
    lab: {
      title: "Drücken, Dehnen, Scheren",
      intro: (
        <>
          <p>
            Ein Block aus geschichtetem Gestein. Wähle die Art der Spannung, ob das Gestein tief und
            heiß oder kalt und oberflächennah ist, und wie stark es verformt wird. (Schematisch:
            Echte Falten und Verwerfungen sind selten so regelmäßig, und ein echter Block zeigte
            Falten und Verwerfungen zugleich.)
          </p>
          <ul>
            <li>Drücke duktiles Gestein zusammen. Wo sind Sättel und Mulden? Um wie viel ist der Block kürzer geworden?</li>
            <li>Mach das Gestein nun spröde. In welche Richtung bewegt sich die Hangendscholle — und ist die Kruste danach kürzer oder länger?</li>
            <li>Dehne sprödes Gestein, dann schere es. Welche Art von Verwerfung entsteht jeweils?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum faltet sich dasselbe Gestein in der Tiefe, bricht aber nahe der Oberfläche?",
        choices: [
          "Tiefes Gestein ist ein anderes Mineral",
          "Die Schwerkraft ist in der Tiefe stärker",
          "In der Tiefe ist es heiß und steht unter hohem Druck, daher verformt es sich duktil",
          "Gestein nahe der Oberfläche ist nasser",
        ],
        answer: 2,
        explain: "Hitze, Umgebungsdruck und langsame Verformung lassen Gestein fließen; kaltes Gestein bei geringem Druck bricht.",
      },
      {
        q: "Was macht bei einer Abschiebung die Hangendscholle?",
        choices: [
          "Sie wird über die Liegendscholle hinaufgeschoben",
          "Sie gleitet seitwärts",
          "Sie bleibt stehen, während die Liegendscholle absinkt",
          "Sie gleitet gegenüber der Liegendscholle abwärts und verlängert die Kruste",
        ],
        answer: 3,
        explain: "Abschiebungen entstehen unter Dehnung — Gräben, Riftzonen, mittelozeanische Rücken.",
      },
      {
        q: "Eine geologische Karte zeigt die ältesten Gesteine in einem mittleren Streifen, jüngere zu beiden Seiten und Schichten, die von der Mitte weg einfallen. Was ist die Struktur?",
        choices: ["Ein Sattel", "Eine Mulde", "Eine Blattverschiebung", "Flach lagernde Schichten"],
        answer: 0,
        explain: "Die Erosion hat das Gewölbe angeschnitten und seinen Kern aus altem Gestein freigelegt.",
      },
      {
        q: "Welche Art von Spannung erzeugt Auf- und Überschiebungen?",
        choices: ["Dehnung", "Kompression", "Scherung", "Keine: Sie entstehen durch Erosion"],
        answer: 1,
        explain: "Kompression verkürzt die Kruste, indem sie die Hangendscholle hinaufschiebt — manchmal älteres Gestein über jüngeres.",
      },
      {
        q: "Was ist das Streichen einer geneigten Schicht?",
        choices: [
          "Der Winkel der Schicht unter der Waagerechten",
          "Die Dicke der Schicht",
          "Die Richtung, in die eine Murmel hinabrollen würde",
          "Die Kompassrichtung einer waagerechten Linie auf ihrer Fläche",
        ],
        answer: 3,
        explain: "Das Fallen ist der Winkel und die Abwärtsrichtung, rechtwinklig zum Streichen.",
      },
    ],
  },

  /* ================================================================ */
  "geologic-maps": {
    Theory: () => (
      <>
        <h2>Was eine geologische Karte zeigt</h2>
        <p>
          Eine geologische Karte zeigt, welche Gesteinseinheit an jedem Punkt direkt unter dem
          Boden liegt — als hätte man Boden, Pflanzen und Gebäude entfernt. Jede Einheit bekommt
          eine Farbe und ein Kürzel, und die <em>Legende</em> listet sie nach dem Alter, die älteste
          unten, so wie sie in einem ungestörten Stapel lägen.
        </p>
        <p>Die Karte trägt außerdem Zeichen:</p>
        <ul>
          <li><strong>Grenzen</strong> — die Linien, an denen eine Einheit an die nächste stößt;</li>
          <li><strong>Verwerfungen</strong> — meist kräftigere Linien, manchmal mit Strichen oder Pfeilen, die zeigen, welche Seite sich bewegt hat;</li>
          <li><strong>Streich- und Fallzeichen</strong> — ein langer Strich in Streichrichtung, ein kurzer zur Fallrichtung und der Fallwinkel;</li>
          <li><strong>Faltenachsen</strong> — Linien mit Pfeilen, die Sättel und Mulden markieren.</li>
        </ul>
        <p>
          William Smith veröffentlichte 1815 die erste geologische Karte eines ganzen Landes,
          England und Wales. Heute hat jedes Land einen geologischen Dienst — in Deutschland die
          Geologischen Dienste der Länder und die Bundesanstalt für Geowissenschaften und Rohstoffe
          (BGR), in Großbritannien den British Geological Survey —, und viele ihrer Karten lassen
          sich kostenlos online ansehen.
        </p>

        <h2>Das Muster lesen</h2>
        <p>Auf flachem Gelände verrät das Farbmuster die Struktur:</p>
        <table>
          <thead>
            <tr>
              <th>Kartenbild</th>
              <th>Was darunter liegt</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>überall dieselbe Einheit</td><td>flach lagernde Schichten</td></tr>
            <tr><td>parallele Streifen, die in eine Richtung jünger werden</td><td>verkippte Schichten, die zur jüngeren Seite einfallen</td></tr>
            <tr><td>ein Streifen, der sich zu beiden Seiten eines älteren Kerns wiederholt</td><td>ein Sattel</td></tr>
            <tr><td>ein Streifen, der sich zu beiden Seiten eines jüngeren Kerns wiederholt</td><td>eine Mulde</td></tr>
            <tr><td>Streifen, die an einer Linie enden und seitlich versetzt sind</td><td>eine Verwerfung</td></tr>
          </tbody>
        </table>
        <p>
          Auch die Breite eines Streifens verrät etwas. Eine Schicht bestimmter Dicke bildet einen
          schmalen Streifen, wo sie steil einfällt, und einen breiten, wo sie flach einfällt: Die
          Ausstrichbreite ist die wahre Mächtigkeit geteilt durch den Sinus des Fallwinkels. Eine
          senkrechte Schicht streicht mit ihrer wahren Mächtigkeit aus.
        </p>
        <div className="formula">
          Ausstrichbreite = Mächtigkeit ÷ sin(Fallwinkel)
          <span className="note">auf flachem Gelände, rechtwinklig zum Streichen gemessen</span>
        </div>

        <h2>Von der Karte zum Profil</h2>
        <p>
          Ein <strong>geologisches Profil</strong> ist ein senkrechter Schnitt durch den Untergrund
          entlang einer Linie auf der Karte. So zeichnet man es:
        </p>
        <ol>
          <li>Zeichne die Linie A–B auf die Karte, möglichst rechtwinklig zum Streichen.</li>
          <li>Leg einen Papierstreifen an und markiere, wo jede Grenze und jede Verwerfung sie kreuzt.</li>
          <li>Übertrage die Marken an die Oberkante des Profils — die Geländeoberfläche.</li>
          <li>Zeichne an jeder Marke die Grenze mit ihrem Fallwinkel in die Tiefe, in die Richtung, die das nächste Fallzeichen angibt.</li>
          <li>Verbinde die Grenzen in der Altersfolge der Legende so, dass jede Schicht ihre Mächtigkeit behält. In einer Falte biege die Schichten weich um das Scharnier.</li>
        </ol>
        <p>
          Ein Profil ist eine Deutung: Unter der Oberfläche schließt man, statt zu sehen.
          Bohrungen, Bergwerke und seismische Messungen prüfen es — und Geologen überarbeiten ihre
          Profile, wenn die Belege es verlangen.
        </p>
        <div className="callout note">
          <span className="co-title">Hügel verändern das Muster</span>
          <p>
            Echte Landschaften sind nicht flach. Wo eine flach einfallende Grenze ein Tal quert,
            biegt sich ihr Ausstrich zu einem V, und das V zeigt in Fallrichtung — außer wo die
            Schicht flacher einfällt als die Talsohle. Waagerechte Grenzen folgen genau den
            Höhenlinien. In dieser Lektion ist das Gelände flach, die Streifen sind daher gerade.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Von der Karte zum Profil",
      intro: (
        <>
          <p>
            Eine geologische Karte von flachem Gelände mit Streich- und Fallzeichen und der Linie
            A–B. Baue das Profil darunter, indem du Struktur und Fallwinkel wählst, und prüfe dann.
            Beim Prüfen erscheinen die echten Grenzen als weiße Linien. (Alle Schichten sind gleich
            mächtig und das Gelände ist flach, die Muster sind also einfacher als auf echten
            Karten.)
          </p>
          <ul>
            <li>Suche auf jeder Karte zuerst die älteste Einheit. Liegt sie in der Mitte, an einem Rand oder auf beiden Seiten?</li>
            <li>Wohin zeigen die Fallzeichen — zur Mitte, von ihr weg oder alle in dieselbe Richtung?</li>
            <li>Vergleiche zwei Karten mit derselben Struktur, aber verschiedenem Fallen. Wie unterscheiden sich die Streifenbreiten?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wie sind die Einheiten in der Legende einer geologischen Karte meist geordnet?",
        choices: ["Alphabetisch", "Nach dem Alter, die älteste unten", "Nach Farbe", "Nach ihrer Fläche"],
        answer: 1,
        explain: "Die Legende spiegelt einen ungestörten Schichtstapel: die älteste unten, die jüngste oben.",
      },
      {
        q: "Auf flachem Gelände zeigt die Karte parallele Streifen, die nach Westen jünger werden. Wohin fallen die Schichten ein?",
        choices: ["Nach Osten", "Nach Norden", "Nach Westen", "Sie stehen senkrecht"],
        answer: 2,
        explain: "In Fallrichtung trifft man an der Oberfläche auf höhere, jüngere Schichten.",
      },
      {
        q: "Dieselbe Schicht bildet in einem Gebiet einen schmalen, in einem anderen einen breiten Streifen. Wo fällt sie auf flachem Gelände steiler ein?",
        choices: ["Wo der Streifen breit ist", "Sie fällt überall gleich ein", "Das lässt sich auf einer Karte nicht erkennen", "Wo der Streifen schmal ist"],
        answer: 3,
        explain: "Ausstrichbreite = Mächtigkeit ÷ sin(Fallwinkel): Je steiler, desto schmaler der Streifen.",
      },
      {
        q: "Was ist ein geologisches Profil?",
        choices: [
          "Ein senkrechter Schnitt durch den Untergrund entlang einer Kartenlinie, der die Struktur in der Tiefe zeigt",
          "Ein Foto einer Felswand",
          "Eine Bodenkarte",
          "Eine Liste der Gesteine in einer Bohrung",
        ],
        answer: 0,
        explain: "Es wird aus den Grenzen und Fallwerten der Karte gebaut — und ist eine Deutung, die Bohrungen und Messungen prüfen.",
      },
      {
        q: "Eine Karte zeigt die jüngsten Gesteine in einem mittleren Streifen, ältere zu beiden Seiten und Fallzeichen, die zur Mitte zeigen. Was wird das Profil zeigen?",
        choices: ["Einen Sattel", "Flache Schichten", "Eine Mulde", "Eine einzelne verkippte Schicht"],
        answer: 2,
        explain: "Die Schichten hängen zu einem Trog durch; die Erosion lässt die jüngsten in der Mitte zurück.",
      },
    ],
  },

  /* ================================================================ */
  "read-an-outcrop": {
    Theory: () => (
      <>
        <h2>Was ein Aufschluss ist</h2>
        <p>
          Ein <strong>Aufschluss</strong> ist eine Stelle, an der das Festgestein an die
          Oberfläche tritt, statt unter Boden verborgen zu sein. Natürliche Aufschlüsse sind
          Flussufer, Felsen und Felsküsten; künstliche sind Straßen- und Bahneinschnitte, alte
          Steinbrüche und Baugruben. In vielen Tiefländern sind Aufschlüsse selten — genau deshalb
          schätzen Geologen jeden einzelnen.
        </p>

        <h2>Vor dem Losgehen: die Karte</h2>
        <p>
          Sieh dir die geologische Karte deiner Gegend an. In Deutschland veröffentlicht jeder
          Geologische Landesdienst Karten online, und die Bundesanstalt für Geowissenschaften und
          Rohstoffe (BGR) hat einen bundesweiten Kartenviewer; in Großbritannien ist der{" "}
          <em>Geology Viewer</em> des British Geological Survey kostenlos; die meisten anderen
          Länder haben einen nationalen Dienst mit Online-Karte. Finde heraus, welche Einheiten in
          deiner Nähe ausstreichen, woraus sie bestehen und wie alt sie sind. Wähle dann einen
          Aufschluss, der gefahrlos erreichbar ist und den du besuchen darfst.
        </p>

        <h2>Sicher und legal</h2>
        <ul>
          <li><strong>Erlaubnis.</strong> Betritt nie Privatgrund, einen Steinbruch in Betrieb oder eine Baustelle ohne Erlaubnis des Eigentümers. Viele Steinbrüche bieten geführte Besuchstage an.</li>
          <li><strong>Geschützte Orte.</strong> Klopfe und sammle nicht, wo es verboten ist — in Naturschutzgebieten, Nationalparks, an Geotopen und Naturdenkmälern. Schau und fotografiere stattdessen.</li>
          <li><strong>Abstand zur Gefahr.</strong> Halte dich fern von instabilen Wänden, Überhängen, Klippenrändern und dem Fuß von Felswänden, wo Steine fallen. Klettere nie in einer Wand. Halte großen Abstand zu Steinbrüchen in Betrieb und zum Verkehr an Straßeneinschnitten.</li>
          <li><strong>Begleitung und Wetter.</strong> Geh mit jemandem, sag Bescheid, wohin du gehst, trag festes Schuhwerk und prüfe an der Küste die Gezeiten.</li>
        </ul>

        <h2>Streichen und Fallen mit dem Handy messen</h2>
        <p>
          Viele kostenlose Apps dienen als Kompass und Neigungsmesser, und manche lesen Streichen
          und Fallen direkt ab. Ohne eine solche App nutzt du Kompass und Wasserwaage des Handys
          getrennt:
        </p>
        <ol>
          <li>Such eine saubere, ebene Schichtfläche — oder leg ein Notizbuch flach dagegen, um Unebenheiten auszugleichen.</li>
          <li><strong>Streichen:</strong> Halte die lange Kante des Handys waagerecht an die Fläche (mit der Wasserwaage prüfen) und lies den Kompasskurs ab, in den sie zeigt.</li>
          <li><strong>Fallen:</strong> Dreh das Handy rechtwinklig zum Streichen, leg seine Kante in die steilste Neigung und lies den Winkel zur Waagerechten ab.</li>
          <li>Notiere, wohin die Fläche abfällt, und schreib das Ergebnis nach der Rechte-Hand-Regel, zum Beispiel 030/25.</li>
          <li>Miss an drei Stellen und bilde den Mittelwert. Halte das Handy fern von Stahlzäunen, Autos und Hämmern, die den Kompass stören.</li>
        </ol>

        <h2>Skizzieren, bestimmen, deuten</h2>
        <p>
          Skizziere den Aufschluss als Ganzes: seine Form, die Schichten, Falten, Verwerfungen oder
          Klüfte und einen Maßstab (eine Person oder ein Rucksack auf dem Foto taugt auch).
          Bestimme das Gestein jeder Schicht mit den Tests aus der Gesteinssuche und achte auf
          Hinweise zu seiner Entstehung: Korngröße, Schrägschichtung, Rippelmarken, Fossilien,
          gebrannte Kontakte. Vergleiche, was du siehst, mit der Karte. Schreib dann die Geschichte
          in einem Absatz auf: was zuerst abgelagert wurde, was damit geschah und was das über den
          Ort verrät, an dem du lebst — zum Beispiel: „Ein flaches Meer bedeckte dieses Tal, das
          Sediment wurde begraben und zu Kalkstein, und später wurden die Schichten verkippt, sodass
          sie mit 25° nach Südosten einfallen.“
        </p>
      </>
    ),
    lab: {
      title: "Streichen-und-Fallen-Trainer",
      intro: (
        <>
          <p>
            Eine geneigte Schicht über einem Kompass. Stelle Streichen und Fallen ein, bis die grüne
            Umrandung auf der Schicht liegt, und prüfe dann; rechts entsteht das Kartenzeichen deiner
            Messung. Blende die Hilfslinien ein, um Streichlinie und Fallpfeil zu sehen, und aus, um
            ohne sie zu üben. (Messungen bis 10° Abweichung im Streichen und 5° im Fallen gelten als
            richtig — etwa die Genauigkeit eines Handys im Gelände.)
          </p>
          <ul>
            <li>Finde zuerst das Streichen: Welche waagerechte Linie liegt auf der Schicht? Stelle dann das Fallen ein.</li>
            <li>Probiere ein Streichen, das um 180° vom richtigen abweicht. Warum lehnt die Rechte-Hand-Regel es ab?</li>
            <li>Arbeite alle sieben Aufschlüsse mit ausgeblendeten Hilfslinien durch.</li>
          </ul>
        </>
      ),
    },
    checklist: [
      {
        id: "map",
        text: "Finde die veröffentlichte geologische Karte deiner Gegend online. Notiere, welche Gesteinseinheiten in deiner Nähe ausstreichen, was sie sind und wie alt sie sind.",
      },
      {
        id: "permission",
        text: "Wähle einen Aufschluss, Straßeneinschnitt oder eine Steinbruchwand, die du legal besuchen darfst: öffentliches Gelände oder Privatgrund mit Erlaubnis des Eigentümers — nie einen Steinbruch in Betrieb ohne Erlaubnis, und kein Klopfen oder Sammeln, wo es verboten ist.",
      },
      {
        id: "safety",
        text: "Besuche ihn sicher: Geh mit jemandem und sag Bescheid, wohin du gehst; halte dich fern von instabilen Wänden, Überhängen, Klippenrändern und Steinbrüchen in Betrieb; klettere nie; achte auf Verkehr und Gezeiten.",
      },
      { id: "sketch", text: "Skizziere den Aufschluss mit Maßstab, mit seinen Schichten und allen Falten, Verwerfungen oder Klüften, und mach ein Foto." },
      {
        id: "rock-type",
        text: "Bestimme das Gestein jeder Schicht anhand von Gefüge und einfachen Tests und notiere Fossilien oder Sedimentstrukturen, die du siehst.",
      },
      {
        id: "strike-dip",
        text: "Miss Streichen und Fallen einer Schichtfläche mit Handy-Kompass und Neigungsmesser: drei Messungen, gemittelt, nach der Rechte-Hand-Regel notiert.",
      },
      {
        id: "story",
        text: "Vergleiche deine Beobachtungen mit der Karte und schreib dann einen Absatz über die Geschichte, die die Gesteine erzählen — was zuerst entstand, was damit geschah und was das über deine Gegend verrät.",
      },
    ],
  },
};

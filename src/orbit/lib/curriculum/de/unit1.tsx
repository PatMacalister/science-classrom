import type { LessonContentDe } from "../localize";

export const unit1De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "solar-system-scale": {
    Theory: () => (
      <>
        <h2>Ein Maßstab für die Planeten</h2>
        <p>
          Für das Sonnensystem sind Kilometer hoffnungslos; die Zahlen bekommen neun und zehn
          Stellen und sagen irgendwann nichts mehr. Astronomen nehmen stattdessen den mittleren
          Abstand der Erde von der Sonne als Maßstab: die <strong>Astronomische Einheit</strong>,
          AE. Seit 2012 ist sie auf genau 149.597.870.700 m festgelegt — rund 150 Millionen km.
          Merkur kreist in 0,39 AE, Jupiter in 5,2 AE, Neptun in 30 AE.
        </p>
        <p>
          Der zweite Maßstab ist die Zeit. Licht durchquert den Raum mit 299.792 km/s, schneller
          als alles andere — und trotzdem ist das Sonnensystem groß genug, um es warten zu lassen:
        </p>
        <div className="formula">
          t = d ÷ c
          <span className="note">1 AE ÷ 299.792 km/s = 499 s — Sonnenlicht ist 8 Minuten und 19 Sekunden alt, wenn es dich erreicht</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Planet</th>
              <th>Mittlerer Abstand</th>
              <th>Durchmesser</th>
              <th>Größe (Erde = 1)</th>
              <th>Laufzeit des Lichts von der Sonne</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Merkur</td><td>0,39 AE</td><td>4.879 km</td><td>0,38</td><td>3,2 min</td></tr>
            <tr><td>Venus</td><td>0,72 AE</td><td>12.104 km</td><td>0,95</td><td>6,0 min</td></tr>
            <tr><td>Erde</td><td>1,00 AE</td><td>12.742 km</td><td>1</td><td>8,3 min</td></tr>
            <tr><td>Mars</td><td>1,52 AE</td><td>6.779 km</td><td>0,53</td><td>12,7 min</td></tr>
            <tr><td>Jupiter</td><td>5,20 AE</td><td>139.820 km</td><td>11,0</td><td>43 min</td></tr>
            <tr><td>Saturn</td><td>9,54 AE</td><td>116.460 km</td><td>9,1</td><td>1,3 h</td></tr>
            <tr><td>Uranus</td><td>19,2 AE</td><td>50.724 km</td><td>4,0</td><td>2,7 h</td></tr>
            <tr><td>Neptun</td><td>30,1 AE</td><td>49.244 km</td><td>3,9</td><td>4,2 h</td></tr>
          </tbody>
        </table>
        <p>
          Ingenieure leben mit diesen Verzögerungen. Ein Befehl an einen Marsrover kommt je nach
          Stellung der beiden Planeten 3 bis 22 Minuten später an, deshalb fahren Rover zwischen
          zwei Anweisungen selbstständig. Voyager 1, die fernste Raumsonde, ist inzwischen rund
          170 AE entfernt; ihr schwaches Funkflüstern braucht fast einen ganzen Tag bis zu uns.
        </p>

        <h2>Größen und Abstände passen nicht auf eine Seite</h2>
        <p>
          Die Sonne ist 1,39 Millionen km groß, 109-mal so groß wie die Erde. Verkleinere alles
          um denselben Faktor, bis die Sonne ein Fußball von 22 cm ist, und du erhältst ein Modell,
          das man abschreiten kann:
        </p>
        <ul>
          <li>Die Erde ist ein <strong>2 mm</strong> großes Pfefferkorn, <strong>24 m</strong> vom Ball entfernt; der Mond ein Sandkorn 6 cm neben der Erde.</li>
          <li>Jupiter ist eine <strong>2,2 cm</strong> große Murmel in <strong>123 m</strong> Entfernung — ein langer Fußballplatz.</li>
          <li>Neptun ist eine <strong>8 mm</strong> große Erbse in <strong>710 m</strong> Entfernung.</li>
          <li>Der nächste andere Stern, Proxima Centauri, wäre ein weiterer Fußball rund <strong>6.300 km</strong> entfernt — etwa von Berlin bis New York.</li>
        </ul>
        <p>
          Deshalb ist jede Schulbuchzeichnung des Sonnensystems falsch. Zeichnet man die Planeten
          groß genug, um sie zu erkennen, passen die Abstände nicht aufs Blatt; passen die
          Abstände, werden die Planeten kleiner als der Punkt auf diesem i. Fast das ganze
          Sonnensystem ist leerer Raum.
        </p>

        <h2>Lichtjahre</h2>
        <p>
          Jenseits der Planeten wird selbst die AE unhandlich. Ein <strong>Lichtjahr</strong> ist
          die Strecke, die das Licht in einem Jahr zurücklegt: 9,46 Billionen km oder 63.000 AE.
          Es ist eine Entfernung, keine Zeit. Proxima Centauri ist 4,24 Lichtjahre entfernt — und
          du siehst ihn deshalb so, wie er vor 4,24 Jahren war. Hinausschauen heißt immer
          zurückschauen.
        </p>

        <div className="callout note">
          <span className="co-title">Masse, nicht Größe</span>
          <p>
            Die Sonne enthält <strong>99,86 %</strong> der gesamten Masse des Sonnensystems;
            Jupiter fast den ganzen Rest. Wenn wir sagen, die Planeten kreisen um die Sonne, dann
            geben die Zahlen uns recht: Alles andere ist Rundungsfehler. Genau genommen kreisen
            Sonne und Jupiter um ihren gemeinsamen Schwerpunkt, der knapp außerhalb der
            Sonnenoberfläche liegt — ein Taumeln, das dir wieder begegnet, wenn wir Planeten um
            andere Sterne suchen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Das begehbare Sonnensystem",
      intro: (
        <>
          <p>
            Wähle, wie groß die Modellsonne ist, und das Labor verkleinert alles andere um denselben
            Faktor. Oben: die Planeten nebeneinander in ihren wahren Größenverhältnissen, links
            ragt der Rand der Sonne ins Bild. In der Mitte: ihre wahren Abstände auf einer Linie,
            von der Sonne bis zum Neptun. Schick einen Lichtpuls von der Sonne los und sieh zu, wie
            er nach außen kriecht, während eine Uhr die echte Zeit zählt. Nur der Puls ist um den
            gewählten Faktor beschleunigt; alles andere ist maßstabsgetreu.
          </p>
          <ul>
            <li>Nimm die Fußball-Sonne. Wie weit müsstest du bis zur Erde laufen, und wie groß ist die Erde in deiner Hand?</li>
            <li>Finde eine Sonnengröße, bei der Neptun etwa 1 km entfernt ist.</li>
            <li>Schick einen Lichtpuls los und halte ihn an, wenn er Jupiter passiert: Wie viele echte Minuten sind vergangen?</li>
            <li>Sieh dir die inneren vier Planeten auf der Abstandslinie an. Warum drängen sie sich so zusammen?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Wie lange braucht Sonnenlicht für 1 AE (149,6 Millionen km) bei 299.792 km/s? Antwort in Sekunden.",
        answer: 499,
        unit: "s",
        tolerancePct: 1,
        hint: "t = d ÷ c, beides in Kilometern.",
        explain: "149.600.000 ÷ 299.792 = 499 s, also 8 min 19 s.",
      },
      {
        prompt: "Neptun ist 30,1 AE von der Sonne entfernt, und Licht braucht 499 s pro AE. Wie viele Stunden braucht Sonnenlicht bis zum Neptun?",
        answer: 4.17,
        unit: "h",
        tolerancePct: 2,
        hint: "Multipliziere 30,1 mit 499 s und teile dann durch 3.600.",
        explain: "30,1 × 499 s = 15.020 s, und 15.020 ÷ 3.600 = 4,17 h.",
      },
      {
        prompt: "In einem Modell, in dem die Sonne 1,39 m groß ist (Maßstab 1 zu 1 Milliarde): Wie viele Meter von der Modellsonne entfernt liegt die Erde? (1 AE = 149,6 Millionen km)",
        answer: 149.6,
        unit: "m",
        tolerancePct: 1,
        hint: "Teile den echten Abstand in Metern durch 1.000.000.000.",
        explain: "149,6 Millionen km = 1,496 × 10¹¹ m; geteilt durch 10⁹ sind das 149,6 m. Die Erde selbst wäre eine Murmel von 1,3 cm.",
      },
    ],
    quiz: [
      {
        q: "Was ist eine Astronomische Einheit?",
        choices: [
          "Die Strecke, die das Licht in einem Jahr zurücklegt",
          "Der Durchmesser der Sonne",
          "Der mittlere Abstand der Erde von der Sonne, etwa 150 Millionen km",
          "Der Abstand von der Sonne zum Neptun",
        ],
        answer: 2,
        explain: "Die AE ist der Zollstock des Sonnensystems: 149.597.870.700 m, der mittlere Abstand der Erde von der Sonne.",
      },
      {
        q: "Du betrachtest das Sonnenbild, das eine Lochblende projiziert. Wie alt ist das Licht, aus dem es besteht?",
        choices: [
          "Etwa 8 Minuten",
          "Es kommt sofort an",
          "Etwa 8 Sekunden",
          "Etwa 4 Jahre",
        ],
        answer: 0,
        explain: "Sonnenlicht braucht 499 s, etwas über 8 Minuten, um 1 AE zu durchqueren.",
      },
      {
        q: "Warum stimmen die Abstände in Zeichnungen des Sonnensystems in Büchern so schlecht?",
        choices: [
          "Astronomen kennen die Abstände nicht genau",
          "In einem einzigen Maßstab werden entweder die Planeten unsichtbare Punkte, oder die Abstände passen nicht aufs Blatt",
          "Die Planeten bewegen sich zu schnell, um sie zu zeichnen",
          "Die Abstände ändern sich von Jahr zu Jahr völlig",
        ],
        answer: 1,
        explain: "Bei einer 22-cm-Sonne ist die Erde 2 mm groß, aber 24 m entfernt. Keine Seite kann Größen und Abstände im selben Maßstab zeigen.",
      },
      {
        q: "Was ist ein Lichtjahr?",
        choices: [
          "Die Zeit, die das Licht von der Sonne zur Erde braucht",
          "Das Alter eines Sterns in Jahren",
          "Ein Umlauf eines Planeten",
          "Die Strecke, die das Licht in einem Jahr zurücklegt, etwa 9,5 Billionen km",
        ],
        answer: 3,
        explain: "Trotz des Namens misst ein Lichtjahr eine Entfernung: 9,46 Billionen km, etwa 63.000 AE.",
      },
      {
        q: "Welcher Anteil der Masse des Sonnensystems steckt ungefähr in der Sonne?",
        choices: [
          "Etwa 50 %",
          "Etwa 75 %",
          "Fast alles — etwa 99,9 %",
          "Etwa 10 %",
        ],
        answer: 2,
        explain: "Die Sonne enthält 99,86 % der Masse. Jupiter trägt fast den ganzen Rest.",
      },
    ],
  },

  /* ================================================================ */
  planets: {
    Theory: () => (
      <>
        <h2>Zwei Familien</h2>
        <p>
          Die acht Planeten zerfallen in zwei sehr verschiedene Gruppen. Die inneren vier —
          Merkur, Venus, Erde und Mars — sind die <strong>Gesteinsplaneten</strong> (oder
          erdähnlichen Planeten): klein, aus Gestein um Eisenkerne, mit wenigen oder gar keinen
          Monden. Die äußeren vier sind <strong>Riesenplaneten</strong>. Jupiter und Saturn sind{" "}
          <em>Gasriesen</em>, vor allem aus Wasserstoff und Helium; Uranus und Neptun sind{" "}
          <em>Eisriesen</em>, reich an Wasser, Ammoniak und Methan um Gesteinskerne, unter
          dünneren Hüllen aus Wasserstoff und Helium. Alle vier Riesen haben Ringe und viele Monde.
        </p>
        <table>
          <thead>
            <tr><th>Planet</th><th>Masse (Erde = 1)</th><th>Mittlere Dichte</th><th>Hauptbestandteile</th></tr>
          </thead>
          <tbody>
            <tr><td>Merkur</td><td>0,055</td><td>5,4 g/cm³</td><td>Eisenkern, Gestein</td></tr>
            <tr><td>Venus</td><td>0,82</td><td>5,2 g/cm³</td><td>Gestein, Eisen</td></tr>
            <tr><td>Erde</td><td>1</td><td>5,5 g/cm³</td><td>Gestein, Eisen</td></tr>
            <tr><td>Mars</td><td>0,11</td><td>3,9 g/cm³</td><td>Gestein, Eisen</td></tr>
            <tr><td>Jupiter</td><td>318</td><td>1,3 g/cm³</td><td>Wasserstoff, Helium</td></tr>
            <tr><td>Saturn</td><td>95</td><td>0,69 g/cm³</td><td>Wasserstoff, Helium</td></tr>
            <tr><td>Uranus</td><td>14,5</td><td>1,3 g/cm³</td><td>Wasser, Ammoniak, Methan; H/He-Hülle</td></tr>
            <tr><td>Neptun</td><td>17</td><td>1,6 g/cm³</td><td>Wasser, Ammoniak, Methan; H/He-Hülle</td></tr>
          </tbody>
        </table>
        <p>
          Die Dichte verrät es. Gestein hat etwa 3 g/cm³, Eisen etwa 8; die 5,5 der Erde bedeuten
          &bdquo;Gestein mit viel Eisen&ldquo;. Saturns 0,69 bedeuten &bdquo;vor allem die
          leichtesten Elemente, die es gibt&ldquo;.
        </p>

        <h2>Von der Wolke zur Scheibe zu den Planeten</h2>
        <p>
          Vor etwa <strong>4,57 Milliarden Jahren</strong> fiel eine Wolke aus Gas und Staub unter
          ihrer eigenen Schwerkraft in sich zusammen. Ihre leichte Drehung beschleunigte sich beim
          Schrumpfen — so wie eine Eiskunstläuferin schneller wird, wenn sie die Arme anzieht —
          und plattete sie zu einer rotierenden Scheibe ab, mit der jungen Sonne in der Mitte.
          Deshalb kreisen alle Planeten fast in derselben Ebene und im selben Drehsinn.
        </p>
        <p>
          In der Scheibe klebten Staubkörner zu Kieseln zusammen, Kiesel zu kilometergroßen{" "}
          <strong>Planetesimalen</strong>, und Planetesimale stießen zusammen und verschmolzen zu
          Planetenembryonen von der Größe des Mondes oder des Mars. Das Rennen hatte eine Frist:
          Strahlung und Wind der jungen Sonne fegten das Gas innerhalb weniger Millionen Jahre aus
          der Scheibe. Scheiben um heutige junge Sterne zeigen dasselbe — sie verblassen innerhalb
          von etwa 3 bis 10 Millionen Jahren.
        </p>

        <h2>Die Schneegrenze</h2>
        <p>
          Die Scheibe bestand zu ~98 % aus Wasserstoff und Helium und nur zu ~2 % aus schwereren
          Elementen. Nahe der Sonne war es zu warm, als dass etwas anderes als Metall und Gestein
          zu festen Körnern kondensieren konnte. Weiter draußen war es kalt genug, dass{" "}
          <strong>Wasser gefror</strong> — und Wasser gab es reichlicher als Gestein. Die Grenze,
          bei etwa <strong>3 AE</strong> zwischen den heutigen Bahnen von Mars und Jupiter, ist die{" "}
          <strong>Schneegrenze</strong> (auch Eislinie oder Frostgrenze).
        </p>
        <div className="formula">
          jenseits der Schneegrenze: Feststoffe ≈ Gestein + Eis, ein Mehrfaches an Material
          <span className="note">mehr Baumaterial → größere Kerne, und zwar schneller</span>
        </div>
        <p>
          Innerhalb der Grenze ließen sich Planeten nur aus dem knappen Gestein und Metall bauen,
          also blieben sie klein: Die Erde ist der größte. Jenseits davon wuchsen eisreiche Kerne
          rasch auf etwa zehn Erdmassen. Ab dieser Größe kann die Schwerkraft eines Kerns den
          umgebenden Wasserstoff und das Helium an sich ziehen, und das Wachstum beschleunigt sich lawinenartig:
          Jupiter verschlang über 300 Erdmassen Gas, bevor die Scheibe leergefegt war. Noch weiter
          draußen lief alles langsamer ab, weil die Bahnen länger sind und das Material dünner
          verteilt ist. Die Kerne von Uranus und Neptun wurden erst fertig, als das Gas schon zur
          Neige ging; sie bekamen nur eine dünne Hülle ab und wurden zu Eisriesen.
        </p>

        <div className="callout note">
          <span className="co-title">Eine Skizze, nicht die ganze Geschichte</span>
          <p>
            Planeten können nach ihrer Entstehung wandern. Uranus und Neptun entstanden
            wahrscheinlich näher an der Sonne und wurden durch Begegnungen mit Jupiter und Saturn
            nach außen gedrängt, und um andere Sterne finden Astronomen Riesenplaneten, die enger
            kreisen als Merkur. Die Schneegrenze erklärt die grundsätzliche Zweiteilung; die
            Wanderung ordnet die Einzelheiten um.
          </p>
        </div>

        <h2>Was als Planet zählt</h2>
        <p>
          Seit 2006 definiert die Internationale Astronomische Union einen Planeten als Körper,
          der die Sonne umkreist, massereich genug ist, um von seiner eigenen Schwerkraft rund
          geformt zu werden, und seine <strong>Bahn freigeräumt</strong> hat. Pluto und Ceres
          erfüllen die ersten beiden Bedingungen, aber nicht die dritte; sie sind{" "}
          <strong>Zwergplaneten</strong>.
        </p>
      </>
    ),
    lab: {
      title: "Bau einen Planeten",
      intro: (
        <>
          <p>
            Eine junge protoplanetare Scheibe, nach Temperatur eingefärbt, die heutigen Planeten
            zur Orientierung markiert. Zieh den Keim an der Scheibe entlang (oder nimm den Regler)
            und stell ein, wie viel Material die Scheibe enthält. Das Labor sagt dir, was dort
            kondensieren kann, wie groß ein Kern werden kann, wie lange das dauert und ob er
            rechtzeitig fertig wird, bevor das Gas nach etwa 3 Millionen Jahren verschwindet. Das Modell ist
            mit Absicht einfach: Seine Zahlen sind grob, das Muster ist echt.
          </p>
          <ul>
            <li>Setz den Keim auf 1 AE, dann auf 5 AE. Was ändert sich an der Schneegrenze?</li>
            <li>Finde den Abstandsbereich, in dem mit der voreingestellten Scheibe ein Gasriese entsteht.</li>
            <li>Geh hinaus auf 20 AE. Warum wird ein großer Kern dort trotzdem nur ein Eisriese?</li>
            <li>Halbiere die Masse der Scheibe. Entsteht Jupiter dann noch?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Welche Planeten sind die Gesteinsplaneten?",
        choices: [
          "Jupiter, Saturn, Uranus und Neptun",
          "Merkur, Venus, Erde und Mars",
          "Erde, Mond, Mars und Ceres",
          "Venus, Erde, Mars und Jupiter",
        ],
        answer: 1,
        explain: "Die vier inneren Planeten sind klein, felsig und dicht, mit Eisenkernen.",
      },
      {
        q: "Was verrät dir Saturns mittlere Dichte von 0,69 g/cm³?",
        choices: [
          "Er besteht vor allem aus Eisen",
          "Er ist hohl",
          "Er besteht vor allem aus Wasserstoff und Helium, den leichtesten Elementen",
          "Er besteht aus Gestein wie die Erde",
        ],
        answer: 2,
        explain: "Gestein hat etwa 3 g/cm³, Eisen etwa 8. Nur ein Körper, der überwiegend aus Wasserstoff und Helium besteht, kann eine mittlere Dichte unter der von Wasser haben.",
      },
      {
        q: "Was ist die Schneegrenze im jungen Sonnensystem?",
        choices: [
          "Der Abstand, ab dem Wasser zu festem Eis gefrieren konnte",
          "Die Bahn des Mondes",
          "Der Rand des Sonnensystems",
          "Die Grenze zwischen Tag und Nacht auf einem Planeten",
        ],
        answer: 0,
        explain: "Jenseits von etwa 3 AE war es kalt genug, dass Wassereis kondensierte — das vervielfachte das feste Material, aus dem Planeten gebaut werden konnten.",
      },
      {
        q: "Warum konnte Jupiter so groß werden?",
        choices: [
          "Er entstand zuerst, noch vor der Sonne",
          "Er fing Planeten anderer Sterne ein",
          "Er besteht aus einer schwereren Gesteinsart",
          "Sein eisreicher Kern erreichte schnell genug etwa zehn Erdmassen, um Wasserstoff und Helium an sich zu ziehen, bevor die Scheibe leergefegt war",
        ],
        answer: 3,
        explain: "Ein Kern von etwa zehn Erdmassen kann das umgebende Gas einfangen, und dann beschleunigt sich das Wachstum lawinenartig. Der Zeitpunkt zählt: Das Gas verschwindet innerhalb weniger Millionen Jahre.",
      },
      {
        q: "Warum heißt Pluto Zwergplanet?",
        choices: [
          "Er ist nicht rund",
          "Er umkreist nicht die Sonne",
          "Er hat seine Bahn nicht von anderen Körpern freigeräumt",
          "Er hat keine Monde",
        ],
        answer: 2,
        explain: "Pluto ist rund und umkreist die Sonne, teilt seine Region aber mit vielen anderen Objekten des Kuipergürtels — er scheitert an der dritten Bedingung der Definition von 2006.",
      },
    ],
  },

  /* ================================================================ */
  "small-bodies": {
    Theory: () => (
      <>
        <h2>Asteroiden: Gestein, das nie ein Planet wurde</h2>
        <p>
          Zwischen Mars und Jupiter, von etwa 2,1 bis 3,3 AE, liegt der{" "}
          <strong>Asteroidengürtel</strong>: Millionen felsiger und metallischer Körper, vom
          Staubkorn bis zu Ceres mit 940 km Durchmesser. Filme zeigen ihn als dichtes Feld
          taumelnder Felsbrocken; in Wirklichkeit liegen die Asteroiden typischerweise Millionen
          Kilometer auseinander, und Raumsonden durchqueren den Gürtel, ohne auszuweichen. Alle
          zusammen wiegen nur etwa 3 % unseres Mondes. Ein Planet wurde nie daraus, weil
          Jupiters Schwerkraft sie zu Zusammenstößen aufwirbelte, die zu heftig waren, um
          aneinander haften zu bleiben.
        </p>
        <p>
          Manche Asteroiden wurden auf Bahnen gelenkt, die die Erdbahn kreuzen. Diese{" "}
          <strong>erdnahen Asteroiden</strong> werden genau beobachtet; 2022 rammte die Sonde DART
          den kleinen Asteroiden Dimorphos und veränderte messbar seine Bahn — der erste Test zur
          Abwehr von Einschlägen.
        </p>

        <h2>Kometen: schmutzige Schneebälle aus der Tiefkühltruhe</h2>
        <p>
          Der <strong>Kern</strong> eines Kometen ist ein Klumpen aus Eis, Staub und Gestein,
          meist einige Kilometer groß und dunkler als Kohle. Kometen stammen aus zwei Speichern:
          dem <strong>Kuipergürtel</strong> jenseits des Neptun (30–50 AE), Quelle der meisten
          kurzperiodischen Kometen, und der viel ferneren <strong>Oortschen Wolke</strong>, einer
          riesigen Schale Tausende bis vielleicht hunderttausend AE weit draußen, Quelle der
          langperiodischen Kometen, die vielleicht nur alle paar Millionen Jahre vorbeikommen.
        </p>
        <p>
          Fern der Sonne ist ein Komet ein gefrorener, untätiger Klumpen. Seine Bahn ist meist
          eine lange, schmale Ellipse, und beim Sturz nach innen wird er schneller. Innerhalb von
          etwa <strong>3 AE</strong> erwärmt ihn das Sonnenlicht so weit, dass Eis direkt zu Gas
          wird und Staub mitreißt. Gas und Staub bilden eine leuchtende Hülle um den Kern, die{" "}
          <strong>Koma</strong>, die größer werden kann als die Sonne — und dann die Schweife.
        </p>
        <ul>
          <li>Der <strong>Ionenschweif</strong> ist Gas, das vom Sonnenlicht ionisiert und vom Sonnenwind mit Hunderten km/s geradewegs zurückgeweht wird. Er ist dünn, gerade, oft bläulich und zeigt fast genau von der Sonne weg.</li>
          <li>Der <strong>Staubschweif</strong> wird sanfter vom Druck des Sonnenlichts geschoben. Die Körner behalten einen Teil der Bahnbewegung des Kometen, also krümmt sich der Schweif und bleibt zurück; er leuchtet gelblich im reflektierten Sonnenlicht.</li>
        </ul>
        <div className="formula">
          Schweife zeigen von der Sonne weg — nicht hinter den Kometen
          <span className="note">auf dem Rückweg fliegt ein Komet mit dem Schweif voran</span>
        </div>
        <p>
          Der Halleysche Komet kehrt etwa alle 76 Jahre zurück; zuletzt kam er 1986, wieder
          erscheinen wird er 2061. Jeder Vorbeiflug kostet einen Kometen eine dünne Eisschicht,
          darum nutzen sich Kometen über viele Umläufe ab.
        </p>

        <h2>Sternschnuppen und Meteorströme</h2>
        <p>
          Ein <strong>Meteor</strong> — eine Sternschnuppe — ist gar kein Stern, sondern ein
          Staubkorn, meist kleiner als ein Sandkorn, das mit 11 bis 72 km/s auf die Atmosphäre
          trifft. Es verdampft in 80 bis 120 km Höhe und hinterlässt eine kurze Spur leuchtender
          Luft. Die seltenen Brocken, die groß genug sind, um bis zum Boden zu überleben, sind{" "}
          <strong>Meteoriten</strong>.
        </p>
        <p>
          Kometen hinterlassen entlang ihrer ganzen Bahn Staubspuren. Wo eine solche Spur die
          Erdbahn kreuzt, pflügt die Erde jedes Jahr am selben Datum hindurch, und wir erleben
          einen <strong>Meteorstrom</strong>. Weil die Körner parallel fliegen, scheinen ihre
          Spuren von einem einzigen Punkt am Himmel auszustrahlen, dem <strong>Radianten</strong>{" "}
          — ein Perspektiveffekt, wie parallele Bahngleise, die sich am Horizont treffen.
        </p>
        <table>
          <thead>
            <tr><th>Strom</th><th>Maximum</th><th>Ursprungskörper</th></tr>
          </thead>
          <tbody>
            <tr><td>Quadrantiden</td><td>3.–4. Januar</td><td>Asteroid 2003 EH1, wahrscheinlich ein erloschener Komet</td></tr>
            <tr><td>Perseiden</td><td>12.–13. August</td><td>Komet 109P/Swift-Tuttle</td></tr>
            <tr><td>Orioniden</td><td>um den 21. Oktober</td><td>Komet 1P/Halley</td></tr>
            <tr><td>Geminiden</td><td>13.–14. Dezember</td><td>Asteroid 3200 Phaethon</td></tr>
          </tbody>
        </table>
        <div className="callout tip">
          <span className="co-title">Einen Meteorstrom beobachten</span>
          <p>
            Kein Teleskop nötig; es würde dein Blickfeld nur einengen. Geh weg von Straßenlaternen,
            leg dich hin, lass deine Augen sich zwanzig Minuten lang an die Dunkelheit gewöhnen und beobachte ein großes
            Stück Himmel. Nach Mitternacht steigen die Raten, weil deine Seite der Erde dann in
            Flugrichtung nach vorn zeigt — wie eine Windschutzscheibe, die mehr Regen abbekommt als
            die Heckscheibe.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Das Jahr eines Kometen",
      intro: (
        <>
          <p>
            Ein Komet auf einer elliptischen Bahn um die Sonne, im echten Keplerschen Rhythmus:
            langsam weit draußen, schnell nahe der Sonne. Die Bahnen von Erde und Jupiter sind zum
            Vergleich eingezeichnet. Seine beiden Schweife schalten sich ein, sobald er in die
            Reichweite der Sonnenwärme kommt; ihre Länge ist hier schematisch, ihre Richtung nicht.
          </p>
          <ul>
            <li>Beobachte, wohin die Schweife zeigen, während der Komet hereinkommt, um die Sonne schwingt und wieder abzieht.</li>
            <li>Erhöhe die Exzentrizität. Was passiert mit der Zeit, die er nahe der Sonne verbringt?</li>
            <li>Leg die größte Annäherung außerhalb von 3 AE: Bekommt der Komet noch Schweife?</li>
            <li>Lass die Bahn die Erdbahn kreuzen und schalte die Staubspur ein: Das ist ein Meteorstrom, der nur darauf wartet, stattzufinden.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wo liegt der Hauptgürtel der Asteroiden?",
        choices: [
          "Zwischen Mars und Jupiter",
          "Zwischen Erde und Mars",
          "Jenseits des Neptun",
          "Rund um die Sonnenoberfläche",
        ],
        answer: 0,
        explain: "Der Hauptgürtel liegt bei etwa 2,1–3,3 AE, zwischen den Bahnen von Mars und Jupiter.",
      },
      {
        q: "Wohin zeigt der Ionenschweif eines Kometen?",
        choices: [
          "Immer hinter den Kometen entlang seiner Bahn",
          "Zur Sonne hin",
          "Geradewegs von der Sonne weg",
          "Zur Erde hin",
        ],
        answer: 2,
        explain: "Der Sonnenwind weht das ionisierte Gas direkt von der Sonne weg — auf dem Rückweg fliegt ein Komet also mit dem Schweif voran.",
      },
      {
        q: "Warum bekommt ein Komet nur nahe der Sonne Koma und Schweife?",
        choices: [
          "Nur nahe der Sonne erwärmt das Sonnenlicht sein Eis genug, um es in Gas zu verwandeln",
          "Die Schwerkraft der Sonne zieht den Schweif aus ihm heraus",
          "Kometen gibt es nur nahe der Sonne",
          "Die Erdatmosphäre erzeugt die Schweife",
        ],
        answer: 0,
        explain: "Innerhalb von etwa 3 AE sublimiert das Eis und setzt Gas und Staub frei. Weit draußen ist der Kern ein gefrorener, untätiger Klumpen.",
      },
      {
        q: "Was ist eine Sternschnuppe?",
        choices: [
          "Ein Stern, der vom Himmel fällt",
          "Ein Komet, der die Erde trifft",
          "Ein Planet, der vor einem Stern vorbeizieht",
          "Ein kleines Staubkorn, das hoch in der Atmosphäre verglüht",
        ],
        answer: 3,
        explain: "Die meisten Meteore sind sandkorngroße Teilchen, die mit Dutzenden Kilometern pro Sekunde eintreten und in 80–120 km Höhe verdampfen.",
      },
      {
        q: "Warum gibt es Meteorströme jedes Jahr an denselben Tagen?",
        choices: [
          "Der Mond setzt jeden Monat Staub frei",
          "Die Erde kreuzt jedes Jahr an derselben Stelle ihrer Bahn die Staubspur eines Kometen",
          "Meteore sind nur in bestimmten Jahreszeiten sichtbar",
          "Die Sonne erzeugt sie in einem Jahreszyklus",
        ],
        answer: 1,
        explain: "Die Trümmer eines Kometen bleiben entlang seiner Bahn verteilt. Die Erde passiert den Kreuzungspunkt jedes Jahr am selben Datum — bei den Perseiden Mitte August.",
      },
    ],
  },
};

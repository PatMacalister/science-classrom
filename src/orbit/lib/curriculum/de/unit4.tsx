import type { LessonContentDe } from "../localize";

export const unit4De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "distance-and-brightness": {
    Theory: () => (
      <>
        <h2>Das jährliche Wackeln</h2>
        <p>
          Während die Erde um die Sonne läuft, scheint sich ein naher Stern ein wenig gegen viel
          weiter entfernte Sterne hinter ihm zu verschieben, und ein halbes Jahr später wieder
          zurück. Das ist die <strong>Parallaxe</strong>, derselbe Effekt wie dein Daumen, der
          springt, wenn du abwechselnd ein Auge schließt. Der Winkel ist winzig: Die Hälfte der
          gesamten Verschiebung, gemessen mit dem Erdbahnradius (1 AE) als Basis, ist der{" "}
          <strong>Parallaxenwinkel</strong> <em>p</em>.
        </p>
        <div className="formula">
          d = 1 ÷ p
          <span className="note">d in Parsec, p in Bogensekunden; 1 Parsec = 3,26 Lichtjahre = 206.265 AE</span>
        </div>
        <p>
          Die Einheit wurde erfunden, damit diese Formel einfach wird: Ein Stern mit einer
          Parallaxe von einer Bogensekunde ist ein <strong>Parsec</strong> entfernt. Kein Stern ist
          so nah. Proxima Centauri, der nächste, hat p = 0,768″ und ist damit 1,30 pc (4,24
          Lichtjahre) entfernt. Die erste Sternparallaxe, die des Sterns 61 Cygni, maß Friedrich
          Wilhelm Bessel 1838: etwa 0,3″, die Breite einer Münze aus 15 km Entfernung. Heute hat das
          europäische Weltraumteleskop Gaia die Parallaxen von mehr als einer Milliarde Sterne
          gemessen, die besten auf wenige Hunderttausendstel Bogensekunden genau.
        </p>

        <h2>Größenklassen: eine verkehrte Skala</h2>
        <p>
          Astronomen geben Helligkeiten in <strong>Größenklassen</strong> (Magnituden) an, einem
          System, das über 2.000 Jahre alt ist. Kleinere Zahlen bedeuten heller; die schwächsten
          Sterne, die du an einem dunklen Ort sehen kannst, haben etwa die 6. Größe. Die Skala ist
          logarithmisch: Ein Unterschied von 5 Größenklassen ist genau ein Faktor 100 in der
          Helligkeit, eine Größenklasse also ein Faktor von etwa 2,512.
        </p>
        <table>
          <thead>
            <tr><th>Objekt</th><th>Scheinbare Helligkeit m</th></tr>
          </thead>
          <tbody>
            <tr><td>Sonne</td><td>−26,7</td></tr>
            <tr><td>Vollmond</td><td>−12,7</td></tr>
            <tr><td>Venus in größtem Glanz</td><td>−4,9</td></tr>
            <tr><td>Sirius, hellster Stern am Nachthimmel</td><td>−1,46</td></tr>
            <tr><td>Wega</td><td>0,03</td></tr>
            <tr><td>Polarstern</td><td>1,98</td></tr>
            <tr><td>Grenze des bloßen Auges, dunkler Himmel</td><td>etwa 6</td></tr>
          </tbody>
        </table>

        <h2>Die wahre Helligkeit</h2>
        <p>
          Wie hell ein Stern aussieht, hängt von seiner wirklichen Strahlungsleistung und von seiner
          Entfernung ab. Licht verteilt sich auf die Oberfläche einer immer größeren Kugel, also
          nimmt seine Helligkeit mit dem Quadrat der Entfernung ab — das{" "}
          <strong>Abstandsquadratgesetz</strong>. Doppelt so weit, ein Viertel so hell. Um Sterne
          gerecht zu vergleichen, fragen Astronomen, wie hell jeder aus einer Normentfernung von
          10 Parsec erschiene. Das ist die <strong>absolute Helligkeit</strong> <em>M</em>:
        </p>
        <div className="formula">
          m − M = 5 · log₁₀(d ÷ 10 pc)
          <span className="note">die Sonne: m = −26,7, aber M = +4,83 — aus 10 pc wäre sie ein schwacher, gerade noch sichtbarer Stern</span>
        </div>
        <p>
          Sirius wirkt vor allem deshalb am hellsten, weil er nah ist (2,6 pc); seine absolute
          Helligkeit beträgt +1,4. Rigel wirkt etwas schwächer (m = 0,13), ist aber etwa 260 pc
          entfernt, und seine absolute Helligkeit von etwa −7 macht ihn zehntausende Male
          leuchtkräftiger als die Sonne.
        </p>

        <div className="callout note">
          <span className="co-title">Eine Leiter der Entfernungen</span>
          <p>
            Die Parallaxe reicht selbst für Gaia nur bis zu einigen tausend Parsec. Darüber hinaus
            nutzen Astronomen Sterne, deren wahre Helligkeit sie kennen — pulsierende Sterne namens
            Cepheiden und explodierende Weiße Zwerge — und vergleichen sie damit, wie hell sie
            erscheinen. Jede Sprosse dieser Entfernungsleiter wird an der darunter geeicht, und die
            Parallaxe ist die unterste Sprosse.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Das Parallaxen-Wackeln",
      intro: (
        <>
          <p>
            Links die Erde auf ihrer Bahn um die Sonne, von oben gesehen, mit einem nahen Stern
            daneben (nicht maßstäblich; der echte Stern wäre Hunderttausende AE entfernt). Rechts der
            Blick durchs Teleskop zu diesem Stern, mit dem fernen Hintergrund fest. Während die Erde
            umläuft, beschreibt der nahe Stern eine kleine Ellipse, deren Größe seine Parallaxe ist.
            Rechts ist 1″ etwa 80 Pixel breit gezeichnet. Darunter wählst du die wahre
            Strahlungsleistung des Sterns und siehst, wie hell er von hier aus erscheint.
          </p>
          <ul>
            <li>Stell die Entfernung auf 1,30 pc, Proxima Centauri. Wie weit wackelt der Stern?</li>
            <li>Schieb den Stern auf 10 pc, dann auf 100 pc. Was passiert jeweils mit der Parallaxe?</li>
            <li>Gib dem Stern die absolute Helligkeit der Sonne, 4,83. Bis zu welcher Entfernung wäre er mit bloßem Auge sichtbar?</li>
            <li>Verdopple die Entfernung und vergleiche die scheinbaren Helligkeiten. Wie viele Größenklassen sind ein Faktor 4?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Ein Stern hat eine Parallaxe von 0,1″. Wie weit ist er entfernt, in Parsec?",
        answer: 10,
        unit: "pc",
        tolerancePct: 1,
        hint: "d = 1 ÷ p, mit p in Bogensekunden.",
        explain: "1 ÷ 0,1 = 10 pc, also 32,6 Lichtjahre.",
      },
      {
        prompt: "Proxima Centauri hat eine Parallaxe von 0,768″. Wie weit ist er in Lichtjahren entfernt (1 pc = 3,26 Lj)?",
        answer: 4.24,
        unit: "Lj",
        tolerancePct: 1,
        hint: "Erst d = 1 ÷ p in Parsec, dann mit 3,26 multiplizieren.",
        explain: "1 ÷ 0,768 = 1,302 pc, und 1,302 × 3,26 = 4,24 Lichtjahre.",
      },
      {
        prompt: "Ein Stern hat die absolute Helligkeit M = −5 und ist 1.000 pc entfernt. Wie groß ist seine scheinbare Helligkeit?",
        answer: 5,
        unit: "mag",
        tolerancePct: 1,
        hint: "m = M + 5 · log₁₀(d ÷ 10). Hier ist d ÷ 10 = 100.",
        explain: "log₁₀(100) = 2, also m = −5 + 10 = 5: an einem dunklen Ort gerade noch mit bloßem Auge sichtbar.",
      },
      {
        prompt: "Ein Stern wird auf die doppelte Entfernung gerückt. Wie viel Prozent seiner früheren Helligkeit erreichen uns noch?",
        answer: 25,
        unit: "%",
        tolerancePct: 1,
        hint: "Die Helligkeit nimmt mit dem Quadrat der Entfernung ab.",
        explain: "(1/2)² = 1/4 = 25 %. Das sind 1,5 Größenklassen schwächer.",
      },
    ],
    quiz: [
      {
        q: "Was verursacht die jährliche Parallaxenverschiebung eines nahen Sterns?",
        choices: [
          "Die Eigenbewegung des Sterns durch den Raum",
          "Die wechselnde Position der Erde auf ihrer Bahn um die Sonne",
          "Die Lichtbrechung in der Atmosphäre",
          "Die Drehung der Milchstraße",
        ],
        answer: 1,
        explain: "Die Erdbahn liefert im Abstand eines halben Jahres zwei Blickpunkte, die 2 AE auseinanderliegen. Nahe Sterne verschieben sich gegen den fernen Hintergrund.",
      },
      {
        q: "Die Parallaxe eines Sterns beträgt 0,05″. Wie weit ist er entfernt?",
        choices: [
          "0,05 Parsec",
          "5 Parsec",
          "20 Parsec",
          "50 Parsec",
        ],
        answer: 2,
        explain: "d = 1 ÷ p = 1 ÷ 0,05 = 20 pc.",
      },
      {
        q: "Stern A hat die Helligkeit 1, Stern B die Helligkeit 6. Welcher ist heller, und um wie viel?",
        choices: [
          "A, um den Faktor 100",
          "B, um den Faktor 5",
          "A, um den Faktor 5",
          "B, um den Faktor 100",
        ],
        answer: 0,
        explain: "Kleinere Größenklassen sind heller, und 5 Größenklassen sind genau ein Faktor 100.",
      },
      {
        q: "Was beschreibt die absolute Helligkeit?",
        choices: [
          "Wie hell ein Stern von der Erde aus aussieht",
          "Die Größe des Sterns",
          "Die Temperatur des Sterns",
          "Wie hell der Stern aus einer Normentfernung von 10 Parsec aussähe",
        ],
        answer: 3,
        explain: "Stellt man jeden Stern in 10 pc Entfernung, fällt der Einfluss der Entfernung weg, und man vergleicht die wirkliche Leistung.",
      },
      {
        q: "Sirius ist der hellste Stern am Nachthimmel. Was ist der Hauptgrund?",
        choices: [
          "Er ist der leuchtkräftigste Stern der Galaxis",
          "Er ist einer der nächsten Sterne, nur 2,6 pc entfernt",
          "Er ist der heißeste Stern, den wir sehen können",
          "Er ist der größte Stern, den wir sehen können",
        ],
        answer: 1,
        explain: "Sirius ist etwa 25-mal so leuchtkräftig wie die Sonne — beachtlich, aber seinen Glanz verdankt er vor allem seiner Nähe.",
      },
    ],
  },

  /* ================================================================ */
  "hr-diagram": {
    Theory: () => (
      <>
        <h2>Zwei Zahlen pro Stern</h2>
        <p>
          Kennt man die Entfernung eines Sterns, ergibt seine scheinbare Helligkeit seine{" "}
          <strong>Leuchtkraft</strong> <em>L</em>, die gesamte abgestrahlte Leistung, meist in
          Einheiten der Sonnenleuchtkraft angegeben (L☉ = 3,83 × 10²⁶ W). Sein Spektrum liefert
          seine <strong>Oberflächentemperatur</strong>. Um 1910 trugen der Däne Ejnar Hertzsprung
          und der US-Amerikaner Henry Norris Russell unabhängig voneinander das eine gegen das
          andere auf. Traditionell läuft die Temperatur unten <em>rückwärts</em>, heiß links, und
          die Leuchtkraft an der Seite nach oben, logarithmisch.
        </p>

        <h2>Die Größe aus dem Diagramm</h2>
        <p>
          Jeder Quadratmeter einer Sternoberfläche strahlt proportional zu T⁴. Multipliziert mit
          der Oberfläche 4πR² ergibt das die Leuchtkraft. In Sonneneinheiten:
        </p>
        <div className="formula">
          L = R² · (T ÷ 5.772 K)⁴
          <span className="note">L und R in Sonneneinheiten; Linien gleichen Radius laufen diagonal durchs Diagramm</span>
        </div>
        <p>
          Ein kühler Stern mit sehr großer Leuchtkraft muss also riesig sein, und ein heißer Stern,
          der sehr lichtschwach ist, winzig. Das Diagramm misst Sterngrößen, die kein Teleskop
          direkt sehen könnte.
        </p>

        <h2>Drei Gruppen</h2>
        <ul>
          <li>
            <strong>Die Hauptreihe.</strong> Etwa 90 % der Sterne liegen auf einem Band von heiß,
            hell und blau oben links bis kühl, lichtschwach und rot unten rechts. Diese Sterne
            verschmelzen in ihren Kernen Wasserstoff zu Helium. Die Sonne ist einer von ihnen. Entlang
            der Hauptreihe entscheidet die <strong>Masse</strong>: Schwerere Sterne sind heißer und
            viel leuchtkräftiger, ungefähr L ∝ M<sup>3,5</sup>. Die meisten Sterne sind kleine Rote
            Zwerge wie Proxima Centauri, zu schwach, um sie ohne Teleskop zu sehen.
          </li>
          <li>
            <strong>Riesen und Überriesen.</strong> Oben rechts: kühl, aber sehr leuchtkräftig, also
            riesig. Arktur hat den 25-fachen Sonnenradius, Beteigeuze etwa den 750-fachen — an die
            Stelle der Sonne gesetzt, reichte er über die Marsbahn hinaus, weit in Richtung Jupiter.
            Das sind Sterne in einer späten Lebensphase.
          </li>
          <li>
            <strong>Weiße Zwerge.</strong> Unten links: heiß, aber lichtschwach, also winzig.
            Sirius B, der Begleiter des Sirius, ist 25.000 K heiß, aber nur etwa so groß wie die
            Erde. Das sind die freigelegten Kerne toter Sterne.
          </li>
        </ul>

        <div className="callout tip">
          <span className="co-title">Wo Sterne sind und wo man sie sieht</span>
          <p>
            Die hellen Sterne des Nachthimmels sind eine verzerrte Auswahl: Viele sind Riesen und
            heiße Hauptreihensterne, die man aus großer Ferne sieht. Unter den Sternen innerhalb von
            10 Parsec dagegen sind drei Viertel Rote Zwerge, und kein einziger davon ist mit bloßem
            Auge sichtbar.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Sterne einordnen",
      intro: (
        <>
          <p>
            Ein H-R-Diagramm mit echten Sternen und der Hauptreihe als Band. Gestrichelte Diagonalen
            markieren gleichen Radius. Stell eine Temperatur und einen Radius ein, und dein Stern
            landet dort, wo L = R² (T ÷ 5.772 K)⁴ ihn hinsetzt; das Labor sagt dir, zu welcher Gruppe
            er gehört, und zeichnet ihn maßstäblich neben die Sonne (soweit der Bildschirm es
            erlaubt). Wähle einen benannten Stern, um zu seinen Werten zu springen.
          </p>
          <ul>
            <li>Beginne bei der Sonne. Verdopple den Radius bei gleicher Temperatur: Um wie viel wächst L?</li>
            <li>Behalte den Sonnenradius und verdopple die Temperatur. Welche Änderung verschiebt den Stern weiter?</li>
            <li>Lade Beteigeuze und Sirius B. Erkläre aus ihren Positionen, warum der eine riesig und der andere winzig ist.</li>
            <li>Wandere die Hauptreihe von unten nach oben entlang. Was passiert dabei mit Temperatur und Größe?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was sind die beiden Achsen des Hertzsprung-Russell-Diagramms?",
        choices: [
          "Masse und Alter",
          "Entfernung und Helligkeit",
          "Oberflächentemperatur und Leuchtkraft",
          "Radius und Farbe",
        ],
        answer: 2,
        explain: "Die Temperatur läuft unten, heiß links, und die Leuchtkraft an der Seite nach oben, logarithmisch.",
      },
      {
        q: "Zwei Sterne haben dieselbe Temperatur, aber einer ist 100-mal so leuchtkräftig. Was folgt daraus?",
        choices: [
          "Sein Radius ist 10-mal größer",
          "Sein Radius ist 100-mal größer",
          "Er ist 100-mal näher",
          "Er ist innen heißer, aber gleich groß",
        ],
        answer: 0,
        explain: "Bei gleicher Temperatur gilt L ∝ R², 100-fache Leuchtkraft braucht also √100 = 10-fachen Radius.",
      },
      {
        q: "Wo im Diagramm findest du Weiße Zwerge?",
        choices: [
          "Oben rechts: kühl und sehr leuchtkräftig",
          "Oben links: heiß und sehr leuchtkräftig",
          "Unten rechts: kühl und lichtschwach",
          "Unten links: heiß, aber lichtschwach, also sehr klein",
        ],
        answer: 3,
        explain: "Weiße Zwerge sind heiß, aber nur etwa so groß wie die Erde, darum ist ihre Gesamtleistung klein.",
      },
      {
        q: "Was bestimmt, wo ein Stern auf der Hauptreihe sitzt?",
        choices: [
          "Sein Alter",
          "Seine Masse",
          "Seine Entfernung von uns",
          "Allein seine chemische Zusammensetzung",
        ],
        answer: 1,
        explain: "Auf der Hauptreihe sind massereichere Sterne heißer und viel leuchtkräftiger, ungefähr L ∝ M^3,5.",
      },
      {
        q: "Welche Art Stern ist in unserer Nachbarschaft am häufigsten?",
        choices: [
          "Rote Riesen",
          "Blaue Überriesen",
          "Rote Zwerge",
          "Sonnenähnliche Sterne",
        ],
        answer: 2,
        explain: "Etwa drei Viertel der Sterne innerhalb von 10 Parsec sind Rote Zwerge — und keiner davon ist mit bloßem Auge sichtbar.",
      },
    ],
  },

  /* ================================================================ */
  "stellar-lives": {
    Theory: () => (
      <>
        <h2>Ein Stern im Gleichgewicht</h2>
        <p>
          Jede Schicht eines Sterns wird von der Schwerkraft alles darunter Liegenden nach innen
          gezogen und vom Druck des heißen Gases darunter nach außen gedrückt. Halten sich beide die
          Waage, schrumpft der Stern weder noch bläht er sich auf: Er ist im{" "}
          <strong>hydrostatischen Gleichgewicht</strong>. Der Druck braucht Wärme, und die Wärme
          entweicht als Sternenlicht. Etwas muss sie ersetzen.
        </p>

        <h2>Der Ofen: Kernfusion</h2>
        <p>
          Im Kern der Sonne herrschen etwa <strong>15 Millionen K</strong> und die 150-fache Dichte
          von Wasser. Dort stoßen Wasserstoffkerne schnell genug zusammen, um zu verschmelzen. Über
          eine Kette von Schritten wird aus vier Wasserstoffkernen ein Heliumkern, der 0,7 %
          weniger Masse hat als die vier zusammen. Die fehlende Masse wird nach Einsteins E = mc² zu
          Energie:
        </p>
        <div className="formula">
          4 ¹H → ⁴He + Energie
          <span className="note">die Sonne setzt pro Sekunde etwa 600 Millionen Tonnen Wasserstoff um und verliert dabei 4 Millionen Tonnen Masse als Licht</span>
        </div>
        <p>
          Das Gleichgewicht regelt sich selbst. Erzeugte der Kern zu viel Energie, dehnte er sich
          aus und kühlte ab, und die Fusion verlangsamte sich; zu wenig, und er zöge sich zusammen,
          heizte sich auf und fusionierte schneller. Dieser Thermostat hält die Sonne Milliarden
          Jahre lang ruhig.
        </p>

        <h2>Warum große Sterne jung sterben</h2>
        <p>
          Ein massereicherer Stern hat mehr Brennstoff, aber seine stärkere Schwerkraft presst den
          Kern stärker zusammen, sodass der Kern viel heißer wird und die Fusion weit schneller
          abläuft. Die Leuchtkraft wächst ungefähr mit M<sup>3,5</sup>, der Brennstoff nur mit M.
          Die Lebensdauer auf der Hauptreihe ist Brennstoff geteilt durch Verbrauch:
        </p>
        <div className="formula">
          t ≈ 10 Milliarden Jahre × (M ÷ M☉)<sup>−2,5</sup>
          <span className="note">ein Stern mit 10 M☉ hält etwa 30 Millionen Jahre, ein Roter Zwerg mit 0,2 M☉ etwa eine Billion</span>
        </div>
        <p>
          Die Sonne hat etwa die Hälfte ihres 10 Milliarden Jahre langen Hauptreihenlebens hinter
          sich. Das Universum ist 13,8 Milliarden Jahre alt, also ist jeder je geborene Rote Zwerg
          noch auf der Hauptreihe, während die massereichsten Sterne nur wenige Millionen Jahre
          leuchten — nicht lange genug, damit auf ihren Planeten irgendetwas wachsen könnte.
        </p>

        <h2>Nach der Hauptreihe</h2>
        <p>
          Ist der Wasserstoff im Kern verbraucht, zieht sich der Kern zusammen und heizt sich auf,
          während in einer Schale um ihn herum weiter Wasserstoff brennt. Die äußeren Schichten
          blähen sich auf und kühlen ab: Der Stern wird zum <strong>Roten Riesen</strong>. Die Sonne
          schlägt diesen Weg in etwa 5 Milliarden Jahren ein und wird in den 2 bis 3 Milliarden Jahren
          danach auf rund den 200-fachen heutigen Radius anwachsen, Merkur
          und Venus verschlucken und vielleicht auch die Erde. Ihr Kern erreicht dann 100 Millionen
          K und verschmilzt Helium zu Kohlenstoff und Sauerstoff. Ein Stern wie die Sonne hört dort
          auf. Sterne über etwa <strong>8 Sonnenmassen</strong> verschmelzen weiter Kohlenstoff,
          Neon, Sauerstoff und Silizium, Schale in Schale wie eine Zwiebel, bis der Kern aus Eisen
          besteht — aus dem sich keine Energie mehr gewinnen lässt.
        </p>
        <div className="callout note">
          <span className="co-title">Du bist daraus gemacht</span>
          <p>
            Jedes Kohlenstoffatom in deinem Körper und jedes Sauerstoffatom, das du einatmest, wurde
            im Inneren eines Sterns verschmolzen, der lebte und starb, bevor die Sonne entstand. Nur
            Wasserstoff, der größte Teil des Heliums und eine Spur Lithium sind älter, aus dem Urknall
            selbst.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Ein Sternleben im Zeitraffer",
      intro: (
        <>
          <p>
            Wähle die Masse eines Sterns und lass sein Leben ablaufen. Links sein Weg im
            H-R-Diagramm, von der Hauptreihe bis zu seinem letzten Stadium. Rechts, wie die
            Lebensdauer auf der Hauptreihe mit der Masse sinkt, mit dem Alter des Universums markiert.
            Der Regler zeigt jeden beliebigen Moment im Leben des Sterns. Der Weg nach der Hauptreihe
            ist auf seine Hauptstadien vereinfacht; Lebensdauer und Leuchtkraft folgen den Gesetzen
            aus der Lektion, oberhalb von etwa 10 M☉ abgeflacht, wie bei echten massereichen Sternen.
          </p>
          <ul>
            <li>Lass die Sonne laufen. Wie lange bleibt sie auf der Hauptreihe, verglichen mit ihren Riesenstadien?</li>
            <li>Wähle 2 M☉ und 10 M☉. Prüfe ihre Lebensdauern mit t ≈ 10 Milliarden Jahre × M<sup>−2,5</sup>.</li>
            <li>Finde die kleinste Masse, bei der in einem 13,8 Milliarden Jahre alten Universum schon Sterne die Hauptreihe verlassen haben.</li>
            <li>Vergleiche das Ende eines Sterns mit 5 M☉ mit dem eines Sterns mit 15 M☉.</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Wie lange verbringt ein Stern mit 2 Sonnenmassen nach t ≈ 10 Milliarden Jahre × M^−2,5 auf der Hauptreihe? Antwort in Milliarden Jahren.",
        answer: 1.77,
        unit: "Mrd. Jahre",
        tolerancePct: 2,
        hint: "2^2,5 = 2² × √2 = 5,66.",
        explain: "10 ÷ 5,66 = 1,77 Milliarden Jahre — weniger als ein Fünftel des Hauptreihenlebens der Sonne.",
      },
      {
        prompt: "Wie lange verbringt ein Stern mit 10 Sonnenmassen auf der Hauptreihe? Antwort in Millionen Jahren.",
        answer: 31.6,
        unit: "Mio. Jahre",
        tolerancePct: 2,
        hint: "10^2,5 = 316. Teile 10 Milliarden Jahre dadurch.",
        explain: "10.000 Millionen Jahre ÷ 316 = 31,6 Millionen Jahre. Die Dinosaurier lebten länger als ein solcher Stern.",
      },
      {
        prompt: "Wie leuchtkräftig ist nach L ≈ M^3,5 (Sonneneinheiten) ein Hauptreihenstern mit 2 Sonnenmassen, verglichen mit der Sonne?",
        answer: 11.3,
        unit: "L☉",
        tolerancePct: 2,
        hint: "2^3,5 = 2³ × √2.",
        explain: "8 × 1,414 = 11,3. Doppelt so viel Brennstoff, über elfmal so schnell verbrannt.",
      },
    ],
    quiz: [
      {
        q: "Was hält einen Hauptreihenstern davon ab, unter seiner eigenen Schwerkraft zu kollabieren?",
        choices: [
          "Seine Drehung",
          "Der Druck heißen Gases, das durch die Fusion im Kern heiß gehalten wird",
          "Sein Magnetfeld",
          "Nichts; Sterne kollabieren ständig langsam",
        ],
        answer: 1,
        explain: "Hydrostatisches Gleichgewicht: Der Gasdruck hält der Schwerkraft in jeder Tiefe die Waage, und die Fusion im Kern ersetzt die Wärme, die als Licht entweicht.",
      },
      {
        q: "Woher stammt die Energie der Wasserstofffusion?",
        choices: [
          "Ein Heliumkern hat etwas weniger Masse als die vier Wasserstoffkerne, aus denen er entstand; der Unterschied wird zu Energie",
          "Aus der chemischen Verbrennung von Wasserstoff mit Sauerstoff",
          "Aus Reibung zwischen Atomen",
          "Aus der Schwerkraft, die den Stern nach innen zieht",
        ],
        answer: 0,
        explain: "Etwa 0,7 % der Masse verschwindet und wird als Energie frei, E = mc².",
      },
      {
        q: "Warum leben massereiche Sterne kürzer, obwohl sie mehr Brennstoff haben?",
        choices: [
          "Sie bestehen aus einer anderen Art Wasserstoff",
          "Sie verlieren bei ihrer Geburt den größten Teil ihres Brennstoffs",
          "Sie drehen sich schneller",
          "Ihre Leuchtkraft wächst viel schneller als ihr Brennstoff, also verbrauchen sie ihn früher",
        ],
        answer: 3,
        explain: "Die Leuchtkraft steigt ungefähr mit M^3,5, der Brennstoff mit M, also sinkt die Lebensdauer mit M^−2,5.",
      },
      {
        q: "Was wird aus der Sonne, wenn der Wasserstoff in ihrem Kern verbraucht ist?",
        choices: [
          "Ein Schwarzes Loch",
          "Ein Neutronenstern",
          "Ein Roter Riese",
          "Ein blauer Überriese",
        ],
        answer: 2,
        explain: "Der Kern zieht sich zusammen, eine wasserstoffbrennende Schale zündet, und die äußeren Schichten blähen sich auf etwa 200 Sonnenradien auf.",
      },
      {
        q: "Woher stammen Kohlenstoff und Sauerstoff in deinem Körper?",
        choices: [
          "Sie entstanden im Urknall",
          "Sie bildeten sich im Erdkern",
          "Sie stammen aus der heutigen Fusion der Sonne",
          "Sie wurden in früheren Sterngenerationen verschmolzen",
        ],
        answer: 3,
        explain: "Der Urknall erzeugte fast nur Wasserstoff und Helium. Schwerere Elemente wurden in Sternen geschmiedet, die vor der Entstehung der Sonne starben.",
      },
    ],
  },

  /* ================================================================ */
  "stellar-deaths": {
    Theory: () => (
      <>
        <h2>Sanfte Enden: Planetarische Nebel und Weiße Zwerge</h2>
        <p>
          Sterne mit anfangs bis zu etwa <strong>8 Sonnenmassen</strong> enden ruhig. In ihrem
          letzten Riesenstadium stoßen sie ihre äußeren Schichten in langsamen Winden und Pulsen ab.
          Der freigelegte heiße Kern bringt das sich ausdehnende Gas von innen zum Leuchten, und für
          einige zehntausend Jahre glüht es als <strong>Planetarischer Nebel</strong> — ein
          irreführender alter Name, denn mit Planeten hat er nichts zu tun. Der Ringnebel in der
          Leier ist einer.
        </p>
        <p>
          Was bleibt, ist ein <strong>Weißer Zwerg</strong>: ein Kern aus Kohlenstoff und
          Sauerstoff, typischerweise 0,6 Sonnenmassen in einer Kugel von der Größe der Erde. Dort
          findet keine Fusion statt; er kühlt einfach über Milliarden Jahre aus. Ein Teelöffel seiner
          Materie wöge eine bis mehrere Tonnen. Der Schwerkraft widersteht er nicht durch Hitze, sondern
          durch Elektronen, die sich nicht weiter zusammendrücken lassen, ein Quanteneffekt. Diese Stütze
          hat eine Grenze: Über etwa <strong>1,4 Sonnenmassen</strong>, der{" "}
          <strong>Chandrasekhar-Grenze</strong>, kann kein Weißer Zwerg existieren.
        </p>

        <h2>Gewaltsame Enden: der Kernkollaps</h2>
        <p>
          Ein Stern über etwa 8 Sonnenmassen baut einen Eisenkern auf. Eisen kann durch Fusion keine
          Energie freisetzen. Überschreitet der Kern 1,4 Sonnenmassen, stürzt er in weniger als einer
          Sekunde zusammen, von Erdgröße auf etwa 20 km. Elektronen werden in Protonen gepresst und
          bilden Neutronen, und der Kollaps stoppt abrupt. Der Rückprall, angetrieben von einer Flut
          von Neutrinos, schleudert den Rest des Sterns ins All: eine <strong>Supernova</strong>, die
          wochenlang eine ganze Galaxie überstrahlen kann. Der Krebsnebel ist der Überrest einer
          Supernova, die 1054 von der Erde aus gesehen wurde.
        </p>
        <div className="formula">
          Anfangsmasse → Überrest
          <span className="note">unter ~8 M☉: Weißer Zwerg · ~8–25 M☉: Neutronenstern · über ~25 M☉: meist ein Schwarzes Loch</span>
        </div>
        <p>
          Der übrig gebliebene Kern ist ein <strong>Neutronenstern</strong>: 1,4 bis etwa 2
          Sonnenmassen in einer Kugel von rund 20–25 km Durchmesser, etwa so groß wie eine Stadt. Ein
          Teelöffel davon wöge etwa eine Milliarde Tonnen. Viele drehen sich viele Male pro Sekunde
          und schwenken Radiostrahlen wie Leuchttürme durchs All; wir sehen sie als{" "}
          <strong>Pulsare</strong>. Im Zentrum des Krebsnebels sitzt einer, der sich 30-mal pro
          Sekunde dreht.
        </p>

        <h2>Schwarze Löcher</h2>
        <p>
          Oberhalb von etwa 2–3 Sonnenmassen halten selbst Neutronen nicht mehr stand. Der Kern
          stürzt grenzenlos zu einem <strong>Schwarzen Loch</strong> zusammen, einem Bereich, dessen
          Schwerkraft so stark ist, dass nicht einmal Licht aus dem Inneren einer Grenze namens{" "}
          <strong>Ereignishorizont</strong> entkommt. Sein Radius wächst mit der Masse:
        </p>
        <div className="formula">
          r<sub>s</sub> ≈ 2,95 km × (M ÷ M☉)
          <span className="note">ein Schwarzes Loch mit 10 M☉ hat einen Horizont von etwa 60 km Durchmesser — und ist unsichtbar, außer durch seine Wirkung auf die Umgebung</span>
        </div>
        <p>
          Wir finden Schwarze Löcher durch ihren Zug an Begleitsternen, durch die Röntgenstrahlung
          von Gas, das sich beim Hineinspiralen aufheizt, und seit 2015 durch die Gravitationswellen
          ihrer Verschmelzungen. Weit größere sitzen in den Zentren von Galaxien: Unseres enthält
          etwa 4 Millionen Sonnenmassen.
        </p>

        <div className="callout note">
          <span className="co-title">Die schwersten Elemente</span>
          <p>
            Gold, Platin und Uran entstehen vor allem, wenn Neutronensterne zusammenstoßen — ein
            Vorgang, der 2017 direkt beobachtet wurde —, und zum Teil in Supernovae. Das Gold in einem
            Ring wurde vor Milliarden Jahren in einem solchen Ereignis geschmiedet.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der Überrest entscheidet",
      intro: (
        <>
          <p>
            Wähle die Anfangsmasse eines Sterns und spiel seinen Tod ab. Ein massearmer Stern bläht
            sich auf und lässt seine äußeren Schichten sanft los; ein schwerer kollabiert und
            explodiert. Rechts wird der Überrest in der Größe mit der Erde oder mit einer 25 km
            großen Stadt verglichen, und das Labor rechnet aus, was ein Teelöffel davon wöge. Die
            Massengrenzen sind Näherungen; echte Sterne verlieren Masse durch Winde, und Begleiter
            können den Ausgang ändern.
          </p>
          <ul>
            <li>Beginne mit der Sonne. Wie massereich ist der Weiße Zwerg, den sie hinterlässt, und wo bleibt der Rest?</li>
            <li>Finde die Anfangsmasse, bei der der Überrest vom Weißen Zwerg zum Neutronenstern wechselt.</li>
            <li>Vergleiche einen Teelöffel Weißer Zwerg mit einem Teelöffel Neutronenstern.</li>
            <li>Geh auf 40 Sonnenmassen. Wie groß ist der Ereignishorizont des Schwarzen Lochs?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was bleibt nach ihrem Riesenstadium von der Sonne übrig?",
        choices: [
          "Ein Weißer Zwerg, in einem kurzlebigen Planetarischen Nebel",
          "Ein Neutronenstern",
          "Ein Schwarzes Loch",
          "Überhaupt nichts",
        ],
        answer: 0,
        explain: "Die Sonne liegt weit unter 8 Sonnenmassen. Sie wird ihre äußeren Schichten abstoßen und einen Weißen Zwerg aus Kohlenstoff und Sauerstoff mit etwa der Hälfte ihrer Masse hinterlassen.",
      },
      {
        q: "Warum kann ein Weißer Zwerg nicht schwerer sein als etwa 1,4 Sonnenmassen?",
        choices: [
          "Er würde wieder Wasserstoff fusionieren",
          "Oberhalb dieser Grenze können die Elektronen der Schwerkraft nicht mehr standhalten, und er kollabiert",
          "Er würde zu schnell abkühlen",
          "Schwerere Weiße Zwerge wären zu hell, um sie zu sehen",
        ],
        answer: 1,
        explain: "Die Chandrasekhar-Grenze: Der Entartungsdruck der Elektronen hat ein Maximum, und über etwa 1,4 Sonnenmassen gewinnt die Schwerkraft.",
      },
      {
        q: "Was löst den Kollaps aus, der einen massereichen Stern beendet?",
        choices: [
          "Er stößt mit einem Begleitstern zusammen",
          "Seine äußeren Schichten werden zu schwer",
          "Sein Kern wird zu Eisen, das durch Fusion keine Energie freisetzen kann",
          "Er dreht sich zu schnell",
        ],
        answer: 2,
        explain: "Fusion bis zum Eisen setzt Energie frei, Eisen nicht. Ohne neue Energie kollabiert der Eisenkern, sobald er etwa 1,4 Sonnenmassen überschreitet.",
      },
      {
        q: "Wie groß ist ein Neutronenstern ungefähr?",
        choices: [
          "Etwa so groß wie die Sonne",
          "Etwa so groß wie die Erde",
          "Etwa so groß wie der Mond",
          "Etwa 20–25 km im Durchmesser, so groß wie eine Stadt",
        ],
        answer: 3,
        explain: "Ein Neutronenstern packt 1,4 oder mehr Sonnenmassen in eine Kugel von einigen zehn Kilometern — dichter als ein Atomkern.",
      },
      {
        q: "Was ist der Ereignishorizont eines Schwarzen Lochs?",
        choices: [
          "Die Oberfläche des kollabierten Sterns",
          "Die Grenze, innerhalb derer nicht einmal Licht entkommen kann",
          "Der Gasring um das Schwarze Loch",
          "Der Abstand, ab dem seine Schwerkraft aufhört",
        ],
        answer: 1,
        explain: "Sein Radius beträgt etwa 2,95 km pro Sonnenmasse. Außerhalb davon verhält sich die Schwerkraft wie die jedes anderen Körpers gleicher Masse.",
      },
    ],
  },
};

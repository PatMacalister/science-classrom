import type { LessonContentDe } from "../localize";

export const unit2De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "keplers-laws": {
    Theory: () => (
      <>
        <h2>Ein Problem mit dem Mars</h2>
        <p>
          Zweitausend Jahre lang nahmen Astronomen an, dass himmlische Bewegung aus vollkommenen
          Kreisen bestehen müsse. Um 1600 vermaß der dänische Astronom Tycho Brahe die
          Planetenpositionen mit bloßem Auge genauer als irgendwer vor ihm. Sein Assistent Johannes
          Kepler versuchte jahrelang, Tychos Marspositionen mit Kreisen nachzubilden, und lag
          immer um 8 Bogenminuten daneben — etwa ein Viertel der Mondbreite. Er vertraute den
          Daten mehr als der Tradition, warf die Kreise hinaus und fand drei Gesetze, die bis heute
          gelten.
        </p>

        <h2>Erstes Gesetz: Bahnen sind Ellipsen</h2>
        <p>
          Jeder Planet bewegt sich auf einer <strong>Ellipse</strong>, in deren einem{" "}
          <strong>Brennpunkt</strong> die Sonne steht — nicht im Mittelpunkt. Eine Ellipse wird
          durch zwei Zahlen beschrieben: ihre <strong>große Halbachse</strong> <em>a</em>, den
          halben längsten Durchmesser, der zugleich der mittlere Abstand des Planeten ist; und ihre{" "}
          <strong>Exzentrizität</strong> <em>e</em>, die angibt, wie gestreckt sie ist, von 0 (ein
          Kreis) bis gegen 1 (eine lange, dünne Zigarre).
        </p>
        <div className="formula">
          Perihel = a(1 − e)    Aphel = a(1 + e)
          <span className="note">kleinster und größter Abstand von der Sonne</span>
        </div>
        <p>
          Die meisten Planetenbahnen sind fast kreisförmig: Die Exzentrizität der Erde beträgt
          0,017, ihr Abstand zur Sonne schwankt also nur um ±1,7 %, zwischen 147,1 und 152,1
          Millionen km. Die des Merkur beträgt 0,21, die des Mars 0,09 — genau die Streckung, die
          Kepler aufspürte. Kometen sind das Extrem: Die Bahn des Halleyschen Kometen hat
          e = 0,97 und reicht von innerhalb der Venusbahn bis jenseits der Neptunbahn.
        </p>

        <h2>Zweites Gesetz: gleiche Flächen in gleichen Zeiten</h2>
        <p>
          Zieh eine Linie von der Sonne zum Planeten. Während der Planet sich bewegt, überstreicht
          diese Linie <strong>in gleichen Zeiten gleiche Flächen</strong>. Nahe der Sonne ist die
          Linie kurz, also muss der Planet schnell sein, um dieselbe Fläche zu überstreichen; fern
          der Sonne kriecht er.
        </p>
        <div className="formula">
          v<sub>Perihel</sub> ÷ v<sub>Aphel</sub> = (1 + e) ÷ (1 − e)
          <span className="note">Erde: 30,3 km/s Anfang Januar, 29,3 km/s Anfang Juli</span>
        </div>
        <p>
          Das merkt man sogar am Kalender. Die Erde ist im Januar der Sonne am nächsten und dann
          am schnellsten, darum legt sie die Hälfte ihrer Bahn von der Tagundnachtgleiche im September
          bis zu der im März in etwa 179 Tagen zurück, braucht für die andere
          Hälfte aber etwa 186 Tage. Das Sommerhalbjahr der Nordhalbkugel ist eine Woche länger als
          das der Südhalbkugel.
        </p>

        <h2>Drittes Gesetz: P² = a³</h2>
        <p>
          Je weiter draußen ein Planet kreist, desto länger dauert sein Jahr — und zwar nicht nur
          proportional. Kepler fand, dass das Quadrat der Umlaufzeit mit der dritten Potenz des
          Abstands wächst. Mit der Umlaufzeit <em>P</em> in Jahren und der großen Halbachse{" "}
          <em>a</em> in AE gilt für alles, was die Sonne umkreist:
        </p>
        <div className="formula">
          P² = a³
          <span className="note">Jupiter: a = 5,20 AE, also P = 5,20<sup>1,5</sup> = 11,9 Jahre</span>
        </div>
        <table>
          <thead>
            <tr><th>Planet</th><th>a (AE)</th><th>a³</th><th>P (Jahre)</th><th>P²</th></tr>
          </thead>
          <tbody>
            <tr><td>Merkur</td><td>0,387</td><td>0,058</td><td>0,241</td><td>0,058</td></tr>
            <tr><td>Erde</td><td>1,000</td><td>1,000</td><td>1,000</td><td>1,000</td></tr>
            <tr><td>Mars</td><td>1,524</td><td>3,54</td><td>1,881</td><td>3,54</td></tr>
            <tr><td>Jupiter</td><td>5,203</td><td>140,8</td><td>11,86</td><td>140,7</td></tr>
            <tr><td>Saturn</td><td>9,537</td><td>867</td><td>29,46</td><td>868</td></tr>
            <tr><td>Neptun</td><td>30,07</td><td>27.190</td><td>164,8</td><td>27.160</td></tr>
          </tbody>
        </table>
        <p>
          Das dritte Gesetz ist ein kosmisches Messwerkzeug: Miss die Umlaufzeit eines Körpers,
          und du kennst seinen Abstand. Newton zeigte später, dass die vollständige Fassung die
          Masse des umkreisten Körpers enthält — so wiegt dieselbe Regel Sterne, Planeten mit
          Monden und das Schwarze Loch im Zentrum unserer Galaxis.
        </p>

        <div className="callout note">
          <span className="co-title">Der Bahn ist der Planet egal</span>
          <p>
            Im dritten Gesetz kommt die Masse des Planeten nicht vor. Ein Staubkorn und Jupiter im
            selben Abstand brauchen gleich lange für einen Umlauf. Den Takt gibt die Masse der
            Sonne vor.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Gleiche Flächen, gleiche Zeiten",
      intro: (
        <>
          <p>
            Ein Planet auf einer Ellipse, die Sonne in einem Brennpunkt. In jedem festen
            Zeitabschnitt malt er einen Sektor von der Sonne bis zu seiner Bahn: Sieh zu, wie die
            Sektoren nahe dem Aphel lang und dünn, nahe dem Perihel kurz und dick ausfallen — und
            trotzdem immer dieselbe Fläche haben. Rechts Abstand und Umlaufzeit aller Planeten auf
            logarithmischen Achsen, deine Bahn als beweglicher Punkt. Die Animation läuft mit einem
            Umlauf pro 12 Sekunden, egal wie lang die Umlaufzeit ist: Der Tempowechsel entlang der
            Bahn ist echt, das Gesamttempo nicht.
          </p>
          <ul>
            <li>Beginne mit einem Kreis (e = 0). Sind alle Sektoren gleich?</li>
            <li>Strecke auf e = 0,6. Vergleiche die Geschwindigkeiten in Perihel und Aphel mit (1 + e) ÷ (1 − e).</li>
            <li>Verschiebe die große Halbachse von 1 AE auf 4 AE. Wie viel länger wird das Jahr?</li>
            <li>Wähle die Vorlage Halley. Warum verbringt ein Komet so wenig Zeit nahe der Sonne?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Ein Asteroid umkreist die Sonne mit einer großen Halbachse von 4,0 AE. Wie groß ist seine Umlaufzeit in Jahren?",
        answer: 8,
        unit: "Jahre",
        tolerancePct: 1,
        hint: "P² = a³, also P = a^1,5 = √(a³).",
        explain: "a³ = 64, und √64 = 8. Der Asteroid braucht 8 Jahre für einen Umlauf.",
      },
      {
        prompt: "Ein Körper braucht 27 Jahre für einen Umlauf um die Sonne. Wie groß ist seine große Halbachse in AE?",
        answer: 9,
        unit: "AE",
        tolerancePct: 1,
        hint: "a³ = P², also a = P^(2/3): Quadriere die Umlaufzeit und zieh dann die dritte Wurzel.",
        explain: "P² = 729, und die dritte Wurzel aus 729 ist 9. Der Körper kreist in 9 AE, nahe am Abstand des Saturn.",
      },
      {
        prompt: "Der Halleysche Komet hat eine große Halbachse von 17,8 AE. Wie groß ist seine Umlaufzeit in Jahren?",
        answer: 75.1,
        unit: "Jahre",
        tolerancePct: 2,
        hint: "P = 17,8^1,5 = 17,8 × √17,8.",
        explain: "√17,8 = 4,22, und 17,8 × 4,22 = 75,1 Jahre — die berühmte Wiederkehr alle 75 bis 76 Jahre.",
      },
    ],
    quiz: [
      {
        q: "Wo steht die Sonne in der elliptischen Bahn eines Planeten?",
        choices: [
          "Im Mittelpunkt der Ellipse",
          "In einem Brennpunkt der Ellipse",
          "Auf der Ellipse selbst",
          "Sie wandert zwischen den beiden Brennpunkten hin und her",
        ],
        answer: 1,
        explain: "Keplers erstes Gesetz: Jede Bahn ist eine Ellipse mit der Sonne in einem Brennpunkt. Der andere Brennpunkt ist leer.",
      },
      {
        q: "Wo auf seiner Bahn ist ein Planet am schnellsten?",
        choices: [
          "Im Aphel, am weitesten von der Sonne entfernt",
          "Auf halbem Weg zwischen Perihel und Aphel",
          "Er ist überall gleich schnell",
          "Im Perihel, der Sonne am nächsten",
        ],
        answer: 3,
        explain: "Gleiche Flächen in gleichen Zeiten: Nahe der Sonne ist die Linie zum Planeten kurz, also muss er mehr Weg zurücklegen, um dieselbe Fläche zu überstreichen.",
      },
      {
        q: "Eine Bahn hat die Exzentrizität 0,5. Wie viel schneller ist der Planet im Perihel als im Aphel?",
        choices: [
          "Dreimal so schnell",
          "1,5-mal so schnell",
          "Doppelt so schnell",
          "Gleich schnell",
        ],
        answer: 0,
        explain: "v_P ÷ v_A = (1 + e) ÷ (1 − e) = 1,5 ÷ 0,5 = 3.",
      },
      {
        q: "Ein Planet kreist viermal so weit von der Sonne entfernt wie die Erde (a = 4 AE). Wie lang ist sein Jahr?",
        choices: [
          "4 Jahre",
          "8 Jahre",
          "16 Jahre",
          "64 Jahre",
        ],
        answer: 1,
        explain: "P² = a³ = 64, also P = 8 Jahre — doppelt so lang, wie einfache Proportionalität vermuten ließe.",
      },
      {
        q: "Was sagt Keplers drittes Gesetz über ein Staubkorn und Jupiter im selben Abstand?",
        choices: [
          "Das Staubkorn kreist viel schneller, weil es leichter ist",
          "Jupiter kreist schneller, weil seine Schwerkraft stärker ist",
          "Beide brauchen gleich lange, weil die Umlaufzeit von der Masse der Sonne abhängt, nicht von ihrer eigenen",
          "Das Staubkorn kann in diesem Abstand nicht kreisen",
        ],
        answer: 2,
        explain: "Die Masse des Planeten kommt in P² = a³ nicht vor. Die Masse der Sonne gibt allem, was sie umkreist, den Takt vor.",
      },
    ],
  },

  /* ================================================================ */
  "gravity-and-orbits": {
    Theory: () => (
      <>
        <h2>Eine Kraft für den Apfel und den Mond</h2>
        <p>
          Kepler beschrieb, wie sich die Planeten bewegen, aber nicht, warum. Das Warum lieferte
          Newton 1687: Jede Masse zieht jede andere Masse an, mit einer Kraft, die mit beiden
          Massen wächst und mit dem Quadrat ihres Abstands abnimmt.
        </p>
        <div className="formula">
          F = G · M · m ÷ r²
          <span className="note">G = 6,674 × 10⁻¹¹ N·m²/kg² — doppelter Abstand, ein Viertel der Anziehung</span>
        </div>
        <p>
          Für einen Körper in der Nähe eines Planeten ist die nützliche Größe <strong>GM</strong>,
          die Masse des Planeten mal G. Für die Erde beträgt sie 3,986 × 10¹⁴ m³/s², und an der
          Oberfläche (r = 6.371 km) ergibt sie die bekannten 9,81 m/s². Newtons Triumph war der
          Nachweis, dass derselbe Zug, der einen Apfel fallen lässt, auch die Bahn des Mondes
          krümmt — und dass Keplers drei Gesetze sich mathematisch daraus ergeben.
        </p>

        <h2>Die Kanone auf dem Berg</h2>
        <p>
          Newton veranschaulichte die Idee mit einem Gedankenexperiment. Stell eine Kanone auf
          einen Berg, so hoch, dass die Luft keine Rolle spielt, und feuere waagerecht. Eine
          langsame Kugel krümmt sich nach unten und landet in der Nähe. Eine schnellere landet
          weiter weg. Aber die Erde ist rund: Ihre Oberfläche fällt auf je 8 km um etwa 5 m ab.
          Feuere mit etwa <strong>8 km/s</strong>, und in der einen Sekunde, in der die Kugel 5 m
          fällt, fliegt sie auch 8 km seitwärts — der Boden ist genauso weit weggesunken. Die Kugel
          fällt immer weiter und verfehlt die Erde immer wieder. Sie ist in einer Umlaufbahn.
        </p>
        <div className="formula">
          v<sub>Kreis</sub> = √(GM ÷ r)
          <span className="note">in 400 km Höhe (die ISS): r = 6.771 km, v = 7,67 km/s, eine Runde alle 92 Minuten</span>
        </div>
        <p>
          Schneller als das, und die Bahn wird zu einer Ellipse, die auf der anderen Seite der Erde
          höher steigt. Noch schneller, und die Kugel kommt nie zurück. Diese Schwelle ist die{" "}
          <strong>Fluchtgeschwindigkeit</strong>, genau √2-mal so groß wie die
          Kreisbahngeschwindigkeit im selben Abstand:
        </p>
        <div className="formula">
          v<sub>Flucht</sub> = √(2GM ÷ r) = √2 · v<sub>Kreis</sub>
          <span className="note">von der Erdoberfläche: 11,2 km/s; aus 400 km Höhe: 10,9 km/s</span>
        </div>
        <p>
          Höhere Bahnen sind langsamer und dauern länger, genau wie Keplers drittes Gesetz sagt.
          GPS-Satelliten in 20.200 km Höhe fliegen mit 3,9 km/s und umrunden die Erde zweimal am
          Tag. In 35.786 km Höhe dauert eine Kreisbahn genau einen Sterntag, darum steht ein
          Satellit dort immer über demselben Punkt des Äquators — die{" "}
          <strong>geostationäre Bahn</strong> der Fernseh- und Wettersatelliten.
        </p>

        <h2>Warum Astronauten schweben</h2>
        <p>
          In der Höhe der Internationalen Raumstation ist die Schwerkraft noch etwa{" "}
          <strong>89 %</strong> so stark wie am Boden. Astronauten schweben nicht, weil die
          Schwerkraft fehlt, sondern weil sie und ihre Station gemeinsam fallen, ständig und gleich
          schnell. Nichts drückt von unten gegen ihre Füße, also fühlen sie sich schwerelos. Dasselbe
          spürst du für einen Augenblick am höchsten Punkt eines Trampolinsprungs oder auf der
          Kuppe einer Achterbahn. Physiker nennen das <strong>freien Fall</strong>, und eine
          Umlaufbahn ist ein freier Fall, der nie endet.
        </p>

        <div className="callout tip">
          <span className="co-title">Start nach Osten</span>
          <p>
            Die Erddrehung trägt eine Startrampe am Äquator mit 465 m/s nach Osten — ein
            kostenloser Vorsprung auf dem Weg zu den 7,7 km/s, die eine Rakete braucht. Deshalb
            starten die meisten Raketen nach Osten, und deshalb liegen Weltraumbahnhöfe so nah am
            Äquator, wie es ihr Land erlaubt: Kourou in Französisch-Guayana bei 5° N, Cape
            Canaveral bei 28,5° N.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Newtons Berg",
      intro: (
        <>
          <p>
            Eine Kanone auf einem Berg, der bis in die gewählte Höhe reicht, feuert waagerecht. In
            diesem Modell gibt es keine Luft, also bremst nichts die Kugel außer der Schwerkraft,
            berechnet aus der echten Masse und dem echten Radius der Erde. Jeder Schuss hinterlässt
            seine Spur, so kannst du bis zu fünf vergleichen. Der Berg ist absurd, die Physik nicht.
            Für höhere Bahnen läuft die Zeit schneller, damit jeder Schuss nur ein paar Sekunden
            dauert.
          </p>
          <ul>
            <li>Feuere aus 400 km Höhe mit 5 km/s, dann mit 7 km/s. Wo landet jeweils die Kugel?</li>
            <li>Finde die Geschwindigkeit für eine Kreisbahn und vergleiche sie mit der Anzeige der Kreisbahngeschwindigkeit.</li>
            <li>Versuch es etwas schneller, dann viel schneller. Ab wann entkommt die Kugel für immer?</li>
            <li>Wechsle zur geostationären Höhe. Warum ist die Kreisbahngeschwindigkeit dort so viel kleiner?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "GM der Erde beträgt 3,986 × 10¹⁴ m³/s². Wie groß ist die Kreisbahngeschwindigkeit in 400 km Höhe, wo r = 6.771 km ist? Antwort in km/s.",
        answer: 7.67,
        unit: "km/s",
        tolerancePct: 1,
        hint: "v = √(GM ÷ r), mit r in Metern: 6,771 × 10⁶ m.",
        explain: "3,986 × 10¹⁴ ÷ 6,771 × 10⁶ = 5,887 × 10⁷ m²/s², die Wurzel daraus ist 7.673 m/s = 7,67 km/s.",
      },
      {
        prompt: "Wie groß ist die Fluchtgeschwindigkeit von der Erdoberfläche (r = 6.371 km, GM = 3,986 × 10¹⁴ m³/s²)? Antwort in km/s.",
        answer: 11.19,
        unit: "km/s",
        tolerancePct: 1,
        hint: "v_Flucht = √(2GM ÷ r).",
        explain: "2 × 3,986 × 10¹⁴ ÷ 6,371 × 10⁶ = 1,251 × 10⁸ m²/s², die Wurzel daraus ist 11.186 m/s ≈ 11,2 km/s.",
      },
      {
        prompt: "Die Internationale Raumstation fliegt mit 7,67 km/s auf einem Kreis mit dem Radius 6.771 km. Wie viele Minuten dauert ein Umlauf?",
        answer: 92.4,
        unit: "min",
        tolerancePct: 1,
        hint: "Umlaufzeit = Umfang ÷ Geschwindigkeit = 2πr ÷ v.",
        explain: "2π × 6.771 km = 42.543 km, und 42.543 ÷ 7,67 = 5.547 s = 92,4 Minuten. Astronauten sehen etwa 16 Sonnenaufgänge am Tag.",
      },
    ],
    quiz: [
      {
        q: "Die Schwerkraft zwischen zwei Massen hängt vom Abstand ab. Was passiert mit der Anziehung, wenn sich der Abstand verdoppelt?",
        choices: [
          "Sie halbiert sich",
          "Sie verdoppelt sich",
          "Sie bleibt gleich",
          "Sie sinkt auf ein Viertel",
        ],
        answer: 3,
        explain: "Die Schwerkraft folgt einem Abstandsquadratgesetz: F ∝ 1/r². Doppelter Abstand ergibt (1/2)² = 1/4 der Kraft.",
      },
      {
        q: "Was bringt die Kanonenkugel in Newtons Gedankenexperiment in eine Umlaufbahn, statt sie landen zu lassen?",
        choices: [
          "Sie fliegt so schnell seitwärts, dass sich die Erdoberfläche unter ihr so schnell wegkrümmt, wie sie fällt",
          "Sie steigt über die Schwerkraft der Erde hinaus",
          "Die Kanone schießt sie steil nach oben",
          "Die Luft hält sie oben",
        ],
        answer: 0,
        explain: "Die Kugel hört nie auf zu fallen. Bei etwa 8 km/s nahe der Erde krümmt sich der Boden so schnell weg, wie die Kugel sinkt, also verfehlt sie ihn immer wieder.",
      },
      {
        q: "Warum schweben Astronauten auf der ISS?",
        choices: [
          "Im Weltraum gibt es keine Schwerkraft",
          "Die Schwerkraft in 400 km Höhe ist zu schwach, um sie zu bemerken",
          "Sie und die Station fallen gemeinsam frei, also drückt nichts gegen sie",
          "Die Station dreht sich, um die Schwerkraft aufzuheben",
        ],
        answer: 2,
        explain: "Die Schwerkraft an der ISS beträgt noch etwa 89 % des Werts am Boden. Alles fällt gemeinsam, nichts drückt zurück: Das ist Schwerelosigkeit.",
      },
      {
        q: "Wie verhält sich die Fluchtgeschwindigkeit zur Kreisbahngeschwindigkeit im selben Abstand?",
        choices: [
          "Sie sind gleich",
          "Die Fluchtgeschwindigkeit ist √2-mal, also etwa 1,41-mal so groß",
          "Die Fluchtgeschwindigkeit ist doppelt so groß",
          "Die Fluchtgeschwindigkeit ist kleiner",
        ],
        answer: 1,
        explain: "v_Flucht = √(2GM/r) und v_Kreis = √(GM/r), ihr Verhältnis ist also immer √2.",
      },
      {
        q: "Warum kreisen geostationäre Satelliten so weit draußen, in 35.786 km Höhe?",
        choices: [
          "Nur dort dauert ein Umlauf genau einen Tag, sodass sie über einem Punkt des Äquators stehen bleiben",
          "Weiter innen würden sie den Mond treffen",
          "Höher können Raketen nicht fliegen",
          "Unterhalb dieser Höhe gibt es überhaupt keinen Luftwiderstand",
        ],
        answer: 0,
        explain: "Höhere Bahnen dauern länger. Bei genau diesem Radius passt die Umlaufzeit zur Erddrehung, sodass der Satellit über demselben Ort steht.",
      },
    ],
  },
};

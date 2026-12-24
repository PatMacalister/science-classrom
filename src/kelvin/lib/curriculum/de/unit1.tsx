import type { LessonContentDe } from "../localize";

export const unit1De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  conduction: {
    Theory: () => (
      <>
        <h2>Energie weiterreichen</h2>
        <p>
          Halte ein Ende eines Metalllöffels in heiße Suppe, und das andere Ende wird warm, obwohl
          sich kein Metall bewegt hat. Die schnell zitternden Atome am heißen Ende stoßen ihre
          Nachbarn an, diese wieder ihre, und die Energie wandert den Löffel entlang. Das ist
          <strong> Wärmeleitung</strong>: Wärmetransport durch Materie, die selbst an ihrem Platz
          bleibt. In Metallen tragen vor allem die freien Elektronen die Energie, deshalb sind gute elektrische
          Leiter auch gute Wärmeleiter.
        </p>

        <h2>Das Fouriersche Gesetz</h2>
        <p>
          Joseph Fourier fasste die Wärmeleitung Anfang des 19. Jahrhunderts in eine Formel. Der
          Wärmestrom durch eine ebene Platte, also die Wärme pro Sekunde, wächst mit der Fläche und
          mit der Temperaturdifferenz und sinkt mit der Dicke:
        </p>
        <div className="formula">
          P = λ · A · ΔT / d
          <span className="note">P in Watt, A in m², d in m, λ (Wärmeleitfähigkeit) in W/(m·K)</span>
        </div>
        <p>Die Stoffkonstante λ überspannt mehr als vier Zehnerpotenzen:</p>
        <table>
          <thead>
            <tr><th>Stoff</th><th>λ in W/(m·K)</th></tr>
          </thead>
          <tbody>
            <tr><td>Kupfer</td><td>400</td></tr>
            <tr><td>Aluminium</td><td>235</td></tr>
            <tr><td>Stahl</td><td>50</td></tr>
            <tr><td>Beton</td><td>2,1</td></tr>
            <tr><td>Glas</td><td>1,0</td></tr>
            <tr><td>Ziegel, Wasser</td><td>0,6</td></tr>
            <tr><td>Nadelholz</td><td>0,13</td></tr>
            <tr><td>Mineralwolle</td><td>0,035</td></tr>
            <tr><td>Ruhende Luft</td><td>0,026</td></tr>
          </tbody>
        </table>
        <p>
          Ruhende Luft ist einer der besten Dämmstoffe überhaupt. Wolle, Daunen, Schaumstoff und
          Doppelverglasung funktionieren alle gleich: Sie halten Luft in Kammern fest, die zu klein
          sind, als dass sie zirkulieren könnte. Das Material selbst ist vor allem dazu da, die Luft
          an der Bewegung zu hindern.
        </p>

        <h2>Warum sich Metall kalt anfühlt</h2>
        <p>
          Ein Stahlgeländer und eine Holzbank, die die ganze Nacht im selben Raum standen, haben
          dieselbe Temperatur. Der Stahl fühlt sich trotzdem viel kälter an. Deine Haut ist mit etwa
          33&nbsp;°C wärmer als beide und verliert bei Berührung Wärme. Stahl führt diese Wärme schnell
          ab, die Hautoberfläche kühlt also fast auf die Temperatur des Stahls ab; Holz führt sie
          langsam ab, und die Haut bleibt warm. Die Nerven melden die Temperatur der Haut, nicht die
          des Gegenstands. Die Hand ist ein schlechtes Thermometer und ein guter Wärmestrommesser.
        </p>

        <h2>Schichten addieren sich wie Widerstände</h2>
        <p>
          Für eine Wand drehen Bauleute das Fouriersche Gesetz um. Jede Schicht bekommt einen
          <strong> Wärmedurchlasswiderstand</strong> R = d / λ, in m²·K/W, und die Widerstände
          hintereinanderliegender Schichten addieren sich einfach. Zwei weitere kommen hinzu für die
          dünnen Luftschichten, die an der inneren und der äußeren Oberfläche haften (etwa 0,13 und
          0,04&nbsp;m²·K/W). Der Kehrwert der Summe ist der <strong>U-Wert</strong>:
        </p>
        <div className="formula">
          U = 1 / (R_si + d₁/λ₁ + d₂/λ₂ + … + R_se) &nbsp;&nbsp;&nbsp; P = U · A · ΔT
          <span className="note">U in W/(m²·K): Watt durch jeden Quadratmeter pro Kelvin Differenz</span>
        </div>
        <table>
          <thead>
            <tr><th>Bauteil</th><th>Typischer U-Wert in W/(m²·K)</th></tr>
          </thead>
          <tbody>
            <tr><td>Einfachverglasung</td><td>etwa 5,8</td></tr>
            <tr><td>Moderne Zweifachverglasung</td><td>etwa 1,1</td></tr>
            <tr><td>Dreifachverglasung</td><td>etwa 0,6</td></tr>
            <tr><td>Alte massive Ziegelwand, 24&nbsp;cm</td><td>etwa 1,7</td></tr>
            <tr><td>Dieselbe Wand mit 12&nbsp;cm Mineralwolle</td><td>etwa 0,25</td></tr>
          </tbody>
        </table>
        <p>
          Die Temperatur fällt über jede Schicht im Verhältnis ihres Widerstands ab. In einer
          ungedämmten Wand geschieht ein großer Teil des Abfalls in der Luftschicht auf der
          Raumseite, die Innenoberfläche der Wand ist also kalt: Es wirkt zugig, und Feuchtigkeit aus
          der Raumluft kann daran kondensieren. Dämmung verlegt den Abfall in den Dämmstoff und hält
          die Innenoberfläche warm.
        </p>
        <div className="callout note">
          <span className="co-title">Was die einfache Formel auslässt</span>
          <p>
            Echte Wände haben Ständer, Fensterrahmen und Ecken, an denen die Wärme Abkürzungen findet
            (Wärmebrücken), und Wände speichern Wärme, reagieren also auf eine kalte Nacht verzögert.
            Das stationäre, eindimensionale Bild ist die richtige erste Abschätzung, nicht die ganze
            Geschichte.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Eine Wand aus Schichten",
      intro: (
        <>
          <p>
            Baue eine Wand aus bis zu drei Schichten, vom Raum nach außen gezählt. Die bernsteinfarbene
            Linie ist die Temperatur auf ihrem Weg durch die Wand, samt der beiden Luftschichten an
            den Oberflächen. Die Anzeigen nennen den U-Wert und was er an einem Wintertag kostet.
          </p>
          <ul>
            <li>Beginne mit der Ziegelwand allein (Schicht 2 auf „keine Schicht“). Wie kalt ist ihre Innenoberfläche bei −5&nbsp;°C draußen?</li>
            <li>Füge Mineralwolle Zentimeter für Zentimeter hinzu. Welche Zentimeter sparen am meisten: die ersten vier oder die letzten vier?</li>
            <li>Wo geschieht der größte Teil des Temperaturabfalls, sobald die Wolle drin ist? Spielt es für den U-Wert eine Rolle, ob die Wolle Schicht 1 oder Schicht 2 ist? Für die Temperatur des Ziegels?</li>
            <li>Ersetze die Wolle durch dieselbe Dicke Beton, dann Stahl. Was folgt daraus für die Regel „Dicke Wände halten warm“?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Wie groß ist der Wärmedurchlasswiderstand R = d/λ von 20\u00a0cm Mineralwolle mit λ = 0,035\u00a0W/(m·K)? Antwort in m²·K/W.",
        answer: 5.71,
        unit: "m²·K/W",
        hint: "In Metern rechnen: 0,20\u00a0m geteilt durch 0,035\u00a0W/(m·K).",
        explain: "R = 0,20 / 0,035 ≈ 5,71\u00a0m²·K/W.",
      },
      {
        prompt: "Eine Wand von 30\u00a0m² hat einen U-Wert von 0,25\u00a0W/(m²·K). Innen sind es 20\u00a0°C, außen −5\u00a0°C. Wie viele Watt fließen hindurch?",
        answer: 187.5,
        unit: "W",
        hint: "P = U · A · ΔT mit ΔT = 25\u00a0K.",
        explain: "0,25 · 30 · 25 = 187,5\u00a0W.",
      },
      {
        prompt:
          "Eine Wand besteht aus 24\u00a0cm Ziegel (λ = 0,6) und 10\u00a0cm Mineralwolle (λ = 0,035), mit den Übergangswiderständen 0,13 und 0,04\u00a0m²·K/W. Wie groß ist ihr U-Wert in W/(m²·K)?",
        answer: 0.292,
        unit: "W/(m²·K)",
        tolerancePct: 3,
        hint: "Die vier Widerstände addieren, dann den Kehrwert nehmen.",
        explain: "R = 0,13 + 0,24/0,6 + 0,10/0,035 + 0,04 = 0,13 + 0,40 + 2,857 + 0,04 = 3,427. U = 1/3,427 ≈ 0,29\u00a0W/(m²·K).",
      },
    ],
    quiz: [
      {
        q: "Ein Stahlgeländer und eine Holzbank stehen seit Stunden im selben Raum. Der Stahl fühlt sich kälter an, weil …",
        choices: [
          "Stahl wirklich eine niedrigere Temperatur hat als das Holz daneben",
          "Stahl mehr Kälte speichert als Holz",
          "Stahl die Wärme schneller von der Haut ableitet",
          "Holz ein wenig eigene Wärme erzeugt",
        ],
        answer: 2,
        explain: "Beide haben Raumtemperatur. Die Haut spürt ihre eigene Oberflächentemperatur, und die sinkt am besseren Leiter tiefer.",
      },
      {
        q: "Was geschieht nach dem Fourierschen Gesetz mit dem Wärmestrom durch eine Platte, wenn man ihre Dicke verdoppelt und sonst nichts ändert?",
        choices: ["Er halbiert sich", "Er verdoppelt sich", "Er bleibt gleich", "Er sinkt auf ein Viertel"],
        answer: 0,
        explain: "P = λ · A · ΔT / d: Der Strom ist umgekehrt proportional zur Dicke.",
      },
      {
        q: "Warum dämmen Wolle, Daunen und Schaumstoff gut?",
        choices: [
          "Ihre Fasern sind sehr dicht und leiten viel schlechter als ruhende Luft",
          "Sie werfen Wärmestrahlung zum Körper zurück",
          "Sie erzeugen Wärme durch Reibung",
          "Sie halten Luft in Kammern fest, die zum Zirkulieren zu klein sind",
        ],
        answer: 3,
        explain: "Ruhende Luft hat eine sehr geringe Wärmeleitfähigkeit. Die Hauptaufgabe des Materials ist, die Luft an der Bewegung zu hindern.",
      },
      {
        q: "Ein Fenster hat U = 1,1\u00a0W/(m²·K) und 2\u00a0m² Fläche. Innen sind es 20\u00a0°C, außen 0\u00a0°C. Wie groß ist der Wärmestrom?",
        choices: ["22\u00a0W", "44\u00a0W", "110\u00a0W", "11\u00a0W"],
        answer: 1,
        explain: "P = U · A · ΔT = 1,1 · 2 · 20 = 44\u00a0W.",
      },
      {
        q: "Im Wand-Labor wird eine nackte Ziegelwand gedämmt. Was geschieht mit der Temperatur ihrer Innenoberfläche?",
        choices: [
          "Sie sinkt, weil weniger Wärme sie erreicht",
          "Sie steigt in Richtung Raumtemperatur",
          "Sie bleibt gleich; nur der Wärmestrom ändert sich",
          "Sie steigt über die Raumtemperatur",
        ],
        answer: 1,
        explain: "Fließt weniger Wärme, schrumpft der Abfall über die innere Luftschicht, die Oberfläche liegt also näher an der Raumtemperatur.",
      },
    ],
  },

  /* ================================================================ */
  convection: {
    Theory: () => (
      <>
        <h2>Das Fluid trägt die Wärme selbst</h2>
        <p>
          Wasser und Luft leiten schlecht, und doch ist ein Topf Wasser in Minuten durchgewärmt, und
          ein Heizkörper wärmt ein ganzes Zimmer. Das Fluid selbst bewegt sich und nimmt seine innere
          Energie mit. Das ist <strong>Konvektion</strong>, und wo immer eine Flüssigkeit oder ein Gas
          sich frei bewegen kann, schlägt sie die Wärmeleitung meist mit großem Abstand.
        </p>

        <h2>Der Auftrieb bringt es in Gang</h2>
        <p>
          Fast jedes Fluid dehnt sich beim Erwärmen aus; ein warmes Paket ist also weniger dicht als
          seine kühlere Umgebung und wird nach oben gedrückt wie ein Korken im Wasser. Kühleres,
          dichteres Fluid sinkt an seine Stelle, wird seinerseits erwärmt, und ein Kreislauf
          entsteht: <strong>freie Konvektion</strong>. Sie braucht die Schwerkraft und einen
          Temperaturunterschied in der richtigen Richtung. Heizen von unten treibt sie an; Heizen von
          oben ergibt eine stabile Schichtung mit dem leichtesten Fluid obenauf, und nichts dreht
          sich. Deshalb sitzt die Heizspirale eines Wasserkochers unten, und deshalb bleibt ein von
          der Sommersonne erwärmter See in der Tiefe kalt.
        </p>
        <p>
          Bewegt stattdessen ein Ventilator oder eine Pumpe das Fluid, heißt das
          <strong> erzwungene Konvektion</strong>: der Umluftofen, der Autokühler, das Pusten auf
          heiße Suppe.
        </p>

        <h2>Von der Ruhe über Walzen zur Turbulenz</h2>
        <p>
          Heizt man eine dünne Fluidschicht sanft von unten, bewegt sich zunächst nichts; die Wärme
          wird nach oben geleitet. Die Zähigkeit (Viskosität) des Fluids und seine Wärmeleitung
          glätten jede kleine Störung. Erst wenn der Temperaturunterschied eine Schwelle
          überschreitet, beginnt die Schicht sich umzuwälzen, und dann ordnet sie sich zu
          regelmäßigen <strong>Konvektionszellen</strong>: An einer Stelle steigt Fluid auf, daneben
          sinkt es ab, und das Muster wiederholt sich. Henri Bénard fotografierte solche Zellen 1900,
          und Lord Rayleigh erklärte die Schwelle 1916. Treibt man das Heizen viel weiter, zerfallen
          die ordentlichen Walzen in unregelmäßige, turbulente Bewegung.
        </p>
        <p>
          Dieselbe Abfolge zeigt sich in jedem Maßstab: im Suppentopf, in den Granulen der
          Sonnenoberfläche (jede etwa tausend Kilometer groß), im langsamen Kriechen des Erdmantels
          und in der Atmosphäre.
        </p>

        <h2>Konvektion, in der du lebst</h2>
        <ul>
          <li>
            <strong>Seewind.</strong> An einem sonnigen Tag erwärmt sich das Land schneller als das
            Wasser (Einheit 0: Das Meer hat die größere Wärmekapazität). Über dem Land steigt Luft
            auf, und in Bodennähe strömt kühlere Luft vom Meer nach. Nachts kühlt das Land schneller
            ab, und der Kreislauf kehrt sich um.
          </li>
          <li>
            <strong>Heizkörper.</strong> Ein gewöhnlicher Heizkörper, der im Englischen sogar
            „Radiator“ (Strahler) heißt, gibt den größten Teil seiner Wärme durch Konvektion ab: An
            seiner Oberfläche erwärmte Luft steigt auf, verteilt sich unter der Decke, kühlt ab und
            kehrt am Boden zurück. Deshalb sitzen Heizkörper tief, traditionell unter dem Fenster, wo
            die aufsteigende Warmluft auf die Kaltluft trifft, die von der Scheibe herabfällt.
          </li>
          <li>
            <strong>Windchill.</strong> Eine dünne Schicht ruhender Luft haftet an der Haut und
            dämmt sie. Wind reißt die Schicht weg, bewegte Luft von 0&nbsp;°C kühlt dich also viel
            schneller als ruhende Luft von 0&nbsp;°C, obwohl die Temperatur dieselbe ist.
          </li>
        </ul>

        <h2>Newtons Abkühlungsgesetz</h2>
        <p>
          Für einen Gegenstand, der Wärme an bewegte Luft oder Wasser verliert, taugt eine einfache
          Regel, solange der Temperaturunterschied nicht zu groß ist: Der Wärmestrom ist proportional
          zur Oberfläche und zum Temperaturunterschied.
        </p>
        <div className="formula">
          P = h · A · (T − T_Raum)
          <span className="note">h ist der Wärmeübergangskoeffizient in W/(m²·K): grob 5–10 für ruhende Zimmerluft, bei Wind viel mehr</span>
        </div>
        <p>
          Weil der Verlust schrumpft, je näher der Gegenstand der Raumtemperatur kommt, kühlt er
          anfangs schnell und später immer langsamer ab: eine exponentielle Annäherung, die du in der
          Abschlussaufgabe des Aufbaukurses selbst misst.
        </p>

        <h2>Warum ein Deckel etwas ausmacht</h2>
        <p>
          Ein offener Topf verliert Wärme auf zwei Wegen, die ein Deckel versperrt. Warme, feuchte
          Luft steigt ungehindert von der Oberfläche auf und wird durch frische ersetzt (Konvektion),
          und mit ihr geht Wasserdampf, von dem jedes Gramm dem Wasser 2,3&nbsp;kJ Umwandlungswärme
          entzogen hat. Bei einem Topf kurz vor dem Sieden ist das Verdunsten der größere der beiden
          Verluste. Ein Deckel hält die gesättigte Luft an Ort und Stelle. Wasser mit Deckel zum
          Kochen zu bringen braucht merklich weniger Energie und Zeit, und es am Köcheln zu halten
          braucht nur einen Bruchteil der Leistung.
        </p>
      </>
    ),
    lab: {
      title: "Eine von unten beheizte Schicht",
      intro: (
        <>
          <p>
            Eine Fluidschicht zwischen einer heißen Platte unten und einer kalten oben. Die Farben
            zeigen die Temperatur, die dunklen Punkte treiben mit der Strömung. Das Modell behält nur
            die drei einfachsten Muster von Strömung und Temperatur (es ist das Modell, das Edward
            Lorenz 1963 untersuchte); es zeigt also das Einsetzen und den Charakter der Konvektion,
            nicht jeden Wirbel. Der Regler stellt die Heizung r ein, gemessen in Einheiten des Werts,
            bei dem die Bewegung beginnt.
          </p>
          <ul>
            <li>Stell r unter 1 und starte neu. Was tun die Punkte, und wie kommt die Wärme hindurch?</li>
            <li>Erhöhe r langsam über 1. Ab welchem Wert beginnen die Punkte zu kreisen? Wie viel mehr Wärme trägt die Walze als die Leitung allein bei r = 4 und bei r = 15?</li>
            <li>Starte bei r = 4 mehrmals neu. Dreht die Walze immer in dieselbe Richtung?</li>
            <li>Geh über r = 25. Beschreibe das Diagramm rechts. Kannst du die nächste Umkehr vorhersagen?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum sitzt die Heizspirale eines Wasserkochers unten?",
        choices: [
          "Damit das dort erwärmte Wasser aufsteigt und der ganze Inhalt umgewälzt wird",
          "Weil Wärme immer nach oben wandert, in Flüssigkeiten und sogar in festem Metall",
          "Damit die Spirale vor dem Dampf geschützt ist",
          "Weil kaltes Wasser Strom besser leitet",
        ],
        answer: 0,
        explain: "Heizen von unten lässt das warme, leichtere Wasser aufsteigen und setzt Konvektion in Gang. Von oben beheizt, bildete das Wasser eine stabile warme Schicht.",
      },
      {
        q: "Eine dünne Fluidschicht wird sehr sanft von unten beheizt. Was geschieht?",
        choices: [
          "Sofort setzt Turbulenz ein",
          "Konvektionswalzen bilden sich sofort, bei jedem noch so kleinen Temperaturunterschied",
          "Nichts bewegt sich; die Wärme wird geleitet, bis eine Schwelle überschritten ist",
          "Das Fluid bewegt sich an der beheizten Platte nach unten",
        ],
        answer: 2,
        explain: "Zähigkeit und Wärmeleitung dämpfen kleine Störungen. Erst oberhalb eines kritischen Temperaturunterschieds beginnt die Schicht sich umzuwälzen.",
      },
      {
        q: "In welche Richtung weht an einem sonnigen Nachmittag an der Küste der Wind in Bodennähe meist?",
        choices: [
          "Vom Land zum Meer, weil das Land wärmer ist und seine Luft nach außen drückt, zur See hin",
          "Die Küste entlang, parallel zum Ufer",
          "Es gibt kein regelmäßiges Muster",
          "Vom Meer zum Land, als Ersatz für die Luft, die über dem warmen Land aufsteigt",
        ],
        answer: 3,
        explain: "Das Land erwärmt sich schneller. Über ihm steigt Luft auf, und unten strömt kühlere Meeresluft nach: der Seewind.",
      },
      {
        q: "Warum fühlt sich kalte Luft bei Wind kälter an?",
        choices: [
          "Bewegte Luft hat immer eine niedrigere Temperatur als ruhende Luft",
          "Er entfernt die dämmende Schicht ruhender Luft an der Haut",
          "Wind presst die Luft gegen die Haut",
          "Er verstärkt die Abstrahlung der Haut",
        ],
        answer: 1,
        explain: "Das Thermometer zeigt dasselbe. Der Wärmeübergangskoeffizient steigt, weil die dämmende Grenzschicht dünner wird.",
      },
      {
        q: "Was ist der Hauptgrund, warum ein Deckel auf einem Topf mit fast siedendem Wasser Energie spart?",
        choices: [
          "Der Deckel wirft Wärmestrahlung ins Wasser zurück",
          "Er unterbindet das Verdunsten, das große Mengen Umwandlungswärme fortträgt",
          "Der Deckel hebt den Siedepunkt des Wassers beträchtlich, wie bei einem Schnellkochtopf",
          "Mit Deckel leitet der Topfboden besser",
        ],
        answer: 1,
        explain: "Jedes Gramm Dampf, das entweicht, nimmt etwa 2,3\u00a0kJ mit. Ein normaler Deckel erhöht den Druck nur unerheblich.",
      },
    ],
  },

  /* ================================================================ */
  radiation: {
    Theory: () => (
      <>
        <h2>Wärme durch den leeren Raum</h2>
        <p>
          Die Sonne wärmt dein Gesicht über 150 Millionen Kilometer Vakuum hinweg. Das kann weder
          Leitung noch Konvektion; beide brauchen Materie. Der dritte Weg ist die
          <strong> Wärmestrahlung</strong>: elektromagnetische Wellen, die jeder Körper allein
          deshalb aussendet, weil er eine Temperatur hat. Die zitternden Ladungen in der Materie
          wirken wie winzige Antennen. Du strahlst, die Wände strahlen, ein Eiswürfel strahlt. Was du
          als warm oder kalt empfindest, ist der Unterschied zwischen dem, was du aussendest, und
          dem, was du empfängst.
        </p>

        <h2>Wie viel: das Stefan-Boltzmann-Gesetz</h2>
        <div className="formula">
          P = ε · σ · A · T⁴
          <span className="note">σ = 5,67 × 10⁻⁸ W/(m²·K⁴); T in Kelvin; ε zwischen 0 und 1 ist der Emissionsgrad der Oberfläche</span>
        </div>
        <p>
          Die vierte Potenz ist steil. Verdoppelt man die absolute Temperatur, versechzehnfacht sich
          die abgestrahlte Leistung. Ein Quadratmeter bei Raumtemperatur (293&nbsp;K) strahlt etwa 420&nbsp;W
          ab; bei 1.000&nbsp;K sind es 57&nbsp;kW. Josef Stefan fand das Gesetz 1879 aus Messungen, und sein
          früherer Schüler Ludwig Boltzmann leitete es 1884 theoretisch her.
        </p>
        <p>
          Ein Körper in einem Raum nimmt auch die Strahlung seiner Umgebung auf; es zählt also der
          Nettoverlust:
        </p>
        <div className="formula">
          P_netto = ε · σ · A · (T⁴ − T_Raum⁴)
        </div>
        <p>
          Für einen Menschen (etwa 1,8&nbsp;m² Haut und Kleidung bei rund 30&nbsp;°C in einem Raum von 20&nbsp;°C)
          sind das grob hundert Watt, ein großer Teil des Wärmeverlusts des ruhenden Körpers.
        </p>

        <h2>Welche Farbe: das Wiensche Verschiebungsgesetz</h2>
        <p>
          Ein glühender Körper sendet ein breites Gemisch von Wellenlängen aus, mit einem Maximum,
          das mit steigender Temperatur zu kürzeren Wellenlängen wandert:
        </p>
        <div className="formula">
          λ_max = b / T
          <span className="note">b = 2,898 × 10⁻³ m·K; in handlichen Einheiten: λ_max in µm ≈ 2.898 / T in K</span>
        </div>
        <p>
          Bei Raumtemperatur liegt das Maximum nahe 10&nbsp;µm, tief im Infraroten, für das Auge
          unsichtbar, für eine Wärmebildkamera deutlich. Eine Herdplatte bei 1.000&nbsp;K hat ihr Maximum
          bei 2,9&nbsp;µm; nur der kurzwellige Ausläufer ihres Spektrums reicht ins Sichtbare, und sie
          glüht dunkelrot. Die Sonnenoberfläche mit etwa 5.800&nbsp;K hat ihr Maximum nahe 0,5&nbsp;µm, mitten
          in dem Bereich, für den sich unsere Augen entwickelt haben. Die genaue Form des Spektrums
          ist das Plancksche Gesetz, dessen Erklärung 1900 die Quantenphysik eröffnete.
        </p>

        <h2>Schwarz, weiß und blank</h2>
        <p>
          Eine Oberfläche, die Strahlung gut aufnimmt, sendet sie bei derselben Wellenlänge auch gut
          aus; das ist das Kirchhoffsche Gesetz. Einen idealen Absorber und Strahler (ε = 1) nennt
          man <strong>schwarzen Körper</strong>. Matte schwarze Farbe kommt dem nahe (ε ≈ 0,95),
          und im Infraroten auch Haut, Wasser, Papier und die meisten Anstriche, gleich welcher
          sichtbaren Farbe. Poliertes Metall ist die Ausnahme: Es spiegelt fast alles und strahlt
          deshalb fast nichts ab (ε ≈ 0,05).
        </p>
        <p>
          Eine <strong>Thermoskanne</strong>, 1892 von James Dewar erfunden, versperrt alle drei Wege
          zugleich. Der Spalt zwischen ihren Doppelwänden ist luftleer: keine Leitung, keine
          Konvektion. Die dem Spalt zugewandten Wände sind verspiegelt: fast keine Strahlung. Was
          bleibt, entweicht durch den Stopfen und den dünnen Glashals.
        </p>

        <h2>Die Energiebilanz der Erde in einer Zeile</h2>
        <p>
          Ein Planet kann Wärme nur loswerden, indem er sie in den Weltraum abstrahlt. Das
          Sonnenlicht liefert im Erdabstand etwa 1.361&nbsp;W/m²; der Planet wirft etwa 30&nbsp;% zurück und
          nimmt den Rest über seine Scheibe auf, während er von seiner ganzen Oberfläche abstrahlt,
          dem Vierfachen der Scheibenfläche:
        </p>
        <div className="formula">
          (1 − 0,30) · 1.361 / 4 = σ · T⁴ &nbsp;⟹&nbsp; T ≈ 255&nbsp;K
          <span className="note">1.361&nbsp;W/m² ist die Solarkonstante; 255&nbsp;K sind −18&nbsp;°C</span>
        </div>
        <p>
          Das ist die Temperatur, mit der die Erde in den Weltraum strahlt, und sie passt zu dem, was
          Satelliten sehen. Die Oberfläche ist etwa 33&nbsp;K wärmer (im Mittel rund +15&nbsp;°C), weil die
          Atmosphäre für Sonnenlicht recht durchlässig ist, aber viel von dem Infrarot aufnimmt, das
          vom Boden kommt, und einen Teil davon nach unten zurückstrahlt: der Treibhauseffekt. Von
          dort an erzählt Nimbus die Geschichte weiter.
        </p>
      </>
    ),
    lab: {
      title: "Jeder Körper leuchtet",
      intro: (
        <>
          <p>
            Zwei Ansichten. „Spektrum“ zeigt, wie ein Körper der gewählten Temperatur seine Strahlung
            über die Wellenlängen verteilt, mit dem sichtbaren Band schattiert. „Abkühlrennen“ lässt
            eine mattschwarze und eine blank versilberte Tasse, jede mit 300&nbsp;g Wasser von 90&nbsp;°C und
            Deckel, in einem Raum von 20&nbsp;°C abkühlen; die Kurven werden aus dem Strahlungsgesetz plus
            Konvektion berechnet.
          </p>
          <ul>
            <li>Geh mit der Temperatur von 300&nbsp;K bis 5.800&nbsp;K. Bei welcher Temperatur tritt das Maximum ins sichtbare Band? Um welchen Faktor wächst die Leistung von 300&nbsp;K auf 600&nbsp;K?</li>
            <li>Welcher Teil der Kurve liegt bei 2.700&nbsp;K (eine alte Glühlampe) im sichtbaren Band? Was sagt das über den Wirkungsgrad einer solchen Lampe?</li>
            <li>Wie weit liegt die Silbertasse im Abkühlrennen nach einer Stunde in Zimmerluft vorn?</li>
            <li>Schalte auf Vakuum. Was ist die Silbertasse jetzt? Wie lange bliebe die schwarze über 60&nbsp;°C?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Bei welcher Wellenlänge (in µm) hat die Strahlung eines 3.000\u00a0K heißen Glühfadens ihr Maximum? Nimm λ_max = 2.898\u00a0µm·K / T.",
        answer: 0.966,
        unit: "µm",
        hint: "Teile 2.898 durch die Temperatur in Kelvin.",
        explain: "2.898 / 3.000 ≈ 0,966\u00a0µm, knapp jenseits des roten Endes des sichtbaren Bereichs: Das meiste ist Infrarot.",
      },
      {
        prompt: "Welche Leistung strahlt ein Quadratmeter einer schwarzen Fläche bei 500\u00a0K ab? (σ = 5,67 × 10⁻⁸ W/(m²·K⁴); Antwort in W.)",
        answer: 3544,
        unit: "W",
        hint: "500⁴ = 6,25 × 10¹⁰.",
        explain: "5,67 × 10⁻⁸ · 6,25 × 10¹⁰ = 3.544\u00a0W.",
      },
      {
        prompt: "Ein Stern hat die doppelte Oberflächentemperatur der Sonne und dieselbe Größe. Um welchen Faktor ist seine Strahlungsleistung größer?",
        answer: 16,
        unit: "-fach",
        hint: "Die Leistung wächst mit der vierten Potenz der Temperatur.",
        explain: "2⁴ = 16.",
      },
    ],
    quiz: [
      {
        q: "Welcher Wärmetransport funktioniert durch ein Vakuum?",
        choices: ["Wärmeleitung", "Freie Konvektion", "Erzwungene Konvektion", "Strahlung"],
        answer: 3,
        explain: "Strahlung besteht aus elektromagnetischen Wellen und braucht keine Materie. Leitung und Konvektion brauchen sie beide.",
      },
      {
        q: "Die absolute Temperatur eines glühenden Körpers wird verdoppelt. Was geschieht mit der abgestrahlten Leistung?",
        choices: ["Sie verdoppelt sich", "Sie steigt genau auf das Achtfache", "Sie steigt auf das Sechzehnfache", "Sie steigt auf das Vierfache"],
        answer: 2,
        explain: "Stefan-Boltzmann: P ist proportional zu T⁴, und 2⁴ = 16.",
      },
      {
        q: "Ein Eisenstab wird erhitzt, und sein Glühen wechselt von Dunkelrot über Orange zu Gelbweiß. Welches Gesetz beschreibt das?",
        choices: [
          "Das Wiensche Gesetz: Das Maximum wandert mit steigender Temperatur zu kürzeren Wellenlängen",
          "Das Fouriersche Gesetz: Der Stab leitet die Wärme immer besser, je weiter seine Temperatur steigt",
          "Newtons Abkühlungsgesetz",
          "Der nullte Hauptsatz der Thermodynamik",
        ],
        answer: 0,
        explain: "λ_max = b / T. Mit steigendem T fällt mehr vom Spektrum ins Sichtbare, und sein Schwerpunkt verschiebt sich von Rot nach Blau.",
      },
      {
        q: "Warum sind die Innenwände einer Thermoskanne verspiegelt?",
        choices: [
          "Silber leitet Wärme von der Flüssigkeit weg und ins Vakuum hinein",
          "Eine blanke Oberfläche sendet und schluckt sehr wenig Strahlung",
          "Silber tötet Bakterien im Getränk",
          "Die Beschichtung macht das Glas fester",
        ],
        answer: 1,
        explain: "Das Vakuum unterbindet Leitung und Konvektion; die Verspiegelung (niedriger Emissionsgrad) unterbindet den größten Teil der Strahlung.",
      },
      {
        q: "Die Bilanz aus aufgenommenem Sonnenlicht und abgegebener Strahlung ergibt für die Erde etwa 255\u00a0K. Warum ist die Oberfläche rund 33\u00a0K wärmer?",
        choices: [
          "Wärme aus dem heißen Erdinneren strömt durch die Kruste nach oben und gleicht den Unterschied aus",
          "Die Ozeane speichern Wärme aus früheren, wärmeren Zeitaltern",
          "Die Rechnung übersieht, dass die Erde eine Kugel ist",
          "Die Atmosphäre nimmt Infrarot vom Boden auf und strahlt einen Teil nach unten zurück",
        ],
        answer: 3,
        explain: "Das ist der Treibhauseffekt. Erdwärme ist im Vergleich winzig, und der Faktor 4 in der Bilanz berücksichtigt die Kugel bereits.",
      },
    ],
  },
};

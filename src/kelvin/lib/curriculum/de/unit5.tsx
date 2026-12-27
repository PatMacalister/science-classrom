import type { LessonContentDe } from "../localize";

export const unit5De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "steam-and-power-plants": {
    Theory: () => (
      <>
        <h2>Immer noch kochendes Wasser</h2>
        <p>
          Kohle, Gas, Kernspaltung, Biomasse, gebündeltes Sonnenlicht und Erdwärme haben eines
          gemeinsam: In einem Kraftwerk ist jedes davon eine Art, Wasser zu kochen. Der Dampf treibt
          eine Turbine, die Turbine einen Generator. Weit mehr als die Hälfte des Stroms der Welt entsteht so oder mit Gasturbinen. Der Kreisprozess, den das Wasser durchläuft, ist nach dem
          schottischen Ingenieur William Rankine benannt, der ihn in den 1850er-Jahren untersuchte
          (im Deutschen oft Clausius-Rankine-Prozess).
        </p>

        <h2>Vier Stationen</h2>
        <ol>
          <li>
            <strong>Speisepumpe.</strong> Flüssiges Wasser wird auf Kesseldruck gepumpt, 100&nbsp;bar oder
            mehr. Flüssigkeiten sind fast inkompressibel, das kostet also sehr wenig Arbeit, etwa ein
            Prozent dessen, was die Turbine liefert. Das ist der große Vorteil eines Stoffs, der
            kondensiert: Eine Gasturbine verbraucht mehr als die Hälfte ihrer Turbinenarbeit für den
            Antrieb des eigenen Verdichters.
          </li>
          <li>
            <strong>Kessel.</strong> Das Wasser wird auf seinen Siedepunkt bei diesem Druck erhitzt
            (311&nbsp;°C bei 100&nbsp;bar), verdampft, und der Dampf wird dann weit über den Siedepunkt
            <strong> überhitzt</strong>, typischerweise auf 540–600&nbsp;°C.
          </li>
          <li>
            <strong>Turbine.</strong> Der Dampf entspannt sich durch Schaufelreihen bis auf den Druck
            des Kondensators und verrichtet Arbeit. Dabei kühlt er ab, und gegen Ende kondensiert ein
            Teil zu feinen Tröpfchen.
          </li>
          <li>
            <strong>Kondensator.</strong> Der Abdampf kondensiert an Rohren, die von Flusswasser oder
            einem Kühlturm gekühlt werden, bei 30–40&nbsp;°C. Dampf dieser Temperatur hat nur etwa
            0,05&nbsp;bar Druck; die Turbine bläst also in ein Beinahe-Vakuum, und das ist ein großer Teil
            des Grundes, warum sie so viel Arbeit liefert. Die hier abgegebene Umwandlungswärme ist
            die Wärme, die der Prozess abgeben muss.
          </li>
        </ol>

        <h2>Das T-s-Diagramm lesen</h2>
        <p>
          Trag die Temperatur gegen die Entropie eines Kilogramms Wasser auf. Unter der gestrichelten
          Glocke bestehen Flüssigkeit und Dampf nebeneinander; links davon ist Flüssigkeit, rechts
          Dampf. Der Prozess läuft die linke Flanke hinauf (Wasser erwärmen), waagerecht hinüber bei
          Siedetemperatur (verdampfen), nach rechts oben (überhitzen), senkrecht hinunter
          (Entspannung in einer idealen Turbine: keine Wärme, keine Entropieänderung) und am Boden
          zurück (kondensieren). Wie die letzte Einheit gezeigt hat, ist die Fläche unter dem oberen Weg die
          aufgenommene Wärme, der Streifen unter der Kondensatorlinie bis zum absoluten Nullpunkt die
          abgegebene Wärme und die Fläche dazwischen die Arbeit.
        </p>
        <p>
          Carnots Grenze wird von der höchsten und der tiefsten Temperatur bestimmt. Aber der größte
          Teil der Wärme kommt weit unter der höchsten Temperatur hinein, während das Wasser sich
          noch erwärmt und siedet. Es zählt die <strong>mittlere Temperatur der
          Wärmezufuhr</strong>; der Wirkungsgrad des idealen Prozesses ist genau
          1 − T<sub>Kondensator</sub> / T<sub>mittel</sub>. Jede Verbesserung des Dampfprozesses hebt
          dieses Mittel oder senkt den Boden:
        </p>
        <ul>
          <li><strong>Höherer Kesseldruck</strong> hebt die Siedetemperatur und damit die Höhe der langen waagerechten Strecke.</li>
          <li><strong>Überhitzen</strong> führt oben Wärme zu und hält, ebenso wichtig, den Dampf am Turbinenaustritt trockener. Tröpfchen, die mit mehreren hundert Metern pro Sekunde auf Schaufeln treffen, tragen sie ab; man will nicht mehr als etwa 10–12&nbsp;% Nässe.</li>
          <li><strong>Ein kälterer Kondensator</strong> senkt den Boden. Deshalb stehen Kraftwerke an Flüssen und Meeren und sind im Winter etwas effizienter.</li>
          <li><strong>Zwischenüberhitzung</strong> des Dampfs auf halbem Weg durch die Turbine und <strong>Vorwärmung</strong> des Speisewassers mit Anzapfdampf gehen in dieselbe Richtung weiter (das Labor lässt beides weg).</li>
        </ul>
        <p>
          Die besten Kohlekraftwerke erreichen etwa 45&nbsp;%. Ein Gas-und-Dampf-Kraftwerk setzt eine
          Gasturbine (Wärmezufuhr bei 1.400&nbsp;°C und mehr) auf einen Dampfprozess, der mit ihrem Abgas
          läuft, und übertrifft 60&nbsp;%. Kernkraftwerke des verbreiteten Druckwassertyps müssen ihren
          Dampf unter etwa 290&nbsp;°C halten und schaffen etwa 33&nbsp;%.
        </p>

        <h2>Wohin der Rest geht</h2>
        <p>
          Ein Kraftwerk mit 40&nbsp;% Wirkungsgrad gibt 60&nbsp;% seiner Wärme bei 30–40&nbsp;°C ab. Die Fahne über
          einem Kühlturm ist diese Wärme, die als verdunstetes Wasser fortgeht; sie ist Wasser, kein Rauch. Bei dieser Temperatur ist die Wärme fast nutzlos. Entnimmt man den Dampf der
          Turbine aber etwas früher, bei 80–120&nbsp;°C, kann er über ein Fernwärmenetz Gebäude heizen.
          Diese <strong>Kraft-Wärme-Kopplung</strong> verzichtet auf etwas Strom und nutzt insgesamt
          80–90&nbsp;% der Brennstoffenergie.
        </p>
        <div className="callout note">
          <span className="co-title">Zum Dampf des Labors</span>
          <p>
            Ingenieure entnehmen die Eigenschaften von Wasser und Dampf den Dampftafeln. Das Labor
            nutzt stattdessen einfache Formeln (eine Dampfdruckgleichung, eine Regel für die
            Verdampfungswärme, konstante mittlere Wärmekapazitäten). Seine Wirkungsgrade stimmen mit Rechnungen nach Dampftafeln auf ein bis zwei Prozentpunkte überein, und alle Trends stimmen. Der Tröpfchenanteil am Turbinenaustritt fällt einige Prozentpunkte zu hoch aus: Bei den Starteinstellungen zeigt das Labor etwa 25&nbsp;%, Dampftafeln ergeben etwa 22&nbsp;%.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Ein Dampfprozess im T-s-Diagramm",
      intro: (
        <>
          <p>
            Ein idealer Rankine-Prozess ohne Zwischenüberhitzung und Speisewasservorwärmung. Die
            grüne Fläche ist die Arbeit pro Kilogramm Dampf; der violette Streifen ist die Wärme, die
            der Kondensator abgeben muss. Die Balken vergleichen den Prozess mit Carnots Grenze
            zwischen denselben äußersten Temperaturen.
          </p>
          <ul>
            <li>Bei 100&nbsp;bar und 540&nbsp;°C liegt die Carnot-Grenze weit über dem Prozess. Lies die mittlere Temperatur der Wärmezufuhr ab und erkläre die Lücke.</li>
            <li>Senke die Frischdampftemperatur, bis der Dampf gerade noch gesättigt ist. Was geschieht mit dem Wirkungsgrad, was mit den Tröpfchen am Turbinenaustritt?</li>
            <li>Selbst bei 540&nbsp;°C ist der Abdampf nasser, als eine Turbine verträgt. Echte Kraftwerke dieses Drucks überhitzen den Dampf auf halbem Weg noch einmal. Welche Einstellung würdest du ändern, um ohne Zwischenüberhitzung unter 12&nbsp;% Tröpfchen zu kommen, und was kostet das?</li>
            <li>Erhöhe den Druck bei 540&nbsp;°C von 20 auf 180&nbsp;bar. Der Wirkungsgrad steigt. Was wird schlechter?</li>
            <li>Wie viele Prozentpunkte gewinnt ein Kondensator bei 20&nbsp;°C gegenüber einem bei 50&nbsp;°C?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Ein Kraftwerk verbrennt Brennstoff, der 2.500\u00a0MW Wärme freisetzt, und liefert 1.000\u00a0MW Strom. Wie viel Wärme muss sein Kühlsystem abführen, in MW?",
        answer: 1500,
        unit: "MW",
        hint: "Erster Hauptsatz für einen Kreisprozess: Wärme hinein = Arbeit + Wärme hinaus.",
        explain: "2.500 − 1.000 = 1.500\u00a0MW. Der Wirkungsgrad ist 40\u00a0%.",
      },
      {
        prompt: "Ein idealer Dampfprozess nimmt seine Wärme bei einer mittleren Temperatur von 600\u00a0K auf und kondensiert bei 300\u00a0K. Wie groß ist sein Wirkungsgrad in Prozent?",
        answer: 50,
        unit: "%",
        hint: "η = 1 − T_Kondensator / T_mittel.",
        explain: "1 − 300/600 = 50\u00a0%.",
      },
      {
        prompt: "Ein Kühlturm muss 1.500\u00a0MW loswerden, indem er Wasser verdunstet (etwa 2,4\u00a0MJ pro kg bei Turmtemperatur). Wie viele Kilogramm Wasser verdunsten pro Sekunde?",
        answer: 625,
        unit: "kg",
        tolerancePct: 2,
        hint: "1.500\u00a0MJ pro Sekunde geteilt durch 2,4\u00a0MJ/kg.",
        explain: "1.500 / 2,4 = 625\u00a0kg jede Sekunde, 37,5 Tonnen pro Minute.",
      },
    ],
    quiz: [
      {
        q: "Warum braucht die Speisepumpe eines Dampfkraftwerks so wenig Arbeit im Vergleich zur Leistung der Turbine?",
        choices: [
          "Weil sie mit einem eigenen Brennstoff läuft",
          "Weil flüssiges Wasser fast inkompressibel ist",
          "Weil das Wasser beim Pumpen heiß ist",
          "Weil die Pumpe immer nur bei sehr niedrigem Druck arbeitet",
        ],
        answer: 1,
        explain: "Arbeit ist p·ΔV, und das Volumen einer Flüssigkeit ändert sich kaum. Ein Gas auf denselben Druck zu verdichten kostet weit mehr.",
      },
      {
        q: "Was bewirkt das Überhitzen des Dampfs?",
        choices: [
          "Es senkt den Druck im Kessel",
          "Es macht den Kondensator überflüssig",
          "Es hebt die mittlere Temperatur der Wärmezufuhr und hält den Dampf in der Turbine trockener",
          "Es verwandelt den Dampf zurück in Wasser",
        ],
        answer: 2,
        explain: "Oben zugeführte Wärme hebt den Wirkungsgrad, und die Entspannung endet mit weniger Tröpfchen, die die Schaufeln abtragen würden.",
      },
      {
        q: "Was ist im T-s-Diagramm die von einem idealen Kreisprozess umschlossene Fläche?",
        choices: ["Die Nettoarbeit pro Kilogramm", "Die abgegebene Wärme", "Die pro Umlauf erzeugte Entropie", "Der Kesseldruck"],
        answer: 0,
        explain: "Wärme ist die Fläche unter einem Weg; zugeführte minus abgegebene Wärme ist die Fläche dazwischen.",
      },
      {
        q: "Warum hält man den Kondensator so kalt, wie Fluss oder Wetter es erlauben?",
        choices: [
          "Um die Turbinenschaufeln und den Generator dahinter vor Überhitzung zu schützen",
          "Damit sich der Dampf leichter pumpen lässt",
          "Um Kühlwasser zu sparen",
          "Weil eine niedrigere Temperatur der Wärmeabgabe den Wirkungsgrad hebt",
        ],
        answer: 3,
        explain: "η = 1 − T_Kondensator / T_mittel. Außerdem sinkt der Abdampfdruck, der Dampf entspannt sich also weiter.",
      },
      {
        q: "Was ist die weiße Fahne über einem Kühlturm?",
        choices: [
          "Rauch vom Brennstoff",
          "Kohlendioxid",
          "Wassertröpfchen aus verdunstetem Kühlwasser, das die Abwärme fortträgt",
          "Dampf, der aus der Turbine entweicht",
        ],
        answer: 2,
        explain: "Der Turm kühlt das Wasser des Kondensators, indem er einen Teil davon verdunstet. Die Abgase eines fossilen Kraftwerks gehen durch einen eigenen Schornstein.",
      },
    ],
  },

  /* ================================================================ */
  "real-gases-and-phase-diagrams": {
    Theory: () => (
      <>
        <h2>Wo das ideale Gas versagt</h2>
        <p>
          Das ideale Gas kennt keine Flüssigkeit. Verdichte es, und der Druck steigt ohne Ende; kühle
          es, und es schrumpft stetig gegen nichts. Echte Gase kondensieren. 1873 zeigte Johannes
          Diderik van der Waals in seiner Doktorarbeit, dass zwei bescheidene Korrekturen genügen, um
          dieses Verhalten hervorzubringen:
        </p>
        <div className="formula">
          (p + a·n²/V²) · (V − n·b) = n·R·T
          <span className="note">b: das Volumen, das die Moleküle eines Mols selbst einnehmen; a: die Stärke ihrer gegenseitigen Anziehung</span>
        </div>
        <ul>
          <li>Die Moleküle haben eine Größe, der Raum für ihre Bewegung ist also V − n·b. Du hast das im Gasgesetz-Labor gesehen: Scheiben ergeben einen höheren Druck als Punkte.</li>
          <li>Die Moleküle ziehen sich auf kurze Entfernung an. Ein Molekül kurz vor der Wand wird von seinen Nachbarn zurückgehalten; das senkt den Druck um einen Betrag, der mit dem Quadrat der Dichte wächst.</li>
        </ul>
        <p>
          Bei geringer Dichte verschwinden beide Korrekturen, und das ideale Gasgesetz kehrt zurück.
          Bei hoher Dichte und tiefer Temperatur gewinnt die Anziehung, und die Gleichung beschreibt
          einen Stoff, der sich in eine dichte und eine dünne Phase trennt: Flüssigkeit und Dampf.
          Dieselbe Anziehung erklärt, warum ein echtes Gas meist abkühlt, wenn es durch ein Ventil
          entspannt wird; der Effekt dient zum Verflüssigen von Luft und wirkt im Expansionsventil
          jedes Kühlschranks.
        </p>

        <h2>Die Landkarte eines Stoffs</h2>
        <p>
          Ein <strong>Phasendiagramm</strong> zeigt für jeden Druck und jede Temperatur, welche Phase
          stabil ist. Drei Kurven teilen die Ebene:
        </p>
        <ul>
          <li>die <strong>Dampfdruckkurve</strong> zwischen Flüssigkeit und Gas: der Siedepunkt bei jedem Druck (das Erwärmungskurven-Labor aus Einheit 0 bewegte sich auf ihr);</li>
          <li>die <strong>Schmelzkurve</strong> zwischen Feststoff und Flüssigkeit, fast senkrecht, weil der Druck das Schmelzen kaum beeinflusst;</li>
          <li>die <strong>Sublimationskurve</strong> zwischen Feststoff und Gas.</li>
        </ul>
        <p>
          Auf einer Kurve bestehen zwei Phasen im Gleichgewicht nebeneinander: Die freien Enthalpien
          der letzten Einheit sind gleich. Die Steigung der Kurven gibt die
          Clausius-Clapeyron-Gleichung an, die sie mit der Umwandlungswärme und der Volumenänderung
          verknüpft.
        </p>

        <h2>Der Tripelpunkt</h2>
        <p>
          Die drei Kurven treffen sich in einem Punkt, dem einzigen Druck und der einzigen
          Temperatur, bei denen Feststoff, Flüssigkeit und Gas nebeneinander bestehen. Für Wasser
          liegt er bei 0,01&nbsp;°C und 6,1&nbsp;mbar. Er ist so scharf bestimmt, dass er bis 2019 zur
          Definition des Kelvin diente. Unterhalb des Tripelpunktdrucks gibt es gar keine
          Flüssigkeit: Der Feststoff geht direkt in Gas über.
        </p>
        <p>
          Das ist Alltagserfahrung mit Kohlendioxid, dessen Tripelpunkt bei 5,2&nbsp;bar liegt. Bei
          normalem Luftdruck sublimiert festes CO₂, „Trockeneis“, bei −78,5&nbsp;°C, ohne je nass zu
          werden. Flüssiges CO₂ gibt es nur unter Druck, etwa in einem Feuerlöscher. Und auf dem
          Mars, wo der Luftdruck etwa 6&nbsp;mbar beträgt, sublimiert Wassereis aus demselben Grund.
        </p>
        <div className="callout warn">
          <span className="co-title">Nichts für Versuche zu Hause</span>
          <p>
            Trockeneis mit −78,5&nbsp;°C und flüssiger Stickstoff mit −196&nbsp;°C verursachen binnen Sekunden
            Kälteverbrennungen, und in einem geschlossenen Behälter oder einem kleinen Raum kann das
            Gas, das sie abgeben, den Behälter sprengen oder die Atemluft verdrängen. Sie gehören in
            ein Labor mit geschultem Personal, nicht in eine Küche.
          </p>
        </div>

        <h2>Der kritische Punkt</h2>
        <p>
          Folge der Dampfdruckkurve nach oben. Die Flüssigkeit dehnt sich aus, wenn sie heißer wird,
          und der Dampf wird dichter, wenn der Druck steigt, bis am <strong>kritischen Punkt</strong>
          beide dieselbe Dichte haben und der Unterschied zwischen ihnen verschwindet. Die Kurve
          endet einfach. Bei Wasser geschieht das bei 374&nbsp;°C und 221&nbsp;bar, bei CO₂ bei 31&nbsp;°C und
          74&nbsp;bar. Jenseits davon gibt es ein einziges <strong>überkritisches Fluid</strong>, dicht
          wie eine Flüssigkeit und beweglich wie ein Gas. Überkritisches CO₂ ist ein gutes und
          harmloses Lösungsmittel: Es holt das Koffein aus Kaffeebohnen. Oberhalb seiner kritischen
          Temperatur kann kein Druck ein Gas verflüssigen, weshalb Sauerstoff und Stickstoff
          (−119&nbsp;°C und −147&nbsp;°C) allen Versuchen widerstanden, bis man sie zuerst kühlte.
        </p>

        <h2>Die verkehrte Schmelzkurve des Wassers</h2>
        <p>
          Bei fast jedem Stoff ist der Feststoff dichter als die Flüssigkeit, und Druck begünstigt
          den Feststoff: Die Schmelzkurve neigt sich nach rechts. Wasser ist eine Ausnahme. Eis ist etwa 8&nbsp;% weniger dicht als Wasser; es schwimmt also, Seen frieren von oben zu, und das
          Leben darunter übersteht den Winter. Druck begünstigt die dichtere Flüssigkeit, und die
          Schmelzkurve neigt sich nach links: Unter Druck schmilzt Eis unter 0&nbsp;°C. Der Effekt ist
          klein, etwa 1&nbsp;K pro 135&nbsp;bar. Oft heißt es, er erkläre das Schlittschuhlaufen, aber der
          Druck einer Kufe senkt den Schmelzpunkt höchstens um den Bruchteil eines Grads; die Glätte
          von Eis kommt vor allem von einer dünnen beweglichen Schicht an seiner Oberfläche und von
          Reibungswärme.
        </p>
      </>
    ),
    lab: {
      title: "Die Phasenkarte",
      intro: (
        <>
          <p>
            Druck (logarithmisch, von 1&nbsp;mbar bis 10.000&nbsp;bar) gegen Temperatur. Bewege den Punkt mit
            den Reglern oder zieh ihn. Die Kurven sind einfache Anpassungen durch die gemessenen
            Tripel- und kritischen Punkte, gut genug, um einen Siedepunkt auf ein paar Grad
            abzulesen. Oberhalb von etwa 2.000&nbsp;bar gefriert Wasser zu dichteren Eisformen,
            die das Diagramm weglässt; die Schmelzlinie ist dort nur ein grober Anhalt.
          </p>
          <ul>
            <li>Wasser bei 20&nbsp;°C: Senke den Druck, bis es siedet. Bei welchem Druck? Wie hoch ist der Siedepunkt auf dem Gipfel des Everest?</li>
            <li>Bring Wasser bei −10&nbsp;°C von 1&nbsp;bar auf 1&nbsp;mbar. Welche Phasen durchquerst du? Das ist Gefriertrocknung.</li>
            <li>Schalte auf Kohlendioxid bei 1&nbsp;bar und erwärme es von −100&nbsp;°C aus. Wo ist die Flüssigkeit? Welchen Druck brauchst du, um bei 20&nbsp;°C eine zu sehen?</li>
            <li>Geh von der Flüssigkeit zum Gas um den kritischen Punkt herum, ohne eine Kurve zu kreuzen. Was sagt das über den Unterschied zwischen Flüssigkeit und Gas?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Welche zwei Eigenschaften echter Moleküle fügt die Van-der-Waals-Gleichung dem idealen Gas hinzu?",
        choices: [
          "Ihr Eigenvolumen und ihre gegenseitige Anziehung",
          "Ihre Masse und ihre Geschwindigkeit",
          "Ihre Farbe und ihre Ladung",
          "Ihre Rotation und ihre Schwingung bei hoher Temperatur",
        ],
        answer: 0,
        explain: "Die Konstante b steht für den Raum, den die Moleküle einnehmen, die Konstante a für die Anziehung zwischen ihnen.",
      },
      {
        q: "Was ist am Tripelpunkt eines Stoffs besonders?",
        choices: [
          "Er ist die höchste Temperatur, bei der es den Feststoff überhaupt noch geben kann, ganz gleich bei welchem Druck",
          "Der Stoff hat dort das Dreifache seiner normalen Dichte",
          "Oberhalb davon lässt sich der Stoff nicht verflüssigen",
          "Er ist der eine Druck und die eine Temperatur, bei denen Feststoff, Flüssigkeit und Gas nebeneinander bestehen",
        ],
        answer: 3,
        explain: "Die drei Koexistenzkurven treffen sich in einem einzigen Punkt. Unterhalb seines Drucks gibt es keine flüssige Phase.",
      },
      {
        q: "Warum schmilzt Trockeneis (festes CO₂) bei normalem Luftdruck nicht zu einer Pfütze?",
        choices: [
          "Weil es zum Schmelzen zu kalt ist",
          "Weil 1\u00a0bar unter dem Druck seines Tripelpunkts liegt, der Feststoff also direkt zu Gas wird",
          "Weil CO₂ überhaupt keine flüssige Phase hat",
          "Weil die Luft es am Schmelzen hindert",
        ],
        answer: 1,
        explain: "Flüssiges CO₂ gibt es nur oberhalb von 5,2\u00a0bar. Bei 1\u00a0bar sublimiert der Feststoff bei −78,5\u00a0°C.",
      },
      {
        q: "Was geschieht am kritischen Punkt?",
        choices: [
          "Der Stoff zerfällt chemisch in seine Elemente",
          "Feststoff, Flüssigkeit und Gas bestehen nebeneinander",
          "Flüssigkeit und Gas werden ununterscheidbar",
          "Der Druck fällt auf null",
        ],
        answer: 2,
        explain: "Die Dichten von Flüssigkeit und Dampf werden gleich, und die Dampfdruckkurve endet. Jenseits davon gibt es ein einziges überkritisches Fluid.",
      },
      {
        q: "Warum neigt sich die Schmelzkurve von Wasser mit steigendem Druck zu tieferen Temperaturen?",
        choices: [
          "Weil Eis weniger dicht ist als flüssiges Wasser und Druck die dichtere Phase begünstigt",
          "Weil Wasser eine ungewöhnlich hohe Wärmekapazität hat",
          "Weil Eis Wärme besser leitet als Wasser",
          "Weil Druck Schmelzpunkte immer senkt",
        ],
        answer: 0,
        explain: "Bei den meisten Stoffen ist der Feststoff dichter, und die Kurve neigt sich andersherum. Die offene Struktur des Eises macht Wasser zur Ausnahme.",
      },
    ],
  },

  /* ================================================================ */
  "stirling-and-other-cycles": {
    Theory: () => (
      <>
        <h2>Ein Rezept, viele Maschinen</h2>
        <p>
          Jeder Gaskreisprozess ist aus den vier Prozessen von Einheit 2 zusammengesetzt: das Gas
          verdichten, solange es kalt ist, es erhitzen, es sich ausdehnen lassen, solange es heiß
          ist, es abkühlen. Weil heißes Gas stärker schiebt als kaltes, gibt die Ausdehnung mehr
          Arbeit, als die Verdichtung gekostet hat. Die Maschinen unterscheiden sich darin, wie
          geheizt und gekühlt wird.
        </p>
        <table>
          <thead>
            <tr><th>Prozess</th><th>Verdichtung / Ausdehnung</th><th>Wärme hinein / hinaus</th><th>Zu finden in</th></tr>
          </thead>
          <tbody>
            <tr><td>Otto</td><td>adiabatisch</td><td>bei konstantem Volumen</td><td>Benzinmotoren</td></tr>
            <tr><td>Diesel</td><td>adiabatisch</td><td>hinein bei konstantem Druck, hinaus bei konstantem Volumen</td><td>Dieselmotoren</td></tr>
            <tr><td>Brayton (Joule)</td><td>adiabatisch</td><td>bei konstantem Druck</td><td>Gasturbinen, Strahltriebwerken</td></tr>
            <tr><td>Stirling</td><td>isotherm</td><td>bei konstantem Volumen, über einen Regenerator</td><td>Sonderanwendungen</td></tr>
            <tr><td>Carnot</td><td>isotherm und adiabatisch</td><td>bei konstanter Temperatur</td><td>Lehrbüchern</td></tr>
          </tbody>
        </table>

        <h2>Der Brayton-Prozess</h2>
        <p>
          Eine Gasturbine erledigt die vier Schritte an vier verschiedenen Orten, während das Gas
          stetig hindurchströmt: ein Verdichter, eine zur Strömung offene Brennkammer (konstanter
          Druck), eine Turbine und die Atmosphäre als Kühler. Ihr idealer Wirkungsgrad hängt nur vom
          <strong> Druckverhältnis</strong> ab:
        </p>
        <div className="formula">
          η_Brayton = 1 − 1 / r_p^((γ−1)/γ)
          <span className="note">r_p = 30 und γ = 1,4 ergeben 62&nbsp;%</span>
        </div>
        <p>
          Ein Strahltriebwerk ist ein Brayton-Prozess, der seiner Turbine nur so viel Arbeit
          entnimmt, wie der Verdichter braucht, und den Rest der Entspannung nutzt, um das Abgas zu
          beschleunigen.
        </p>

        <h2>Was das T-S-Diagramm zeigt</h2>
        <p>
          Zeichne irgendeinen Kreisprozess in Temperatur-Entropie-Achsen und rahme ihn mit dem
          Carnot-Rechteck zwischen seiner höchsten und seiner tiefsten Temperatur ein. Der
          Wirkungsgrad des Prozesses bleibt in dem Maß hinter Carnot zurück, in dem er den Rahmen
          nicht füllt: überall dort, wo Wärme unter der Höchsttemperatur hineinkommt oder über der
          tiefsten hinausgeht. Im Otto-Prozess kommt Wärme entlang der ganzen schrägen Linie vom Ende
          der Verdichtung bis zum Gipfel hinein und geht entlang der ganzen Linie vom Ende der
          Ausdehnung abwärts hinaus; seine mittleren Temperaturen von Zufuhr und Abgabe liegen weit
          von den Extremen entfernt. Das ist dieselbe Lehre wie beim Dampfkraftwerk.
        </p>

        <h2>Stirlings Regenerator</h2>
        <p>
          1816, acht Jahre vor Carnots Buch, ließ sich der schottische Pfarrer Robert Stirling eine
          Maschine patentieren, deren Idee den Kern der Sache trifft. Sein Gas ist eingeschlossen und
          wird von außen beheizt. Es wird verdichtet, während es Kontakt zur kalten Seite hat, und
          dehnt sich aus, während es Kontakt zur heißen Seite hat; dazwischen wird es durch einen
          <strong> Regenerator</strong> hin- und hergeschoben, ein Paket aus Metallgeflecht. Auf dem
          Weg zur kalten Seite lässt das heiße Gas seine Wärme im Geflecht; auf dem Rückweg nimmt es
          sie wieder auf.
        </p>
        <p>
          Mit einem idealen Regenerator kosten das Erwärmen und Abkühlen bei konstantem Volumen von
          außen nichts. Wärme aus der Quelle kommt nur während der isothermen Ausdehnung bei der
          Höchsttemperatur hinein und geht nur während der isothermen Verdichtung bei der tiefsten
          hinaus. Der gesamte Austausch mit der Außenwelt geschieht bei den beiden äußersten Temperaturen;
          der ideale Stirling-Prozess erreicht also den Carnot-Wirkungsgrad, obwohl er kein
          Carnot-Prozess ist. Schalte den Regenerator im Labor ab, um zu sehen, was er wert ist.
        </p>

        <h2>Warum dein Auto keinen Carnot-Motor hat</h2>
        <p>
          Der Wirkungsgrad auf dem Papier ist eine Anforderung unter mehreren.
        </p>
        <ul>
          <li><strong>Leistung.</strong> Isotherme Schritte verlangen, dass Wärme einströmt, während das Gas Arbeit verrichtet, über einen kleinen Temperaturunterschied: Das ist langsam. Ein Carnot-Prozess umschließt im p-V-Diagramm zudem nur einen schmalen Streifen, liefert also wenig Arbeit für seine Größe und seinen Spitzendruck. Probier es im Labor aus.</li>
          <li><strong>Wärmeübertragung.</strong> Brennt der Kraftstoff im Zylinder (Otto, Diesel), ist die Wärme sofort im Gas, ohne Wand dazwischen. Stirlingmotoren müssen ihre ganze Wärme durch Erhitzerrohre drücken, was sie schwer und träge macht.</li>
          <li><strong>Werkstoffe.</strong> Das Gas in einem Benzinmotor erreicht für Millisekunden 2.500&nbsp;K, während die Wände kühl bleiben. Eine Turbinenschaufel sitzt ständig im heißen Strom, was das Gas am Eintritt einer Kraftwerksturbine selbst mit gekühlten Einkristallschaufeln auf grob 1.700–1.900&nbsp;K begrenzt.</li>
        </ul>
        <p>
          Stirlingmotoren halten sich dort, wo ihre Stärken zählen: Sie laufen leise mit jeder
          Wärmequelle. Man nutzt sie in manchen U-Booten, mit Sonnenkonzentratoren und, rückwärts
          betrieben, als Kühler, die sehr tiefe Temperaturen erreichen.
        </p>
      </>
    ),
    lab: {
      title: "Fünf Kreisprozesse, ein Temperaturpaar",
      intro: (
        <>
          <p>
            Alle Prozesse nutzen dieselbe Luftmenge und starten bei 300&nbsp;K; du wählst die
            Höchsttemperatur und das Verdichtungsverhältnis (bei Brayton das Druckverhältnis). Das
            gestrichelte Rechteck rechts ist der Carnot-Prozess zwischen denselben Extremen.
          </p>
          <ul>
            <li>Otto bei 10 : 1 und Diesel bei 20 : 1: Welcher ist effizienter? Und beim gleichen Verhältnis?</li>
            <li>Wie viel vom Carnot-Rechteck füllt der Otto-Prozess? Was geschieht, wenn du das Verdichtungsverhältnis erhöhst?</li>
            <li>Vergleiche Stirling mit und ohne Regenerator.</li>
            <li>Wähle Carnot. Er erreicht die Grenze. Vergleiche nun seine Arbeit pro Umlauf und die Form seiner Schleife im p-V-Diagramm mit den anderen.</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Wie groß ist der ideale Wirkungsgrad (in Prozent) einer Gasturbine mit Druckverhältnis 20 und γ = 1,4? (20^0,2857 ≈ 2,354)",
        answer: 57.5,
        unit: "%",
        tolerancePct: 1,
        hint: "η = 1 − 1 / r_p^((γ−1)/γ).",
        explain: "1 − 1/2,354 = 0,575.",
      },
      {
        prompt: "Ein idealer Stirlingmotor mit vollkommenem Regenerator arbeitet zwischen 900\u00a0K und 300\u00a0K. Wie groß ist sein Wirkungsgrad in Prozent?",
        answer: 66.7,
        unit: "%",
        tolerancePct: 1,
        hint: "Mit vollkommenem Regenerator erreicht er den Carnot-Wert.",
        explain: "1 − 300/900 = 66,7\u00a0%.",
      },
      {
        prompt: "In einer Gasturbine liefert die Turbine 800\u00a0kJ pro kg Luft, und der Verdichter braucht 450\u00a0kJ pro kg. Zugeführt werden 900\u00a0kJ Wärme pro kg. Wie groß ist der Wirkungsgrad in Prozent?",
        answer: 38.9,
        unit: "%",
        tolerancePct: 1,
        hint: "Nettoarbeit = Turbinenarbeit − Verdichterarbeit.",
        explain: "(800 − 450) / 900 = 0,389.",
      },
    ],
    quiz: [
      {
        q: "Wovon hängt der Wirkungsgrad des idealen Brayton-Prozesses ab?",
        choices: ["Allein von der Höchsttemperatur im Prozess", "Von der Größe der Turbine", "Vom Druckverhältnis (und von γ)", "Vom verwendeten Brennstoff"],
        answer: 2,
        explain: "η = 1 − r_p^(−(γ−1)/γ). Die Höchsttemperatur bestimmt, wie viel Arbeit jedes Kilogramm Luft liefert.",
      },
      {
        q: "Was tut der Regenerator eines Stirlingmotors?",
        choices: [
          "Er zündet den Brennstoff",
          "Er speichert Wärme des Gases auf dem Weg zur kalten Seite und gibt sie auf dem Rückweg zurück",
          "Er verdichtet das Gas",
          "Er kühlt das Abgas, bevor es austritt",
        ],
        answer: 1,
        explain: "Die Wärme für die Schritte bei konstantem Volumen wird in der Maschine wiederverwendet; die Quelle liefert Wärme nur bei der Höchsttemperatur.",
      },
      {
        q: "Ein Otto- und ein Carnot-Prozess arbeiten zwischen derselben höchsten und tiefsten Temperatur. Warum ist der Otto-Prozess weniger effizient?",
        choices: [
          "Er nimmt viel Wärme unter der Höchsttemperatur auf und gibt viel über der tiefsten ab",
          "Er hat mehr Reibung",
          "Er nutzt ein anderes Gas",
          "Er läuft schneller",
        ],
        answer: 0,
        explain: "Im T-S-Diagramm lässt der Otto-Prozess die Ecken des Carnot-Rechtecks leer. Die mittleren Temperaturen von Zufuhr und Abgabe entscheiden.",
      },
      {
        q: "Warum wird der Carnot-Prozess in praktischen Maschinen nicht verwendet?",
        choices: [
          "Er verletzt den zweiten Hauptsatz",
          "Er funktioniert nur mit Dampf",
          "Sein Wirkungsgrad ist zu niedrig",
          "Er liefert wenig Arbeit pro Umlauf, und seine isothermen Schritte sind langsam",
        ],
        answer: 3,
        explain: "Die Schleife ist im p-V-Diagramm ein schmaler Streifen, und Wärmeaustausch bei konstanter Temperatur braucht Zeit.",
      },
      {
        q: "Was begrenzt die Höchsttemperatur in einer Gasturbine stärker als in einem Benzinmotor?",
        choices: [
          "Der Brennstoff verbrennt in einer Turbine kühler",
          "Turbinen brauchen weniger Luft",
          "Die Schaufeln sitzen ständig im heißen Gas, die Zylinderwand nur für Augenblicke",
          "Turbinen haben ein niedrigeres Druckverhältnis",
        ],
        answer: 2,
        explain: "Die Spitzentemperatur eines Kolbenmotors hält nur Millisekunden pro Umlauf an. Turbinenschaufeln müssen die Gastemperatur dauernd aushalten.",
      },
    ],
  },
};

import type { LessonContentDe } from "../localize";

export const unit2De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "gas-laws": {
    Theory: () => (
      <>
        <h2>Druck wird gezählt, nicht angenommen</h2>
        <p>
          Ein Gas drückt auf die Wände seines Behälters, weil seine Teilchen dagegen stoßen. Jedes
          Teilchen, das von einer Wand abprallt, kehrt einen Teil seines Impulses um, und die Wand
          spürt einen winzigen Schub. Es sind so viele Schübe pro Sekunde, dass sie zu einer stetigen
          Kraft verschwimmen. <strong>Druck</strong> ist diese Kraft pro Fläche, gemessen in Pascal
          (1&nbsp;Pa = 1&nbsp;N/m²; der normale Luftdruck beträgt 101.325&nbsp;Pa, etwa 1&nbsp;bar).
        </p>
        <p>
          Alles in dieser Lektion folgt aus der Frage, was die Zahl und die Wucht dieser Stöße
          ändert. Catalyst führt das Gasgesetz von der Seite der Chemie ein; hier misst das Labor den
          Druck aus den Stößen selbst, sodass das Gesetz ein Ergebnis ist und keine Vorgabe.
        </p>

        <h2>Drei Versuche, drei Gesetze</h2>
        <ul>
          <li>
            <strong>Gesetz von Boyle-Mariotte</strong> (Robert Boyle, 1662): Bei konstanter
            Temperatur verdoppelt sich der Druck, wenn man das Volumen halbiert. Dieselben Teilchen
            treffen eine kleinere Wandfläche öfter. <em>p · V = konstant</em>.
          </li>
          <li>
            <strong>Gesetz von Charles</strong> (Jacques Charles, 1780er-Jahre; 1802 von Gay-Lussac
            veröffentlicht, im Deutschen oft erstes Gesetz von Gay-Lussac): Bei konstantem Druck
            wächst das Volumen proportional zur absoluten Temperatur. <em>V / T = konstant</em>. Ein
            Ballon, der aus dem warmen Zimmer in den Frost kommt, schrumpft.
          </li>
          <li>
            <strong>Gesetz von Amontons</strong> (im Deutschen auch zweites Gesetz von Gay-Lussac): Bei konstantem
            Volumen wächst der Druck proportional zur absoluten Temperatur.
            <em> p / T = konstant</em>. Das ist das Gasthermometer aus Einheit 0 und der Grund, warum
            eine Spraydose nicht ins Feuer darf.
          </li>
        </ul>
        <p>
          Alle drei brauchen die Temperatur in <strong>Kelvin</strong>. Ein Gas, das von 10&nbsp;°C auf
          20&nbsp;°C erwärmt wird, hat nichts verdoppelt; es ist von 283&nbsp;K auf 293&nbsp;K gekommen, ein Anstieg
          um 3,5&nbsp;%.
        </p>

        <h2>Ein Gesetz</h2>
        <div className="formula">
          p · V = n · R · T &nbsp;&nbsp; oder &nbsp;&nbsp; p · V = N · k · T
          <span className="note">n in mol, R = 8,314&nbsp;J/(mol·K); N ist die Teilchenzahl, k = 1,381 × 10⁻²³ J/K</span>
        </div>
        <p>
          Beide Formen sagen dasselbe, einmal zählt man die Teilchen in Mol (6,022 × 10²³ Stück),
          einmal einzeln. Beachte, was fehlt: die Art des Gases. Ein Mol Helium und ein Mol
          Kohlendioxid füllen bei gleicher Temperatur und gleichem Druck dasselbe Volumen, 22,4 Liter
          bei 0&nbsp;°C und 1,013&nbsp;bar. Schwere Moleküle stoßen härter, sind aber langsamer, und die beiden
          Effekte heben sich genau auf (nächste Lektion).
        </p>

        <h2>Das ideale Gas und seine Grenzen</h2>
        <p>
          Das Gesetz setzt ein <strong>ideales Gas</strong> voraus: Teilchen, die keinen Platz
          brauchen und außer bei Stößen keine Kräfte spüren. Luft bei Raumbedingungen kommt dem bis
          auf Bruchteile eines Prozents nahe, weil die Moleküle nur etwa ein Tausendstel des Raums
          ausfüllen. Presst oder kühlt man ein Gas stark genug, zeigen sich zwei Dinge:
        </p>
        <ul>
          <li>Das Eigenvolumen der Teilchen zählt. Es gibt weniger freien Raum, als der Behälter vermuten lässt, und der Druck ist höher, als das Gesetz vorhersagt.</li>
          <li>Die Teilchen ziehen sich auf kurze Entfernung an. Das hält sie von den Wänden zurück und senkt den Druck, und bei genügend tiefer Temperatur lässt es das Gas zur Flüssigkeit kondensieren.</li>
        </ul>
        <p>
          Johannes Diderik van der Waals fasste beide Korrekturen 1873 in eine Gleichung. Im Labor
          kannst du die erste einschalten, indem du den Teilchen eine Größe gibst. Die zweite kehrt
          in Einheit 5 wieder.
        </p>
        <div className="callout note">
          <span className="co-title">Zur flachen Welt des Labors</span>
          <p>
            Die Teilchen in den Simulationen dieser Einheit bewegen sich in einer Ebene, nicht im
            Raum. Das Gasgesetz behält dort seine Form (Druck mal Fläche gleich N·k·T), und ebenso
            alles, was das Labor zeigen soll. Wo sich eine Zahl zwischen zwei und drei Dimensionen
            unterscheidet, sagt es der Text.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Ein Zylinder voller hüpfender Teilchen",
      intro: (
        <>
          <p>
            Ein Zylinder mit Kolben. Über Druck wird der Simulation nichts vorgegeben: Das Programm
            summiert den Impuls, den die Wände erhalten, über ein paar Sekunden gemittelt, und
            vergleicht ihn mit N·k·T / V. „Diesen Punkt festhalten“ trägt die Messung ins Diagramm
            ein; die gestrichelte Kurve ist, was das Gasgesetz für die jetzigen Einstellungen
            vorhersagt.
          </p>
          <ul>
            <li>Lass die Teilchen punktförmig und halte den Druck bei fünf verschiedenen Volumina fest. Folgen die Punkte der Kurve? Was zeigt p·V / (N·k·T)?</li>
            <li>Stell das Diagramm auf „p gegen T“ und halte bei festem Volumen Punkte von 100&nbsp;K bis 900&nbsp;K fest. Wohin zeigt die Gerade durch sie?</li>
            <li>Verdopple die Teilchenzahl. Was geschieht mit dem Druck?</li>
            <li>Mach die Teilchen nun zu großen Scheiben und verdichte das Gas. In welche Richtung weicht der gemessene Druck vom Gasgesetz ab, und warum?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Eine Spritze enthält 2,0\u00a0L Luft bei 100\u00a0kPa. Sie wird langsam bei konstanter Temperatur auf 0,5\u00a0L zusammengedrückt. Wie groß ist der Druck in kPa?",
        answer: 400,
        unit: "kPa",
        hint: "Boyle-Mariotte: p₁ · V₁ = p₂ · V₂.",
        explain: "100\u00a0kPa · 2,0\u00a0L / 0,5\u00a0L = 400\u00a0kPa.",
      },
      {
        prompt: "Ein Autoreifen enthält Luft mit 250\u00a0kPa (absolut) bei 20\u00a0°C. Nach schneller Fahrt hat er 50\u00a0°C; sein Volumen ist unverändert. Wie groß ist der Druck in kPa?",
        answer: 275.6,
        unit: "kPa",
        tolerancePct: 1,
        hint: "In Kelvin rechnen: 293,15\u00a0K und 323,15\u00a0K. p / T ist konstant.",
        explain: "250\u00a0kPa · 323,15 / 293,15 ≈ 275,6\u00a0kPa.",
      },
      {
        prompt: "Wie viele Mol Gas sind in einer 10-L-Flasche bei 200\u00a0kPa und 300\u00a0K? (R = 8,314\u00a0J/(mol·K))",
        answer: 0.802,
        unit: "mol",
        hint: "n = p·V / (R·T), mit p in Pa und V in m³ (10\u00a0L = 0,010\u00a0m³).",
        explain: "n = 200.000 · 0,010 / (8,314 · 300) = 2.000 / 2.494 ≈ 0,802\u00a0mol.",
      },
    ],
    quiz: [
      {
        q: "Woher kommt der Druck eines Gases auf seinen Behälter?",
        choices: [
          "Vom Gewicht des Gases, das auf dem Boden lastet",
          "Davon, dass sich die Teilchen auf Abstand abstoßen, wie gleiche Ladungen",
          "Vom Impuls, den die Teilchen beim Abprallen an die Wände abgeben",
          "Von der Wärme, die das Gas enthält",
        ],
        answer: 2,
        explain: "Jeder Abprall ändert den Impuls eines Teilchens, und die Wand erhält die entgegengesetzte Änderung. Über alle Stöße pro Sekunde und Fläche summiert, ist das der Druck.",
      },
      {
        q: "Ein Gas wird bei konstanter Temperatur auf ein Drittel seines Volumens verdichtet. Was geschieht mit dem Druck?",
        choices: ["Er verdreifacht sich", "Er sinkt auf ein Drittel", "Er steigt auf das Neunfache", "Er bleibt gleich"],
        answer: 0,
        explain: "Boyle-Mariotte: p · V ist konstant, ein Drittel des Volumens bedeutet also den dreifachen Druck.",
      },
      {
        q: "Ein verschlossener starrer Gasbehälter wird von 27\u00a0°C auf 327\u00a0°C erwärmt. Was geschieht mit dem Druck?",
        choices: ["Er steigt etwa auf das Zwölffache", "Er verdoppelt sich", "Er steigt um etwa 10\u00a0%", "Er vervierfacht sich"],
        answer: 1,
        explain: "In Kelvin geht die Temperatur von 300\u00a0K auf 600\u00a0K, ein Faktor zwei, und ebenso der Druck bei konstantem Volumen.",
      },
      {
        q: "Ein Mol Helium und ein Mol Kohlendioxid haben dieselbe Temperatur und denselben Druck. Welches nimmt mehr Volumen ein?",
        choices: [
          "Das Kohlendioxid, weil seine Moleküle größer sind",
          "Das Helium, weil seine Atome schneller sind",
          "Das hängt vom Behälter ab",
          "Beide nehmen dasselbe Volumen ein",
        ],
        answer: 3,
        explain: "Die ideale Gasgleichung enthält keine Eigenschaft des Gases. Gleich viele Teilchen füllen bei gleichem p und T gleiche Volumina.",
      },
      {
        q: "Gibt man den Teilchen im Labor eine Größe, liegt der gemessene Druck über der Vorhersage des Gasgesetzes. Warum?",
        choices: [
          "Große Teilchen sind schwerer und stoßen härter",
          "Die Teilchen haben weniger freien Raum, erreichen die Wände also öfter",
          "Große Teilchen sind heißer als kleine",
          "Der Kolben ist undicht, wenn die Teilchen groß sind, die Anzeige ist also falsch",
        ],
        answer: 1,
        explain: "Die Scheiben versperren einander einen Teil des Volumens. Das wirksame freie Volumen ist kleiner, und die Stoßrate an den Wänden steigt.",
      },
    ],
  },

  /* ================================================================ */
  "kinetic-theory": {
    Theory: () => (
      <>
        <h2>Von den Stößen zur Formel</h2>
        <p>
          Nimm das Bild der letzten Lektion ernst und rechne es durch. N Teilchen der Masse m in
          einem Kasten vom Volumen V stoßen gegen die Wände; je schneller sie sind, desto öfter
          stoßen sie und desto mehr Impuls überträgt jeder Stoß. Der Druck hängt also vom Mittelwert
          des Geschwindigkeitsquadrats ab:
        </p>
        <div className="formula">
          p · V = ⅓ · N · m · ⟨v²⟩
          <span className="note">⟨v²⟩ ist der Mittelwert der quadrierten Geschwindigkeiten; das ⅓ verteilt die Bewegung auf drei Richtungen</span>
        </div>
        <p>
          Hält man das neben das Gasgesetz p · V = N · k · T, das aus Versuchen stammt, passen die
          beiden nur zusammen, wenn
        </p>
        <div className="formula">
          ½ · m · ⟨v²⟩ = 3/2 · k · T
        </div>
        <p>
          Das ist das zentrale Ergebnis der kinetischen Gastheorie. <strong>Die mittlere
          Bewegungsenergie eines Gasteilchens ist ein festes Vielfaches der absoluten Temperatur und
          hängt von nichts anderem ab</strong>: nicht vom Druck, nicht von der Art des Gases.
          Temperatur ist nicht mehr nur das, was ein Thermometer zeigt. Sie ist Energie pro Teilchen.
        </p>

        <h2>Wie schnell ist das?</h2>
        <p>
          Nach der Geschwindigkeit aufgelöst ergibt sich die quadratisch gemittelte Geschwindigkeit,
          v = √(3kT/m). Für Stickstoffmoleküle bei 300&nbsp;K (27&nbsp;°C) sind das etwa 517&nbsp;m/s, für Heliumatome etwa 1.370&nbsp;m/s, für Wasserstoffmoleküle etwa 1.930&nbsp;m/s. Bei gleicher Temperatur hat jedes
          Gas dieselbe mittlere Bewegungsenergie, leichtere Teilchen müssen also schneller sein, und zwar um
          die Wurzel aus dem Massenverhältnis. Das ist der in der letzten Lektion versprochene
          Ausgleich: Ein schweres Molekül trifft eine Wand härter, aber seltener, und der Druck kommt
          gleich heraus.
        </p>
        <p>
          Es erklärt auch, warum die Erde ihren Stickstoff und Sauerstoff behalten hat, aber fast
          keinen Wasserstoff und kein Helium: Bei den leichten Gasen ist ein merklicher Anteil der
          Moleküle schnell genug, um vom oberen Rand der Atmosphäre der Schwerkraft des Planeten zu
          entkommen.
        </p>

        <h2>Nicht eine Geschwindigkeit, sondern eine Verteilung</h2>
        <p>
          Stöße verteilen die Energie ständig um; in jedem Augenblick sind manche Teilchen fast in
          Ruhe und einige wenige mehrfach schneller als der Durchschnitt. James Clerk Maxwell
          berechnete die entstehende Verteilung 1860, und Ludwig Boltzmann zeigte in den
          1870er-Jahren, warum jedes sich selbst überlassene Gas dort landet. Die
          <strong> Maxwell-Boltzmann-Verteilung</strong> steigt von null an, erreicht ein Maximum und
          hat einen langen Ausläufer zu hohen Geschwindigkeiten. Höhere Temperatur schiebt sie nach
          rechts und macht sie flacher; bei einem schwereren Gas gleicher Temperatur ist sie schmaler
          und liegt weiter links.
        </p>
        <p>
          Der Ausläufer zählt weit mehr, als seine Größe vermuten lässt. Verdunstung, die
          Geschwindigkeit chemischer Reaktionen und das Entweichen von Gasen aus Planeten werden alle
          von den wenigen Teilchen weit draußen bestimmt, und deshalb können mäßige
          Temperaturänderungen diese Raten stark verändern.
        </p>
        <div className="callout note">
          <span className="co-title">Zwei Dimensionen im Labor</span>
          <p>
            Die Teilchen des Labors bewegen sich in einer Ebene. Dort ist die mittlere
            Bewegungsenergie k·T statt 3/2 k·T (zwei Richtungen statt drei), und die Kurve steigt
            nahe null proportional zu v statt zu v². Ihre Gesamtform, ihre Verschiebung mit
            Temperatur und Masse und die Art, wie Stöße sie erzeugen, sind gleich.
          </p>
        </div>

        <h2>Gleichverteilung</h2>
        <p>
          Die Energie verteilt sich gleichmäßig auf alle unabhängigen Arten, auf die ein Teilchen sie
          tragen kann: Jeder solche <strong>Freiheitsgrad</strong> bekommt im Mittel ½ k·T. Ein
          einzelnes Atom kann sich nur in drei Richtungen bewegen: 3/2 k·T. Ein zweiatomiges Molekül
          wie N₂ kann außerdem um zwei Achsen taumeln: 5/2 k·T. Deshalb braucht ein Mol Luft mehr
          Wärme pro Kelvin als ein Mol Helium, und das legt die Zahl γ fest, der du in der nächsten
          Lektion begegnest. In einem Gemisch bekommt jede Molekülsorte denselben Anteil; das Labor
          zeigt es für eine leichte und eine schwere Sorte.
        </p>

        <h2>Schnelle Moleküle, langsame Gerüche</h2>
        <p>
          Wenn sich Luftmoleküle mit 500&nbsp;m/s bewegen, warum braucht Kaffeeduft eine Minute durch die
          Küche? Weil kein Molekül auf gerader Bahn irgendwohin kommt. In Zimmerluft fliegt ein
          Molekül nur etwa 70 Nanometer, bis es ein anderes trifft, rund sieben Milliarden Mal pro
          Sekunde, und jeder Stoß schickt es in eine neue Richtung. Das Ergebnis ist eine Irrfahrt:
          Nach N Schritten ist ein Wanderer im Mittel nur √N Schritte vom Start entfernt. Ausbreitung
          auf diese Weise heißt <strong>Diffusion</strong>, und über Meter ist sie hoffnungslos
          langsam. Echte Gerüche durchqueren Zimmer auf Luftströmungen: wieder Konvektion.
        </p>
      </>
    ),
    lab: {
      title: "Die Verteilung der Geschwindigkeiten",
      intro: (
        <>
          <p>
            140 Scheiben stoßen in einem Kasten. Die Säulen sind das Histogramm ihrer
            Geschwindigkeiten, über die letzten Sekunden aufgebaut; die Kurven sind die
            Maxwell-Boltzmann-Verteilung für die gewählte Temperatur (in ihrer zweidimensionalen
            Form). Blau ist die leichte Sorte, Bernsteingelb die mit der vierfachen Masse.
          </p>
          <ul>
            <li>Drück „Alle mit derselben Energie“. Das Histogramm beginnt für jede Sorte als einzelne Spitze. Wie viele Stöße braucht es, bis die Säulen zur Kurve passen?</li>
            <li>Bei halb und halb: Vergleiche die beiden mittleren Geschwindigkeiten. Wie ist ihr Verhältnis? Vergleiche die beiden mittleren Bewegungsenergien.</li>
            <li>Erhöhe die Temperatur von 150&nbsp;K auf 600&nbsp;K. Um welchen Faktor wächst die mittlere Geschwindigkeit?</li>
            <li>Welcher Anteil der leichten Teilchen ist ungefähr schneller als das Doppelte der mittleren Geschwindigkeit? Achte darauf, wie oft einzelne Scheiben dorthin kommen.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Nach der kinetischen Gastheorie ist die absolute Temperatur eines Gases ein Maß für …",
        choices: [
          "die mittlere Bewegungsenergie seiner Teilchen",
          "die Gesamtenergie aller seiner Teilchen zusammen",
          "die Geschwindigkeit seiner schnellsten Teilchen",
          "die Zahl der Stöße pro Sekunde",
        ],
        answer: 0,
        explain: "½ m⟨v²⟩ = 3/2 kT: Energie pro Teilchen, unabhängig davon, wie viele Teilchen es sind.",
      },
      {
        q: "Heliumatome haben etwa ein Siebtel der Masse von Stickstoffmolekülen. Bei gleicher Temperatur sind Heliumatome im Mittel …",
        choices: [
          "siebenmal so schnell",
          "genauso schnell",
          "etwa 2,6-mal so schnell",
          "langsamer, weil sie leichter sind",
        ],
        answer: 2,
        explain: "Gleiche mittlere Bewegungsenergie heißt: Die Geschwindigkeit ist umgekehrt proportional zur Wurzel aus der Masse: √7 ≈ 2,6.",
      },
      {
        q: "Alle Teilchen eines Gases starten mit genau derselben Geschwindigkeit. Was geschieht mit der Geschwindigkeitsverteilung?",
        choices: [
          "Sie bleibt für immer eine einzelne Spitze, weil die Gesamtenergie erhalten bleibt",
          "Alle Teilchen werden allmählich langsamer",
          "Die Teilchen spalten sich in eine schnelle und eine langsame Gruppe",
          "Stöße verbreitern sie zur Maxwell-Boltzmann-Form",
        ],
        answer: 3,
        explain: "Jeder Stoß teilt die Energie ungleich zwischen den Partnern auf. Nach wenigen Stößen pro Teilchen hat die Verteilung ihre Gleichgewichtsform; die Gesamtenergie bleibt unverändert.",
      },
      {
        q: "Was besagt der Gleichverteilungssatz?",
        choices: [
          "Alle Teilchen eines Gases haben dieselbe Geschwindigkeit",
          "Im Mittel trägt jeder Freiheitsgrad die Energie ½ k·T",
          "Alle Gase haben bei gleicher Temperatur genau dieselbe Dichte",
          "Der Druck verteilt sich gleichmäßig auf die Wände",
        ],
        answer: 1,
        explain: "Drei Bewegungsrichtungen ergeben 3/2 kT pro Atom; ein Molekül, das auch rotieren kann, trägt mehr.",
      },
      {
        q: "Luftmoleküle bewegen sich mit etwa 500\u00a0m/s. Warum braucht ein Geruch trotzdem lange, um durch ein Zimmer zu diffundieren?",
        choices: [
          "Duftmoleküle sind viel schwerer und langsamer als Luftmoleküle",
          "Die Moleküle verlieren unterwegs ihre Energie",
          "Ständige Stöße machen jeden Weg zu einer Irrfahrt",
          "Die Nase braucht Zeit, um die Moleküle zu erkennen",
        ],
        answer: 2,
        explain: "Bei einer freien Weglänge von etwa 70\u00a0nm zwischen den Stößen geht es nur mit der Wurzel aus der Schrittzahl voran.",
      },
    ],
  },

  /* ================================================================ */
  "first-law": {
    Theory: () => (
      <>
        <h2>Der Speicher und die zwei Türen</h2>
        <p>
          Die <strong>innere Energie</strong> U eines Körpers ist die gesamte Energie der
          ungeordneten Bewegung seiner Teilchen und der Kräfte zwischen ihnen. Beim idealen Gas zählt
          nur die Bewegung, U hängt also von der Temperatur ab und von nichts sonst:
          U = 3/2 · n·R·T für ein Gas aus einzelnen Atomen, 5/2 · n·R·T für Luft.
        </p>
        <p>
          Es gibt genau zwei Wege, diesen Speicher zu ändern. <strong>Wärme</strong> Q überquert die
          Grenze wegen eines Temperaturunterschieds. <strong>Arbeit</strong> W überquert sie, wenn
          eine Kraft etwas bewegt: einen Kolben, einen Rührer, einen elektrischen Strom. Der
          <strong> erste Hauptsatz der Thermodynamik</strong> ist die Aussage, dass sonst nichts
          geschieht: Energie bleibt erhalten, und dies sind ihre einzigen zwei Türen.
        </p>
        <div className="formula">
          ΔU = Q − W
          <span className="note">Q: Wärme, die IN das Gas fließt. W: Arbeit, die das Gas an seiner Umgebung VERRICHTET.</span>
        </div>
        <div className="callout warn">
          <span className="co-title">Eine Vorzeichenregel, durchgehend</span>
          <p>
            In diesem Kurs ist Q positiv, wenn Wärme ins Gas hineinfließt, und W positiv, wenn das
            Gas Arbeit an seiner Umgebung verrichtet (es dehnt sich aus und schiebt). Wärme hinein
            erhöht U, Arbeit hinaus senkt es. Viele Schul- und Chemiebücher, gerade im
            deutschsprachigen Raum, zählen die <em>am</em> Gas verrichtete Arbeit positiv und
            schreiben ΔU = Q + W. Beides ist richtig; man darf es nur nie mischen.
          </p>
        </div>

        <h2>Arbeit ist die Fläche unter der Kurve</h2>
        <p>
          Ein Gas mit dem Druck p schiebt einen Kolben der Fläche A mit der Kraft p·A. Bewegt sich
          der Kolben ein kleines Stück hinaus, wächst das Volumen um ΔV, und das Gas verrichtet die
          Arbeit
        </p>
        <div className="formula">
          W = p · ΔV
          <span className="note">Pascal × Kubikmeter = Joule; 100&nbsp;kPa × 1&nbsp;L = 100&nbsp;J</span>
        </div>
        <p>
          Ändert sich der Druck unterwegs, summiert man die kleinen Schritte. Im
          <strong> p-V-Diagramm</strong>, mit dem Volumen nach rechts und dem Druck nach oben, ist
          diese Summe die Fläche unter dem Weg. Ausdehnung (nach rechts) ist vom Gas verrichtete
          Arbeit; Verdichtung (nach links) ist am Gas verrichtete Arbeit, und W ist negativ.
        </p>

        <h2>Vier Grundprozesse</h2>
        <table>
          <thead>
            <tr><th>Prozess</th><th>Was fest ist</th><th>Was der erste Hauptsatz sagt</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Isochor</strong></td><td>Volumen</td><td>Keine Arbeit. Alle Wärme geht in den Speicher: Q = ΔU.</td></tr>
            <tr><td><strong>Isobar</strong></td><td>Druck</td><td>W = p·ΔV. Die Wärme bezahlt Arbeit und Erwärmung.</td></tr>
            <tr><td><strong>Isotherm</strong></td><td>Temperatur</td><td>ΔU = 0. Alle aufgenommene Wärme geht als Arbeit hinaus: Q = W.</td></tr>
            <tr><td><strong>Adiabatisch</strong></td><td>kein Wärmeaustausch</td><td>Q = 0. Die Arbeit kommt aus dem Speicher: ΔU = −W.</td></tr>
          </tbody>
        </table>
        <p>
          Im Diagramm ist ein isochorer Schritt eine senkrechte Linie, ein isobarer eine waagerechte.
          Ein isothermer Schritt folgt einer Kurve p ∝ 1/V. Ein adiabatischer ist steiler,
          p ∝ 1/V<sup>γ</sup>, weil das Gas beim Ausdehnen abkühlt und der Druck aus zwei Gründen
          zugleich fällt. Der Exponent γ ist das Verhältnis der Wärmekapazitäten bei konstantem Druck
          und bei konstantem Volumen: 5/3 für einzelne Atome, 7/5 = 1,4 für Luft.
        </p>
        <div className="formula">
          adiabatisch: &nbsp; p · V^γ = konstant &nbsp;&nbsp; und &nbsp;&nbsp; T · V^(γ−1) = konstant
        </div>

        <h2>Die Fahrradpumpe</h2>
        <p>
          Pump einen Reifen schnell auf, und der Zylinder der Pumpe wird heiß. Das ist keine Reibung.
          Du verrichtest Arbeit an der Luft, schneller als Wärme entweichen kann; die Verdichtung ist
          also fast adiabatisch, und die Arbeit geht in die innere Energie: Die Luft erwärmt sich.
          Luft so von 1&nbsp;bar auf 4&nbsp;bar zu verdichten brächte sie von 20&nbsp;°C auf etwa 160&nbsp;°C, wenn gar
          keine Wärme entwiche. Ein Dieselmotor macht dasselbe mit Absicht: Er presst Luft auf etwa
          ein Achtzehntel ihres Volumens, was sie auf über 600&nbsp;°C erhitzt, heiß genug, den Kraftstoff
          ohne Funken zu zünden.
        </p>
        <p>
          Umgekehrt kühlt Ausdehnung: Gas, das aus einer Spraydose oder einem Reifenventil strömt, dehnt sich
          aus, verrichtet Arbeit an der umgebenden Luft und kommt kalt heraus. Aufsteigende Luft in
          der Atmosphäre kühlt aus demselben Grund ab, und so entstehen Wolken (Einheit 6).
        </p>

        <h2>Zustand und Weg</h2>
        <p>
          U hängt nur vom Zustand des Gases ab: Geh auf irgendeinem Weg von einem Punkt des Diagramms
          zu einem anderen, und ΔU ist dasselbe. Q und W hängen vom Weg ab. Deshalb sind „die Wärme
          in einem Gas“ und „die Arbeit in einem Gas“ sinnlose Ausdrücke, und genau das macht Motoren
          möglich: Über eine geschlossene Schleife ist ΔU null, die Arbeit aber, die umschlossene
          Fläche, ist es nicht.
        </p>
      </>
    ),
    lab: {
      title: "Mit einem Gas durchs p-V-Diagramm",
      intro: (
        <>
          <p>
            0,04&nbsp;mol Gas starten bei 1 Liter und 300&nbsp;K (etwa 100&nbsp;kPa). Wähle einen Prozess und bewege
            den Endpunkt mit dem Regler oder durch Ziehen. Die schattierte Fläche ist die Arbeit des
            Schritts; die Säulen zeigen Q, W und ΔU. „Diesen Schritt behalten“ legt ihn fest und
            beginnt von dort den nächsten.
          </p>
          <ul>
            <li>Dehne isotherm von 1&nbsp;L auf 2&nbsp;L aus. Wie verhalten sich Q und W zueinander, und wie groß ist ΔU?</li>
            <li>Setz zurück und dehne stattdessen adiabatisch auf 2&nbsp;L aus. Woher kommt die Arbeit jetzt? Lies die Endtemperatur ab.</li>
            <li>Verdichte adiabatisch von 1&nbsp;L auf 0,4&nbsp;L. Wie heiß wird das Gas? Vergleiche einatomiges Gas und Luft.</li>
            <li>Bau eine geschlossene Schleife: bei konstantem Druck ausdehnen, bei konstantem Volumen abkühlen, bei konstantem Druck verdichten, bei konstantem Volumen zurück zum Start erwärmen. Wie lauten die drei Summen für den ganzen Weg?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Ein Gas nimmt 500\u00a0J Wärme auf und verrichtet 200\u00a0J Arbeit an einem Kolben. Um wie viel ändert sich seine innere Energie (in J)?",
        answer: 300,
        unit: "J",
        hint: "ΔU = Q − W.",
        explain: "500\u00a0J − 200\u00a0J = +300\u00a0J.",
      },
      {
        prompt: "Ein Gas dehnt sich bei konstantem Druck von 100\u00a0kPa von 1,0\u00a0L auf 3,0\u00a0L aus. Wie viel Arbeit verrichtet es (in J)?",
        answer: 200,
        unit: "J",
        hint: "W = p · ΔV, mit 100\u00a0kPa = 100.000\u00a0Pa und 2,0\u00a0L = 0,002\u00a0m³.",
        explain: "100.000\u00a0Pa · 0,002\u00a0m³ = 200\u00a0J.",
      },
      {
        prompt:
          "Luft von 300\u00a0K wird adiabatisch auf 1/18 ihres Volumens verdichtet (γ = 1,4). Welche Temperatur hat sie danach, in K? Benutze T · V^(γ−1) = konstant.",
        answer: 953,
        unit: "K",
        tolerancePct: 2,
        hint: "T₂ = T₁ · 18^0,4.",
        explain: "18^0,4 ≈ 3,18, also T₂ ≈ 300\u00a0K · 3,18 ≈ 953\u00a0K, etwa 680\u00a0°C.",
      },
    ],
    quiz: [
      {
        q: "Mit der Regel ΔU = Q − W: Ein wärmeisoliertes Gas wird von einem Kolben verdichtet. Wie sind die Vorzeichen?",
        choices: [
          "Q ist positiv, W ist null, ΔU ist positiv",
          "Q ist null, W ist positiv, ΔU ist negativ",
          "Q ist negativ, W ist negativ, ΔU ist null",
          "Q ist null, W ist negativ, ΔU ist positiv",
        ],
        answer: 3,
        explain: "Isoliert: Q = 0. Verdichten ist Arbeit am Gas, W (vom Gas) ist also negativ, und ΔU = −W ist positiv: Das Gas erwärmt sich.",
      },
      {
        q: "Was ist im p-V-Diagramm die Arbeit, die das Gas bei einem Schritt verrichtet?",
        choices: [
          "Die Länge des Wegs",
          "Die Fläche unter dem Weg",
          "Die Steigung des Wegs am Ende",
          "Der Druck am Endpunkt",
        ],
        answer: 1,
        explain: "W ist die Summe von p · ΔV entlang des Wegs, also die Fläche zwischen Weg und Volumenachse.",
      },
      {
        q: "Ein ideales Gas dehnt sich isotherm aus und verrichtet 150\u00a0J Arbeit. Wie viel Wärme nimmt es auf?",
        choices: ["150\u00a0J", "0\u00a0J", "75\u00a0J", "300\u00a0J"],
        answer: 0,
        explain: "Bei konstanter Temperatur ändert sich die innere Energie eines idealen Gases nicht, also Q = W = 150\u00a0J.",
      },
      {
        q: "Warum wird eine Fahrradpumpe bei schnellem Pumpen heiß?",
        choices: [
          "Vor allem durch die Reibung der Kolbendichtung",
          "Weil der Gummi des Reifens Wärme abgibt",
          "Die Verdichtungsarbeit geht in die innere Energie der Luft, bevor Wärme entweichen kann",
          "Weil verdichtete Luft Wärme besser leitet",
        ],
        answer: 2,
        explain: "Eine schnelle Verdichtung ist fast adiabatisch: Q ≈ 0, die am Gas verrichtete Arbeit erhöht also seine Temperatur.",
      },
      {
        q: "Ein Gas wird im p-V-Diagramm durch eine geschlossene Schleife geführt und kehrt in seinen Ausgangszustand zurück. Welche Aussage stimmt?",
        choices: [
          "Q, W und ΔU sind alle null",
          "ΔU ist null, und die netto aufgenommene Wärme ist gleich der netto verrichteten Arbeit",
          "Die Arbeit ist null, aber unterwegs wurde netto Wärme aufgenommen, die im Gas gespeichert bleibt",
          "ΔU ist gleich der von der Schleife umschlossenen Fläche",
        ],
        answer: 1,
        explain: "U hängt nur vom Zustand ab, über eine Schleife ist also ΔU = 0. Dann ist Q = W, und W ist die umschlossene Fläche.",
      },
    ],
  },
};

import type { LessonContentDe } from "../localize";

export const unit0De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  temperature: {
    Theory: () => (
      <>
        <h2>Ein Thermometer misst sich selbst</h2>
        <p>
          Ein Thermometer zeigt nie die Temperatur der Suppe an. Es zeigt seine eigene Temperatur,
          und man wartet, bis beide übereinstimmen. In diesem Warten steckt der ganze Trick. Zwei
          Dinge, die sich berühren, tauschen Energie aus, bis sich nichts mehr ändert; dann sind sie
          im <strong>thermischen Gleichgewicht</strong>, und was sie nun gemeinsam haben, nennen wir
          <strong> Temperatur</strong>.
        </p>
        <p>
          Damit daraus eine Messung wird, braucht es noch eine Tatsache. Stimmt das Thermometer mit
          der Suppe überein und später mit dem Tee, dann wären auch Suppe und Tee miteinander im
          Gleichgewicht, wenn man sie zusammenbrächte. Das klingt zu selbstverständlich, um es
          auszusprechen, ist aber eine Erfahrungstatsache über die Welt, und sie trägt die ganze Idee
          des Thermometers. Den Rang eines Hauptsatzes bekam sie erst in den 1930er-Jahren, als der erste
          und der zweite Hauptsatz ihre Nummern längst hatten, und so wurde sie zum
          <strong> nullten Hauptsatz der Thermodynamik</strong>.
        </p>
        <div className="formula">
          Suppe ~ Thermometer und Tee ~ Thermometer ⟹ Suppe ~ Tee
          <span className="note">„~“ bedeutet: im thermischen Gleichgewicht mit</span>
        </div>

        <h2>Was da geteilt wird</h2>
        <p>
          Materie besteht aus Teilchen, die nie stillstehen. Im Gas fliegen sie frei und stoßen
          zusammen; im Festkörper zittern sie um feste Plätze. Die Temperatur ist ein Maß für die
          <strong> mittlere Bewegungsenergie</strong> dieser ungeordneten Bewegung. Berührt ein
          heißer Körper einen kalten, treffen schnelle Teilchen auf langsame und geben Stoß für Stoß
          Energie ab. Im Mittel verlieren die schnellen und gewinnen die langsamen, bis die mittleren
          Energien gleich sind. Keine Regel erzwingt das; es ist einfach das, was überwältigend viele
          zufällige Stöße zusammen ergeben.
        </p>
        <p>
          Das erste Labor unten macht genau das mit ein paar hundert Scheiben. Nichts sagt den
          Kästen, dass sie dieselbe Temperatur erreichen sollen. Sie tun es durch Anstoßen.
        </p>

        <h2>Drei Skalen</h2>
        <p>
          Eine Skala braucht Fixpunkte und eine Schrittweite. <strong>Celsius</strong> legt 0 auf den
          Gefrierpunkt des Wassers und 100 auf seinen Siedepunkt (bei normalem Luftdruck).
          <strong> Fahrenheit</strong> legt diese beiden Punkte auf 32 und 212, ein Grad Fahrenheit
          ist also 5/9 eines Grads Celsius. Die <strong>Kelvin</strong>-Skala benutzt den
          Celsius-Schritt, beginnt aber bei der tiefsten Temperatur zu zählen, die es gibt.
        </p>
        <div className="formula">
          T(K) = t(°C) + 273,15 &nbsp;&nbsp;&nbsp; t(°F) = t(°C) · 9/5 + 32
          <span className="note">eine Temperaturdifferenz von 1&nbsp;K ist gleich einer Differenz von 1&nbsp;°C</span>
        </div>
        <p>
          Mit Kelvin rechnet die Physik, denn nur dort bedeuten Verhältnisse etwas: Ein Gas bei
          600&nbsp;K hat die doppelte Teilchenenergie desselben Gases bei 300&nbsp;K, während 20&nbsp;°C in keinem
          Sinn „doppelt so warm“ ist wie 10&nbsp;°C. Achte auf die Schreibweise: 300&nbsp;K, ohne Gradzeichen.
        </p>

        <h2>Den absoluten Nullpunkt mit einer Geraden finden</h2>
        <p>
          Sperr eine feste Gasmenge in ein starres Gefäß und erwärme sie: Der Druck steigt. Trägt
          man für ein paar Bäder den Druck gegen die Temperatur in °C auf, liegen die Punkte auf
          einer Geraden. Verlängert man sie nach links, weit über alles Gemessene hinaus, erreicht
          sie den Druck null bei etwa −273&nbsp;°C, egal welches Gas und wie viel davon. Guillaume
          Amontons bemerkte um 1700, dass eine solche Gerade eine tiefstmögliche Temperatur bedeutet;
          1848 baute William Thomson, der spätere Lord Kelvin, darauf seine absolute Skala.
        </p>
        <p>
          Druck null hieße, dass die Teilchen nicht mehr gegen die Wände stoßen. Echte Gase werden
          lange vorher flüssig, die Gerade ist also eine Extrapolation, aber der Punkt, auf den sie
          zielt, ist echt: der <strong>absolute Nullpunkt</strong>, 0&nbsp;K oder −273,15&nbsp;°C. Labore haben
          Materie bis auf ein Milliardstel Kelvin an ihn herangekühlt. Ihn genau zu erreichen ist
          unmöglich, und das ist eine Art, den dritten Hauptsatz auszusprechen (Einheit 6).
        </p>
        <div className="callout note">
          <span className="co-title">Kälte ist kein Ding</span>
          <p>
            Es gibt keine „Kälte“, die aus einem Eiswürfel in deine Hand fließt. Energie verlässt
            deine Hand, und deine Nerven melden den Verlust. Die Physik braucht hier immer nur eine
            Größe, und sie fließt von der höheren Temperatur zur tieferen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Zwei Kästen, eine Temperatur",
      intro: (
        <>
          <p>
            Zwei Kästen mit Scheiben, links ein heißer, rechts ein kalter. Jede Scheibe ist nach
            ihrer Geschwindigkeit gefärbt. Mit der dünnen Wand bleiben die Scheiben auf ihrer Seite,
            können einander aber über die Wand hinweg anstoßen; mit der isolierenden Wand können sie
            das nicht. Die Temperaturen werden allein aus den Bewegungsenergien der Teilchen
            berechnet.
          </p>
          <ul>
            <li>Beobachte die ersten zwanzig Sekunden. Welcher Kasten verliert, welcher gewinnt, und wann hört der Austausch auf?</li>
            <li>Setz 180 Teilchen nach links. Liegt die gemeinsame Temperatur noch in der Mitte zwischen den beiden Startwerten? Vergleiche mit der Anzeige.</li>
            <li>Schalte mitten im Austausch auf die isolierende Wand um. Was machen die beiden Kurven?</li>
            <li>Die Kurven wackeln weiter, nachdem sie sich getroffen haben. Warum würde eine echte Tasse Tee das nicht zeigen? (Zähl die Teilchen.)</li>
          </ul>
        </>
      ),
    },
    extraLab: {
      title: "Das Gasthermometer",
      intro: (
        <>
          <p>
            Ein starrer Kasten mit 150 Gasteilchen steht in einem Bad. „Druck messen“ lässt das Gas
            eine Minute Modellzeit laufen und summiert die Stöße auf die Wände. Zwei Messungen
            stehen schon im Diagramm.
          </p>
          <ul>
            <li>Füge Messungen bei 20&nbsp;°C und 60&nbsp;°C hinzu. Liegen sie auf der Geraden durch die ersten beiden?</li>
            <li>Wo erreicht die Gerade den Druck null? Miss dasselbe Bad mehrmals: Wie stark wandert dieser Punkt?</li>
            <li>Leere das Diagramm und nimm nur das Zimmer und das heiße Bad. Warum ist die Extrapolation jetzt unsicherer?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Ein Fieberthermometer zeigt 38,5\u00a0°C. Wie viel ist das in Kelvin?",
        answer: 311.65,
        unit: "K",
        tolerancePct: 0.1,
        hint: "Addiere 273,15.",
        explain: "38,5 + 273,15 = 311,65\u00a0K.",
      },
      {
        prompt: "Ein Rezept aus den USA verlangt einen Ofen bei 350\u00a0°F. Wie viel ist das in °C?",
        answer: 176.7,
        unit: "°C",
        tolerancePct: 1,
        hint: "Erst 32 abziehen, dann mit 5/9 malnehmen.",
        explain: "(350 − 32) · 5/9 = 318 · 5/9 ≈ 176,7\u00a0°C.",
      },
      {
        prompt:
          "Ein verschlossenes starres Gasgefäß zeigt 100\u00a0kPa bei 0\u00a0°C und 136,6\u00a0kPa bei 100\u00a0°C. Bei welcher Temperatur in °C erreicht die Gerade durch diese beiden Punkte den Druck null?",
        answer: -273.2,
        unit: "°C",
        tolerancePct: 1,
        hint: "Der Druck steigt um 36,6\u00a0kPa pro 100\u00a0K. Wie viele Kelvin unter 0\u00a0°C braucht es, um 100\u00a0kPa zu verlieren?",
        explain: "Steigung 0,366\u00a0kPa/K; 100\u00a0kPa / 0,366\u00a0kPa/K ≈ 273,2\u00a0K unter 0\u00a0°C, also etwa −273,2\u00a0°C.",
      },
    ],
    quiz: [
      {
        q: "Was misst ein Thermometer in einer Tasse Tee eigentlich?",
        choices: [
          "Die im Tee gespeicherte Wärme",
          "Seine eigene Temperatur, die der des Tees gleich geworden ist",
          "Die Geschwindigkeit der schnellsten Moleküle",
          "Die Energie, die der Tee pro Sekunde an das Zimmer abgibt, in Watt",
        ],
        answer: 1,
        explain: "Ein Thermometer liest sich selbst ab. Die Anzeige ist brauchbar, weil es mit dem Tee ins thermische Gleichgewicht gekommen ist.",
      },
      {
        q: "Was sagt der nullte Hauptsatz der Thermodynamik?",
        choices: [
          "Energie kann weder erzeugt noch vernichtet werden",
          "Wärme fließt nie von selbst von kalt nach warm",
          "Der absolute Nullpunkt ist nicht erreichbar",
          "Zwei Körper, die jeweils mit einem dritten im Gleichgewicht sind, sind es auch miteinander",
        ],
        answer: 3,
        explain: "Das macht die Temperatur zu einer Eigenschaft, die ein Thermometer vergleichen kann. Die anderen drei sind der erste, zweite und dritte Hauptsatz.",
      },
      {
        q: "Ein Gas wird von 300\u00a0K auf 600\u00a0K erwärmt. Was geschieht mit der mittleren Bewegungsenergie seiner Teilchen?",
        choices: ["Sie verdoppelt sich", "Sie steigt etwa um den Faktor 1,4", "Sie steigt um 300 Joule", "Sie vervierfacht sich"],
        answer: 0,
        explain: "Auf der Kelvin-Skala ist die Temperatur proportional zur mittleren Bewegungsenergie, die doppelte Kelvin-Temperatur bedeutet also die doppelte Energie.",
      },
      {
        q: "Im Zwei-Kästen-Labor enthält der linke Kasten 180 Teilchen bei 600\u00a0K, der rechte 120 Teilchen bei 200\u00a0K. Wo landet die gemeinsame Temperatur?",
        choices: ["Bei 400\u00a0K, in der Mitte", "Bei 600\u00a0K", "Bei 440\u00a0K, näher an der größeren Gruppe", "Bei 360\u00a0K, näher an der kleineren Gruppe"],
        answer: 2,
        explain: "Die Energie wird pro Teilchen geteilt: (180 · 600 + 120 · 200) / 300 = 440\u00a0K. Die größere Gruppe zieht das Ergebnis zu sich.",
      },
      {
        q: "Warum nennt man den Nullpunkt der Gasthermometer-Geraden eine Extrapolation?",
        choices: [
          "Weil die Gerade nur geraten ist und keine Daten hat",
          "Weil die Gerade weit über den gemessenen Bereich hinaus verlängert wird",
          "Weil sich Druck unter 0\u00a0°C nicht messen lässt",
          "Weil jedes Gas bei der Messung einen ganz anderen Nullpunkt liefert, je nach Sorte",
        ],
        answer: 1,
        explain: "Die Messungen liegen zwischen 0 und 100\u00a0°C; der Nullpunkt liegt 273\u00a0K weiter draußen. Verschiedene verdünnte Gase sind sich über ihn einig, und das gibt ihm Bedeutung.",
      },
    ],
  },

  /* ================================================================ */
  "heat-and-specific-heat": {
    Theory: () => (
      <>
        <h2>Wärme ist ein Übergang, kein Inhalt</h2>
        <p>
          In der Physik heißt <strong>Wärme</strong> die Energie, die wegen eines
          Temperaturunterschieds unterwegs ist. Ein Körper „enthält“ so wenig Wärme, wie ein See
          Regen enthält. Was er enthält, ist <strong>innere Energie</strong>: die Bewegungs- und
          Lageenergie all seiner Teilchen. Wärme ist einer von zwei Wegen, diesen Speicher zu ändern;
          der andere ist Arbeit, das Thema von Einheit 2. Das Formelzeichen der Wärme ist Q, ihre
          Einheit das Joule, wie bei jeder Energie.
        </p>
        <p>
          Der Unterschied zur Temperatur zeigt sich, sobald die Größen verschieden sind. Ein
          glühender Nagel von 800&nbsp;°C, in eine Badewanne geworfen, erwärmt das Wasser kaum; das
          lauwarme Bad könnte weit mehr Eis schmelzen als der Nagel. Hohe Temperatur heißt
          energiereiche Teilchen. Für eine große innere Energie braucht es viele davon.
        </p>

        <h2>Der Wechselkurs: die spezifische Wärmekapazität</h2>
        <p>
          Wie viel Energie braucht es, um etwas zu erwärmen? Sie wächst mit der Masse, mit dem
          Temperaturanstieg und mit einer Eigenschaft des Stoffes:
        </p>
        <div className="formula">
          Q = m · c · ΔT
          <span className="note">Q in Joule, m in kg, ΔT in K (oder °C), c in J/(kg·K)</span>
        </div>
        <p>
          Die <strong>spezifische Wärmekapazität</strong> c gibt an, wie viele Joule ein Kilogramm
          für ein Kelvin braucht. Die Unterschiede zwischen den Stoffen sind groß:
        </p>
        <table>
          <thead>
            <tr><th>Stoff</th><th>c in J/(kg·K)</th></tr>
          </thead>
          <tbody>
            <tr><td>Wasser (flüssig)</td><td>4.180</td></tr>
            <tr><td>Eis</td><td>2.100</td></tr>
            <tr><td>Luft (bei konstantem Druck)</td><td>1.005</td></tr>
            <tr><td>Aluminium</td><td>900</td></tr>
            <tr><td>Eisen</td><td>450</td></tr>
            <tr><td>Kupfer</td><td>385</td></tr>
            <tr><td>Blei</td><td>130</td></tr>
          </tbody>
        </table>
        <p>
          Wasser fällt auf. Ein Kilogramm Wasser nimmt pro Kelvin etwa neunmal so viel Energie auf
          wie ein Kilogramm Eisen. Deshalb braucht ein Topf Wasser so lange bis zum Kochen, während
          die leere Pfanne anbrennt, deshalb funktionieren Wärmflaschen, und deshalb hält das Meer
          die Küsten mild: Es saugt den Sommer auf und gibt ihn langsam zurück. Das Produkt m · c
          eines ganzen Gegenstands heißt seine <strong>Wärmekapazität</strong>, in J/K.
        </p>

        <h2>Mischen: Was die eine Seite verliert, gewinnt die andere</h2>
        <p>
          Bringt man zwei Körper in einem isolierten Gefäß zusammen, geht keine Energie verloren:
          Die Wärme, die der warme abgibt, ist gleich der Wärme, die der kühle aufnimmt. Schreibt man
          das hin, ergibt sich die Endtemperatur:
        </p>
        <div className="formula">
          m₁·c₁·(T₁ − T_m) = m₂·c₂·(T_m − T₂) &nbsp;⟹&nbsp; T_m = (m₁c₁T₁ + m₂c₂T₂) / (m₁c₁ + m₂c₂)
          <span className="note">ein gewichtetes Mittel: Jeder Körper zählt mit seiner Wärmekapazität m·c</span>
        </div>
        <p>
          Zwei gleiche Mengen Wasser treffen sich in der Mitte. Ein Eisenblock in der gleichen Masse
          Wasser tut das nicht: Das Wasser hat die neunfache Wärmekapazität, das Ergebnis liegt also
          nahe an der Starttemperatur des Wassers. Ein Gefäß, mit dem man Wärme so misst, heißt
          <strong> Kalorimeter</strong>. Echte sind nie vollkommen, denn das Gefäß nimmt sich einen
          Anteil und das Zimmer einen weiteren, und diese Anteile zu ermitteln ist die
          Abschlussaufgabe des Grundkurses.
        </p>

        <h2>Joules Schaufelrad</h2>
        <p>
          Bis in die 1840er-Jahre stellten sich viele Forscher Wärme als gewichtslose Flüssigkeit
          vor, den „Wärmestoff“ (Caloricum), der von heiß nach kalt fließt und erhalten bleibt.
          Zweifel gab es schon: 1798 bemerkte Graf Rumford, dass das Ausbohren von Kanonenrohren
          Wärme ohne Ende lieferte, was ein erhaltener Stoff nicht dürfte. Die entscheidenden
          Messungen machte James Prescott Joule. Er ließ fallende Gewichte ein Schaufelrad in einem
          isolierten Wasserbottich antreiben und maß die winzige Erwärmung mit einem sehr feinen
          Thermometer. Dieselbe mechanische Arbeit ergab immer dieselbe Erwärmung: etwa 4,2 Joule
          für jedes Gramm Wasser und Kelvin.
        </p>
        <p>
          Wärme ist also kein Stoff, sondern eine Form der Energieübertragung, und die alte
          Wärmeeinheit, die Kalorie, ist nichts weiter als 4,186 Joule. Lebensmitteletiketten
          benutzen noch die Kilokalorie (1&nbsp;kcal = 4,186&nbsp;kJ), deshalb stehen dort zwei Zahlen.
        </p>
        <div className="callout warn">
          <span className="co-title">Heißes Wasser verbrüht</span>
          <p>
            Wasser von 60&nbsp;°C verursacht binnen Sekunden eine schwere Verbrühung, und Dampf ist
            schlimmer (nächste Lektion). Bei jedem Versuch mit heißem Wasser in diesem Kurs gilt: vorsichtig arbeiten, auf einer
            stabilen Unterlage, und Kinder nur zusammen mit einem Erwachsenen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Das Kalorimeter",
      intro: (
        <>
          <p>
            Ein heißer Gegenstand kommt gleich in kühles Wasser, in einem idealen, verlustfreien
            Becher. Stell den Vorhersage-Regler dorthin, wo sich die Temperatur deiner Meinung nach
            einpendelt, und lass den Gegenstand dann hineinfallen. Die Anzeigen zeigen, wie nah du
            warst und wie viel Wärme die Seite gewechselt hat.
          </p>
          <ul>
            <li>200&nbsp;g Eisen von 100&nbsp;°C in 300&nbsp;g Wasser von 20&nbsp;°C: Schätze zuerst. Die meisten schätzen viel zu hoch. Warum?</li>
            <li>Ersetze das Eisen durch dieselbe Masse Aluminium, dann Blei. Was erwärmt das Wasser am meisten?</li>
            <li>Wähle „Heißes Wasser“ als Gegenstand mit derselben Masse wie das Wasser. Wo landet die Mischung jetzt?</li>
            <li>Finde eine Masse Blei, die 300&nbsp;g Wasser so stark erwärmt wie 200&nbsp;g Eisen.</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Wie viel Wärme braucht man, um 1,5\u00a0kg Wasser von 15\u00a0°C auf 100\u00a0°C zu erwärmen? Nimm c = 4.180\u00a0J/(kg·K) und antworte in kJ.",
        answer: 532.95,
        unit: "kJ",
        hint: "Q = m · c · ΔT mit ΔT = 85\u00a0K.",
        explain: "Q = 1,5\u00a0kg · 4.180\u00a0J/(kg·K) · 85\u00a0K = 532.950\u00a0J ≈ 533\u00a0kJ.",
      },
      {
        prompt: "200\u00a0g Wasser von 80\u00a0°C werden in einem idealen Kalorimeter mit 300\u00a0g Wasser von 20\u00a0°C gemischt. Wie hoch ist die Endtemperatur in °C?",
        answer: 44,
        unit: "°C",
        hint: "Gleicher Stoff, also kürzt sich c: ein mit den Massen gewichtetes Mittel.",
        explain: "T_m = (200 · 80 + 300 · 20) / 500 = 22.000 / 500 = 44\u00a0°C.",
      },
      {
        prompt:
          "Ein 250\u00a0g schwerer Metallblock von 100\u00a0°C kommt in 400\u00a0g Wasser von 20\u00a0°C. Die Mischung pendelt sich bei 24,6\u00a0°C ein. Wie groß ist die spezifische Wärmekapazität des Metalls in J/(kg·K)? (Wasser: 4.180\u00a0J/(kg·K), ideales Kalorimeter.)",
        answer: 408,
        unit: "J/(kg·K)",
        tolerancePct: 3,
        hint: "Vom Wasser aufgenommene Wärme = vom Metall abgegebene Wärme. Nach c des Metalls auflösen.",
        explain: "Das Wasser gewinnt 0,4 · 4.180 · 4,6 = 7.691\u00a0J. Das Metall verliert 0,25 · c · 75,4, also c = 7.691 / 18,85 ≈ 408\u00a0J/(kg·K), nahe an Kupfer.",
      },
    ],
    quiz: [
      {
        q: "Welcher Satz benutzt das Wort „Wärme“ so wie die Physik?",
        choices: [
          "Der Ofen enthält viel Wärme",
          "Wärme ist ein anderes Wort für hohe Temperatur",
          "Wärme steigt auf, weil sie leichter ist als Kälte",
          "Wärme floss aus dem Ofen in den Teig",
        ],
        answer: 3,
        explain: "Wärme ist Energie, die wegen eines Temperaturunterschieds übertragen wird. Was ein Körper enthält, ist innere Energie.",
      },
      {
        q: "Gleiche Massen Wasser und Eisen erhalten je 1.000\u00a0J Wärme. Was erwärmt sich stärker?",
        choices: [
          "Das Eisen, etwa neunmal so stark wie das Wasser",
          "Das Wasser, weil es Energie besser speichert als jedes Metall",
          "Beide gleich stark",
          "Das Eisen, etwa doppelt so stark wie das Wasser",
        ],
        answer: 0,
        explain: "ΔT = Q / (m · c). Das c von Eisen ist etwa ein Neuntel von dem des Wassers, sein Temperaturanstieg also etwa neunmal so groß.",
      },
      {
        q: "1\u00a0kg Wasser von 60\u00a0°C wird verlustfrei mit 2\u00a0kg Wasser von 30\u00a0°C gemischt. Wie hoch ist die Endtemperatur?",
        choices: ["45\u00a0°C", "50\u00a0°C", "40\u00a0°C", "35\u00a0°C"],
        answer: 2,
        explain: "(1 · 60 + 2 · 30) / 3 = 40\u00a0°C. Die größere Menge zieht das Ergebnis zu ihrer eigenen Temperatur.",
      },
      {
        q: "Was zeigte Joules Schaufelrad-Versuch?",
        choices: [
          "Dass man Wasser nicht durch Rühren erwärmen kann",
          "Dass eine feste Menge mechanischer Arbeit immer dieselbe Erwärmung bewirkt",
          "Dass Wärme eine gewichtslose Flüssigkeit namens Wärmestoff ist, die beim Reiben aus dem Körper strömt",
          "Dass fallende Gewichte beim Fallen Masse verlieren",
        ],
        answer: 1,
        explain: "Arbeit und Wärme sind zwei Wege, dieselbe Größe zu übertragen, nämlich Energie, zu einem festen Wechselkurs.",
      },
      {
        q: "Warum haben Küstenregionen mildere Winter und kühlere Sommer als Gegenden tief im Binnenland?",
        choices: [
          "Meerwasser ist salzig, und Salz nimmt Wärme auf",
          "Die große Wärmekapazität des Meeres speichert Sommerenergie und gibt sie langsam ab",
          "Seeluft ist immer feuchter, und feuchte Luft hält die Kälte ab wie eine dicke Wolldecke",
          "Das Meer spiegelt im Sommer das meiste Sonnenlicht zurück",
        ],
        answer: 1,
        explain: "Wasser braucht viel Energie pro Kelvin, und es ist sehr viel davon da; das Meer ändert seine Temperatur also langsam und puffert das Land daneben.",
      },
    ],
  },

  /* ================================================================ */
  "phase-changes": {
    Theory: () => (
      <>
        <h2>Heizen ohne Erwärmen</h2>
        <p>
          Stell einen Topf Eis aus dem Gefrierfach auf eine gleichmäßige Flamme und beobachte ein
          Thermometer. Die Temperatur klettert auf 0&nbsp;°C und bleibt stehen. Die Flamme liefert weiter
          Energie, aber minutenlang rührt sich die Anzeige nicht, bis der letzte Kristall
          verschwunden ist. Dann steigt sie wieder, bleibt bei 100&nbsp;°C ein zweites Mal stehen und
          verharrt dort, bis der Topf trocken ist.
        </p>
        <p>
          Während dieser Plateaus macht die Energie die Teilchen nicht schneller. Sie wird dafür
          gebraucht, sie gegen die Kräfte auseinanderzuziehen, die sie zusammenhalten: erst aus den
          festen Plätzen des Kristalls, später ganz aus der Flüssigkeit heraus. Das ist Lageenergie,
          und ein Thermometer, das auf Bewegungsenergie anspricht, sieht sie nicht. Daher der alte
          Name <strong>latente Wärme</strong>, „verborgene“ Wärme; im Deutschen sagt man auch
          Umwandlungswärme.
        </p>
        <div className="formula">
          Q = m · L
          <span className="note">L in J/kg: L_s fürs Schmelzen (Schmelzwärme), L_v fürs Sieden (Verdampfungswärme)</span>
        </div>

        <h2>Die Zahlen für Wasser</h2>
        <table>
          <thead>
            <tr><th>Schritt für 1&nbsp;kg Wasser</th><th>Energie</th></tr>
          </thead>
          <tbody>
            <tr><td>Eis von −20&nbsp;°C auf 0&nbsp;°C erwärmen</td><td>42&nbsp;kJ</td></tr>
            <tr><td>Das Eis bei 0&nbsp;°C schmelzen</td><td>334&nbsp;kJ</td></tr>
            <tr><td>Das Wasser von 0&nbsp;°C auf 100&nbsp;°C erwärmen</td><td>418&nbsp;kJ</td></tr>
            <tr><td>Es bei 100&nbsp;°C verdampfen</td><td>2.256&nbsp;kJ</td></tr>
          </tbody>
        </table>
        <p>
          Schmelzen kostet so viel Energie wie das Erwärmen desselben Wassers um 80&nbsp;K. Verdampfen
          kostet mehr als das Fünffache der Energie, die das Wasser vom Gefrieren zum Sieden gebracht
          hat. Deshalb bräuchte ein Wasserkocher, der in drei Minuten kocht, mehr als eine
          Viertelstunde, um leer zu kochen, und deshalb kühlen Eiswürfel ein Getränk so viel besser
          als dieselbe Masse kaltes Wasser.
        </p>
        <p>
          Rückwärts läuft der Vorgang mit denselben Zahlen. Dampf, der auf der Haut kondensiert,
          gibt 2.256&nbsp;kJ pro Kilogramm ab, noch bevor er als Wasser abzukühlen beginnt; deshalb ist
          eine Verbrühung durch Dampf so viel schlimmer als durch kochendes Wasser. Gefrierendes
          Wasser setzt 334&nbsp;kJ/kg frei; Obstbauern besprühen Blüten in Frostnächten mit Wasser, damit
          das gefrierende Wasser die Knospen bei 0&nbsp;°C hält.
        </p>

        <h2>Verdunsten kühlt</h2>
        <p>
          Eine Flüssigkeit muss nicht sieden, um Moleküle zu verlieren. Bei jeder Temperatur
          entkommen die schnellsten nahe der Oberfläche. Das sind genau die Moleküle mit der meisten
          Energie, also sinkt der Durchschnitt der zurückbleibenden: Die Flüssigkeit kühlt ab. So
          wirkt Schweiß, der der Haut für jedes verdunstete Gramm etwa 2,4&nbsp;kJ entzieht, und ebenso
          ein nasses Tuch um eine Flasche. Wind und trockene Luft beschleunigen das Verdunsten; in
          feuchter Luft kommt es fast zum Erliegen, und Hitze wird schwer erträglich.
        </p>

        <h2>Druck verschiebt den Siedepunkt</h2>
        <p>
          Wasser siedet, wenn sich in seinem Inneren Dampfblasen bilden können, und das geht nur,
          wenn der Dampf so stark drückt wie die Umgebung. Senkt man den Druck, beginnt das Sieden
          früher; erhöht man ihn, muss das Wasser erst heißer werden.
        </p>
        <table>
          <thead>
            <tr><th>Wo</th><th>Druck</th><th>Wasser siedet bei etwa</th></tr>
          </thead>
          <tbody>
            <tr><td>Gipfel des Mount Everest</td><td>0,34&nbsp;bar</td><td>71&nbsp;°C</td></tr>
            <tr><td>Berghütte auf 3.000&nbsp;m</td><td>0,70&nbsp;bar</td><td>90&nbsp;°C</td></tr>
            <tr><td>Meereshöhe</td><td>1,013&nbsp;bar</td><td>100&nbsp;°C</td></tr>
            <tr><td>Schnellkochtopf</td><td>etwa 2&nbsp;bar</td><td>120&nbsp;°C</td></tr>
          </tbody>
        </table>
        <p>
          Beim Kochen kommt es auf die Temperatur an, nicht aufs Sprudeln: Nudeln in Wasser, das bei
          90&nbsp;°C siedet, brauchen merklich länger, und ein Schnellkochtopf verkürzt die Garzeit, weil
          sein Wasser 20&nbsp;K heißer ist. Der Schmelzpunkt dagegen reagiert auf Druck so gut wie gar
          nicht.
        </p>
        <div className="callout warn">
          <span className="co-title">Niemals ein verschlossenes Gefäß erhitzen</span>
          <p>
            Wasser, das zu Dampf wird, will etwa das 1.600-Fache seines Volumens. Ein verschlossenes
            Glas oder eine Flasche auf dem Herd baut Druck auf, bis es platzt. Schnellkochtöpfe sind
            dafür gebaut und haben Sicherheitsventile; sonst nichts in einer Küche.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Erwärmungskurve",
      intro: (
        <>
          <p>
            Ein gefrorener Block liegt in einem Becherglas auf einer Heizplatte mit konstanter
            Leistung. Die Kurve rechts zeichnet sich selbst: Temperatur gegen Zeit, berechnet aus den
            spezifischen Wärmekapazitäten und Umwandlungswärmen des Stoffes. Die gestrichelte Linie
            ist die ganze Kurve; der fette Teil zeigt, wie weit das Heizen gekommen ist.
          </p>
          <ul>
            <li>Lass es laufen. Was dauert länger: die Flüssigkeit vom Schmelzen bis zum Sieden zu erwärmen oder sie zu verdampfen?</li>
            <li>Verdopple die Masse, dann die Leistung. Was geschieht mit Länge und Höhe der Plateaus?</li>
            <li>Senke den Druck auf 0,3&nbsp;bar, erhöhe ihn dann auf 3&nbsp;bar. Welches Plateau wandert, welches bleibt?</li>
            <li>Wechsle zu Ethanol. Vergleiche die Länge seines Siedeplateaus mit dem von Wasser bei gleichen Einstellungen.</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Wie viel Energie braucht man, um 250\u00a0g Eis zu schmelzen, das schon 0\u00a0°C hat? (L_s = 334\u00a0kJ/kg; Antwort in kJ.)",
        answer: 83.5,
        unit: "kJ",
        hint: "Q = m · L_s, mit der Masse in kg.",
        explain: "0,25\u00a0kg · 334\u00a0kJ/kg = 83,5\u00a0kJ.",
      },
      {
        prompt:
          "Ein Wasserkocher mit 2.000\u00a0W heizt 0,5\u00a0kg Wasser weiter, das gerade 100\u00a0°C erreicht hat. Nach wie vielen Sekunden ist er leer gekocht? (L_v = 2.256\u00a0kJ/kg, keine Verluste.)",
        answer: 564,
        unit: "s",
        hint: "Die nötige Energie ist m · L_v. Zeit = Energie / Leistung.",
        explain: "0,5\u00a0kg · 2.256\u00a0kJ/kg = 1.128\u00a0kJ. 1.128.000\u00a0J / 2.000\u00a0W = 564\u00a0s, mehr als neun Minuten.",
      },
      {
        prompt:
          "Ein 30\u00a0g schwerer Eiswürfel von 0\u00a0°C fällt in einem idealen Kalorimeter in 200\u00a0g Wasser von 25\u00a0°C und schmilzt vollständig. Wie hoch ist die Endtemperatur in °C? (L_s = 334\u00a0kJ/kg, c = 4.180\u00a0J/(kg·K).)",
        answer: 11.3,
        unit: "°C",
        tolerancePct: 3,
        hint: "Das warme Wasser bezahlt das Schmelzen und das Erwärmen des Schmelzwassers von 0\u00a0°C auf die Endtemperatur.",
        explain: "0,2 · 4.180 · (25 − T) = 0,03 · 334.000 + 0,03 · 4.180 · T. Also 20.900 − 836 T = 10.020 + 125,4 T und T ≈ 11,3\u00a0°C.",
      },
    ],
    quiz: [
      {
        q: "Ein Topf mit schmelzendem Eis wird gleichmäßig beheizt. Warum bleibt seine Temperatur bei 0\u00a0°C, bis das Eis weg ist?",
        choices: [
          "Die Heizung schaltet sich bei 0\u00a0°C von selbst ab",
          "Eis wirft die Wärme in die Flamme zurück",
          "Die Energie löst die Bindungen des Kristalls, statt die Bewegung zu beschleunigen",
          "Wasser kann nicht wärmer sein als das Eis, das es berührt",
        ],
        answer: 2,
        explain: "Umwandlungswärme erhöht die Lageenergie der Teilchen. Die Temperatur folgt der Bewegungsenergie, und die bleibt während der Umwandlung gleich.",
      },
      {
        q: "Welcher Schritt braucht bei 1\u00a0kg Wasser die meiste Energie?",
        choices: [
          "Es bei 100\u00a0°C zu verdampfen",
          "Es bei 0\u00a0°C zu schmelzen",
          "Es von 0\u00a0°C auf 100\u00a0°C zu erwärmen",
          "Das Eis von −20\u00a0°C auf 0\u00a0°C zu erwärmen",
        ],
        answer: 0,
        explain: "2.256\u00a0kJ fürs Verdampfen, gegenüber 418\u00a0kJ fürs Erwärmen, 334\u00a0kJ fürs Schmelzen und 42\u00a0kJ fürs Erwärmen des Eises.",
      },
      {
        q: "Warum kühlt Schwitzen den Körper?",
        choices: [
          "Schweiß ist kälter als die Haut, wenn er entsteht",
          "Nasse Haut leitet Wärme viel besser an die Luft",
          "Schweiß enthält Salz, und Salz senkt die Temperatur",
          "Die schnellsten Moleküle entkommen, und das Verdunsten holt sich seine Umwandlungswärme aus der Haut",
        ],
        answer: 3,
        explain: "Verdunsten braucht etwa 2,4\u00a0kJ pro Gramm, und diese Energie kommt aus der Haut. Schweiß, der abtropft, ohne zu verdunsten, kühlt nichts.",
      },
      {
        q: "Auf einer Berghütte in 3.000\u00a0m Höhe brauchen Kartoffeln länger. Warum?",
        choices: [
          "Die dünne Luft bringt weniger Wärme an den Topf",
          "Wasser siedet dort bei etwa 90\u00a0°C, heißer wird es also nie",
          "Kartoffeln sind in großer Höhe dichter",
          "Die Flamme brennt wegen der Kälte und der dünnen Bergluft kühler",
        ],
        answer: 1,
        explain: "Niedrigerer Druck bedeutet einen niedrigeren Siedepunkt. Das Wasser sprudelt, aber bei 90\u00a0°C, und die Gargeschwindigkeit hängt von der Temperatur ab.",
      },
      {
        q: "Warum ist eine Verbrühung durch Dampf von 100\u00a0°C schlimmer als durch Wasser von 100\u00a0°C?",
        choices: [
          "Dampf ist immer viel heißer als 100\u00a0°C",
          "Dampf bewegt sich schneller als Wasser und trifft die Haut viel härter, wie ein Strahl",
          "Kondensierender Dampf gibt seine große Umwandlungswärme an die Haut ab",
          "Dampf enthält mehr Sauerstoff als Wasser",
        ],
        answer: 2,
        explain: "Jedes Gramm, das kondensiert, liefert etwa 2,26\u00a0kJ, noch bevor das entstandene Wasser abzukühlen beginnt.",
      },
    ],
  },
};

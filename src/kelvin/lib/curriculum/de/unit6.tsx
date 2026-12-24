import type { LessonContentDe } from "../localize";

export const unit6De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "the-atmosphere-as-an-engine": {
    Theory: () => (
      <>
        <h2>Eine Wärmekraftmaschine ohne bewegliche Teile</h2>
        <p>
          Die Erde nimmt Sonnenlicht vor allem an der warmen Oberfläche und in den Tropen auf und
          strahlt Wärme vor allem aus der kalten Höhenluft und in hohen Breiten in den Weltraum ab.
          Wärme warm aufgenommen, Wärme kalt abgegeben: Das ist der Aufbau einer
          Wärmekraftmaschine, und die Arbeit, die sie liefert, ist die Bewegung der Luft, jeder Wind
          und jeder Sturm. Die Nimbus Academy behandelt das Wetter selbst; diese Lektion betrachtet
          es als Thermodynamik, nur mit dem, was du schon hast: dem ersten Hauptsatz, der
          Umwandlungswärme und Carnots Grenze.
        </p>

        <h2>Aufsteigende Luft kühlt ab</h2>
        <p>
          Der Druck fällt mit der Höhe, etwa auf die Hälfte alle 5,5&nbsp;km. Ein aufsteigendes Luftpaket
          dehnt sich deshalb aus und verrichtet dabei Arbeit an der Luft ringsum. Luft leitet Wärme
          schlecht, und das Paket ist groß; unterwegs kommt also fast keine Wärme hinein oder
          hinaus: Die Ausdehnung ist adiabatisch, und die Arbeit wird aus der inneren Energie des
          Pakets bezahlt (Einheit 2). Das Adiabatengesetz zusammen mit der Druckabnahme ergibt eine
          konstante Rate:
        </p>
        <div className="formula">
          trockenadiabatischer Temperaturgradient = g / c_p = 9,81 / 1.005 ≈ 9,8&nbsp;K pro km
          <span className="note">g: Fallbeschleunigung; c_p: spezifische Wärmekapazität der Luft bei konstantem Druck</span>
        </div>
        <p>
          Luft, die einen Berghang hinabsinkt, wird verdichtet und erwärmt sich mit derselben Rate;
          das ist der warme, trockene Föhn.
        </p>

        <h2>Wolken: Die Umwandlungswärme kommt zurück</h2>
        <p>
          Kühle Luft kann weniger Wasserdampf halten. In einer bestimmten Höhe erreicht das
          aufsteigende Paket seinen Taupunkt, und Dampf beginnt zu Tröpfchen zu kondensieren: Diese
          Höhe ist die flache <strong>Wolkenuntergrenze</strong>. Nach einer nützlichen Faustregel liegt sie
          etwa 125&nbsp;m hoch für jedes Kelvin Abstand zwischen Temperatur und Taupunkt am Boden.
        </p>
        <p>
          Von hier an gibt jedes Gramm, das kondensiert, 2.500&nbsp;J Umwandlungswärme an das Paket ab,
          die Energie, die die Sonne aufwandte, um dieses Wasser aus einem Meer oder einem Feld zu
          verdunsten, vielleicht Tage früher und tausend Kilometer entfernt. Das Paket kühlt beim
          Aufstieg weiter ab, aber langsamer: entlang der <strong>Feuchtadiabate</strong>, etwa
          4&nbsp;K/km in warmer, feuchter Luft nahe dem Boden und hoch oben, wo wenig Dampf übrig ist,
          nahe an der trockenen Rate.
        </p>

        <h2>Stabil oder labil</h2>
        <p>
          Ob das Paket weitersteigt, hängt von der Luft ringsum ab. Ist das Paket wärmer als seine
          Umgebung in derselben Höhe, ist es weniger dicht, und der Auftrieb schiebt es weiter; ist
          es kälter, sinkt es zurück. Die Umgebungsluft kühlt typischerweise um 6 bis 7&nbsp;K pro km ab.
          Das ist weniger als die trockene Rate, ein trockenes Paket kehrt nach einem Anstoß also
          zurück: Die Luft ist stabil. Aber es ist mehr als die feuchte Rate; ein Paket, das es bis
          zu seiner Wolkenuntergrenze schafft, kann also wärmer werden als seine Umgebung und
          beschleunigt dann von selbst nach oben, gespeist von der eigenen Kondensation. Diese
          <strong> bedingte Labilität</strong> ist der Grund, warum schöne Vormittage in Gewittern
          enden können.
        </p>
        <p>
          Die Fläche zwischen den beiden Temperaturkurven, dort wo das Paket das wärmere ist, misst
          die Arbeit, die der Auftrieb an jedem Kilogramm aufsteigender Luft verrichten kann;
          Meteorologen nennen sie CAPE. Ein Wert von 2.000&nbsp;J/kg ergäbe, ginge nichts verloren, einen
          Aufwind von √(2 · 2.000) ≈ 63&nbsp;m/s. Echte Aufwinde erreichen vielleicht die Hälfte, weil
          sich das Paket mit trockenerer Luft mischt und das Gewicht seines eigenen Regens trägt.
        </p>

        <h2>Der Hurrikan als Carnot-Maschine</h2>
        <p>
          Ein tropischer Wirbelsturm ist die sauberste Wärmekraftmaschine der Atmosphäre. Luft strömt
          spiralförmig über ein Meer von etwa 300&nbsp;K (27&nbsp;°C) nach innen und nimmt bei fast konstanter
          Temperatur Wärme und vor allem Wasserdampf auf; steigt in der Augenwand auf, ungefähr
          adiabatisch; strömt am oberen Rand der Troposphäre bei etwa 200&nbsp;K aus, wo sie Wärme durch
          Abstrahlung in den Weltraum verliert; und sinkt weit entfernt wieder ab. Zwei Isothermen
          und zwei Adiabaten: ein Carnot-Prozess, wie Kerry Emanuel in den 1980er-Jahren zeigte.
          Seine Grenze ist
        </p>
        <div className="formula">
          η = (T_Meer − T_Ausströmen) / T_Meer ≈ (300 − 200) / 300 ≈ 1/3
        </div>
        <p>
          Die Arbeit erscheint als Wind und wird von der Reibung an der Meeresoberfläche
          aufgezehrt. Die Theorie liefert die höchste Windgeschwindigkeit, die ein Sturm bei
          gegebener Meerestemperatur halten kann, und erklärt auf einen Schlag, warum Hurrikane
          Wasser von etwa 26&nbsp;°C und mehr brauchen und warum sie über Land absterben: Die
          Brennstoffleitung, die Verdunstung, ist gekappt.
        </p>

        <h2>Wie gut ist diese Maschine?</h2>
        <p>
          Als Ganzes ist die Atmosphäre eine schlechte Maschine. Von den rund 240&nbsp;W, die jeder
          Quadratmeter im Mittel aufnimmt, werden nur wenige Watt, größenordnungsmäßig ein Prozent, zu
          Bewegungsenergie der Winde; die Reibung verwandelt sie so schnell in Wärme zurück, wie sie
          entsteht. Der größte Teil der Wärme wird einfach nach oben und polwärts getragen und
          abgestrahlt und erzeugt unterwegs Entropie. Die Erde als Ganzes lebt von demselben Tausch
          wie jede Maschine und jedes Lebewesen: Sie nimmt Energie als Sonnenlicht von einer 5.800&nbsp;K
          heißen Quelle auf und gibt dieselbe Menge als Infrarot bei etwa 255&nbsp;K zurück, wobei sie
          rund zwanzigmal mehr Entropie ausführt, als sie erhält.
        </p>
      </>
    ),
    lab: {
      title: "Ein Luftpaket heben",
      intro: (
        <>
          <p>
            Ein Paket wird vom Boden gehoben: trocken mit 9,8&nbsp;K/km, dann entlang der Feuchtadiabate,
            in 50-m-Schritten aus dem Sättigungsdruck des Wassers berechnet. Die blaue Linie ist die
            Umgebungsluft, mit konstanter Abkühlrate bis 11&nbsp;km. Das Paket mischt sich nicht mit
            seiner Umgebung, die Zahlen sind also Obergrenzen.
          </p>
          <ul>
            <li>Mit den Anfangswerten: Wo liegt die Wolkenuntergrenze? Prüfe die 125-m-Regel (der Taupunkt bei 26&nbsp;°C und 60&nbsp;% liegt bei etwa 17,6&nbsp;°C).</li>
            <li>Bewege das Paket nach oben. Unter der Wolkenuntergrenze ist es kälter als seine Umgebung. Was muss geschehen, damit das Gewitter überhaupt beginnt?</li>
            <li>Senke die Feuchte auf 30&nbsp;%. Was geschieht mit der Wolkenuntergrenze und mit der verfügbaren Arbeit?</li>
            <li>Lass die Umgebung nur um 5&nbsp;K/km abkühlen. Kann eine Wolke noch hoch wachsen?</li>
            <li>Vergleiche die freigesetzte Umwandlungswärme mit der verfügbaren Arbeit. Welcher Anteil der Wärme wird zu Bewegung?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Trockene Luft von 25\u00a0°C wird ohne Kondensation einen 2\u00a0km hohen Berg hinaufgedrückt. Welche Temperatur hat sie oben, in °C? (Rechne mit 9,8\u00a0K/km.)",
        answer: 5.4,
        unit: "°C",
        tolerancePct: 5,
        hint: "Sie kühlt pro Kilometer um 9,8\u00a0K ab.",
        explain: "25 − 2 · 9,8 = 5,4\u00a0°C.",
      },
      {
        prompt: "Am Boden sind es 25\u00a0°C bei einem Taupunkt von 13\u00a0°C. Wie hoch liegt die Wolkenuntergrenze ungefähr, in Metern? (Rechne mit 125\u00a0m pro Kelvin.)",
        answer: 1500,
        unit: "m",
        tolerancePct: 3,
        hint: "125\u00a0m × (Temperatur − Taupunkt).",
        explain: "125 · 12 = 1.500\u00a0m.",
      },
      {
        prompt: "Wie groß ist die Carnot-Grenze (in Prozent) eines Hurrikans, der zwischen einer Meeresoberfläche von 300\u00a0K und einem Ausströmen bei 200\u00a0K arbeitet?",
        answer: 33.3,
        unit: "%",
        tolerancePct: 2,
        hint: "1 − T_k / T_h.",
        explain: "1 − 200/300 = 33,3\u00a0%.",
      },
    ],
    quiz: [
      {
        q: "Warum kühlt ein aufsteigendes Paket trockener Luft ab?",
        choices: [
          "Es verliert Wärme an die kältere Luft ringsum",
          "Es dehnt sich gegen den fallenden Druck aus und verrichtet Arbeit auf Kosten seiner inneren Energie",
          "Es entfernt sich vom warmen Boden und erhält deshalb immer weniger Strahlung von der Oberfläche unter ihm",
          "Sein Wasserdampf verdunstet",
        ],
        answer: 1,
        explain: "Der Aufstieg ist fast adiabatisch. Die Ausdehnungsarbeit kommt aus der inneren Energie, mit 9,8\u00a0K pro Kilometer.",
      },
      {
        q: "Warum kühlt gesättigte Luft mit der Höhe langsamer ab als trockene?",
        choices: [
          "Feuchte Luft ist schwerer",
          "Wolken nehmen Sonnenlicht auf",
          "Wasserdampf leitet die Wärme vom Boden viel besser nach oben weiter",
          "Kondensierender Dampf gibt Umwandlungswärme an das Paket ab",
        ],
        answer: 3,
        explain: "Etwa 2.500\u00a0J pro Gramm kondensierten Wassers gleichen einen Teil der adiabatischen Abkühlung aus.",
      },
      {
        q: "Wann steigt ein angehobenes Paket von selbst weiter?",
        choices: [
          "Wenn es wärmer und damit weniger dicht ist als die Umgebungsluft in derselben Höhe",
          "Wenn es kälter ist als die Umgebungsluft",
          "Immer wenn es Wasserdampf enthält",
          "Nur über dem Meer",
        ],
        answer: 0,
        explain: "Der Auftrieb hängt vom Dichteunterschied bei gleichem Druck ab, und den bestimmt die Temperatur.",
      },
      {
        q: "Wo nimmt ein Hurrikan seine Wärme auf, und wo gibt er sie ab?",
        choices: [
          "Aufnahme direkt von der Sonne, Abgabe ins Meer",
          "Aufnahme aus der kalten Höhenluft, Abgabe an der Meeresoberfläche, wo der Regen niedergeht",
          "Aufnahme an der warmen Meeresoberfläche, Abgabe am kalten oberen Rand der Troposphäre",
          "Aufnahme vom Land, Abgabe über dem Ozean",
        ],
        answer: 2,
        explain: "Verdunstung aus Wasser von etwa 300\u00a0K ist die Wärmezufuhr; Abstrahlung aus dem Ausströmen bei etwa 200\u00a0K ist die Abgabe.",
      },
      {
        q: "Welcher Anteil des Sonnenlichts, das die Erde aufnimmt, wird ungefähr zu Bewegungsenergie der Winde?",
        choices: ["Etwa 1\u00a0%", "Etwa 33\u00a0%", "Etwa 60\u00a0%", "Etwa 90\u00a0%"],
        answer: 0,
        explain: "Nur wenige W/m² von rund 240\u00a0W/m². Die meiste Wärme wird fortgetragen und abgestrahlt, ohne Arbeit zu verrichten.",
      },
    ],
  },

  /* ================================================================ */
  "life-and-energy": {
    Theory: () => (
      <>
        <h2>Bricht das Leben den zweiten Hauptsatz?</h2>
        <p>
          Eine wachsende Pflanze macht aus Luft, Wasser und ein paar Salzen kunstvoll
          geordnete Blätter. Aus einem Ei wird ein Vogel. Die Entropie scheint von selbst zu
          sinken. Erwin Schrödinger griff das Rätsel 1944 in seinem Buch <em>Was ist Leben?</em>
          auf, und die Antwort ist die, der du beim zufrierenden Teich begegnet bist: Der zweite
          Hauptsatz spricht von der Summe. Ein Lebewesen ist ein <strong>offenes System</strong>. Es
          nimmt Energie niedriger Entropie auf, Sonnenlicht oder Nahrung, und gibt dieselbe Energie
          in einer Form hoher Entropie zurück: Wärme bei Körpertemperatur, Kohlendioxid, Wasser. Die
          Ordnung im Inneren wird mit einer größeren Unordnung bezahlt, die nach außen geht.
        </p>
        <p>
          Eine Schneeflocke entsteht genauso, und ebenso eine Konvektionszelle (Einheit 1):
          Strukturen, die in einem Energiestrom entstehen und nur bestehen, solange er fließt. Was
          ein Lebewesen auszeichnet: Es nutzt den Strom, um sich selbst zu erhalten und zu kopieren.
          Halte den Strom an, und der zweite Hauptsatz fordert seinen Tribut: Ein Lebewesen im Gleichgewicht mit
          seiner Umgebung ist tot.
        </p>

        <h2>Freie Enthalpie ist die Währung</h2>
        <p>
          Zellen arbeiten bei konstanter Temperatur, sie können also keine Wärmekraftmaschinen sein:
          Es gibt keinen Temperaturunterschied, den sie nutzen könnten. Sie leben stattdessen von
          <strong> freier Enthalpie</strong> (Einheit 4). Die Verbrennung von Glucose mit Sauerstoff
          hat ΔG ≈ −2.870&nbsp;kJ/mol. Die Zelle erledigt sie in vielen kleinen Schritten und speichert
          einen Teil der freien Enthalpie in ATP, mit etwa 30&nbsp;kJ/mol unter Standardbedingungen; bei
          rund 30 ATP pro Glucose ist das grob ein Drittel der Summe, und der Rest wird sofort zu
          Wärme. Helix verfolgt die Chemie. Dieselbe Buchführung gilt für jeden Schritt, der in
          einer Zelle bergauf läuft: Er ist an einen gekoppelt, der weiter bergab läuft, sodass die
          Summe ein negatives ΔG hat.
        </p>

        <h2>Hundert Watt</h2>
        <p>
          Ein Erwachsener in Ruhe setzt etwa 7 bis 8&nbsp;MJ Nahrungsenergie pro Tag um, das sind grob
          80 bis 100&nbsp;W, die Leistung einer alten Glühlampe, und fast alles davon endet als Wärme.
          Muskeln gehören zu den besten Wandlern im Körper und machen trotzdem nur etwa ein Viertel
          der freien Enthalpie, die sie verbrauchen, zu mechanischer Arbeit; eine Radfahrerin, die
          200&nbsp;W auf die Pedale bringt, erzeugt daneben rund 600&nbsp;W Wärme.
        </p>
        <p>
          Diese Wärme muss fort, sonst steigt die Körpertemperatur in Ruhe um mehr als 1&nbsp;K pro
          Stunde und bei Anstrengung weit schneller. Der Körper nutzt jeden Mechanismus aus
          Einheit 1:
        </p>
        <ul>
          <li><strong>Strahlung</strong> an Wände und Himmel, drinnen meist der größte Anteil.</li>
          <li><strong>Konvektion</strong> an die Luft, bei Wind viel stärker.</li>
          <li><strong>Verdunstung</strong> von Schweiß und von Wasser aus der Lunge: 2,4&nbsp;kJ pro Gramm. Sie ist der einzige Weg, der noch funktioniert, wenn die Umgebung wärmer ist als die Haut.</li>
        </ul>
        <p>
          In feuchter Hitze verdunstet der Schweiß nicht mehr, und der letzte Weg schließt sich. Eine
          Feuchtkugeltemperatur von etwa 35&nbsp;°C, bei der Luft von 35&nbsp;°C gesättigt ist, gilt als die
          theoretische Grenze, die selbst ein ruhender, gesunder Mensch im Schatten nicht viele
          Stunden überlebt; die wirklichen Grenzen liegen niedriger. Im Labor kannst du die Bilanz
          bei verschiedenen Temperaturen durchspielen und sehen, wann die Verdunstung übernehmen
          muss.
        </p>
        <div className="callout warn">
          <span className="co-title">Nimm Hitze ernst</span>
          <p>
            Schwindel, Kopfschmerz, Übelkeit oder Verwirrtheit in der Hitze sind Warnzeichen. Hör
            auf, geh in den Schatten, trink, und hol Hilfe, wenn sie nicht schnell vergehen. Teste
            die eigenen Grenzen nicht als Experiment.
          </p>
        </div>

        <h2>Die Größe gibt das Tempo vor</h2>
        <p>
          Wärme entsteht im ganzen Volumen eines Körpers und geht durch seine Oberfläche. Ein
          größeres Tier hat weniger Oberfläche pro Kilogramm, verliert Wärme also langsamer und
          braucht weniger Leistung pro Kilogramm. Eine Spitzmaus frisst jeden Tag ihr eigenes
          Gewicht, und ihr Herz schlägt tausendmal in der Minute; das eines Elefanten dreißigmal.
          Bei den Säugetieren von der Maus bis zum Elefanten wächst die Ruheleistung ungefähr mit der
          ¾-Potenz der Masse, eine Regel, die Max Kleiber 1932 fand (reine Oberflächenskalierung
          ergäbe ⅔; über den genauen Grund für ¾ wird noch gestritten).
        </p>

        <h2>Warum Nahrungsketten kurz sind</h2>
        <p>
          Eine Pflanze speichert höchstens ein paar Prozent des Sonnenlichts, das auf sie fällt, als
          chemische Energie. Ein Tier, das die Pflanze frisst, verbraucht das meiste davon, um am
          Leben zu bleiben, und gibt als eigenes Fleisch etwa ein Zehntel weiter. Der nächste
          Fresser bekommt davon ein Zehntel. Die Biome Academy zeichnet das als Energiepyramide.
          Thermodynamisch ist es der Preis dafür, offene Systeme fern vom Gleichgewicht zu
          betreiben: Bei jedem Schritt wird der größte Teil der freien Enthalpie zu Wärme entwertet.
          Nach drei oder vier Schritten bleibt zu wenig für einen weiteren, und deshalb gibt es
          keine Raubtiere, die Adler jagen.
        </p>
      </>
    ),
    lab: {
      title: "Die Wärmebilanz des Körpers",
      intro: (
        <>
          <p>
            Eine einfache stationäre Bilanz für einen Erwachsenen mit 1,8&nbsp;m² Haut bei 33,5&nbsp;°C: Die
            Wärme fließt durch die Kleidung und geht dann parallel durch Strahlung und
            Konvektion fort; ein Zehntel des Umsatzes geht mit dem Atem. Was übrig bleibt, muss durch Verdunstung fort. Das Modell nimmt an, dass die Luft trocken genug ist, um all diesen Schweiß verdunsten zu lassen; in feuchter Luft gelingt das nicht, und der Körper überhitzt früher. Geht mehr fort, als erzeugt wird, kühlt der Körper aus.
          </p>
          <ul>
            <li>Ruhe drinnen bei 22&nbsp;°C: Wie teilt sich die Wärme auf die Wege auf? Wie viel Schweiß ist nötig?</li>
            <li>Erhöhe die Lufttemperatur schrittweise auf 40&nbsp;°C. Was geschieht mit Strahlung und Konvektion, und was übernimmt?</li>
            <li>Lauf schnell bei 25&nbsp;°C. Wie viel Wasser muss pro Stunde verdunsten? Schalte den Wind ein.</li>
            <li>Ruhe bei −10&nbsp;°C in Zimmerkleidung, dann in Winterkleidung. Was sagt das Urteil?</li>
            <li>Die letzten beiden Entropie-Anzeigen: Wo wird die Entropie erzeugt?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Ein Mensch setzt 8,64\u00a0MJ Nahrungsenergie pro Tag um. Wie groß ist die mittlere Leistung in Watt?",
        answer: 100,
        unit: "W",
        hint: "Ein Tag hat 86.400\u00a0s.",
        explain: "8.640.000\u00a0J / 86.400\u00a0s = 100\u00a0W.",
      },
      {
        prompt: "Eine Läuferin muss 600\u00a0W allein durch Verdunstung loswerden. Wie viele Gramm Schweiß müssen pro Stunde verdunsten? (2,4\u00a0kJ pro Gramm)",
        answer: 900,
        unit: "g",
        tolerancePct: 2,
        hint: "Energie pro Stunde = 600\u00a0W · 3.600\u00a0s. Durch 2.400\u00a0J/g teilen.",
        explain: "2.160.000\u00a0J / 2.400\u00a0J/g = 900\u00a0g.",
      },
      {
        prompt: "Ein Körper gibt 100\u00a0W Wärme an eine Umgebung von 293\u00a0K ab. Wie viel Entropie übergibt er der Umgebung pro Sekunde, in W/K?",
        answer: 0.341,
        unit: "W/K",
        tolerancePct: 2,
        hint: "Entropiestrom = Wärmestrom / Temperatur.",
        explain: "100\u00a0W / 293\u00a0K ≈ 0,341\u00a0W/K, etwa 29\u00a0kJ/K pro Tag.",
      },
    ],
    quiz: [
      {
        q: "Wie kann ein Lebewesen seine innere Ordnung aufbauen und erhalten, ohne den zweiten Hauptsatz zu verletzen?",
        choices: [
          "Lebende Materie ist vom zweiten Hauptsatz ausgenommen",
          "Es erzeugt Energie in seinen Zellen",
          "Es nimmt Energie niedriger Entropie auf und führt mehr Entropie aus, als seine Ordnung beseitigt",
          "Es ist ein abgeschlossenes System im Gleichgewicht",
        ],
        answer: 2,
        explain: "Das Lebewesen ist ein offenes System. Wärme und Abfallstoffe tragen mehr Entropie hinaus, als innen abnimmt.",
      },
      {
        q: "Warum können Zellen nicht als Wärmekraftmaschinen arbeiten?",
        choices: [
          "Sie sind zu klein",
          "In ihnen gibt es keinen nutzbaren Temperaturunterschied, sie müssen also von freier Enthalpie leben",
          "Sie enthalten Wasser",
          "Wärmekraftmaschinen brauchen Metallteile",
        ],
        answer: 1,
        explain: "Eine Wärmekraftmaschine braucht eine heiße und eine kalte Seite. Bei konstanter Temperatur kommt die nutzbare Arbeit aus dem ΔG chemischer Reaktionen.",
      },
      {
        q: "Welcher Weg der Wärmeabgabe funktioniert noch, wenn die Luft wärmer ist als die Haut?",
        choices: ["Strahlung", "Konvektion in ruhender Luft", "Wärmeleitung", "Verdunstung von Schweiß"],
        answer: 3,
        explain: "Die anderen drei tragen dann Wärme in den Körper hinein. Verdunstung nimmt 2,4\u00a0kJ pro Gramm mit, solange die Luft nicht gesättigt ist.",
      },
      {
        q: "Warum braucht eine Maus pro Kilogramm Körpermasse weit mehr Nahrung als ein Elefant?",
        choices: [
          "Sie hat viel mehr Oberfläche pro Kilogramm, verliert Wärme also schneller",
          "Ihre Nahrung enthält weniger Energie",
          "Ihre Körpertemperatur liegt sehr viel höher als die eines ausgewachsenen Elefanten",
          "Sie bewegt sich langsamer",
        ],
        answer: 0,
        explain: "Die Wärmeerzeugung wächst mit dem Volumen, der Wärmeverlust mit der Oberfläche. Kleine Körper haben für ihre Masse eine große Oberfläche.",
      },
      {
        q: "Warum haben Nahrungsketten selten mehr als vier oder fünf Glieder?",
        choices: [
          "Große Raubtiere sind zu langsam",
          "Raubtiere gehen einander aus dem Weg",
          "Nur etwa ein Zehntel der Energie erreicht das nächste Glied; der Rest wird zu Wärme entwertet",
          "An Land ist nicht genug Platz",
        ],
        answer: 2,
        explain: "Jedes Lebewesen verbraucht das meiste seiner Aufnahme, um am Leben zu bleiben. Nach wenigen Schritten bleibt fast nichts zum Fressen.",
      },
    ],
  },

  /* ================================================================ */
  "heat-death-and-black-holes": {
    Theory: () => (
      <>
        <h2>Der dritte Hauptsatz</h2>
        <p>
          Du kennst den nullten, ersten und zweiten Hauptsatz. Der dritte, von Walther Nernst
          (1906), betrifft das untere Ende der Temperaturskala: Nähert sich die Temperatur dem
          absoluten Nullpunkt, nähert sich die Entropie eines perfekten Kristalls null, weil nur ein
          Mikrozustand übrig bleibt (W = 1, ln W = 0). Eine Folge: <strong>Der absolute Nullpunkt
          lässt sich nicht in endlich vielen Schritten erreichen</strong>. Jedes Kühlverfahren
          entzieht Entropie, und je kälter der Gegenstand, desto weniger kann jeder Schritt
          entziehen. Labore sind bis auf ein Milliardstel Kelvin und weniger herangekommen, aber nie
          bis null.
        </p>

        <h2>Das kälteste Licht</h2>
        <p>
          Richte eine Mikrowellenantenne auf irgendein leeres Stück Himmel, und sie empfängt ein
          schwaches, gleichmäßiges Leuchten. Arno Penzias und Robert Wilson fanden es 1964 durch
          Zufall. Es ist die <strong>kosmische Hintergrundstrahlung</strong>: Licht, das etwa
          380.000 Jahre nach dem Urknall freikam, als sich das Universum auf etwa 3.000&nbsp;K abgekühlt
          hatte und sein glühendes Gas durchsichtig wurde. Seitdem hat sich der Raum etwa auf das
          1.100-Fache ausgedehnt und jede Wellenlänge mitgedehnt.
        </p>
        <p>
          1990 maß der Satellit COBE ihr Spektrum. Es ist die Kurve eines schwarzen Körpers
          (Einheit 1) bei 2,725&nbsp;K, mit dem Maximum nahe 160&nbsp;GHz, und es passt genauer zur
          Planckschen Formel als jedes Spektrum, das je in einem Labor gemessen wurde: Das frühe
          Universum war bis auf wenige Teile in hunderttausend im thermischen Gleichgewicht. Dehnt
          man ein Schwarzkörperspektrum, entsteht wieder eines bei tieferer Temperatur, und deshalb
          ist es heute noch eines. Im Labor kannst du die Temperatur selbst anpassen; die Orbit
          Academy erzählt die Geschichte der Entdeckung.
        </p>

        <h2>Das Rätsel des Anfangs mit niedriger Entropie</h2>
        <p>
          Einheit 4 hat den Zeitpfeil durch Zählen erklärt: Systeme bewegen sich auf Makrozustände
          mit mehr Mikrozuständen zu. Aber das funktioniert nur, wenn sie in einem Zustand mit
          wenigen <em>beginnen</em>. Jeder irreversible Vorgang um dich herum, von der abkühlenden
          Tasse bis zum brennenden Stern, geht darauf zurück, dass das frühe Universum eine sehr
          niedrige Entropie hatte.
        </p>
        <p>
          Das scheint dem letzten Abschnitt zu widersprechen: Ein Gas im thermischen Gleichgewicht
          hat maximale Entropie. Das stimmt, solange die Schwerkraft keine Rolle spielt. Für ein Gas
          in einem Kasten ist gleichmäßig verteilt der wahrscheinlichste Zustand. Mit Schwerkraft
          ist es umgekehrt: Beim Zusammenballen wird Energie frei, die die Materie aufheizt und
          abgestrahlt wird, und das erzeugt weit mehr Entropie, als das Zusammenballen beseitigt. Das
          glatte frühe Universum war wie eine Kugel, die auf einer Bergkuppe balanciert. Sterne sind
          das Bild des Hinabrollens, und die niedrige Entropie glatter Materie unter Schwerkraft ist
          der Vorrat, von dem jeder Stern und damit alles Leben zehrt. Warum das Universum so
          begann, ist eine offene Frage.
        </p>

        <h2>Schwarze Löcher haben Entropie</h2>
        <p>
          Der Endpunkt des Zusammenballens ist ein Schwarzes Loch. 1972 schlug Jacob Bekenstein vor,
          dass ein Schwarzes Loch eine Entropie hat, die zur Fläche seines Horizonts proportional
          ist; sonst könnte man Entropie vernichten, indem man heißes Gas hineinwirft. 1974 zeigte
          Stephen Hawking, der die Idee eigentlich widerlegen wollte, dass Schwarze Löcher dann auch
          eine Temperatur haben und strahlen müssen:
        </p>
        <div className="formula">
          T ≈ 6,2 × 10⁻⁸ K × (Sonnenmasse / Masse des Lochs)
          <span className="note">die Hawking-Temperatur; die Entropie beträgt etwa 10⁷⁷ k × (Masse in Sonnenmassen)²</span>
        </div>
        <p>
          Die Zahlen sind extrem. Ein Schwarzes Loch von einer Sonnenmasse hat 60 Milliardstel
          Kelvin, weit kälter als der 2,725&nbsp;K warme Himmel; heute nimmt es also mehr Strahlung auf,
          als es abgibt. Seine Entropie, etwa 10⁷⁷ k, ist rund 10¹⁹-mal so groß wie die der Sonne,
          aus der es entstanden sein könnte. Die riesigen Schwarzen Löcher in den Zentren der
          Galaxien enthalten bei Weitem den größten Teil der Entropie im beobachtbaren Universum.
          Und Schwarze Löcher sind seltsame thermodynamische Objekte: Verlieren sie Energie, werden
          sie <em>heißer</em>; ihre Wärmekapazität ist also negativ.
        </p>
        <p>
          Hawking-Strahlung wurde nie beobachtet; bei jedem bekannten Schwarzen Loch ist sie
          hoffnungslos schwach. Sie beruht auf Rechnungen, die Quantentheorie und Gravitation in
          einem Bereich verbinden, in dem man beiden vertraut, und sie ist weithin anerkannt, aber
          sie ist eine Vorhersage.
        </p>

        <h2>Der lange Abend</h2>
        <p>
          In den 1850er-Jahren zogen Kelvin und Helmholtz den Schluss, den der zweite Hauptsatz
          nahelegt: ein Universum, das allmählich zum Stillstand kommt. Nach heutigem Wissen sieht das in groben Zügen so aus. Sterne
          entstehen noch vielleicht 10¹⁴ Jahre lang, bis das Gas verbraucht ist. Die Überreste kühlen
          aus. Schwarze Löcher überdauern alles andere und verdampfen dann durch Hawking-Strahlung:
          eines von Sonnenmasse in etwa 10⁶⁷ Jahren, die größten in rund 10¹⁰⁰ Jahren. Was bleibt,
          ist ein immer dünneres, immer kälteres Gas aus Photonen und verstreuten Teilchen in einem
          sich ausdehnenden Raum, ohne Temperaturunterschiede, die noch irgendetwas antreiben
          könnten: der <strong>Wärmetod</strong>. Er ist kein heißes Ende und kein plötzliches. Er
          ist Gleichgewicht.
        </p>
        <p>
          Diese Zeitspannen setzen voraus, dass die heute bekannte Physik über Bereiche gilt, die
          niemand prüfen kann, und dass die Ausdehnung anhält, und sie sagen nichts Sicheres über
          Fragen wie die, ob Protonen zerfallen. Nimm sie als die beste gegenwärtige Extrapolation.
          Nicht zweifelhaft ist, was näher liegt: Jede Maschine, jeder Sturm und jede Zelle in
          diesem Kurs ist ein Stück des Wegs, der bei jenem Anfang niedriger Entropie beginnt, und die Thermodynamik
          ist die Buchführung der Reise.
        </p>
      </>
    ),
    lab: {
      title: "Das kälteste Licht und die kältesten Objekte",
      intro: (
        <>
          <p>
            Zwei Ansichten. In der ersten liegen die weißen Punkte auf dem gemessenen Spektrum des
            Himmels (stilisiert: zwölf Punkte auf der 2,725-K-Kurve, nicht die Originaldaten), mit
            einer Schwarzkörperkurve darüber. In der zweiten ist die Linie die Hawking-Temperatur
            über der Masse.
          </p>
          <ul>
            <li>Die Kurve beginnt bei 2,725&nbsp;K und läuft durch alle Punkte. Verstell die Temperatur. Wie empfindlich ist die Anpassung: Was macht eine Änderung um 0,05&nbsp;K mit der Abstandsanzeige?</li>
            <li>Wo liegt das Maximum der angepassten Kurve? Prüfe es mit dem Wienschen Gesetz in seiner Frequenzform, etwa 58,8&nbsp;GHz pro Kelvin.</li>
            <li>In der zweiten Ansicht: Wie kalt ist ein Schwarzes Loch von zehn Sonnenmassen? Schrumpft oder wächst es heute?</li>
            <li>Welche Masse hat ein Schwarzes Loch, das genau so warm ist wie der Himmel? Vergleiche mit dem Mond.</li>
            <li>Verdopple die Masse. Um welchen Faktor wächst die Entropie, um welchen die Lebensdauer?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was folgt aus dem dritten Hauptsatz der Thermodynamik für den absoluten Nullpunkt?",
        choices: [
          "Er wurde schon 1995 in mehreren Laboren tatsächlich erreicht",
          "Er ist die Temperatur des leeren Raums",
          "Er lässt sich nicht in endlich vielen Schritten erreichen",
          "Darunter wird die Entropie negativ",
        ],
        answer: 2,
        explain: "Jeder Kühlschritt entzieht umso weniger Entropie, je kälter es wird. Man kann sich null beliebig nähern, es aber nie erreichen.",
      },
      {
        q: "Was ist die kosmische Hintergrundstrahlung?",
        choices: [
          "Die Strahlung aller Sterne der Milchstraße zusammen",
          "Licht aus dem heißen frühen Universum, von der Ausdehnung zu einem Schwarzkörperspektrum von 2,725\u00a0K gedehnt",
          "Radiorauschen aus der Erdatmosphäre",
          "Hawking-Strahlung ferner Schwarzer Löcher",
        ],
        answer: 1,
        explain: "Sie kam frei, als das Universum bei etwa 3.000\u00a0K durchsichtig wurde, und ihre Wellenlängen wurden seither etwa auf das 1.100-Fache gedehnt.",
      },
      {
        q: "Warum hatte die glatte, gleichmäßig verteilte Materie des frühen Universums eine niedrige Entropie?",
        choices: [
          "Weil sie sehr kalt war",
          "Weil es wenige Teilchen gab",
          "Weil glattes Gas immer eine niedrige Entropie hat",
          "Weil unter Schwerkraft das Zusammenballen Entropie erzeugt, der glatte Zustand also weit vom Maximum liegt",
        ],
        answer: 3,
        explain: "Ohne Schwerkraft ist ausgebreitet der wahrscheinlichste Zustand. Mit Schwerkraft hat geballte Materie samt der Strahlung, die sie freisetzt, weit mehr Entropie.",
      },
      {
        q: "Wie hängt die Hawking-Temperatur eines Schwarzen Lochs von seiner Masse ab?",
        choices: [
          "Je massereicher, desto kälter",
          "Je massereicher, desto heißer",
          "Sie ist für alle Schwarzen Löcher gleich",
          "Sie hängt nur vom Alter des Lochs ab",
        ],
        answer: 0,
        explain: "T ist umgekehrt proportional zur Masse. Ein Schwarzes Loch, das Masse verliert, heizt sich auf.",
      },
      {
        q: "Was ist mit dem „Wärmetod“ des Universums gemeint?",
        choices: [
          "Das Universum endet in einem großen Feuer",
          "Alle Sterne explodieren gleichzeitig",
          "Ein Gleichgewichtszustand ohne Temperaturunterschiede, die noch einen Vorgang antreiben könnten",
          "Der Augenblick, in dem die Sonne ausbrennt",
        ],
        answer: 2,
        explain: "Arbeit braucht einen Unterschied. Hat die Entropie ihr Maximum erreicht, ist die Energie noch da, aber es kann nichts mehr mit ihr geschehen.",
      },
    ],
  },

  /* ================================================================ */
  "home-heat-study": {
    Theory: () => (
      <>
        <h2>Die Aufgabe</h2>
        <p>
          Eine warme Tasse kühlt ab, weil sie Wärme durch Konvektion, Strahlung und Verdunstung
          verliert (Einheit 1). Alle drei wachsen mit dem Temperaturvorsprung gegenüber dem Raum; in
          guter Näherung ist die Abkühlrate also proportional zu diesem Vorsprung. Das ist
          <strong> Newtons Abkühlungsgesetz</strong>, und es führt zu einer exponentiellen Annäherung
          an die Raumtemperatur:
        </p>
        <div className="formula">
          T(t) = T_Raum + (T_Start − T_Raum) · e^(−t/τ)
          <span className="note">τ, die Zeitkonstante, ist die Zeit, in der der Vorsprung auf 37&nbsp;% (1/e) fällt; er halbiert sich alle 0,69 τ</span>
        </div>
        <p>
          Die Zeitkonstante ist die Wärmekapazität der Tasse geteilt durch ihren Wärmeverlust pro
          Kelvin. Sie ist eine einzige Zahl, die sagt, wie gut die Tasse warm hält, und du kannst
          sie mit einem Thermometer und einer Uhr messen. Dann änderst du eine Sache und misst noch
          einmal.
        </p>

        <h2>Was du brauchst</h2>
        <ul>
          <li>Ein Thermometer, das auf 0,5&nbsp;°C oder genauer anzeigt, eine Uhr oder einen Timer, eine Küchenwaage.</li>
          <li>Zwei Tassen oder Becher, etwas zum Abdecken (eine Untertasse), ein Handtuch oder eine Socke zum Einwickeln.</li>
          <li>Warmes Leitungswasser, Stift und Papier.</li>
        </ul>
        <div className="callout warn">
          <span className="co-title">Sicherheit</span>
          <p>
            Nimm warmes Leitungswasser von etwa 50&nbsp;°C, kein kochendes Wasser: Es ergibt eine klare
            Kurve und kann keine schweren Verbrühungen verursachen. Wasser über 60&nbsp;°C verbrüht binnen Sekunden; Dampf
            ist schlimmer. Halte die Tassen von der Tischkante und von kleinen Kindern fern; Kinder
            führen die Studie zusammen mit einem Erwachsenen durch. Erhitze keine verschlossenen
            Gefäße, und verwende zu Hause weder Trockeneis noch flüssigen Stickstoff.
          </p>
        </div>

        <h2>Das Vorgehen</h2>
        <ol>
          <li>Notiere die Raumtemperatur. Stell die Tasse an einen Platz ohne Sonne und Zugluft.</li>
          <li>Wiege 250&nbsp;g warmes Wasser in die Tasse. Steck das Thermometer hinein, warte eine halbe Minute, starte die Uhr und notiere den ersten Messwert.</li>
          <li>Lies die Temperatur nach 5, 10, 20 und 30 Minuten ab. Rühre vor jeder Ablesung sanft um.</li>
          <li>Trag die Messwerte in die Werkbank ein. Notiere die Zeitkonstante und wie gut die Kurve passt.</li>
          <li><strong>Vor dem zweiten Durchgang</strong> schreibst du eine Vorhersage auf: Was macht ein Deckel mit der Zeitkonstante? Dann wiederhole mit Deckel, gleicher Tasse, gleicher Wassermenge, gleicher Anfangstemperatur.</li>
          <li>Miss mindestens eine weitere Variante: eine eingewickelte Tasse, ein anderes Material, die halbe Wassermenge.</li>
        </ol>

        <h2>Das Ergebnis lesen</h2>
        <p>
          Vergleiche Zeitkonstanten, nicht Endtemperaturen: τ hängt nicht davon ab, wo genau du
          begonnen hast. Ein längeres τ bedeutet bessere Dämmung. Aus τ und der Wassermasse gibt die
          Werkbank auch den Wärmeverlust in Watt pro Kelvin Vorsprung an, den du mit dem vergleichen
          kannst, was Einheit 1 für die Oberfläche der Tasse vorhersagen würde.
        </p>
        <p>
          Sieh dir an, wo die angepasste Kurve deine Punkte verfehlt. Newtons Gesetz ist eine
          Näherung: Die Verdunstung wächst bei hohen Temperaturen stärker als proportional, eine
          offene Tasse heißes Wasser kühlt am Anfang also meist schneller ab, als die Anpassung
          sagt. Ändert dein Deckel τ stark, hast du gemessen, welcher Teil des Verlusts auf Verdunstung entfiel.
        </p>
        <p>
          Schreib die Studie auf einer Seite auf: Frage, Vorgehen, Tabelle, Diagramm, Ergebnis mit
          einer ehrlichen Schätzung seiner Unsicherheit und eine Sache, die du anders machen würdest.
        </p>
      </>
    ),
    lab: {
      title: "Die Abkühlkurven-Werkbank",
      intro: (
        <>
          <p>
            Trag die Raumtemperatur und deine fünf Messwerte mit den Reglern ein (die Pfeiltasten
            gehen in Schritten von 0,1&nbsp;K). Die Werkbank passt Newtons Gesetz an, mit einer Geraden
            durch den Logarithmus des Vorsprungs gegenüber dem Raum. Die Werte am Anfang sind ein
            erfundenes Beispiel.
          </p>
          <ul>
            <li>Ändere einen Messwert um ein halbes Grad. Wie stark bewegt sich die Zeitkonstante? Das ist die Unsicherheit deines Ergebnisses.</li>
            <li>Vergleiche die Vorhersage für 60 Minuten mit einer echten Ablesung nach 60 Minuten.</li>
            <li>Wie verhalten sich die Zeitkonstanten mit und ohne Deckel zueinander?</li>
          </ul>
        </>
      ),
    },
    checklist: [
      { id: "hs-safety", text: "Den Sicherheitshinweis gelesen: nur warmes Leitungswasser von etwa 50\u00a0°C, Tassen weg von der Kante, Kinder mit einem Erwachsenen." },
      { id: "hs-kit", text: "Thermometer, Timer, Küchenwaage, zwei Tassen, eine Untertasse als Deckel, ein Handtuch, Stift und Papier bereitgelegt." },
      { id: "hs-room", text: "Die Raumtemperatur gemessen und notiert; einen Platz ohne Sonne und Zugluft gewählt." },
      { id: "hs-run1", text: "Die erste Abkühlkurve aufgenommen: Messwerte nach 0, 5, 10, 20 und 30 Minuten für 250\u00a0g Wasser in einer offenen Tasse." },
      { id: "hs-fit", text: "Die Messwerte in die Werkbank eingetragen und die Zeitkonstante sowie die größte Lücke zwischen Messwerten und Kurve notiert." },
      { id: "hs-predict", text: "Vor dem Durchgang mit Deckel eine Vorhersage aufgeschrieben." },
      { id: "hs-run2", text: "Die Abkühlkurve mit Deckel aufgenommen, mit derselben Tasse, derselben Wassermenge und derselben Anfangstemperatur." },
      { id: "hs-run3", text: "Eine dritte Variante aufgenommen (eingewickelte Tasse, anderes Material oder halbe Wassermenge)." },
      { id: "hs-compare", text: "Die Zeitkonstanten verglichen und für jede Variante den Wärmeverlust pro Kelvin berechnet." },
      { id: "hs-error", text: "Die Unsicherheit abgeschätzt, indem ein Messwert in der Werkbank um ein halbes Grad verschoben wurde." },
      { id: "hs-report", text: "Einen einseitigen Bericht geschrieben: Frage, Vorgehen, Tabelle, Diagramm, Ergebnis mit Unsicherheit und eine Verbesserung." },
    ],
  },
};

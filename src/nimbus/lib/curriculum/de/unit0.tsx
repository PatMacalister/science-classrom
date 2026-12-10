import type { LessonContentDe } from "../localize";

export const unit0De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "air-and-pressure": {
    Theory: () => (
      <>
        <h2>Eine dünne Haut aus Gas</h2>
        <p>
          Von der Internationalen Raumstation aus ist die Atmosphäre ein dunstig blauer Strich am
          Horizont, im Verhältnis zur Erde dünner als die Schale eines Apfels. Alles Wetter, das du je
          erleben wirst, spielt sich im unteren Teil dieses Strichs ab. Leer ist er trotzdem nicht: Jeder
          Kubikmeter Luft auf Meereshöhe enthält etwa 1,2 kg Gas, und die gesamte Atmosphäre wiegt rund
          5 × 10¹⁸ kg — fünf Billiarden Tonnen.
        </p>
        <p>Trockene Luft ist ein Gemisch, und ihr Rezept ist unterhalb von 80 km fast überall gleich:</p>
        <table>
          <thead>
            <tr>
              <th>Gas</th>
              <th>Anteil an trockener Luft (Volumen)</th>
              <th>Warum es fürs Wetter zählt</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Stickstoff, N₂</td><td>78,1 %</td><td>die Hauptmasse; chemisch träge</td></tr>
            <tr><td>Sauerstoff, O₂</td><td>20,9 %</td><td>Atmen, Verbrennen; sein Verwandter Ozon (O₃) schluckt Ultraviolett</td></tr>
            <tr><td>Argon, Ar</td><td>0,93 %</td><td>ein Edelgas, das nur mitfährt</td></tr>
            <tr><td>Kohlendioxid, CO₂</td><td>etwa 0,042 % (420 ppm), steigend</td><td>winziger Anteil, große Wirkung: es schluckt Infrarot (Einheit 6)</td></tr>
          </tbody>
        </table>
        <p>
          Dazu kommt <strong>Wasserdampf</strong>, die eine Zutat, die stark schwankt: von fast nichts
          über der Antarktis bis etwa 4 % an einem schwülen Tropennachmittag. Fast alles, was dieser
          Kurs &bdquo;Wetter&ldquo; nennt — Wolken, Regen, Gewitter —, ist Wasserdampf, der seinen
          Zustand ändert.
        </p>

        <h2>Die Stockwerke</h2>
        <p>
          Steigst du nach oben, fällt die Temperatur nicht einfach. Sie fällt, steigt dann wieder und
          fällt erneut, und diese Wendepunkte teilen die Atmosphäre in Schichten:
        </p>
        <ul>
          <li>
            <strong>Troposphäre</strong> (vom Boden bis etwa 8 km an den Polen, 12 km in mittleren
            Breiten und 16–18 km am Äquator). Sie wird von unten durch den Boden geheizt, ist also unten
            am wärmsten und kühlt im Mittel um etwa <strong>6,5 °C pro Kilometer</strong> ab. Sie enthält
            rund 80 % der Masse der Atmosphäre und fast ihr ganzes Wasser. Hier lebt das Wetter.
          </li>
          <li>
            <strong>Tropopause</strong>: der Deckel, in mittleren Breiten bei etwa −55 °C. Aufsteigende
            Gewitterwolken stoßen an ihn und breiten sich zu Ambossen aus.
          </li>
          <li>
            <strong>Stratosphäre</strong> (bis etwa 50 km). Die Temperatur <em>steigt</em> wieder, weil
            die Ozonschicht das Ultraviolett der Sonne schluckt und die Luft erwärmt. Warme Luft über
            kalter ist sehr stabil, darum ist die Stratosphäre ruhig, trocken und geschichtet — daher ihr
            Name.
          </li>
          <li>
            <strong>Mesosphäre</strong> (bis etwa 85 km), wieder abkühlend auf unter −90 °C, die kälteste
            Stelle der Atmosphäre; hier verglühen Meteore.
          </li>
          <li>
            <strong>Thermosphäre</strong> darüber, wo die wenigen verbliebenen Moleküle von der
            Röntgen- und extremen Ultraviolettstrahlung der Sonne auf viele Hundert Grad, zeitweise 2000 °C und mehr, erhitzt werden — aber so dünn verteilt, dass du
            dort erfrieren würdest.
          </li>
        </ul>

        <h2>Luftdruck ist das Gewicht der Luft darüber</h2>
        <p>
          Die Schwerkraft zieht jedes Molekül dieser Luft nach unten. Ganz unten im Stapel muss die Luft
          alles darüber tragen, und der Druck, den sie dabei auf jede Fläche ausübt, ist der
          <strong> Luftdruck</strong>. Meteorologen messen ihn in <strong>Hektopascal</strong> (hPa):
          1 hPa = 100 Pa = 100 N/m², genauso groß wie das ältere Millibar. Der Normaldruck auf Meereshöhe
          beträgt
        </p>
        <div className="formula">
          p₀ = 1013,25 hPa = 101.325 N/m²
          <span className="note">rund 10 Tonnen Luft auf jedem Quadratmeter — etwa 1 kg auf jedem Quadratzentimeter</span>
        </div>
        <p>
          Zerquetscht wirst du nicht, weil der Druck in alle Richtungen gleich wirkt und die
          Flüssigkeiten in deinem Körper genauso stark zurückdrücken. Nimm die Luft auf einer Seite weg —
          eine leergepumpte Dose, ein Saugnapf —, und die Kraft wird sichtbar.
        </p>

        <h2>Warum er mit der Höhe fällt, und wie schnell</h2>
        <p>
          Steig eine Stufe hinauf, und du lässt eine dünne Luftscheibe unter dir; ein wenig weniger
          Gewicht drückt auf dich. Die Änderung über eine Scheibe der Dicke Δh ist genau das Gewicht dieser
          Scheibe pro Quadratmeter:
        </p>
        <div className="formula">
          Δp = −ρ · g · Δh
          <span className="note">ρ ist die Luftdichte (1,2 kg/m³ in Bodennähe), g = 9,81 m/s²</span>
        </div>
        <p>
          In Bodennähe sind das 12 Pa pro Meter, also <strong>1 hPa auf je 8 m</strong> Anstieg — ein
          empfindliches Barometer merkt den Unterschied zwischen Erdgeschoss und drittem Stock. Aber Luft
          lässt sich zusammendrücken: Weiter oben lastet weniger Gewicht auf ihr, also ist sie dünner, und
          jeder Meter Anstieg nimmt weniger weg. Deshalb fällt der Druck nicht geradlinig, sondern um
          denselben <em>Bruchteil</em> für jede gleiche Stufe nach oben:
        </p>
        <div className="formula">
          p(h) ≈ p₀ · exp(−h / H),  H ≈ 8 km
          <span className="note">H ist die Skalenhöhe; der Druck halbiert sich etwa alle 5,5 km (H × ln 2)</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Höhe</th>
              <th>Typischer Druck</th>
              <th>Wo</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>0 km</td><td>1013 hPa</td><td>Meereshöhe</td></tr>
            <tr><td>3 km</td><td>700 hPa</td><td>der Gipfel der Zugspitze (2962 m)</td></tr>
            <tr><td>5,5 km</td><td>500 hPa</td><td>die halbe Atmosphäre liegt unter dir</td></tr>
            <tr><td>8,8 km</td><td>etwa 330 hPa</td><td>der Gipfel des Everest</td></tr>
            <tr><td>11 km</td><td>etwa 230 hPa</td><td>Reiseflughöhe eines Verkehrsflugzeugs</td></tr>
            <tr><td>30 km</td><td>etwa 12 hPa</td><td>hier platzen Wetterballone</td></tr>
          </tbody>
        </table>
        <p>
          Meteorologen benutzen die runden Druckflächen als Höhenangabe: &bdquo;die 500-hPa-Karte&ldquo;
          zeigt die Mitte der Troposphäre in etwa 5,5 km Höhe, wo die steuernden Winde der Wettersysteme
          wehen.
        </p>

        <h2>Das Barometer</h2>
        <p>
          1643 füllte Evangelista Torricelli ein Glasrohr mit Quecksilber, stellte es umgekehrt in eine
          Schale mit Quecksilber und sah die Säule absinken, bis sie etwa <strong>760 mm</strong> hoch
          stand, mit leerem Raum darüber. Das Gewicht der Außenluft hielt die Säule. Mit Wasser, das
          13,6-mal weniger dicht ist, müsste die Säule etwa 10,3 m hoch sein. Druck wird noch heute
          manchmal in Millimetern oder Zoll Quecksilbersäule angegeben (760 mm = 29,92 inHg); Zoll begegnen
          dir in amerikanischen Wetterberichten.
        </p>
        <p>
          Die meisten Barometer sind heute <strong>Dosenbarometer</strong> (Aneroidbarometer): eine
          verschlossene, teilweise luftleere Metalldose, die sich mit dem Außendruck verbiegt und einen
          Zeiger oder einen elektronischen Sensor antreibt. Dein Handy enthält ziemlich sicher eins.
        </p>
        <div className="callout note">
          <span className="co-title">Stationsdruck und Druck auf Meereshöhe</span>
          <p>
            Ein Barometer in München (520 m) zeigt am selben Tag rund 60 hPa weniger als eines in Hamburg,
            einfach weil es höher steht. Wetterkarten zeigen deshalb den <strong>auf Meereshöhe
            reduzierten</strong> Luftdruck, als stünde jede Station an der Küste. Erst dann treten die
            Unterschiede hervor, die den Wind antreiben — typisch 980 bis 1040 hPa. Die Extremwerte liegen
            bei etwa 870 hPa im Auge des Taifuns Tip (1979) und etwa 1084 hPa in einem sibirischen
            Winterhoch.
          </p>
        </div>
        <p>
          Für die Vorhersage zählt weniger die Zahl als ihre <strong>Tendenz</strong>. Fällt der Druck um
          mehrere Hektopascal in drei Stunden, nähert sich ein Tief; gleichbleibender oder steigender Druck
          heißt, dass ruhiges Wetter wahrscheinlich hält. Das prüfst du am Ende von Einheit 3 an deiner
          eigenen Wetterstation.
        </p>
      </>
    ),
    lab: {
      title: "Durch die Luftsäule klettern",
      intro: (
        <>
          <p>
            Eine Luftsäule vom Boden bis 80 km, gebaut aus der Internationalen Standardatmosphäre: ein
            idealisierter Mittelwert, um den echte Tage um einige Grad und Hektopascal streuen. Zieh den
            Ballon die Säule hinauf und hinunter (oder nimm den Schieberegler). Das Diagramm rechts zeigt
            die Temperatur über der Höhe; die Anzeigen zeigen Druck, Dichte und den Anteil der Atmosphäre,
            der noch über dir liegt.
          </p>
          <ul>
            <li>Finde die Höhe, in der die halbe Luft unter dir liegt. Ist sie in der Nähe von 5,5 km?</li>
            <li>Steig von 0 auf 5,5 km und von 5,5 auf 11 km. Halbiert sich der Druck jedes Mal?</li>
            <li>Beobachte die Temperaturkurve: Wo hört sie auf zu fallen, und wo wird es wieder wärmer?</li>
            <li>Welchen Bruchteil des Sauerstoffs auf Meereshöhe enthält auf dem Everest jeder Atemzug?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt:
          "Der Luftdruck auf Meereshöhe beträgt 1013 hPa. Welche Masse Luft in Kilogramm lastet auf einem Quadratmeter Boden? Nimm g = 9,81 m/s².",
        answer: 10326,
        unit: "kg",
        tolerancePct: 2,
        hint: "Druck ist Kraft pro Fläche, und die Kraft ist die Gewichtskraft m·g. Rechne 1013 hPa zuerst in N/m² um.",
        explain: "1013 hPa = 101.300 N/m². m = p ÷ g = 101.300 ÷ 9,81 ≈ 10.330 kg — über zehn Tonnen auf jedem Quadratmeter.",
      },
      {
        prompt:
          "Der Druck halbiert sich etwa alle 5,5 km. Schätze ausgehend von 1000 hPa auf Meereshöhe den Druck in 11 km Höhe in hPa.",
        answer: 250,
        unit: "hPa",
        tolerancePct: 2,
        hint: "11 km sind zwei Halbierungsschritte.",
        explain: "1000 → 500 hPa in 5,5 km → 250 hPa in 11 km. Die echte Standardatmosphäre liefert etwa 226 hPa, weil die Luft dort oben kälter und damit dichter gepackt ist, als die Faustregel annimmt.",
      },
      {
        prompt:
          "Du trägst ein Barometer auf einen 120 m hohen Turm. Um wie viele Hektopascal fällt die Anzeige bei einer Luftdichte von 1,2 kg/m³ und g = 9,81 m/s²?",
        answer: 14.1,
        unit: "hPa",
        tolerancePct: 3,
        hint: "Δp = ρ · g · Δh ergibt Pascal; teile durch 100 für Hektopascal.",
        explain: "Δp = 1,2 × 9,81 × 120 ≈ 1413 Pa ≈ 14,1 hPa. Das ist die Regel 1 hPa pro 8 m: 120 ÷ 8 = 15.",
      },
    ],
    quiz: [
      {
        q: "Was misst ein Barometer eigentlich?",
        choices: [
          "Die Temperatur der Luft darüber",
          "Die Menge an Wasserdampf in der Luft",
          "Das Gewicht der Luftsäule darüber, pro Flächeneinheit",
          "Die Windgeschwindigkeit",
        ],
        answer: 2,
        explain:
          "Luftdruck ist das Gewicht aller Luft über einer Fläche, verteilt auf diese Fläche. Steigst du auf, liegt weniger Luft über dir, also fällt der Druck.",
      },
      {
        q: "Warum steigt die Temperatur in der Stratosphäre wieder an?",
        choices: [
          "Ozon schluckt dort ultraviolettes Sonnenlicht und erwärmt die Luft",
          "Sie ist näher an der Sonne",
          "Warme Luft vom Boden steigt bis ganz nach oben",
          "Reibung mit dem Weltraum heizt sie",
        ],
        answer: 0,
        explain:
          "Die Ozonschicht schluckt das Ultraviolett der Sonne. Durch diese Heizung ist die Stratosphäre oben wärmer als unten — umgekehrt wie die Troposphäre.",
      },
      {
        q: "Der Druck halbiert sich etwa alle 5,5 km. Wie hoch ist er ungefähr in 16,5 km, wenn er auf Meereshöhe 1000 hPa beträgt?",
        choices: ["500 hPa", "333 hPa", "250 hPa", "125 hPa"],
        answer: 3,
        explain:
          "16,5 km sind drei Halbierungsschritte: 1000 → 500 → 250 → 125 hPa. Der Druck fällt bei gleichen Stufen um denselben Bruchteil, nicht um denselben Betrag.",
      },
      {
        q: "Warum zeigen Wetterkarten den „auf Meereshöhe reduzierten“ Luftdruck?",
        choices: [
          "Weil Barometer nur auf Meereshöhe funktionieren",
          "Damit wetterbedingte Unterschiede nicht von Unterschieden der Stationshöhe überdeckt werden",
          "Weil der Druck auf Meereshöhe überall gleich ist",
          "Damit die Zahlen runder werden",
        ],
        answer: 1,
        explain:
          "Eine Bergstation misst allein wegen ihrer Höhe viel weniger als eine Küstenstation. Rechnet man jede Messung auf Meereshöhe um, bleiben nur die Unterschiede übrig, die Wettersysteme erzeugen.",
      },
      {
        q: "Dein Barometer fällt in drei Stunden um 6 hPa. Was ist die nützlichste Deutung?",
        choices: [
          "Das Barometer muss neu geeicht werden",
          "Morgen wird es wärmer",
          "Ruhiges Wetter ist sicher",
          "Wahrscheinlich nähert sich ein Tiefdruckgebiet, Wind und Regen sind zu erwarten",
        ],
        answer: 3,
        explain:
          "Ein gleichmäßiger, schneller Fall ist das klassische Zeichen eines herannahenden Tiefs. Die Tendenz zählt mehr als die Zahl selbst.",
      },
    ],
  },

  /* ================================================================ */
  "sunlight-and-heat": {
    Theory: () => (
      <>
        <h2>Eine einzige Energiequelle</h2>
        <p>
          Fast jede Bewegung in der Atmosphäre — jede Brise, jede Wolke, jedes Gewitter — wird vom
          Sonnenlicht angetrieben. Am Oberrand der Atmosphäre empfängt ein Quadratmeter, der zur Sonne
          zeigt, etwa <strong>1361 Watt</strong>, die <em>Solarkonstante</em>. Gemittelt über den ganzen
          sich drehenden Globus, Tag und Nacht, Pole und Äquator, ist es ein Viertel davon, etwa
          340 W/m². Rund 30 % werden von Wolken, Eis und hellem Boden direkt ins All zurückgeworfen; der
          Rest erwärmt den Planeten. Das Wetter ist das, was die Atmosphäre tut, um auszugleichen, wo diese
          Erwärmung landet.
        </p>

        <h2>Drei Wege der Wärme</h2>
        <ul>
          <li>
            <strong>Strahlung</strong> braucht überhaupt kein Material. Sonnenlicht durchquert 150
            Millionen Kilometer leeren Raum als sichtbares Licht, Ultraviolett und nahes Infrarot. Auch
            jeder warme Gegenstand strahlt: Der Boden leuchtet im unsichtbaren Infrarot, Tag und Nacht.
          </li>
          <li>
            <strong>Wärmeleitung</strong> gibt Wärme durch Berührung weiter, Molekül für Molekül. Luft
            leitet schlecht, daher erwärmen sich nur die untersten Millimeter direkt am heißen Boden.
          </li>
          <li>
            <strong>Konvektion</strong> trägt Wärme, indem sich das Material selbst bewegt. Vom Boden
            erwärmte Luft dehnt sich aus, wird leichter als ihre Umgebung und steigt in
            <em> Thermikblasen</em> auf — der erste Schritt zu einer Cumuluswolke.
          </li>
        </ul>
        <p>
          Ein vierter Weg ist versteckt. Verdunstendes Wasser nimmt viel Energie auf, ohne wärmer zu
          werden — etwa 2,5 Millionen Joule pro Kilogramm, seine <strong>latente Wärme</strong> —, und
          gibt sie überall dort an die Luft zurück, wo der Dampf zu Wolken kondensiert. Über den
          Wasserdampf trägt die Atmosphäre Wärme von den Ozeanen fort und hinauf in die Gewitter.
        </p>

        <h2>Der Einfallswinkel der Sonne</h2>
        <p>
          Leuchte mit einer Taschenlampe senkrecht auf einen Tisch, und du bekommst einen kleinen hellen
          Fleck. Kipp sie, und dasselbe Licht verteilt sich auf ein längeres, schwächeres Oval. Mit
          Sonnenlicht ist es genauso. Die Energie, die auf jeden Quadratmeter ebenen Bodens fällt, hängt
          von der Höhe der Sonne über dem Horizont ab, ihrer <strong>Sonnenhöhe</strong> h:
        </p>
        <div className="formula">
          Energie pro m² Boden = (Energie pro m² Strahl) × sin h
          <span className="note">senkrecht (h = 90°) gibt den vollen Strahl; bei h = 30° bedeckt derselbe Strahl doppelt so viel Boden</span>
        </div>
        <p>
          Eine tiefe Sonne verliert doppelt: Ihr Strahl ist auseinandergezogen, und er durchquert auch mehr
          Atmosphäre, sodass unterwegs mehr Licht gestreut und geschluckt wird. Mittags steht die Sonne
        </p>
        <div className="formula">
          h(Mittag) = 90° − |φ − δ☉|
          <span className="note">φ ist deine geografische Breite; δ☉ die Breite, über der die Sonne an diesem Tag senkrecht steht, von +23,4° im Juni bis −23,4° im Dezember</span>
        </div>
        <p>
          Nahe dem Äquator steht die Mittagssonne immer hoch, deshalb empfängt der Boden dort übers Jahr
          mehr Energie, als er abstrahlt. Nahe den Polen steht sie monatelang tief oder gar nicht am
          Himmel, und es entsteht ein Defizit. Dieses Ungleichgewicht zwischen warmem Äquator und kalten
          Polen ist die Wurzel der Windgürtel in Einheit 2. Die Jahreszeiten kommen aus derselben
          Geometrie: Die Erdachse ist um 23,4° geneigt, also neigt sich jede Halbkugel abwechselnd der
          Sonne zu. Ist in Deutschland Sommer, ist in Australien Winter, und umgekehrt.
        </p>

        <h2>Nicht jeder Boden erwärmt sich gleich</h2>
        <p>
          Gib verschiedenen Oberflächen denselben Sonnenschein, und sie erwärmen sich sehr unterschiedlich
          schnell. Zwei Eigenschaften entscheiden. Die <strong>Albedo</strong> ist der Anteil des
          Sonnenlichts, den eine Fläche zurückwirft. Die <strong>Wärmekapazität</strong> der Schicht, die
          sich erwärmt, gibt an, wie viel Energie nötig ist, um ihre Temperatur um ein Grad zu heben.
        </p>
        <table>
          <thead>
            <tr>
              <th>Oberfläche</th>
              <th>Albedo</th>
              <th>Wie sie sich in der Sonne verhält</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Neuschnee</td><td>0,80–0,90</td><td>wirft das meiste Licht zurück; bleibt kalt</td></tr>
            <tr><td>Trockener Sand</td><td>0,30–0,40</td><td>eine dünne obere Schicht heizt sehr schnell auf; verbrennt nackte Füße</td></tr>
            <tr><td>Gras, Feldfrüchte</td><td>0,20–0,25</td><td>mäßig; Pflanzen verbrauchen Energie zum Verdunsten</td></tr>
            <tr><td>Wald</td><td>0,10–0,15</td><td>dunkel, bleibt aber kühl, weil er viel verdunstet</td></tr>
            <tr><td>Asphalt</td><td>0,05–0,10</td><td>schluckt fast alles; kann über 50 °C erreichen</td></tr>
            <tr><td>Meer (hohe Sonne)</td><td>etwa 0,06</td><td>schluckt fast alles und erwärmt sich trotzdem am wenigsten</td></tr>
          </tbody>
        </table>
        <p>
          Das Meer ist der Sonderfall: dunkel und doch träge. Wasser hat eine hohe spezifische
          Wärmekapazität (4,18 kJ pro kg und °C, etwa fünfmal so viel wie trockenes Gestein),
          Sonnenlicht dringt mehrere Meter tief ein, Wellen mischen die Wärme weiter nach unten, und die
          Verdunstung nimmt noch mehr weg. An Land erwärmen sich nur die obersten Zentimeter. Tagsüber
          eilt das Land dem Meer also voraus, und nachts kühlt es auch schneller ab — der Unterschied,
          der in Einheit 2 den Seewind antreibt und in Einheit 6 das Küstenklima mild macht.
        </p>

        <div className="callout note">
          <span className="co-title">Warum es am Nachmittag am wärmsten ist</span>
          <p>
            Mittags steht die Sonne am höchsten, doch der Boden gewinnt so lange Wärme, wie mehr ankommt,
            als er verliert. Erst ein paar Stunden später sinkt die Einstrahlung unter die Verluste, darum
            liegt das Temperaturmaximum meist gegen 14–15 Uhr Ortszeit. Dieselbe Verzögerung im
            Jahreslauf macht auf der Nordhalbkugel den Juli wärmer als den Juni und auf der Südhalbkugel
            den Januar wärmer als den Dezember.
          </p>
        </div>
        <div className="callout warn">
          <span className="co-title">Nie in die Sonne schauen</span>
          <p>
            Die Sonnenhöhe misst man gefahrlos über einen Schatten: Die Schattenlänge eines Stabs verrät
            den Winkel. Schau nie direkt in die Sonne, weder mit bloßem Auge noch mit einem Fernglas.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Sonnenschein auf verschiedenem Boden",
      intro: (
        <>
          <p>
            Links fällt ein einen Meter breiter Sonnenstrahl auf ein Stück Boden; rechts siehst du die
            Oberflächentemperatur dieses Stücks über einen sonnigen sechsstündigen Vormittag, beginnend
            bei der Lufttemperatur. Wähle Sonnenhöhe und Oberfläche und lass den Vormittag laufen. Jeder
            Durchgang hinterlässt seine Kurve im Diagramm, damit du vergleichen kannst. Das Modell ist eine
            einzelne sich erwärmende Schicht mit einfachen Wärmeverlusten; Albedo und Wärmekapazitäten
            sind typische echte Werte, echte Oberflächen schwanken.
          </p>
          <ul>
            <li>Vergleiche die Sonne bei 60° und bei 15° auf derselben Fläche. Wie viel breiter wird die Auftrefffläche, wie viel langsamer die Erwärmung?</li>
            <li>Lass Sand und dann Meer bei gleicher Sonne laufen. Was wird heißer, und warum verliert das Dunklere?</li>
            <li>Probier Neuschnee unter hoher Sonne. Wohin geht die Energie?</li>
            <li>Finde die Oberfläche, die am heißesten wird. Bist du schon einmal barfuß darüber gelaufen?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum empfängt ein Quadratmeter Boden nahe den Polen weniger Sonnenenergie als einer nahe dem Äquator?",
        choices: [
          "Die Pole sind weiter von der Sonne entfernt",
          "Die Sonne steht dort tief, also verteilt sich ihr Strahl auf mehr Boden und durchquert mehr Luft",
          "Eis hält das Sonnenlicht vom Boden ab",
          "Die Atmosphäre ist an den Polen dicker",
        ],
        answer: 1,
        explain:
          "Eine tiefe Sonne verteilt denselben Strahl auf eine größere Fläche (Energie pro m² ∝ sin h), und ihr Licht durchquert mehr Atmosphäre. Der Abstand zur Sonne unterscheidet sich kaum.",
      },
      {
        q: "An einem sonnigen Tag bekommen Sand und das Meer daneben dasselbe Sonnenlicht. Warum wird der Sand viel heißer?",
        choices: [
          "Sand hat eine kleinere Albedo als Wasser",
          "Wasser wirft das meiste Sonnenlicht zurück",
          "Nur eine dünne Sandschicht erwärmt sich, während Wasser eine hohe Wärmekapazität hat, die Wärme tief verteilt und verdunstet",
          "Sand erzeugt eigene Wärme",
        ],
        answer: 2,
        explain:
          "Das Meer schluckt sogar mehr Sonnenlicht als Sand. Aber die Energie verteilt sich auf mehrere Meter Wasser mit hoher spezifischer Wärmekapazität, und die Verdunstung nimmt mehr weg, deshalb erwärmt sich seine Oberfläche kaum.",
      },
      {
        q: "Welche Oberfläche wirft den größten Anteil des Sonnenlichts zurück?",
        choices: ["Asphalt", "Wald", "Ozean", "Neuschnee"],
        answer: 3,
        explain:
          "Neuschnee hat eine Albedo von 0,8–0,9: Er wirft das meiste Licht zurück. Darum bleibt verschneiter Boden unter heller Sonne kalt, und schmelzender Schnee beschleunigt die Erwärmung.",
      },
      {
        q: "Wie gelangt Wärme vom sonnenbeschienenen Boden in 1 km Höhe?",
        choices: [
          "Vor allem durch Konvektion: erwärmte Luft steigt in Thermikblasen auf",
          "Vor allem durch Wärmeleitung durch die Luft",
          "Gar nicht; die Luft in 1 km Höhe wird nur direkt von der Sonne geheizt",
          "Durch abwärts wehenden Wind",
        ],
        answer: 0,
        explain:
          "Luft leitet Wärme schlecht. Der Boden heizt die unterste Schicht, die Auftrieb bekommt und in Thermikblasen aufsteigt — die Konvektion trägt die Wärme nach oben.",
      },
      {
        q: "Zur Sommersonnenwende im Juni steht die Sonne mittags über 23,4° N im Zenit. Wie hoch steht sie mittags auf 50° N?",
        choices: ["26,6°", "40°", "63,4°", "73,4°"],
        answer: 2,
        explain:
          "h = 90° − |φ − δ| = 90° − |50° − 23,4°| = 63,4°. Ein halbes Jahr später, mit δ = −23,4°, sind es nur 16,6°.",
      },
    ],
  },
};

import type { LessonContentDe } from "../localize";

export const unit4De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  stability: {
    Theory: () => (
      <>
        <h2>Der Pakettest</h2>
        <p>
          Stell dir vor, du schiebst ein kleines Luftbläschen — ein <strong>Luftpaket</strong> — ein Stück
          nach oben und lässt es los. Beim Aufsteigen kühlt es mit der adiabatischen Rate aus Lektion 1.2 ab:
          9,8 °C pro km, solange es ungesättigt ist, und mit der langsameren feuchtadiabatischen Rate, 4–7 °C
          pro km, sobald es in einer Wolke steckt. Die Luft ringsum, die <strong>Umgebung</strong>, hat ihr
          eigenes Temperaturprofil, gemessen von einem Wetterballon. Wie schnell sie mit der Höhe abkühlt, ist
          der <strong>Temperaturgradient der Umgebung</strong> Γ, und er kann fast alles sein: Er ändert sich
          von Tag zu Tag und von Schicht zu Schicht.
        </p>
        <p>
          Alles hängt an einem Vergleich. Ist das angehobene Paket am Ende <em>wärmer</em> als die Luft um es
          herum, ist es weniger dicht, und der Auftrieb trägt es weiter nach oben. Ist es <em>kälter</em>, ist
          es dichter und sinkt zurück, dorthin, wo es herkam.
        </p>

        <h2>Drei Arten von Atmosphäre</h2>
        <table>
          <thead>
            <tr>
              <th>Temperaturgradient der Umgebung</th>
              <th>Name</th>
              <th>Ein angestoßenes Paket…</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>kleiner als die feuchtadiabatische Rate (Γ &lt; Γs)</td><td><strong>absolut stabil</strong></td><td>sinkt zurück, mit oder ohne Wolke</td></tr>
            <tr><td>zwischen beiden (Γs &lt; Γ &lt; Γd)</td><td><strong>bedingt labil</strong></td><td>sinkt zurück, solange es trocken ist, steigt aber davon, sobald es gesättigt ist</td></tr>
            <tr><td>größer als die trockenadiabatische Rate (Γ &gt; Γd)</td><td><strong>absolut labil</strong></td><td>steigt sogar ohne Wolke weiter</td></tr>
          </tbody>
        </table>
        <p>
          Die mittlere Troposphäre mit 6,5 °C pro km liegt in der mittleren Kategorie, und das ist der
          spannende Fall: Die Luft ist stabil, solange sie trocken ist, aber labil, sobald Kondensation ihre
          latente Wärme freisetzt. Absolut labile Schichten gibt es nur in den untersten paar hundert Metern
          über sonnenglühendem Boden, wo das Flimmern über einer heißen Straße zeigt, wie sich die Luft
          umwälzt.
        </p>

        <h2>Inversionen: der Deckel</h2>
        <p>
          Manchmal <em>steigt</em> die Temperatur in einer Schicht mit der Höhe: eine
          <strong> Inversion</strong> (Temperaturumkehr). Eine Inversion ist die stabilste Schicht überhaupt,
          ein Deckel, den kein Paket von unten durchstoßen kann. In klaren, windstillen Nächten kühlt der
          Boden die Luft über ihm, und eine Bodeninversion entsteht, die kalte Luft, Nebel und Schadstoffe in
          Tälern festhält, bis die Morgensonne sie auflöst. In einem Hoch bildet absinkende Luft ein, zwei
          Kilometer hoch eine Absinkinversion; darum kann Hochnebel unter einem Winterhoch tagelang liegen,
          und darum sammelt sich darunter der Smog einer Stadt.
        </p>

        <h2>Einem Paket an einem Sommertag folgen</h2>
        <p>
          Meteorologen tragen einen Ballonaufstieg und den Weg eines Pakets vom Boden in ein
          Temperatur-Höhen-Diagramm ein und lesen ein paar Schlüsselhöhen ab:
        </p>
        <ol>
          <li>Das <strong>Hebungskondensationsniveau</strong> (HKN), wo das Paket gesättigt ist: die Wolkenbasis.</li>
          <li>
            Darunter ist das Paket oft etwas kälter als die Umgebung und muss hinaufgezwungen werden — von
            Thermik, einem Hügel oder einer Front. Die dafür nötige Energie ist die <strong>konvektive
            Hemmung</strong> (CIN), der &bdquo;Deckel&ldquo;.
          </li>
          <li>Das <strong>Niveau der freien Konvektion</strong> (NFK), wo das Paket wärmer als seine Umgebung wird und von selbst steigt.</li>
          <li>Das <strong>Gleichgewichtsniveau</strong>, wo es nicht mehr wärmer ist — meist nahe der Tropopause: die Wolkenobergrenze, der Amboss.</li>
        </ol>
        <p>
          Zwischen NFK und Gleichgewichtsniveau gewinnt das Paket auf dem ganzen Weg Energie. Diese Energie
          pro Kilogramm Luft ist die <strong>CAPE</strong> (konvektiv verfügbare potenzielle Energie), und sie
          ist die Tankanzeige eines Gewitters:
        </p>
        <div className="formula">
          CAPE = g × Σ (TPaket − TUmgebung) ÷ TUmgebung × Δz
          <span className="note">summiert über die Schichten, in denen das Paket wärmer ist; Temperaturen in Kelvin; in J/kg</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>CAPE</th>
              <th>Labilität</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>unter 300 J/kg</td><td>schwach: kleine Quellwolken, vielleicht ein Schauer</td></tr>
            <tr><td>300–1000 J/kg</td><td>mäßig: Gewitter möglich</td></tr>
            <tr><td>1000–2500 J/kg</td><td>stark: ein typischer Gewittertag im mitteleuropäischen Sommer</td></tr>
            <tr><td>über 2500 J/kg</td><td>sehr stark: Unwetter mit großem Hagel, wenn die Windscherung es zulässt</td></tr>
          </tbody>
        </table>
        <p>
          Ginge all diese Energie in Bewegung, erreichte der Aufwind w = √(2 × CAPE): 63 m/s bei 2000 J/kg.
          Die Vermischung mit der Umgebungsluft und das Gewicht des mitgeführten Wassers halbieren das etwa,
          aber Aufwinde von 20–40 m/s gibt es wirklich, und sie halten Hagelkörner in der Schwebe.
        </p>
        <div className="callout note">
          <span className="co-title">Warum Gewitter auf den Nachmittag warten</span>
          <p>
            An einem Sommermorgen liegt oft ein schwacher Deckel in einem Kilometer Höhe. Während die Sonne
            den Boden heizt, steigt die Bodentemperatur, der Weg des Pakets verschiebt sich ins Wärmere, und
            der Deckel bröckelt. Wenn die ersten Thermikblasen ihn durchbrechen — oft zwischen Mittag und dem
            späten Nachmittag —, wird die gespeicherte CAPE auf einen Schlag frei, und aus Quellwolken werden
            binnen einer halben Stunde Cumulonimben.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Ein Luftpaket loslassen",
      intro: (
        <>
          <p>
            Die rote Linie ist das Temperaturprofil der Umgebung aus einem Ballonaufstieg; zieh ihre Punkte,
            um es umzuformen, oder wähle eine Vorlage. Die gelbe Linie ist der Weg, dem ein Paket vom Boden
            folgen würde, festgelegt durch Bodentemperatur und Taupunkt. Wo das Paket wärmer ist als seine
            Umgebung, ist der Abstand orange schraffiert (CAPE), wo es kälter ist, blau (CIN). Zieh das Paket
            an der linken Seite hoch und lass los: Dann bewegt es der Auftrieb, mit etwas Reibung, im
            Zeitraffer. Die Thermodynamik ist echt; die Dynamik ist ein einzelnes Paket ohne Vermischung, was
            das Tempo übertreibt.
          </p>
          <ul>
            <li>Heb das Paket mit der Vorlage für einen stabilen Tag 1 km an und lass los. Was tut es?</li>
            <li>Lass es mit der Vorlage Sommernachmittag knapp über dem Deckel los. Wo bleibt es stehen?</li>
            <li>Erhöhe am Tag mit Deckel die Bodentemperatur, bis das Paket ohne Hilfe steigen kann.</li>
            <li>Zeichne eine Inversion in 1,5 km Höhe und beobachte, was mit der CAPE passiert.</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt:
          "Ein trockenes Paket verlässt den Boden mit 25 °C und wird 1 km angehoben, wobei es um 9,8 °C pro km abkühlt. Die Umgebung hat in 1 km Höhe 17 °C. Welche Temperatur hat das Paket in °C? (Da es kälter ist, sinkt es danach zurück.)",
        answer: 15.2,
        unit: "°C",
        tolerancePct: 2,
        hint: "25 − 9,8 × 1.",
        explain: "Das Paket kühlt auf 25 − 9,8 = 15,2 °C ab, also 1,8 °C kälter als die 17 °C ringsum. Es ist dichter und sinkt zurück: Die Schicht ist für trockene Luft stabil.",
      },
      {
        prompt:
          "Ein Ballon misst 30 °C am Boden und 9 °C in 3 km Höhe. Wie groß ist der Temperaturgradient der Umgebung in °C pro km?",
        answer: 7,
        unit: "°C/km",
        tolerancePct: 2,
        hint: "Temperaturabnahme geteilt durch Höhengewinn.",
        explain: "(30 − 9) ÷ 3 km = 7 °C pro km. Das liegt zwischen der feuchtadiabatischen (etwa 6) und der trockenadiabatischen Rate (9,8): bedingt labil.",
      },
      {
        prompt:
          "Ein Aufstieg zeigt eine CAPE von 1800 J/kg. Wie groß ist die theoretische Höchstgeschwindigkeit des Aufwinds w = √(2 × CAPE) in m/s?",
        answer: 60,
        unit: "m/s",
        tolerancePct: 2,
        hint: "2 × 1800 = 3600; zieh die Wurzel.",
        explain: "√3600 = 60 m/s. Echte Aufwinde erreichen etwa die Hälfte, weil sich aufsteigende Luft mit ihrer Umgebung vermischt und das Gewicht ihres Wassers trägt.",
      },
    ],
    quiz: [
      {
        q: "Ein Luftpaket wird angehoben und ist am Ende kälter als die Luft ringsum. Was passiert?",
        choices: [
          "Es steigt weiter, weil kalte Luft steigt",
          "Es bleibt, wo es hingesetzt wurde",
          "Es ist dichter als seine Umgebung und sinkt zurück",
          "Es bildet sofort eine Wolke",
        ],
        answer: 2,
        explain:
          "Kältere Luft ist bei gleichem Druck dichter. Ein Paket, das kälter als seine Umgebung ist, wird zurückgezogen: Die Schicht ist stabil.",
      },
      {
        q: "Der Temperaturgradient der Umgebung beträgt 7 °C pro km. Die Luft ist…",
        choices: [
          "absolut stabil",
          "bedingt labil: stabil, solange sie trocken ist, labil, sobald sie gesättigt ist",
          "absolut labil",
          "eine Inversion",
        ],
        answer: 1,
        explain:
          "7 °C pro km liegen zwischen der feuchtadiabatischen Rate (etwa 4–7) und der trockenadiabatischen (9,8). Ein trockenes Paket kühlt schneller ab als seine Umgebung und sinkt zurück; ein wolkiges kühlt langsamer ab und steigt.",
      },
      {
        q: "Warum hält eine Inversion Nebel und Schadstoffe fest?",
        choices: [
          "Warme Luft über kalter ist äußerst stabil, also kann Luft von unten nicht hindurchsteigen",
          "Inversionen sind immer windig",
          "Schadstoffe sind schwerer als Nebel",
          "Die Inversionsschicht schluckt Sonnenlicht",
        ],
        answer: 0,
        explain:
          "In einer Inversion wird jedes von unten angehobene Paket schnell viel kälter als die warme Luft ringsum und sinkt zurück. Nichts mischt sich nach oben.",
      },
      {
        q: "Was misst die CAPE?",
        choices: [
          "Die Höhe der Wolkenbasis",
          "Die Windgeschwindigkeit an der Wolkenobergrenze",
          "Die Menge an Wasserdampf in der Luft",
          "Die Energie pro Kilogramm, die ein aufsteigendes Paket gewinnt, weil es wärmer ist als seine Umgebung",
        ],
        answer: 3,
        explain:
          "Die CAPE summiert den Auftrieb zwischen dem Niveau der freien Konvektion und dem Gleichgewichtsniveau. Mehr CAPE, stärkere Aufwinde.",
      },
      {
        q: "Warum warten Sommergewitter oft bis zum Nachmittag?",
        choices: [
          "Blitze brauchen Sonnenlicht",
          "Die Sonne heizt den Boden über den Tag, bis Thermikblasen den morgendlichen Deckel durchbrechen können",
          "Am Morgen können sich keine Wolkentröpfchen bilden",
          "Der Strahlstrom weht nur am Nachmittag",
        ],
        answer: 1,
        explain:
          "Morgendliche Aufstiege zeigen oft einen schwachen Deckel. Die Erwärmung am Tag heizt den Startpunkt des Pakets, bis es die Hemmung überwindet und die gespeicherte CAPE freisetzt.",
      },
    ],
  },

  /* ================================================================ */
  thunderstorms: {
    Theory: () => (
      <>
        <h2>Zutaten</h2>
        <p>
          Ein Gewitter braucht drei Dinge zugleich: <strong>Feuchte</strong> in den untersten ein, zwei
          Kilometern, <strong>Labilität</strong> (CAPE), die den Aufwind beschleunigt, und einen
          <strong> Auslöser</strong>, der Luft bis zum Niveau der freien Konvektion hebt — Erwärmung am Tag,
          ein Hügel, eine Seewindfront, eine Kaltfront. Eine vierte Zutat entscheidet, welche Art Gewitter
          daraus wird: die <strong>Windscherung</strong>, die Änderung von Windstärke und -richtung mit der
          Höhe.
        </p>

        <h2>Die Einzelzelle: eine Stunde Leben</h2>
        <p>
          Bei schwacher Scherung wächst ein Gewitter senkrecht nach oben und durchläuft in etwa 30–60 Minuten
          drei Stadien:
        </p>
        <ol>
          <li><strong>Cumulusstadium.</strong> Nur Aufwinde; die Wolke türmt sich, ihr Gipfel hart und blumenkohlartig.</li>
          <li>
            <strong>Reifestadium.</strong> Regen, Graupel und Hagel werden schwer genug zum Fallen, reißen
            Luft mit sich nach unten und kühlen sie durch Verdunstung: Neben dem Aufwind entsteht ein
            <strong> Abwind</strong>. Trifft er auf den Boden, breitet er sich als kalte <strong>Böenfront</strong>
            aus, oft das erste Zeichen, dass das Gewitter da ist. Blitze, Starkregen und der sich an der
            Tropopause ausbreitende Amboss gehören alle zu diesem Stadium.
          </li>
          <li>
            <strong>Auflösungsstadium.</strong> Der Abwind breitet sich unter der ganzen Zelle aus und
            schneidet den warmen, feuchten Zustrom ab. Das Gewitter regnet sich aus; der Amboss treibt davon.
          </li>
        </ol>

        <h2>Organisierte Gewitter</h2>
        <p>
          Bei mäßiger Scherung fällt der Abwind neben statt in den Aufwind, und die Böenfront hebt an ihrer
          Kante neue Luft: ein <strong>Multizellengewitter</strong>, in dem ständig neue Zellen entstehen,
          während alte sterben, manchmal in einer langen <strong>Böenlinie</strong>. Bei starker Scherung —
          einer Änderung um 20 m/s oder mehr in den untersten 6 km — kann der Aufwind zu rotieren beginnen.
          Das ist eine <strong>Superzelle</strong>: ein einzelnes, langlebiges Gewitter mit rotierendem
          Aufwind, der <em>Mesozyklone</em>, einige Kilometer breit. Superzellen leben stundenlang und bringen
          den meisten großen Hagel, schwere Sturmböen und starke Tornados hervor.
        </p>
        <p>
          Ein <strong>Tornado</strong> ist eine heftig rotierende Luftsäule, die von der Wolkenbasis bis zum
          Boden reicht, meist einige zehn bis einige hundert Meter breit. Die stärksten übertreffen 300 km/h.
          Berühmt sind sie aus den amerikanischen Prärien, doch auch Deutschland verzeichnet jedes Jahr einige
          Dutzend, meist schwache.
        </p>

        <h2>Blitze</h2>
        <p>
          In der reifen Wolke, etwa zwischen −10 und −20 °C, fallen weiche Graupelkörner durch eine Menge
          kleiner Eiskristalle, die der Aufwind nach oben trägt, und zwar in Gegenwart unterkühlter Tröpfchen.
          Beim Zusammenstoß wird Ladung übertragen: In diesem Temperaturbereich wird der Graupel meist negativ
          und die Kristalle positiv. Der Aufwind trägt die leichten, positiven Kristalle in den oberen Teil
          der Wolke, während der schwere Graupel in der Mitte bleibt, und trennt die Ladungen so um
          Kilometer. Es bauen sich Spannungen von Hunderten Millionen Volt auf.
        </p>
        <p>
          Eine Entladung beginnt als schwacher <em>Leitblitz</em>, der sich in Sprüngen von einigen zehn
          Metern nach unten vorarbeitet. Kommt er dem Boden nahe, steigt ihm von einem hohen Gegenstand eine
          Fangentladung entgegen, und ein gewaltiger Strom — Zehntausende Ampere — schießt den Kanal zurück
          nach oben: die <strong>Hauptentladung</strong>, der Blitz, den du siehst. Sie heizt den Kanal in
          Mikrosekunden auf rund 30.000 °C; die Luft dehnt sich explosionsartig aus, und die Stoßwelle wird zum
          <strong> Donner</strong>. Die meisten Blitze erreichen den Boden nie, sondern springen innerhalb von
          oder zwischen Wolken. Weltweit gibt es etwa 45 Blitze pro Sekunde.
        </p>

        <h2>Vom Blitz zum Donner</h2>
        <p>
          Licht erreicht dich praktisch sofort; Schall ist mit etwa 343 m/s unterwegs. Zähl die Sekunden
          zwischen Blitz und Donner:
        </p>
        <div className="formula">
          d = 343 m/s × t  ≈  t ÷ 3 km
          <span className="note">t in Sekunden; Donner ist selten weiter als 15–20 km zu hören</span>
        </div>
        <p>
          Zähl ein paar Minuten später noch einmal, und du weißt, ob das Gewitter näher kommt und wie schnell.
        </p>
        <div className="callout warn">
          <span className="co-title">Schutz vor Blitzen</span>
          <p>
            <strong>Hörst du Donner, ab ins Haus.</strong> Wer Donner hört, ist in Reichweite: Blitze können
            10 km und mehr vom Gewitter entfernt einschlagen. Sicher sind ein festes Gebäude mit Wasser- und
            Stromleitungen oder ein Auto oder Bus mit Metalldach und geschlossenen Fenstern — die Metallhülle
            leitet den Strom um dich herum. Nicht sicher: unter oder neben einzeln stehenden Bäumen, freie
            Felder, Hügelkuppen, offene Unterstände, Zelte, Wasser und alles Hohe oder Metallene im Freien.
            Wirst du draußen überrascht, verlass erhöhte Stellen, halte Abstand zu einzelnen Bäumen, Wasser
            und Zäunen und geh weiter in Richtung Schutz; eine Gruppe sollte sich verteilen. Bleib drinnen bis
            30 Minuten nach dem letzten Donner.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Ein Gewitter bauen",
      intro: (
        <>
          <p>
            Stell die Zutaten ein — die Feuchte in Bodennähe (als Taupunkt), wie schnell die Temperatur in der
            Höhe fällt, und die Windscherung in den untersten 6 km — und sieh zu, welche Art Gewitter wächst.
            Die Labilität (CAPE) wird aus den ersten beiden mit einer einfachen Formel geschätzt; die
            Gewitterart folgt den Faustregeln der Meteorologen für CAPE und Scherung. Rechts zählt ein
            Beobachter vom Blitz bis zum Donner: Stell seinen Abstand zum Gewitter ein und miss die Zeit bis
            zum Knall. Der Schall wird im Zeitraffer gezeigt, aber die gezählten Sekunden sind echt.
          </p>
          <ul>
            <li>Erhöhe bei wenig Scherung die Feuchte, bis sich ein Gewitter bildet. Verfolge seinen Lebenslauf.</li>
            <li>Behalte die Labilität bei und füge schrittweise Scherung hinzu. Wann organisiert sich das Gewitter, und wann beginnt es zu rotieren?</li>
            <li>Wie groß kann der Hagel werden, wenn der Aufwind stärker wird?</li>
            <li>Stell den Beobachter auf 6 km. Wie viele Sekunden vergehen zwischen Blitz und Knall?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Du zählst 9 Sekunden zwischen einem Blitz und seinem Donner. Wie weit war der Einschlag mit 343 m/s für die Schallgeschwindigkeit entfernt, in km?",
        answer: 3.09,
        unit: "km",
        tolerancePct: 3,
        hint: "d = 343 m/s × 9 s; in Kilometer umrechnen.",
        explain: "343 × 9 = 3087 m ≈ 3,1 km — klar in Einschlagreichweite. Geh ins Haus.",
      },
      {
        prompt:
          "Erste Zählung: 15 s. Fünf Minuten später: 9 s. Wie schnell nähert sich das Gewitter, in km/h? (Nimm 343 m/s.)",
        answer: 24.7,
        unit: "km/h",
        tolerancePct: 4,
        hint: "Mach aus beiden Zählungen Entfernungen, bilde die Differenz und teile durch 5 Minuten = 1/12 h.",
        explain: "15 s → 5,15 km; 9 s → 3,09 km. Es kam in 5 Minuten 2,06 km näher, also 2,06 × 12 ≈ 24,7 km/h. In unter zehn Minuten ist es da.",
      },
      {
        prompt: "Blitze können 10 km von einem Gewitter entfernt einschlagen. Wie viele Sekunden zwischen Blitz und Donner entsprechen 10 km?",
        answer: 29.2,
        unit: "s",
        tolerancePct: 3,
        hint: "t = d ÷ 343 m/s, mit d = 10.000 m.",
        explain: "10.000 ÷ 343 ≈ 29 s. Liegt die Zählung unter etwa 30 Sekunden, bist du nah genug, um getroffen zu werden: Such jetzt Schutz.",
      },
    ],
    quiz: [
      {
        q: "Welche Zutat entscheidet am ehesten, ob ein Gewitter zur langlebigen Superzelle wird statt zur Einzelzelle?",
        choices: ["Die Tageszeit", "Starke Windscherung mit der Höhe", "Die Staubmenge in der Luft", "Der Luftdruck am Boden"],
        answer: 1,
        explain:
          "Feuchte, Labilität und Hebung machen ein Gewitter; starke Scherung (um 20 m/s oder mehr über 6 km) trennt Aufwind und Abwind und kann den Aufwind rotieren lassen.",
      },
      {
        q: "Was ist die Böenfront?",
        choices: [
          "Die Vorderkante der kalten Abwindluft, die sich am Boden ausbreitet",
          "Die Oberseite des Ambosses",
          "Die Spur eines Tornados",
          "Die Grenze zwischen zwei Luftmassen auf der Wetterkarte",
        ],
        answer: 0,
        explain:
          "Regengekühlte Luft stürzt zu Boden und breitet sich vor dem Gewitter aus. Ihre Ankunft — ein plötzlicher kühler, böiger Wind — kommt oft Minuten vor dem Regen.",
      },
      {
        q: "Wie trennt eine Gewitterwolke elektrische Ladung?",
        choices: [
          "Durch Reibung des Windes am Boden",
          "Sonnenlicht lädt die Wolkenoberseite auf",
          "Regentropfen bringen Ladung vom Ozean mit",
          "Graupel und Eiskristalle stoßen in Gegenwart unterkühlten Wassers zusammen, und der Aufwind trägt die leichten, entgegengesetzt geladenen Kristalle nach oben",
        ],
        answer: 3,
        explain:
          "Im Bereich von −10 bis −20 °C lassen Zusammenstöße den Graupel meist negativ und kleine Kristalle positiv zurück. Schwerkraft und Aufwind ziehen sie um Kilometer auseinander.",
      },
      {
        q: "Wo bist du am sichersten, wenn ein Gewitter heranzieht?",
        choices: [
          "Unter einem großen Baum",
          "In einem seitlich offenen Picknick-Unterstand",
          "In einem festen Gebäude oder einem Auto mit festem Dach und geschlossenen Fenstern",
          "Flach liegend auf einem freien Feld",
        ],
        answer: 2,
        explain:
          "Ein festes Gebäude oder ein Fahrzeug mit Metalldach leitet den Strom um dich herum. Bäume, offene Unterstände und freies Gelände sind gefährlich.",
      },
      {
        q: "Warum hört man den Donner erst nach dem Blitz?",
        choices: [
          "Licht ist etwa eine Million Mal schneller als Schall",
          "Donner entsteht erst, nachdem der Blitz endet",
          "Der Schall muss vom Boden hinaufwandern",
          "Wolken bremsen den Schall",
        ],
        answer: 0,
        explain:
          "Blitz und Donner entstehen gleichzeitig, aber das Licht kommt fast sofort an, während der Schall etwa 3 Sekunden pro Kilometer braucht.",
      },
    ],
  },

  /* ================================================================ */
  "tropical-cyclones": {
    Theory: () => (
      <>
        <h2>Ein Sturm, drei Namen</h2>
        <p>
          Über den warmen tropischen Ozeanen kann sich eine Ansammlung von Gewittern zu einem einzigen
          rotierenden Sturm von Hunderten Kilometern Durchmesser organisieren. Meteorologen nennen sie alle
          <strong> tropische Wirbelstürme</strong> (tropische Zyklonen); die Namen im Alltag hängen vom Ozean
          ab: <strong>Hurrikan</strong> im Atlantik und im Nordostpazifik, <strong>Taifun</strong> im
          Nordwestpazifik, <strong>Zyklon</strong> im Indischen Ozean und rund um Australien. Weltweit entstehen
          jedes Jahr etwa 80–90, und sie sind die zerstörerischsten Stürme der Erde.
        </p>

        <h2>Was sie brauchen</h2>
        <ul>
          <li>
            <strong>Warmes Meerwasser</strong>: mindestens etwa 26,5 °C, bis in rund 50 m Tiefe, damit das
            eigene Aufwühlen des Sturms kein kaltes Wasser heraufholt.
          </li>
          <li><strong>Feuchte Luft</strong> in der unteren und mittleren Troposphäre, damit trockene Luft die Gewitter nicht erstickt.</li>
          <li>
            <strong>Schwache vertikale Windscherung</strong>, unter etwa 10 m/s, damit der Sturm aufrecht
            übereinandergestapelt bleibt. Starke Scherung bläst ihm den Kopf weg.
          </li>
          <li>
            <strong>Genug Coriolis-Effekt</strong>: mindestens etwa 5° vom Äquator entfernt, damit
            einströmende Luft in Drehung versetzt wird, statt das Tief direkt aufzufüllen.
          </li>
          <li>Eine bereits vorhandene Störung, etwa eine östliche Welle, die von Afrika aufs Meer zieht.</li>
        </ul>

        <h2>Eine Wärmekraftmaschine</h2>
        <p>
          Der Treibstoff ist Verdunstung. Starke Winde über warmem Wasser entziehen der Meeresoberfläche
          gewaltige Mengen Dampf. Luft, die spiralförmig zum Tief hinströmt, steigt im Ring der Gewitter um das
          Zentrum auf, kondensiert und setzt diese latente Wärme hoch in der Troposphäre frei. Der erwärmte
          Kern senkt den Bodendruck weiter, was den Zustrom verstärkt, der mehr Wasser verdunsten lässt — eine
          Rückkopplung, die erst endet, wenn die Reibung sie ausgleicht. Der Sturm arbeitet wie eine Maschine
          zwischen dem warmen Meer bei etwa 300 K und seinem kalten Ausstrom an der Tropopause bei etwa 200 K,
          und je wärmer das Meer, desto höher die erreichbare Höchstintensität.
        </p>

        <h2>Aufbau</h2>
        <ul>
          <li>
            <strong>Das Auge</strong>, 20–60 km breit: ruhig, oft klar, mit absinkender Luft. Menschen in
            seiner Bahn sind schon hinausgegangen, weil sie dachten, der Sturm sei vorbei.
          </li>
          <li><strong>Die Augenwand</strong> drumherum: ein Ring turmhoher Cumulonimben mit den stärksten Winden und dem heftigsten Regen.</li>
          <li><strong>Spiralförmige Regenbänder</strong>, die sich aus Hunderten Kilometern Entfernung hereinwinden.</li>
          <li>Die tiefsten Luftdrücke der Erde: 900–950 hPa in starken Stürmen, etwa 870 hPa beim Rekordhalter.</li>
        </ul>
        <p>
          Wie jedes Tief dreht sich ein tropischer Wirbelsturm auf der Nordhalbkugel gegen den Uhrzeigersinn
          und auf der Südhalbkugel im Uhrzeigersinn, und keiner hat je den Äquator überquert. Sie treiben mit
          den Passaten nach Westen, biegen dann oft polwärts und nach Osten in die Westwinde ab, wo die Reste
          atlantischer Hurrikane manchmal als Herbststürme Europa erreichen.
        </p>

        <h2>Wie stark</h2>
        <table>
          <thead>
            <tr>
              <th>Mittelwind (1-Minuten-Mittel)</th>
              <th>Bezeichnung (Atlantik, Saffir-Simpson-Skala)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>63–118 km/h</td><td>Tropischer Sturm (er bekommt einen Namen)</td></tr>
            <tr><td>119–153 km/h</td><td>Hurrikan der Kategorie 1</td></tr>
            <tr><td>154–177 km/h</td><td>Kategorie 2</td></tr>
            <tr><td>178–208 km/h</td><td>Kategorie 3 (schwerer Hurrikan)</td></tr>
            <tr><td>209–251 km/h</td><td>Kategorie 4</td></tr>
            <tr><td>252 km/h und mehr</td><td>Kategorie 5</td></tr>
          </tbody>
        </table>
        <p>
          Der Wind ist nicht der Hauptgrund für Todesopfer. Historisch sterben die meisten Menschen durch die
          <strong> Sturmflut</strong>, das von Wind und Tiefdruck an Land gedrückte Meer, bei starken Stürmen
          mehrere Meter hoch, und durch Überschwemmungen vom Regen, die mehr davon abhängen, wie langsam der
          Sturm zieht, als von seiner Kategorie.
        </p>

        <h2>Wie sie sterben</h2>
        <p>
          Schneide einen tropischen Wirbelsturm vom warmen Wasser ab, und er schwächt sich binnen Stunden bis
          Tagen ab: über Land, wo ihm der Treibstoff fehlt und die Reibung größer ist; über kühlerem Wasser;
          oder in starker Scherung, die den Wirbel kippt und zerreißt. Mit dem Landfall endet die Gefahr aber
          nicht: Der Regen kann tagelang weitergehen.
        </p>
        <div className="callout note">
          <span className="co-title">Und in einem wärmer werdenden Klima?</span>
          <p>
            Wärmere Ozeane heben die Obergrenze der Intensität an, und eine wärmere Atmosphäre enthält mehr
            Wasser. Der Weltklimarat (IPCC) kam 2021 zu dem Ergebnis, dass der Anteil schwerer tropischer
            Wirbelstürme (Kategorie 3 und mehr) in den letzten vier Jahrzehnten wahrscheinlich gestiegen ist
            und dass der Anteil der stärksten (Kategorie 4 und 5) mit der Erwärmung weiter steigen wird, ebenso
            die Regenraten tropischer Wirbelstürme, während die Gesamtzahl pro Jahr
            voraussichtlich nicht zunimmt und eher abnehmen könnte. Lektion 6.3 zeigt, wie solche Aussagen
            zustande kommen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Einen Wirbelsturm aufziehen",
      intro: (
        <>
          <p>
            Eine tropische Störung liegt über dem Ozean, von oben gesehen. Stell Meerestemperatur, Breite und
            Windscherung ein und lass die Uhr laufen (eine Sekunde entspricht etwa drei Stunden). Der Sturm
            verstärkt sich bis zu einem Höchstwert, den die Meerestemperatur vorgibt, langsamer oder gar nicht,
            wenn die Bedingungen schlecht sind, und du kannst ihn an Land steuern. Das ist ein
            Spielzeugmodell der Intensität, so abgestimmt, dass seine Höchstwinde und Drücke realistisch sind;
            echte Stürme hängen außerdem vom Ozean unter der Oberfläche und der Feuchte um sie herum ab.
          </p>
          <ul>
            <li>Wie stark wird der Sturm auf 15° bei 29 °C und schwacher Scherung?</li>
            <li>Verschieb ihn auf 2° Breite. Warum passiert nichts?</li>
            <li>Erhöhe bei einem reifen Sturm die Scherung auf 20 m/s. Was passiert mit dem Auge?</li>
            <li>Lass ihn an Land gehen. Wie schnell schwächt er sich ab?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Hurrikane, Taifune und tropische Zyklone sind…",
        choices: [
          "drei verschiedene Sturmarten mit verschiedenen Ursachen",
          "dieselbe Art Sturm, in verschiedenen Meeresbecken unterschiedlich benannt",
          "Stürme zunehmender Stärke: Ein Taifun ist stärker als ein Hurrikan",
          "ein Hurrikan entsteht über Land, ein Taifun über dem Meer",
        ],
        answer: 1,
        explain:
          "Alle drei sind tropische Wirbelstürme. Der Name hängt vom Entstehungsgebiet ab: Atlantik, Nordwestpazifik oder Indischer Ozean und Australien.",
      },
      {
        q: "Warum entstehen tropische Wirbelstürme nicht innerhalb von etwa 5° um den Äquator?",
        choices: [
          "Das Meer ist dort zu kalt",
          "Am Äquator gibt es keine Feuchte",
          "Der Coriolis-Effekt ist dort zu schwach, um die einströmende Luft in Drehung zu versetzen",
          "Die Passate sind zu stark",
        ],
        answer: 2,
        explain:
          "Mit f = 2Ω sin φ nahe null füllt Luft, die in ein Tief strömt, es einfach auf, statt um es herumzuwirbeln.",
      },
      {
        q: "Was ist die Hauptenergiequelle eines tropischen Wirbelsturms?",
        choices: [
          "Latente Wärme aus Wasser, das von einem warmen Ozean verdunstet und beim Kondensieren in der Augenwand frei wird",
          "Der Strahlstrom",
          "Reibung an der Meeresoberfläche",
          "Sonnenlicht, das die Wolken schlucken",
        ],
        answer: 0,
        explain:
          "Verdunstung über warmem Wasser lädt die einströmende Luft mit Energie auf; Kondensation in der Augenwand setzt sie als Wärme frei und vertieft das Tief.",
      },
      {
        q: "Wie ist es im Auge eines tropischen Wirbelsturms?",
        choices: [
          "Dort sind die stärksten Winde",
          "Es ist ein Ring aus Gewittern",
          "Es ist der kälteste Teil des Sturms",
          "Ruhig und oft klar, mit absinkender Luft — und die andere Seite der Augenwand kommt noch",
        ],
        answer: 3,
        explain:
          "Im Auge sinkt die Luft ab, und der Wind lässt nach. Die stärksten Winde liegen in der Augenwand drumherum, die aus der Gegenrichtung zurückkehrt.",
      },
      {
        q: "Was hat in tropischen Wirbelstürmen historisch die meisten Todesopfer gefordert?",
        choices: ["Blitze", "Sturmflut und Überschwemmungen durch Wasser", "Hagel", "Kälte"],
        answer: 1,
        explain:
          "Das an Land getriebene Meer und tagelanger Regen fordern die meisten Opfer — darum richten sich Evakuierungen ebenso nach der Sturmflut wie nach der Windstärke.",
      },
    ],
  },
};

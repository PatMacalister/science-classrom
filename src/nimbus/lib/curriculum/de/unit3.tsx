import type { LessonContentDe } from "../localize";

export const unit3De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "air-masses-and-fronts": {
    Theory: () => (
      <>
        <h2>Luft mit einer Heimat</h2>
        <p>
          Luft, die tagelang über derselben Region verweilt — einer verschneiten sibirischen Ebene, dem
          warmen Atlantik bei den Azoren —, nimmt langsam Temperatur und Feuchte dieser Region an. Das
          Ergebnis ist eine <strong>Luftmasse</strong>: ein Luftkörper von Hunderten bis Tausenden
          Kilometern Ausdehnung, in jeder Höhe nahezu gleich warm und gleich feucht. Luftmassen werden nach
          ihrem Entstehungsort benannt, mit zwei Buchstaben:
        </p>
        <ul>
          <li><strong>maritim</strong> (m, über dem Meer entstanden: feucht) oder <strong>kontinental</strong> (c, über Land: trocken);</li>
          <li><strong>arktisch</strong> (A), <strong>polar</strong> (P) oder <strong>tropisch</strong> (T), nach der Breite.</li>
        </ul>
        <table>
          <thead>
            <tr>
              <th>Luftmasse in Mitteleuropa</th>
              <th>Herkunft</th>
              <th>Typisches Wetter</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>maritime Polarluft (mP)</td><td>Nordatlantik</td><td>kühl, böig, Schauer mit sonnigen Abschnitten — die häufigste</td></tr>
            <tr><td>maritime Tropikluft (mT)</td><td>subtropischer Atlantik</td><td>mild und feucht; im Winter grau mit Niesel und Nebel, im Sommer schwül</td></tr>
            <tr><td>kontinentale Polarluft (cP)</td><td>Russland, Sibirien</td><td>Winter: bitterkalt, trocken und klar; Sommer: warm und trocken</td></tr>
            <tr><td>kontinentale Tropikluft (cT)</td><td>Nordafrika</td><td>heiß und trocken, manchmal mit Saharastaub</td></tr>
            <tr><td>Arktikluft (A)</td><td>Nordpolarmeer</td><td>sehr kalt; im Norden Schneeschauer</td></tr>
          </tbody>
        </table>
        <p>
          Eine Luftmasse verändert sich auf ihrem Weg. Kalte Luft, die über ein wärmeres Meer zieht, wird
          von unten geheizt, wird labil und treibt Schauer — das Bild aus klarer Luft und Quellwolken
          hinter einer Kaltfront. Warme Luft, die über ein kaltes Meer oder verschneites Land treibt, wird
          von unten gekühlt, wird stabil und füllt sich mit Nebel oder tiefem Stratus.
        </p>

        <h2>Fronten: wo Luftmassen aufeinandertreffen</h2>
        <p>
          Luftmassen unterschiedlicher Temperatur vermischen sich nicht leicht. Sie treffen entlang einer
          schmalen Zone aufeinander, der <strong>Front</strong> — ein Wort, das norwegische Meteorologen
          1919 den Kampflinien des Ersten Weltkriegs entlehnten. Die kältere, dichtere Luft liegt immer als
          Keil unten, also ist eine Front eine geneigte Fläche, und die wärmere Luft wird an ihr gehoben.
          Heben heißt Wolken und oft Regen. Welche Wolken, hängt davon ab, wie steil die Fläche ist.
        </p>

        <h3>Die Warmfront</h3>
        <p>
          An einer <strong>Warmfront</strong> rückt warme Luft vor und gleitet auf einer sehr flachen
          Fläche, etwa 1 zu 100 bis 1 zu 200, über die zurückweichende Kaltluft auf. Weil die Fläche so
          flach ist, reicht ihre Bewölkung 500–1000 km vor die Stelle, an der die Front den Boden berührt,
          und ein Beobachter sieht sie von oben nach unten ankommen:
        </p>
        <ol>
          <li><strong>Cirrus</strong>, der sich von Westen her verdichtet, etwa einen Tag vorher;</li>
          <li><strong>Cirrostratus</strong>, ein milchiger Schleier mit Halo um Sonne oder Mond;</li>
          <li><strong>Altostratus</strong>, die &bdquo;Milchglas-Sonne&ldquo;, während der Luftdruck stetig fällt;</li>
          <li><strong>Nimbostratus</strong> und stundenlanger gleichmäßiger Regen oder Schnee (Landregen);</li>
          <li>nach dem Durchgang mildere, schwülere Luft mit tiefen Wolken und Niesel.</li>
        </ol>
        <p>
          Auf der Wetterkarte ist eine Warmfront eine rote Linie mit <strong>roten Halbkreisen</strong> auf
          der Seite, zu der sie zieht.
        </p>

        <h3>Die Kaltfront</h3>
        <p>
          An einer <strong>Kaltfront</strong> rückt kalte Luft vor und schiebt sich wie ein Schneepflug
          unter die warme Luft, entlang einer steileren Fläche von etwa 1 zu 50 bis 1 zu 100. Die warme
          Luft wird schnell gehoben, oft zu turmhohen Cumulonimben. Das Wetter ballt sich in einem schmalen
          Band:
        </p>
        <ul>
          <li>davor: warm und feucht, manchmal eine Gewitterlinie;</li>
          <li>beim Durchgang: eine dunkle Wolkenwand, eine plötzliche Bö, ein kurzer Guss, manchmal Hagel und Donner;</li>
          <li>dahinter: ein deutlicher Rückgang von Temperatur und Taupunkt, ein Sprung im Luftdruck, klare Luft mit hervorragender Sicht und Schauer aus Quellwolken.</li>
        </ul>
        <p>
          Sie wird als blaue Linie mit <strong>blauen Dreiecken</strong> dargestellt, die in Zugrichtung
          zeigen. Kaltfronten ziehen meist schneller als Warmfronten, und wenn eine aufholt, wird die warme
          Luft dazwischen ganz vom Boden abgehoben: eine <strong>Okklusion</strong>, violett gezeichnet mit
          abwechselnden Dreiecken und Halbkreisen.
        </p>

        <h2>Wie der Wind dreht</h2>
        <p>
          Jede Front liegt in einer Tiefdruckrinne, und die Isobaren knicken an ihr ab, also ändert der
          Wind beim Frontdurchgang seine Richtung. Auf der Nordhalbkugel dreht er im Uhrzeigersinn, er
          <strong> dreht rechts</strong> (Rechtsdrehen, engl. veer) — typisch von Süd auf Südwest an einer Warmfront und
          von Südwest auf Nordwest an einer Kaltfront. Auf der Südhalbkugel lässt derselbe Durchgang den
          Wind gegen den Uhrzeigersinn drehen, er <strong>dreht zurück</strong> (Rückdrehen, engl. back), zum Beispiel von
          Nordwest auf Südwest hinter einer Kaltfront. Seeleute haben Fronten schon immer so gelesen.
        </p>
        <div className="callout note">
          <span className="co-title">Was ein Barometer sieht</span>
          <p>
            Vor einer Warmfront fällt der Druck stundenlang stetig. Im Warmsektor dahinter bleibt er etwa
            gleich oder fällt langsam. Kurz vor der Kaltfront fällt er noch etwas; beim Durchgang erreicht er
            seinen Tiefpunkt und steigt dann kräftig an. Ein schneller Anstieg nach einer Front ist eines der
            verlässlichsten Zeichen, dass klareres Wetter angekommen ist.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Eine Front erreicht die Stadt",
      intro: (
        <>
          <p>
            Ein Schnitt durch eine Front, die Stadt in der Mitte, die Höhe etwa hundertfach überhöht, damit
            die Neigung sichtbar wird. Wähle eine Warm- oder Kaltfront und schieb sie an der Stadt vorbei
            (oder lass sie ziehen). Das Feld rechts zeigt, was ein Beobachter in der Stadt sieht und misst.
            Die Wolkenarten folgen dem klassischen norwegischen Modell; echte Fronten sind unordentlicher,
            aber die Abfolge ist die, der du immer wieder begegnen wirst.
          </p>
          <ul>
            <li>Hol eine Warmfront aus 800 km Entfernung heran. Notiere die Reihenfolge, in der die Wolkenarten eintreffen.</li>
            <li>Beobachte Druck und Wind beim Frontdurchgang. In welche Richtung dreht der Wind?</li>
            <li>Wechsle zu einer Kaltfront. Wie lange dauert der Regen im Vergleich zur Warmfront, und wie heftig ist er?</li>
            <li>Wechsle auf die Südhalbkugel und lass dieselbe Front durchziehen. Was ändert sich beim Wind?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was macht eine Luftmasse zu „maritimer Polarluft“?",
        choices: [
          "Sie entstand über einem kalten Ozean in hohen Breiten und ist darum kühl und feucht",
          "Sie entstand über dem Land am Nordpol und ist darum trocken",
          "Es ist jede Luft, die eine Küste überquert hat",
          "Sie entstand in den Tropen und trieb nach Norden",
        ],
        answer: 0,
        explain:
          "Luftmassen werden nach ihrer Herkunft benannt: maritim (feucht, vom Meer) oder kontinental (trocken), dazu arktisch, polar oder tropisch nach der Breite. mP-Luft kommt vom kühlen Nordatlantik.",
      },
      {
        q: "Welche Wolkenfolge kündigt typischerweise eine nahende Warmfront an?",
        choices: [
          "Cumulonimbus, dann klarer Himmel, dann Cumulus",
          "Stratus, dann Cirrus, dann Cumulus",
          "Cirrus, dann Cirrostratus, dann Altostratus, dann Nimbostratus",
          "Altocumulus castellanus, dann Nebel",
        ],
        answer: 2,
        explain:
          "Die Frontfläche der Warmfront ist so flach geneigt, dass ihre höchsten Wolken zuerst ankommen, einen Tag vorher, und die Bewölkung dichter und tiefer wird, bis der Regen einsetzt.",
      },
      {
        q: "Warum ist der Regen an einer Kaltfront meist kürzer und heftiger als an einer Warmfront?",
        choices: [
          "Kalte Luft enthält mehr Wasser",
          "Kaltfronten bilden sich nur im Sommer",
          "Warmfronten bringen nie starken Regen, weil warme Luft trocken ist",
          "Die steile Frontfläche hebt die warme Luft schnell in ein schmales Band aus Cumulonimben",
        ],
        answer: 3,
        explain:
          "Eine steile Fläche heißt schnelles, gebündeltes Heben — mächtige Quellbewölkung in einem nur Dutzende Kilometer breiten Band. Die flache Warmfront verteilt sanfteres Heben auf Hunderte Kilometer.",
      },
      {
        q: "Auf der Nordhalbkugel zieht eine Kaltfront durch, und der Wind dreht von Südwest auf Nordwest. Wie nennt man diese Drehung?",
        choices: ["Rückdrehen", "Rechtsdrehen", "Okkludieren", "Konvergieren"],
        answer: 1,
        explain:
          "Eine Drehung der Windrichtung im Uhrzeigersinn heißt Rechtsdrehen. Auf der Südhalbkugel dreht der Wind an einer Front stattdessen zurück (gegen den Uhrzeigersinn).",
      },
      {
        q: "Was verrät dir meist ein kräftiger Druckanstieg, ein fallender Taupunkt und sehr klare Luft?",
        choices: [
          "Eine Warmfront nähert sich",
          "Direkt über dir bildet sich gleich ein Gewitter",
          "Eine Kaltfront ist gerade durchgezogen",
          "Binnen einer Stunde bildet sich Nebel",
        ],
        answer: 2,
        explain:
          "Hinter einer Kaltfront kommt dichtere, trockenere Polarluft: Das Barometer springt, der Taupunkt fällt, und die Sicht wird hervorragend.",
      },
    ],
  },

  /* ================================================================ */
  "highs-and-lows": {
    Theory: () => (
      <>
        <h2>Das Leben eines Tiefs</h2>
        <p>
          Fast jeder regnerische, windige Abschnitt in den mittleren Breiten kommt mit einem
          <strong> Tief</strong>, auch Tiefdruckgebiet oder außertropische Zyklone genannt. Die norwegischen
          Meteorologen, die die Fronten benannten, beschrieben auch, wie diese Tiefs leben und sterben, in
          einer Abfolge, die bis heute bemerkenswert gut passt:
        </p>
        <ol>
          <li>
            <strong>Eine Welle.</strong> An der Polarfront gleiten warme Luft im Süden und kalte Luft im
            Norden aneinander vorbei. Gesteuert von einer Störung im Strahlstrom darüber, knickt die Front zu
            einer kleinen Welle ein, und der Druck an ihrer Spitze beginnt zu fallen.
          </li>
          <li>
            <strong>Eine offene Welle.</strong> Vor dem Knick schiebt sich warme Luft polwärts (eine
            Warmfront), hinter ihm kalte Luft äquatorwärts (eine Kaltfront), und dazwischen liegt ein Keil
            warmer Luft, der <strong>Warmsektor</strong>. Luft spiralt um das sich vertiefende Zentrum herein.
          </li>
          <li>
            <strong>Reife und Okklusion.</strong> Die Kaltfront ist schneller und holt die Warmfront vom
            Zentrum aus ein, wobei sie die warme Luft vom Boden abhebt. Das Tief ist jetzt am tiefsten und
            windigsten.
          </li>
          <li>
            <strong>Auflösung.</strong> Ohne warme Luft am Boden, die es speist, füllt sich das Tief auf, sein
            Druck steigt, und es schwächt sich ab, meist wenige Tage nach seiner Entstehung.
          </li>
        </ol>
        <p>
          Ein typisches Tief misst 1000–2000 km, hat einen Kerndruck von 970–1000 hPa und zieht, vom
          Strahlstrom gesteuert, mit 30–50 km/h nach Osten. Oft folgen mehrere wie Perlen an einer Schnur
          über den Atlantik aufeinander; darum kommt eine nasse, windige Woche in Westeuropa gern in Wellen
          im Abstand von ein, zwei Tagen. Die stärksten Winterstürme fallen unter 950 hPa.
        </p>

        <h2>Hochs: die Ruhigen</h2>
        <p>
          Ein <strong>Hoch</strong> (Antizyklone) ist ein Gebiet, in dem Luft großflächig langsam absinkt.
          Absinkende Luft erwärmt sich durch Kompression und trocknet aus, also lösen sich Wolken auf. Hochs
          bringen beständiges Wetter mit schwachem Wind: im Sommer heißen Sonnenschein; im Winter klare
          Frostnächte oder einen Deckel aus Nebel und Hochnebel, eingesperrt unter der warmen absinkenden
          Luft darüber. Ein großes Hoch kann eine Woche oder länger über Europa liegen, die Tiefs
          <em> blockieren</em> und um seine Ränder herumschicken.
        </p>

        <h2>Eine Bodenwetterkarte lesen</h2>
        <p>
          Eine Bodenwetterkarte zeigt für einen Zeitpunkt den auf Meereshöhe reduzierten Luftdruck als
          Isobaren, die Zentren von Hochs und Tiefs und die Fronten. Deutsche Karten kennzeichnen Hochs mit
          <strong> H</strong> und Tiefs mit <strong>T</strong>; englischsprachige Karten verwenden
          <strong> H</strong> und <strong>L</strong> (für Low). Allein aus den Isobaren kannst du den Wind
          ablesen:
        </p>
        <ul>
          <li>
            <strong>Richtung</strong>: entlang der Isobaren, auf der Nordhalbkugel mit dem tiefen Druck zur
            Linken (auf der Südhalbkugel zur Rechten), am Boden 10–45° zum Tief hin geneigt.
          </li>
          <li>
            <strong>Stärke</strong>: proportional dazu, wie eng die Isobaren liegen. Oberhalb der
            Reibungsschicht folgt der Wind der geostrophischen Formel aus Lektion 2.2; am Boden beträgt er
            über dem Meer typisch zwei Drittel davon und über Land etwa die Hälfte.
          </li>
        </ul>
        <p>
          Ein <strong>Trog</strong> ist eine langgestreckte Zunge tiefen Drucks, oft mit einer Front oder
          einer Schauerlinie; ein <strong>Rücken</strong> ist eine Zunge hohen Drucks, eine
          Schönwetterpause. Stationseintragungen auf detaillierten Karten zeigen den Wind jeder Station als
          Schaft, der in den Wind zeigt, mit &bdquo;Fiedern&ldquo; für die Stärke (eine lange Fieder =
          10 Knoten, eine kurze = 5, ein Wimpel = 50), dazu Temperatur, Taupunkt, Bedeckung in Achteln und
          das aktuelle Wetter.
        </p>
        <div className="callout note">
          <span className="co-title">Vorhersage aus der Karte, auf die alte Art</span>
          <p>
            Vor den Computern schoben Meteorologen Tiefs und Fronten mit ihrem bisherigen Tempo und ihrer
            bisherigen Richtung weiter und fragten, was jede Stadt beim Durchzug erleben würde. Für die
            nächsten 12–24 Stunden klappt das noch erstaunlich gut: Liegt eine Kaltfront 300 km westlich und
            zieht mit 40 km/h nach Osten, erwarte ihre Böen und ihren Guss in etwa sieben bis acht Stunden.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Isobaren lesen",
      intro: (
        <>
          <p>
            Eine Bodenwetterkarte mit einem Tief und einem Hoch, Isobaren alle 4 hPa. Klick irgendwohin, um
            eine Station zu setzen. Dann triff deine Vorhersage: Zieh um die Station herum, damit der Pfeil
            in die Richtung zeigt, in die der Wind deiner Meinung nach weht (Pfeile fliegen mit dem Wind),
            stell das erwartete Tempo ein und drück &bdquo;Prüfen&ldquo;. Die Simulation zeigt dann den
            geostrophischen Wind aus dem Isobarenabstand und den Bodenwind nach der Reibung. Das Druckfeld
            ist eine glatte Idealisierung, und die Karte ist etwa 3000 km breit, auf 50° Breite.
          </p>
          <ul>
            <li>Setz eine Station südlich des Tiefs. Sag mit dem barischen Windgesetz voraus, dann prüfe.</li>
            <li>Finde, wo der Wind am stärksten ist. Wie sehen die Isobaren dort aus?</li>
            <li>Wechsle auf die Südhalbkugel: dieselbe Karte, aber wie ändert sich der Wind?</li>
            <li>Vergleiche den Bodenwind über dem Meer und über Land.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was ist im norwegischen Modell eines Tiefs der mittleren Breiten der „Warmsektor“?",
        choices: [
          "Das Gebiet absinkender Luft im Hoch hinter dem Tief",
          "Die warme Luft oberhalb der Tropopause",
          "Der Keil warmer Luft zwischen Warmfront und Kaltfront",
          "Der Teil des Tiefs, der zum Äquator zeigt",
        ],
        answer: 2,
        explain:
          "Während sich die Welle öffnet, schiebt sich warme Luft zwischen die vorrückende Warmfront und die folgende Kaltfront. Holt die Kaltfront auf, wird der Warmsektor vom Boden abgehoben: die Okklusion.",
      },
      {
        q: "Warum bringen Hochs meist trockenes, beständiges Wetter?",
        choices: [
          "In ihnen sinkt Luft ab, erwärmt sich durch Kompression und löst Wolken auf",
          "Hoher Druck presst das Wasser aus der Luft",
          "Sie liegen immer über Wüsten",
          "Hochs halten das Sonnenlicht ab",
        ],
        answer: 0,
        explain:
          "Absinkende Luft erwärmt sich trockenadiabatisch und entfernt sich von der Sättigung. Derselbe Deckel kann im Winter Nebel und Hochnebel darunter einsperren.",
      },
      {
        q: "Was kennzeichnet ein „T“ auf einer deutschen Wetterkarte?",
        choices: ["Ein Gewitter", "Eine Troglinie", "Ein Temperaturmaximum", "Ein Tief"],
        answer: 3,
        explain:
          "Deutsche Karten kennzeichnen Tiefs mit T und Hochs mit H. Englische Karten verwenden L (Low) und H (High).",
      },
      {
        q: "Du bist auf der Nordhalbkugel südlich eines Tiefs. Aus welcher Richtung weht der Wind ungefähr?",
        choices: ["Aus Osten", "Aus Norden", "Aus West bis Südwest", "Aus dem Tief selbst"],
        answer: 2,
        explain:
          "Luft umkreist ein nordhemisphärisches Tief gegen den Uhrzeigersinn. Südlich des Zentrums läuft diese Strömung von West nach Ost, also kommt der Wind aus Westen, etwas zum Tief hin geneigt: West bis Südwest.",
      },
      {
        q: "Eine Kaltfront liegt 300 km westlich von dir und zieht mit 40 km/h nach Osten. Wann solltest du sie erwarten?",
        choices: ["In etwa 7–8 Stunden", "In etwa 2 Stunden", "In etwa einem Tag", "In etwa 12 Stunden"],
        answer: 0,
        explain: "300 km ÷ 40 km/h = 7,5 Stunden — die einfache Fortschreibung, die Meteorologen ein Jahrhundert lang gute Dienste leistete.",
      },
    ],
  },

  /* ================================================================ */
  "weather-station": {
    Theory: () => (
      <>
        <h2>Warum selbst beobachten</h2>
        <p>
          Jede Vorhersage der Welt beginnt mit Beobachtungen, und zwei Jahrhunderte lang vor den Satelliten
          machten sie Menschen wie du: ein Thermometer, jeden Tag zu denselben Stunden abgelesen, ein
          Regenmesser geleert, die Wolken benannt und das Barometer geprüft. Ein eigenes Wetterprotokoll
          bewirkt zweierlei. Es verknüpft jede Idee dieses Kurses mit etwas, das du gesehen hast, und es
          liefert dir die Daten für das Abschlussprojekt des Aufbaukurses, in dem du selbst vorhersagst.
          Alles, was du brauchst, sind ein paar Haushaltsgegenstände und vierzehn Tage.
        </p>

        <h2>Der Regenmesser</h2>
        <p>
          Schneide den oberen Teil einer geraden Plastikflasche ab und setz ihn umgedreht als Trichter in
          den unteren Teil. Gib ein paar Zentimeter Kies als Gewicht hinein, gieß Wasser bis zu einer Marke,
          die du Null nennst, und kleb eine Linealskala an die Seite. Weil die Trichteröffnung genauso breit
          ist wie die Flasche, ist jeder Millimeter, den das Wasser steigt, ein Millimeter Regen. Ist dein
          Trichter breiter als das Sammelgefäß, miss das gesammelte Wasser stattdessen in Millilitern und
          rechne:
        </p>
        <div className="formula">
          Regen (mm) = Volumen (mL) × 10 ÷ Trichterfläche (cm²)
          <span className="note">Trichterfläche = π × (Durchmesser ÷ 2)²; 1 mm Regen auf 1 m² ist 1 Liter</span>
        </div>
        <p>
          Stell den Messer auf freies Gelände, weg von Mauern und Bäumen, mit dem Rand etwa 30 cm über dem
          Boden, damit kein Regen hineinspritzt. Lies ihn jeden Tag zu denselben Zeiten ab und leere ihn.
        </p>

        <h2>Das Glasbarometer</h2>
        <p>
          Spann ein Stück Luftballongummi straff über die Öffnung eines Einmachglases und sichere es mit
          einem Gummiband. Kleb einen Trinkhalm flach über die Membran, ein Ende in der Mitte, das andere als
          Zeiger überstehend, und stell eine Karte hinter den Zeiger, um seine Stellung zu markieren. Steigt
          der Außendruck, drückt er die Membran hinein, und der Zeiger kippt nach oben; fällt er, sinkt der
          Zeiger. Das Glas hat keine Einheiten, also eiche es: Notiere neben deinen Markierungen an einigen
          verschiedenen Tagen den amtlichen Luftdruck für deine Gegend (oder lies das Barometer eines
          Handys ab).
        </p>
        <p>
          Bewahr das Glas drinnen auf, weg von Heizung und Fenster: Die Luft darin dehnt sich beim Erwärmen
          ebenfalls aus, sodass ein Glas in der Sonne zum Thermometer wird. Was du von ihm willst, ist die
          <strong> Tendenz</strong>: gestiegen, gleich geblieben oder gefallen seit der letzten Ablesung.
        </p>

        <h2>Die Windfahne</h2>
        <p>
          Schneide eine Pfeilspitze und eine größere Schwanzflosse aus Karton und steck sie in die
          eingeschlitzten Enden eines Trinkhalms. Stich eine Stecknadel am Schwerpunkt durch den Halm in den
          Radiergummi eines Bleistifts, der in einem Klumpen Knete steht, sodass der Halm frei schwingt. Die
          größere Flosse fängt den Wind, darum zeigt die Pfeilspitze <em>in den Wind</em>, also dorthin,
          woher er kommt. Markier die vier Himmelsrichtungen mit einem Kompass (ein Handykompass genügt) auf
          dem Sockel und stell die Fahne im Freien auf, so hoch und so weit weg von Gebäuden, wie es gefahrlos
          geht.
        </p>
        <p>
          Die Stärke schätzt du mit der Beaufort-Skala nach Augenmaß: Blätter rascheln (2), kleine Zweige
          bewegen sich (3), dünne Äste bewegen sich und Staub wird aufgewirbelt (4), kleine Bäume schwanken
          (5), starke Äste bewegen sich (6).
        </p>

        <h2>Das Thermometer richtig aufstellen</h2>
        <p>
          Ein Luftthermometer muss die Luft messen, nicht den Sonnenschein. Amtliche Instrumente stehen in
          einer belüfteten weißen Wetterhütte 1,25–2 m über kurzem Gras. Zu Hause: Häng das Thermometer in
          ständigen Schatten an die Nordseite eines Gebäudes auf der Nordhalbkugel (auf der Südhalbkugel an
          die Südseite), mindestens einen Meter von der Wand entfernt, etwa in Kopfhöhe, mit frei
          zirkulierender Luft. Ein Thermometer in der Sonne kann 10 °C zu viel anzeigen.
        </p>

        <h2>Was ins Protokoll gehört</h2>
        <p>
          Zweimal am Tag zu festen Zeiten — etwa um 7 und um 19 Uhr — notierst du: Temperatur, Barometerstand
          und ob er seit dem letzten Mal gestiegen, gleich geblieben oder gefallen ist, Windrichtung und
          Beaufort-Stärke, Wolkenart (nimm den Wolkenatlas) und Bedeckung in Achteln des Himmels, Regen seit
          der letzten Ablesung und alles Auffällige: Nebel, Tau, Reif, einen Halo, Donner.
        </p>
        <div className="callout warn">
          <span className="co-title">Sicherheit zuerst</span>
          <p>
            Geh nie bei Gewitter hinaus, um Instrumente abzulesen: Wenn du Donner hörst, bist du in
            Reichweite der Blitze. Warte bis 30 Minuten nach dem letzten Donner. Klettere nicht auf Dächer oder
            Leitern, um eine Windfahne anzubringen. Und schau nie in die Sonne, auch nicht, um die Bewölkung in
            ihrer Nähe zu prüfen.
          </p>
        </div>

        <h2>Das Protokoll auswerten</h2>
        <p>
          Geh nach vierzehn Tagen das Protokoll durch. Markiere jedes Mal, wenn der Druck zwischen zwei
          Ablesungen um 3 hPa oder mehr gefallen ist, und sieh nach, was in den folgenden 12–24 Stunden
          geschah. Markiere dann die Male, an denen er kräftig gestiegen ist. Du suchst das Muster aus
          Lektion 3.1 in deinen eigenen Zahlen: fallender Druck, dichter werdende hohe Bewölkung und ein
          auffrischender Wind, der (auf der Nordhalbkugel) rückdreht, auf der Südhalbkugel rechtsdreht, vor
          dem Regen; ein Drucksprung und ein aufklarender Himmel nach einer Kaltfront. Schreib einen Absatz
          darüber, was deine zwei Wochen gezeigt haben — auch über die Male, an denen dich das Barometer
          nicht gewarnt hat.
        </p>
      </>
    ),
    lab: {
      title: "Regenmesser und Protokoll üben",
      intro: (
        <>
          <p>
            Zwei Werkzeuge zum Üben vor den echten zwei Wochen. Links ein Regenmesser-Rechner: Stell den
            Trichterdurchmesser und das gesammelte Wasser ein und lies die Regenmenge ab. Rechts das Protokoll
            zweier Wochen aus einer Stadt der mittleren Breiten (erzeugt, aber geformt wie echte Daten): der
            Luftdruck als Linie, der Regen als Balken. Klick eine Ablesung an — oder nimm den Regler —, um zu
            sehen, wie sich der Druck in den vorherigen 12 Stunden änderte und was in den nächsten 24 fiel.
            Die Strichliste zeigt, wie oft auf einen Fall um 3 hPa oder mehr Regen folgte.
          </p>
          <ul>
            <li>Dein Trichter misst 10 cm, und du sammelst 157 mL. Wie viel Regen ist das?</li>
            <li>Finde im Protokoll die beiden stärksten Druckfälle. Folgte jedem Regen?</li>
            <li>Finde eine Ablesung mit steigendem Druck und prüfe, was danach kam.</li>
          </ul>
        </>
      ),
    },
    checklist: [
      { id: "rain-gauge", text: "Bau einen Regenmesser aus einer geraden Flasche mit Millimeterskala und stell ihn auf freies Gelände, den Rand etwa 30 cm hoch." },
      { id: "barometer", text: "Bau ein Glasbarometer mit Trinkhalmzeiger und markierter Karte, bewahre es drinnen fern von Wärme auf und eiche es an mindestens drei Tagen am amtlichen Luftdruck." },
      { id: "wind-vane", text: "Bau eine frei schwingende Windfahne, markiere Nord, Ost, Süd und West mit einem Kompass auf dem Sockel und stell sie im Freien auf, ohne irgendwo gefährlich zu klettern." },
      { id: "thermometer", text: "Häng ein Thermometer in ständigen Schatten, mindestens einen Meter von Wänden entfernt, etwa in Kopfhöhe." },
      { id: "log-14-days", text: "Protokolliere vierzehn Tage lang zweimal täglich zu festen Zeiten Temperatur, Luftdruck und Tendenz, Windrichtung und Beaufort-Stärke, Wolkenart und Bedeckung sowie Regen." },
      { id: "clouds-named", text: "Benenne bei jeder Ablesung die Wolkengattung mithilfe des Wolkenatlas und fotografiere oder zeichne mindestens fünf verschiedene Gattungen." },
      { id: "safety", text: "Lass jede Ablesung während eines Gewitters aus, warte 30 Minuten nach dem letzten Donner und schau nie in die Sonne." },
      { id: "pressure-before-weather", text: "Markiere jeden Druckfall um 3 hPa oder mehr in deinem Protokoll, notiere, was das Wetter am folgenden Tag tat, und schreib einen Absatz darüber, was dir der Luftdruck im Voraus verriet — und wann nicht." },
    ],
  },
};

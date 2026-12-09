import type { LessonContentDe } from "../localize";

export const unit1De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  humidity: {
    Theory: () => (
      <>
        <h2>Unsichtbares Wasser</h2>
        <p>
          Wasserdampf ist ein Gas wie jedes andere in der Luft: einzelne umherfliegende Moleküle,
          vollkommen unsichtbar. Was du über einem Wasserkocher aufsteigen oder als Wolke am Himmel
          hängen siehst, ist gar kein Dampf, sondern winzige <em>flüssige Tröpfchen</em>, die bereits
          daraus kondensiert sind. Ein Zimmer an einem trockenen Wintertag und ein Dschungel an einem
          schwülen Nachmittag sehen gleich klar aus; der Unterschied liegt darin, wie viele
          Wassermoleküle beigemischt sind.
        </p>
        <p>
          Das einfachste Maß ist die <strong>absolute Feuchte</strong>: Gramm Wasserdampf in einem
          Kubikmeter Luft. Nützlicher für die Physik ist der <strong>Dampfdruck</strong> <em>e</em>: der
          Anteil am Luftdruck, den die Wassermoleküle beisteuern, einige wenige bis einige Dutzend
          Hektopascal von den tausend.
        </p>

        <h2>Sättigung: wie viel Luft aufnehmen kann</h2>
        <p>
          Von jeder Wasseroberfläche entweichen ständig Moleküle, und andere landen wieder darauf. Landen
          genauso viele, wie entweichen, ist die Luft <strong>gesättigt</strong>. Der Dampfdruck, bei dem
          dieses Gleichgewicht erreicht ist, der <strong>Sättigungsdampfdruck</strong> eₛ, hängt nur von
          einer Größe ab: der Temperatur. Wärmere Wassermoleküle entkommen leichter, darum kann warme
          Luft weit mehr Dampf tragen als kalte — und der Anstieg ist steil:
        </p>
        <table>
          <thead>
            <tr>
              <th>Temperatur</th>
              <th>Sättigungsdampfdruck eₛ</th>
              <th>Wasser in 1 m³ gesättigter Luft</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>−10 °C</td><td>2,9 hPa</td><td>2,1 g</td></tr>
            <tr><td>0 °C</td><td>6,1 hPa</td><td>4,8 g</td></tr>
            <tr><td>10 °C</td><td>12,3 hPa</td><td>9,4 g</td></tr>
            <tr><td>20 °C</td><td>23,4 hPa</td><td>17,3 g</td></tr>
            <tr><td>30 °C</td><td>42,4 hPa</td><td>30,4 g</td></tr>
          </tbody>
        </table>
        <p>
          Grob gesagt <strong>verdoppelt sich die Sättigung alle 10–11 °C</strong> Erwärmung. (Genau
          genommen ist &bdquo;Luft nimmt Wasser auf&ldquo; eine Redensart: Der Dampf verhielte sich ohne
          Luft genauso. Aber die Temperatur gibt die Luft vor, also schadet die Redewendung nicht.)
        </p>

        <h2>Relative Feuchte</h2>
        <p>
          Die Zahl in deiner Wetter-App ist die <strong>relative Feuchte</strong>: wie viel Dampf die
          Luft enthält, verglichen mit dem Höchstmaß, das sie bei ihrer jetzigen Temperatur enthalten
          könnte.
        </p>
        <div className="formula">
          RH = e ÷ eₛ(T) × 100 %
          <span className="note">100 % heißt gesättigt: Jede weitere Abkühlung lässt Wasser kondensieren</span>
        </div>
        <p>
          Der Haken: Die relative Feuchte ändert sich, auch wenn kein einziges Wassermolekül hinzukommt
          oder verschwindet. Erwärme die Luft, und eₛ steigt, also fällt die relative Feuchte; kühl sie ab,
          und sie steigt. Außenluft mit 0 °C und 80 %, hereingeholt und auf 21 °C erwärmt, fällt auf etwa
          20 % — darum fühlen sich geheizte Räume im Winter so trocken an. Und in einer klaren Nacht
          klettert die relative Feuchte beim Abkühlen bis zum Morgen auf 100 %, ohne dass Wasser
          hinzukommt.
        </p>

        <h2>Der Taupunkt</h2>
        <p>
          Weil die relative Feuchte von der Temperatur abhängt, bevorzugen Meteorologen eine Zahl, die das
          nicht tut: den <strong>Taupunkt</strong> Td. Das ist die Temperatur, auf die du die Luft abkühlen
          müsstest, ohne Wasser hinzuzufügen oder zu entziehen, damit sie gesättigt ist. Kühl irgendeine
          Fläche unter den Taupunkt ab, und Wasser schlägt sich darauf nieder.
        </p>
        <ul>
          <li>Eine kalte Flasche aus dem Kühlschrank beschlägt, weil ihre Oberfläche unter dem Taupunkt der Raumluft liegt.</li>
          <li>Deine Brille beschlägt aus demselben Grund, wenn du aus der Kälte hereinkommst.</li>
          <li>Gras sammelt in klaren Nächten Tau, sobald es unter Td abgekühlt ist; liegt Td unter 0 °C, bekommt es stattdessen Reif.</li>
        </ul>
        <p>
          Der Taupunkt misst direkt, wie viel Wasser in der Luft ist, und damit auch, wie schwül es sich
          anfühlt. In Mitteleuropa gilt ein Taupunkt über etwa 16 °C als schwül, über 20 °C als drückend;
          ein Wüstennachmittag mit 35 °C und einem Taupunkt von 5 °C fühlt sich trotz Hitze trocken an.
        </p>
        <p>
          Der Abstand zwischen Temperatur und Taupunkt, die <strong>Taupunktdifferenz</strong> (der
          &bdquo;Spread&ldquo;), sagt dir, wie nah die Luft an der Sättigung ist. Eine nützliche Faustregel,
          solange die relative Feuchte über etwa 50 % liegt:
        </p>
        <div className="formula">
          T − Td ≈ (100 − RH) ÷ 5
          <span className="note">je 5 % relative Feuchte unter 100 % liegt der Taupunkt etwa 1 °C unter der Temperatur</span>
        </div>
        <p>
          Eine kleine Taupunktdifferenz am Abend, schwacher Wind und klarer Himmel sind das Rezept für
          Nebel am Morgen: Die Nacht muss die Luft nur um diese paar Grad abkühlen.
        </p>

        <div className="callout note">
          <span className="co-title">Feuchte messen</span>
          <p>
            Das klassische Instrument ist das <strong>Psychrometer</strong>: zwei Thermometer, eines mit
            einem feuchten Tuch um die Kugel. Die Verdunstung kühlt das feuchte, und je trockener die Luft,
            desto stärker; Tabellen machen aus dem Unterschied relative Feuchte und Taupunkt.
            Haarhygrometer nutzen ein menschliches Haar, das sich in feuchter Luft verlängert. Moderne
            Stationen verwenden einen kapazitiven Sensor, dessen elektrische Eigenschaften sich ändern,
            wenn ein dünner Polymerfilm Wasser aufnimmt.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Eine Luftprobe",
      intro: (
        <>
          <p>
            Das Diagramm zeigt eine Luftprobe mit ihrer Temperatur (nach rechts) und ihrem Dampfdruck
            (nach oben). Die Kurve ist die Sättigung: Kein Punkt kann darüber liegen. Zieh die Probe oder
            nimm die Schieberegler, um sie zu erwärmen oder abzukühlen und Wasser hinzuzufügen oder zu
            entziehen. Der gestrichelte Pfeil läuft waagerecht von der Probe zur Kurve: Wo er auftrifft,
            liegt der Taupunkt. Das Glas rechts beschlägt, wenn die Probe gesättigt ist. Die
            Sättigungswerte stammen aus der Magnus-Formel, der Standardnäherung in Wetterstationen.
          </p>
          <ul>
            <li>Beginne bei 20 °C und 50 %. Kühl die Probe ab, ohne ihr Wasser zu ändern. Bei welcher Temperatur beschlägt das Glas?</li>
            <li>Erwärme sie nun auf 30 °C. Hat sich der Taupunkt geändert? Und die relative Feuchte?</li>
            <li>Vergleiche 0 °C bei 100 % mit 30 °C bei 30 %. Was enthält mehr Wasser?</li>
            <li>Prüfe die Faustregel: Beträgt die Taupunktdifferenz bei 80 % etwa 4 °C?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt:
          "Bei 20 °C beträgt der Sättigungsdampfdruck 23,4 hPa. Der tatsächliche Dampfdruck der Luft ist 11,7 hPa. Wie hoch ist die relative Feuchte in Prozent?",
        answer: 50,
        unit: "%",
        tolerancePct: 1,
        hint: "RH = e ÷ eₛ × 100 %.",
        explain: "11,7 ÷ 23,4 = 0,50, also RH = 50 %. Kühlst du diese Luft auf etwa 9 °C ab, wo eₛ 11,7 hPa beträgt, ist sie gesättigt: Das ist ihr Taupunkt.",
      },
      {
        prompt:
          "Luft von 25 °C hat einen Taupunkt von 15 °C. Der Sättigungsdampfdruck beträgt 17,0 hPa bei 15 °C und 31,7 hPa bei 25 °C. Wie hoch ist ihre relative Feuchte in Prozent?",
        answer: 53.6,
        unit: "%",
        tolerancePct: 2,
        hint: "Der Taupunkt verrät den tatsächlichen Dampfdruck: e = eₛ(Td).",
        explain: "e = eₛ(15 °C) = 17,0 hPa, also RH = 17,0 ÷ 31,7 × 100 % ≈ 53,6 %. Die Faustregel (100 − 5 × 10 = 50 %) kommt nah heran.",
      },
      {
        prompt:
          "Ein Schlafzimmer enthält 40 m³ Luft mit 20 °C und 60 % relativer Feuchte. Gesättigte Luft enthält bei 20 °C 17,3 g Wasserdampf pro m³. Wie viele Gramm Dampf sind im Zimmer?",
        answer: 415,
        unit: "g",
        tolerancePct: 2,
        hint: "Absolute Feuchte = relative Feuchte × Sättigungsmenge; dann mal das Volumen.",
        explain: "0,60 × 17,3 g/m³ = 10,4 g/m³, und 10,4 × 40 m³ ≈ 415 g — ein gutes Glas Wasser, ganz unsichtbar.",
      },
    ],
    quiz: [
      {
        q: "Die weiße Fahne über einem kochenden Wasserkocher ist…",
        choices: [
          "Wasserdampf",
          "winzige Tröpfchen flüssigen Wassers, die aus dem Dampf kondensiert sind",
          "Luft, die bis zum Glühen erhitzt wurde",
          "Dampf, vermischt mit Rauch",
        ],
        answer: 1,
        explain:
          "Wasserdampf ist unsichtbar. Die Fahne ist Dampf, der in kühlerer Luft zu Tröpfchen kondensiert — eine kleine Wolke.",
      },
      {
        q: "Außenluft mit 0 °C und 80 % relativer Feuchte wird drinnen auf 21 °C erwärmt, ohne dass Wasser hinzukommt. Was passiert mit der relativen Feuchte?",
        choices: [
          "Sie bleibt bei 80 %",
          "Sie steigt über 100 %, und Wasser kondensiert",
          "Sie fällt stark, auf etwa 20 %",
          "Sie steigt leicht",
        ],
        answer: 2,
        explain:
          "Die Erwärmung hebt den Sättigungsdampfdruck hier etwa auf das Vierfache, während der tatsächliche Dampf gleich bleibt. Die relative Feuchte fällt auf etwa ein Viertel.",
      },
      {
        q: "Was ist der Taupunkt?",
        choices: [
          "Die Temperatur, auf die Luft bei gleichbleibender Feuchte abkühlen muss, um gesättigt zu sein",
          "Die tiefste Temperatur der Nacht",
          "Die Temperatur, bei der Tau verdunstet",
          "Die relative Feuchte, bei der sich Nebel bildet",
        ],
        answer: 0,
        explain:
          "Kühl Luft auf ihren Taupunkt ab, und sie ist gesättigt; kühl eine Fläche darunter ab, und dort kondensiert Wasser. Anders als die relative Feuchte ändert sich der Taupunkt nicht, wenn die Luft nur wärmer oder kälter wird.",
      },
      {
        q: "An welchem Abend ist Nebel am Morgen am wahrscheinlichsten?",
        choices: [
          "Temperatur 18 °C, Taupunkt 4 °C, windig",
          "Temperatur 10 °C, Taupunkt 8 °C, klarer Himmel und windstill",
          "Temperatur 25 °C, Taupunkt 10 °C, bewölkt",
          "Temperatur 5 °C, Taupunkt −5 °C, klar und windstill",
        ],
        answer: 1,
        explain:
          "Eine Taupunktdifferenz von nur 2 °C, dazu klarer Himmel für starke Abkühlung und ruhige Luft, die die abgekühlte Schicht nicht durchmischt — das klassische Rezept für Strahlungsnebel.",
      },
      {
        q: "Eine Stadt hat 30 °C und einen Taupunkt von 22 °C, ein Wüstenort 38 °C und einen Taupunkt von 2 °C. Welche Luft enthält mehr Wasserdampf?",
        choices: [
          "Der Wüstenort, weil er heißer ist",
          "Beide gleich viel",
          "Das lässt sich ohne die relative Feuchte nicht sagen",
          "Die Stadt, weil ihr Taupunkt viel höher liegt",
        ],
        answer: 3,
        explain:
          "Der Taupunkt misst den Wassergehalt direkt. Ein Taupunkt von 22 °C bedeutet weit mehr Dampf als einer von 2 °C, egal wie warm die Luft ist.",
      },
    ],
  },

  /* ================================================================ */
  clouds: {
    Theory: () => (
      <>
        <h2>Wolken brauchen aufsteigende Luft</h2>
        <p>
          Fast jede Wolke, die du je sehen wirst, entstand in Luft, die <strong>aufstieg</strong>. Die
          Atmosphäre hat vier Hauptwege, Luft anzuheben:
        </p>
        <ul>
          <li><strong>Konvektion</strong>: sonnenerwärmte Bodenflecken schicken Thermikblasen hinauf — die Schönwetter-Cumuli eines Sommernachmittags.</li>
          <li><strong>Orografische Hebung</strong>: Wind, der einen Hang oder ein Gebirge hinaufgezwungen wird — die Kappe auf einem Gipfel, der Regen an den Luvhängen.</li>
          <li><strong>Hebung an Fronten</strong>: Warmluft, die an einer Front über Kaltluft aufgleitet oder von ihr angehoben wird (Einheit 3).</li>
          <li><strong>Konvergenz</strong>: Am Boden zusammenströmende Luft kann nur nach oben ausweichen, wie im Zentrum eines Tiefs.</li>
        </ul>

        <h2>Aufsteigende Luft kühlt ab — ohne Wärme zu verlieren</h2>
        <p>
          Hebe ein Luftpaket an, und der Druck um es herum fällt (Lektion 0.1), also dehnt es sich aus.
          Ausdehnen heißt, die umgebende Luft beiseitezuschieben, und diese Arbeit bezahlt das Paket aus
          seiner eigenen inneren Energie: Es kühlt ab, obwohl keine Wärme aus ihm herausgeflossen ist. Eine
          solche Änderung ohne Wärmeaustausch heißt <strong>adiabatisch</strong>. Pump einen
          Fahrradreifen auf, und du spürst das Umgekehrte: Verdichtete Luft wird warm. Für ungesättigte
          Luft legt die Physik die Rate fest:
        </p>
        <div className="formula">
          Γd = g ÷ cₚ ≈ 9,8 °C pro km
          <span className="note">der trockenadiabatische Temperaturgradient: etwa 1 °C pro 100 m Aufstieg, und dieselbe Erwärmung beim Absinken</span>
        </div>
        <p>
          Auch der Taupunkt des Pakets fällt beim Aufsteigen, aber viel langsamer, etwa 1,8 °C pro
          Kilometer, weil das sich ausdehnende Paket seinen Dampf auf ein größeres Volumen verteilt.
          Temperatur und Taupunkt nähern sich also um etwa 8 °C pro Kilometer. Wo sie sich treffen, ist
          das Paket gesättigt, und eine Wolke beginnt. Diese Höhe ist das <strong>Hebungskondensationsniveau</strong>,
          und darum haben Cumuli flache Unterseiten: Jede Thermikblase vom selben Feld erreicht die
          Sättigung in derselben Höhe.
        </p>
        <div className="formula">
          Wolkenbasis ≈ 125 m × (T − Td)
          <span className="note">T und Td am Boden gemessen; passt am besten für Cumulus an einem sonnigen Tag</span>
        </div>
        <p>
          Eine Taupunktdifferenz von 8 °C legt die Basis auf etwa 1000 m; ein schwüler Tag mit 3 °C
          Differenz gibt zerfranste Wolken unter 400 m. An einem trockenen Frühlingstag mit 16 °C Differenz
          müssen Thermikblasen 2 km steigen, bevor sie sichtbar werden — Segelflieger lieben solche Tage.
        </p>

        <h2>In der Wolke: die feuchtadiabatische Rate</h2>
        <p>
          Ist das Paket gesättigt, lässt weiteres Anheben Dampf kondensieren. Kondensation setzt die
          latente Wärme frei, die die Verdunstung aufgenommen hat (Lektion 0.2), und diese Wärme gleicht
          die Abkühlung durch Ausdehnung teilweise aus. Ein wolkiges Paket kühlt deshalb langsamer ab, mit
          dem <strong>feuchtadiabatischen Temperaturgradienten</strong> Γs: etwa 4–5 °C pro km in warmer,
          feuchter Tropenluft und 6–7 °C pro km in kälterer Luft, in der weniger Dampf zum Kondensieren da
          ist. Diese zusätzliche Wärme ist der Treibstoff jedes Gewitters (Einheit 4).
        </p>

        <h2>Tröpfchen brauchen einen Keim</h2>
        <p>
          Reiner Wasserdampf müsste um mehrere hundert Prozent übersättigt sein, bevor sich von selbst
          Tröpfchen bilden. So sauber ist echte Luft nie: Sie trägt Milliarden winziger Teilchen pro
          Kubikmeter — Meersalz, Staub, Ruß, Sulfat aus Vulkanen und Schornsteinen —, und manche davon
          ziehen Wasser an. Diese <strong>Kondensationskerne</strong>, meist deutlich unter einem
          Mikrometer groß, lassen Tröpfchen schon knapp über 100 % entstehen. Ein typisches Wolkentröpfchen
          misst 10–20 µm, ein Fünftel einer Haarbreite, und ein Kubikmeter Wolke enthält einige hundert
          Millionen davon, aber nur etwa ein halbes Gramm Wasser.
        </p>

        <h2>Wolken benennen</h2>
        <p>
          1803 gab ein englischer Apotheker, Luke Howard, den Wolken lateinische Namen, die bis heute
          gelten. <em>Cumulus</em> heißt Haufen, <em>Stratus</em> Schicht, <em>Cirrus</em> Haarlocke und
          <em> Nimbus</em> Regen. Kombiniert mit der Höhe, in der eine Wolke entsteht, ergeben sie die zehn
          <strong> Gattungen</strong> des internationalen Wolkenatlas:
        </p>
        <table>
          <thead>
            <tr>
              <th>Stockwerk (mittlere Breiten)</th>
              <th>Gattungen</th>
              <th>Bestehen aus</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Hoch, etwa 5–13 km</td><td>Cirrus, Cirrocumulus, Cirrostratus</td><td>Eiskristallen</td></tr>
            <tr><td>Mittel, etwa 2–7 km</td><td>Altocumulus, Altostratus (und Nimbostratus, der bis ins untere Stockwerk reicht)</td><td>Tröpfchen, oft mit Eis gemischt</td></tr>
            <tr><td>Tief, unter etwa 2 km</td><td>Stratocumulus, Stratus</td><td>Tröpfchen</td></tr>
            <tr><td>Durch mehrere Stockwerke wachsend</td><td>Cumulus, Cumulonimbus</td><td>unten Tröpfchen, oben Eis</td></tr>
          </tbody>
        </table>
        <p>
          Ein praktischer Test für die klumpigen Schichten: Streck die Hand aus. Jedes Element von
          Cirrocumulus ist kleiner als die Kuppe deines kleinen Fingers, Altocumulus etwa so groß wie dein
          Daumen und Stratocumulus größer als deine Faust. Der <strong>Wolkenatlas</strong> dieses Kurses
          hat für jede Gattung und einige auffällige Formen eine Eselsbrücke.
        </p>
      </>
    ),
    lab: {
      title: "Ein Luftpaket anheben",
      intro: (
        <>
          <p>
            Ein Luftpaket verlässt den Boden mit der Temperatur und dem Taupunkt, die du einstellst. Zieh es
            nach oben (oder nimm den Höhenregler). Das Diagramm rechts verfolgt beim Aufsteigen seine
            Temperatur (rot) und seinen Taupunkt (blau): Die rote Linie fällt mit der trockenen Rate von
            9,8 °C/km, die blaue mit 1,8 °C/km, bis sie sich treffen und eine Wolke entsteht. Darüber kühlt
            das Paket mit der feuchtadiabatischen Rate ab, hier aus der Physik berechnet: etwa 4–7 °C/km.
            Die Vorhersage der 125-m-Regel ist eingezeichnet, damit du sie prüfen kannst. Echte Pakete
            mischen sich mit ihrer Umgebung, daher streuen echte Wolkenbasen um etwa hundert Meter.
          </p>
          <ul>
            <li>Stell 22 °C und einen Taupunkt von 14 °C ein. Sag die Basis voraus und hebe dann das Paket an.</li>
            <li>Mach es schwüler (Taupunkt erhöhen). Sinkt die Basis?</li>
            <li>Hebe das Paket 1 km über die Basis. Um wie viel ist es kälter, als es ohne Wolke wäre?</li>
            <li>Wechsle zum Berg: Wo am Hang beginnt die Kappenwolke?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt:
          "Am Boden beträgt die Temperatur 22 °C und der Taupunkt 14 °C. In welcher Höhe bilden sich mit 125 m pro Grad Taupunktdifferenz die Cumulusbasen, in Metern?",
        answer: 1000,
        unit: "m",
        tolerancePct: 2,
        hint: "Differenz = T − Td; mal 125 m.",
        explain: "Differenz = 22 − 14 = 8 °C, und 8 × 125 m = 1000 m. Den ersten Kilometer steigen die Thermikblasen unsichtbar.",
      },
      {
        prompt:
          "Eine trockene Thermikblase verlässt den Boden mit 20 °C. Welche Temperatur in °C hat sie in 1500 m Höhe, wenn sie trockenadiabatisch um 9,8 °C pro km abkühlt?",
        answer: 5.3,
        unit: "°C",
        tolerancePct: 3,
        hint: "1500 m sind 1,5 km; mal 9,8 °C pro km, dann abziehen.",
        explain: "1,5 × 9,8 = 14,7 °C Abkühlung, also 20 − 14,7 = 5,3 °C.",
      },
      {
        prompt:
          "An einem Nachmittag mit 24 °C am Boden liegen die Cumulusbasen in 1200 m Höhe. Schätze den Taupunkt am Boden in °C.",
        answer: 14.4,
        unit: "°C",
        tolerancePct: 3,
        hint: "Dreh die Regel um: Differenz = Basis ÷ 125 m.",
        explain: "1200 ÷ 125 = 9,6 °C Taupunktdifferenz, also Td ≈ 24 − 9,6 = 14,4 °C.",
      },
    ],
    quiz: [
      {
        q: "Warum kühlt aufsteigende Luft ab?",
        choices: [
          "Sie entfernt sich vom warmen Boden",
          "Sie trifft weiter oben auf kalte Luft und gibt Wärme an sie ab",
          "Die Wärme der Sonne reicht nicht so hoch",
          "Sie dehnt sich im geringeren Druck aus und leistet Arbeit an der Umgebung, was innere Energie verbraucht",
        ],
        answer: 3,
        explain:
          "Die Abkühlung ist adiabatisch: Keine Wärme verlässt das Paket. Die Ausdehnung gegen fallenden Druck kostet Energie, und die Temperatur des Pakets bezahlt.",
      },
      {
        q: "Warum haben Schönwetter-Cumuli flache Unterseiten in gleicher Höhe?",
        choices: [
          "Jede Thermikblase erreicht ihren Taupunkt in derselben Höhe, dem Hebungskondensationsniveau",
          "Eine Warmluftschicht hält sie vom Absinken ab",
          "Der Wind drückt ihre Unterseiten platt",
          "Die Schwerkraft zieht die Tröpfchen auf eine feste Höhe",
        ],
        answer: 0,
        explain:
          "Thermikblasen vom selben Boden starten mit ähnlicher Temperatur und ähnlichem Taupunkt, also werden sie alle in etwa derselben Höhe gesättigt. Darunter ist die aufsteigende Luft unsichtbar.",
      },
      {
        q: "In einer Wolke kühlt aufsteigende Luft langsamer ab als trockene Luft. Warum?",
        choices: [
          "Wolken halten den Wind ab",
          "Kondensierender Dampf setzt latente Wärme frei, die die Ausdehnungsabkühlung teilweise ausgleicht",
          "Wassertröpfchen werfen Sonnenlicht ins Paket zurück",
          "Die Luft in Wolken ist dichter",
        ],
        answer: 1,
        explain:
          "Jedes kondensierende Gramm gibt die Wärme zurück, die es beim Verdunsten aufgenommen hat. Die feuchtadiabatische Rate liegt bei etwa 4–7 °C pro km statt 9,8.",
      },
      {
        q: "Welche Wolkengattung ist eine hohe Wolke aus Eiskristallen?",
        choices: ["Stratocumulus", "Altostratus", "Cirrostratus", "Nimbostratus"],
        answer: 2,
        explain:
          "Die Vorsilbe „Cirro-“ kennzeichnet die hohen Wolken — Cirrus, Cirrocumulus und Cirrostratus —, die in mittleren Breiten über etwa 5 km entstehen und aus Eis bestehen.",
      },
      {
        q: "Bei ausgestrecktem Arm ist jeder Ballen einer Wolkenschicht größer als deine Faust. Was ist es am wahrscheinlichsten?",
        choices: ["Cirrocumulus", "Altocumulus", "Cirrus", "Stratocumulus"],
        answer: 3,
        explain:
          "Tiefe Schichten wirken grob, weil sie nah sind: Stratocumulus-Ballen sind größer als eine Faust. Altocumulus ist etwa daumengroß, Cirrocumulus kleiner als eine Fingerkuppe.",
      },
    ],
  },

  /* ================================================================ */
  precipitation: {
    Theory: () => (
      <>
        <h2>Zu klein zum Fallen</h2>
        <p>
          Ein Wolkentröpfchen von 10 µm Durchmesser fällt in ruhiger Luft etwa einen Zentimeter pro
          Sekunde; der schwächste Aufwind hält es oben, und wenn es doch unter die Wolke gerät, verdunstet
          es binnen Metern. Ein Regentropfen misst etwa 2 mm und fällt mit etwa 6,5 m/s. Da das Volumen mit
          der dritten Potenz des Durchmessers wächst, enthält ein solcher Regentropfen das Wasser von
        </p>
        <div className="formula">
          (2 mm ÷ 0,01 mm)³ ≈ 8.000.000 Wolkentröpfchen
          <span className="note">Regen machen heißt, Millionen Tröpfchen zu einem zu vereinen</span>
        </div>
        <p>Wolken haben dafür zwei Wege.</p>

        <h2>Weg eins: Kollision und Koaleszenz</h2>
        <p>
          Tröpfchen sind nie alle gleich groß. Die größeren fallen etwas schneller, holen kleinere ein,
          stoßen zusammen und verschmelzen. Jede Verschmelzung macht den Tropfen größer und schneller,
          sodass er mehr einsammelt, und der Vorgang schaukelt sich auf. In warmen, mächtigen Wolken mit
          vielen großen Tröpfchen — über tropischen Ozeanen oder in salziger Küstenluft — erzeugt dieser
          <strong> Warmregenprozess</strong> binnen einer halben Stunde Regen. In flachem Stratus reicht
          es nur zu Niesel.
        </p>

        <h2>Weg zwei: Eis bestiehlt Wasser</h2>
        <p>
          Außerhalb der Tropen beginnt der meiste Regen als Schnee. Wolkentröpfchen gefrieren nicht bei
          0 °C: Winzige, reine Tröpfchen bleiben flüssig, <strong>unterkühlt</strong>, bis hinab zu −40 °C,
          sofern kein Eiskeim (ein seltenes Teilchen aus Mineralstaub oder sogar Bakterien) sie auslöst.
          Die oberen Teile der meisten Wolken sind also ein Gemisch aus wenigen Eiskristallen zwischen
          vielen unterkühlten Tröpfchen.
        </p>
        <p>
          Dieses Gemisch ist instabil. Luft, die bezüglich flüssigen Wassers gerade gesättigt ist, ist
          bezüglich Eis <em>übersättigt</em>, weil Moleküle Eis schwerer verlassen als Flüssigkeit. Dampf
          lagert sich deshalb an den Eiskristallen ab, während die Tröpfchen ringsum verdunsten, um ihn zu
          ersetzen. Die Kristalle wachsen rasch auf Kosten der Tröpfchen, werden schwer genug zum Fallen
          und verhaken sich zu Schneeflocken. Das ist der <strong>Bergeron-Findeisen-Prozess</strong>,
          benannt nach dem schwedischen Meteorologen Tor Bergeron, der ihn in den 1930er-Jahren
          beschrieb, und dem deutschen Physiker Walter Findeisen, der ihn ausbaute.
        </p>

        <h2>Die Schichten darunter entscheiden</h2>
        <p>
          Was am Boden ankommt, hängt von den Temperaturen ab, durch die der fallende Schnee kommt. Vier
          Profile decken die meisten Wintertage ab:
        </p>
        <table>
          <thead>
            <tr>
              <th>Temperaturprofil unter der Wolke</th>
              <th>Was passiert</th>
              <th>Kommt an als</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>durchgehend unter 0 °C</td><td>der Schnee bleibt gefroren</td><td><strong>Schnee</strong></td></tr>
            <tr><td>eine warme Schicht bis zum Boden</td><td>der Schnee schmilzt beim Fallen</td><td><strong>Regen</strong> (oder Schneeregen, wenn die warme Schicht flach ist)</td></tr>
            <tr><td>eine warme Schicht in der Höhe, darunter eine mächtige Frostschicht</td><td>der Schnee schmilzt, dann gefrieren die Tropfen wieder</td><td><strong>Eiskörner</strong> (amerikanisch &bdquo;sleet&ldquo;)</td></tr>
            <tr><td>eine warme Schicht in der Höhe, darunter eine flache Frostschicht am Boden</td><td>die Tropfen haben keine Zeit zum Gefrieren und bleiben unterkühlt</td><td><strong>gefrierender Regen</strong>: er gefriert beim Aufprall zu Glatteis</td></tr>
          </tbody>
        </table>
        <p>
          Schnee kann den Boden auch erreichen, wenn die Luft dort ein, zwei Grad über null hat, besonders
          in trockener Luft: Schmelzen und Verdunsten entziehen der Luft um die Flocken Wärme und kühlen
          sie. Gefrierender Regen ist der gefährlichste der vier und überzieht Straßen binnen Minuten mit
          klarem Eis — im Deutschen <em>Blitzeis</em> genannt.
        </p>

        <h2>Hagel: im Aufwind gebaut</h2>
        <p>
          Hagel braucht einen Cumulonimbus mit starkem Aufwind. Kleine Eisteilchen — gefrorene Tropfen oder
          weicher <strong>Graupel</strong> — werden durch eine Zone voller unterkühlter Tröpfchen
          hinaufgetragen, die beim Kontakt an ihnen festfrieren. Ein Korn wächst, solange der Aufwind es
          tragen kann; es fällt, wenn es zu schwer wird. Schneidet man eines auf, sieht man oft Schichten
          wie bei einer Zwiebel, klar und milchig, von Runden durch nassere und trockenere Teile der Wolke.
          Ein Hagelkorn von 2 cm fällt mit etwa 20 m/s, also muss der Aufwind mindestens so schnell gewesen
          sein; der Rekordstein aus South Dakota von 2010 maß 20 cm.
        </p>

        <h2>Messen</h2>
        <p>
          Regen misst man als die Wasserhöhe, die er auf ebenem Boden hinterließe, wenn nichts abflösse
          oder versickerte. Praktischerweise gilt:
        </p>
        <div className="formula">
          1 mm Regen = 1 Liter Wasser pro m²
          <span className="note">Intensität: leicht unter 2,5 mm/h, mäßig 2,5–10 mm/h, stark über 10 mm/h</span>
        </div>
        <p>
          Schnee misst man an seiner Höhe am Boden und, für das enthaltene Wasser, geschmolzen: Zehn
          Zentimeter Neuschnee enthalten meist 5–15 mm Wasser, je nachdem, wie locker er ist. Deutschland
          bekommt im Mittel etwa 800 mm Niederschlag im Jahr; ein Sommergewitter kann 50 mm in einer
          Stunde bringen.
        </p>
      </>
    ),
    lab: {
      title: "Was kommt am Boden an?",
      intro: (
        <>
          <p>
            Schnee fällt aus einer Wolkenbasis in 3 km Höhe. Zieh die Punkte im Temperaturprofil nach links
            oder rechts (oder wähle eine Vorlage), um die Temperatur in jeder Höhe festzulegen, und sieh zu,
            wie sich die fallenden Teilchen verändern. Das Modell verfolgt, wie stark jede Flocke in
            Schichten über 0 °C schmilzt und wie viel Wiedergefrieren die Schichten unter 0 °C leisten
            können; die Schwellen sind aus echten Vorhersageregeln vereinfacht, die zusätzlich Feuchte und
            Druck berücksichtigen.
          </p>
          <ul>
            <li>Beginne mit der Vorlage Schnee. Erwärme nur die untersten 500 m auf +3 °C. Was landet?</li>
            <li>Bau eine warme Nase von +3 °C in 1,5 km mit Kaltluft darunter. Wie mächtig muss die kalte Schicht sein, damit Eiskörner statt gefrierenden Regens fallen?</li>
            <li>Finde die wärmste Bodentemperatur, bei der Schnee den Boden noch erreicht.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum fallen Wolkentröpfchen nicht als Regen?",
        choices: [
          "Sie sind leichter als Luft",
          "Sie fallen nur etwa einen Zentimeter pro Sekunde, also halten Aufwinde sie oben, und sie verdunsten, wenn sie die Wolke verlassen",
          "Elektrische Ladungen halten sie fest",
          "Sie sind gefroren",
        ],
        answer: 1,
        explain:
          "Ein 10-µm-Tröpfchen ist so klein, dass der Luftwiderstand sein Gewicht fast aufhebt. Regen braucht Millionen Tröpfchen, vereint zu Tropfen, die groß genug sind, um schnell zu fallen.",
      },
      {
        q: "Warum wachsen beim Bergeron-Findeisen-Prozess die Eiskristalle, während die unterkühlten Tröpfchen ringsum schrumpfen?",
        choices: [
          "Eis ist dichter als Wasser",
          "Die Tröpfchen frieren sofort an den Kristallen fest",
          "Luft, die für flüssiges Wasser gesättigt ist, ist für Eis übersättigt, also lagert sich Dampf am Eis ab, während Tröpfchen verdunsten",
          "Eiskristalle ziehen Tröpfchen elektrisch an",
        ],
        answer: 2,
        explain:
          "Der Sättigungsdampfdruck über Eis ist bei gleicher Temperatur niedriger als über flüssigem Wasser. Der Dampf wandert von den Tröpfchen zu den Kristallen.",
      },
      {
        q: "Schnee fällt durch eine warme Schicht in der Höhe, dann durch eine mächtige Schicht unter 0 °C. Was kommt am Boden an?",
        choices: ["Eiskörner", "Schnee", "Gefrierender Regen", "Hagel"],
        answer: 0,
        explain:
          "Der Schnee schmilzt in der warmen Schicht, und die mächtige Kaltschicht gibt den Tropfen Zeit, zu kleinen, klaren, springenden Körnern wieder zu gefrieren.",
      },
      {
        q: "Was macht gefrierenden Regen so gefährlich?",
        choices: [
          "Die Tropfen sind viel größer als bei normalem Regen",
          "Er kommt immer mit Donner",
          "Er fällt als harte Körner, die Autos beschädigen",
          "Unterkühlte Tropfen gefrieren beim Aufprall und überziehen Straßen und Leitungen mit klarem Eis",
        ],
        answer: 3,
        explain:
          "Die flache Frostschicht am Boden lässt den Tropfen keine Zeit, in der Luft wieder zu gefrieren. Sie landen flüssig und gefrieren sofort auf allem unter 0 °C.",
      },
      {
        q: "Ein Regenmesser sammelt 12 mm in einer Stunde. Wie viel Wasser fiel auf ein Dach von 50 m²?",
        choices: ["6 Liter", "60 Liter", "600 Liter", "12 Liter"],
        answer: 2,
        explain:
          "1 mm sind 1 Liter pro m², also 12 mm auf 50 m² = 12 × 50 = 600 Liter — und 12 mm/h gelten als starker Regen.",
      },
    ],
  },
};

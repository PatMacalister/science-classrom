import type { LessonContentDe } from "../localize";

export const unit5De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "weathering-and-soil": {
    Theory: () => (
      <>
        <h2>Verwitterung und Erosion</h2>
        <p>
          Gesteine, die tief im Untergrund entstanden sind, sind an der Oberfläche fehl am Platz.
          Dort treffen sie auf Wasser, Luft, Eis, Lebewesen und starke Temperaturschwankungen und
          zerfallen langsam. Gestein an Ort und Stelle zu zerlegen, heißt{" "}
          <strong>Verwitterung</strong>; die Bruchstücke fortzutragen — durch Flüsse, Wind, Eis
          oder Schwerkraft —, heißt <strong>Erosion</strong>. Es gibt zwei Arten von Verwitterung,
          die fast immer zusammenwirken.
        </p>

        <h2>Physikalische Verwitterung: zerbrechen, ohne zu verändern</h2>
        <p>Physikalische (mechanische) Verwitterung zerlegt Gestein in kleinere Stücke desselben Materials.</p>
        <ul>
          <li>
            <strong>Frostsprengung</strong> — Wasser sickert in einen Riss und gefriert. Eis nimmt
            etwa 9 % mehr Raum ein als Wasser und stemmt den Riss ein Stück weiter auf. Wiederholt
            sich das jahrelang jede Nacht, zerspringt das Gestein. Am besten wirkt das, wo die
            Temperatur oft um den Gefrierpunkt pendelt: im Gebirge und in kalten, feuchten Klimaten.
            Halden aus kantigem Schutt am Fuß von Felswänden, <em>Schutthalden</em>, sind ihr Werk.
          </li>
          <li>
            <strong>Salzsprengung</strong> — in Wüsten und an Küsten drücken wachsende Salzkristalle
            in den Poren die Körner auseinander.
          </li>
          <li>
            <strong>Druckentlastung</strong> — Granit, der unter Kilometern von Gestein entstand,
            dehnt sich aus, wenn die Erosion die Auflast entfernt, und schält sich in gewölbten
            Platten ab.
          </li>
          <li>
            <strong>Wurzeln und Grabgänge</strong> — Baumwurzeln wachsen in Risse und weiten sie.
          </li>
        </ul>
        <p>
          Ein Gestein zu zerbrechen ändert nicht, woraus es besteht, vergrößert aber seine
          Oberfläche. Ein Würfel, in acht kleinere Würfel zerschnitten, hat doppelt so viel
          Oberfläche — und chemische Verwitterung greift Oberflächen an.
        </p>

        <h2>Chemische Verwitterung: Minerale verändern</h2>
        <p>
          Chemische Verwitterung wandelt Minerale in neue um, die an der Oberfläche stabil sind.
          Wichtigster Akteur ist Regenwasser: Es löst etwas Kohlendioxid aus der Luft und dem
          Boden und wird so zu einer schwachen Säure, der Kohlensäure.
        </p>
        <ul>
          <li>
            <strong>Lösung</strong> — Kohlensäure löst Kalkstein vollständig auf und trägt ihn als
            Calcium- und Hydrogencarbonat-Ionen fort. So entstehen Höhlen, Dolinen und
            Karrenfelder. Weil dabei so wenig zurückbleibt, sind Böden auf Kalkstein oft dünn.
          </li>
          <li>
            <strong>Hydrolyse</strong> — Feldspat, das häufigste Mineral der Kruste, reagiert mit
            saurem Wasser und wird zu Ton. Darum zerfällt Granit zu einem sandigen Gemisch aus
            Quarzkörnern und Ton.
          </li>
          <li>
            <strong>Oxidation</strong> — Eisen in Mineralen wie Olivin, Pyroxen und Biotit
            verbindet sich mit Sauerstoff zu Eisenoxiden: Rost. Sie färben Böden und Gesteine
            gelb, braun und rot.
          </li>
        </ul>
        <div className="formula">
          CaCO₃ + H₂O + CO₂ → Ca²⁺ + 2 HCO₃⁻
          <span className="note">Kalkstein + Wasser + Kohlendioxid → gelöstes Calcium und Hydrogencarbonat</span>
        </div>
        <p>
          Minerale verwittern sehr unterschiedlich schnell. Grob gilt: Die zuerst aus heißem Magma
          kristallisierenden — Olivin, dann Pyroxen — sind an der Oberfläche am wenigsten stabil
          und verwittern am schnellsten, während Quarz, der zuletzt kristallisiert, kaum verwittert.
          Darum bestehen Strände meist aus Quarzsand: Alles andere ist verrottet.
        </p>

        <h2>Das Klima entscheidet</h2>
        <p>
          Chemische Reaktionen laufen bei Wärme schneller und brauchen Wasser. Als grobe Regel
          verdoppelt jede Erwärmung um 10 °C die Geschwindigkeit. Im heißen, feuchten Regenwald
          kann chemische Verwitterung Granit daher Dutzende Meter tief zu Ton zersetzen und rote,
          eisenreiche Böden hinterlassen. In einem kalten, feuchten Gebirge gewinnt die
          Frostsprengung. In der Wüste ist beides langsam: Es gibt zu wenig Wasser.
        </p>

        <h2>Boden</h2>
        <p>
          Boden ist verwittertes Gestein, gemischt mit organischem Material, Wasser und Luft, und
          belebt von Wurzeln, Pilzen, Bakterien und Tieren. Er bildet sich langsam — typischerweise
          ein Zentimeter in einem bis mehreren Jahrhunderten — und entwickelt Schichten, die{" "}
          <strong>Horizonte</strong>:
        </p>
        <table>
          <thead>
            <tr>
              <th>Horizont</th>
              <th>Was er ist</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>O</td><td>Streu und sich zersetzendes Pflanzenmaterial.</td></tr>
            <tr><td>A</td><td>Oberboden: Minerale gemischt mit dunklem Humus; die meisten Wurzeln und Bodenlebewesen.</td></tr>
            <tr><td>E</td><td>In manchen Böden eine helle Schicht, aus der Wasser Ton und Eisen ausgewaschen hat.</td></tr>
            <tr><td>B</td><td>Unterboden: Hier sammeln sich Ton, Eisen und anderes von oben Eingewaschenes.</td></tr>
            <tr><td>C</td><td>Zerbrochenes, teilweise verwittertes Grundgestein.</td></tr>
            <tr><td>R</td><td>Unverwittertes Grundgestein.</td></tr>
          </tbody>
        </table>
        <p>
          Fünf Faktoren prägen einen Boden: <em>Klima</em>, <em>Organismen</em>, <em>Relief</em>{" "}
          (Hangneigung), <em>Ausgangsgestein</em> und <em>Zeit</em>. In Wüsten versickert Regen,
          spült aber nie ganz durch, sodass sich Calciumcarbonat im B-Horizont als harte weiße
          Knollen oder Lagen sammelt, die <em>Kalkkruste</em> (Caliche). In den Tropen hinterlässt
          starke Auswaschung tiefe rote Böden, reich an Eisen- und Aluminiumoxiden.
        </p>
        <div className="callout note">
          <span className="co-title">Ein planetarer Thermostat</span>
          <p>
            Chemische Verwitterung von Silikatgestein verbraucht Kohlendioxid, das über die Flüsse
            schließlich als Kalkstein auf dem Meeresboden landet. Eine wärmere Welt verwittert
            schneller und entzieht der Luft mehr CO₂, was sie abkühlt. Über Jahrmillionen hat diese
            langsame Rückkopplung geholfen, die Erde bewohnbar zu halten.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Das Klima macht den Boden",
      intro: (
        <>
          <p>
            Stelle Temperatur, Niederschlag und Grundgestein ein. Die Karte rechts zeigt, wo
            chemische Verwitterung und wo Frost gewinnt; das Profil links zeigt grob, was 10.000
            Jahre dieses Klimas hinterlassen würden. (Ein qualitatives Modell: Die Raten sind
            relativ, und echte Böden hängen auch von Hangneigung, Pflanzen und davon ab, wie lange
            das Land stabil war.)
          </p>
          <ul>
            <li>Vergleiche Regenwald und Tundra. Welche Verwitterung überwiegt jeweils, und wie sieht der Boden aus?</li>
            <li>Halte den Niederschlag fest und erhöhe die Temperatur um 10 °C. Wie viel schneller ist die chemische Verwitterung?</li>
            <li>Woher kommt in der heißen Wüste die weiße Kalkkruste? Warum wird sie nicht fortgespült?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was ist der Unterschied zwischen Verwitterung und Erosion?",
        choices: [
          "Verwitterung gibt es nur in Wüsten, Erosion nur in Flüssen",
          "Es gibt keinen: Beides sind Namen für dasselbe",
          "Verwitterung zerlegt Gestein an Ort und Stelle; Erosion trägt die Bruchstücke fort",
          "Verwitterung ist immer chemisch, Erosion immer physikalisch",
        ],
        answer: 2,
        explain: "Die Verwitterung bereitet das Material vor; Flüsse, Eis, Wind und Schwerkraft transportieren es dann.",
      },
      {
        q: "Warum sprengt Frost Gestein?",
        choices: [
          "Wasser dehnt sich beim Gefrieren um etwa 9 % aus und stemmt Risse auf",
          "Eis ist eine starke Säure",
          "Kälte lässt Minerale sich schneller auflösen",
          "Eis klebt Körner zusammen, bis sie brechen",
        ],
        answer: 0,
        explain: "Wiederholtes Gefrieren und Tauen — besonders wo die Temperatur oft um 0 °C pendelt — hebelt das Gestein langsam auseinander.",
      },
      {
        q: "Was geschieht mit Feldspat bei der chemischen Verwitterung?",
        choices: [
          "Er wird zu Quarz",
          "Er schmilzt",
          "Er löst sich vollständig auf und hinterlässt nichts",
          "Er reagiert mit leicht saurem Wasser und wird zu Ton",
        ],
        answer: 3,
        explain: "Hydrolyse verwandelt Feldspat in Tonminerale — darum wird verwitterter Granit zu einem Gemisch aus Quarzsand und Ton.",
      },
      {
        q: "In welchem Klima ist chemische Verwitterung am schnellsten?",
        choices: ["Kalt und trocken", "Heiß und feucht", "Kalt und feucht", "Heiß und trocken"],
        answer: 1,
        explain: "Reaktionen brauchen Wasser und laufen bei Wärme schneller — grob doppelt so schnell je 10 °C.",
      },
      {
        q: "Welcher Bodenhorizont ist der dunkle Oberboden voller Humus und Wurzeln?",
        choices: ["Der C-Horizont", "Der B-Horizont", "Der A-Horizont", "Der R-Horizont"],
        answer: 2,
        explain: "Unter der Streuschicht O mischt der A-Horizont Minerale mit zersetztem organischem Material.",
      },
    ],
  },

  /* ================================================================ */
  rivers: {
    Theory: () => (
      <>
        <h2>Woher Flusswasser kommt</h2>
        <p>
          Regen, der auf Land fällt, versickert, verdunstet oder fließt bergab. Jeder Fluss sammelt
          das Wasser einer Landfläche, seines <strong>Einzugsgebiets</strong>; die Höhen, die ein
          Einzugsgebiet vom nächsten trennen, sind eine <em>Wasserscheide</em>. Viel Flusswasser
          kommt nicht direkt von der Oberfläche: Es sickert zuerst langsam durch den Boden — darum
          fließen die meisten Flüsse auch zwischen zwei Unwettern weiter.
        </p>

        <h2>Abfluss</h2>
        <p>
          Die Wassermenge, die ein Fluss führt, ist sein <strong>Abfluss</strong>: das Volumen, das
          pro Sekunde an einem Punkt vorbeifließt. Er ist gleich der Querschnittsfläche des
          Gerinnes mal der mittleren Fließgeschwindigkeit.
        </p>
        <div className="formula">
          Q = b × t × v
          <span className="note">Q Abfluss (m³/s), b Breite (m), t mittlere Tiefe (m), v mittlere Geschwindigkeit (m/s)</span>
        </div>
        <p>
          Ein kleiner Bach führt vielleicht 1 m³/s, der Rhein an der Mündung etwa 2.300 m³/s, der
          Amazonas rund 200.000 m³/s — ein Fünftel allen Flusswassers, das die Ozeane erreicht. Bei
          Hochwasser kann der Abfluss auf das Hundertfache steigen, und weil Breite, Tiefe und
          Geschwindigkeit gemeinsam zunehmen, kann ein Hochwasser an einem Tag mehr Sediment bewegen
          als normaler Abfluss in einem Jahr.
        </p>

        <h2>Wie Flüsse abtragen</h2>
        <ul>
          <li><strong>Hydraulische Wirkung</strong> — die Kraft des Wassers selbst, die lockeres Material aus Sohle und Ufern reißt.</li>
          <li><strong>Abrasion</strong> — mitgeführter Sand und Kies schleifen die Sohle wie Schmirgelpapier.</li>
          <li><strong>Lösung</strong> — Wasser löst lösliches Gestein wie Kalkstein.</li>
        </ul>
        <p>
          Ein Fluss transportiert seine <strong>Fracht</strong> auf drei Arten: gelöste Ionen,
          feine Teilchen in Schwebe und größere Körner, die über die Sohle rollen und springen.
          Welche Korngrößen sich bewegen, hängt von der Fließgeschwindigkeit ab — das
          Hjulström-Diagramm aus der Lektion über Sedimentgesteine. Wo das Wasser langsamer wird,
          lässt es die Fracht fallen.
        </p>

        <h2>Oberlauf und Unterlauf</h2>
        <p>
          Im Gebirge ist ein Fluss steil und schneidet sich ein; er gräbt ein enges V-Tal. Weiter
          flussabwärts wird das Gefälle sanfter, das Tal breiter, und der Fluss pendelt mehr hin
          und her, als dass er sich eintieft. Nahe dem Meer fließt er über eine breite, flache{" "}
          <strong>Aue</strong> aus seinem eigenen Sediment, und wo er ins Meer oder einen See
          mündet, lagert er seine restliche Fracht als <strong>Delta</strong> ab.
        </p>

        <h2>Mäander</h2>
        <p>
          In einer Aue fließen Flüsse selten gerade. Jede kleine Biegung lenkt das schnellste
          Wasser zur Außenseite der Kurve. Dort trägt es das Ufer zu einem steilen{" "}
          <strong>Prallhang</strong> ab und vertieft das Bett. An der Innenseite ist das Wasser
          langsam und lagert Sand und Kies als flach ansteigenden <strong>Gleithang</strong> ab. So
          wächst die Biegung: Die Außenseite weicht zurück, die Innenseite baut sich vor, und die
          ganze Schlinge wandert langsam über die Aue und flussabwärts.
        </p>
        <p>
          Während die Schlingen wachsen, werden ihre Hälse schmaler. Irgendwann, meist bei
          Hochwasser, bricht der Fluss durch den Hals, nimmt die Abkürzung und verlässt die
          Schlinge. Sediment verschließt die Enden, und die alte Schlinge wird zu einem gebogenen{" "}
          <strong>Altwassersee</strong>, der langsam verlandet. Die <em>Sinuosität</em> eines
          Flusses — Lauflänge geteilt durch die geradlinige Länge seines Tals — liegt bei einem
          geraden Fluss bei etwa 1, bei einem stark mäandrierenden bei 1,5 oder mehr.
        </p>
        <div className="callout note">
          <span className="co-title">Hochwasser baut die Aue</span>
          <p>
            Tritt ein Fluss über die Ufer, wird das sich ausbreitende Wasser sofort langsamer und
            lagert seine gröbste Fracht direkt am Rand des Bettes ab; so entstehen niedrige Wälle,
            die <em>Uferwälle</em>. Feinerer Schlamm setzt sich auf der übrigen Aue ab. Darum gehören
            Auen zum fruchtbarsten Land der Erde — und darum bauen Menschen immer wieder darauf.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Ein Fluss schwingt",
      intro: (
        <>
          <p>
            Eine Karte eines Flusses, der seine Aue durchquert. Das Außenufer jeder Biegung wird
            abgetragen, das Innenufer wächst, also schwellen die Biegungen an und kriechen
            flussabwärts. Achte auf eine Schlinge, die abgeschnürt wird. Ändere den Abfluss und
            vergleiche. (Ein einfaches Modell: Der Fluss bewegt in wenigen Minuten, wofür ein
            echter Jahrhunderte braucht, und die angezeigte Zeit ist nur ein grober Anhaltspunkt.)
          </p>
          <ul>
            <li>In welche Richtung bewegt sich jede Biegung: zum Außenufer oder zum Innenufer?</li>
            <li>Beobachte, wie die Sinuosität steigt und dann fällt. Was passiert in dem Moment, in dem sie fällt?</li>
            <li>Rechne den Abfluss bei Hochwasser aus der Anzeige von Hand nach. Wie viel größer ist er als bei Niedrigwasser?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Ein Fluss ist 20 m breit und im Mittel 2 m tief und fließt mit 1,5 m/s. Wie groß ist sein Abfluss, in m³/s?",
        answer: 60,
        unit: "m³/s",
        hint: "Q = b × t × v.",
        explain: "20 × 2 × 1,5 = 60 m³/s — 60.000 Liter in jeder Sekunde.",
      },
      {
        prompt: "Ein Fluss mit einem Abfluss von 300 m³/s fließt in einem Bett von 50 m Breite und 3 m Tiefe. Wie groß ist seine mittlere Geschwindigkeit, in m/s?",
        answer: 2,
        unit: "m/s",
        hint: "Stelle Q = b × t × v nach v = Q ÷ (b × t) um.",
        explain: "300 ÷ (50 × 3) = 300 ÷ 150 = 2 m/s.",
      },
      {
        prompt: "Bei Hochwasser führt ein Fluss 600 m³/s durch ein 40 m breites Bett mit 2,5 m/s. Wie tief ist das Wasser im Mittel, in Metern?",
        answer: 6,
        unit: "m",
        hint: "t = Q ÷ (b × v).",
        explain: "600 ÷ (40 × 2,5) = 600 ÷ 100 = 6 m.",
      },
      {
        prompt: "Der Lauf eines Flusses windet sich 18 km weit durch ein Tal von 12 km Länge. Wie groß ist seine Sinuosität?",
        answer: 1.5,
        unit: "",
        hint: "Sinuosität = Lauflänge ÷ Tallänge.",
        explain: "18 ÷ 12 = 1,5 — ein mäandrierender Fluss.",
      },
    ],
    quiz: [
      {
        q: "Was ist der Abfluss eines Flusses?",
        choices: [
          "Die Sedimentmenge, die er an seiner Mündung ablagert",
          "Das Wasservolumen, das pro Sekunde an einem Punkt vorbeifließt",
          "Seine Geschwindigkeit an der Oberfläche",
          "Die Fläche seines Einzugsgebiets",
        ],
        answer: 1,
        explain: "Abfluss = Querschnittsfläche × mittlere Geschwindigkeit, gemessen in Kubikmetern pro Sekunde.",
      },
      {
        q: "Wo trägt ein Fluss in einer Mäanderbiegung ab, und wo lagert er ab?",
        choices: [
          "Er trägt beide Ufer gleich ab",
          "Er trägt die Innenseite ab und lagert an der Außenseite ab",
          "Er lagert nur an der Mündung ab",
          "Er trägt die Außenseite ab und lagert an der Innenseite einen Gleithang ab",
        ],
        answer: 3,
        explain: "Das schnellste Wasser schwingt nach außen; das langsame Wasser innen lässt seine Fracht fallen.",
      },
      {
        q: "Wie entsteht ein Altwassersee?",
        choices: [
          "Der Fluss durchbricht den schmalen Hals einer Mäanderschlinge und verlässt die Schlinge",
          "Ein Gletscher gräbt eine Mulde, die sich mit Wasser füllt",
          "Grundwasser quillt in einer Doline auf",
          "Ein Bergsturz staut den Fluss",
        ],
        answer: 0,
        explain: "Sediment verschließt dann die Enden der verlassenen Schlinge, und ein gebogener See bleibt zurück.",
      },
      {
        q: "Warum kann ein paar Tage Hochwasser mehr Sediment bewegen als Monate normalen Abflusses?",
        choices: [
          "Hochwasser ist dichter, weil es kälter ist",
          "Hochwasser gibt es nur in Wüsten",
          "Breite, Tiefe und Geschwindigkeit nehmen alle zu, und schnelleres Wasser kann viel größere Körner anheben",
          "Hochwasser löst Gestein auf",
        ],
        answer: 2,
        explain: "Der Sedimenttransport steigt steil mit der Geschwindigkeit — wieder die Hjulström-Kurve.",
      },
      {
        q: "Was ist ein Delta?",
        choices: [
          "Eine Sedimentablagerung, wo ein Fluss beim Eintritt in ein Meer oder einen See langsamer wird",
          "Ein steiles Tal im Gebirge",
          "Ein gebogener See in einer Aue",
          "Die Höhen zwischen zwei Einzugsgebieten",
        ],
        answer: 0,
        explain: "Wo die Strömung erstirbt, lässt der Fluss seine Fracht fallen und baut neues Land nach außen.",
      },
    ],
  },

  /* ================================================================ */
  "glaciers-and-ice-ages": {
    Theory: () => (
      <>
        <h2>Vom Schnee zum Eis</h2>
        <p>
          Wo im Winter mehr Schnee fällt, als im Sommer schmilzt, häuft er sich Jahr für Jahr an.
          Das Gewicht des neuen Schnees presst den alten zusammen: Lockere Schneeflocken runden sich
          zu Körnern, dann zu <em>Firn</em> und nach Jahrzehnten zu dichtem Gletschereis mit nur
          kleinen eingeschlossenen Luftbläschen. Ist das Eis dick genug — einige Dutzend Meter —,
          beginnt es unter seinem eigenen Gewicht zu fließen. Das ist ein{" "}
          <strong>Gletscher</strong>.
        </p>
        <p>
          Eis fließt auf zwei Arten. Im Inneren verformen sich die Eiskristalle langsam, wie sehr
          zähe Zahnpasta. Wo die Basis am Schmelzpunkt ist, kann der ganze Gletscher zusätzlich auf
          einem Wasserfilm gleiten. Typische Talgletscher bewegen sich Dutzende bis Hunderte Meter
          im Jahr; manche Auslassgletscher des grönländischen Eisschilds schaffen mehrere Kilometer.
        </p>

        <h2>Das Budget des Gletschers</h2>
        <p>
          Ein Gletscher ist wie ein Bankkonto. In seinem oberen Teil, dem{" "}
          <strong>Nährgebiet</strong>, fällt jedes Jahr mehr Schnee, als schmilzt. In seinem
          unteren Teil, dem <strong>Zehrgebiet</strong>, schmilzt mehr, als fällt. Die Grenze
          dazwischen ist die <strong>Gleichgewichtslinie</strong>, ihre Höhe die{" "}
          <em>Gleichgewichtslinienhöhe</em> (ELA). Eis fließt bergab vom Überschuss- ins
          Defizitgebiet.
        </p>
        <ul>
          <li>Übersteigt der Jahresgewinn über den ganzen Gletscher den Verlust, ist die Massenbilanz positiv, und nach einer Verzögerung <strong>stößt</strong> die Zunge <strong>vor</strong>.</li>
          <li>Übersteigt der Verlust den Gewinn, ist die Bilanz negativ, und die Zunge <strong>zieht sich zurück</strong>.</li>
        </ul>
        <p>
          Auch ein schrumpfender Gletscher fließt bergab: Sein Eis bewegt sich weiter vorwärts,
          schmilzt aber schneller zurück, als es nachkommt. Am wichtigsten ist die Sommerwärme. Die
          Luft kühlt sich um etwa 0,65 °C pro 100 m Höhe ab, also hebt 1 °C Erwärmung die
          Gleichgewichtslinie um rund 150 m — und eine große Fläche des Gletschers wechselt vom
          Überschuss ins Defizit.
        </p>

        <h2>Was Gletscher mit dem Land machen</h2>
        <p>
          Eis mit eingefrorenen Gesteinsbrocken ist eine riesige Raspel. Es reißt Blöcke aus dem
          Untergrund, ritzt den Fels mit langen parallelen <em>Gletscherschrammen</em> und
          verwandelt Flusstäler in breite <strong>U-Täler</strong> (Trogtäler). Am Kopf eines
          Gletschers gräbt es eine sesselförmige Mulde, ein <em>Kar</em>; wo Kare einen Gipfel von
          drei oder mehr Seiten anfressen, bleibt ein spitzer <em>Karling</em> stehen, wie das
          Matterhorn.
        </p>
        <p>
          Eis lädt seine Fracht als unsortiertes Gemisch aus Ton, Sand und Blöcken ab, den{" "}
          <em>Geschiebemergel</em>. Wälle aus diesem Material, an der Zunge aufgeschoben oder
          abgeladen, sind <strong>Moränen</strong>; eine Endmoräne markiert den weitesten Vorstoß.
          Weit verfrachtete Blöcke heißen <em>Findlinge</em>. Schmelzwasser sortiert den Rest zu
          Sanderflächen aus Sand und Kies.
        </p>

        <h2>Eiszeiten und die Erdbahn</h2>
        <p>
          Seit 2,6 Millionen Jahren pendelt die Erde zwischen langen kalten <em>Kaltzeiten</em>, in
          denen Eisschilde Nordamerika und Nordeuropa bedeckten, und kürzeren warmen{" "}
          <em>Warmzeiten</em> wie heute. Beim letzten glazialen Maximum vor etwa 20.000 Jahren war
          so viel Wasser im Eis gebunden, dass der Meeresspiegel rund 120 m tiefer lag als heute.
        </p>
        <p>
          Den Takt geben langsame Schwankungen der Erdbahn vor, berechnet vom serbischen
          Mathematiker Milutin Milanković:
        </p>
        <table>
          <thead>
            <tr>
              <th>Zyklus</th>
              <th>Was sich ändert</th>
              <th>Periode</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Exzentrizität</td><td>wie langgestreckt die Erdbahn ist</td><td>etwa 100.000 Jahre</td></tr>
            <tr><td>Schiefe der Ekliptik</td><td>die Neigung der Erdachse, zwischen 22,1° und 24,5°</td><td>etwa 41.000 Jahre</td></tr>
            <tr><td>Präzession</td><td>welche Jahreszeit in Sonnennähe fällt</td><td>etwa 19.000–23.000 Jahre</td></tr>
          </tbody>
        </table>
        <p>
          Zusammen ändern sie, wie viel Sonnenschein im Sommer die hohen nördlichen Breiten
          erreicht. Sind die Sommer dort kühl, überdauert der Winterschnee, und Eisschilde wachsen.
          Die Bahnänderungen allein sind klein; Rückkopplungen verstärken sie. Helles Eis
          reflektiert Sonnenlicht und kühlt den Planeten weiter, und die Ozeane nehmen in kalten
          Zeiten Kohlendioxid auf und geben es in warmen ab. Luftbläschen in antarktischen
          Eisbohrkernen zeigen, wie Kohlendioxid und Temperatur über acht Eiszeitzyklen gemeinsam
          stiegen und fielen.
        </p>
        <div className="callout note">
          <span className="co-title">Gletscher heute</span>
          <p>
            Fast alle Gebirgsgletscher der Welt ziehen sich zurück, viele so schnell wie nie zuvor
            gemessen. Die Alpen haben seit 1900 mehr als die Hälfte ihres Gletschereises verloren.
            Weil Gletscher auf das mittlere Klima über Jahrzehnte reagieren, gehören sie zu den
            deutlichsten sichtbaren Zeichen der globalen Erwärmung.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Das Budget des Gletschers",
      intro: (
        <>
          <p>
            Ein Talgletscher in Seitenansicht. Über der gestrichelten Gleichgewichtslinie häuft
            sich jedes Jahr Schnee an, darunter schmilzt Eis. Ändere Sommerwärme und Schneefall und
            beobachte, wie die Zunge reagiert — nicht sofort, sondern über Jahrzehnte. (Ein
            vereinfachtes Modell: Das Bett ist ein gerader Hang, der Gletscher behält seine Breite,
            und das Eis ist mit einem idealisierten Profil gezeichnet.)
          </p>
          <ul>
            <li>Erwärme die Sommer um 1 °C. Wie weit steigt die Gleichgewichtslinie, und wo endet die Zunge?</li>
            <li>Kühle das Klima, bis der Gletscher vorstößt, und erwärme es dann wieder. Was lässt er an seinem weitesten Punkt zurück?</li>
            <li>Kann mehr Schneefall wärmere Sommer ausgleichen?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt:
          "Die Luft kühlt sich um etwa 0,65 °C pro 100 m Höhe ab. Wenn die Sommer um 2 °C wärmer werden: Um wie viele Meter würde sich die Gleichgewichtslinie eines Gletschers grob nach oben verschieben, wenn sie derselben Sommertemperatur folgt?",
        answer: 308,
        unit: "m",
        tolerancePct: 5,
        hint: "Wie viele 100-m-Schritte braucht es, um 2 °C abzukühlen?",
        explain: "2 ÷ 0,65 ≈ 3,08 Schritte zu 100 m ≈ 310 m. Ein solcher Anstieg kann einen großen Teil eines Gletschers vom Nähr- ins Zehrgebiet verwandeln.",
      },
    ],
    quiz: [
      {
        q: "Was ist die Gleichgewichtslinie eines Gletschers?",
        choices: [
          "Der weiteste Punkt, den der Gletscher je erreicht hat",
          "Die Linie, ab der das Eis auf seinem Bett zu gleiten beginnt",
          "Die Grenze zwischen dem Gebiet, in dem sich jedes Jahr Schnee anhäuft, und dem, in dem mehr schmilzt, als fällt",
          "Die Unterseite des Gletschers",
        ],
        answer: 2,
        explain: "Darüber ist die Jahresbilanz positiv, darunter negativ. Das Eis fließt vom einen Gebiet ins andere.",
      },
      {
        q: "Die Zunge eines Gletschers zieht sich zurück. Was macht das Eis im Gletscher?",
        choices: [
          "Es fließt bergauf, zurück zu seinem Ursprung",
          "Es fließt weiter bergab, schmilzt an der Zunge aber schneller, als es nachkommt",
          "Es steht völlig still",
          "Es wird wieder zu Schnee",
        ],
        answer: 1,
        explain: "Rückzug heißt, der Eisnachschub hält mit dem Schmelzen nicht mit — nicht, dass das Eis rückwärts fließt.",
      },
      {
        q: "Welche Landform zeigt, dass ein Tal von einem Gletscher geformt wurde?",
        choices: ["Ein V-Tal", "Ein Altwassersee", "Ein Delta", "Ein U-Tal mit geschrammtem Fels"],
        answer: 3,
        explain: "Eis schürft den ganzen Talboden und die Hänge aus, anders als ein Fluss, der ein schmales V schneidet.",
      },
      {
        q: "Was ist eine Endmoräne?",
        choices: [
          "Ein Wall aus unsortiertem Gesteinsschutt, abgeladen am weitesten Vorstoß eines Gletschers",
          "Ein See am Fuß eines Gletschers",
          "Ein Riss in der Gletscheroberfläche",
          "Ein vom Wind sortierter Sandhaufen",
        ],
        answer: 0,
        explain: "Wenn sich die Zunge von ihrem weitesten Punkt zurückzieht, bleibt der dort aufgeschobene Wall als Markierung stehen.",
      },
      {
        q: "Was gibt den Takt der Eiszeiten vor?",
        choices: [
          "Schwankungen der Sonnenhelligkeit alle 11 Jahre",
          "Vulkanausbrüche",
          "Erdbeben",
          "Langsame Zyklen von Erdbahn und Achsneigung, verstärkt durch Rückkopplungen von Eis und Kohlendioxid",
        ],
        answer: 3,
        explain: "Milanković-Zyklen von etwa 100.000, 41.000 und 19.000–23.000 Jahren ändern den Sommersonnenschein in hohen Breiten.",
      },
    ],
  },

  /* ================================================================ */
  groundwater: {
    Theory: () => (
      <>
        <h2>Wasser im Boden</h2>
        <p>
          Ein Teil des Regens, der auf Land fällt, versickert. Er rinnt durch die{" "}
          <strong>ungesättigte Zone</strong>, in der die Räume zwischen den Körnern Luft und Wasser
          enthalten, bis er die <strong>gesättigte Zone</strong> erreicht, in der jeder Hohlraum mit
          Wasser gefüllt ist. Die Oberkante der gesättigten Zone ist der{" "}
          <strong>Grundwasserspiegel</strong>. Gräbt man ein Loch darunter, sickert Wasser bis zu
          dieser Höhe hinein.
        </p>
        <p>
          Der Grundwasserspiegel ist nicht flach. Er folgt der Geländeform in geglätteter Weise —
          höher unter Hügeln, tiefer unter Tälern —, und wo er die Oberfläche schneidet, findet man
          Quellen, Flüsse, Seen und Feuchtgebiete. Grundwasser fließt langsam von hoch nach tief,
          meist mit Zentimetern bis Metern pro Tag.
        </p>

        <h2>Porosität und Durchlässigkeit</h2>
        <p>Zwei Eigenschaften entscheiden, wie viel Wasser ein Gestein hält und wie leicht es dieses abgibt.</p>
        <ul>
          <li>
            <strong>Porosität</strong> ist der Anteil des Gesteinsvolumens, der Hohlraum ist.
            Lockerer Sand hat vielleicht 25–40 % Porenraum, Ton 50 % oder mehr, ein dichter Granit
            mit wenigen Klüften weniger als 1 %.
          </li>
          <li>
            <strong>Durchlässigkeit</strong> (Permeabilität) gibt an, wie leicht Wasser durch diese
            Hohlräume fließen kann. Sie hängt davon ab, wie groß die Hohlräume sind und wie gut sie
            verbunden sind.
          </li>
        </ul>
        <p>
          Beides ist nicht dasselbe. Ton ist sehr porös, aber seine Poren sind so winzig, dass sich
          Wasser kaum hindurchbewegt. Kies ist weniger porös, aber extrem durchlässig. Ein Gestein,
          das Wasser hält und es frei genug fließen lässt, um Brunnen zu speisen, ist ein{" "}
          <strong>Grundwasserleiter</strong> (Aquifer) — Kies, Sand, Sandstein, klüftiger Kalkstein.
          Eine Schicht, die kaum Wasser durchlässt, etwa Ton oder Schieferton, ist ein{" "}
          <strong>Grundwasserstauer</strong>.
        </p>

        <h2>Das Gesetz von Darcy</h2>
        <p>
          1856 maß der französische Ingenieur Henry Darcy beim Planen der Wasserversorgung von
          Dijon, wie schnell Wasser durch Sandsäulen sickert. Er fand, dass der Durchfluss
          proportional zum Abfall des Wasserstands (der <em>Standrohrspiegelhöhe</em>) entlang des Weges ist:
        </p>
        <div className="formula">
          Q = K × A × Δh ÷ L
          <span className="note">Q Durchfluss (m³/Tag), K Durchlässigkeitsbeiwert (m/Tag), A Querschnittsfläche (m²), Δh Abfall der Standrohrspiegelhöhe (m) über die Strecke L (m)</span>
        </div>
        <p>
          Das Verhältnis Δh ÷ L ist das <em>hydraulische Gefälle</em>. Der Durchlässigkeitsbeiwert
          K misst die Durchlässigkeit, und er schwankt enorm:
        </p>
        <table>
          <thead>
            <tr>
              <th>Material</th>
              <th>Typisches K (m/Tag)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Kies</td><td>100 – 1.000</td></tr>
            <tr><td>reiner Sand</td><td>1 – 100</td></tr>
            <tr><td>Schluff</td><td>0,01 – 1</td></tr>
            <tr><td>Ton</td><td>0,000 001 – 0,001</td></tr>
          </tbody>
        </table>
        <p>
          Das Gesetz von Darcy liefert einen mittleren Durchfluss über die ganze Fläche,
          einschließlich der festen Körner. Das Wasser selbst bewegt sich nur durch die Poren und
          ist daher schneller: Teile durch die Porosität, um zu erfahren, wie schnell sich ein
          Wassertropfen tatsächlich bewegt.
        </p>

        <h2>Brunnen und der Absenkungstrichter</h2>
        <p>
          Pumpt man einen Brunnen, sinkt der Wasserstand in ihm und um ihn herum. Wasser strömt von
          allen Seiten das neue Gefälle hinab, und der Grundwasserspiegel nimmt die Form eines
          Trichters um den Brunnen an: den <strong>Absenkungstrichter</strong>. In einem gut
          durchlässigen Grundwasserleiter ist der Trichter flach und weit; in einem schlecht
          durchlässigen senkt dieselbe Förderrate das Wasser steil ab — und der Brunnen fällt
          womöglich trocken. Trichter benachbarter Brunnen überlagern sich, sodass ein Brunnen einen
          anderen trockenlegen kann.
        </p>
        <p>
          In einem <em>gespannten</em> Grundwasserleiter, eingeschlossen zwischen Stauern, kann das
          Wasser unter Druck stehen. In einem Brunnen, der ihn anbohrt, steigt es über die
          Oberkante des Leiters — manchmal bis an die Oberfläche, als <em>artesischer</em> Brunnen.
        </p>
        <div className="callout note">
          <span className="co-title">Ein Konto, das sich langsam füllt</span>
          <p>
            Tiefe Grundwasserleiter können Wasser enthalten, das vor Jahrtausenden als Regen fiel. Wo
            mehr gepumpt wird, als der Regen nachliefert, sinkt der Grundwasserspiegel Jahr für
            Jahr — in Teilen Indiens, der amerikanischen High Plains und des Nahen Ostens um einen
            Meter oder mehr pro Jahr. Eine entwässerte, verdichtete Tonschicht hält danach womöglich
            nie wieder so viel Wasser, und der Boden darüber sackt ab.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Pump den Brunnen",
      intro: (
        <>
          <p>
            Ein Querschnitt durch einen Grundwasserleiter mit einem Förderbrunnen in der Mitte und
            dem Brunnen eines Nachbarn in der Nähe. Wähle, woraus der Grundwasserleiter besteht und
            wie stark gepumpt wird, und beobachte den Absenkungstrichter. (Der Trichter beruht auf
            der stationären Thiem-Gleichung mit festem Reichweitenradius — eine Vereinfachung für
            freies Grundwasser, und die Höhe ist überhöht dargestellt.)
          </p>
          <ul>
            <li>Pumpe 400 m³ am Tag aus Sand, dann aus Kies. Warum ist der Trichter so verschieden?</li>
            <li>Ton hat von den vier die höchste Porosität. Warum taugt er trotzdem nicht als Grundwasserleiter?</li>
            <li>Pumpe in Schluff nur 50 m³ am Tag. Wie nah darf der Nachbarbrunnen sein, bevor er trockenfällt?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt:
          "Wasser fließt durch einen Sand-Grundwasserleiter mit K = 20 m/Tag. Der Strom durchquert einen Querschnitt von 100 m², und die Standrohrspiegelhöhe fällt auf 400 m um 2 m. Wie viel Wasser fließt pro Tag hindurch, in m³?",
        answer: 10,
        unit: "m³/Tag",
        hint: "Q = K × A × Δh ÷ L.",
        explain: "20 × 100 × 2 ÷ 400 = 10 m³ pro Tag.",
      },
      {
        prompt:
          "Im selben Grundwasserleiter (K = 20 m/Tag, Gefälle 2 m auf 400 m) beträgt die Porosität 25 %. Wasser bewegt sich in den Poren mit K × Gefälle ÷ Porosität. Wie viele Tage braucht es für 100 m?",
        answer: 250,
        unit: "Tage",
        hint: "Gefälle = 2 ÷ 400 = 0,005. Berechne zuerst die Geschwindigkeit in m/Tag.",
        explain: "Geschwindigkeit = 20 × 0,005 ÷ 0,25 = 0,4 m/Tag; 100 ÷ 0,4 = 250 Tage. Grundwasser ist langsam.",
      },
      {
        prompt: "Wie viele Liter Wasser kann 1 m³ gesättigter Sand mit einer Porosität von 30 % halten? (1 m³ = 1.000 Liter.)",
        answer: 300,
        unit: "Liter",
        hint: "Die Porosität ist der Anteil des Volumens, der Porenraum ist.",
        explain: "30 % von 1.000 Litern = 300 Liter.",
      },
    ],
    quiz: [
      {
        q: "Was ist der Grundwasserspiegel?",
        choices: [
          "Die Oberkante der gesättigten Zone, unter der alle Poren mit Wasser gefüllt sind",
          "Ein unterirdischer See",
          "Der Boden eines Brunnens",
          "Der Wasserstand des nächsten Flusses",
        ],
        answer: 0,
        explain: "Darunter ist jeder Raum zwischen den Körnern mit Wasser gefüllt; darüber enthalten die Poren auch Luft.",
      },
      {
        q: "Ton kann eine Porosität von 50 % haben. Warum ist er trotzdem ein schlechter Grundwasserleiter?",
        choices: [
          "Er enthält kein Wasser",
          "Er löst sich in Wasser auf",
          "Seine Poren sind so winzig, dass Wasser kaum hindurchfließt: Seine Durchlässigkeit ist sehr gering",
          "Er liegt immer über dem Grundwasserspiegel",
        ],
        answer: 2,
        explain: "Wasser halten und Wasser fließen lassen sind verschiedene Eigenschaften — Porosität gegenüber Durchlässigkeit.",
      },
      {
        q: "Was ist ein Absenkungstrichter?",
        choices: [
          "Ein vulkanischer Kratersee",
          "Die trichterförmige Absenkung des Grundwasserspiegels um einen gepumpten Brunnen",
          "Eine Doline im Kalkstein",
          "Ein Sedimenthaufen am Grund eines Brunnens",
        ],
        answer: 1,
        explain: "Pumpen erzeugt ein Gefälle im Grundwasserspiegel, und Wasser strömt dieses Gefälle von allen Seiten herab.",
      },
      {
        q: "Was geschieht nach dem Gesetz von Darcy mit dem Durchfluss durch einen Grundwasserleiter, wenn sich das hydraulische Gefälle verdoppelt?",
        choices: ["Er halbiert sich", "Er bleibt gleich", "Er vervierfacht sich", "Er verdoppelt sich"],
        answer: 3,
        explain: "Q = K × A × Δh ÷ L: Der Durchfluss ist proportional zum Gefälle Δh ÷ L.",
      },
      {
        q: "Warum kann das Pumpen eines Brunnens den Brunnen eines Nachbarn trockenlegen?",
        choices: [
          "Pumpen macht das Gestein weniger porös",
          "Der Absenkungstrichter breitet sich aus und senkt auch am Nachbarbrunnen den Grundwasserspiegel",
          "Brunnen teilen sich dasselbe Rohr",
          "Grundwasser fließt von gepumpten Brunnen weg",
        ],
        answer: 1,
        explain: "Fällt der Grundwasserspiegel unter den Pumpeneinlass des Nachbarn, kann dieser Brunnen kein Wasser mehr fördern.",
      },
    ],
  },
};

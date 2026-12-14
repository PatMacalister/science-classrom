import type { LessonContentDe } from "../localize";

export const unit2De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "nutrient-cycles": {
    Theory: () => (
      <>
        <h2>Energie fließt, Stoffe kreisen</h2>
        <p>
          Energie gelangt als Sonnenlicht in ein Ökosystem und verlässt es als Wärme; sie läuft einmal
          hindurch. Die Atome, aus denen Lebewesen bestehen, werden nicht verbraucht. Sie wandern aus
          der Luft oder dem Boden in eine Pflanze, weiter in ein Tier, zu einem Destruenten und wieder
          zurück. Um einen solchen Kreislauf zu beschreiben, braucht die Ökologie zwei Begriffe. Ein
          <strong> Speicher</strong> (Reservoir) ist ein Ort, an dem ein Element lagert: die
          Atmosphäre, der Ozean, die Lebewesen, der Boden, das Gestein. Ein <strong>Fluss</strong> ist
          die Menge, die pro Jahr von einem Speicher in einen anderen übergeht.
        </p>
        <div className="formula">
          Verweilzeit = Menge im Speicher ÷ Fluss durch den Speicher
          <span className="note">wie lange ein durchschnittliches Atom bleibt; gilt, wenn der Speicher ungefähr gleich groß bleibt</span>
        </div>

        <h2>Der Kohlenstoffkreislauf</h2>
        <p>
          Kohlenstoff ist das Gerüst jedes organischen Moleküls. Seinen schnellen Kreislauf treiben
          zwei gegenläufige Reaktionen an. Die <strong>Fotosynthese</strong> holt Kohlenstoffdioxid aus
          der Luft oder dem Wasser und baut es in Zucker ein. Die <strong>Atmung</strong> von
          Pflanzen, Tieren und vor allem Destruenten verbrennt den Zucker und gibt das
          Kohlenstoffdioxid zurück. An Land betragen beide Flüsse je etwa 120 Milliarden Tonnen
          Kohlenstoff (Gigatonnen, GtC) pro Jahr, und zwischen Ozean und Luft lösen sich jährlich rund
          75 GtC und entweichen wieder.
        </p>
        <table>
          <thead>
            <tr>
              <th>Speicher</th>
              <th>Gespeicherter Kohlenstoff (GtC, gerundet)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Atmosphäre</td><td>etwa 890 (590 vor der Industrialisierung)</td></tr>
            <tr><td>Landpflanzen</td><td>etwa 450</td></tr>
            <tr><td>Böden einschließlich Permafrost</td><td>rund 2.500 bis 3.000</td></tr>
            <tr><td>Ozean, überwiegend Tiefenwasser</td><td>etwa 38.000</td></tr>
            <tr><td>Fossile Brennstoffe im Boden</td><td>mehrere Tausend</td></tr>
            <tr><td>Kalkstein und anderes Gestein</td><td>mehrere zehn Millionen</td></tr>
          </tbody>
        </table>
        <p>
          Der langsame Kreislauf läuft durch das Gestein. Schalen und Skelette sinken ab und werden zu
          Kalkstein; Pflanzenreste, die unter Luftabschluss begraben wurden, wurden über Jahrmillionen
          zu Kohle, Erdöl und Erdgas. Vulkane und Verwitterung geben diesen Kohlenstoff ebenso langsam
          zurück, mit deutlich unter 1 GtC pro Jahr.
        </p>
        <p>
          Das Verbrennen fossiler Brennstoffe verlagert Kohlenstoff aus dem langsamen in den schnellen
          Kreislauf, derzeit etwa 10 GtC pro Jahr, und Waldrodung fügt etwa 1 GtC hinzu. Der Kreislauf
          nimmt einen Teil davon auf: Pflanzen wachsen in kohlenstoffdioxidreicherer Luft etwas
          schneller, und der Ozean löst mehr. Im Mittel der letzten Jahrzehnte ist knapp die Hälfte des
          ausgestoßenen Kohlenstoffs in der Luft geblieben, und Land und Ozean haben je etwa ein
          Viertel aufgenommen. Die Konzentration in der Luft ist von etwa 280 Teilen pro Million (ppm)
          vor 1750 auf über 420 ppm gestiegen. Ein ppm entspricht 2,12 GtC.
        </p>
        <div className="callout note">
          <span className="co-title">Verweilzeit ist nicht Erholungszeit</span>
          <p>
            Ein einzelnes Kohlenstoffdioxid-Molekül bleibt nur etwa vier bis fünf Jahre in der Luft,
            ehe ein Blatt oder das Meer es aufnimmt. Das heißt nicht, dass zusätzliches
            Kohlenstoffdioxid in fünf Jahren verschwindet, denn im Tausch kommt ein anderes Molekül
            wieder heraus. Der <em>Überschuss</em> schrumpft erst, wenn Kohlenstoff in den tiefen Ozean
            verfrachtet wird, und das dauert Jahrhunderte; ein Teil bleibt Jahrtausende.
          </p>
        </div>

        <h2>Der Stickstoffkreislauf</h2>
        <p>
          Proteine und DNA brauchen Stickstoff. Die Luft besteht zu 78 % aus Stickstoffgas (N₂), doch
          dessen zwei Atome hält eine Dreifachbindung zusammen, die Pflanzen und Tiere nicht aufbrechen
          können. Fast alle entscheidenden Schritte erledigen Bakterien:
        </p>
        <ul>
          <li>
            <strong>Stickstofffixierung</strong>: Bestimmte Bakterien wandeln N₂ in Ammonium um. Manche
            leben frei in Boden und Wasser; die bekanntesten, die Knöllchenbakterien
            (<em>Rhizobium</em>), leben in den Wurzelknöllchen von Hülsenfrüchtlern wie Klee, Erbsen
            und Bohnen. Auch Blitze fixieren ein wenig.
          </li>
          <li>
            <strong>Nitrifikation</strong>: Andere Bodenbakterien oxidieren Ammonium zu Nitrit und dann
            zu Nitrat, der Form, die die meisten Pflanzen aufnehmen.
          </li>
          <li>
            <strong>Assimilation</strong>: Pflanzen bauen Nitrat und Ammonium in Aminosäuren ein; Tiere
            erhalten ihren Stickstoff mit der Nahrung.
          </li>
          <li>
            <strong>Ammonifikation</strong>: Destruenten zersetzen tote Substanz und Ausscheidungen und
            setzen wieder Ammonium frei.
          </li>
          <li>
            <strong>Denitrifikation</strong>: In nassem, sauerstoffarmem Boden wandeln Bakterien Nitrat
            wieder in N₂ um und schließen den Kreislauf.
          </li>
        </ul>
        <p>
          Seit 1913 stellt das Haber-Bosch-Verfahren Ammoniak industriell aus Luft her. Zusammen mit
          dem Anbau von Hülsenfrüchtlern und der Verbrennung fixiert der Mensch heute jährlich etwa so
          viel Stickstoff wie alle natürlichen Vorgänge an Land. Der Dünger ernährt rund die Hälfte der
          Menschheit, und was die Feldfrüchte nicht aufnehmen, wird in Flüsse gespült oder entweicht
          als Treibhausgas Lachgas.
        </p>

        <h2>Phosphor und Eutrophierung</h2>
        <p>
          Phosphor, nötig für DNA, ATP und Knochen, hat keine nennenswerte Gasphase. Er verwittert
          langsam aus Gestein, kreist eng zwischen Boden und Lebewesen und wird schließlich auf den
          Meeresgrund gespült. In Seen ist er meist der begrenzende Nährstoff. Gelangt Phosphat aus
          Abwasser oder von Äckern in einen See, kommt es zur Algenblüte; sterben die Algen ab und
          sinken, verbrauchen die Destruenten den Sauerstoff im Tiefenwasser, und Fische und
          Bodentiere ersticken. Diese Überdüngung heißt <strong>Eutrophierung</strong>. Der Bodensee
          durchlief sie in den 1960er- und 1970er-Jahren und erholte sich, nachdem Kläranlagen
          begonnen hatten, Phosphat zu entfernen.
        </p>
      </>
    ),
    lab: {
      title: "Kohlenstoff in fünf Kästen",
      intro: (
        <>
          <p>
            Ein Modell des schnellen Kohlenstoffkreislaufs mit fünf Speichern: Atmosphäre,
            Landpflanzen, Boden, Oberflächenozean und Tiefsee. Es startet im ausgeglichenen Zustand von
            etwa 1750. Die Pfeile zeigen die jährlichen Flüsse, ihre Breite folgt den Zahlen. Stell die
            Emissionen ein und wie lange sie anhalten, und fahr dann mit dem Jahresregler durch drei
            Jahrhunderte. Das Diagramm rechts zeigt, wohin der ausgestoßene Kohlenstoff gegangen ist.
            Das Modell ist bewusst klein: Es kennt keine Klimarückkopplungen, und seine Zahlen stimmen
            in der Größenordnung, nicht exakt.
          </p>
          <ul>
            <li>Stoße 100 Jahre lang 10 GtC pro Jahr aus. Welcher Anteil ist im Jahr 100 noch in der Luft, welcher im Jahr 300?</li>
            <li>Beobachte die Pfeile im Gleichgewicht und unter Emissionen. Welche Flüsse reagieren?</li>
            <li>Vergleiche die Verweilzeit in der Luft mit der Zeit, die der Überschuss nach dem Ende der Emissionen zum Schrumpfen braucht.</li>
            <li>Beende die Emissionen nach 50 statt nach 100 Jahren. Wie viel niedriger ist das CO₂-Maximum?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt:
          "Die Atmosphäre enthält etwa 13.000 km³ Wasser (als Dampf und Tröpfchen), und jedes Jahr fallen etwa 505.000 km³ als Niederschlag. Wie groß ist die Verweilzeit des Wassers in der Atmosphäre in Tagen?",
        answer: 9.4,
        unit: "Tage",
        tolerancePct: 2,
        hint: "Verweilzeit = Menge ÷ Fluss ergibt Jahre. Multipliziere mit 365 für Tage.",
        explain: "13.000 ÷ 505.000 = 0,0257 Jahre, × 365 ≈ 9,4 Tage. Ein Wassermolekül, das verdunstet, ist im Mittel nach weniger als zehn Tagen wieder am Boden.",
      },
      {
        prompt:
          "Die Atmosphäre enthält etwa 880 GtC. Jedes Jahr nehmen die Landpflanzen etwa 120 GtC und der Ozean etwa 75 GtC auf (und beide geben fast ebenso viel zurück). Wie groß ist die Verweilzeit des Kohlenstoffs in der Atmosphäre in Jahren?",
        answer: 4.5,
        unit: "Jahre",
        tolerancePct: 2,
        hint: "Addiere die beiden Flüsse, die die Atmosphäre verlassen, und teile die Menge durch diese Summe.",
        explain: "880 ÷ (120 + 75) = 880 ÷ 195 ≈ 4,5 Jahre. So lange bleibt ein einzelnes Molekül, nicht ein Überschuss.",
      },
      {
        prompt:
          "In einem Jahr werden 11 GtC ausgestoßen, und 45 % davon bleiben in der Atmosphäre. Ein ppm CO₂ entspricht 2,12 GtC. Um wie viele ppm steigt die Konzentration?",
        answer: 2.33,
        unit: "ppm",
        tolerancePct: 2,
        hint: "Berechne erst die GtC, die in der Luft bleiben, und teile dann durch die GtC pro ppm.",
        explain: "11 × 0,45 = 4,95 GtC bleiben in der Luft; 4,95 ÷ 2,12 ≈ 2,33 ppm. Die zuletzt gemessenen Anstiege liegen nahe daran.",
      },
    ],
    quiz: [
      {
        q: "Worin liegt der grundlegende Unterschied zwischen Energie und Stoffen in einem Ökosystem?",
        choices: [
          "Energie läuft einmal hindurch und entweicht als Wärme; Stoffe kreisen",
          "Energie kreist zwischen den Lebewesen; Stoffe gehen als Wärme verloren",
          "Beide kreisen, aber Energie kreist schneller als Stoffe",
          "Beide laufen einmal hindurch und müssen von der Sonne nachgeliefert werden",
        ],
        answer: 0,
        explain:
          "Sonnenlicht kommt herein, Wärme geht hinaus. Atome von Kohlenstoff, Stickstoff und Phosphor werden immer wieder verwendet.",
      },
      {
        q: "Welche beiden Vorgänge treiben den schnellen Kohlenstoffkreislauf an Land an?",
        choices: [
          "Nitrifikation und Denitrifikation",
          "Gesteinsverwitterung und Vulkanausbrüche",
          "Fotosynthese und Atmung",
          "Verdunstung und Niederschlag",
        ],
        answer: 2,
        explain:
          "Die Fotosynthese verlagert jährlich etwa 120 GtC aus der Luft in die Pflanzen; die Atmung von Pflanzen, Tieren und Destruenten gibt fast genau so viel zurück.",
      },
      {
        q: "Warum können die meisten Pflanzen das Stickstoffgas nicht nutzen, aus dem die Luft zu 78 % besteht?",
        choices: [
          "Stickstoffgas kann die Spaltöffnungen eines Blattes nicht passieren",
          "Das N₂-Molekül ist zu stabil, als dass sie es spalten könnten; das können nur bestimmte Bakterien",
          "Pflanzen brauchen überhaupt keinen Stickstoff und haben deshalb nie einen Weg entwickelt, ihn aufzunehmen",
          "Stickstoffgas ist in dieser Konzentration für Wurzeln giftig",
        ],
        answer: 1,
        explain:
          "Die Dreifachbindung des N₂ lässt sich nur mit einem besonderen Enzym, der Nitrogenase, aufbrechen. Nur manche Bakterien besitzen es, darunter die Knöllchenbakterien der Hülsenfrüchtler.",
      },
      {
        q: "Ein See erhält Phosphat von Ackerland. In welcher Reihenfolge treten die Folgen ein?",
        choices: [
          "Fische sterben, dann blühen die Algen, dann steigt der Sauerstoffgehalt im Tiefenwasser wieder an",
          "Der Sauerstoff sinkt, dann blühen die Algen, dann ist das Phosphat verbraucht",
          "Die Algen gehen zurück, dann klärt sich das Wasser, dann vermehren sich die Fische",
          "Algen blühen, sterben ab und sinken; Destruenten verbrauchen den Sauerstoff; Fische ersticken",
        ],
        answer: 3,
        explain:
          "Phosphor ist in den meisten Seen der begrenzende Nährstoff. Mehr Algen bedeuten mehr tote Substanz, und deren Zersetzung entzieht dem Tiefenwasser den Sauerstoff.",
      },
      {
        q: "Ein CO₂-Molekül bleibt etwa fünf Jahre in der Luft. Warum hält sich zusätzliches CO₂ trotzdem Jahrhunderte?",
        choices: [
          "Weil die Fünf-Jahres-Angabe ein Messfehler ist",
          "Weil Pflanzen mehr CO₂ abgeben, als sie aufnehmen",
          "Weil Moleküle getauscht, nicht entfernt werden; der Überschuss verschwindet erst, wenn die Tiefsee ihn aufnimmt",
          "Weil CO₂-Moleküle mit dem Alter schwerer werden und langsamer absinken",
        ],
        answer: 2,
        explain:
          "Blätter und Meeresoberfläche tauschen ständig Kohlenstoff mit der Luft, in beide Richtungen. Ein Tausch senkt die Gesamtmenge nicht. Die Nettoentnahme läuft über die langsame Durchmischung mit der Tiefsee.",
      },
    ],
  },

  /* ================================================================ */
  biomes: {
    Theory: () => (
      <>
        <h2>Dieselbe Vegetation an verschiedenen Orten</h2>
        <p>
          Reise von Mitteleuropa in den Osten der USA oder nach Nordostchina, und du findest Wälder,
          die sich gleichen: Laubbäume, die im Herbst ihre Blätter abwerfen. Die Arten sind andere,
          aber das Klima ist ähnlich und hat dieselbe Art von Vegetation hervorgebracht. Ein
          <strong> Biom</strong> ist ein solcher großräumiger Gemeinschaftstyp, bestimmt durch die
          Wuchsform seiner vorherrschenden Pflanzen und überall dort zu finden, wo das Klima passt.
        </p>
        <p>
          Zwei Messgrößen führen schon weit: die Jahresmitteltemperatur und der Jahresniederschlag. Der
          amerikanische Ökologe Robert Whittaker trug die Vegetation der Erde auf diesen beiden Achsen
          auf und fand, dass die Biome in recht ordentliche Felder fallen. Auf seinem Diagramm beruht
          das Labor unten.
        </p>
        <table>
          <thead>
            <tr>
              <th>Biom</th>
              <th>Klima</th>
              <th>Typische Lebewesen</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Tundra</td><td>sehr kalt, kurzer Sommer, Permafrost</td><td>Moose, Flechten, Zwergsträucher; Rentiere, Lemminge</td></tr>
            <tr><td>Taiga (borealer Nadelwald)</td><td>langer kalter Winter, kurzer milder Sommer</td><td>Fichte, Kiefer, Lärche; Elch, Luchs</td></tr>
            <tr><td>Sommergrüner Laubwald</td><td>warmer Sommer, kühler Winter, Regen ganzjährig</td><td>Buche, Eiche, Ahorn; Rehe, Spechte</td></tr>
            <tr><td>Grasland der gemäßigten Zone (Steppe, Prärie)</td><td>heißer Sommer, kalter Winter, für Wald zu trocken</td><td>Gräser; Bison, Saiga, Ziesel</td></tr>
            <tr><td>Hartlaubvegetation</td><td>heißer trockener Sommer, milder feuchter Winter</td><td>immergrüne Hartlaubsträucher, Korkeiche, Ölbaum</td></tr>
            <tr><td>Wüste</td><td>unter etwa 250 mm Regen im Jahr</td><td>Sukkulenten, kurzlebige Einjährige; Reptilien, nachtaktive Nager</td></tr>
            <tr><td>Savanne</td><td>ganzjährig heiß, lange Trockenzeit</td><td>Gräser mit einzelnen Bäumen; große weidende Herden</td></tr>
            <tr><td>Tropischer Regenwald</td><td>ganzjährig heiß und feucht</td><td>immergrüne Bäume in mehreren Stockwerken; mehr Arten als in jedem anderen Landbiom</td></tr>
          </tbody>
        </table>

        <h2>Warum der Mittelwert nicht genügt</h2>
        <p>
          Rom und Chicago erhalten im Jahr beide etwa 750 bis 1.000 mm Niederschlag. In Rom fällt er im Winter, und
          die Sommer sind trocken, also besteht die natürliche Vegetation aus immergrünem Gebüsch und
          Eichenwald; um Chicago, wo der Regen in der Vegetationszeit fällt, gab es Hochgrasprärie und
          Laubwald. <strong>Wann</strong> das Wasser kommt, zählt so viel wie die Menge.
        </p>
        <p>
          Ein <strong>Klimadiagramm</strong> nach Heinrich Walter und Helmut Lieth zeigt das auf einen
          Blick. Es trägt die Monatsmitteltemperatur und den Monatsniederschlag auf Skalen auf, die so
          gewählt sind, dass 10 °C auf der Höhe von 20 mm liegen. Wo die Niederschlagskurve unter die
          Temperaturkurve sinkt, übertrifft die Verdunstung den Regen: Der Monat gilt als
          <strong> arid</strong> (trocken). Wo sie darüber liegt, ist der Monat <strong>humid</strong>.
          Die Regel ist grob, reicht aber, um die Vegetation vorherzusagen.
        </p>
        <p>
          Die Länge der <strong>Vegetationszeit</strong>, meist gezählt als Monate mit einem Mittel von
          5 °C oder mehr, ist das Zweite, was man abliest. Laubbäume brauchen etwa vier bis sechs
          solcher Monate; Nadelbäume kommen mit weniger aus und herrschen deshalb nach Norden hin vor.
        </p>

        <h2>Einen Berg hinauf ist wie eine Reise zum Pol</h2>
        <p>
          Die Luft kühlt sich je 1.000 m Höhe um etwa 6,5 °C ab. Wer einen Berg besteigt, durchquert
          deshalb Höhenstufen der Vegetation, die den Biomen auf dem Weg zum Pol ähneln. In den Alpen
          weicht der Laubwald dem Nadelwald, dann Zwergsträuchern und alpinen Matten oberhalb der
          Baumgrenze, dann Fels und Eis. Alexander von Humboldt beschrieb diese Stufen 1802 am Vulkan
          Chimborazo in Ecuador und zeichnete sie in einem berühmten Querschnitt. Der Vergleich hat
          Grenzen: Ein tropischer Berg kennt keine Jahreszeiten und hat weit stärkere Sonnenstrahlung
          als die Arktis.
        </p>

        <h2>Ähnliche Probleme, ähnliche Lösungen</h2>
        <p>
          Im selben Biom auf verschiedenen Kontinenten sehen nicht verwandte Lebewesen oft gleich aus.
          Die Kakteen amerikanischer Wüsten und manche Wolfsmilchgewächse (<em>Euphorbia</em>)
          afrikanischer Wüsten haben beide dicke, gerippte, wasserspeichernde Sprosse und Dornen
          anstelle von Blättern, doch ihre Blüten zeigen, dass sie zu verschiedenen Pflanzenfamilien
          gehören. Solche Ähnlichkeit durch ähnliche Selektion, ohne dass das Merkmal gemeinsam ererbt
          wäre, heißt <strong>Konvergenz</strong>. In den Evolutionseinheiten begegnet sie dir wieder.
        </p>
        <div className="callout note">
          <span className="co-title">Biome sind eine Vereinfachung</span>
          <p>
            Die Grenzen auf einer Biomkarte ziehen Menschen. Im Gelände geht ein Typ in den nächsten
            über, Böden und Feuer verschieben die Grenzen (viele Savannen wären ohne regelmäßige Brände
            Wald), und der Mensch hat einen großen Teil der Wälder und Grasländer der gemäßigten Zone in
            Ackerland verwandelt. Eine Biomkarte zeigt die Vegetation, die das Klima tragen würde,
            nicht das, was du heute vorfindest.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Vom Klima zur Vegetation",
      intro: (
        <>
          <p>
            Links steht ein Diagramm nach Whittaker: nach rechts die Jahresmitteltemperatur, nach oben
            der Jahresniederschlag. Zieh den Punkt oder nimm die Schieberegler. Die Höhe kühlt den
            Standort um 6,5 °C je 1.000 m. Rechts zeichnet das Labor die Vegetation des Bioms unter dem
            Punkt und ein Klimadiagramm für ein Jahr, in dem trockene Monate orange markiert sind. Die
            Grenzen sind schematisch, und die graue Ecke ist eine Kombination aus Wärme und Regen, die
            es auf der Erde nicht gibt.
          </p>
          <ul>
            <li>Beginne bei 25 °C mit 3.000 mm und verringere den Regen schrittweise. Welche Biome durchläufst du?</li>
            <li>Stell 15 °C und 600 mm ein. Vergleiche ganzjährigen Regen mit Winterregen. Wie viele Trockenmonate erscheinen, und was wird aus dem Biom?</li>
            <li>Erhöhe bei 10 °C auf Meereshöhe die Höhe. In welcher Höhe endet der Wald?</li>
            <li>Vergrößere bei einem Mittel von 3 °C den Unterschied zwischen Sommer und Winter. Wie ändert sich die Vegetationszeit?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was kennzeichnet ein Biom?",
        choices: [
          "Eine Liste der Arten, die in einem Land vorkommen",
          "Ein ganzer Kontinent mit all seinen Ökosystemen",
          "Ein einzelnes Ökosystem mit scharfen natürlichen Grenzen",
          "Ein Vegetationstyp samt Tierwelt, der überall dort wiederkehrt, wo das Klima ähnlich ist",
        ],
        answer: 3,
        explain:
          "Biome erkennt man an der Wuchsform der vorherrschenden Pflanzen. Die Arten unterscheiden sich von Kontinent zu Kontinent; Aussehen und Klima sind gleich.",
      },
      {
        q: "Wann gilt ein Monat im Klimadiagramm nach Walter und Lieth als arid?",
        choices: [
          "Wenn seine Mitteltemperatur über 20 °C liegt",
          "Wenn die Niederschlagskurve unter der Temperaturkurve liegt",
          "Wenn in ihm weniger als 100 mm Regen fallen",
          "Wenn die Temperaturkurve im Winter unter den Gefrierpunkt sinkt",
        ],
        answer: 1,
        explain:
          "Die Skalen sind so gewählt, dass 10 °C zu 20 mm passen. Niederschlag unter der Temperaturkurve heißt: Es kann mehr Wasser verdunsten, als fällt.",
      },
      {
        q: "Zwei Orte haben dieselbe Jahrestemperatur und denselben Jahresniederschlag, aber einer hat trockene Sommer und feuchte Winter. Was erwartest du dort?",
        choices: [
          "Immergrüne Hartlaubgewächse, die die Sommerdürre überstehen",
          "Genau dieselbe Vegetation wie am anderen Ort, bis in jede Einzelheit",
          "Tundra, weil die Pflanzen im Winter nicht wachsen können",
          "Tropischen Regenwald, weil die Winter feucht sind",
        ],
        answer: 0,
        explain:
          "Regen außerhalb der warmen Jahreszeit nützt dem Wachstum weniger. Sommerdürre begünstigt kleine, derbe, immergrüne Blätter: den mediterranen Typ.",
      },
      {
        q: "Du steigst 2.000 m einen Berg hinauf. Um etwa wie viel sinkt die Mitteltemperatur?",
        choices: ["um etwa 2 °C", "um etwa 6,5 °C", "um etwa 13 °C", "um etwa 26 °C"],
        answer: 2,
        explain:
          "Etwa 6,5 °C je 1.000 m, also 13 °C für 2.000 m. Etwa so weit liegen die Jahresmittel von München und Longyearbyen auf Spitzbergen auseinander, nach neueren Mittelwerten rund 14 °C.",
      },
      {
        q: "Kakteen in Amerika und manche Wolfsmilchgewächse in Afrika sehen sich sehr ähnlich, gehören aber zu verschiedenen Pflanzenfamilien. Das ist ein Beispiel für …",
        choices: [
          "Sukzession",
          "Konvergenz",
          "Mutualismus",
          "Konkurrenzausschluss",
        ],
        answer: 1,
        explain:
          "Ähnliche Selektion in ähnlichen Wüsten hat dieselbe Lösung zweimal unabhängig hervorgebracht: wasserspeichernde Sprosse und Dornen.",
      },
    ],
  },

  /* ================================================================ */
  succession: {
    Theory: () => (
      <>
        <h2>Lebensgemeinschaften lösen einander ab</h2>
        <p>
          Ein Lavastrom erkaltet, ein Gletscher zieht sich zurück, ein Bauer gibt einen Acker auf. In
          jedem Fall sind die ersten Pflanzen, die ankommen, nicht die, die ein Jahrhundert später dort
          stehen. Der geordnete Wandel der Arten eines Ortes im Lauf der Zeit heißt
          <strong> Sukzession</strong>.
        </p>

        <h2>Primäre Sukzession: Beginn bei null</h2>
        <p>
          Die <strong>primäre Sukzession</strong> beginnt auf Flächen ohne Boden und ohne lebende
          Reste: frische Lava, eine neue Sanddüne, Fels, den ein schmelzender Gletscher freigibt. Sie
          verläuft langsam, weil erst Boden entstehen muss.
        </p>
        <ul>
          <li>
            <strong>Pionierarten</strong> kommen an: Flechten und Moose, die sich an nacktem Fels
            halten, Austrocknung ertragen und fast nichts brauchen. Säuren der Flechten und Frost
            brechen die Gesteinsoberfläche auf; tote Pioniere liefern den ersten Humus.
          </li>
          <li>
            Gräser und Kräuter wurzeln im dünnen Boden. Pflanzen mit stickstofffixierenden Bakterien,
            etwa Erle oder Silberwurz, sind früh oft wichtig, weil Neuland fast keinen Stickstoff
            enthält.
          </li>
          <li>Sträucher und schnellwüchsige, lichtbedürftige Bäume (Birke, Weide, Kiefer) folgen.</li>
          <li>
            Unter ihrem Kronendach wachsen Keimlinge schattenverträglicher Bäume (Buche, Tanne, Fichte)
            heran und lösen sie schließlich ab, weil die Keimlinge der Pioniere selbst im Schatten
            nicht aufkommen.
          </li>
        </ul>
        <p>
          In der Glacier Bay in Alaska hat sich das Eis seit den 1790er-Jahren um etwa 100 km
          zurückgezogen, und man weiß, wo sein Rand zu verschiedenen Zeiten lag. Wer vom Eis zur
          Mündung der Bucht wandert, durchläuft zwei Jahrhunderte Sukzession: nackten Schotter, Teppiche
          von Silberwurz, Erlengebüsch, Fichtenwald. Die Vulkaninsel Surtsey, die 1963 vor Island aus
          dem Meer stieg, wird seit ihrer ersten Pflanze, gefunden 1965, beobachtet.
        </p>

        <h2>Sekundäre Sukzession: Neubeginn</h2>
        <p>
          Wo eine Lebensgemeinschaft zerstört wird, der Boden aber bleibt, mit seinen Samen, Wurzeln
          und Bodenlebewesen, folgt die <strong>sekundäre Sukzession</strong>, und sie verläuft viel
          schneller. Ein aufgegebener Acker in Mitteleuropa ist im ersten Sommer von einjährigen
          Wildkräutern bedeckt, nach wenigen Jahren von ausdauernden Gräsern und Stauden, nach ein bis
          zwei Jahrzehnten von Brombeere, Schlehe und Birke und nach fünfzig Jahren von jungem Wald.
          Dasselbe geschieht nach einem Brand, einem Sturm oder einem Kahlschlag.
        </p>

        <h2>Warum Arten einander ablösen</h2>
        <p>
          Frühe Ankömmlinge verändern den Standort oft so, dass es den nächsten hilft (mehr Boden, mehr
          Stickstoff, Schatten und Schutz); das ist <strong>Förderung</strong>. Manchmal bewirken sie
          das Gegenteil, und eine dichte Grasnarbe hält Baumkeimlinge über Jahrzehnte fern
          (<strong>Hemmung</strong>). Oft liegt es schlicht an der Lebensweise: Pioniere verbreiten
          sich weit und wachsen schnell, brauchen aber Licht, während späte Arten sich langsam
          ausbreiten, langsam wachsen, Schatten ertragen und lange leben.
        </p>

        <h2>Gibt es einen Endpunkt?</h2>
        <p>
          Anfang des 20. Jahrhunderts vertrat der amerikanische Botaniker Frederic Clements die Ansicht, die Sukzession
          führe zu einer einzigen, vom Klima bestimmten stabilen Schlussgesellschaft, der
          <strong> Klimax</strong>, und er verglich die Lebensgemeinschaft mit einem Organismus, der
          heranwächst. Sein Zeitgenosse Henry Gleason hielt dagegen, jede Art reagiere für sich auf die
          Bedingungen, und Gemeinschaften seien lockerere Ansammlungen. Die heutige Ökologie steht
          überwiegend auf Gleasons Seite. Die Klimaxgesellschaft ist eine nützliche Vereinfachung,
          &bdquo;was hier wüchse, wenn nichts dazwischenkäme&ldquo;, aber es kommt immer etwas
          dazwischen.
        </p>
        <p>
          Stürme, Brände, Hochwasser, Insektenkalamitäten und umstürzende alte Bäume sind
          <strong> Störungen</strong>, und sie setzen immer wieder Teilflächen einer Landschaft zurück.
          Ein Naturwald ist deshalb ein Mosaik aus Flächen verschiedenen Alters. Viele Arten brauchen
          die frühen Stadien. Manche Ökosysteme sind auf Störung geradezu angewiesen: Die
          Drehkiefern von Yellowstone tragen mit Harz verschlossene Zapfen, die sich in der Hitze
          eines Feuers öffnen, und nach den großen Bränden von 1988 liefen auf den verbrannten Flächen
          Keimlinge zu Tausenden auf.
        </p>
        <div className="callout note">
          <span className="co-title">&bdquo;Das Gleichgewicht der Natur&ldquo;</span>
          <p>
            Die Wendung legt nahe, ein ungestörtes Ökosystem bleibe, wie es ist. Lange Messreihen
            zeigen etwas anderes: Populationen schwanken, Klimate verschieben sich, Arten kommen und
            verschwinden. Bestand hat meist das Muster, in dem Verluste auf einer Fläche durch
            Nachwachsen auf einer anderen ausgeglichen werden, und kein fester Zustand. Eine verwandte
            Idee, nach der die Vielfalt bei mittlerer Störungshäufigkeit am höchsten ist, passt auf
            manche Gemeinschaften gut (sie wurde zuerst für Tropenwälder und Korallenriffe
            vorgeschlagen) und auf andere gar nicht. Behandle sie also als Hypothese, die zu prüfen
            ist, nicht als Gesetz.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Dreihundert Jahre auf einer Fläche",
      intro: (
        <>
          <p>
            Eine Fläche aus 400 Zellen. Jede Zelle trägt ein Stadium, vom nackten Fels bis zum
            Schlusswald, und geht jedes Jahr mit einer festen Wahrscheinlichkeit ins nächste über: hoch
            für Boden, der von Kräutern bedeckt wird, niedrig für Pionierbäume, die dem Schlusswald
            weichen, sehr niedrig für Fels, auf dem Boden entsteht. Brände treten zufällig im
            gewählten mittleren Abstand auf und setzen einen Streifen der Fläche auf nackten Boden
            zurück. Das Diagramm zeigt den Anteil jedes Stadiums im Zeitverlauf. &bdquo;Neuer
            Lauf&ldquo; zieht eine neue zufällige Geschichte; dieselbe Laufnummer spielt stets dieselbe
            ab.
          </p>
          <ul>
            <li>Starte nach einem Brand ohne weitere Brände. In welchem Jahr ist der Schlusswald erstmals das verbreitetste Stadium?</li>
            <li>Starte stattdessen von nacktem Fels. Wie viel später kommt der Wald, und welches Stadium verursacht die Verzögerung?</li>
            <li>Stell einen Brand etwa alle 50 Jahre ein, dann alle 10. Was wird aus dem Schlusswald?</li>
            <li>Bei welchem Brandabstand bedecken die meisten Stadien zugleich 5 % oder mehr der Fläche?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was unterscheidet primäre von sekundärer Sukzession?",
        choices: [
          "Die primäre Sukzession ist schneller, weil nichts im Weg ist",
          "Die primäre Sukzession beginnt ohne Boden; die sekundäre mit vorhandenem Boden",
          "An der primären Sukzession sind Pflanzen beteiligt, an der sekundären Tiere",
          "Die primäre Sukzession läuft an Land ab, die sekundäre im Wasser",
        ],
        answer: 1,
        explain:
          "Auf Lava oder Gletscherschotter muss erst Boden entstehen, was Jahrhunderte dauern kann. Nach einem Brand oder auf einem aufgegebenen Acker sind Boden, Samen und Wurzeln noch da.",
      },
      {
        q: "Welche Eigenschaften machen eine gute Pionierart aus?",
        choices: [
          "Schattenverträgliche Keimlinge, langsames Wachstum, ein langes Leben",
          "Große Samen, die nahe der Mutterpflanze zu Boden fallen",
          "Leichte, weit fliegende Samen oder Sporen, schnelles Wachstum, Unempfindlichkeit gegen raue Bedingungen",
          "Ein Bedarf an tiefem, stickstoffreichem Boden und gleichmäßiger Feuchte",
        ],
        answer: 2,
        explain:
          "Pioniere müssen zuerst da sein und mit kahlem, ungeschütztem Boden zurechtkommen. Sie bezahlen dafür mit ihrem Lichtbedarf, weshalb sie später abgelöst werden.",
      },
      {
        q: "Warum treten Erlen und andere Pflanzen mit stickstofffixierenden Bakterien auf Neuland oft früh auf?",
        choices: [
          "Sie können ganz ohne Wasser wachsen",
          "Sie brauchen mehr Schatten als andere Pflanzen",
          "Sie keimen nur, nachdem ein Feuer durchgezogen ist und die Konkurrenz beseitigt hat",
          "Neuland enthält fast keinen Stickstoff, und sie bringen ihre Versorgung mit",
        ],
        answer: 3,
        explain:
          "Fels und Schotter enthalten Mineralstoffe, aber kaum Stickstoff. Pflanzen mit fixierenden Partnern sind darin vom Boden unabhängig und reichern ihn für die Nachfolger an.",
      },
      {
        q: "Wie sehen die meisten Ökologinnen und Ökologen die Idee der Klimaxgesellschaft heute?",
        choices: [
          "Als nützliche Vereinfachung; Störungen halten Landschaften als Mosaik von Stadien",
          "Als Naturgesetz, dem jedes Ökosystem genau gehorcht",
          "Als Zustand, der überall binnen etwa zehn Jahren erreicht wird, in jedem Klima der Erde",
          "Als Beweis, dass sich Gemeinschaften wie einzelne Organismen verhalten",
        ],
        answer: 0,
        explain:
          "Die Klimax beschreibt, wohin die Sukzession ohne Eingriffe liefe. Wirkliche Landschaften werden immer wieder fleckenweise zurückgesetzt, und das Klima selbst ändert sich.",
      },
      {
        q: "Drehkiefern tragen Zapfen, die sich erst in der Hitze eines Feuers öffnen. Was legt das nahe?",
        choices: [
          "Feuer gehört seit sehr langer Zeit regelmäßig zu ihrer Umwelt",
          "Feuer ist stets eine Katastrophe, von der sich solche Wälder gar nicht erholen",
          "Die Kiefern legten die Brände, um ihre Samen zu verbreiten",
          "Brände gibt es in dieser Region erst seit der modernen Forstwirtschaft",
        ],
        answer: 0,
        explain:
          "Eine solche Anpassung lohnt sich nur, wenn Brände über viele Generationen verlässlich wiederkehren. Für diese Wälder gehört Feuer zum Kreislauf; es startet die Sukzession neu.",
      },
    ],
  },
};

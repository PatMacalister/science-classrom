import type { LessonContentDe } from "../localize";

export const unit6De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "energy-balance": {
    Theory: () => (
      <>
        <h2>Licht hinein, Wärme hinaus</h2>
        <p>
          Die Erde ist vom Vakuum des Weltraums umgeben, also kann sie Energie nur durch Strahlung austauschen.
          Sie empfängt Sonnenlicht und sendet Infrarot aus. Schluckt sie mehr, als sie abgibt, erwärmt sie
          sich; gibt sie mehr ab, kühlt sie ab. Ihre Temperatur pendelt sich dort ein, wo beides im
          Gleichgewicht ist — dieselbe Buchführung wie bei einem Topf auf dem Herd, im Maßstab eines Planeten.
        </p>
        <p>
          <strong>Hinein:</strong> Die Solarkonstante S₀ = 1361 W/m² fällt auf die Scheibe der Erde, verteilt
          sich aber auf die ganze Kugel, deren Fläche viermal so groß ist wie die der Scheibe, also beträgt der
          Mittelwert 340 W/m². Ein Anteil α ≈ 0,30, die planetare <strong>Albedo</strong>, wird von Wolken,
          Eis, Wüsten und der Luft selbst zurückgeworfen. Geschluckt wird
        </p>
        <div className="formula">
          geschluckt = S₀ × (1 − α) ÷ 4 ≈ 240 W/m²
        </div>
        <p>
          <strong>Hinaus:</strong> Jeder Körper strahlt entsprechend seiner Temperatur. Ein idealer Strahler
          der absoluten Temperatur T sendet σT⁴ Watt pro Quadratmeter aus (das Stefan-Boltzmann-Gesetz, mit
          σ = 5,67 × 10⁻⁸ W/(m²·K⁴)), bei Wellenlängen, die T vorgibt: etwa 0,5 µm für die 5800 K heiße Sonne,
          etwa 10 µm — Wärmestrahlung im Infrarot — für die Erde.
        </p>

        <h2>Ein Planet ohne Treibhaus wäre gefroren</h2>
        <p>Setz beides gleich und löse nach der Temperatur auf, bei der die Erde als nackter Fels im Gleichgewicht wäre:</p>
        <div className="formula">
          Tₑ = [S₀ (1 − α) ÷ (4σ)]^¼ ≈ 255 K = −18 °C
          <span className="note">die effektive Strahlungstemperatur: so sieht die Erde vom All aus</span>
        </div>
        <p>
          Die mittlere Oberflächentemperatur beträgt aber etwa +15 °C (288 K). Der Unterschied von 33 °C ist der
          <strong> Treibhauseffekt</strong>, und er ist natürlich: Ohne ihn gäbe es keine flüssigen Ozeane und
          sehr wahrscheinlich kein Leben.
        </p>

        <h2>Wie der Treibhauseffekt funktioniert</h2>
        <p>
          Die Hauptgase der Luft, Stickstoff und Sauerstoff, sind für Sonnenlicht wie für Infrarot durchlässig.
          Moleküle aus drei oder mehr Atomen — Wasserdampf, Kohlendioxid, Methan, Lachgas und Ozon — lassen
          sich von Infrarotlicht in Schwingung versetzen, schlucken es deshalb bei bestimmten Wellenlängen und
          senden es in alle Richtungen wieder aus. Sonnenlicht geht weitgehend ungehindert durch sie hindurch,
          die ausgehende Infrarotstrahlung des Planeten nicht. Ein Teil der geschluckten Energie wird nach unten
          zurückgestrahlt, sodass die Oberfläche Sonnenschein <em>und</em> Infrarot vom Himmel empfängt und
          wärmer sein muss, um alles loszuwerden.
        </p>
        <p>
          Das einfachste Modell ist eine einzige Atmosphärenschicht, durchlässig für Sonnenlicht, die einen
          Anteil ε der Infrarotstrahlung des Bodens schluckt. Bilanziert man Schicht und Oberfläche, ergibt sich
        </p>
        <div className="formula">
          Tₛ = Tₑ × [2 ÷ (2 − ε)]^¼
          <span className="note">ε = 0 ergibt Tₛ = Tₑ; ε = 0,78 ergibt etwa 288 K, den tatsächlichen Mittelwert der Erde</span>
        </div>
        <p>
          Ein treueres Bild: Die Erde strahlt nicht vom Boden ins All ab, sondern im Mittel aus etwa 5–6 km
          Höhe, wo die Luft etwa 255 K hat. Mehr Treibhausgas macht die Luft undurchsichtiger, also rückt die
          Höhe, aus der Infrarot entweicht, nach oben, wo es kälter ist und weniger abgestrahlt wird. Der
          Planet gibt dann weniger ab, als er schluckt, und erwärmt sich, bis die neue, höhere
          Abstrahlhöhe wieder 255 K hat — was bei unverändertem Temperaturgradienten von 6,5 °C/km eine
          wärmere Oberfläche bedeutet.
        </p>

        <h2>Die Bilanz im Einzelnen</h2>
        <table>
          <thead>
            <tr>
              <th>Strom (globales Mittel)</th>
              <th>W/m²</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Sonnenlicht am Oberrand der Atmosphäre</td><td>340</td></tr>
            <tr><td>Ins All zurückgeworfen (Wolken, Boden, Luft)</td><td>100</td></tr>
            <tr><td>Von der Atmosphäre / vom Boden geschluckt</td><td>80 / 160</td></tr>
            <tr><td>Infrarotabstrahlung des Bodens</td><td>etwa 398</td></tr>
            <tr><td>Infrarot von der Atmosphäre zurück zum Boden</td><td>etwa 342</td></tr>
            <tr><td>Wärme nach oben durch Verdunstung / durch warme Luft</td><td>etwa 82 / 20</td></tr>
            <tr><td>Infrarot ins All</td><td>etwa 239</td></tr>
          </tbody>
        </table>
        <p>
          Hinein und hinaus gleichen sich fast aus, aber nicht ganz: Satelliten und der steigende Wärmeinhalt
          der Ozeane zeigen, dass die Erde derzeit etwa 1 W/m² mehr aufnimmt, als sie abgibt. Dieses
          Ungleichgewicht ist die Erwärmung des Planeten.
        </p>
        <div className="callout note">
          <span className="co-title">Wasserdampf: das stärkste Treibhausgas, aber nicht der Regler</span>
          <p>
            Wasserdampf trägt den größten Anteil zum natürlichen Treibhauseffekt bei. Seine Menge wird aber von der
            Temperatur bestimmt (Lektion 1.1): Überschüssiger Dampf regnet binnen Tagen aus. CO₂ bleibt Jahrhunderte
            in der Atmosphäre, also bestimmt es die Temperatur, und der Wasserdampf folgt und verstärkt die
            Änderung — die Wasserdampf-Rückkopplung aus Lektion 6.3.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Ein Planet mit einer Schicht",
      intro: (
        <>
          <p>
            Ein Planet mit einer Oberfläche und einer einzigen Atmosphärenschicht. Stell die Albedo ein (wie viel
            Sonnenlicht er zurückwirft), die Treibhausstärke ε (wie viel vom Infrarot des Bodens die Schicht
            schluckt) und das Sonnenlicht. Die Pfeile zeigen die Energieströme in W/m²; der Planet erwärmt sich oder
            kühlt ab, bis das, was ins All geht, dem Geschluckten entspricht, mit einer Wärmekapazität, durch
            die die Anpassung einige simulierte Jahrzehnte dauert. Eine einzige Schicht ist das einfachste
            Modell, das den Treibhauseffekt zeigt; es kann nicht alles nachbilden (es endet bei etwa 303 K,
            während die dichte Atmosphäre der Venus 737 K erreicht).
          </p>
          <ul>
            <li>Stell ε = 0 ein. Welche Temperatur erreicht eine nackte Erde?</li>
            <li>Finde das ε, das die heutigen 15 °C ergibt. Erhöhe es dann um 0,02. Um wie viel erwärmt sich der Planet?</li>
            <li>Erhöhe die Albedo auf 0,6, als wäre die Erde mit Eis bedeckt. Was passiert?</li>
            <li>Beobachte während der Anpassung die ausgehende Infrarotstrahlung: Gewinnt oder verliert der Planet Energie?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Die Solarkonstante beträgt 1361 W/m² und die Albedo der Erde 0,30. Wie viel Sonnenlicht schluckt die Erde, gemittelt über ihre ganze Oberfläche, in W/m²?",
        answer: 238.2,
        unit: "W/m²",
        tolerancePct: 2,
        hint: "S₀ × (1 − α) ÷ 4.",
        explain: "1361 × 0,70 ÷ 4 = 238,2 W/m². Der Faktor 4 ist das Verhältnis der Kugeloberfläche zur Scheibe, die sie der Sonne zuwendet.",
      },
      {
        prompt: "Welche Temperatur in Kelvin muss ein idealer Strahler haben, um 238,2 W/m² abzustrahlen? Nimm σ = 5,67 × 10⁻⁸ W/(m²·K⁴).",
        answer: 254.6,
        unit: "K",
        tolerancePct: 1,
        hint: "T = (238,2 ÷ σ)^¼. Zieh zweimal die Quadratwurzel.",
        explain: "238,2 ÷ 5,67 × 10⁻⁸ = 4,20 × 10⁹, und die vierte Wurzel daraus ist 254,6 K, etwa −18,6 °C. So sieht die Erde vom All aus.",
      },
      {
        prompt: "Im Ein-Schicht-Modell gilt Tₛ = Tₑ × [2 ÷ (2 − ε)]^¼. Wie hoch ist die Oberflächentemperatur in Kelvin für Tₑ = 255 K und ε = 0,78?",
        answer: 288.6,
        unit: "K",
        tolerancePct: 1,
        hint: "2 ÷ (2 − 0,78) = 1,639; zieh die vierte Wurzel und multipliziere mit 255.",
        explain: "1,639^¼ = 1,1316, und 255 × 1,1316 ≈ 288,6 K, etwa 15 °C — die mittlere Oberflächentemperatur der Erde.",
      },
    ],
    quiz: [
      {
        q: "Warum teilt man die Solarkonstante durch 4, um das mittlere geschluckte Sonnenlicht der Erde zu bekommen?",
        choices: [
          "Weil nur ein Viertel des Sonnenlichts sichtbar ist",
          "Weil das Sonnenlicht auf eine Scheibe fällt, sich aber auf eine Kugel mit der vierfachen Fläche der Scheibe verteilt",
          "Weil die Sonne nur ein Viertel des Tages scheint",
          "Weil die Atmosphäre drei Viertel schluckt",
        ],
        answer: 1,
        explain:
          "Die Erde fängt Sonnenlicht mit ihrem Querschnitt πR² auf, hat aber eine Oberfläche von 4πR², auf die sie es Tag und Nacht verteilt.",
      },
      {
        q: "Ohne jeden Treibhauseffekt läge die Mitteltemperatur der Erde bei etwa…",
        choices: ["+15 °C", "0 °C", "−18 °C", "−100 °C"],
        answer: 2,
        explain:
          "Setzt man geschlucktes Sonnenlicht und σT⁴ gleich, ergeben sich etwa 255 K, −18 °C. Der natürliche Treibhauseffekt macht den Unterschied zu +15 °C.",
      },
      {
        q: "Warum sind Stickstoff und Sauerstoff keine Treibhausgase?",
        choices: [
          "Ihre zweiatomigen Moleküle schlucken kaum Wärmestrahlung, also geht sie durch sie hindurch",
          "Sie sind in der Atmosphäre zu selten",
          "Sie schlucken stattdessen Sonnenlicht",
          "Sie kommen nur in Bodennähe vor",
        ],
        answer: 0,
        explain:
          "Um Infrarot zu schlucken, braucht ein Molekül Schwingungen, die seine Ladungsverteilung ändern. Moleküle wie H₂O, CO₂ und CH₄ haben sie, N₂ und O₂ nicht.",
      },
      {
        q: "Mehr CO₂ hebt die Höhe an, aus der die Erde ins All abstrahlt. Warum erwärmt das die Oberfläche?",
        choices: [
          "Höhere Luft ist näher an der Sonne",
          "CO₂ wirft Sonnenlicht nach unten",
          "CO₂ erzeugt chemisch Wärme",
          "Die höhere Schicht ist kälter und strahlt weniger ab, also nimmt der Planet mehr auf, als er abgibt, bis er sich erwärmt hat",
        ],
        answer: 3,
        explain:
          "Wenn weniger Infrarot entweicht, hat die Bilanz einen Überschuss. Die ganze Troposphäre erwärmt sich, bis die neue Abstrahlhöhe so viel abgibt, wie geschluckt wird.",
      },
      {
        q: "Wasserdampf trägt am meisten zum natürlichen Treibhauseffekt bei. Warum nennt man trotzdem CO₂ den „Regler“?",
        choices: [
          "CO₂ schluckt pro Molekül stärker als alles andere",
          "Die Menge des Wasserdampfs wird von der Temperatur bestimmt, und er regnet in Tagen aus, während CO₂ Jahrhunderte bleibt und die Temperatur bestimmt",
          "Es gibt mehr CO₂ als Wasserdampf",
          "Wasserdampf schluckt kein Infrarot",
        ],
        answer: 1,
        explain:
          "Wasserdampf reagiert auf die Temperatur und verstärkt Änderungen. Langlebige Gase wie CO₂ entscheiden, wohin die Temperatur geht.",
      },
    ],
  },

  /* ================================================================ */
  "climate-zones-and-oceans": {
    Theory: () => (
      <>
        <h2>Wetter und Klima</h2>
        <p>
          Wetter ist, was an einem bestimmten Tag geschieht. <strong>Klima</strong> ist die Statistik des
          Wetters über einen langen Zeitraum, nach Übereinkunft 30 Jahre: die Mittelwerte, die typischen
          Schwankungen und wie oft Extreme auftreten. &bdquo;Klima ist, was man erwartet, Wetter ist, was man
          bekommt.&ldquo; Eine kalte Woche sagt nichts über das Klima; dreißig Jahre Temperaturen schon.
        </p>
        <p>
          Die klassische Darstellung des Klimas eines Ortes ist das <strong>Klimadiagramm</strong>: die
          Mitteltemperatur jedes Monats als Linie und der mittlere Niederschlag jedes Monats als Balken. Um 1900
          ordnete der in Russland geborene deutsche Klimatologe Wladimir Köppen die Welt anhand solcher Daten in fünf Hauptgruppen,
          die bis heute verwendet werden: <strong>A</strong> tropisch (jeder Monat über 18 °C), <strong>B</strong>
          trocken (mehr Verdunstung als Regen), <strong>C</strong> gemäßigt (milde Winter), <strong>D</strong>
          kontinental (kalte Winter), <strong>E</strong> polar (selbst der wärmste Monat unter 10 °C).
        </p>

        <h2>Was ein Klima bestimmt</h2>
        <ul>
          <li>
            Die <strong>Breite</strong> bestimmt den Sonnenschein und die Ausprägung der Jahreszeiten (Lektion
            0.2) und setzt einen Ort in einen der Windgürtel aus Lektion 2.3: nass unter der ITCZ, trocken unter
            den subtropischen Hochs, wechselhaft in den Westwinden.
          </li>
          <li>
            Die <strong>Entfernung zum Meer</strong> bestimmt die Schwankung. Wasser erwärmt sich langsam und kühlt
            langsam ab, darum haben Küstenorte milde Winter und kühle Sommer (ein <em>maritimes</em> Klima),
            während das Innere der Kontinente stark schwankt. Brest in der Bretagne hat eine Jahresschwankung
            von nur etwa 10 °C zwischen kältestem und wärmstem Monat; Berlin etwa 19 °C; Jakutsk in Ostsibirien,
            etwa auf der Breite der Shetlandinseln, fast 60 °C, von −39 °C im Januar bis +19 °C im Juli.
          </li>
          <li>
            Der <strong>vorherrschende Wind</strong> entscheidet, ob der Einfluss des Meeres an Land kommt.
            Westeuropa bekommt den Atlantik mit den Westwinden; die Ostküsten der Kontinente in gleicher Breite
            bekommen Luft vom Land und sind viel kontinentaler.
          </li>
          <li>Die <strong>Höhe</strong>: etwa 6,5 °C kälter pro Kilometer nach oben (Lektion 0.1).</li>
          <li>
            <strong>Gebirge</strong> wringen auf ihrer Luvseite Regen aus der Luft und lassen dahinter einen
            trockenen <em>Regenschatten</em> — mit dem Föhn aus dem Wolkenatlas als warmem, trockenem Fallwind.
          </li>
        </ul>

        <h2>Die Ozeane als Wärmeförderband</h2>
        <p>
          Die Ozeane speichern weit mehr Wärme als die Luft — die obersten 3 m des Meeres so viel wie die ganze
          Atmosphäre —, und ihre Strömungen tragen sie über den Globus. Windgetriebene Wirbel umkreisen jedes
          Ozeanbecken: Warme Strömungen fließen an den Westrändern der Ozeane polwärts (der Golfstrom, der
          Kuroshio), kalte an den Osträndern äquatorwärts (der Kanarenstrom, der Humboldtstrom vor Peru, der
          Benguelastrom vor Südwestafrika). Darunter sinkt kaltes, salziges Wasser im Nordatlantik und rund um
          die Antarktis ab und breitet sich in einer langsamen Umwälzbewegung, die Jahrhunderte braucht, durch
          die Tiefsee aus.
        </p>
        <p>
          Der Golfstrom und seine Fortsetzung, der Nordatlantikstrom, machen zusammen mit den Westwinden, die
          die Wärme des Ozeans an Land bringen, Nordwesteuropa viel milder als Ostkanada in gleicher Breite:
          Der Hafen von Bergen bleibt eisfrei, während die Küste Labradors zufriert. Kalte Strömungen bewirken
          das Gegenteil: Sie kühlen die Luft darüber von unten, machen sie stabil, und so sind die Küsten neben
          ihnen neblig, aber extrem trocken — die Atacama und die Namib sind Küstenwüsten.
        </p>

        <h2>El Niño: der Ozean schwappt</h2>
        <p>
          Normalerweise schieben die Passate warmes Oberflächenwasser westwärts über den tropischen Pazifik und
          stauen es bei Indonesien auf, wo es heftigen Regen speist, während vor Peru kaltes Wasser aufquillt.
          Alle zwei bis sieben Jahre schwächen sich die Passate ab, das warme Wasser schwappt nach Osten zurück,
          und der Regen folgt ihm: ein <strong>El Niño</strong>. Er bringt der Küste von Peru und Ecuador
          Überschwemmungen, Indonesien und Ostaustralien Dürre und verschiebt Wettermuster bis nach
          Nordamerika. Weil der tropische Pazifik zusätzliche Wärme an die Luft abgibt, steigt die globale
          Mitteltemperatur im Jahr nach einem starken El Niño typischerweise um etwa 0,1–0,2 °C. Die
          Gegenphase mit stärkeren Passaten und kälterem Ostpazifik heißt <strong>La Niña</strong>. Zusammen
          bilden sie die El-Niño-Südliche-Oszillation (ENSO), die größte Schwankung des Erdklimas von Jahr zu
          Jahr, und sie lässt sich mehrere Monate im Voraus vorhersagen.
        </p>
      </>
    ),
    lab: {
      title: "Eine Stadt platzieren",
      intro: (
        <>
          <p>
            Setz eine Stadt irgendwo auf einen gedachten Kontinent: Wähle ihre Breite (südlich des Äquators
            geht auch), ihre Entfernung von der Westküste, ob der vorherrschende Wind vom Meer herein- oder vom
            Land hinausweht, ihre Höhe und die Meeresströmung an der Küste. Das Klimadiagramm zeigt ihre
            Monatstemperaturen und Niederschläge, dazu die Köppen-Gruppe. Das Modell besteht aus einfachen
            Regeln, die aus echten Klimadaten gewonnen sind — die richtige Form und ungefähr die richtige
            Größe, kein Atlas. Die Vorlagen sind echten Städten nachempfunden.
          </p>
          <ul>
            <li>Beginne mit der Küste wie Brest und verschiebe dieselbe Stadt dann 2000 km ins Landesinnere. Was passiert mit der Schwankung?</li>
            <li>Setz eine Stadt auf 25° an eine kalte Strömung. Warum ist sie eine Wüste?</li>
            <li>Verschiebe eine Stadt von 50° N nach 50° S. Welcher Monat ist jetzt der wärmste?</li>
            <li>Heb eine tropische Stadt auf 2500 m. In welche Klimagruppe fällt sie?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was ist der Unterschied zwischen Wetter und Klima?",
        choices: [
          "Wetter betrifft die Temperatur, Klima den Regen",
          "Klima ist die langjährige Statistik des Wetters, meist über 30 Jahre",
          "Klima ist die Wettervorhersage fürs nächste Jahr",
          "Es gibt keinen Unterschied",
        ],
        answer: 1,
        explain: "Wetter ist ein einzelner Tag; Klima sind die Mittelwerte, Schwankungen und Extreme über Jahrzehnte.",
      },
      {
        q: "Warum hat Jakutsk in Sibirien eine Jahresschwankung der Temperatur von fast 60 °C, Brest an der Atlantikküste aber nur etwa 10 °C?",
        choices: [
          "Jakutsk liegt viel höher",
          "Brest liegt näher am Äquator",
          "Jakutsk liegt tief im Kontinent, fern vom ausgleichenden Meer, während Brest mit den Westwinden Atlantikluft bekommt",
          "Sibirien hat einen anderen Sonnenstand",
        ],
        answer: 2,
        explain:
          "Land erwärmt sich schnell und kühlt schnell ab, Wasser langsam. Fern vom Meer und mit Wind vom Land werden die Winter eisig und die Sommer heiß.",
      },
      {
        q: "Warum liegen die Atacama und die Namib direkt an der Küste?",
        choices: [
          "Kalte Meeresströmungen kühlen die Luft von unten, machen sie stabil, sodass sich keine Regenwolken bilden können",
          "Sie liegen unter der ITCZ",
          "Das Meer ist dort zu salzig, um zu verdunsten",
          "Sie liegen im Regenschatten des Ozeans",
        ],
        answer: 0,
        explain:
          "Humboldt- und Benguelastrom kühlen die unterste Luft. Kühle Luft unter warmer ist stabil: Nebel, aber fast kein Regen.",
      },
      {
        q: "Was passiert bei einem El Niño?",
        choices: [
          "Die Passate werden stärker, und Peru wird kälter",
          "Der Golfstrom bleibt stehen",
          "Der Monsunregen wandert nach Europa",
          "Die Passate schwächen sich ab, und warmes Wasser breitet sich ostwärts über den tropischen Pazifik aus, was die Regengürtel verschiebt",
        ],
        answer: 3,
        explain:
          "Mit schwächeren Passaten schwappt das Warmwasser nach Osten: Der Regen wandert in den zentralen und östlichen Pazifik, Indonesien und Australien trocknen aus, und die globale Temperatur bekommt einen vorübergehenden Schub.",
      },
      {
        q: "Was bedeutet ein „C“-Klima in der Köppen-Klassifikation?",
        choices: ["Polar", "Gemäßigt, mit milden Wintern", "Kontinental, mit kalten Wintern", "Trocken"],
        answer: 1,
        explain: "C-Klimate haben milde Winter (der kälteste Monat liegt je nach Konvention über etwa −3 °C oder 0 °C). Deutschland ist überwiegend C, der Osten geht Richtung D.",
      },
    ],
  },

  /* ================================================================ */
  "climate-change": {
    Theory: () => (
      <>
        <h2>Was gemessen wurde</h2>
        <p>
          <strong>Kohlendioxid.</strong> Fortlaufende Messungen am Mauna Loa auf Hawaii begannen 1958 bei etwa
          315 Teilen pro Million (ppm). Der Jahresmittelwert überschritt 2023 die Marke von 420 ppm und steigt
          weiter um 2–3 ppm pro Jahr. Luftbläschen im antarktischen Eis zeigen, dass CO₂ vor der
          Industrialisierung mindestens 800.000 Jahre lang zwischen etwa 180 ppm in Eiszeiten und 300 ppm in
          Warmzeiten schwankte; 1850 lag es bei etwa 280 ppm. Der heutige Wert liegt rund 50 % höher.
        </p>
        <p>
          <strong>Temperatur.</strong> Tausende Wetterstationen, Schiffe und Bojen, unabhängig voneinander von
          mehreren Forschungsgruppen ausgewertet, zeigen die globale mittlere Oberflächentemperatur im
          Jahrzehnt 2015–2024 etwa 1,2–1,3 °C über dem Mittel von 1850–1900. 2024 war nach der
          Schätzung der Weltorganisation für Meteorologie (etwa 1,55 °C) das erste Kalenderjahr mehr als
          1,5 °C darüber. Jedes der letzten vier Jahrzehnte war wärmer als jedes Jahrzehnt davor.
        </p>
        <p>
          <strong>Alles andere passt dazu.</strong> Die Ozeane nehmen den größten Teil der zusätzlichen Wärme
          auf, und ihr Wärmeinhalt steigt Jahr für Jahr; der globale Meeresspiegel stieg zwischen 1901 und 2018
          um etwa 20 cm und steigt heute um rund 4 mm pro Jahr, weil sich Wasser ausdehnt und Eis schmilzt;
          Gebirgsgletscher ziehen sich fast überall zurück; das arktische Meereis bedeckt im Spätsommer weit
          weniger Fläche als in den 1980er-Jahren.
        </p>

        <h2>Woher wir die Ursache kennen</h2>
        <ul>
          <li>
            <strong>Die Physik ist alt und gemessen.</strong> John Tyndall zeigte 1859, dass CO₂ und Wasserdampf
            Infrarot schlucken; Svante Arrhenius berechnete 1896, dass eine Verdopplung des CO₂ den Planeten um
            mehrere Grad erwärmen würde. Satelliten messen heute, wie die ausgehende Infrarotstrahlung genau bei
            den Absorptionswellenlängen des CO₂ schwächer wird, und Instrumente am Boden messen das zusätzliche
            Infrarot, das herunterkommt.
          </li>
          <li>
            <strong>Das zusätzliche CO₂ stammt von uns.</strong> Das Verbrennen fossiler Brennstoffe und das
            Roden von Wäldern setzt rund 40 Milliarden Tonnen CO₂ pro Jahr frei, etwa doppelt so viel, wie für
            den beobachteten Anstieg nötig ist; Ozean und Landpflanzen nehmen den Rest auf. Fossiler Kohlenstoff
            trägt eine eigene Isotopen-Signatur (weniger Kohlenstoff-13, kein Kohlenstoff-14), die in der
            Atmosphäre auftaucht, und der Sauerstoffgehalt der Luft sinkt, während der Kohlenstoff verbrennt.
          </li>
          <li>
            <strong>Die Fingerabdrücke passen zur Treibhauserwärmung, nicht zu den Alternativen.</strong> Die
            Strahlung der Sonne, seit 1978 aus dem All gemessen, hat nicht zugenommen. Die untere Atmosphäre
            erwärmt sich, während die Stratosphäre abkühlt — das Muster, das mehr Treibhausgas erwarten lässt,
            das Gegenteil dessen, was eine hellere Sonne bewirken würde. Die Nächte erwärmen sich schneller als
            die Tage.
          </li>
          <li>
            <strong>Modelle mit nur natürlichen Ursachen können sie nicht nachbilden.</strong> Klimamodelle, die
            nur mit Sonnen- und Vulkanänderungen gerechnet werden, verfehlen die Erwärmung seit den
            1950er-Jahren; mit den menschlichen Emissionen treffen sie sie.
          </li>
        </ul>
        <p>
          Der Weltklimarat (IPCC), der die veröffentlichte Forschung bewertet, stellte 2021 fest, dass es
          <em> eindeutig</em> ist, dass der Einfluss des Menschen Atmosphäre, Ozean und Land erwärmt hat, und
          dass die beste Schätzung der menschengemachten Erwärmung im Wesentlichen der gesamten beobachteten
          Erwärmung entspricht.
        </p>

        <h2>Antrieb und Rückkopplungen</h2>
        <p>
          Eine Änderung, die die Energiebilanz aus dem Gleichgewicht bringt, ist ein
          <strong> Strahlungsantrieb</strong>, gemessen in W/m². Für CO₂ wächst er mit dem Logarithmus der
          Konzentration:
        </p>
        <div className="formula">
          ΔF ≈ 5,35 × ln(C ÷ C₀) W/m²
          <span className="note">eine CO₂-Verdopplung ergibt etwa 3,7–3,9 W/m²; von 280 auf 420 ppm etwa 2,2 W/m²</span>
        </div>
        <p>
          Für sich allein würde dieser Antrieb den Planeten um gut 1 °C pro Verdopplung erwärmen. Das
          Klimasystem antwortet aber mit <strong>Rückkopplungen</strong>:
        </p>
        <ul>
          <li><strong>Wasserdampf</strong> (verstärkend, stark): Wärmere Luft enthält etwa 7 % mehr Dampf pro °C, selbst ein Treibhausgas.</li>
          <li><strong>Eis und Schnee</strong> (verstärkend): Schmelzen legt dunkleres Meer und Land frei und senkt die Albedo.</li>
          <li><strong>Wolken</strong> (insgesamt höchstwahrscheinlich verstärkend, und die größte Unsicherheitsquelle).</li>
          <li><strong>Temperaturgradient</strong> (dämpfend): Die obere Troposphäre erwärmt sich stärker als der Boden und strahlt mehr ab.</li>
          <li><strong>Planck-Rückkopplung</strong> (die grundlegende Dämpfung): Ein wärmerer Planet strahlt mehr ab, σT⁴.</li>
        </ul>
        <p>
          Das Ergebnis fasst die <strong>Gleichgewichts-Klimasensitivität</strong> zusammen, die endgültige
          Erwärmung bei einer CO₂-Verdopplung. Die Bewertung des IPCC von 2021 nennt als beste Schätzung 3 °C,
          wahrscheinlich zwischen 2,5 und 4 °C und sehr wahrscheinlich zwischen 2 und 5 °C. Die Spanne ist
          enger als in früheren Berichten, aber nicht null, vor allem wegen der Wolken.
        </p>

        <h2>Emissionen summieren sich</h2>
        <p>
          Eine nützliche Erkenntnis: Die globale Erwärmung steigt fast proportional zur <strong>gesamten</strong>
          seit der Industrialisierung ausgestoßenen CO₂-Menge, etwa 0,45 °C pro 1000 Milliarden Tonnen CO₂
          (wahrscheinlich 0,27–0,63 °C). Daraus folgt, dass die Erwärmung ungefähr aufhört zu steigen, wenn die
          CO₂-Nettoemissionen null erreichen — und dass jede Tonne, die bis dahin ausgestoßen wird, das Endniveau
          erhöht.
        </p>

        <h2>Was Projektionen sagen — und was nicht</h2>
        <table>
          <thead>
            <tr>
              <th>Emissionsszenario (IPCC 2021)</th>
              <th>Erwärmung 2081–2100 ggü. 1850–1900: beste Schätzung (sehr wahrscheinliche Spanne)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>sehr niedrig: CO₂-Netto-Null um 2050</td><td>1,4 °C (1,0–1,8)</td></tr>
            <tr><td>niedrig: CO₂-Netto-Null um 2075</td><td>1,8 °C (1,3–2,4)</td></tr>
            <tr><td>mittel: Emissionen bis zur Jahrhundertmitte etwa auf heutigem Stand</td><td>2,7 °C (2,1–3,5)</td></tr>
            <tr><td>hoch: Emissionen verdoppeln sich bis 2100</td><td>3,6 °C (2,8–4,6)</td></tr>
            <tr><td>sehr hoch</td><td>4,4 °C (3,3–5,7)</td></tr>
          </tbody>
        </table>
        <p>
          Projektionen sind keine Vorhersagen dessen, was geschehen wird: Sie sind &bdquo;Wenn-dann&ldquo;-Aussagen.
          Welche Zeile gilt, hängt von den Emissionen ab, und die hängen von menschlichen Entscheidungen ab, die
          kein physikalisches Modell vorhersagen kann. Die Spannen innerhalb jeder Zeile kommen von dem, was in
          der Physik unsicher bleibt, vor allem der Klimasensitivität. Projektionen sind für die globale
          Temperatur sicherer als für regionale Niederschläge, sicherer bei Hitzeextremen als bei Stürmen und
          können wenig wahrscheinliche, folgenschwere Änderungen wie eine abrupte Abschwächung der atlantischen
          Umwälzströmung nicht ausschließen. Manche Änderungen lassen sich nur langsam umkehren: Der
          Meeresspiegel wird noch Jahrhunderte steigen, selbst wenn sich die Temperaturen stabilisiert haben.
        </p>
        <div className="callout note">
          <span className="co-title">Klimawandel und Wetter</span>
          <p>
            Kein einzelnes Wetterereignis wird vom Klimawandel &bdquo;verursacht&ldquo;, aber Attributionsstudien
            vergleichen, wie wahrscheinlich ein Ereignis im heutigen Klima ist und wie wahrscheinlich es ohne die
            menschengemachte Erwärmung gewesen wäre. Bei Hitzewellen ist die Verschiebung groß und gut belegt;
            bei Starkregen ist sie in vielen Regionen deutlich, passend zu den 7 % mehr Wasserdampf pro Grad; bei
            anderen Ereignissen wie Tornados sind die Belege noch schwach. Das ist dasselbe ehrliche Denken in
            Wahrscheinlichkeiten wie in Lektion 5.3.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Von Emissionen zur Erwärmung",
      intro: (
        <>
          <p>
            Wähle einen Pfad für die globalen CO₂-Emissionen von 2025 bis 2100 — wann sie ihren Höhepunkt
            erreichen und wann, wenn überhaupt, Netto-Null — und verfolge ihn durch drei verknüpfte Schritte.
            Ein einfaches Kohlenstoff-Boxmodell macht aus Emissionen eine CO₂-Konzentration (ein Teil der
            Jahresemissionen bleibt in der Luft, während Ozean und Land einen Teil des Überschusses aufnehmen);
            die logarithmische Formel macht aus der Konzentration den CO₂-Antrieb; und die Proportionalität
            zwischen Gesamtemissionen und Erwärmung liefert die Temperatur, mit ihrer wahrscheinlichen Spanne
            schattiert. Methan und andere Gase sowie die langsamen, jahrhundertelangen Reaktionen fehlen; das
            Modell ist so abgestimmt, dass es die heutigen Werte ungefähr trifft, nicht um die IPCC-Modelle zu
            ersetzen.
          </p>
          <ul>
            <li>Halte die Emissionen auf heutigem Stand. Wo liegt die Temperatur 2100?</li>
            <li>Erreiche Netto-Null 2050. Was passiert nach diesem Jahr mit der Erwärmung?</li>
            <li>Vergleiche Netto-Null 2050 und 2080. Wie viel zusätzliche Erwärmung kosten die 30 Jahre?</li>
            <li>Beobachte die CO₂-Konzentration nach Netto-Null. Warum fällt sie langsam, während die Temperatur bleibt?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Wie groß ist mit ΔF = 5,35 × ln(C ÷ C₀) der Strahlungsantrieb, wenn CO₂ von 280 auf 420 ppm steigt, in W/m²?",
        answer: 2.17,
        unit: "W/m²",
        tolerancePct: 2,
        hint: "420 ÷ 280 = 1,5; ln 1,5 ≈ 0,405.",
        explain: "5,35 × ln(1,5) = 5,35 × 0,405 ≈ 2,17 W/m². Andere Gase und Aerosole fügen weiteren Antrieb hinzu oder ziehen ihn ab.",
      },
      {
        prompt:
          "Eine CO₂-Verdopplung ergibt einen Antrieb von 3,7 W/m². Wie groß ist bei einem Klimasensitivitätsparameter von 0,8 °C pro W/m² die endgültige Erwärmung in °C?",
        answer: 2.96,
        unit: "°C",
        tolerancePct: 3,
        hint: "ΔT = λ × ΔF.",
        explain: "0,8 × 3,7 = 2,96 °C — die beste Schätzung des IPCC für die Gleichgewichts-Klimasensitivität von etwa 3 °C.",
      },
      {
        prompt:
          "Die Erwärmung steigt um etwa 0,45 °C pro 1000 Milliarden Tonnen ausgestoßenem CO₂. Wie viel zusätzliche Erwärmung in °C würden 25 weitere Jahre mit 40 Milliarden Tonnen pro Jahr verursachen?",
        answer: 0.45,
        unit: "°C",
        tolerancePct: 2,
        hint: "25 × 40 = 1000 Milliarden Tonnen.",
        explain: "25 Jahre × 40 Gt = 1000 Gt CO₂, was etwa 0,45 °C (wahrscheinlich 0,27–0,63 °C) zur heutigen Erwärmung hinzufügt.",
      },
    ],
    quiz: [
      {
        q: "Woher wissen Forschende, dass das zusätzliche CO₂ in der Atmosphäre hauptsächlich aus der Verbrennung fossiler Brennstoffe stammt?",
        choices: [
          "Aus Satellitenfotos von Fabriken",
          "Die Kohlenstoff-Isotopen-Signatur der Atmosphäre verschiebt sich zu der fossilen Kohlenstoffs, und der Sauerstoff der Luft nimmt ab, während Kohlenstoff verbrennt",
          "Vulkane sind weniger aktiv geworden",
          "CO₂ findet sich nur über Städten",
        ],
        answer: 1,
        explain:
          "Fossiler Kohlenstoff ist an Kohlenstoff-13 verarmt und enthält kein Kohlenstoff-14; die Atmosphäre ändert sich genau in diese Richtung, und der Rückgang des O₂ passt zur Verbrennung.",
      },
      {
        q: "Welche Beobachtung spricht gegen die Sonne als Ursache der jüngsten Erwärmung?",
        choices: [
          "Die Ozeane erwärmen sich",
          "Gletscher schmelzen",
          "Die Stratosphäre kühlt ab, während die untere Atmosphäre sich erwärmt",
          "Sommer sind wärmer als Winter",
        ],
        answer: 2,
        explain:
          "Eine hellere Sonne würde die ganze Atmosphäre erwärmen. Mehr Treibhausgas erwärmt unten und kühlt die Stratosphäre — genau das wird beobachtet. Die gemessene Sonnenstrahlung ist seit 1978 auch nicht gestiegen.",
      },
      {
        q: "Warum ist Wasserdampf eine verstärkende Rückkopplung?",
        choices: [
          "Wärmere Luft enthält mehr Wasserdampf, selbst ein Treibhausgas, der die Erwärmung verstärkt",
          "Wasserdampf wirft Sonnenlicht zurück",
          "Wasserdampf verringert das CO₂",
          "Wolken kühlen den Planeten immer",
        ],
        answer: 0,
        explain: "Etwa 7 % mehr Dampf pro °C Erwärmung verdoppelt ungefähr die direkte Wirkung des CO₂ allein.",
      },
      {
        q: "Die beste Schätzung des IPCC für die Gleichgewichts-Klimasensitivität (Erwärmung bei verdoppeltem CO₂) ist…",
        choices: ["etwa 0,5 °C", "etwa 1 °C", "etwa 8 °C", "etwa 3 °C, wahrscheinlich 2,5–4 °C"],
        answer: 3,
        explain: "Die Bewertung von 2021: beste Schätzung 3 °C, wahrscheinlich 2,5–4 °C, sehr wahrscheinlich 2–5 °C. Wolken sind die Hauptquelle der verbleibenden Unsicherheit.",
      },
      {
        q: "Was ist eine Klimaprojektion?",
        choices: [
          "Eine Vorhersage des Wetters an einem bestimmten Tag im Jahr 2080",
          "Eine „Wenn-dann“-Aussage: das Klima, das folgt, wenn die Emissionen einem bestimmten Pfad folgen",
          "Eine Vermutung ohne physikalische Grundlage",
          "Dasselbe wie eine Jahreszeitenvorhersage",
        ],
        answer: 1,
        explain:
          "Projektionen hängen von Emissionsszenarien ab, die von menschlichen Entscheidungen abhängen. Die Spanne innerhalb eines Szenarios spiegelt die Unsicherheit der Physik.",
      },
    ],
  },

  /* ================================================================ */
  "forecast-challenge": {
    Theory: () => (
      <>
        <h2>Die Challenge</h2>
        <p>
          Sag zehn Tage lang jeden Abend zur selben Zeit zwei Dinge für morgen bei dir zu Hause vorher: die
          <strong> Höchsttemperatur</strong> und ob es <strong>Regen</strong> gibt (mindestens 0,2 mm in deinem
          Messer), als Wahrscheinlichkeit. Erstell die Vorhersage zuerst aus deinen eigenen Beobachtungen und
          Überlegungen und schreib sie auf. Erst dann schau dir die amtliche Vorhersage an und notiere sie
          ebenfalls. Am nächsten Abend liest du deine Instrumente ab und hältst fest, was geschah. Am Ende
          bewertest du alle drei Vorhersager: dich, die Persistenz und die Profis.
        </p>

        <h2>Dein Werkzeugkasten</h2>
        <ul>
          <li>Die <strong>Persistenz</strong> als Ausgangspunkt: Das morgige Maximum liegt oft nah am heutigen.</li>
          <li>
            Das <strong>Barometer</strong> (Lektion 3.1): Ein Fall um mehrere hPa seit dem Morgen deutet auf ein
            nahendes Tief oder eine Front — erhöhe die Regenwahrscheinlichkeit; ein stetiger Anstieg deutet auf
            schönes Wetter.
          </li>
          <li>
            Der <strong>Himmel</strong>: Sich verdichtender Cirrus und ein Halo im Westen zeigen eine Warmfront
            binnen eines Tages an; schon am späten Vormittag aufquellende Cumuli Schauer am Nachmittag; ein klarer
            Abend mit kleiner Taupunktdifferenz Nebel und einen kühlen Start.
          </li>
          <li>
            Der <strong>Wind</strong>: Ein Drehen auf West oder Nordwest hinter einer Kaltfront bringt kühlere
            Luft (auf der Südhalbkugel kommt der Kaltlufteinbruch aus Südwest oder Süd); ein Südostwind bringt in
            Mitteleuropa im Sommer oft wärmere, trockenere Luft.
          </li>
          <li>
            <strong>Wolken in der Nacht</strong>: In einer klaren Nacht kühlt der Boden schnell aus; eine bewölkte
            Nacht bleibt mild. Morgendliche Wolken oder Nebel, die sich nur langsam auflösen, drücken das Maximum.
          </li>
          <li>Die <strong>Klimatologie</strong>: Wie hoch sind für deine Stadt und deinen Monat das mittlere Maximum und die übliche Regenwahrscheinlichkeit?</li>
        </ul>

        <h2>Bewertung</h2>
        <p>
          Berechne für die Temperatur den <strong>mittleren absoluten Fehler</strong> jedes Vorhersagers: den
          Mittelwert der Abweichungen ohne Vorzeichen. Dann deine Güte gegenüber der Persistenz:
        </p>
        <div className="formula">
          Güte = 1 − MAE(du) ÷ MAE(Persistenz)
          <span className="note">über 0 schlägst du „wie heute“; die amtliche Vorhersage erreicht typisch etwa 0,4–0,6</span>
        </div>
        <p>
          Berechne für den Regen deinen Brier-Score (Lektion 5.3) über die zehn Tage und den Brier-Score eines
          Persistenz-Vorhersagers, der 100 % sagt, wenn es heute geregnet hat, und sonst 0 %. Bei nur zehn Tagen
          schwanken die Werte stark, also beurteile sie in diesem Licht — und sieh dir die Tage an, die du
          verfehlt hast: Was sagten Himmel, Barometer oder Wind, das du übersehen hast?
        </p>
        <div className="callout warn">
          <span className="co-title">Sicher beobachten</span>
          <p>
            Diese Challenge verlangt nie, dass du bei schlechtem Wetter draußen bist. Lies die Instrumente vor
            oder nach einem Gewitter ab, nie währenddessen; warte 30 Minuten nach dem letzten Donner. Fahr nicht
            los, um Unwetter zu beobachten. Und schau nie direkt in die Sonne.
          </p>
        </div>
        <p>
          Schließ mit einem kurzen Bericht ab: deine drei Bewertungen, deine beste und schlechteste Vorhersage
          und warum, und eine Sache, die die Profis offensichtlich wussten und die du aus deinem Garten nicht
          sehen konntest. Diese Lücke ist das ganze Beobachtungssystem und die Modelle aus Einheit 5, die jeden
          Tag für dich arbeiten.
        </p>
      </>
    ),
    lab: {
      title: "Bewertungsbogen üben",
      intro: (
        <>
          <p>
            Übe die Bewertung an zehn Beispieltagen. Die tatsächlichen Höchsttemperaturen und der Regen sowie
            eine amtliche Vorhersage sind eingetragen; die Persistenz wird automatisch aus dem Vortag berechnet.
            Wähle einen Tag und gib mit den Reglern deine eigene Vorhersage dafür ein. Das Diagramm zeigt den
            Fehler jedes Vorhersagers Tag für Tag, und die Anzeigen geben die mittleren absoluten Fehler und
            deine Güte gegenüber der Persistenz an.
          </p>
          <ul>
            <li>Lass deine Vorhersagen gleich der Persistenz. Wie groß ist deine Güte?</li>
            <li>Tag 4 folgte auf eine Kaltfront. Was hätte jemand vorhersagen sollen, der das Barometer steigen und den Wind rechtsdrehen sah?</li>
            <li>Kannst du die amtliche Vorhersage über alle zehn Tage schlagen?</li>
          </ul>
        </>
      ),
    },
    checklist: [
      { id: "climatology", text: "Schlag für den Monat der Challenge das mittlere Tagesmaximum und die übliche Zahl der Regentage für deine Stadt nach." },
      { id: "routine", text: "Wähle eine feste Abendzeit und halte sie alle zehn Tage ein: Thermometer, Regenmesser und Barometer ablesen, Himmel und Wind notieren." },
      { id: "own-forecast", text: "Schreib jeden Abend die morgige Höchsttemperatur und deine Regenwahrscheinlichkeit mit einer Zeile Begründung auf, bevor du irgendeine Vorhersage ansiehst." },
      { id: "official", text: "Notiere erst danach die amtliche Vorhersage für deinen Ort (zum Beispiel vom nationalen Wetterdienst) für denselben Tag." },
      { id: "verify", text: "Halte für alle zehn Tage die tatsächliche Höchsttemperatur fest und ob mindestens 0,2 mm Regen fielen." },
      { id: "safety", text: "Lies während Gewittern nichts ab, warte 30 Minuten nach dem letzten Donner, fahr nirgendwohin, um Unwetter zu beobachten, und schau nie in die Sonne." },
      { id: "scores", text: "Berechne den mittleren absoluten Temperaturfehler für dich, die Persistenz und die amtliche Vorhersage sowie deine Güte gegenüber der Persistenz." },
      { id: "rain-score", text: "Berechne den Brier-Score deiner Regenwahrscheinlichkeiten und der Persistenz-Vorhersage." },
      { id: "report", text: "Schreib einen kurzen Bericht: die Bewertungen, deine beste und schlechteste Vorhersage und warum, und was die Profis wussten, das du nicht sehen konntest." },
    ],
  },
};

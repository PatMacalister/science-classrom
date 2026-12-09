import type { LessonContentDe } from "../localize";

export const unit0De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "celestial-sphere": {
    Theory: () => (
      <>
        <h2>Eine nützliche Fiktion: der Himmel als Kugel</h2>
        <p>
          Schau in einer klaren Nacht nach oben, und die Sterne wirken, als wären sie an die
          Innenseite einer riesigen Kuppel geheftet. Das sind sie natürlich nicht: Der nächste ist
          40 Billionen Kilometer entfernt, andere tausendmal weiter. Aber alle sind so weit weg,
          dass deine Augen die Entfernungen nicht unterscheiden können — und um sich am Himmel
          zurechtzufinden, spielt das keine Rolle. Darum behält die Astronomie das alte Bild mit
          Absicht bei und nennt es die <strong>Himmelskugel</strong>: eine gedachte, riesige Kugel
          mit dir im Mittelpunkt, auf deren Innenseite jedes Objekt gemalt ist.
        </p>
        <p>
          Auf dieser Kugel gibt es nur <em>Richtungen</em>, und Richtungen misst man als Winkel.
          Zwei Winkel legen jeden Punkt fest, den du sehen kannst. Seine <strong>Höhe</strong> gibt
          an, wie weit er über dem Horizont steht, von 0° am Horizont bis 90° im{" "}
          <strong>Zenit</strong>, senkrecht über dir. Sein <strong>Azimut</strong> ist die
          Himmelsrichtung, gezählt von Norden über Osten. Einen Winkelmesser trägst du immer bei
          dir: Bei ausgestrecktem Arm deckt der kleine Finger etwa 1° ab, drei Mittelfinger etwa
          5° und eine geballte Faust etwa 10°. Der Vollmond ist nur ein halbes Grad groß — dein
          kleiner Finger verdeckt ihn mühelos.
        </p>

        <h2>Warum sich der ganze Himmel dreht</h2>
        <p>
          Schau eine Stunde lang zu, und die Kuppel dreht sich als Ganzes: Die Sterne gehen im
          Osten auf, erreichen ihren höchsten Punkt genau im Süden (von Deutschland aus gesehen)
          und gehen im Westen unter, ohne dass sich ihre Muster verändern. Da oben bewegt sich
          nichts auf diese Weise; <strong>du</strong> bewegst dich. Die Erde dreht sich einmal am
          Tag nach Osten, und der Himmel scheint sich um dieselbe Achse in die Gegenrichtung zu
          drehen.
        </p>
        <div className="formula">
          360° ÷ 24 h = 15° pro Stunde
          <span className="note">so schnell dreht sich der Himmel — anderthalb Fäuste in jeder Stunde</span>
        </div>
        <p>
          Verlängert man die Erdachse in den Raum hinaus, durchstößt sie die Himmelskugel in zwei
          Punkten, dem <strong>nördlichen und dem südlichen Himmelspol</strong>. Sie sind die
          einzigen Punkte, die sich nicht bewegen; alles andere kreist um sie. Genau zwischen ihnen,
          über dem Erdäquator, verläuft der <strong>Himmelsäquator</strong>. So wie eine Stadt eine
          geografische Breite auf der Erde hat, hat ein Stern eine <strong>Deklination</strong>{" "}
          am Himmel: seinen Winkel nördlich (+) oder südlich (−) des Himmelsäquators. Der
          Polarstern steht bei +89,3°, Sirius bei −16,7°, die Sterne des Kreuzes des Südens bei
          etwa −60°.
        </p>

        <h2>Die Höhe des Pols ist deine Breite</h2>
        <p>
          Hier kommt die nützlichste Tatsache der Astronomie mit bloßem Auge. Stell dich auf den
          Nordpol, und der nördliche Himmelspol steht genau im Zenit: Höhe 90°, Breite 90°. Stell
          dich auf den Äquator, und beide Himmelspole liegen auf dem Horizont: Höhe 0°, Breite 0°.
          Dazwischen ist die Geometrie bei jedem Schritt dieselbe: Geh ein Grad nach Süden, und der
          Pol sinkt an deinem Himmel um ein Grad, weil sich dein Horizont mit der Krümmung des
          Bodens unter dir mitneigt.
        </p>
        <div className="formula">
          Höhe des Himmelspols = |φ|
          <span className="note">φ ist deine geografische Breite; nördlich des Äquators siehst du den nördlichen Himmelspol, südlich davon den südlichen</span>
        </div>
        <p>
          Auf der Nordhalbkugel liegt zufällig ein mäßig heller Stern, der{" "}
          <strong>Polarstern</strong>, weniger als etwa 0,7° vom nördlichen Himmelspol entfernt.
          Er ist eine fertige Markierung: Miss seine Höhe, und du kennst deine Breite auf ein Grad
          genau. Von Hamburg aus steht er etwa 54° hoch, von München aus etwa 48°. Die Südhalbkugel
          hat dieses Glück nicht. Der südliche Himmelspol liegt in einer leer wirkenden
          Himmelsgegend; man findet ihn, indem man die Längsachse des{" "}
          <strong>Kreuzes des Südens</strong> etwa um das Viereinhalbfache verlängert. Von Sydney
          (34° S) aus liegt dieser Punkt 34° über dem Südhorizont.
        </p>

        <h2>Zirkumpolar, auf- und untergehend oder nie zu sehen</h2>
        <p>
          Jeder Stern zieht einmal am Tag einen Kreis um den Pol, und der Horizont schneidet diesen
          Kreis auf verschiedene Weise. Sterne nahe genug am sichtbaren Pol tauchen nie unter den
          Horizont: Sie sind <strong>zirkumpolar</strong> und in jeder klaren Nacht des Jahres zu
          sehen. Sterne nahe am gegenüberliegenden Pol gehen überhaupt nie auf. Alles dazwischen
          geht auf und unter. Für einen Beobachter auf der Nordhalbkugel bei der Breite φ ist ein
          Stern der Deklination δ
        </p>
        <ul>
          <li><strong>zirkumpolar</strong>, wenn δ &gt; 90° − φ,</li>
          <li><strong>nie sichtbar</strong>, wenn δ &lt; −(90° − φ),</li>
          <li>und sonst geht er auf und unter.</li>
        </ul>
        <p>
          Südlich des Äquators gilt dieselbe Regel mit vertauschtem Norden und Süden. Am höchsten
          steht ein Stern, wenn er den Meridian überquert, die Nord-Süd-Linie durch den Zenit. Diese
          größte Höhe folgt direkt aus der Geometrie:
        </p>
        <div className="formula">
          größte Höhe = 90° − |φ − δ|
          <span className="note">ein negatives Ergebnis heißt: Der Stern kommt nie über den Horizont</span>
        </div>
        <table>
          <thead>
            <tr>
              <th>Von Berlin aus (52,5° N)</th>
              <th>Deklination</th>
              <th>Verhalten</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Großer Wagen (Dubhe)</td><td>+62°</td><td>zirkumpolar (62° &gt; 37,5°)</td></tr>
            <tr><td>Wega</td><td>+39°</td><td>gerade noch zirkumpolar: Sie streift den Nordhorizont</td></tr>
            <tr><td>Sirius</td><td>−17°</td><td>geht auf und unter, höchstens 21° hoch</td></tr>
            <tr><td>Kreuz des Südens</td><td>−60°</td><td>geht nie auf (−60° &lt; −37,5°)</td></tr>
          </tbody>
        </table>

        <div className="callout note">
          <span className="co-title">Die Sterne gehen jede Nacht vier Minuten früher auf</span>
          <p>
            Relativ zu den Sternen dreht sich die Erde in <strong>23 h 56 min</strong> einmal, dem{" "}
            <em>Sterntag</em>. Der 24-stündige <em>Sonnentag</em> ist länger, weil die Erde jeden
            Tag auch etwa 1° auf ihrer Bahn weiterläuft und sich deshalb ein wenig mehr drehen
            muss, bis die Sonne wieder im Meridian steht. Die Folge: Jeder Stern geht etwa vier
            Minuten früher auf als in der Nacht davor, zwei Stunden früher pro Monat — darum gehören
            die Winterabende dem Orion und die Sommerabende dem Skorpion. Im Abschlussprojekt des
            Aufbaukurses stoppst du diesen Unterschied selbst.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der drehende Himmel",
      intro: (
        <>
          <p>
            Links der Himmel, wie du ihn mit Blick zum sichtbaren Himmelspol sehen würdest, mit den
            Strichspuren der Sterne, die um ihn kreisen. Rechts eine Seitenansicht desselben
            Himmels, entlang des Meridians aufgeschnitten. Stell deine Breite ein und verfolge einen
            Teststern mit der gewählten Deklination (in der Akzentfarbe). Der Himmel dreht sich in
            jedem Tempo, das du willst; die Positionen der benannten Sternmuster sind echt, die der
            schwachen Hintergrundsterne zufällig.
          </p>
          <ul>
            <li>Beginne bei deiner Heimatbreite und sieh zu, wie sich der Polarstern kaum bewegt, während der Große Wagen um ihn kreist.</li>
            <li>Wandere nach Süden bis zum Äquator: Der Pol sinkt auf den Horizont, und jeder Stern geht auf und unter.</li>
            <li>Geh weiter bis Sydney. Zu welchem Pol schaust du jetzt, und was kreist um ihn?</li>
            <li>Suche die Deklination, bei der dein Teststern gerade zirkumpolar wird, und vergleiche sie mit 90° − φ.</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt:
          "Sirius hat die Deklination −16,7°. Welche größte Höhe erreicht er, von Hamburg (Breite 53,6° N) aus gesehen, in Grad?",
        answer: 19.7,
        unit: "°",
        tolerancePct: 2,
        hint: "Größte Höhe = 90° − |φ − δ|, und φ − δ = 53,6 − (−16,7).",
        explain: "|53,6 − (−16,7)| = 70,3°, und 90° − 70,3° = 19,7°. Sirius steigt in Norddeutschland nie höher als etwa zwei Fäuste über den Südhorizont.",
      },
      {
        prompt: "Um wie viele Grad dreht sich der Himmel zwischen 21:00 und 23:20 Uhr in derselben Nacht?",
        answer: 35,
        unit: "°",
        tolerancePct: 1,
        hint: "Der Himmel dreht sich um 15° pro Stunde. Wie viele Stunden sind 2 h 20 min?",
        explain: "2 h 20 min = 2,333 h, und 2,333 × 15° = 35°. Dreieinhalb Fäuste bei ausgestrecktem Arm.",
      },
      {
        prompt:
          "Bei welcher nördlichen Breite wird ein Stern der Deklination +40° gerade zirkumpolar? Antwort in Grad.",
        answer: 50,
        unit: "° N",
        tolerancePct: 1,
        hint: "Zirkumpolar heißt δ > 90° − φ. Setze δ = 90° − φ und löse nach φ auf.",
        explain: "90° − φ = 40° ergibt φ = 50°. Nördlich von 50° N (ab Frankfurt) geht der Stern nie unter; südlich davon taucht er einmal am Tag unter den Horizont.",
      },
    ],
    quiz: [
      {
        q: "Warum scheint sich der ganze Himmel einmal am Tag zu drehen?",
        choices: [
          "Die Sterne umkreisen die Erde",
          "Die Erde dreht sich um ihre Achse, daher scheint sich der Himmel in die Gegenrichtung zu drehen",
          "Die Sonne zieht die Sterne mit sich herum",
          "Die Erdbahn trägt die Erde jeden Tag an den Sternen vorbei",
        ],
        answer: 1,
        explain:
          "Nichts am Himmel bewegt sich so schnell. Die Erde dreht sich einmal am Tag nach Osten, also scheint jeder Stern um die verlängerte Erdachse nach Westen zu wandern.",
      },
      {
        q: "Du misst den Polarstern 47° über dem Nordhorizont. Wo ungefähr bist du?",
        choices: [
          "Bei 43° nördlicher Breite",
          "Bei 47° östlicher Länge",
          "Bei 47° südlicher Breite",
          "Bei 47° nördlicher Breite",
        ],
        answer: 3,
        explain:
          "Die Höhe des Himmelspols ist gleich deiner Breite. Der Polarstern steht weniger als ein Grad vom Nordpol des Himmels entfernt, also bist du bei etwa 47° N — in der Gegend von München oder Zürich.",
      },
      {
        q: "Welcher Stern ist von München (48° N) aus zirkumpolar?",
        choices: [
          "Ein Stern mit der Deklination +55°",
          "Ein Stern mit der Deklination +30°",
          "Ein Stern auf dem Himmelsäquator",
          "Ein Stern mit der Deklination −50°",
        ],
        answer: 0,
        explain:
          "Zirkumpolar verlangt δ > 90° − φ = 42°. Nur der Stern bei +55° erfüllt das; der Stern bei −50° geht von München aus nicht einmal auf (−50° < −42°).",
      },
      {
        q: "Wie findet ein Beobachter auf der Südhalbkugel den südlichen Himmelspol?",
        choices: [
          "Er ist durch einen hellen Polarstern markiert, wie der Polarstern im Norden",
          "Er steht südlich des Äquators immer genau im Zenit",
          "Indem er die Längsachse des Kreuzes des Südens etwa um das Viereinhalbfache verlängert",
          "Indem er mittags genau gegenüber der Sonne schaut",
        ],
        answer: 2,
        explain:
          "Es gibt keinen hellen südlichen Polarstern. Der lange Balken des Kreuzes zeigt auf den Pol; dessen Höhe über dem Südhorizont ist gleich der südlichen Breite des Beobachters.",
      },
      {
        q: "Warum geht ein bestimmter Stern jede Nacht etwa vier Minuten früher auf?",
        choices: [
          "Die Erdrotation wird langsamer",
          "Die Sterne wandern nach Osten über den Himmel",
          "Die Uhren werden auf Sommerzeit umgestellt",
          "Die Erde dreht sich relativ zu den Sternen in 23 h 56 min einmal, etwas schneller als ein Sonnentag",
        ],
        answer: 3,
        explain:
          "Weil die Erde auch auf ihrer Bahn weiterläuft, braucht sie etwa vier Minuten extra, bis die Sonne wieder im Meridian steht. Relativ zu den Sternen dauert der Tag 23 h 56 min.",
      },
    ],
  },

  /* ================================================================ */
  seasons: {
    Theory: () => (
      <>
        <h2>Die naheliegende Erklärung ist falsch</h2>
        <p>
          Frag hundert Leute, warum der Sommer warm ist, und viele werden sagen, dass die Erde dann
          näher an der Sonne steht. Die Zahlen sagen etwas anderes. Die Erdbahn ist fast ein Kreis:
          Am nächsten kommt die Erde der Sonne mit 147,1 Millionen km um den{" "}
          <strong>3. Januar</strong>, am weitesten entfernt ist sie mit 152,1 Millionen km um den{" "}
          <strong>4. Juli</strong>. Das ist ein Unterschied von nur etwa 3 % im Abstand und 7 % im
          Sonnenlicht von einem Extrem zum anderen — und die Nordhalbkugel hat ihren Winter am{" "}
          <em>nahen</em> Ende. Ein zweites, einfacheres Argument erledigt die Idee vollständig:
          Wenn in Deutschland Sommer ist, ist in Australien Winter. Der ganze Planet ist gleich weit
          von der Sonne entfernt, also kann der Abstand nicht der Grund sein.
        </p>

        <h2>Ein Kreisel, der seine Schräglage behält</h2>
        <p>
          Die wahre Ursache ist, dass die Erdachse um <strong>23,4°</strong> gegen die Senkrechte
          zur Bahnebene geneigt ist — und dass sie, wie ein Kreisel, das ganze Jahr über in dieselbe
          Richtung im Raum zeigt, zum Polarstern. Ein halbes Jahr lang neigt sich deshalb die
          Nordhalbkugel der Sonne zu, das andere halbe Jahr von ihr weg. Von der Erde aus gesehen
          lässt das die Deklination der Sonne im Lauf des Jahres zwischen +23,4° und −23,4°
          pendeln.
        </p>
        <table>
          <thead>
            <tr>
              <th>Datum (ca.)</th>
              <th>Deklination der Sonne</th>
              <th>Nördlich des Äquators</th>
              <th>Südlich des Äquators</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>20. März</td><td>0°</td><td>Frühlings-Tagundnachtgleiche</td><td>Herbst-Tagundnachtgleiche</td></tr>
            <tr><td>21. Juni</td><td>+23,4°</td><td>Sommersonnenwende, längster Tag</td><td>Wintersonnenwende, kürzester Tag</td></tr>
            <tr><td>22.–23. September</td><td>0°</td><td>Herbst-Tagundnachtgleiche</td><td>Frühlings-Tagundnachtgleiche</td></tr>
            <tr><td>21. Dezember</td><td>−23,4°</td><td>Wintersonnenwende, kürzester Tag</td><td>Sommersonnenwende, längster Tag</td></tr>
          </tbody>
        </table>
        <p>
          Weil die Namen der Jahreszeiten zwischen den Halbkugeln vertauscht sind, sagt man in der
          Astronomie lieber „Juni-Sonnenwende“ und „Dezember-Sonnenwende“.
        </p>

        <h2>Wirkung eins: wie hoch die Sonne steigt</h2>
        <p>
          Mittags überquert die Sonne den Meridian, und ihre Höhe folgt aus derselben Regel, die du
          für die Sterne benutzt hast:
        </p>
        <div className="formula">
          Mittagshöhe = 90° − |φ − δ☉|
          <span className="note">φ deine Breite, δ☉ die Deklination der Sonne an diesem Tag</span>
        </div>
        <p>
          In Berlin (52,5° N) ergibt das 61° zur Juni-Sonnenwende, 37,5° zu den
          Tagundnachtgleichen und klägliche 14° zur Dezember-Sonnenwende. Die Höhe zählt, weil sich
          ein schräg einfallendes Bündel Sonnenlicht über mehr Boden verteilt. Ein Lichtbündel von
          einem Quadratmeter Querschnitt bedeckt bei Sonne im Zenit 1 m², bei tieferer Sonne aber
          1/sin(Höhe) Quadratmeter. Bei 14° wird es über mehr als vier Quadratmeter verschmiert,
          jeder davon bekommt also weniger als ein Viertel der Energie.
        </p>
        <div className="formula">
          Sonnenlicht pro m² ∝ sin(Höhe)
          <span className="note">Sonne im Zenit = 100 %; bei 61° etwa 87 %; bei 14° nur 24 %</span>
        </div>

        <h2>Wirkung zwei: wie lange die Sonne am Himmel bleibt</h2>
        <p>
          Die Neigung verändert auch, welchen Teil ihres täglichen Kreises die Sonne über dem
          Horizont verbringt. Im Juni steht die Sonne in Berlin etwa 16½ Stunden am Himmel, im
          Dezember etwa 7½. (Echte Tabellen für Sonnenauf- und -untergang geben etwas mehr
          Tageslicht an, weil die Atmosphäre das Sonnenlicht über den Horizont biegt und die Sonne
          eine Scheibe ist, kein Punkt.) Längere Tage und eine höhere Sonne wirken zusammen: An
          einem Junitag erhält Berlin pro Quadratmeter ein Vielfaches der Sonnenenergie eines
          Dezembertags. Die Jahreszeiten sind dieses Verhältnis.
        </p>
        <p>
          Zwei besondere Breiten ergeben sich aus der Neigung. An den <strong>Wendekreisen</strong>{" "}
          (23,4° N und S) steht die Sonne zu einer Sonnenwende mittags genau im Zenit. Jenseits der{" "}
          <strong>Polarkreise</strong> (66,6° N und S) gibt es jedes Jahr mindestens einen Tag, an
          dem die Sonne nie untergeht — die Mitternachtssonne —, und einen, an dem sie nie aufgeht.
        </p>

        <div className="callout note">
          <span className="co-title">Warum die heißesten Wochen nach der Sonnenwende kommen</span>
          <p>
            Die Juni-Sonnenwende bringt im Norden das meiste Sonnenlicht, und doch sind Juli und
            August meist wärmer. Ozeane und Land brauchen Wochen, um sich zu erwärmen, und sie
            nehmen weiter Wärme auf, solange das einfallende Sonnenlicht mehr bringt, als sie
            abgeben. Dieselbe Verzögerung macht Januar und Februar kälter als Ende Dezember. Man
            nennt sie die <em>jahreszeitliche Verzögerung</em>.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der geneigte Planet",
      intro: (
        <>
          <p>
            Oben links die Erde auf ihrer Bahn, weit über dem Nordpol gesehen, ihre Achse immer in
            dieselbe Richtung im Raum gerichtet. Oben rechts dieselbe Erde zum gewählten Datum von
            der Seite, mit deiner Breite und dem einfallenden Mittagslicht. Unten die Länge des
            Tageslichts über das ganze Jahr bei deiner Breite. Die Bahn ist als Kreis gezeichnet;
            ihre echte Exzentrizität ist zu klein, um sie zu sehen, steckt aber in der
            Abstandsanzeige.
          </p>
          <ul>
            <li>Geh bei deiner eigenen Breite durch das Jahr und sieh zu, wie die Mittagssonne steigt und sinkt.</li>
            <li>Lies den Abstand Anfang Januar und Anfang Juli ab. Zu welcher Jahreszeit steht die Sonne näher?</li>
            <li>Stell die Neigung auf 0°. Was bleibt von den Jahreszeiten übrig?</li>
            <li>Geh im Juni und im Dezember nach 70° N, dann probier den Äquator.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Die Erde steht Anfang Januar der Sonne am nächsten. Was sagt dir das?",
        choices: [
          "Der Abstand zur Sonne ist nicht die Ursache der Jahreszeiten",
          "Der Nordwinter müsste die wärmste Jahreszeit sein",
          "Die Südhalbkugel hat keine Jahreszeiten",
          "Die Erdbahn ist stark elliptisch",
        ],
        answer: 0,
        explain:
          "Die Nordhalbkugel hat Winter, während die Erde der Sonne am nächsten ist. Der Abstand ändert sich nur um etwa 3 % — viel zu wenig, um die Jahreszeiten zu erklären.",
      },
      {
        q: "Was bewirkt die Neigung der Erdachse um 23,4° im Lauf eines Jahres?",
        choices: [
          "Sie lässt die Erde näher an die Sonne heran und weiter weg schwanken",
          "Sie lässt die Deklination der Sonne zwischen +23,4° und −23,4° pendeln",
          "Sie verändert die Länge des Jahres",
          "Sie erzeugt die Mondphasen",
        ],
        answer: 1,
        explain:
          "Die Achse zeigt immer in dieselbe Richtung im Raum. Während die Erde umläuft, neigt sich deshalb erst die eine, dann die andere Halbkugel der Sonne zu. Von der Erde aus pendelt die Deklination der Sonne um ±23,4°.",
      },
      {
        q: "Warum erwärmt eine tiefe Sonne den Boden weniger als eine hohe?",
        choices: [
          "Tiefes Sonnenlicht hat eine andere Farbe",
          "Die Sonne ist weiter entfernt, wenn sie tief steht",
          "Dasselbe Lichtbündel verteilt sich über eine größere Fläche",
          "Tiefes Sonnenlicht wird von Wolken abgehalten",
        ],
        answer: 2,
        explain:
          "Die Energie pro Quadratmeter geht mit sin(Höhe). Bei 14° verteilt sich ein Lichtbündel über etwa die vierfache Fläche wie bei Sonne im Zenit.",
      },
      {
        q: "Welche Jahreszeit ist am 21. Dezember in Australien?",
        choices: [
          "Winter, wie in Deutschland",
          "Frühling",
          "Herbst",
          "Sommer: Die Südhalbkugel neigt sich der Sonne zu",
        ],
        answer: 3,
        explain:
          "Zur Dezember-Sonnenwende hat die Sonne die Deklination −23,4°: Die Südhalbkugel neigt sich der Sonne zu und hat ihren längsten Tag.",
      },
      {
        q: "Wie hoch steht die Sonne mittags in Berlin (52,5° N) zu den Tagundnachtgleichen?",
        choices: [
          "37,5°",
          "52,5°",
          "61°",
          "90°",
        ],
        answer: 0,
        explain:
          "Zur Tagundnachtgleiche ist die Deklination der Sonne 0°, die Mittagshöhe also 90° − 52,5° = 37,5°.",
      },
    ],
  },

  /* ================================================================ */
  "moon-phases-and-eclipses": {
    Theory: () => (
      <>
        <h2>Immer zur Hälfte beleuchtet</h2>
        <p>
          Der Mond erzeugt kein eigenes Licht. In jedem Augenblick beleuchtet die Sonne genau eine
          Hälfte von ihm, so wie sie eine Hälfte der Erde beleuchtet. Was sich im Lauf des Monats
          ändert, ist nicht, wie viel vom Mond beleuchtet ist, sondern wie viel von der
          beleuchteten Hälfte <em>du</em> sehen kannst — und das hängt nur vom Winkel zwischen Mond
          und Sonne ab, von der Erde aus gesehen, der <strong>Elongation</strong>.
        </p>
        <ul>
          <li><strong>Neumond</strong> (0°): Der Mond steht ungefähr zwischen Erde und Sonne; seine beleuchtete Seite ist abgewandt. Er steht tagsüber am Himmel, im Sonnenlicht verloren.</li>
          <li><strong>Zunehmende Sichel</strong> und <strong>erstes Viertel</strong> (90°): eine wachsende Sichel, dann eine halbe Scheibe, hoch am Abendhimmel.</li>
          <li><strong>Vollmond</strong> (180°): der Sonne gegenüber, die beleuchtete Seite uns zugewandt. Er geht bei Sonnenuntergang auf und bei Sonnenaufgang unter.</li>
          <li><strong>Letztes Viertel</strong> (270°) und <strong>abnehmende Sichel</strong>: Der beleuchtete Teil schrumpft, jetzt am Morgenhimmel zu sehen.</li>
        </ul>
        <div className="formula">
          beleuchteter Anteil = (1 − cos E) / 2
          <span className="note">E ist die Elongation: 0° Neumond, 90° erstes Viertel, 180° Vollmond</span>
        </div>
        <p>
          Ein häufiger Irrtum ist, die Phasen seien der Erdschatten, der auf den Mond fällt. Das
          sind sie nicht: Im ersten Viertel steht der Mond am Himmel 90° von der Sonne entfernt,
          weit weg vom Erdschatten, der immer genau von der Sonne weg zeigt.
        </p>

        <h2>Zwei Arten von Monat</h2>
        <p>
          Relativ zu den Sternen umrundet der Mond die Erde in <strong>27,3 Tagen</strong> (der
          siderische Monat). Von einem Neumond zum nächsten dauert es aber{" "}
          <strong>29,5 Tage</strong> (der synodische Monat). In diesen 27,3 Tagen ist die Erde etwa
          27° auf ihrer Bahn weitergelaufen, die Sonne steht also in einer neuen Richtung, und der
          Mond braucht zwei Tage mehr, um sie einzuholen. Außerdem dreht sich der Mond pro Umlauf
          einmal um seine Achse — darum zeigt er uns immer dasselbe Gesicht.
        </p>
        <div className="callout note">
          <span className="co-title">In welche Richtung wächst der Mond?</span>
          <p>
            Von der Nordhalbkugel aus ist ein zunehmender Mond <strong>rechts</strong> beleuchtet,
            ein abnehmender <strong>links</strong>. Eine alte deutsche Merkhilfe: Zieht man einen
            senkrechten Strich durch die beiden Spitzen der Sichel, entsteht bei abnehmendem Mond
            ein altdeutsches „a“ (die Sichel liegt links vom Strich), bei zunehmendem ein „z“ (die
            Sichel liegt rechts). Der Spruch „Der Mond lügt“ sagt dasselbe von der anderen Seite:
            Die C-förmige Sichel erinnert an lateinisch <em>crescere</em>, wachsen — und nimmt doch
            gerade ab. Von der Südhalbkugel aus sieht man den Mond
            gegenüber einem Beobachter im Norden auf dem Kopf, alles ist gespiegelt: Dort ist eine
            zunehmende Sichel links beleuchtet, und der Mond „sagt die Wahrheit“. Nahe dem
            Äquator kann die Sichel fast waagerecht liegen, wie ein Lächeln.
          </p>
        </div>

        <h2>Finsternisse: wenn sich die Schatten aufreihen</h2>
        <p>
          Eine <strong>Sonnenfinsternis</strong> entsteht, wenn der Mond genau vor der Sonne
          vorbeizieht und sein Schatten auf die Erde fällt; das geht nur bei Neumond. Eine{" "}
          <strong>Mondfinsternis</strong> entsteht, wenn der Mond in den Erdschatten tritt; das geht
          nur bei Vollmond. Bei einer totalen Mondfinsternis färbt sich der Mond kupferrot, weil die
          Erdatmosphäre ein wenig rotes Abendrotlicht in den Schatten lenkt.
        </p>
        <p>
          Warum gibt es dann nicht bei jedem Neumond eine Sonnenfinsternis? Weil die Mondbahn um
          etwa <strong>5,1°</strong> gegen die Ebene der Erdbahn (die Ekliptik) geneigt ist. Bei den
          meisten Neumonden zieht der Mond einige Grad über oder unter der Sonne vorbei — bis zu zehn
          Monddurchmesser —, und sein Schatten verfehlt die Erde ganz. Eine Finsternis braucht einen
          Neu- oder Vollmond nahe einem der beiden Punkte, an denen sich die Bahnen kreuzen, den{" "}
          <strong>Knoten</strong>. Für eine Sonnenfinsternis bleibt nur etwa anderthalb Grad
          Spielraum; damit der Mond in den dunklen Kernschatten der Erde tritt, nur etwa ein Grad.
        </p>
        <p>
          Die Linie durch die beiden Knoten behält ihre Richtung im Raum (sie dreht sich nur
          langsam, einmal in 18,6 Jahren), deshalb zeigt sie etwa zweimal im Jahr auf die Sonne.
          Diese Zeitfenster, rund 173 Tage auseinander, sind die{" "}
          <strong>Finsternis-Jahreszeiten</strong>; jedes Jahr hat mindestens zwei
          Sonnenfinsternisse und insgesamt bis zu sieben Finsternisse, wobei jede Sonnenfinsternis
          nur entlang eines schmalen Streifens total ist.
        </p>
        <div className="formula">
          Sonne: 400-mal breiter als der Mond und etwa 400-mal weiter weg
          <span className="note">darum kann der Mond die Sonne gerade eben bedecken — ein Zufall unseres Zeitalters</span>
        </div>
        <p>
          Der Abstand des Mondes schwankt zwischen etwa 363.000 und 405.000 km. Fällt eine
          Sonnenfinsternis in die Zeit, in der der Mond nahe seinem fernsten Punkt steht, wirkt er
          etwas zu klein, um die Sonne zu bedecken, und lässt einen gleißenden Ring übrig: eine{" "}
          <strong>ringförmige</strong> Finsternis.
        </p>

        <div className="callout warn">
          <span className="co-title">Schau nie in die Sonne</span>
          <p>
            Nicht während einer partiellen Finsternis, nicht bei Sonnenuntergang, nicht „nur eine
            Sekunde“ und niemals durch ein Fernglas, eine Kamera oder ein Teleskop: Gebündeltes
            Sonnenlicht verbrennt die Netzhaut sofort und ohne Schmerz. Beobachte eine
            Sonnenfinsternis nur per <strong>Projektion</strong>: Ein kleines Loch in einem Karton
            wirft ein kleines Bild der Sonne auf einen zweiten Karton oder auf den Boden. Die
            sichelförmigen Lichtflecken unter einem Baum während einer Finsternis sind dasselbe —
            jede Lücke zwischen den Blättern ist eine Lochkamera.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Phasen und Schatten",
      intro: (
        <>
          <p>
            Oben links Erde und Mond, weit über dem Nordpol gesehen, das Sonnenlicht kommt von
            rechts. Zieh den Mond auf seiner Bahn herum (oder nimm den Schieberegler). Oben rechts
            der Mond, wie du ihn von der Erde aus siehst. Unten dieselbe Bahn von der Seite: Die
            Höhe des Mondes über und unter der Erdbahnebene ist sechsfach überhöht, damit man sie
            sieht. Entfernungen und Größen sind nicht maßstabsgetreu.
          </p>
          <ul>
            <li>Stell den Mond aufs erste Viertel. Steht er im Erdschatten? Wo liegt der Schatten?</li>
            <li>Wechsle auf die Südhalbkugel und vergleiche die Sichel.</li>
            <li>Dreh bei Neumond die Knotenlinie, bis du eine Sonnenfinsternis bekommst. Wie weit kannst du sie drehen, bevor die Finsternis verloren geht?</li>
            <li>Stell die Neigung auf 0°. Wie oft gäbe es dann Finsternisse?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wodurch entstehen die Mondphasen?",
        choices: [
          "Der Erdschatten bedeckt einen Teil des Mondes",
          "Dadurch, wie viel von der sonnenbeschienenen Hälfte des Mondes der Erde zugewandt ist",
          "Durch Staubwolken um den Mond",
          "Dadurch, dass sich der Abstand des Mondes zur Sonne ändert",
        ],
        answer: 1,
        explain:
          "Eine Hälfte des Mondes ist immer beleuchtet. Die Phase ist der Anteil dieser Hälfte, den wir sehen — festgelegt durch den Winkel Sonne–Erde–Mond.",
      },
      {
        q: "Wann ungefähr geht ein Vollmond auf?",
        choices: [
          "Um Mitternacht",
          "Mittags",
          "Bei Sonnenuntergang",
          "Bei Sonnenaufgang",
        ],
        answer: 2,
        explain:
          "Der Vollmond steht der Sonne am Himmel gegenüber, also geht er auf, wenn die Sonne untergeht, und unter, wenn sie aufgeht.",
      },
      {
        q: "Warum dauert es von Neumond zu Neumond (29,5 Tage) länger als ein Mondumlauf um die Erde (27,3 Tage)?",
        choices: [
          "Der Mond wird um Neumond herum langsamer",
          "Die Erdrotation bremst den Mond",
          "Die Mondbahn ist geneigt",
          "Die Erde läuft auf ihrer eigenen Bahn weiter, daher braucht der Mond zusätzliche Zeit, bis er wieder mit der Sonne in einer Linie steht",
        ],
        answer: 3,
        explain:
          "Während eines Umlaufs wandert die Erde etwa 27° um die Sonne. Der Mond muss ein Stück weiter laufen, um wieder dieselbe Stellung zur Sonne zu erreichen.",
      },
      {
        q: "Warum gibt es nicht bei jedem Neumond eine Sonnenfinsternis?",
        choices: [
          "Die Mondbahn ist um etwa 5° gegen die Erdbahn geneigt, deshalb zieht der Mond meist über oder unter der Sonne vorbei",
          "Der Mond ist zu klein, um die Sonne zu bedecken",
          "Neumond gibt es nur nachts",
          "Die Erdatmosphäre verdeckt die Finsternis meistens",
        ],
        answer: 0,
        explain:
          "Eine Finsternis braucht einen Neumond nahe einem Knoten, wo sich die beiden Bahnebenen kreuzen. Das geschieht nur in den Finsternis-Jahreszeiten, etwa zweimal im Jahr.",
      },
      {
        q: "Welches ist die einzige sichere Art, eine partielle Sonnenfinsternis zu beobachten, die dieser Kurs empfiehlt?",
        choices: [
          "Durch eine dunkle Sonnenbrille",
          "Durch ein Teleskop mit halb aufgesetztem Objektivdeckel",
          "Schnell, jeweils eine Sekunde lang",
          "Per Projektion, zum Beispiel durch ein kleines Loch auf einen Karton",
        ],
        answer: 3,
        explain:
          "Direktes und erst recht durch Optik gebündeltes Sonnenlicht verbrennt die Netzhaut ohne Schmerz. Die Projektion zeigt die Finsternis, ohne dass du je in die Sonne blickst.",
      },
    ],
  },
};

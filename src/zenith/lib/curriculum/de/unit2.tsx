import type { LessonContentDe } from "../localize";

export const unit2De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "sky-paths-and-seasons": {
    Theory: () => (
      <>
        <h2>Du stehst im Westflügel, an den ersten Nischen</h2>
        <p>
          Gegenüber der „Hall of the Eye“ (Halle des Auges), auf der anderen Seite der Rotunde, liegt die „Hall of the Sky“, die Halle des Himmels. Sie hat Nischen zu Tag und Nacht, zu den Bahnen von Sonne und
          Sternen und zu den Jahreszeiten. Wir nehmen die drei zusammen, denn ein Modell erklärt sie
          alle: die Kugel aus Ringen, die du auf dem Rasen gedreht hast.
        </p>

        <h2>Eine Drehung am Tag</h2>
        <p>
          Die Erde dreht sich von West nach Ost. Wir stehen darauf und sehen, wie sich der ganze Himmel andersherum dreht, um den Himmelspol, und jeder Stern zieht einen Kreis um diesen Pol.
          Wie viel von jedem Kreis über dem Horizont liegt, hängt davon ab, wo der Stern steht und
          wo du stehst:
        </p>
        <ul>
          <li>Sterne nahe am Pol gehen nie unter. Sie sind <strong>zirkumpolar</strong>: auf 34° Breite alle Sterne, die höchstens 34° vom Pol entfernt sind.</li>
          <li>Sterne auf dem <strong>Himmelsäquator</strong> gehen genau im Osten auf, genau im Westen unter und stehen genau eine halbe Drehung lang am Himmel, überall auf der Erde.</li>
          <li>Sterne weit in Richtung des anderen Pols gehen gar nicht auf.</li>
        </ul>
        <p>
          An den Polen der Erde liegt jeder Kreis parallel zum Horizont, und kein Stern geht je auf
          oder unter. Am Äquator steht jeder Kreis senkrecht, und jeder Stern ist die halbe Zeit zu
          sehen.
        </p>

        <h2>Die Sonne ist ein Stern mit wechselnder Adresse</h2>
        <p>
          Am Tag folgt die Sonne einem Kreis derselben Art. Im Lauf des Jahres wandert sie aber auf
          der Ekliptik, die um 23,4° gegen den Himmelsäquator geneigt ist, und so ändert sich ihr
          Abstand vom Äquator, ihre <strong>Deklination</strong>: +23,4° zur Sonnenwende im Juni, 0°
          zu den Tagundnachtgleichen im März und September, −23,4° zur Sonnenwende im Dezember.
        </p>
        <div className="formula">
          Mittagshöhe der Sonne = 90° − Breite + Deklination
          <span className="note">für Orte, an denen die Sonne mittags im Süden steht; in Los Angeles (34,1° N) ergibt das 79,3° im Juni und 32,5° im Dezember</span>
        </div>
        <p>
          Eine hohe Sonne bleibt länger am Himmel, und ihr Licht trifft steiler auf den Boden, sodass
          jeder Quadratmeter mehr Energie erhält. Diese beiden Wirkungen zusammen machen den Sommer.
        </p>

        <h2>Es ist die Neigung, nicht der Abstand</h2>
        <p>
          Tatsächlich ist die Erde der Sonne Anfang Januar am nächsten, mitten im Winter der
          Nordhalbkugel, und der Abstand schwankt nur um etwa 3&nbsp;%. Die Jahreszeiten kommen von der
          Neigung der Achse, die im Raum immer in dieselbe Richtung zeigt, während die Erde umläuft.
          Im Juni neigt sich das Nordende zur Sonne hin, im Dezember von ihr weg. Deshalb sind die
          Jahreszeiten auf der Südhalbkugel auch vertauscht.
        </p>
        <div className="callout note">
          <span className="co-title">Tag und Nacht gleich lang?</span>
          <p>
            Das Labor zählt das Tageslicht von dem Moment an, in dem der Mittelpunkt der Sonne auf
            einem flachen Horizont steht. Der wirkliche Sonnenaufgang kommt ein paar Minuten früher,
            weil die Luft das Licht bricht und der obere Rand der Sonne zuerst erscheint. Am Tag
            einer Tagundnachtgleiche ist der Tag deshalb in Wahrheit etwas länger als zwölf Stunden.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Himmelskuppel",
      intro: (
        <>
          <p>
            Links siehst du die Kuppel des Himmels über einem flachen Horizont, von außen
            betrachtet; rechts die geneigte Erde auf ihrer Bahn zum selben Datum und die Stunden mit
            Tageslicht als Balken.
          </p>
          <ul>
            <li>Vergleiche auf 34° Breite die Sonnenbahn zur Sonnenwende im Juni, zu einer Tagundnachtgleiche und zur Sonnenwende im Dezember. Was ändert sich: die Mittagshöhe, der Ort des Sonnenaufgangs, die Tageslänge?</li>
            <li>Geh im Juni und im Dezember auf 70° Breite. Was tut die Bahn?</li>
            <li>Schalte auf die Sterne um. Welche Bahnen sind ganze Kreise über dem Horizont? Geh zum Pol und zum Äquator und vergleiche.</li>
            <li>Prüfe die Formel für die Mittagshöhe mit drei eigenen Einstellungen.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum scheint sich der Himmel einmal am Tag zu drehen?",
        choices: [
          "Weil die Sterne die Erde umkreisen",
          "Weil die Erde um die Sonne läuft",
          "Weil sich die Erde um ihre Achse dreht",
          "Weil der Mond den Himmel mitzieht",
        ],
        answer: 2,
        explain: "Die Erde dreht sich von West nach Ost; wir sehen, wie sich der Himmel andersherum um den Himmelspol dreht.",
      },
      {
        q: "Was ist die Hauptursache der Jahreszeiten?",
        choices: [
          "Die Neigung der Erdachse",
          "Der wechselnde Abstand zur Sonne",
          "Die wechselnde Helligkeit der Sonne",
          "Die Bahn des Mondes um die Erde",
        ],
        answer: 0,
        explain: "Die Achse ist um 23,4° geneigt und behält ihre Richtung im Raum. Im Januar ist die Erde der Sonne sogar am nächsten.",
      },
      {
        q: "Ein Stern steht genau auf dem Himmelsäquator. Wie lange ist er von Los Angeles aus täglich über dem Horizont?",
        choices: ["Etwa 6 Stunden", "Etwa 18 Stunden", "Er geht nie unter", "Etwa 12 Stunden"],
        answer: 3,
        explain: "Der Horizont halbiert den Himmelsäquator, auf jeder Breite.",
      },
      {
        q: "Wie hoch steht die Sonne mittags zu einer Tagundnachtgleiche auf 50° nördlicher Breite?",
        choices: ["50°", "40°", "63,4°", "16,6°"],
        answer: 1,
        explain: "90° − 50° + 0° = 40°.",
      },
      {
        q: "Welche Sterne sind auf 34° nördlicher Breite zirkumpolar?",
        choices: [
          "Alle Sterne auf dem Himmelsäquator",
          "Alle Sterne des Tierkreises",
          "Alle Sterne, die höchstens 34° vom Himmelsnordpol entfernt sind",
          "Alle Sterne, die genau im Osten aufgehen und im Westen untergehen",
        ],
        answer: 2,
        explain: "Der Pol steht 34° hoch; ein Stern, der höchstens 34° von ihm entfernt ist, erreicht den Horizont nie.",
      },
    ],
    problems: [
      {
        prompt: "Wie hoch steht die Sonne mittags in Los Angeles (Breite 34,1° N) zur Sonnenwende im Juni (Deklination +23,4°)?",
        answer: 79.3,
        unit: "°",
        hint: "90° − Breite + Deklination.",
        explain: "90 − 34,1 + 23,4 = 79,3°.",
      },
      {
        prompt: "Und zur Sonnenwende im Dezember (Deklination −23,4°), am selben Ort?",
        answer: 32.5,
        unit: "°",
        hint: "Dieselbe Formel mit negativer Deklination.",
        explain: "90 − 34,1 − 23,4 = 32,5°.",
      },
      {
        prompt: "Am Tag einer Tagundnachtgleiche misst du die Sonne mittags 55° hoch im Süden. Auf welcher Breite bist du?",
        answer: 35,
        unit: "° N",
        hint: "Zur Tagundnachtgleiche ist die Deklination 0, also Höhe = 90° − Breite.",
        explain: "Breite = 90° − 55° = 35° Nord.",
      },
    ],
  },

  /* ================================================================ */
  "moon-phases-and-eclipses": {
    Theory: () => (
      <>
        <h2>Du stehst an den Nischen zum Mond</h2>
        <p>
          Weiter hinten in der „Hall of the Sky“ (Halle des Himmels) folgen die Mondphasen und die Finsternisse. Beide
          ergeben sich aus einer Anordnung: einer Lampe, einer Kugel, die dich umkreist, und deinem
          eigenen Kopf.
        </p>

        <h2>Phasen: eine Frage des Blickwinkels</h2>
        <p>
          Die Sonne beleuchtet immer die Hälfte des Mondes, die ihr zugewandt ist. Der Mond umkreist
          die Erde einmal im Monat, und wir schauen aus wechselndem Winkel auf seine beleuchtete
          Hälfte. Steht der Mond zwischen uns und der Sonne, sehen wir auf seine dunkle Seite:
          <strong> Neumond</strong>. Eine Woche später ist er eine Viertelrunde weiter, und wir sehen
          die Hälfte der beleuchteten Hälfte: <strong>erstes Viertel</strong>. Nach zwei Wochen steht
          er der Sonne gegenüber und ist für uns ganz beleuchtet: <strong>Vollmond</strong>. Dann
          schrumpft der helle Teil wieder, über das <strong>letzte Viertel</strong>. Der ganze Zyklus
          dauert 29,5 Tage.
        </p>
        <p>
          Die Phase legt auch den Fahrplan des Mondes fest. Der Vollmond steht der Sonne gegenüber,
          geht also bei Sonnenuntergang auf und ist die ganze Nacht zu sehen. Der Mond im ersten
          Viertel steht bei Sonnenuntergang am höchsten und geht gegen Mitternacht unter. Jeden Tag
          geht der Mond etwa 50 Minuten später auf als am Tag zuvor.
        </p>
        <div className="callout note">
          <span className="co-title">Nicht der Schatten der Erde</span>
          <p>
            Die Phasen haben nichts mit dem Schatten der Erde zu tun. Der dunkle Teil einer Sichel
            ist einfach die Nachtseite des Mondes selbst, die uns zugewandt ist. Der Erdschatten
            erreicht den Mond nur bei einer Mondfinsternis.
          </p>
        </div>

        <h2>Finsternisse</h2>
        <p>
          Bei einer <strong>Sonnenfinsternis</strong> zieht der Neumond genau zwischen Sonne und Erde
          hindurch, und sein Schatten fällt auf einen Streifen der Erde. Bei einer
          <strong> Mondfinsternis</strong> läuft der Vollmond durch den Schatten der Erde. Ein
          Schatten hat zwei Teile: den dunklen <strong>Kernschatten</strong> (Umbra), in dem die Sonne ganz verdeckt ist, und darum herum den <strong>Halbschatten</strong> (Penumbra), in dem sie teilweise verdeckt ist. Durch einen bemerkenswerten Zufall erscheinen Sonne und Mond an
          unserem Himmel fast gleich groß, etwa ein halbes Grad, sodass der Mond die Sonne gerade
          eben bedecken kann.
        </p>

        <h2>Warum nicht jeden Monat</h2>
        <p>
          Die Mondbahn ist um etwa 5,1° gegen die Ebene der Erdbahn geneigt. Bei den meisten Neu- und
          Vollmonden zieht der Mond deshalb über oder unter der Linie von der Sonne zur Erde vorbei,
          um bis zum Zehnfachen seiner eigenen Breite, und die Schatten gehen daneben. Die beiden
          Bahnen schneiden sich entlang der <strong>Knotenlinie</strong>. Nur wenn ein Neu- oder Vollmond nahe einem Knoten eintritt, gibt es eine Finsternis. Die Knotenlinie zeigt in
          etwas weniger als einem Jahr zweimal zur Sonne (alle 173 Tage), und so kommen Finsternisse
          in Zeiten, die etwa ein halbes Jahr auseinanderliegen.
        </p>
        <div className="callout warn">
          <span className="co-title">Sicher beobachten</span>
          <p>
            Eine Mondfinsternis kann man gefahrlos mit bloßem Auge ansehen. Eine Sonnenfinsternis
            nicht: Schau nie ohne geprüfte Sonnenfinsternisbrille in die Sonne und nie durch ein
            Fernglas oder Fernrohr ohne richtigen Filter vor dem Objektiv. Die Projektion mit einem
            Loch ist immer sicher.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Ein Jahr voller Monde",
      intro: (
        <>
          <p>
            Das linke Feld zeigt die Mondbahn von oben, mit Sonnenlicht von links; das rechte die
            Phase und, um Neu- und Vollmond herum, in Nahaufnahme den Mond, wie er an der Sonne oder am
            Erdschatten vorbeizieht. Der Tagesregler reicht über zwölf Monate. Die Größen sind
            Mittelwerte, und die Mondbahn ist als Kreis gerechnet.
          </p>
          <ul>
            <li>Geh durch einen Monat. An welcher Stelle der Bahn siehst du das erste Viertel, und wann geht dieser Mond auf?</li>
            <li>Spring von Vollmond zu Vollmond. Bei wie vielen läuft der Mond durch den Erdschatten?</li>
            <li>Achte bei den Finsternissen, die du findest, auf die Knotenlinie. Was haben sie gemeinsam?</li>
            <li>Schalte die Neigung aus und spring noch einmal durch die Monate.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wodurch entstehen die Mondphasen?",
        choices: [
          "Durch den Schatten der Erde, der jeden Monat auf den Mond fällt",
          "Durch Wolken vor dem Mond",
          "Durch den wechselnden Abstand des Mondes von der Erde",
          "Wir sehen seine beleuchtete Hälfte aus wechselndem Winkel",
        ],
        answer: 3,
        explain: "Der Mond ist immer zur Hälfte beleuchtet; wie viel davon uns zugewandt ist, hängt von seinem Ort auf der Bahn ab.",
      },
      {
        q: "Wann etwa geht der Vollmond auf?",
        choices: ["Bei Sonnenuntergang", "Um Mitternacht", "Bei Sonnenaufgang", "Mittags"],
        answer: 0,
        explain: "Der Vollmond steht der Sonne gegenüber und kommt herauf, wenn sie untergeht.",
      },
      {
        q: "In welcher Phase kann eine Sonnenfinsternis stattfinden?",
        choices: ["Vollmond", "Neumond", "Erstes Viertel", "Letztes Viertel"],
        answer: 1,
        explain: "Der Mond muss zwischen Sonne und Erde stehen, und das ist bei Neumond.",
      },
      {
        q: "Warum gibt es nicht bei jedem Neumond und Vollmond eine Finsternis?",
        choices: [
          "Weil der Mond zu klein ist",
          "Weil der Erdschatten zu kurz ist, um den Mond zu erreichen",
          "Weil die Mondbahn um etwa 5° geneigt ist",
          "Weil der Mond zu schnell läuft",
        ],
        answer: 2,
        explain: "Meist zieht der Mond über oder unter der Linie Sonne–Erde vorbei. Nur nahe einem Knoten treffen die Schatten.",
      },
      {
        q: "Was ist der Kernschatten (die Umbra)?",
        choices: [
          "Der helle Ring, der während einer Finsternis um die Sonne zu sehen ist",
          "Der Teil eines Schattens, in dem die Sonne ganz verdeckt ist",
          "Die dunklen Ebenen auf dem Mond",
          "Der Weg des Mondes über den Himmel",
        ],
        answer: 1,
        explain: "Im Kernschatten ist die Lichtquelle ganz verdeckt, im Halbschatten (der Penumbra) nur zum Teil.",
      },
    ],
  },

  /* ================================================================ */
  tides: {
    Theory: () => (
      <>
        <h2>Du stehst an der Nische zu den Gezeiten</h2>
        <p>
          Von der Sternwarte aus ist im Südwesten der Pazifik zu sehen. Sein Spiegel steigt und
          fällt zweimal am Tag, und diese Nische der „Hall of the Sky“ (Halle des Himmels) verbindet den Rhythmus mit dem
          Mond.
        </p>

        <h2>Ein Unterschied in der Anziehung</h2>
        <p>
          Die Schwerkraft nimmt mit dem Abstand ab. Die Seite der Erde, die dem Mond zugewandt ist,
          wird etwas stärker angezogen als der Erdmittelpunkt, die abgewandte Seite etwas schwächer.
          Verglichen mit dem Mittelpunkt wird die nahe Seite zum Mond hingezogen, und die ferne
          bleibt zurück. Das Ergebnis ist eine Dehnung entlang der Linie zum Mond:
          <strong> zwei Flutberge</strong>, einer unter dem Mond und einer auf der Gegenseite.
        </p>
        <p>
          Die Erde dreht sich einmal am Tag unter diesen Flutbergen hindurch, eine Küste erlebt also
          zwei Hochwasser und zwei Niedrigwasser. Weil der Mond inzwischen auf seiner Bahn
          weiterläuft, braucht die Erde 24 Stunden und 50 Minuten, um einen Ort wieder unter den Mond
          zu bringen. Von einem Hochwasser zum nächsten vergehen deshalb etwa
          <strong> 12 Stunden 25 Minuten</strong>.
        </p>

        <h2>Der Anteil der Sonne</h2>
        <p>
          Die Sonne zieht die Erde weit stärker an als der Mond, aber Gezeiten entstehen aus dem
          <em> Unterschied</em> der Anziehung zwischen den beiden Seiten der Erde, und dieser Unterschied nimmt mit der dritten Potenz des Abstands ab. Die Sonne ist so weit entfernt, dass ihre Gezeit etwas weniger
          als halb so groß ist wie die des Mondes: etwa 46&nbsp;%.
        </p>
        <ul>
          <li>Bei Neumond und Vollmond stehen Sonne, Erde und Mond in einer Linie. Die beiden Gezeiten addieren sich: <strong>Springtiden</strong>, mit hohem Hochwasser und niedrigem Niedrigwasser. (Mit dem Frühling hat das Wort nichts zu tun.)</li>
          <li>Im ersten und letzten Viertel steht der Mond im rechten Winkel zur Sonne. Die Gezeit der Sonne füllt das Niedrigwasser der Mondgezeit zum Teil auf: <strong>Nipptiden</strong>, mit kleinem Tidenhub.</li>
        </ul>
        <div className="formula">
          Hub bei Springtide : Hub bei Nipptide ≈ (1 + 0,46) : (1 − 0,46) ≈ 2,7 : 1
        </div>

        <div className="callout note">
          <span className="co-title">Wo das Modell endet</span>
          <p>
            Die zwei glatten Flutberge sind das, was ein Ozean bilden würde, der die ganze Erde
            bedeckt und dem Mond sofort folgen könnte: die <strong>Gleichgewichtsgezeit</strong>,
            weniger als einen Meter hoch. Echte Ozeane sind durch Kontinente zerteilt und schwappen
            in ihren Becken. Deshalb reicht der Tidenhub von wenigen Zentimetern in manchen Meeren
            bis zu mehr als zehn Metern in einigen Buchten, deshalb kann das Hochwasser Stunden nach
            dem Durchgang des Mondes kommen, und deshalb haben manche Küsten nur eine Tide am Tag.
            Der Rhythmus von Spring- und Nipptide ist aber überall derselbe.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Zwei Flutberge und eine Küste",
      intro: (
        <>
          <p>
            Das linke Feld zeigt die Erde von oberhalb ihres Pols, mit stark überhöhten Flutbergen. Das rechte zeigt den Wasserstand an einer Küste über zwei Tage und den
            täglichen Tidenhub über einen Monat. Unsere Küste hat eine Mondgezeit von einem Meter
            nach oben und unten; das Modell ist die Gleichgewichtsgezeit.
          </p>
          <ul>
            <li>Schieb die Tageszeit durch 24 Stunden. Wie viele Hochwasser ziehen an der Küste vorbei?</li>
            <li>Vergleiche Neumond, erstes Viertel und Vollmond. Lies jedes Mal den Tidenhub ab und bilde das Verhältnis.</li>
            <li>Sieh dir im ersten Viertel links die Form des Wassers an. Wo arbeitet der Flutberg der Sonne gegen den des Mondes?</li>
            <li>Wie viele Tage vergehen von einer Springtide zur nächsten?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum gibt es zwei Flutberge und nicht einen?",
        choices: [
          "Weil der Mond die nahe Seite stärker und die ferne schwächer anzieht als den Erdmittelpunkt",
          "Weil die Sonne den zweiten macht",
          "Weil die Erddrehung das Wasser auf der dem Mond abgewandten Seite nach außen schleudert, und zwar nur dort",
          "Weil der Mond die Erde zweimal am Tag umkreist",
        ],
        answer: 0,
        explain: "Gezeiten entstehen aus dem Unterschied der Anziehung zwischen den beiden Seiten der Erde; er dehnt sie entlang der Linie zum Mond.",
      },
      {
        q: "Wie lange dauert es etwa von einem Hochwasser zum nächsten?",
        choices: ["6 Stunden", "24 Stunden", "12 Stunden 25 Minuten", "29,5 Tage"],
        answer: 2,
        explain: "Ein Ort kommt nach 24\u00a0h 50\u00a0min wieder unter den Mond und passiert in dieser Zeit zwei Flutberge.",
      },
      {
        q: "Wann treten Springtiden auf?",
        choices: [
          "Nur im März und April",
          "Im ersten und letzten Viertel",
          "Wenn der Mond am höchsten steht",
          "Bei Neumond und Vollmond",
        ],
        answer: 3,
        explain: "Stehen Sonne, Erde und Mond in einer Linie, addieren sich die beiden Gezeiten. Das geschieht zweimal im Monat.",
      },
      {
        q: "Die Sonne zieht die Erde viel stärker an als der Mond. Warum ist ihre Gezeit kleiner?",
        choices: [
          "Weil die Sonne aus Gas besteht",
          "Weil Gezeiten vom Unterschied der Anziehung zwischen den beiden Seiten der Erde abhängen, und der ist bei einem sehr fernen Körper klein",
          "Weil das Sonnenlicht das Wasser zurückdrückt",
          "Weil die Sonne nachts auf der anderen Seite der Erde steht und deshalb nur den halben Tag lang und viel schwächer am Wasser zieht",
        ],
        answer: 1,
        explain: "Die Gezeitenwirkung nimmt mit der dritten Potenz des Abstands ab; die der Sonne beträgt etwa 46\u00a0% der des Mondes.",
      },
      {
        q: "Warum kann die wirkliche Gezeit an einer Küste so stark vom einfachen Bild der zwei Flutberge abweichen?",
        choices: [
          "Weil sich die Anziehung des Mondes von einem Tag zum nächsten rein zufällig ändert",
          "Weil Salzwasser schwerer ist als Süßwasser",
          "Weil Kontinente und die Form der Meeresbecken das Wasser schwappen lassen",
          "Weil Gezeiten vom Wind verursacht werden",
        ],
        answer: 2,
        explain: "Die Gleichgewichtsgezeit gibt den Takt vor; die Becken bestimmen Höhe und Zeitpunkt.",
      },
    ],
  },
};

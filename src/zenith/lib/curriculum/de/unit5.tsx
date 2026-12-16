import type { LessonContentDe } from "../localize";

export const unit5De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "cosmic-timeline": {
    Theory: () => (
      <>
        <h2>Du stehst am oberen Ende eines langen Gangs</h2>
        <p>
          Die „Cosmic Connection“ (kosmische Verbindung) ist ein etwa 150 Fuß langer Gang, rund 46 Meter, der das alte
          Gebäude mit den unterirdisch angebauten Ausstellungshallen verbindet. An ihm entlang ist
          die Geschichte des Universums vom Urknall bis heute ausgelegt, und die schiere Länge der
          Zeit wird mit Hunderten von Schmuckstücken mit astronomischen Motiven sichtbar gemacht.
          Welches Stück welchen Moment markiert, steht nicht in unseren Quellen; die Ereignisse in
          unserem Labor haben wir selbst ausgewählt.
        </p>

        <h2>Ein Maßstab für die Zeit</h2>
        <p>
          Das Universum ist etwa 13,8 Milliarden Jahre alt. Gleichmäßig auf 46 Meter verteilt, ergibt
          das
        </p>
        <div className="formula">
          13,8 Milliarden Jahre ÷ 46&nbsp;m = 300 Millionen Jahre pro Meter
          <span className="note">oder 300.000 Jahre pro Millimeter</span>
        </div>
        <p>
          Geh den Gang in Gedanken ab. Die ersten Sterne leuchten schon etwa im ersten Meter auf. Dann
          geschieht lange nichts, was uns unmittelbar betrifft: Sterne entstehen und vergehen und
          bauen die schwereren Elemente auf. Sonne und Erde erscheinen nach 30,7 Metern, nach zwei
          Dritteln des Wegs. Die ältesten Spuren von Leben folgen etwa 3,7 Meter später. Tiere mit
          harten Schalen: 1,8 Meter vor dem Ende. Die Dinosaurier sterben 22 Zentimeter vor dem Ende
          aus. Unsere eigene Art nimmt den letzten Millimeter ein, und die gesamte geschriebene
          Geschichte ist ein Streifen von einem sechzigstel Millimeter: dünner als ein Haar.
        </p>

        <h2>Woher kennen wir die Daten?</h2>
        <ul>
          <li><strong>Das Alter des Universums</strong> folgt aus seiner Ausdehnung, rückwärts gerechnet, und aus dem schwachen Leuchten, das von seinem heißen Anfang übrig ist.</li>
          <li><strong>Das Alter des Sonnensystems</strong>, 4,57 Milliarden Jahre, wird an Meteoriten gemessen: Radioaktive Elemente in ihnen zerfallen mit bekannter Geschwindigkeit.</li>
          <li><strong>Die Geschichte des Lebens</strong> liest man aus Fossilien in Gesteinsschichten, datiert mit denselben radioaktiven Uhren.</li>
        </ul>

        <h2>Zwei Arten von Maßstab</h2>
        <p>
          Auf einem gleichmäßigen (linearen) Maßstab drängen sich die jüngsten Ereignisse im letzten
          Schritt. Will man sie getrennt sehen, braucht man einen Maßstab, bei dem jeder Schritt
          zurück die Zeit verzehnfacht: einen <strong>logarithmischen</strong>. Er gibt der Strecke
          von vor 1.000 bis vor 10.000 Jahren denselben Platz wie der von vor 1 bis vor 10 Milliarden
          Jahren. So ein Maßstab ist nützlich, und er verbirgt genau das, was der Gang zeigen will:
          wie lang die Vergangenheit wirklich ist.
        </p>
      </>
    ),
    lab: {
      title: "Zu Fuß durch die Zeit",
      intro: (
        <>
          <p>
            Der Balken ist der Gang mit zehn Ereignissen; die Marke bist du. Die Daten sind gerundet,
            und mehrere sind nur ungefähr bekannt.
          </p>
          <ul>
            <li>Geh auf dem linearen Maßstab vom Urknall bis heute. Wo liegt die zeitliche Mitte des Wegs?</li>
            <li>Wie weit vor dem Ende sterben die Dinosaurier in einem Gang von 46&nbsp;m aus? Und in einem von einem Kilometer?</li>
            <li>Wie viel Zeit überdeckt ein Schritt von 70&nbsp;cm?</li>
            <li>Schalte auf den logarithmischen Maßstab um. Was hat er gewonnen, was verloren?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wie alt ist das Universum ungefähr?",
        choices: ["4,6 Milliarden Jahre", "13,8 Milliarden Jahre", "66 Millionen Jahre", "138 Milliarden Jahre"],
        answer: 1,
        explain: "13,8 Milliarden Jahre, aus der Ausdehnung und dem Nachleuchten des heißen Anfangs.",
      },
      {
        q: "Wo entstehen Sonne und Erde auf einem Gang, der die ganze Geschichte des Universums gleichmäßig zeigt?",
        choices: [
          "Ganz am Anfang",
          "In den letzten Zentimetern",
          "Nach etwa einem Drittel des Wegs",
          "Nach etwa zwei Dritteln des Wegs",
        ],
        answer: 3,
        explain: "Vor 4,6 von 13,8 Milliarden Jahren: ein Drittel vor dem Ende, also zwei Drittel nach dem Anfang.",
      },
      {
        q: "Bei 300 Millionen Jahren pro Meter: Wie weit vor dem Ende sterben die Dinosaurier aus (vor 66 Millionen Jahren)?",
        choices: ["22\u00a0cm", "2,2\u00a0m", "6,6\u00a0m", "2\u00a0mm"],
        answer: 0,
        explain: "66 ÷ 300 = 0,22\u00a0m.",
      },
      {
        q: "Wie wird das Alter des Sonnensystems gemessen?",
        choices: [
          "Durch Zählen der Jahresringe alter Bäume",
          "Aus den ältesten schriftlichen Aufzeichnungen",
          "Aus dem Zerfall radioaktiver Elemente in Meteoriten",
          "Aus der Zahl der Krater, die auf der Erdoberfläche gezählt wurden",
        ],
        answer: 2,
        explain: "Meteorite sind Überreste vom Anfang; ihre radioaktiven Uhren ergeben 4,57 Milliarden Jahre.",
      },
      {
        q: "Was tut ein logarithmischer Zeitmaßstab?",
        choices: [
          "Er gibt jedem Jahr dieselbe Länge",
          "Er gibt jedem Faktor zehn in der Zeit dieselbe Länge",
          "Er zeigt nur die letzten tausend Jahre, diese aber sehr genau",
          "Er läuft rückwärts",
        ],
        answer: 1,
        explain: "Jeder gleich lange Schritt verzehnfacht die Zeit. Jüngere Ereignisse rücken auseinander, und die wahren Verhältnisse verschwinden.",
      },
    ],
  },

  /* ================================================================ */
  "meteorites-and-impacts": {
    Theory: () => (
      <>
        <h2>Du stehst auf der Empore</h2>
        <p>
          Von der Empore „Edge of Space“ (Rand des Weltraums) überblickt man die große Halle darunter. Ihr Thema ist, was uns aus
          der näheren Umgebung im All erreicht. Zu ihren Exponaten gehören Meteorite und ein
          Simulator für Asteroideneinschläge. Wie der echte Simulator arbeitet, steht nicht in
          unseren Quellen; das Labor unten ist unser eigenes.
        </p>

        <h2>Drei Wörter</h2>
        <ul>
          <li>Ein <strong>Meteoroid</strong> ist ein Stück Gestein oder Metall im All.</li>
          <li>Ein <strong>Meteor</strong> ist die Leuchtspur, wenn es in der Luft verglüht: eine Sternschnuppe.</li>
          <li>Ein <strong>Meteorit</strong> ist, was den Boden erreicht.</li>
        </ul>
        <p>
          Die meisten Meteorite sind Bruchstücke von Asteroiden. Etwa 94&nbsp;% derer, deren Fall
          beobachtet wurde, sind aus Gestein, etwa 5&nbsp;% aus Eisen und Nickel, der Rest ist ein Gemisch.
          Eisenmeteorite sind schwer, ziehen einen Magneten an und sehen gewöhnlichen Steinen so
          unähnlich, dass man sie weit häufiger findet, als es ihrem Anteil entspricht. Einige
          seltene Meteorite wurden durch Einschläge vom Mond und vom Mars losgeschlagen.
        </p>

        <h2>Auf das Tempo kommt es an</h2>
        <p>
          Alles, was aus großer Ferne auf die Erde fällt, kommt mit mindestens 11&nbsp;km/s an und typischerweise eher mit 20&nbsp;km/s, weit schneller als jede Gewehrkugel. Die
          Bewegungsenergie wächst mit dem Quadrat der Geschwindigkeit.
        </p>
        <div className="formula">
          E = ½ × m × v²
          <span className="note">m in Kilogramm, v in Metern pro Sekunde, E in Joule. Eine Megatonne TNT sind 4,2 × 10¹⁵ J.</span>
        </div>
        <p>
          Bei 17&nbsp;km/s trägt jedes Kilogramm etwa 35-mal so viel Energie wie ein Kilogramm TNT. Der
          Körper gräbt kein Loch wie eine Schaufel: Er kommt innerhalb seiner eigenen Länge zum
          Stehen, und seine Energie wird frei wie bei einer Explosion. Deshalb sind Einschlagkrater
          rund, auch wenn der Körper schräg ankommt, und deshalb sind sie ein Vielfaches so breit wie der Körper: beim Meteor Crater etwa 24-mal so breit.
        </p>

        <h2>Die Luft als Schild</h2>
        <p>
          Kleine Körper erreichen den Boden nie mit vollem Tempo. Der Druck der Luft vor ihnen
          zerbricht Gesteinskörper von bis zu einigen Dutzend Metern in mehreren Kilometern Höhe. 1908 explodierte ein solcher Körper von 50 bis 60 Metern Durchmesser über dem Gebiet der Tunguska in Sibirien und legte den Wald
          auf etwa 2.000 Quadratkilometern um, ohne einen Krater zu hinterlassen. Eisen hält besser
          zusammen: Den Meteor Crater in Arizona, 1,2&nbsp;km breit, schlug vor etwa 50.000 Jahren ein
          Eisenkörper von etwa 50 Metern Durchmesser.
        </p>
        <p>
          Große Einschläge sind selten. Körper von der Größe des Tunguska-Körpers kommen einmal in einigen Hundert bis wenigen Tausend Jahren (die Schätzungen gehen weit auseinander), Körper von einem Kilometer etwa alle halbe Million Jahre. Der Körper, der vor 66 Millionen
          Jahren das Zeitalter der Dinosaurier beendete, war etwa 10&nbsp;km groß und hinterließ den
          Chicxulub-Krater in Mexiko, 180 bis 200&nbsp;km breit.
        </p>
      </>
    ),
    lab: {
      title: "Ein Einschlag im Maßstab",
      intro: (
        <>
          <p>
            Wähle einen Körper, sein Tempo und seinen Winkel. Das linke Feld zeigt den Körper und
            seinen Krater im selben Maßstab, das rechte seine Energie auf einer Leiter aus
            Zehnerpotenzen. Die Kratergrößen folgen einer Potenzregel, wie man sie für Einschläge in Gestein benutzt; ihre Konstante ist so gewählt, dass der Fall des Meteor Crater (Eisen, 50&nbsp;m, etwa 13&nbsp;km/s, unter 45°) nahe bei 1,2&nbsp;km herauskommt. Nimm das Ergebnis als Größenordnung: Die Anzeige ist auf zwei Ziffern gerundet, genauer, als die Regel es hergibt, und für kilometergroße Körper greift die Regel zu kurz, weil sehr große Krater einstürzen und sich dabei weiten. Die Regel für das Zerbrechen in der Luft ist grob.
          </p>
          <ul>
            <li>Nimm Eisen, 50&nbsp;m, etwa 13&nbsp;km/s. Wie passt der Krater zum Meteor Crater?</li>
            <li>Verdopple das Tempo. Um welchen Faktor wächst die Energie? Und der Krater?</li>
            <li>Tausche Gestein gegen Eis derselben Größe und dann gegen Eisen.</li>
            <li>Wie groß muss ein Gesteinskörper sein, damit er in unserem Modell unzerbrochen den Boden erreicht?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was ist ein Meteorit?",
        choices: [
          "Ein Lichtstreif am Himmel, den ein verglühendes Staubkorn erzeugt, bevor es verschwindet",
          "Ein Komet mit Schweif",
          "Ein Stück Gestein oder Metall aus dem All, das den Boden erreicht hat",
          "Ein Krater auf dem Mond",
        ],
        answer: 2,
        explain: "Meteoroid im All, Meteor als Leuchten in der Luft, Meteorit auf dem Boden.",
      },
      {
        q: "Woraus bestehen die meisten Meteorite, deren Fall beobachtet wird?",
        choices: ["Aus Gestein", "Aus Eisen", "Aus Eis", "Aus Glas"],
        answer: 0,
        explain: "Etwa 94\u00a0% sind Steinmeteorite. Eisen ist leichter zu erkennen und wird deshalb öfter gefunden, als es fällt.",
      },
      {
        q: "Ein Körper schlägt mit doppelter Geschwindigkeit ein. Wie ändert sich seine Bewegungsenergie?",
        choices: ["Sie bleibt gleich", "Sie verdoppelt sich", "Sie halbiert sich", "Sie wird viermal so groß"],
        answer: 3,
        explain: "E = ½mv²: doppeltes Tempo ergibt die vierfache Energie.",
      },
      {
        q: "Warum sind Einschlagkrater fast immer rund, auch nach einem schrägen Einschlag?",
        choices: [
          "Weil die Körper rund sind",
          "Weil die Energie wie bei einer Explosion an einem Punkt frei wird",
          "Weil die Erddrehung sie im Lauf der Jahrtausende nach und nach zu Kreisen glättet",
          "Weil Regen die Ecken abträgt",
        ],
        answer: 1,
        explain: "Der Körper kommt innerhalb seiner eigenen Länge zum Stehen, und die Stoßwelle breitet sich gleichmäßig in alle Richtungen aus.",
      },
      {
        q: "Warum hinterließ das Tunguska-Ereignis von 1908 keinen Krater?",
        choices: [
          "Der Körper bestand aus Gas",
          "Er fiel ins Meer",
          "Der Körper zerbrach und explodierte in der Luft",
          "Der Krater ist seither von einem See aufgefüllt worden",
        ],
        answer: 2,
        explain: "Ein Gesteinskörper von etwa fünfzig Metern wird vom Druck der Luft zerrissen. Die Druckwelle erreichte den Boden, der Körper nicht.",
      },
    ],
    problems: [
      {
        prompt: "Ein Meteoroid von 1.000\u00a0kg trifft mit 20\u00a0km/s auf die Luft. Wie groß ist seine Bewegungsenergie in Milliarden Joule (GJ)?",
        answer: 200,
        unit: "GJ",
        hint: "E = ½ × m × v² mit v = 20.000 m/s.",
        explain: "½ × 1.000 × 20.000² = 2 × 10¹¹ J = 200\u00a0GJ.",
      },
      {
        prompt: "Eine Eisenkugel von 50\u00a0m Durchmesser hat ein Volumen von etwa 65.400\u00a0m³. Eisenmeteorite haben eine Dichte von etwa 7.800\u00a0kg/m³. Wie groß ist ihre Masse in Millionen Tonnen?",
        answer: 0.51,
        unit: "Mio. t",
        hint: "Masse = Volumen × Dichte; 1 Tonne = 1.000\u00a0kg.",
        explain: "65.400 × 7.800 = 5,1 × 10⁸ kg = 510.000\u00a0t = 0,51 Millionen Tonnen.",
      },
      {
        prompt: "Der Meteor Crater ist 1.200\u00a0m breit, und der Körper war etwa 50\u00a0m groß. Wievielmal so breit wie der Körper ist der Krater?",
        answer: 24,
        unit: "-mal",
        hint: "Teile die Breite des Kraters durch die des Körpers.",
        explain: "1.200 ÷ 50 = 24.",
      },
    ],
  },

  /* ================================================================ */
  "cloud-and-spark-chambers": {
    Theory: () => (
      <>
        <h2>Du stehst vor zwei Teilchendetektoren</h2>
        <p>
          Auf der Empore stehen eine Nebelkammer und eine Funkenkammer. Beide zeigen etwas, das immer
          da ist und nie bemerkt wird: schnelle geladene Teilchen, die durch den Raum, das Glas und
          die Besucher fliegen. Unser Labor zeigt eine Nebelkammer in der Form, die für solche
          Exponate üblich ist; die Einzelheiten der echten stehen nicht in unseren Quellen.
        </p>

        <h2>Woher die Teilchen kommen</h2>
        <p>
          <strong>Kosmische Strahlung</strong> besteht aus Atomkernen, meist Protonen, die mit
          gewaltiger Energie aus dem All eintreffen. Sie stoßen hoch in der Luft auf Atome und lösen
          Schauer neuer Teilchen aus. Was den Boden erreicht, sind vor allem <strong>Myonen</strong>:
          schwere Verwandte des Elektrons, die nur zwei millionstel Sekunden leben. Etwa ein Myon pro
          Minute geht auf Meereshöhe durch jeden Quadratzentimeter, ungefähr eines pro Sekunde durch
          deine Hand. Der Rest dessen, was eine Kammer zeigt, stammt aus der natürlichen
          Radioaktivität der Luft und der Wände.
        </p>

        <h2>Die Nebelkammer: eine Spur aus Dunst</h2>
        <p>
          Eine Nebelkammer enthält Luft, die mit Alkoholdampf gesättigt ist, über einer sehr kalten
          Platte. Dicht über der Platte ist der Dampf bereit zu kondensieren, hat aber nichts, woran
          er kondensieren könnte. Ein geladenes Teilchen, das hindurchfliegt, schlägt Elektronen aus
          den Molekülen auf seinem Weg und hinterlässt eine Linie geladener Moleküle,
          <strong> Ionen</strong>. An ihnen bilden sich Tröpfchen, und für ein oder zwei Sekunden
          hängt eine weiße Spur in der Kammer, wie der Kondensstreifen hinter einem Flugzeug.
        </p>
        <p>Das Aussehen einer Spur verrät, wer sie gemacht hat:</p>
        <ul>
          <li><strong>Alphateilchen</strong> (Heliumkerne aus radioaktivem Zerfall): kurz, dick, gerade, nur wenige Zentimeter lang.</li>
          <li><strong>Betateilchen</strong> (Elektronen): dünn und krumm, weil das leichte Elektron bei jedem Stoß herumgeschubst wird.</li>
          <li><strong>Myonen</strong>: dünn, lang und schnurgerade, quer durch die Kammer, meist von oben.</li>
        </ul>

        <h2>Die Funkenkammer: eine Reihe von Funken</h2>
        <p>
          Eine Funkenkammer ist ein Stapel von Metallplatten in einem Gas, mit einer Hochspannung
          zwischen benachbarten Platten, die gerade zu niedrig ist, um von selbst zu zünden. Ein
          durchfliegendes Teilchen hinterlässt in jedem Spalt Ionen, das Gas leitet entlang dieser
          Linie, und in jedem Spalt springt ein Funke an der Stelle über, an der das Teilchen
          durchging. Die Reihe der Funken zeichnet die Bahn. Es ist derselbe Durchschlag eines Gases
          wie bei der Teslaspule oben, ausgelöst von einem einzelnen Teilchen.
        </p>
        <div className="callout note">
          <span className="co-title">Weiter oben sind es mehr</span>
          <p>
            Die Luft schluckt einen Teil der Schauer, die Zahl der Myonen wächst also mit der Höhe.
            Im Labor verwenden wir eine eigene grobe Regel: einen Faktor 2,7 je 5&nbsp;km. Gemessene Werte
            hängen von Energie und Richtung ab.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Wessen Spur ist das?",
      intro: (
        <>
          <p>
            Ein Blick von oben in eine Nebelkammer. Jeder Blick zeigt einen neuen, aus einem Startwert erzeugten Satz von Spuren, und eine davon ist markiert.
          </p>
          <ul>
            <li>Benenne die markierte Spur nach ihrem Aussehen, zehnmal hintereinander.</li>
            <li>Zähle die Myonen in mehreren Blicken auf Meereshöhe. Wie stark schwankt die Zahl?</li>
            <li>Nimm die Kammer mit auf einen Berg. Was ändert sich, was bleibt?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Woraus bestehen die weißen Spuren in einer Nebelkammer?",
        choices: [
          "Aus Tröpfchen, die an den Ionen kondensieren, die ein geladenes Teilchen hinterlässt",
          "Aus den Teilchen selbst, die leuchten, während sie im kalten Dampf langsam abkühlen und zur Ruhe kommen",
          "Aus dem Rauch winziger Feuer",
          "Aus Kratzern im Glas",
        ],
        answer: 0,
        explain: "Wir sehen die Spur des Teilchens, wie beim Kondensstreifen eines Flugzeugs, nicht das Teilchen.",
      },
      {
        q: "Welche Spur erwartest du von einem Alphateilchen?",
        choices: [
          "Dünn und krumm",
          "Lang, dünn und gerade quer durch die Kammer",
          "Kurz, dick und gerade",
          "Einen geschlossenen Kreis",
        ],
        answer: 2,
        explain: "Alphateilchen sind schwer und doppelt geladen: Sie ionisieren stark und bleiben nach wenigen Zentimetern stecken.",
      },
      {
        q: "Was sind die meisten Teilchen aus der kosmischen Strahlung, die den Boden erreichen?",
        choices: ["Protonen", "Alphateilchen", "Lichtteilchen (Photonen)", "Myonen"],
        answer: 3,
        explain: "Die ursprünglichen Kerne treffen hoch oben auf die Luft; von den Schauern, die sie auslösen, erreichen vor allem Myonen die Meereshöhe.",
      },
      {
        q: "Wie zeigt eine Funkenkammer die Bahn eines Teilchens?",
        choices: [
          "Das Teilchen erhitzt die Platten entlang seiner Bahn so stark, dass sie für einen Moment glühen",
          "Funken springen zwischen den Platten dort über, wo das Teilchen das Gas ionisiert hat",
          "Das Teilchen hinterlässt Löcher in den Platten",
          "Eine Kamera verfolgt das Teilchen",
        ],
        answer: 1,
        explain: "Die Spannung liegt knapp unter dem Durchschlag; die Ionenspur des Teilchens gibt in jedem Spalt den Ausschlag.",
      },
      {
        q: "Du trägst eine Nebelkammer von Meereshöhe auf einen hohen Berg. Was erwartest du?",
        choices: [
          "Gar keine Spuren",
          "Weniger Myonenspuren",
          "Mehr Myonenspuren",
          "Nur Alphaspuren",
        ],
        answer: 2,
        explain: "Weniger Luft darüber heißt, dass weniger von den Schauern verschluckt wurde.",
      },
    ],
  },

  /* ================================================================ */
  "the-moon-globe": {
    Theory: () => (
      <>
        <h2>Du stehst neben einem großen Mondglobus</h2>
        <p>
          Auf der Empore steht außerdem ein großer Globus des Mondes. Um einen Globus kann man
          herumgehen. Beim echten Mond geht das nicht: Er zeigt uns nur ein Gesicht.
        </p>

        <h2>Eine Drehung pro Umlauf</h2>
        <p>
          Der Mond dreht sich genau einmal um seine Achse, während er einmal um die Erde läuft: in
          27,3 Tagen. Das ist kein Zufall. Die Erde rief im Körper des jungen Mondes Gezeiten hervor, und deren Reibung bremste seine Drehung, bis uns für immer dieselbe Seite zugewandt war. Das
          nennt man <strong>gebundene Rotation</strong>, und fast alle großen Monde des Sonnensystems
          sind auf dieselbe Weise gebunden.
        </p>
        <div className="callout note">
          <span className="co-title">Es gibt keine dunkle Seite</span>
          <p>
            Die Rückseite des Mondes ist nicht dunkel. Sie hat Tag und Nacht wie die Vorderseite,
            jeweils zwei Wochen lang. Bei Neumond, wenn die Vorderseite dunkel ist, liegt die
            Rückseite im vollen Sonnenlicht. Fotografiert wurde sie zum ersten Mal 1959, von einer
            Raumsonde.
          </p>
        </div>

        <h2>Meere und Hochländer</h2>
        <p>
          Die dunklen Flecken, die den „Mann im Mond“ bilden, hielten frühe Beobachter für Meere und
          nannten sie <strong>Maria</strong> (lateinisch für Meere, Einzahl <em>Mare</em>). Es sind
          Ebenen aus dunkler Lava, die riesige Einschlagbecken geflutet hat, zum größten Teil vor mehr als drei Milliarden Jahren. Die hellen Gebiete sind die älteren Hochländer, übersät mit Kratern. Die
          Rückseite hat fast keine Maria; ihre Kruste ist dicker.
        </p>
        <p>
          Fast alle Mondkrater stammen von Einschlägen. Ohne Luft, ohne Wasser und ohne wandernde
          Platten wischt nichts sie weg, und so bewahrt der Mond ein Archiv, das die Erde verloren
          hat. Junge Krater wie Tycho sind von hellen Strahlen aus ausgeworfenem Gestein umgeben. Die
          ersten Menschen auf dem Mond landeten im Juli 1969 im Meer der Ruhe.
        </p>

        <h2>Neunundfünfzig Prozent</h2>
        <p>
          Die Drehung des Mondes ist gleichmäßig, aber seine Bahn ist eine Ellipse, und nahe der Erde
          läuft er schneller. Drehung und Umlauf geraten im Lauf eines Monats um bis zu 8° nach
          beiden Seiten aus dem Takt, und wir sehen abwechselnd ein wenig um den östlichen und den
          westlichen Rand herum. Die Bahn ist außerdem gegen den Mondäquator geneigt, sodass wir
          abwechselnd über den Nordpol und den Südpol blicken. Dieses langsame Nicken heißt
          <strong> Libration</strong>. Über lange Zeit zusammengenommen zeigt es uns 59&nbsp;% der Oberfläche. Die übrigen 41&nbsp;% sind von der Erde aus gar nicht zu sehen.
        </p>
      </>
    ),
    lab: {
      title: "Ein Mond zum Herumgehen",
      intro: (
        <>
          <p>
            Der Globus trägt zwanzig Formationen an gerundeten Positionen. Dreh ihn frei, oder
            schalte auf den Blick von der Erde um und lass einen Monat vergehen. Das rechte Feld
            zeigt den Mond auf seiner Bahn mit einer Marke an einer Stelle seiner Oberfläche. Ein Monat zeigt etwa 56&nbsp;% der Oberfläche; über
            viele Monate, in denen sich die beiden Nickbewegungen gegeneinander verschieben, wächst
            der Anteil auf 59&nbsp;% zu.
          </p>
          <ul>
            <li>Finde auf der Vorderseite das Meer der Ruhe (Mare Tranquillitatis), Tycho und Copernicus.</li>
            <li>Dreh den Globus auf die Rückseite. Was ist anders?</li>
            <li>Lass im Blick von der Erde einen Monat ablaufen und beobachte den Rand. Welche Formation nahe dem Rand kommt und geht?</li>
            <li>Wie viel von der Oberfläche hast du nach einem Monat gesehen? Schalte dann die Drehung des Mondes aus.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum sehen wir immer dieselbe Seite des Mondes?",
        choices: [
          "Weil sich der Mond nicht dreht",
          "Weil sich der Mond bei jedem Umlauf um die Erde genau einmal um seine Achse dreht",
          "Weil die Rückseite immer dunkel ist",
          "Weil sich die Erde genau so schnell um ihre Achse dreht, wie der Mond um sie herumläuft",
        ],
        answer: 1,
        explain: "Eine Drehung pro Umlauf hält uns ein Gesicht zugewandt. Ganz ohne Drehung sähen wir im Lauf eines Monats jede Seite.",
      },
      {
        q: "Was sind die Maria, die dunklen Flecken auf dem Mond?",
        choices: [
          "Meere aus Wasser",
          "Schatten von Bergen",
          "Wälder",
          "Ebenen aus dunkler Lava in alten Einschlagbecken",
        ],
        answer: 3,
        explain: "Lava hat die größten Becken geflutet, zum größten Teil vor mehr als drei Milliarden Jahren.",
      },
      {
        q: "Wann liegt die Rückseite des Mondes im vollen Sonnenlicht?",
        choices: ["Bei Neumond", "Bei Vollmond", "Nie", "Nur bei einer Mondfinsternis"],
        answer: 0,
        explain: "Bei Neumond steht die Sonne von der Erde aus gesehen hinter dem Mond und beleuchtet die von uns abgewandte Seite.",
      },
      {
        q: "Wie viel von der Mondoberfläche ist von der Erde aus im Lauf der Zeit zu sehen?",
        choices: ["Genau 50\u00a0%", "Etwa 41\u00a0%", "Etwa 59\u00a0%", "100\u00a0%"],
        answer: 2,
        explain: "Die Libration lässt uns abwechselnd ein wenig um jeden Rand blicken.",
      },
      {
        q: "Warum hat der Mond so viel mehr Krater als die Erde?",
        choices: [
          "Er wurde viel öfter getroffen als die Erde, weil er kein Magnetfeld besitzt",
          "Seine Schwerkraft zieht mehr Körper an",
          "Seine Krater sind Vulkane",
          "Ohne Luft, Wasser und wandernde Platten trägt nichts seine Krater ab",
        ],
        answer: 3,
        explain: "Die Erde wurde ebenso hart getroffen, aber Wetter und Geologie haben fast alle Spuren beseitigt.",
      },
    ],
  },
};

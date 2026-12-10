import type { LessonContentDe } from "../localize";

export const unit5De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "observing-the-weather": {
    Theory: () => (
      <>
        <h2>Ein Messgerät von Planetengröße</h2>
        <p>
          Jede Vorhersage beginnt mit einer Momentaufnahme der Atmosphäre, wie sie jetzt ist, und diese
          Aufnahme setzt sich aus einem weltweiten Beobachtungssystem zusammen, das die
          Weltorganisation für Meteorologie koordiniert. Kein einzelnes Instrument sieht alles; jedes misst
          etwas Bestimmtes, an bestimmten Orten, zu bestimmten Zeiten. Zu wissen, was jedes wirklich misst, ist
          der erste Schritt, um eine Vorhersage beurteilen zu können.
        </p>

        <h2>Am Boden und auf See</h2>
        <p>
          Mehr als zehntausend Landstationen melden mindestens alle paar Stunden, die meisten automatisch:
          Temperatur und Feuchte in einer belüfteten Hütte in 2 m Höhe, Luftdruck, Wind in 10 m Höhe,
          Niederschlag, Sonnenschein, Sicht und die Wolkenuntergrenze von einem <strong>Ceilometer</strong>,
          einem senkrecht nach oben gerichteten Laser. Schiffe, verankerte und treibende Bojen und Tausende
          tauchende Ozeansonden ergänzen die Meeresoberfläche und den Ozean darunter. Bodenstationen stehen in
          Europa dicht, über Ozeanen, Wüsten und den Polen dünn — eine Lücke, die der Rest des Systems füllen
          muss.
        </p>

        <h2>Hinauf durch die Atmosphäre</h2>
        <p>
          Zweimal am Tag, um 00 und 12 UTC, lassen weltweit rund 800 Stationen eine <strong>Radiosonde</strong>
          steigen: ein kleines Messpaket unter einem Wasserstoff- oder Heliumballon. Sie steigt mit etwa 5 m/s
          anderthalb bis zwei Stunden lang und meldet Temperatur, Feuchte und Luftdruck, während ihre
          GPS-Drift den Wind in jeder Höhe liefert, bis der Ballon in rund 30 km Höhe platzt. Radiosonden
          liefern die senkrechten Profile aus Lektion 4.1 direkt. Verkehrsflugzeuge steuern jeden Tag
          Tausende weitere Wind- und Temperaturmeldungen entlang ihrer Routen und bei Start und Landung bei.
        </p>

        <h2>Radar: den Regen sehen</h2>
        <p>
          Ein Wetterradar sendet kurze Mikrowellenimpulse aus (das deutsche Verbundnetz nutzt 17 Radare mit
          einer Wellenlänge von etwa 5 cm) und lauscht auf das Echo von Regentropfen, Schneeflocken und
          Hagel. Drei Dinge kommen zurück:
        </p>
        <ul>
          <li>
            <strong>Entfernung</strong>, aus der Laufzeit: Der Impuls läuft mit Lichtgeschwindigkeit hin und
            zurück, also kommt das Echo eines Ziels in der Entfernung r zurück nach
            <span className="formula" style={{ display: "block" }}>
              t = 2r ÷ c
              <span className="note">100 km entfernt: 0,67 Millisekunden</span>
            </span>
          </li>
          <li>
            <strong>Intensität</strong>, aus der Stärke des Echos (der Reflektivität, in dBZ). Größere Tropfen
            werfen viel stärker zurück, etwa mit der sechsten Potenz ihres Durchmessers, also wird das Echo mit
            einer Erfahrungsformel in eine Regenrate umgerechnet. Hagel liefert sehr starke Echos.
          </li>
          <li>
            <strong>Bewegung</strong>, aus der Doppler-Verschiebung: Tropfen, die sich auf das Radar zubewegen,
            senden das Signal mit etwas höherer Frequenz zurück, solche, die sich entfernen, mit niedrigerer.
            Sichtbar ist nur der Teil der Bewegung entlang des Strahls:
            <span className="formula" style={{ display: "block" }}>
              Δf = 2v ÷ λ
              <span className="note">v ist das Tempo auf das Radar zu oder von ihm weg; 10 m/s bei λ = 5,3 cm ergeben etwa 380 Hz</span>
            </span>
          </li>
        </ul>
        <p>
          Weil das Doppler-Radar nur die Komponente entlang seines Strahls sieht, erscheint ein gleichmäßiger
          Wind als Muster: am stärksten anströmend auf der windzugewandten Seite, am stärksten wegströmend auf
          der windabgewandten, und null, wo der Strahl rechtwinklig zum Wind steht. Aus diesem Muster lesen
          Meteorologen Windrichtung und -stärke ab; ein enges Paar aus anströmenden und wegströmenden
          Geschwindigkeiten nebeneinander verrät die Rotation einer Mesozyklone. Radar hat Grenzen: Der
          Strahl läuft geradeaus, während sich die Erde unter ihm wegkrümmt, also überschießt er weit vom
          Radar entfernt tiefen Regen, und Gebirge verdecken ihn.
        </p>

        <h2>Satelliten: alles sehen</h2>
        <ul>
          <li>
            <strong>Geostationäre Satelliten</strong>, 35.786 km über dem Äquator, halten mit der Erddrehung
            Schritt und beobachten ständig dieselbe Scheibe. Der europäische Meteosat tastet die volle Scheibe
            alle 10 Minuten ab, Europa noch öfter: Das sind die Wolkenfilme aus dem Fernsehwetter.
          </li>
          <li>
            <strong>Polarumlaufende Satelliten</strong>, etwa 800 km hoch, überfliegen jeden Punkt zweimal am
            Tag. Ihre Infrarot- und Mikrowellen-<em>Sondierer</em> messen die ausgesandte Strahlung bei vielen
            Wellenlängen und ermitteln daraus Temperatur und Feuchte in vielen Höhen, über jedem Ozean und
            jeder Wüste. Von allen Beobachtungen verbessern diese die Vorhersagequalität am meisten.
          </li>
        </ul>
        <p>
          Satellitenbilder gibt es in Kanälen. <strong>Sichtbare</strong> Bilder zeigen zurückgeworfenes
          Sonnenlicht — dicke Wolken hell, dünne grau — und werden nachts dunkel. <strong>Infrarot</strong>bilder
          zeigen die Temperatur dessen, was strahlt, also erscheinen kalte, hohe Wolkenobergrenzen hell und
          tiefe, warme Wolken dunkel, Tag und Nacht. <strong>Wasserdampf</strong>kanäle zeigen die Feuchte in
          der mittleren Troposphäre, auch wo keine Wolken sind, und machen die Wirbel des Strahlstroms
          sichtbar.
        </p>
        <div className="callout note">
          <span className="co-title">Von Messungen zum Startpunkt</span>
          <p>
            Beobachtungen sind verstreut, ungleich verteilt, und jede hat ihre Fehler. Vorhersagezentren
            kombinieren sie mit der vorherigen Kurzfristvorhersage in einem Schritt namens
            <strong> Datenassimilation</strong>, der jede Quelle nach ihrer Verlässlichkeit gewichtet und ein
            vollständiges, physikalisch stimmiges Bild der Atmosphäre erzeugt — den Startpunkt der nächsten
            Vorhersage (Lektion 5.2).
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Ein Doppler-Radar-Umlauf",
      intro: (
        <>
          <p>
            Ein Radar in der Mitte lässt seinen Strahl kreisen, mit Ringen alle 25 km bis 150 km. Regenzellen
            treiben mit einem Wind, den du einstellst. Wechsle zwischen den beiden Größen, die ein
            Doppler-Radar misst: <em>Reflektivität</em> (wie viel Regen) und <em>Radialgeschwindigkeit</em>
            (grün: auf das Radar zu; rot: vom Radar weg). Klick auf ein Echo, um die Impulslaufzeit zu sehen,
            die seine Entfernung ergab, und die Doppler-Verschiebung, die sein Tempo ergab. Die
            Radarwellenlänge beträgt 5,3 cm wie im deutschen Netz; der Anstieg des Strahls mit der Entfernung
            setzt die normale Brechung in der Atmosphäre voraus.
          </p>
          <ul>
            <li>Wähle ein Echo in 100 km Entfernung. Prüfe, dass die Laufzeit 2r ÷ c beträgt.</li>
            <li>Wechsle zur Geschwindigkeit. Wo liegt die Linie der Geschwindigkeit null, und was verrät sie über die Windrichtung?</li>
            <li>Wie hoch über dem Boden ist der Strahl in 150 km? Welchen Regen würde er übersehen?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wie ermittelt ein Wetterradar, wie weit ein Schauer entfernt ist?",
        choices: [
          "Aus der Helligkeit des Echos",
          "Aus der Zeit, die der Impuls hin und zurück braucht",
          "Aus der Doppler-Verschiebung des Echos",
          "Aus dem Winkel der Antenne",
        ],
        answer: 1,
        explain:
          "Der Impuls läuft mit Lichtgeschwindigkeit hin und zurück, also gilt Entfernung = c × t ÷ 2. Eine Laufzeit von 0,67 ms bedeutet 100 km.",
      },
      {
        q: "Ein Doppler-Radar misst für Regen, der sich deutlich bewegt, eine Radialgeschwindigkeit von null. Warum?",
        choices: [
          "Der Regen ist zu schwach zum Messen",
          "Das Radar steht im Reflektivitätsmodus",
          "Der Regen bewegt sich rechtwinklig zum Strahl, also bewegt sich nichts davon auf das Radar zu oder von ihm weg",
          "Doppler-Radare messen nur senkrechte Bewegung",
        ],
        answer: 2,
        explain:
          "Doppler misst nur die Komponente entlang des Strahls. Wo der Wind quer zum Strahl weht, ist die Radialgeschwindigkeit null — und diese Linie verrät die Windrichtung.",
      },
      {
        q: "Welches Satellitenbild zeigt hohe, kalte Wolkenobergrenzen auch nachts hell?",
        choices: ["Infrarot", "Sichtbar", "Radar", "Ultraviolett"],
        answer: 0,
        explain:
          "Infrarotbilder zeigen ausgesandte Wärmestrahlung. Kalte, hohe Wolkenobergrenzen werden hell dargestellt, und der Kanal funktioniert Tag und Nacht.",
      },
      {
        q: "Was messen Radiosonden, was Bodenstationen nicht können?",
        choices: [
          "Den Regen am Boden",
          "Meerestemperaturen",
          "Die Bewölkung in Achteln",
          "Temperatur, Feuchte, Druck und Wind in jeder Höhe bis etwa 30 km",
        ],
        answer: 3,
        explain:
          "Eine ballongetragene Sonde liefert zweimal am Tag ein vollständiges senkrechtes Profil — die Aufstiege, mit denen man Stabilität beurteilt und Vorhersagemodelle startet.",
      },
      {
        q: "Warum sind polarumlaufende Satelliten für Vorhersagen so wichtig?",
        choices: [
          "Sie sind näher an den Wolken als Radare",
          "Ihre Sondierer messen Temperatur- und Feuchteprofile über dem ganzen Globus, auch über Ozeanen ohne Stationen",
          "Sie machen jede Minute ein Bild",
          "Sie messen Regen direkt am Boden",
        ],
        answer: 1,
        explain:
          "Der größte Teil des Planeten hat keine Stationen. Infrarot- und Mikrowellensondierer füllen diese Lücken überall mit Profilen und verbessern Vorhersagen mehr als jede andere Beobachtungsart.",
      },
    ],
  },

  /* ================================================================ */
  "forecast-models": {
    Theory: () => (
      <>
        <h2>Wetter als Physikaufgabe</h2>
        <p>
          1904 vertrat der Norweger Vilhelm Bjerknes die Ansicht, Wettervorhersage solle eine Aufgabe der
          Physik sein: Kennt man den Zustand der Atmosphäre jetzt und die Gesetze, die sie regieren, kann man
          ihren späteren Zustand berechnen. Die Gesetze sind vertraut: Newtons zweites Gesetz für die bewegte
          Luft (mit Druckgradient- und Coriolis-Kraft aus Einheit 2), die Erhaltung der Masse, der erste
          Hauptsatz der Thermodynamik für Erwärmen und Abkühlen und eine Bilanz für Wasser in all seinen
          Zuständen.
        </p>
        <p>
          1922 versuchte Lewis Fry Richardson es von Hand: eine Sechs-Stunden-Vorhersage für zwei Punkte in
          Deutschland, die ihn Wochen kostete und völlig danebenlag, vor allem weil seine Startdaten nicht
          ausgeglichen waren. Er träumte von einem Saal mit 64.000 menschlichen Rechnern, die im Gleichtakt
          arbeiten. Die erste erfolgreiche Computervorhersage gelang 1950 auf dem ENIAC, und seither ist die
          Wettervorhersage eine Geschichte schnellerer Rechner, besserer Physik und vieler weiterer
          Beobachtungen.
        </p>

        <h2>Die Atmosphäre auf einem Gitter</h2>
        <p>
          Ein Modell teilt die Atmosphäre in Kästchen: ein waagerechtes Punktgitter über den ganzen Globus,
          gestapelt in 100 oder mehr Schichten bis in die Stratosphäre und darüber. Jedes Kästchen enthält
          Temperatur, Wind, Druck und Feuchte. Die Gleichungen werden dann jeweils um einige Minuten
          vorwärtsgerechnet, und jeder Schritt nutzt die Nachbarn, um zu bestimmen, wie sich jedes Kästchen
          ändert. Globale Modelle verwenden heute Gitterabstände von etwa 9–13 km (das Europäische Zentrum
          EZMW etwa 9 km, das ICON des Deutschen Wetterdienstes etwa 13 km); Regionalmodelle über Deutschland
          rechnen mit etwa 2 km.
        </p>
        <p>
          Alles, was kleiner ist als ein Gitterkästchen — einzelne Wolken, Turbulenz, der Aufwind eines
          Gewitters —, lässt sich nicht direkt berechnen. Es muss durch Faustregeln dargestellt werden, die
          seine mittlere Wirkung abschätzen, sogenannte <strong>Parametrisierungen</strong>, und sie sind eine
          der Hauptquellen für Modellfehler. Ein 2-km-Modell kann Gewitter ansatzweise direkt darstellen, ein
          9-km-Modell nicht.
        </p>

        <h2>Der Schmetterling</h2>
        <p>
          1961 startete Edward Lorenz am MIT eine einfache Wettersimulation neu, aus Zahlen, die er früher
          ausgedruckt hatte, und tippte 0,506 statt der gespeicherten 0,506127 ein. Innerhalb von ein paar
          simulierten Monaten hatten die beiden Läufe nichts mehr gemeinsam. Die Atmosphäre, erkannte er, ist
          <strong> chaotisch</strong>: Winzige Unterschiede im Anfangszustand wachsen, bei den großen
          Wettersystemen etwa mit einer Verdopplung alle ein, zwei Tage, bei kleinen Erscheinungen wie
          Schauern viel schneller, bis die Vorhersage nicht besser ist als ein zufälliger Tag derselben
          Jahreszeit.
        </p>
        <p>
          Da keine Messung perfekt ist und das Gitter immer etwas übersieht, beginnt jede Vorhersage mit
          kleinen Fehlern, und jede Vorhersage hat deshalb einen Horizont. Für das Wetter von Tag zu Tag liegt
          er bei etwa zwei Wochen. Innerhalb davon hat sich die Güte stetig verbessert: Eine Fünf-Tage-Vorhersage
          ist heute etwa so gut wie eine Drei-Tage-Vorhersage in den 1990er-Jahren — grob ein Tag nutzbarer
          Vorlauf pro Jahrzehnt.
        </p>

        <h2>Ensembles: die Unsicherheit vorhersagen</h2>
        <p>
          Statt das Modell einmal zu rechnen, rechnen Vorhersagezentren es viele Male aus leicht verschiedenen
          Anfangszuständen, die alle zu den Beobachtungen passen, und oft mit leicht verschiedener Physik. Das
          ist ein <strong>Ensemble</strong>; das EZMW rechnet zweimal täglich 51 Mitglieder. Stimmen die
          Mitglieder überein, ist die Sicherheit groß; fächern sie auf, ist die Vorhersage unsicher, und das
          Ensemble sagt, wie sehr.
        </p>
        <div className="formula">
          Wahrscheinlichkeit ≈ Mitglieder mit dem Ereignis ÷ alle Mitglieder
          <span className="note">zeigen 31 von 51 Mitgliedern morgen Regen in deinem Ort, liegt die Chance bei etwa 60 %</span>
        </div>
        <p>
          Daher kommt die &bdquo;Regenwahrscheinlichkeit von 60 %&ldquo; (Lektion 5.3). Die Streuung selbst ist
          eine Information: An manchen Tagen ist eine Sieben-Tage-Vorhersage verlässlich; an anderen ist schon
          der übernächste Tag unsicher, und eine ehrliche Vorhersage sagt das auch.
        </p>
        <div className="callout note">
          <span className="co-title">Modelle mit maschinellem Lernen</span>
          <p>
            Seit 2023 erreichen oder übertreffen Vorhersagemodelle, die mit maschinellem Lernen gebaut sind —
            trainiert auf Jahrzehnten rekonstruierten vergangenen Wetters statt mit den Gleichungen
            programmiert —, die herkömmlichen Modelle bei vielen Standardmaßen, bei einem winzigen Bruchteil des
            Rechenaufwands; das EZMW betreibt seit 2025 eines im Regelbetrieb. Sie hängen weiterhin am
            physikalischen System für ihre Trainingsdaten und für die Analyse, von der sie starten, und das
            Chaos begrenzt sie genau so wie jedes andere Modell.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Zwei fast gleiche Starts",
      intro: (
        <>
          <p>
            Das Modell hier ist die Spielzeug-Atmosphäre, die Lorenz selbst 1963 verwendete: drei Gleichungen,
            die ein von unten beheiztes Fluid beschreiben, das unregelmäßig zwischen zwei Zuständen hin- und
            herspringt, wie eine Wetterlage, die zwischen &bdquo;warm und trocken&ldquo; und &bdquo;kühl und
            nass&ldquo; wechselt. Zwei Läufe starten aus Zuständen, die sich um den winzigen Betrag
            unterscheiden, den du wählst. Sieh zu, wie sie einander folgen und sich dann trennen. Schalte ein
            Ensemble aus Mitgliedern mit ähnlich winzigen Unterschieden zu, um zu sehen, wie sich die Streuung —
            und die vorhergesagte Wahrscheinlichkeit des warmen Zustands — entwickelt. Die Zeitskala ist
            willkürlich; eine Modellzeiteinheit wird als ein &bdquo;Tag&ldquo; gezeigt.
          </p>
          <ul>
            <li>Starte die beiden Läufe 0,001 auseinander. An welchem Tag trennen sie sich sichtbar?</li>
            <li>Mach den Startfehler tausendmal kleiner. Wie viele Tage gewinnst du?</li>
            <li>Schalte das Ensemble ein. Wann wandert die Wahrscheinlichkeit des warmen Zustands Richtung 50 %?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was tut ein numerisches Wettervorhersagemodell eigentlich?",
        choices: [
          "Es sucht vergangenes Wetter, das dem heutigen ähnelt, und übernimmt, was danach geschah",
          "Es rechnet die Gleichungen für Bewegung, Masse, Energie und Wasser auf einem dreidimensionalen Gitter in der Zeit vorwärts",
          "Es schreibt die Bewegung der Wolken auf Satellitenbildern fort",
          "Es mittelt die Vorhersagen menschlicher Fachleute",
        ],
        answer: 1,
        explain:
          "Ein Modell sind die Gesetze der Physik, Kästchen für Kästchen angewandt, jeweils einige Minuten weiter, ausgehend von einem aus Beobachtungen gebauten Anfangszustand.",
      },
      {
        q: "Warum werden Vorgänge wie einzelne Wolken in einem globalen Modell „parametrisiert“?",
        choices: [
          "Sie sind kleiner als ein Gitterkästchen, also muss ihre mittlere Wirkung abgeschätzt werden",
          "Sie beeinflussen das Wetter nicht",
          "Sie sind zu schnell für Satelliten",
          "Sie kommen nur in den Tropen vor",
        ],
        answer: 0,
        explain:
          "Bei Kästchen von etwa 10 km fällt eine einzelne Quellwolke durchs Gitter. Ihre Wirkung auf Wärme, Feuchte und Impuls wird stattdessen mit Regeln abgeschätzt.",
      },
      {
        q: "Was entdeckte Lorenz, als er 0,506127 auf 0,506 rundete?",
        choices: [
          "Sein Computer hatte einen Defekt",
          "Runden macht Vorhersagen genauer",
          "Die Atmosphäre kehrt immer in denselben Zustand zurück",
          "Winzige Unterschiede im Anfangszustand wachsen, bis die beiden Vorhersagen völlig verschieden sind",
        ],
        answer: 3,
        explain:
          "Diese Empfindlichkeit gegenüber den Anfangsbedingungen — das Chaos — setzt detaillierten Wettervorhersagen eine Grenze von etwa zwei Wochen.",
      },
      {
        q: "In einem Ensemble mit 51 Mitgliedern zeigen 13 morgen mehr als 20 mm Regen. Die Wahrscheinlichkeit für mehr als 20 mm liegt bei etwa…",
        choices: ["13 %", "51 %", "25 %", "65 %"],
        answer: 2,
        explain: "13 ÷ 51 ≈ 0,25, also etwa 25 %.",
      },
      {
        q: "Was verrät dir eine große Streuung zwischen den Ensemblemitgliedern?",
        choices: [
          "Das Modell ist abgestürzt",
          "Das Wetter wird extrem",
          "Die Vorhersage ist unsicher: Kleine Unterschiede am Start führen zu sehr verschiedenen Ergebnissen",
          "Die Beobachtungen waren alle falsch",
        ],
        answer: 2,
        explain:
          "Die Streuung misst die Vorhersagbarkeit. Ein enges Ensemble heißt Sicherheit; ein weites heißt, dass der Ausgang an diesem Tag wirklich unsicher ist.",
      },
    ],
  },

  /* ================================================================ */
  "reading-forecasts": {
    Theory: () => (
      <>
        <h2>Was „60 % Regenwahrscheinlichkeit“ bedeutet</h2>
        <p>
          Eine Niederschlagswahrscheinlichkeit ist eine Aussage über einen Ort und einen Zeitraum: die Chance,
          dass an deinem Ort zum Beispiel morgen mindestens eine kleine messbare Regenmenge (meist 0,1–0,2 mm)
          fällt. Sie heißt <em>nicht</em>, dass es 60 % des Tages regnet oder auf 60 % der Fläche. Sie heißt:
          An all den Tagen, an denen die Vorhersage 60 % sagt, sollte es an deinem Ort an etwa sechs von zehn
          regnen.
        </p>
        <p>
          Deshalb lässt sich eine einzelne Wahrscheinlichkeitsvorhersage weder richtig noch falsch nennen.
          Sagt sie 60 %, und es bleibt trocken, ist nichts schiefgegangen: Vier Tage von zehn sollten trocken
          bleiben. Eine Wahrscheinlichkeitsvorhersage lässt sich nur über viele Tage beurteilen — dann aber
          ziemlich genau.
        </p>

        <h2>Zuverlässigkeit: Meinen die Zahlen, was sie sagen?</h2>
        <p>
          Sammle alle Tage, an denen die Vorhersage 30 % sagte, und zähl, wie oft es regnete; dann dasselbe für
          40 %, 50 % und so weiter. Bei einem <strong>zuverlässigen</strong> Vorhersager stimmen die beobachteten
          Häufigkeiten mit den vorhergesagten Wahrscheinlichkeiten überein: Regen an 30 % der
          &bdquo;30-%-Tage&ldquo;, an 70 % der &bdquo;70-%-Tage&ldquo;. Gegeneinander aufgetragen liegen sie auf
          der Diagonale eines <strong>Zuverlässigkeitsdiagramms</strong>. Punkte unter der Diagonale bedeuten,
          dass zu oft Regen angesagt wird; Punkte darüber, dass Regen unterschätzt wird. Gute Wetterdienste
          sind beim Regen nahezu zuverlässig.
        </p>

        <h2>Der Brier-Score</h2>
        <p>
          Zuverlässigkeit allein genügt nicht: Wer immer das langjährige Mittel vorhersagt (&bdquo;jeden Tag
          30 %&ldquo;), ist vollkommen zuverlässig und vollkommen nutzlos. Eine Vorhersage sollte auch
          <em> trennscharf</em> sein — an Regentagen selbstbewusst hoch und an trockenen niedrig. Das
          Standardmaß, das beides belohnt, ist der <strong>Brier-Score</strong>: Quadriere für jeden Tag den
          Unterschied zwischen der vorhergesagten Wahrscheinlichkeit p und dem, was geschah, o (1 bei Regen, 0
          ohne), und bilde den Mittelwert.
        </p>
        <div className="formula">
          BS = Mittelwert von (p − o)²
          <span className="note">0 ist perfekt; 70 % an einem Regentag kosten (0,7 − 1)² = 0,09</span>
        </div>

        <h2>Güte: besser als was?</h2>
        <p>
          Eine Bewertung allein sagt wenig: Regen in der Sahara vorherzusagen ist leicht. Vorhersagen werden
          deshalb mit einfachen Vergleichsvorhersagen verglichen, die überhaupt keine Meteorologie brauchen:
        </p>
        <ul>
          <li><strong>Klimatologie</strong>: immer das langjährige Mittel für diesen Ort und diese Jahreszeit vorhersagen.</li>
          <li>
            <strong>Persistenz</strong>: Morgen wird wie heute. Für den nächsten Tag ist sie erstaunlich schwer
            zu schlagen, weil Wetter oft tagelang anhält.
          </li>
        </ul>
        <div className="formula">
          Gütemaß = 1 − Score(Vorhersage) ÷ Score(Vergleich)
          <span className="note">1 ist perfekt, 0 nicht besser als der Vergleich, negativ schlechter</span>
        </div>
        <p>
          Für die Temperatur ist das übliche Maß der <strong>mittlere absolute Fehler</strong>: die mittlere
          Größe der Abweichung in °C. Eine gute Vorhersage der morgigen Höchsttemperatur liegt im Mittel etwa
          1–1,5 °C daneben, fünf Tage im Voraus etwa 2–2,5 °C. Die Persistenz der Tageshöchstwerte liegt bei
          wechselhaftem mitteleuropäischem Wetter typisch 2–3 °C daneben.
        </p>
        <div className="callout note">
          <span className="co-title">Vorhersagen gut nutzen</span>
          <p>
            Lies die Wahrscheinlichkeit, nicht nur das Symbol: Eine Wolke mit Regentropfen kann 20 % oder 90 %
            bedeuten. Für Entscheidungen wäge die Wahrscheinlichkeit gegen das ab, was auf dem Spiel steht: 20 %
            können genügen, um die Wäsche hereinzuholen, und sind viel zu viel, um zu einer Bergtour in ein
            Gebiet aufzubrechen, in dem Gewitter möglich sind. Schau dir mehr als einen Tag an: Ändert sich die
            Vorhersage für morgen von Lauf zu Lauf, ist sie unsicher, egal was die App zeigt. Warnungen des
            nationalen Wetterdienstes (in Deutschland des DWD) gibt es genau für die Tage, an denen viel auf dem
            Spiel steht.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Ein Monat Vorhersagen",
      intro: (
        <>
          <p>
            Du bist für einen simulierten Monat von 30 Tagen der Vorhersager einer Stadt in mittleren Breiten.
            Jeden Tag bekommst du die Hinweise, die ein Meteorologe hätte — die Barometertendenz, den Himmel und
            was das Modell-Ensemble sagt —, und gibst eine Regenwahrscheinlichkeit für morgen aus. Dann
            geschieht der Tag. Die Ergebnisse werden aus den wahren Chancen hinter den Hinweisen gezogen, also
            liegt auch ein perfekter Vorhersager manchmal &bdquo;falsch&ldquo;. Sieh dir am Ende dein
            Zuverlässigkeitsdiagramm und deinen Brier-Score im Vergleich zur Klimatologie an. Oder lass einen der
            automatischen Vorhersager den Monat spielen, um Stile zu vergleichen.
          </p>
          <ul>
            <li>Spiel den Monat selbst. Liegt dein Diagramm nahe der Diagonale?</li>
            <li>Lass den Vorhersager „immer 30 %“ laufen. Warum ist er zuverlässig, aber ohne Güte?</li>
            <li>Lass den zu selbstsicheren Vorhersager laufen, der nur 0 % oder 100 % sagt. Was passiert mit seinem Brier-Score?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Eine Vorhersage gab 70 % Regenwahrscheinlichkeit an, und es regnete. Wie groß ist der Brier-Score für diesen einen Tag?",
        answer: 0.09,
        unit: "",
        tolerancePct: 2,
        hint: "(p − o)² mit p = 0,7 und o = 1.",
        explain: "(0,7 − 1)² = (−0,3)² = 0,09. Wäre es trocken geblieben, läge der Score bei 0,7² = 0,49.",
      },
      {
        prompt:
          "Vier Tage Vorhersagen: 80 % (es regnete), 20 % (trocken), 60 % (trocken), 90 % (es regnete). Wie groß ist der Brier-Score über die vier Tage?",
        answer: 0.1125,
        unit: "",
        tolerancePct: 2,
        hint: "Quadriere jede Abweichung: (0,8 − 1)², (0,2 − 0)², (0,6 − 0)², (0,9 − 1)², dann mitteln.",
        explain: "0,04 + 0,04 + 0,36 + 0,01 = 0,45, und 0,45 ÷ 4 = 0,1125. Die 60 % am trockenen Tag kosteten am meisten.",
      },
      {
        prompt:
          "Über eine Saison erreicht ein Vorhersager einen Brier-Score von 0,12, während die klimatologische Wahrscheinlichkeit 0,24 erreicht. Wie groß ist das Brier-Gütemaß?",
        answer: 0.5,
        unit: "",
        tolerancePct: 2,
        hint: "Güte = 1 − Vorhersage ÷ Vergleich.",
        explain: "1 − 0,12 ÷ 0,24 = 1 − 0,5 = 0,5: Der Vorhersager beseitigt die Hälfte des Fehlers, den die Klimatologie übrig lässt.",
      },
    ],
    quiz: [
      {
        q: "Die Vorhersage für deinen Ort sagt „60 % Regenwahrscheinlichkeit morgen“. Was heißt das?",
        choices: [
          "Es regnet 60 % des Tages",
          "60 % der Region bekommen Regen",
          "An Tagen mit dieser Vorhersage fällt an einem bestimmten Ort etwa 6-mal von 10 messbarer Regen",
          "Es fällt 60 % mehr Regen als üblich",
        ],
        answer: 2,
        explain:
          "Eine Niederschlagswahrscheinlichkeit ist die Chance auf mindestens eine kleine messbare Menge an einem Punkt im angegebenen Zeitraum.",
      },
      {
        q: "Eine Vorhersage sagte 20 %, und es regnete. War die Vorhersage falsch?",
        choices: [
          "Nicht unbedingt: Auf eine 20-%-Vorhersage sollte etwa an einem von fünf Tagen Regen folgen",
          "Ja, immer",
          "Ja, außer der Regen war leicht",
          "Nein, weil man Regen nicht vorhersagen kann",
        ],
        answer: 0,
        explain:
          "Einzelne Wahrscheinlichkeitsvorhersagen sind weder richtig noch falsch. Nur über viele Fälle lässt sich prüfen, ob es an den 20-%-Tagen wirklich etwa 20 % der Zeit regnete.",
      },
      {
        q: "Ein Vorhersager, der immer das langjährige Mittel „30 %“ sagt, ist…",
        choices: [
          "unzuverlässig und ohne Güte",
          "der bestmögliche Vorhersager",
          "unzuverlässig, aber gut",
          "zuverlässig, aber ohne Güte gegenüber der Klimatologie",
        ],
        answer: 3,
        explain:
          "Über lange Zeit regnet es an 30 % dieser Tage, also ist die Vorhersage zuverlässig — aber sie unterscheidet nie nasse von trockenen Tagen und hat deshalb keine Güte.",
      },
      {
        q: "Warum ist „wie heute“ (Persistenz) ein nützlicher Vergleich?",
        choices: [
          "Es ist die amtliche Vorhersagemethode",
          "Wetter hält oft tagelang an, also ist Persistenz kurzfristig schwer zu schlagen, und eine Vorhersage, die sie nicht schlägt, bringt nichts",
          "Sie stimmt im Sommer immer",
          "Computermodelle machen das so",
        ],
        answer: 1,
        explain:
          "Persistenz braucht überhaupt kein Können. Schlägt deine Vorhersage sie nicht, hat die Meteorologie nichts beigetragen.",
      },
      {
        q: "Was bedeutet ein Brier-Gütemaß von 0?",
        choices: [
          "Eine perfekte Vorhersage",
          "Eine Vorhersage, die schlechter ist als der Vergleich",
          "Eine Vorhersage ohne Regen",
          "Eine Vorhersage, die nicht besser ist als die Vergleichsvorhersage",
        ],
        answer: 3,
        explain: "Güte = 1 − BS ÷ BS(Vergleich). Gleiche Scores ergeben 0; besser als der Vergleich ist positiv, schlechter negativ.",
      },
    ],
  },
};

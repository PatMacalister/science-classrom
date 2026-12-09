import type { LessonContentDe } from "../localize";

export const unit3De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  starlight: {
    Theory: () => (
      <>
        <h2>Der einzige Bote</h2>
        <p>
          Abgesehen von ein paar Meteoriten, einigen Mondgesteinen und einer Handvoll Proben von
          Asteroiden und Kometen hat noch nie ein Stück des Universums ein Labor erreicht. Was bei
          uns ankommt, ist <strong>Licht</strong> — sichtbares Licht und dazu Radiowellen, Infrarot,
          Ultraviolett, Röntgen- und Gammastrahlen, die alle dasselbe sind, nur mit anderer
          Wellenlänge. Sichtbares Licht ist ein schmaler Ausschnitt von etwa 380 nm (Violett) bis
          750 nm (Rot). Astronomie ist zum großen Teil die Kunst, aus diesem Licht jeden Tropfen
          Information herauszupressen.
        </p>

        <h2>Farbe ist Temperatur</h2>
        <p>
          Erhitze etwas stark genug, und es glüht: Eine Herdplatte wird dunkelrot, ein Glühfaden
          gelbweiß. Ein Stern macht es genauso. Sein Leuchten folgt einer typischen Kurve, der{" "}
          <strong>Wärmestrahlung</strong> oder <strong>Schwarzkörperstrahlung</strong>, deren
          Maximum mit steigender Temperatur zu kürzeren Wellenlängen wandert. Das ist das{" "}
          <strong>Wiensche Verschiebungsgesetz</strong>:
        </p>
        <div className="formula">
          λ<sub>max</sub> = 2.898.000 nm·K ÷ T
          <span className="note">die Sonne, 5.772 K: Maximum bei 502 nm, im Grünen — doch alle Farben gemischt wirken weiß</span>
        </div>
        <p>
          Kühle Sterne mit etwa 3.500 K strahlen am stärksten im Infraroten und wirken orangerot,
          wie Beteigeuze und Antares. Heiße Sterne mit 10.000–30.000 K haben ihr Maximum im
          Ultravioletten und wirken blauweiß, wie Rigel und Spica. Schau dir an einem Winterabend
          (auf der Südhalbkugel an einem Sommerabend) den Orion an: Seine beiden hellsten Sterne
          sind eine Thermometeranzeige, die du mit bloßem Auge ablesen kannst. Heißere Sterne
          strahlen außerdem von jedem Quadratmeter viel stärker: Die Leistung wächst mit T⁴, doppelte
          Temperatur bedeutet also 16-fache Leistung.
        </p>

        <h2>Strichcodes im Regenbogen</h2>
        <p>
          Zerlegt man Sonnenlicht mit einem Prisma oder einem feinen Gitter, ist der Regenbogen von
          Hunderten dünner dunkler Linien durchzogen. Jedes chemische Element schluckt Licht nur bei
          seinen ganz eigenen, exakten Wellenlängen, darum sind diese{" "}
          <strong>Absorptionslinien</strong> Fingerabdrücke dessen, was die äußeren Schichten des
          Sterns enthalten.
        </p>
        <table>
          <thead>
            <tr><th>Linie</th><th>Wellenlänge</th><th>Element</th></tr>
          </thead>
          <tbody>
            <tr><td>Hα</td><td>656,3 nm</td><td>Wasserstoff</td></tr>
            <tr><td>Hβ, Hγ, Hδ</td><td>486,1, 434,0, 410,2 nm</td><td>Wasserstoff</td></tr>
            <tr><td>D-Linien</td><td>589,0, 589,6 nm</td><td>Natrium</td></tr>
            <tr><td>H und K</td><td>396,8, 393,4 nm</td><td>Calcium (ionisiert)</td></tr>
          </tbody>
        </table>
        <p>
          Helium wurde auf diesem Weg entdeckt — 1868 als unbekannte gelbe Linie im Sonnenspektrum,
          Jahrzehnte bevor man es auf der Erde fand. Die Linien hängen auch von der Temperatur ab.
          Wasserstofflinien sind in weißen Sternen von etwa 10.000 K am stärksten; in kühleren
          Sternen übernehmen Calcium- und Natriumlinien, und die kühlsten zeigen breite Banden von
          Molekülen. Ordnet man Sterne nach ihren Linien, erhält man die{" "}
          <strong>Spektralklassen</strong>, von der heißesten zur kühlsten:
        </p>
        <div className="formula">
          O — B — A — F — G — K — M
          <span className="note">von über 30.000 K bis hinab zu etwa 2.500 K; die Sonne ist ein G-Stern</span>
        </div>

        <h2>Linien, die wandern: die Dopplerverschiebung</h2>
        <p>
          Entfernt sich ein Stern von uns, wird jede Welle ein wenig gedehnt, und alle seine
          Linien erscheinen zum Roten hin verschoben: eine <strong>Rotverschiebung</strong>. Kommt
          er auf uns zu, verschieben sie sich zum Blauen. Die Größe der Verschiebung verrät die
          Geschwindigkeit entlang unserer Sichtlinie:
        </p>
        <div className="formula">
          Δλ ÷ λ = v ÷ c
          <span className="note">Hα bei 656,3 nm wandert pro km/s um 0,0022 nm — winzig, aber messbar</span>
        </div>
        <p>
          Das Muster der Linien bleibt gleich, also erkennen Astronomen den Strichcode wieder und
          messen, wie weit er verrutscht ist. Die Verschiebung verrät Sterne, die einander
          umkreisen, Planeten, die an ihren Sternen zerren, die Drehung von Galaxien und, wie du
          später sehen wirst, die Ausdehnung des Universums selbst. Sie meldet nur Bewegung{" "}
          <em>auf uns zu oder von uns weg</em>: Seitliche Bewegung erzeugt keine Verschiebung.
        </p>

        <div className="callout note">
          <span className="co-title">Jenseits des Lichts</span>
          <p>
            Zum Licht sind zwei weitere Boten hinzugekommen: Neutrinos, geisterhafte Teilchen, die
            seit den 1960er-Jahren aus dem Sonnenkern und 1987 von einem explodierenden Stern
            aufgefangen wurden, und seit 2015 Gravitationswellen, Kräuselungen des Raums selbst von
            verschmelzenden Schwarzen Löchern. Die meisten Nachrichten bringt aber noch immer das
            Licht.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Das Spektroskop",
      intro: (
        <>
          <p>
            Ein Stern mit der Temperatur, die du wählst. Oben links seine Farbe, oben rechts seine
            Strahlung über die Wellenlängen, mit markiertem sichtbarem Bereich und dem Maximum nach
            dem Wienschen Gesetz. Darunter sein Spektrum im Spektroskop: die dunklen
            Absorptionslinien von Wasserstoff, Helium, Natrium, Calcium und Molekülen, deren Stärke
            von der Temperatur abhängt, und zum Vergleich ein Streifen von einer ruhenden Laborlampe.
            Gib dem Stern eine Geschwindigkeit entlang deiner Sichtlinie und sieh zu, wie das ganze
            Muster verrutscht. Die Linienstärken sind vereinfacht, Positionen und Verschiebungen echt.
          </p>
          <ul>
            <li>Fahre von 3.000 K bis 30.000 K. Bei welcher Temperatur sind die Wasserstofflinien am dunkelsten?</li>
            <li>Vergleiche die Farben von Beteigeuze und Rigel mit den Wellenlängen ihrer Maxima.</li>
            <li>Stell die Geschwindigkeit auf +3.000 km/s und lies die Verschiebung von Hα ab. Passt sie zu Δλ = λ · v ÷ c?</li>
            <li>Mach die Geschwindigkeit negativ. In welche Richtung wandern die Linien?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Beteigeuze wirkt orangerot, Rigel blauweiß. Was sagt dir das?",
        choices: [
          "Beteigeuze entfernt sich von uns, Rigel kommt auf uns zu",
          "Beteigeuze ist viel kühler als Rigel",
          "Beteigeuze ist viel weiter entfernt",
          "Rigel besteht aus anderen Elementen",
        ],
        answer: 1,
        explain: "Die Farbe eines Sterns folgt seiner Oberflächentemperatur: etwa 3.600 K bei Beteigeuze, etwa 12.000 K bei Rigel.",
      },
      {
        q: "Wo liegt nach dem Wienschen Gesetz das Strahlungsmaximum eines 3.000 K heißen Sterns?",
        choices: [
          "Bei etwa 300 nm, im Ultravioletten",
          "Bei etwa 500 nm, im Grünen",
          "Bei etwa 600 nm, im Orangen",
          "Bei etwa 970 nm, im Infraroten",
        ],
        answer: 3,
        explain: "λ = 2.898.000 nm·K ÷ 3.000 K ≈ 966 nm, knapp jenseits des roten Lichts.",
      },
      {
        q: "Was verraten die dunklen Linien im Spektrum eines Sterns?",
        choices: [
          "Welche Elemente in den äußeren Schichten des Sterns stecken",
          "Die Größe des Sterns",
          "Lücken im Spiegel des Teleskops",
          "Planeten, die vor dem Stern vorbeiziehen",
        ],
        answer: 0,
        explain: "Jedes Element absorbiert bei seinen eigenen exakten Wellenlängen, darum ist das Linienmuster ein chemischer Fingerabdruck.",
      },
      {
        q: "Alle Linien im Spektrum eines Sterns sind leicht zu längeren Wellenlängen verschoben. Was geschieht?",
        choices: [
          "Der Stern heizt sich auf",
          "Der Stern bewegt sich quer über den Himmel",
          "Der Stern entfernt sich von uns",
          "Der Stern wird älter",
        ],
        answer: 2,
        explain: "Eine Rotverschiebung des ganzen Musters bedeutet Bewegung von uns weg. Die Verschiebung misst nur die Bewegung entlang der Sichtlinie.",
      },
      {
        q: "Welche Reihe ordnet die Spektralklassen von der heißesten zur kühlsten?",
        choices: [
          "M K G F A B O",
          "O B A F G K M",
          "A B F G K M O",
          "G K M O B A F",
        ],
        answer: 1,
        explain: "O-Sterne sind am heißesten, über 30.000 K; M-Sterne am kühlsten, unter etwa 3.700 K. Die Sonne mit 5.772 K gehört zur Klasse G.",
      },
    ],
  },

  /* ================================================================ */
  telescopes: {
    Theory: () => (
      <>
        <div className="callout warn">
          <span className="co-title">Niemals zur Sonne</span>
          <p>
            Richte niemals ein Teleskop oder Fernglas auf die Sonne, nicht einmal für einen
            Augenblick, und schau niemals direkt in die Sonne. Ein Teleskop bündelt Sonnenlicht so
            stark, dass es die Netzhaut sofort und dauerhaft verbrennt, ohne Schmerz. Beobachte die
            Sonne nur durch <strong>Projektion</strong>: Lass ihr Bild hinter einer Lochblende auf
            eine weiße Karte fallen, oder hinter einem Teleskop, das jemand Erfahrenes für die
            Projektion aufgebaut hat, und schau auf die Karte, niemals durch das Instrument.
          </p>
        </div>

        <h2>Aufgabe eins: Licht sammeln</h2>
        <p>
          Deine Pupille öffnet sich im Dunkeln auf etwa 7 mm. Die Hauptlinse oder der Hauptspiegel
          eines Teleskops — seine <strong>Öffnung</strong> <em>D</em> — ist ein viel größerer Eimer
          für Licht, und das gesammelte Licht wächst mit der Fläche, also mit D²:
        </p>
        <div className="formula">
          Lichtsammelvermögen = (D ÷ 7 mm)²
          <span className="note">ein 100-mm-Teleskop sammelt etwa 200-mal so viel Licht wie dein Auge</span>
        </div>
        <p>
          Deshalb brauchen schwache Galaxien und Nebel große Öffnungen, und deshalb haben
          Forschungsteleskope Spiegel von 8 bis 10 m Durchmesser — ein 39-m-Riese entsteht gerade in
          Chile.
        </p>

        <h2>Aufgabe zwei: Details auflösen</h2>
        <p>
          Licht ist eine Welle, und eine Welle, die durch eine runde Öffnung tritt, läuft ein wenig
          auseinander. Selbst ein perfektes Teleskop macht aus einem punktförmigen Stern ein winziges
          Scheibchen mit schwachen Ringen, das <strong>Beugungsscheibchen</strong> (Airy-Muster).
          Zwei Sterne, die näher beieinanderstehen als etwa ein Scheibchenradius, verschwimmen zu
          einem. Der kleinste Abstand, den ein Teleskop für gelbgrünes Licht trennen kann, ist:
        </p>
        <div className="formula">
          θ ≈ 138″ ÷ D (in mm)
          <span className="note">″ = Bogensekunden, 1/3.600 Grad; ein 100-mm-Teleskop trennt Sterne im Abstand von 1,4″</span>
        </div>
        <p>
          Größere Öffnungen liefern schärfere Bilder. In der Praxis setzt die Luft eine zweite
          Grenze: Turbulenz verschmiert Sternbilder auf typischerweise 1–3″, das sogenannte{" "}
          <strong>Seeing</strong>. Darum stehen große Sternwarten auf hohen, trockenen Bergen, darum
          wurde das Hubble-Weltraumteleskop über die Luft gebracht, und darum nutzen große moderne
          Teleskope adaptive Optik, die ihre Spiegel hunderte Male pro Sekunde verformt, um das
          Flimmern rückgängig zu machen.
        </p>

        <h2>Aufgabe drei: vergrößern</h2>
        <p>
          Die Hauptlinse oder der Hauptspiegel erzeugt im Abstand seiner Brennweite <em>F</em> ein
          Bild; eine kleine Linse, das <strong>Okular</strong> mit der Brennweite <em>f</em>,
          vergrößert es für dein Auge. Wechsle das Okular, um die Vergrößerung zu ändern:
        </p>
        <div className="formula">
          V = F ÷ f
          <span className="note">ein Teleskop mit 1.000 mm Brennweite vergrößert mit einem 25-mm-Okular 40-fach</span>
        </div>
        <p>
          Vergrößerung kann keine Details erschaffen, die die Öffnung nicht eingefangen hat.
          Jenseits von etwa <strong>2 × D</strong> (in mm) vergrößerst du nur noch die Unschärfe —
          die &bdquo;600-fach!&ldquo; auf dem Karton eines 60-mm-Teleskops sind ein Verkaufstrick;
          sinnvoll sind etwa 120-fach. Zu wenig Vergrößerung hat aber auch ihren Preis: Das
          menschliche Auge kann Punkte, die näher als etwa 1 Bogenminute beieinanderliegen, nicht
          trennen, also muss ein Paar, das das Teleskop auflöst, noch genug vergrößert werden, damit
          du zwei siehst.
        </p>

        <h2>Linsen und Spiegel</h2>
        <p>
          <strong>Refraktoren</strong> (Linsenteleskope) arbeiten mit einer Linse; sie sind
          geschlossen und scharf, werden aber mit wachsender Größe teuer und schwer.{" "}
          <strong>Reflektoren</strong> (Spiegelteleskope) arbeiten mit einem gekrümmten Spiegel;
          Newton baute 1668 das erste brauchbare, und jedes große Forschungsteleskop seit etwa 1900
          ist ein Spiegelteleskop, weil man einen Spiegel von hinten stützen kann und er keine
          Farbsäume erzeugt. Als erstes Instrument zeigt ein gutes Fernglas (zum Beispiel 10×50:
          10-fach, 50 mm) die Mondkrater, die vier hellen Jupitermonde und Tausende Sterne, die mit
          bloßem Auge unsichtbar sind.
        </p>
      </>
    ),
    lab: {
      title: "Trenne den Doppelstern",
      intro: (
        <>
          <p>
            Der Blick durch das Okular auf zwei gleich helle Sterne in einem wählbaren Abstand. Die
            Sternbilder sind für die eingestellte Öffnung aus der Wellennatur des Lichts berechnet
            (das Beugungsscheibchen) und, wenn du es einschaltest, von der Atmosphäre verschmiert.
            Ihre Größe auf dem Bildschirm folgt der Vergrößerung, so wie sie in deinem Auge
            erscheinen würden. Ein klassisches echtes Ziel ist ε Lyrae, der &bdquo;Doppel-Doppelstern&ldquo;
            nahe der Wega: zwei Paare, jeweils etwa 2,3″ auseinander.
          </p>
          <ul>
            <li>Stell den Abstand auf 2,3″. Welche kleinste Öffnung trennt das Paar bei ruhiger Luft?</li>
            <li>Behalte diese Öffnung und schalte 3″ Seeing ein. Was passiert, und hilft mehr Vergrößerung?</li>
            <li>Nimm bei guter Trennung ein langbrennweitiges Okular. Warum verschmelzen die Sterne für dein Auge wieder?</li>
            <li>Treib die Vergrößerung über das Doppelte der Öffnung in mm. Siehst du mehr oder nur größere Unschärfe?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Ein Teleskop hat 1.000 mm Brennweite. Welche Vergrößerung liefert ein 25-mm-Okular?",
        answer: 40,
        unit: "×",
        tolerancePct: 1,
        hint: "V = F ÷ f.",
        explain: "1.000 mm ÷ 25 mm = 40-fach.",
      },
      {
        prompt: "Welchen kleinsten Abstand in Bogensekunden kann ein 200-mm-Teleskop auflösen (θ ≈ 138″ ÷ D in mm)?",
        answer: 0.69,
        unit: "″",
        tolerancePct: 2,
        hint: "Teile 138 durch die Öffnung in Millimetern.",
        explain: "138 ÷ 200 = 0,69″ — zumindest in einer Nacht mit gutem Seeing.",
      },
      {
        prompt: "Wie viel mehr Licht sammelt ein 100-mm-Teleskop als ein dunkeladaptiertes Auge mit 7 mm Pupille?",
        answer: 204,
        unit: "×",
        tolerancePct: 2,
        hint: "Das gesammelte Licht wächst mit der Fläche: Bilde das Verhältnis der Durchmesser und quadriere es.",
        explain: "(100 ÷ 7)² = 14,29² = 204. Das bringt etwa 5,8 Größenklassen: Sterne bis etwa 12. Größe werden sichtbar.",
      },
    ],
    quiz: [
      {
        q: "Welche Zahl ist bei der Wahl eines Teleskops die wichtigste?",
        choices: [
          "Die höchste Vergrößerung",
          "Die Länge des Tubus",
          "Die Öffnung, der Durchmesser von Hauptlinse oder Hauptspiegel",
          "Die Zahl der mitgelieferten Okulare",
        ],
        answer: 2,
        explain: "Die Öffnung bestimmt sowohl das gesammelte Licht als auch das feinste Detail. Die Vergrößerung ist bloß eine Frage des Okulars.",
      },
      {
        q: "Die Öffnung eines Teleskops wird von 100 mm auf 200 mm verdoppelt. Wie viel mehr Licht sammelt es?",
        choices: [
          "Doppelt so viel",
          "Viermal so viel",
          "Achtmal so viel",
          "Gleich viel",
        ],
        answer: 1,
        explain: "Das Lichtsammelvermögen wächst mit der Fläche der Öffnung, also mit D². Doppelter Durchmesser ergibt vierfaches Licht.",
      },
      {
        q: "Warum wirken Sternbilder in einem großen Teleskop oft größer als die theoretische Grenze?",
        choices: [
          "Turbulenz in der Erdatmosphäre verschmiert sie, ein Effekt namens Seeing",
          "Die Sterne sind tatsächlich so groß",
          "Der Spiegel ist zu schwer",
          "Das Okular fügt Ringe hinzu",
        ],
        answer: 0,
        explain: "Das Seeing verschmiert Sterne typischerweise auf 1–3″, gröber als die Beugungsgrenze eines großen Teleskops. Weltraumteleskope und adaptive Optik umgehen das.",
      },
      {
        q: "Ein 60-mm-Teleskop wird mit 600-facher Vergrößerung beworben. Was stimmt daran nicht?",
        choices: [
          "Nichts; mehr Vergrößerung zeigt immer mehr",
          "60-mm-Teleskope können gar nicht vergrößern",
          "600-fach ist für jedes Teleskop zu wenig",
          "Sein sinnvolles Maximum liegt bei etwa 120-fach; darüber wächst nur die Unschärfe",
        ],
        answer: 3,
        explain: "Die sinnvolle Grenze liegt bei etwa 2 × D in mm. Darüber kommt kein Detail hinzu; das Bild wird nur größer, dunkler und unschärfer.",
      },
      {
        q: "Wie kannst du die Sonne mithilfe eines Teleskops sicher betrachten?",
        choices: [
          "Durch eine dunkle Sonnenbrille, die man ans Okular hält",
          "Nur bei Sonnenuntergang, wenn sie schwach ist",
          "Indem man nur ganz kurz hindurchschaut",
          "Nur indem man ihr Bild auf eine weiße Karte projiziert und auf die Karte schaut",
        ],
        answer: 3,
        explain: "Schau niemals durch eine Optik oder direkt in die Sonne. Projektion auf eine Karte ist die sichere Methode; Sonnenbrillen schützen nicht.",
      },
    ],
  },

  /* ================================================================ */
  "first-night-out": {
    Theory: () => (
      <>
        <h2>Vorbereitung</h2>
        <ul>
          <li><strong>Wähle eine Nacht und einen Ort.</strong> Ein klarer Himmel, weg von Straßenlaternen, mit freiem Blick zum Pol: auf der Nordhalbkugel nach Norden, auf der Südhalbkugel nach Süden. Ein Park, ein Feld oder ein dunkler Garten genügt. Geh mit jemandem zusammen und sag jemandem, wo du bist.</li>
          <li><strong>Lass deine Augen sich anpassen.</strong> Die Pupillen öffnen sich in Sekunden, aber die Netzhaut wird noch 20–30 Minuten lang empfindlicher. Ein Blick aufs Handy macht das zunichte. Lies deine Notizen mit rotem Licht — einer Taschenlampe hinter roter Folie oder einem Handy im roten Nachtmodus.</li>
          <li><strong>Nimm eine Karte mit.</strong> Eine drehbare Sternkarte, eingestellt auf deine Breite, oder eine kostenlose Planetariums-App zeigt, was zu deinem Datum und deiner Uhrzeit am Himmel steht.</li>
          <li><strong>Zieh dich warm an.</strong> Nachts still zu stehen ist kälter als erwartet, sogar im Sommer.</li>
        </ul>

        <h2>Den Himmelspol finden</h2>
        <p>
          <strong>Nordhalbkugel.</strong> Suche den <em>Großen Wagen</em>, sieben helle Sterne in
          Form eines Wagens mit Deichsel, Teil des Großen Bären. Die beiden hinteren Kastensterne,
          Merak und Dubhe, sind die <strong>Zeigersterne</strong>. Verlängere die Linie von Merak über
          Dubhe um etwa das Fünffache ihres Abstands, und du erreichst den Polarstern, einen
          unauffälligen Stern zweiter Größe, der weniger als ein Grad vom nördlichen Himmelspol
          entfernt steht.
        </p>
        <p>
          <strong>Südhalbkugel.</strong> Einen hellen südlichen Polarstern gibt es nicht. Suche das
          Kreuz des Südens und die beiden hellen Zeigersterne daneben, Alpha und Beta Centauri.
          Verlängere die Längsachse des Kreuzes um etwa das Viereinhalbfache ihrer Länge. Zieh dann
          eine Linie im rechten Winkel durch die Mitte zwischen den beiden Zeigersternen. Wo sich die
          beiden Linien treffen, liegt ungefähr der südliche Himmelspol, in einer dunklen Himmelsgegend.
        </p>

        <h2>Bau einen Quadranten</h2>
        <p>
          Du brauchst ein Geodreieck oder einen Winkelmesser mit Halbkreisskala, einen Trinkhalm,
          einen Faden und ein kleines Gewicht wie eine Schraubenmutter oder einen Schlüssel. Kleb den
          Halm an die gerade Kante des Winkelmessers. Fädel den Faden durch das Loch im Mittelpunkt
          und häng das Gewicht daran, sodass der Faden senkrecht über die gebogene Skala hängt. Liegt
          der Halm waagerecht, kreuzt der Faden die 90°-Marke.
        </p>
        <div className="formula">
          Höhe = 90° − Ablesung
          <span className="note">das Ziel durch den Halm anvisieren, den Faden an die Skala drücken, dann ablesen</span>
        </div>
        <p>
          Visiere den Polarstern (oder den Punkt, an dem sich deine südlichen Linien treffen) durch
          den Halm an, halte still, bis der Faden ruht, drück ihn fest und lies ab. Die Höhe des
          Himmelspols ist gleich deiner geografischen Breite — nördlich, wenn du den Polarstern
          anvisiert hast, südlich beim südlichen Himmelspol. Nimm fünf Messungen und bilde den
          Mittelwert; wer sorgfältig ist, liegt auf 1–2° genau. (Der Polarstern steht 0,7° neben dem
          wahren Pol, eine einzelne Messung kann also während seines Kreisens um bis zu so viel
          danebenliegen.)
        </p>

        <h2>Sternbilder und ein Planet</h2>
        <p>
          Beginne bei Mustern, die du kennst, und hangle dich weiter: im Norden vom Großen Wagen zur
          Kassiopeia (dem W auf der anderen Seite des Polarsterns), im Frühling zum Löwen, im Sommer
          zum Sommerdreieck aus Wega, Deneb und Atair, im Winter zum Orion. Im Süden vom Kreuz des
          Südens zum Zentaur, in den Wintermonaten zum Skorpion und im Sommer zum Orion. Fünf sind ein
          gutes erstes Ziel.
        </p>
        <p>
          Ein <strong>Planet</strong> ist ein heller &bdquo;Stern&ldquo;, der nicht auf deiner Karte
          steht. Er liegt nahe der Ekliptik, der Bahn von Sonne und Mond, und funkelt meist weniger
          als die Sterne um ihn herum, weil er ein winziges Scheibchen statt eines Punktes zeigt. Die
          Venus ist der strahlende Abend- oder Morgenstern; Jupiter leuchtet ruhig und cremeweiß; Mars
          orangerot. Schau in einer App oder einem Jahrbuch nach, welche Planeten diesen Monat zu sehen
          sind.
        </p>

        <h2>Den Mond verfolgen, ein Beobachtungsbuch führen</h2>
        <p>
          Zeichne den Mond an mehreren Abenden zur selben Uhrzeit: seine Form, welche Seite beleuchtet
          ist und seine Position über dem Horizont oder neben einem Baum. Du wirst sehen, wie sich die
          Phase ändert und der Mond jeden Tag etwa 13° vor den Sternen nach Osten wandert, wie in
          Einheit 0 vorhergesagt. Schreib jede Sitzung in ein Beobachtungsbuch: Datum, Uhrzeit, Ort,
          Himmelsbedingungen und was du gesehen hast. Erst das Buch macht aus Hinschauen Beobachten.
        </p>

        <div className="callout warn">
          <span className="co-title">Vorsicht bei Tag</span>
          <p>
            Wenn du das Anvisieren bei Tageslicht übst, richte den Halm, ein Fernglas oder irgendeine
            Optik niemals auch nur in die Nähe der Sonne, und schau nie direkt in die Sonne.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Quadranten-Übung",
      intro: (
        <>
          <p>
            Übe die Messung vor der echten Nacht. Du stehst mit Blick zum sichtbaren Himmelspol: im
            Norden der Polarstern, zu dem die Zeigersterne des Großen Wagens führen; im Süden das Kreuz
            des Südens und die Zeigersterne, deren Hilfslinien sich am leeren südlichen Himmelspol
            treffen. Neige den Halm (zieh am Himmel, nimm den Regler oder die Pfeiltasten auf dem
            Himmel), bis das Ziel im Visierring sitzt, lies dann den Faden am Winkelmesser rechts ab
            und rechne um. Probier den unbekannten Ort: Finde heraus, wo du bist, und lass es dir erst
            dann zeigen.
          </p>
          <ul>
            <li>Visiere in Hamburg den Polarstern an und lies den Faden ab. Ergibt 90° minus Ablesung 53,6°?</li>
            <li>Wechsle nach Sydney. Finde den südlichen Himmelspol über die beiden Hilfslinien und miss ihn.</li>
            <li>Würfle einen unbekannten Ort, miss, und lass dir erst dann die Lösung zeigen. Wie nah warst du dran?</li>
          </ul>
        </>
      ),
    },
    checklist: [
      { id: "dark-adapt", text: "Verbringe mindestens 20 Minuten draußen unter dunklem Himmel ohne weißes Licht und lies Notizen nur bei rotem Licht." },
      { id: "find-pole", text: "Finde den Himmelspol deiner Halbkugel: den Polarstern über die Zeigersterne des Großen Wagens oder den südlichen Himmelspol über das Kreuz des Südens und die Zeigersterne." },
      { id: "quadrant", text: "Bau einen Quadranten aus Winkelmesser, Trinkhalm, Faden und einem kleinen Gewicht." },
      { id: "latitude", text: "Nimm fünf Quadrantenmessungen des Pols, bilde den Mittelwert und vergleiche 90° minus Mittelwert mit deiner wahren Breite." },
      { id: "constellations", text: "Bestimme fünf Sternbilder und notiere, von welchem Stern aus du jedes gefunden hast." },
      { id: "planet", text: "Finde einen Planeten, prüfe ihn mit einer App oder einem Jahrbuch und notiere, wie er sich von den Sternen um ihn herum unterscheidet." },
      { id: "moon", text: "Zeichne den Mond an mindestens drei Abenden zur selben Uhrzeit, mit Form und Position." },
      { id: "log", text: "Führe ein Beobachtungsbuch mit Datum, Uhrzeit, Ort, Himmelsbedingungen und dem Gesehenen für jede Sitzung." },
    ],
  },
};

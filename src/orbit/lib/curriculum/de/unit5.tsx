import type { LessonContentDe } from "../localize";

export const unit5De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "milky-way": {
    Theory: () => (
      <>
        <h2>Das Band am Himmel</h2>
        <p>
          Fern der Stadtlichter zieht sich ein schwach leuchtendes Band über den ganzen Himmel: die{" "}
          <strong>Milchstraße</strong>. Ein kleines Fernrohr zerlegt es, wie Galilei 1610
          herausfand, in unzählige schwache Sterne. Wir leben in einer flachen Scheibe aus Sternen,
          und wenn wir entlang der Scheibe blicken, sehen wir so viele, dass sie zu einem Schimmer
          verschmelzen. Der hellste Teil, in Richtung des Zentrums unserer Galaxis, liegt im
          Schützen und im Skorpion. Von der Südhalbkugel aus zieht er an Winterabenden (Juni bis
          August) hoch über den Kopf; von Deutschland aus bleibt er an Sommerabenden tief im Süden.
        </p>

        <h2>Die Gestalt unserer Galaxis</h2>
        <ul>
          <li><strong>Die Scheibe:</strong> etwa 100.000 Lichtjahre (30 kpc) im Durchmesser, aber nur rund 1.000 Lichtjahre dick; sie enthält die meisten Sterne, Gas und Staub und die <strong>Spiralarme</strong>, in denen neue Sterne entstehen.</li>
          <li><strong>Bulge und Balken:</strong> ein dichter, länglicher Schwarm älterer Sterne im Zentrum, um ein Schwarzes Loch von 4 Millionen Sonnenmassen, Sagittarius A*, das 2022 abgebildet wurde.</li>
          <li><strong>Der Halo:</strong> eine dünn besetzte Kugel aus alten Sternen und etwa 150 <strong>Kugelsternhaufen</strong>, jeder ein Ball aus Hunderttausenden uralter Sterne.</li>
        </ul>
        <p>
          Insgesamt etwa 100 bis 400 Milliarden Sterne. Die Sonne liegt in der Scheibe, rund{" "}
          <strong>26.000 Lichtjahre (8,2 kpc)</strong> vom Zentrum entfernt, und umkreist es mit
          etwa <strong>230 km/s</strong>. Trotzdem dauert eine Runde rund 220 Millionen Jahre: Als
          die Sonne zuletzt hier war, tauchten gerade die ersten Dinosaurier auf.
        </p>

        <h2>Eine Galaxie mit ihrer Drehung wiegen</h2>
        <p>
          Im Sonnensystem sitzt fast die gesamte Masse in der Mitte, also gehorchen die Planeten
          Kepler: je weiter draußen, desto langsamer, abnehmend mit 1/√r. Auch das Licht einer
          Galaxie ist größtenteils zur Mitte hin konzentriert, darum erwarteten Astronomen dasselbe:
          Sterne und Gas in der äußeren Scheibe sollten langsamer kreisen. In den 1970er-Jahren
          maßen Vera Rubin und ihre Kollegen die Dopplerverschiebungen von Gas quer über viele
          Spiralgalaxien und fanden das Gegenteil. Die <strong>Rotationskurven</strong> bleiben flach
          — äußere Sterne bewegen sich so schnell wie innere.
        </p>
        <div className="formula">
          v² = G · M(r) ÷ r
          <span className="note">eine flache Kurve, v konstant, bedeutet, dass die eingeschlossene Masse M(r) im Gleichschritt mit r weiterwächst, weit über die sichtbaren Sterne hinaus</span>
        </div>
        <p>
          Etwas mit Schwerkraft, aber ohne Licht füllt einen riesigen Halo um jede Galaxie. Man
          nennt es <strong>Dunkle Materie</strong>. Für die Milchstraße summiert sie sich auf rund
          eine Billion Sonnenmassen, ein Mehrfaches der Masse aller Sterne und allen Gases. Im
          ganzen Universum übertrifft Dunkle Materie die gewöhnliche Materie etwa 5 zu 1. Sie leuchtet
          nicht, schluckt und spiegelt kein Licht, und trotz jahrzehntelanger Suche weiß noch
          niemand, woraus sie besteht.
        </p>

        <div className="callout note">
          <span className="co-title">Weitere Hinweise</span>
          <p>
            Rotationskurven sind nur ein Indiz. Galaxien in Haufen bewegen sich zu schnell, als dass
            die sichtbare Masse sie halten könnte; Haufen lenken das Licht dahinterliegender Galaxien
            stärker ab, als ihre sichtbare Masse es vermöchte; und das Muster des kosmischen
            Mikrowellenhintergrunds stimmt nur mit Dunkler Materie.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Rotationskurve",
      intro: (
        <>
          <p>
            Eine Spiralgalaxie von oben, deren Sterne mit den Geschwindigkeiten kreisen, die das
            gewählte Massenmodell ergibt. Darunter die Rotationskurve: Bahngeschwindigkeit gegen
            Abstand vom Zentrum. Bulge und Scheibe enthalten die sichtbaren Sterne; den dunklen Halo
            schaltest du an und aus und skalierst ihn mit dem Regler. Die orangen Punkte sind
            schematische Messwerte nach dem Vorbild der Milchstraße; die Massen im Modell sind
            realistisch, aber es ist eine vereinfachte Galaxie, keine Anpassung an echte Daten.
          </p>
          <ul>
            <li>Schalte den dunklen Halo aus. Wie verhält sich die vorhergesagte Kurve jenseits von 10 kpc zu den Punkten?</li>
            <li>Beobachte bei ausgeschaltetem Halo die Sterne im Bild. Bleiben die äußeren zurück?</li>
            <li>Schalte den Halo ein und stell seine Masse so ein, dass die Kurve durch die Punkte läuft.</li>
            <li>Lies die eingeschlossene Masse bei 30 kpc mit und ohne Halo ab. Wie viel der Galaxie ist dunkel?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum sehen wir die Milchstraße als Band am Himmel?",
        choices: [
          "Wir befinden uns in einer flachen Sternscheibe und sehen sie von der Kante",
          "Sie ist eine Wolke in der oberen Erdatmosphäre",
          "Sie ist die Spur, die die Sonne hinterlässt",
          "Sie ist ein Ring aus Sternen, der das Sonnensystem umkreist",
        ],
        answer: 0,
        explain: "Entlang der Scheibe sehen wir riesige Mengen ferner Sterne, die zu einem Schimmer verschmelzen; aus der Scheibe hinaus sehen wir viel weniger.",
      },
      {
        q: "Wie lange braucht die Sonne für einen Umlauf um das Zentrum der Milchstraße?",
        choices: [
          "Ein Jahr",
          "Etwa 26.000 Jahre",
          "Etwa 220 Millionen Jahre",
          "Etwa 13,8 Milliarden Jahre",
        ],
        answer: 2,
        explain: "Mit etwa 230 km/s auf einem Kreis von 26.000 Lichtjahren Radius dauert eine Runde rund 220 Millionen Jahre.",
      },
      {
        q: "Was zeigten die gemessenen Rotationskurven von Spiralgalaxien?",
        choices: [
          "Äußere Sterne bewegen sich viel langsamer, wie Keplers Gesetze vorhersagen",
          "Galaxien drehen sich überhaupt nicht",
          "Äußere Sterne bewegen sich rückwärts",
          "Äußere Sterne bewegen sich etwa so schnell wie innere: Die Kurven bleiben flach",
        ],
        answer: 3,
        explain: "Statt mit 1/√r abzufallen, bleiben die Bahngeschwindigkeiten weit über die meisten sichtbaren Sterne hinaus etwa konstant.",
      },
      {
        q: "Was sagt eine flache Rotationskurve aus?",
        choices: [
          "Die Galaxie fliegt gleich auseinander",
          "In großen Abständen gibt es viel mehr Masse, als die sichtbaren Sterne und das Gas liefern",
          "Die Schwerkraft ist in Galaxien schwächer",
          "Das Zentrum der Galaxie hat keine Masse",
        ],
        answer: 1,
        explain: "Aus v² = GM(r)/r folgt: Konstantes v heißt, M(r) steigt mit r weiter an. Die zusätzliche, unsichtbare Masse heißt Dunkle Materie.",
      },
      {
        q: "Wie verhält sich die Dunkle Materie ungefähr zur gewöhnlichen Materie im Universum?",
        choices: [
          "Es gibt etwa fünfmal so viel Dunkle Materie",
          "Es gibt etwa halb so viel Dunkle Materie",
          "Sie sind etwa gleich",
          "Dunkle Materie ist ein winziger Anteil, unter 1 %",
        ],
        answer: 0,
        explain: "Messungen des kosmischen Mikrowellenhintergrunds und von Galaxien stimmen überein: Dunkle Materie übertrifft gewöhnliche Materie etwa 5 zu 1.",
      },
    ],
  },

  /* ================================================================ */
  "expanding-universe": {
    Theory: () => (
      <>
        <h2>Welteninseln</h2>
        <p>
          Bis 1924 hielten viele Astronomen die schwachen &bdquo;Spiralnebel&ldquo; für Wolken
          innerhalb der Milchstraße. Edwin Hubble klärte die Frage. Mit der Beziehung zwischen der
          Periode und der wahren Helligkeit von Cepheiden-Veränderlichen, die Henrietta Leavitt 1912
          entdeckt hatte, maß er die Entfernung zum Andromedanebel und fand ihn weit außerhalb
          unserer Galaxis. Andromeda ist eine Galaxie wie unsere, nach heutigem Wissen 2,5 Millionen
          Lichtjahre (0,77 Mpc) entfernt. Das beobachtbare Universum enthält Hunderte Milliarden
          Galaxien: <strong>Spiralgalaxien</strong> mit Scheiben und Armen, runde oder ovale{" "}
          <strong>elliptische Galaxien</strong> aus alten Sternen und formlose{" "}
          <strong>irreguläre Galaxien</strong> wie die Magellanschen Wolken.
        </p>

        <h2>Das Hubble-Gesetz</h2>
        <p>
          Vesto Slipher hatte bereits die Spektren vieler dieser Galaxien gemessen, und fast alle
          waren rotverschoben: Sie entfernten sich. 1929 verband Hubble die Rotverschiebungen mit
          seinen Entfernungen und fand eine einfache Regel. Die Fluchtgeschwindigkeit einer Galaxie
          ist proportional zu ihrer Entfernung:
        </p>
        <div className="formula">
          v = H₀ · d
          <span className="note">H₀ ≈ 70 km/s pro Megaparsec: Eine Galaxie in 100 Mpc Entfernung entfernt sich mit etwa 7.000 km/s</span>
        </div>
        <p>
          Die Geschwindigkeit folgt aus der Rotverschiebung. Astronomen schreiben <em>z</em> = Δλ ÷
          λ, und für Geschwindigkeiten weit unter der des Lichts gilt v ≈ c · z. Nur die nächsten
          Galaxien brechen die Regel: Die Andromedagalaxie nähert sich mit etwa 300 km/s, weil die
          Schwerkraft sie an die Milchstraße bindet; in einigen Milliarden Jahren verschmelzen die
          beiden.
        </p>

        <h2>Der Raum dehnt sich</h2>
        <p>
          Ein Gesetz, bei dem die Geschwindigkeit mit der Entfernung wächst, heißt nicht, dass wir im
          Zentrum stehen. Stell dir Rosinen in einem aufgehenden Hefeteig vor: Während der Teig
          wächst, sieht jede Rosine alle anderen davonrücken, und die doppelt so weit entfernten
          rücken doppelt so schnell ab. Jede Galaxie sieht dasselbe Muster; es gibt weder Zentrum
          noch Rand. Genau genommen fliegen die Galaxien gar nicht durch den Raum: Der Raum zwischen
          ihnen wächst, und das Licht, das ihn durchquert, wird unterwegs zu längeren Wellenlängen
          gedehnt.
        </p>

        <h2>Den Film rückwärts laufen lassen</h2>
        <p>
          Wenn sich jetzt alles voneinander entfernt, war es früher näher beisammen. Teil die
          Entfernung durch die Geschwindigkeit, und jede Galaxie liefert dieselbe Antwort: die Zeit,
          seit alles beisammen war.
        </p>
        <div className="formula">
          t ≈ 1 ÷ H₀
          <span className="note">mit H₀ = 70 km/s/Mpc ist 1 ÷ H₀ = 14,0 Milliarden Jahre; die vollständige Rechnung ergibt für das Alter des Universums 13,8 Milliarden Jahre</span>
        </div>
        <p>
          Seit 1998 wissen wir, dass sich die Expansion <strong>beschleunigt</strong>, angetrieben von
          etwas, das Dunkle Energie heißt und etwa 70 % des Energieinhalts des Universums ausmacht.
        </p>
        <div className="callout note">
          <span className="co-title">Ein Streit an der Forschungsfront</span>
          <p>
            Messungen von H₀ mit nahen Cepheiden und Supernovae ergeben etwa 73 km/s/Mpc; Vorhersagen
            aus dem kosmischen Mikrowellenhintergrund etwa 67. Die Lücke ist größer als die
            Messfehler, und noch weiß niemand, warum. Man nennt das die Hubble-Spannung.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Miss die Hubble-Konstante",
      intro: (
        <>
          <p>
            Acht Galaxien, deren Entfernungen mit Cepheiden und Supernovae gemessen sind, dazu die
            Andromedagalaxie. Wähle eine, und ihr Spektrum erscheint neben einem Laborvergleich für
            die Calciumlinien K und H. Schieb die Markierung auf die K-Linie der Galaxie (Regler,
            Pfeiltasten auf dem Spektrum oder Ziehen), trag den Punkt ein und sieh zu, wie dein
            Hubble-Diagramm wächst. Das Labor legt eine Gerade durch den Ursprung an deine Punkte.
            Außer Andromeda sind die Galaxien erfunden, aber ihre Entfernungen und Geschwindigkeiten
            sind realistisch, einschließlich der zufälligen Eigengeschwindigkeiten, die echte Galaxien haben.
          </p>
          <ul>
            <li>Miss zuerst Andromeda. In welche Richtung ist ihre K-Linie verschoben, und was bedeutet das?</li>
            <li>Miss alle acht Galaxien. Welchen Wert für H₀ erhältst du?</li>
            <li>Schätze mit deinem H₀ das Alter des Universums als 1 ÷ H₀.</li>
            <li>Warum streuen die nächsten Galaxien stärker um die Gerade als die fernen?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Wie schnell entfernt sich bei H₀ = 70 km/s/Mpc eine Galaxie in 100 Mpc Entfernung? Antwort in km/s.",
        answer: 7000,
        unit: "km/s",
        tolerancePct: 1,
        hint: "v = H₀ · d.",
        explain: "70 × 100 = 7.000 km/s, etwa 2,3 % der Lichtgeschwindigkeit.",
      },
      {
        prompt: "Eine Galaxie entfernt sich mit 6.000 km/s. Wie weit ist sie bei H₀ = 70 km/s/Mpc entfernt, in Megaparsec?",
        answer: 85.7,
        unit: "Mpc",
        tolerancePct: 1,
        hint: "d = v ÷ H₀.",
        explain: "6.000 ÷ 70 = 85,7 Mpc, etwa 280 Millionen Lichtjahre.",
      },
      {
        prompt: "1 ÷ H₀ ist die Hubble-Zeit. Wie groß ist sie bei H₀ = 70 km/s/Mpc in Milliarden Jahren? (1 Mpc = 3,086 × 10¹⁹ km; 1 Milliarde Jahre = 3,156 × 10¹⁶ s.)",
        answer: 14.0,
        unit: "Mrd. Jahre",
        tolerancePct: 1,
        hint: "1 ÷ H₀ = (3,086 × 10¹⁹ km) ÷ (70 km/s) in Sekunden; dann durch 3,156 × 10¹⁶ s teilen.",
        explain: "3,086 × 10¹⁹ ÷ 70 = 4,41 × 10¹⁷ s, und 4,41 × 10¹⁷ ÷ 3,156 × 10¹⁶ = 13,97 ≈ 14,0 Milliarden Jahre.",
      },
    ],
    quiz: [
      {
        q: "Was zeigte Hubbles Entfernungsmessung zum Andromedanebel?",
        choices: [
          "Er ist eine Gaswolke in der Milchstraße",
          "Er ist eine eigene Galaxie weit außerhalb der Milchstraße",
          "Er ist das Zentrum des Universums",
          "Er ist ein nahes Sternsystem",
        ],
        answer: 1,
        explain: "Cepheiden in Andromeda rückten sie Millionen Lichtjahre weit weg — weit über den Rand unserer eigenen Galaxis hinaus.",
      },
      {
        q: "Was besagt das Hubble-Gesetz?",
        choices: [
          "Alle Galaxien bewegen sich gleich schnell",
          "Nahe Galaxien entfernen sich am schnellsten",
          "Galaxien entfernen sich mit Geschwindigkeiten proportional zu ihrer Entfernung",
          "Galaxien bewegen sich auf das Zentrum des Universums zu",
        ],
        answer: 2,
        explain: "v = H₀ · d: doppelt so weit, doppelt so schnell.",
      },
      {
        q: "Jede ferne Galaxie entfernt sich von uns. Steht die Milchstraße damit im Zentrum des Universums?",
        choices: [
          "Ja, die Expansion hat hier begonnen",
          "Ja, aber nur ungefähr",
          "Nein, weil sich die Milchstraße am schnellsten bewegt",
          "Nein: In einem gleichmäßig expandierenden Universum sieht jede Galaxie alle anderen davonrücken",
        ],
        answer: 3,
        explain: "Wie Rosinen im aufgehenden Teig sieht jeder Beobachter dasselbe Muster. Die Expansion hat kein Zentrum.",
      },
      {
        q: "Warum ist die Andromedagalaxie blauverschoben?",
        choices: [
          "Sie ist durch die Schwerkraft an die Milchstraße gebunden und nähert sich ihr",
          "Sie ist sehr heiß",
          "Sie entfernt sich sehr schnell",
          "Ihr Licht wird von Staub abgelenkt",
        ],
        answer: 0,
        explain: "Die Eigengeschwindigkeit naher Galaxien kann die Expansion übertreffen. Andromeda nähert sich mit etwa 300 km/s und wird mit der Milchstraße verschmelzen.",
      },
      {
        q: "Wie groß ist bei H₀ ≈ 70 km/s/Mpc die grobe Altersschätzung 1 ÷ H₀?",
        choices: [
          "Etwa 4,6 Milliarden Jahre",
          "Etwa 1 Milliarde Jahre",
          "Etwa 14 Milliarden Jahre",
          "Etwa 100 Milliarden Jahre",
        ],
        answer: 2,
        explain: "1 ÷ H₀ ≈ 14,0 Milliarden Jahre, nahe am gemessenen Alter des Universums von 13,8 Milliarden Jahren.",
      },
    ],
  },

  /* ================================================================ */
  "big-bang": {
    Theory: () => (
      <>
        <h2>Was der Urknall ist — und was nicht</h2>
        <p>
          Die Urknalltheorie besagt, dass das Universum einst extrem heiß und dicht war und sich
          seitdem ausdehnt und abkühlt. Er war keine Explosion von Materie aus einem Punkt in einen
          leeren Raum; er geschah überall zugleich, und der Raum selbst dehnt sich seitdem. Die
          Theorie beschreibt, was ab einem winzigen Sekundenbruchteil geschah. Was, wenn überhaupt,
          &bdquo;davor&ldquo; war, gehört nicht dazu, und niemand weiß es.
        </p>

        <h2>Drei Säulen der Beweise</h2>
        <ul>
          <li>
            <strong>Die Expansion.</strong> Das Hubble-Gesetz: Galaxien entfernen sich mit
            Geschwindigkeiten proportional zu ihrer Entfernung, also war früher alles näher
            beisammen.
          </li>
          <li>
            <strong>Der kosmische Mikrowellenhintergrund.</strong> 1965 fanden Arno Penzias und
            Robert Wilson ein schwaches Mikrowellenrauschen, das gleichmäßig aus allen Richtungen
            kam. Es ist Licht, das 380.000 Jahre nach dem Anfang frei wurde, als sich das Universum
            auf etwa 3.000 K abgekühlt hatte und durchsichtig wurde. Seitdem von der Expansion
            gedehnt, hat es heute eine Temperatur von 2,725 K, ein perfektes Wärmespektrum und
            winzige Schwankungen von 1 zu 100.000 — die Keime aller späteren Galaxien.
          </li>
          <li>
            <strong>Die leichten Elemente.</strong> In den ersten Minuten war das ganze Universum ein
            Fusionsreaktor. Die Theorie sagt voraus, dass es etwa 25 Massenprozent Helium, ein wenig
            Deuterium und eine Spur Lithium erzeugte, bevor es für Fusion zu kalt wurde. Genau das
            finden wir in den ältesten Gaswolken und Sternen.
          </li>
        </ul>

        <h2>Eine Zeitleiste</h2>
        <table>
          <thead>
            <tr><th>Zeit nach dem Anfang</th><th>Temperatur</th><th>Was geschieht</th></tr>
          </thead>
          <tbody>
            <tr><td>10 Mikrosekunden</td><td>~10¹² K</td><td>Quarks verbinden sich zu Protonen und Neutronen</td></tr>
            <tr><td>1 Sekunde</td><td>~10¹⁰ K</td><td>Neutrinos wechselwirken nicht mehr und fliegen frei</td></tr>
            <tr><td>3–20 Minuten</td><td>10⁹ → 10⁸ K</td><td>Fusion der ersten Atomkerne: Wasserstoff, Helium, Spuren von Lithium</td></tr>
            <tr><td>50.000 Jahre</td><td>~9.000 K</td><td>die Materie beginnt die Strahlung zu überwiegen</td></tr>
            <tr><td>380.000 Jahre</td><td>~3.000 K</td><td>Atome bilden sich; das Universum wird durchsichtig; der Mikrowellenhintergrund wird frei</td></tr>
            <tr><td>100–200 Millionen Jahre</td><td>~60 K</td><td>die ersten Sterne zünden</td></tr>
            <tr><td>etwa 1 Milliarde Jahre</td><td>~20 K</td><td>überall Galaxien; ihr Licht hat das Gas zwischen ihnen wieder ionisiert</td></tr>
            <tr><td>etwa 7,7 Milliarden Jahre</td><td>~4,5 K</td><td>der Schub der Dunklen Energie überwiegt die Bremswirkung der Schwerkraft; die Expansion beginnt sich zu beschleunigen</td></tr>
            <tr><td>9,2 Milliarden Jahre</td><td>~4 K</td><td>Sonne und Sonnensystem entstehen</td></tr>
            <tr><td>13,8 Milliarden Jahre</td><td>2,725 K</td><td>heute</td></tr>
          </tbody>
        </table>
        <p>
          Die Temperatur der Strahlung folgt einfach der Dehnung: Ist das Universum seit einem
          Zeitpunkt um den Faktor 1.000 gewachsen, ist seine Strahlung 1.000-mal kühler.
        </p>
        <div className="formula">
          T = 2,725 K × (1 + z)
          <span className="note">der Mikrowellenhintergrund wurde bei z ≈ 1.100 frei, als er etwa 3.000 K heiß war</span>
        </div>

        <div className="callout note">
          <span className="co-title">Woraus das Universum besteht</span>
          <p>
            Alle Beweise zusammen ergeben die heutige Bestandsaufnahme: etwa 5 % gewöhnliche Materie
            (alles, was aus Atomen besteht), 27 % Dunkle Materie und 68 % Dunkle Energie. Die
            gewöhnliche Materie ist der kleine Teil, den wir verstehen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die kosmische Uhr",
      intro: (
        <>
          <p>
            Lass das Universum von zehn Mikrosekunden bis heute auf einer logarithmischen Uhr laufen,
            bei der jeder Schritt nach rechts die Zeit verzehnfacht. Das Labor integriert die
            Expansion eines Universums mit der heute gemessenen Mischung aus Strahlung, Materie und
            Dunkler Energie und zeigt die Größe eines Raumgebiets relativ zu heute, die Temperatur
            der Strahlung und jeden Meilenstein, sobald er erreicht ist. Das Bild jeder Epoche ist
            eine Skizze; Zeiten, Temperaturen und Größen stammen aus dem Modell.
          </p>
          <ul>
            <li>Starte von vorn und halte an, wenn die ersten Atomkerne entstehen. Wie heiß ist es, und wie klein war das Universum?</li>
            <li>Finde den Moment, in dem das Universum durchsichtig wird. Prüfe, dass 2,725 K × (1 + z) etwa 3.000 K ergibt.</li>
            <li>Um wie viel ist das Universum gewachsen, seit der Mikrowellenhintergrund frei wurde?</li>
            <li>Beobachte die Wachstumskurve um 7,7 Milliarden Jahre. Was ändert sich?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Welche Aussage beschreibt den Urknall richtig?",
        choices: [
          "Eine Explosion von Materie aus einem Punkt nach außen in einen leeren Raum",
          "Ein heißer, dichter Anfangszustand überall, gefolgt von Ausdehnung und Abkühlung",
          "Die Geburt der Sonne",
          "Eine Theorie über das Ende des Universums",
        ],
        answer: 1,
        explain: "Der Urknall geschah überall zugleich. Der Raum selbst dehnt sich seitdem aus und kühlt ab.",
      },
      {
        q: "Was ist der kosmische Mikrowellenhintergrund?",
        choices: [
          "Funkrauschen von Erdsatelliten",
          "Licht der ersten Sterne",
          "Licht, das frei wurde, als das Universum 380.000 Jahre nach dem Anfang durchsichtig wurde, heute auf 2,7 K abgekühlt",
          "Wärme, die aus dem Zentrum der Milchstraße entweicht",
        ],
        answer: 2,
        explain: "Als sich bei etwa 3.000 K Atome bildeten, konnte sich Licht frei ausbreiten. Die Expansion hat es seitdem zu Mikrowellen gedehnt.",
      },
      {
        q: "Wie viel der gewöhnlichen Materie ging aus den ersten Minuten etwa als Helium hervor?",
        choices: [
          "Etwa 25 Massenprozent",
          "Fast nichts",
          "Etwa 75 Massenprozent",
          "Alles",
        ],
        answer: 0,
        explain: "Die primordiale Nukleosynthese sagt etwa 25 Massenprozent Helium voraus, passend zum ältesten Gas und den ältesten Sternen, die wir messen können.",
      },
      {
        q: "Wie hat sich die Temperatur des Mikrowellenhintergrunds verändert, seit er bei z ≈ 1.100 frei wurde?",
        choices: [
          "Sie ist bei 3.000 K geblieben",
          "Sie ist auf 3 Millionen K gestiegen",
          "Sie ist auf null gefallen",
          "Sie ist um etwa den Faktor 1.100 gefallen, auf 2,7 K",
        ],
        answer: 3,
        explain: "Strahlung kühlt im Gleichschritt mit der Dehnung ab: T = 2,725 K × (1 + z), damals also 2,725 × 1.101 ≈ 3.000 K.",
      },
      {
        q: "Was macht heute den größten Teil des Energieinhalts des Universums aus?",
        choices: [
          "Gewöhnliche Materie",
          "Dunkle Energie",
          "Dunkle Materie",
          "Strahlung",
        ],
        answer: 1,
        explain: "Etwa 68 % Dunkle Energie, 27 % Dunkle Materie und nur 5 % gewöhnliche Materie.",
      },
    ],
  },
};

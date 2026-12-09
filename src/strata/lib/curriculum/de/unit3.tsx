import type { LessonContentDe } from "../localize";

export const unit3De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "plate-tectonics": {
    Theory: () => (
      <>
        <h2>Kontinentaldrift</h2>
        <p>
          1912 schlug der deutsche Meteorologe Alfred Wegener vor, die Kontinente seien einst in
          einem einzigen Superkontinent vereint gewesen, den er später <em>Pangaea</em> nannte, und
          seither auseinandergedriftet. Seine Belege waren gut:
        </p>
        <ul>
          <li>Die Küstenlinien Südamerikas und Afrikas passen zusammen — noch besser, wenn man die Ränder der Kontinentalschelfe vergleicht;</li>
          <li>identische Fossilien, etwa das kleine Süßwasserreptil <em>Mesosaurus</em>, finden sich auf beiden Seiten des Südatlantiks, den es nie hätte durchschwimmen können;</li>
          <li>Gebirgsgürtel und Gesteinsarten setzen sich über Ozeane hinweg fort, wie Druckzeilen über eine zerrissene Seite;</li>
          <li>Spuren uralter Gletscher finden sich in den heutigen Tropen — in Indien, Afrika, Südamerika —, was nur Sinn ergibt, wenn diese Länder einst nahe dem Südpol lagen.</li>
        </ul>
        <p>
          Die meisten Geologen lehnten die Idee jahrzehntelang ab. Der Einwand galt nicht den
          Belegen, sondern dem Mechanismus: Wegener konnte nicht erklären, welche Kraft Kontinente
          durch festen Ozeanboden pflügen sollte.
        </p>

        <h2>Die Belege vom Meeresboden</h2>
        <p>
          Die Antwort kam aus dem Ozean. Nach dem Zweiten Weltkrieg kartierten Echolote den
          Meeresboden im Detail. Marie Tharp, die die Lotungen mit Bruce Heezen auftrug, fand ein
          Tal entlang des Kamms des Mittelatlantischen Rückens — einen Graben, wo der Meeresboden
          auseinandergezogen wurde. Dann fanden Magnetometer, die hinter Schiffen hergezogen
          wurden, Streifen abwechselnd normaler und umgekehrter Magnetisierung auf dem Meeresboden,
          parallel zu den Rücken und spiegelbildlich auf beiden Seiten. 1963 erklärten Fred Vine und
          Drummond Matthews sie: Am Rücken bildet sich neuer Basalt, zeichnet beim Abkühlen die
          Richtung des Erdmagnetfelds auf und wandert nach beiden Seiten davon. Jede Umpolung des
          Feldes fügt einen neuen Streifen hinzu — ein Strichcode, der am Rücken geschrieben und
          nach außen getragen wird.
        </p>
        <p>
          Bohrungen bestätigten die Vorhersage: Der Meeresboden ist an den Rücken am jüngsten und
          wird mit der Entfernung älter. Nirgends ist er älter als etwa 200 Millionen Jahre — gegenüber
          4 Milliarden Jahren für die ältesten Kontinentgesteine. Alter Ozeanboden muss also
          irgendwo verschwinden.
        </p>

        <h2>Platten und ihre Grenzen</h2>
        <p>
          Die äußere Schale der Erde, die starre <strong>Lithosphäre</strong> (Kruste plus oberster
          Mantel, rund 100 km dick), ist in etwa fünfzehn große Platten und viele kleinere zerbrochen.
          Sie gleiten mit 2 bis 10 Zentimetern im Jahr über die heißere, langsam fließende{" "}
          <strong>Asthenosphäre</strong>. Fast alles geschieht dort, wo Platten aufeinandertreffen:
        </p>
        <table>
          <thead>
            <tr>
              <th>Grenze</th>
              <th>Bewegung</th>
              <th>was entsteht</th>
              <th>Beispiel</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>divergent</td>
              <td>auseinander</td>
              <td>Mittelozeanischer Rücken; an Land ein Grabenbruch</td>
              <td>Mittelatlantischer Rücken, Island; Ostafrikanischer Graben</td>
            </tr>
            <tr>
              <td>konvergent: Subduktion</td>
              <td>aufeinander zu; Ozeanboden taucht ab</td>
              <td>Tiefseegraben, Vulkanbogen, tiefe Erdbeben</td>
              <td>Anden, Japan</td>
            </tr>
            <tr>
              <td>konvergent: Kollision</td>
              <td>aufeinander zu; zwei Kontinente</td>
              <td>hohe Gebirge, dicke Kruste</td>
              <td>Himalaya, Alpen</td>
            </tr>
            <tr>
              <td>Transform</td>
              <td>aneinander vorbei</td>
              <td>Seitenverschiebung, flache Erdbeben</td>
              <td>San-Andreas-Verwerfung</td>
            </tr>
          </tbody>
        </table>
        <p>
          In einer <strong>Subduktionszone</strong> biegt sich die dichtere Platte — immer eine
          ozeanische — nach unten und sinkt in den Mantel. Dorthin verschwindet alter Ozeanboden.
          Kontinentale Kruste ist zu leicht, um weit abzusinken; treffen zwei Kontinente aufeinander,
          taucht keiner ab: Sie stauchen sich und türmen sich zu Gebirgen. Indien rammt seit etwa
          50 Millionen Jahren in Asien hinein, und der Himalaya hebt sich noch immer.
        </p>

        <h2>Was die Platten antreibt</h2>
        <p>
          Die Platten sind die kalte Oberseite eines konvektierenden Mantels. Die größte einzelne
          Kraft ist der <strong>Plattenzug</strong> (Slab Pull): Alte ozeanische Lithosphäre ist
          kälter und dichter als der Mantel darunter; wo sie in einer Subduktionszone absinkt, zieht
          sie den Rest der Platte hinter sich her. Die schnellsten Platten, wie die Pazifische, sind
          die mit langen abtauchenden Rändern. Die erhöhten Rücken liefern einen kleineren{" "}
          <em>Rückenschub</em>.
        </p>
        <div className="callout note">
          <span className="co-title">Hotspots: ein Förderband als Archiv</span>
          <p>
            Manche Vulkane liegen fern jeder Grenze, über einem Strom heißen Mantelmaterials. Während
            die Platte über diesen Plume wandert, entsteht eine Kette von Vulkanen, jeder älter als
            der nächste. Auf Hawaiʻi liegt fast die gesamte Aktivität auf der Großen Insel; die Inseln im Nordwesten werden
            stetig älter — Kauaʻi rund 5 Millionen Jahre —, und die Kette setzt sich unter Wasser
            über Tausende Kilometer fort. Entfernung geteilt durch Alter ergibt die Geschwindigkeit
            der Platte.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Wo Platten sich treffen",
      intro: (
        <>
          <p>Zwei Platten im Querschnitt. Wähle, woraus jede besteht und wie sie sich bewegen; das Labor zeichnet die Grenze, die sich ergibt. (Schematisch und nicht maßstäblich: Echte Platten sind hundert Kilometer dick und Tausende breit.)</p>
          <ul>
            <li>Schiebe Ozeanboden gegen einen Kontinent. Wo liegen der Tiefseegraben, die Vulkane und die tiefsten Erdbeben?</li>
            <li>Schiebe nun zwei Kontinente zusammen. Warum gibt es diesmal keine Vulkane?</li>
            <li>Zieh zwei ozeanische Platten auseinander und beobachte die Streifen. Dann lass die Platten aneinander vorbeigleiten — was passiert mit dem Bach?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Der Atlantik wird jedes Jahr um etwa 2,5 cm breiter. Um wie viele Kilometer wird er in einer Million Jahren breiter?",
        answer: 25,
        unit: "km",
        hint: "1 km = 100.000 cm.",
        explain: "2,5 cm × 1.000.000 = 2.500.000 cm = 25 km. Über das Alter des Atlantiks summiert sich das zu einem Ozean.",
      },
      {
        prompt:
          "Eine Probe Meeresboden-Basalt wird 300 km von der Achse eines Rückens entnommen. Ihre Platte bewegt sich mit 3 cm pro Jahr vom Rücken weg. Wie alt ist der Basalt, in Millionen Jahren?",
        answer: 10,
        unit: "Millionen Jahre",
        hint: "Zeit = Strecke ÷ Geschwindigkeit. Rechne 300 km zuerst in Zentimeter um.",
        explain: "300 km = 30.000.000 cm; 30.000.000 ÷ 3 = 10.000.000 Jahre.",
      },
      {
        prompt: "Die Pazifische Platte bewegt sich mit etwa 7 cm pro Jahr über den Hawaii-Hotspot. Wie weit trägt sie einen Vulkan in 5 Millionen Jahren, in Kilometern?",
        answer: 350,
        unit: "km",
        hint: "Strecke = Geschwindigkeit × Zeit; dann Zentimeter in Kilometer umrechnen.",
        explain: "7 cm × 5.000.000 = 35.000.000 cm = 350 km — die richtige Größenordnung: Kauaʻi, rund 5 Millionen Jahre alt, liegt etwa 500 km von den aktiven Vulkanen der Großen Insel entfernt.",
      },
      {
        prompt:
          "Der Zentralatlantik zwischen Nordamerika und Nordwestafrika ist etwa 5.000 km breit und hat sich im Mittel um etwa 2,5 cm pro Jahr geöffnet. Vor wie vielen Millionen Jahren begann er sich ungefähr zu öffnen?",
        answer: 200,
        unit: "Millionen Jahre",
        tolerancePct: 3,
        hint: "Rechne 5.000 km in Zentimeter um und teile dann durch die Geschwindigkeit.",
        explain: "5.000 km = 500.000.000 cm; ÷ 2,5 = 200.000.000 Jahre — nahe am Alter des ältesten Atlantikbodens.",
      },
    ],
    quiz: [
      {
        q: "Warum lehnten die meisten Geologen Wegeners Kontinentaldrift jahrzehntelang ab?",
        choices: [
          "Er hatte keine Fossilbelege",
          "Die Kontinente passten nicht zusammen",
          "Er konnte nicht erklären, welche Kraft die Kontinente bewegen sollte",
          "Niemand hatte die Küstenlinien kartiert",
        ],
        answer: 2,
        explain:
          "Seine Belege waren stark, sein Mechanismus nicht. Die Meeresbodenfunde der 1950er- und 60er-Jahre lieferten einen: Der Ozeanboden selbst bewegt sich.",
      },
      {
        q: "Warum bilden die Magnetstreifen auf dem Meeresboden beiderseits eines Rückens ein Spiegelbild?",
        choices: [
          "Am Rücken bildet sich neue Kruste, zeichnet beim Abkühlen das Erdmagnetfeld auf und wandert nach beiden Seiten weg, während das Feld sich umpolt",
          "Der Rücken ist ein riesiger Magnet",
          "Sediment setzt sich in Streifen ab",
          "Eisenmeteorite fielen in Reihen",
        ],
        answer: 0,
        explain:
          "Jeder Streifen ist Kruste, die während einer Phase normaler oder umgekehrter Polarität abkühlte. Die Spreizung trägt die Paare symmetrisch auseinander.",
      },
      {
        q: "Welche Art von Grenze hat den Himalaya aufgebaut?",
        choices: ["Eine divergente Grenze", "Die Kollision zweier Kontinente an einer konvergenten Grenze", "Eine Transformgrenze", "Ein Hotspot"],
        answer: 1,
        explain:
          "Indien kollidierte mit Asien. Kontinentale Kruste hat zu viel Auftrieb, um abzutauchen, darum stauchte und verdickte sie sich zu den höchsten Bergen der Erde.",
      },
      {
        q: "Warum ist kein Ozeanboden älter als etwa 200 Millionen Jahre?",
        choices: [
          "Älterer Ozeanboden wurde von Strömungen abgetragen",
          "Die Ozeane entstanden erst vor 200 Millionen Jahren",
          "Ozeanboden löst sich langsam im Meerwasser auf",
          "Alter, kalter, dichter Ozeanboden sinkt in Subduktionszonen in den Mantel zurück",
        ],
        answer: 3,
        explain:
          "Meeresboden entsteht an Rücken und vergeht an Tiefseegräben. Kontinente, zu leicht zum Absinken, bewahren Gesteine, die Milliarden Jahre alt sind.",
      },
      {
        q: "Was ist die größte einzelne Kraft, die die Platten antreibt?",
        choices: [
          "Die Erdrotation",
          "Plattenzug: Kalte, dichte Lithosphäre, die in Subduktionszonen absinkt, zieht ihre Platte mit",
          "Die Gezeiten",
          "Das Erdmagnetfeld",
        ],
        answer: 1,
        explain:
          "Platten mit langen abtauchenden Rändern, wie die Pazifische, sind die schnellsten. Der Rückenschub liefert einen kleineren Stoß.",
      },
    ],
  },

  /* ================================================================ */
  earthquakes: {
    Theory: () => (
      <>
        <h2>Elastische Rückfederung</h2>
        <p>
          Nach dem Erdbeben von San Francisco 1906 verglich Harry Fielding Reid Vermessungen von
          vorher und nachher und fand, dass Zäune und Straßen entlang der San-Andreas-Verwerfung um
          bis zu sechs Meter versetzt worden waren. Seine Erklärung gilt bis heute. Die Platten
          beiderseits einer Verwerfung bewegen sich weiter, aber Reibung verhakt die Verwerfung
          selbst. Das Gestein daneben verbiegt sich und speichert Energie wie ein gespannter Bogen —
          Jahrzehnte oder Jahrhunderte lang —, bis die Spannung die Festigkeit der Verwerfung
          übersteigt. Dann rutscht sie in Sekunden, und das verbogene Gestein schnellt zurück: die{" "}
          <strong>elastische Rückfederung</strong>. Die gespeicherte Energie breitet sich als
          seismische Wellen aus.
        </p>
        <p>
          Der Punkt im Untergrund, an dem das Rutschen beginnt, ist der <strong>Herd</strong> oder{" "}
          <em>Hypozentrum</em>; der Punkt an der Oberfläche direkt darüber ist das{" "}
          <strong>Epizentrum</strong>. Die meisten Erdbeben liegen flacher als 70 km; die tiefsten,
          in abtauchenden Platten, erreichen etwa 700 km.
        </p>

        <h2>Drei Arten von Wellen</h2>
        <ul>
          <li>
            <strong>P-Wellen</strong> (Primärwellen) drücken und ziehen das Gestein in ihrer
            Laufrichtung, wie eine Schallwelle. Sie sind am schnellsten — rund 6 km/s in der Kruste
            — und laufen durch Festes, Flüssiges und Gase.
          </li>
          <li>
            <strong>S-Wellen</strong> (Sekundärwellen) schütteln das Gestein seitwärts. Sie sind
            langsamer — etwa 3,5 km/s in der Kruste — und können keine Flüssigkeit durchqueren; so
            wurde der flüssige äußere Kern entdeckt.
          </li>
          <li>
            <strong>Oberflächenwellen</strong> kommen zuletzt an, rollen wie Kreise auf einem Teich
            über die Oberfläche und richten den meisten Schaden an.
          </li>
        </ul>

        <h2>Das Epizentrum finden</h2>
        <p>
          Weil P-Wellen den S-Wellen davonlaufen, wächst der Abstand zwischen ihren Ankünften — die{" "}
          <strong>S-P-Laufzeitdifferenz</strong> — mit der Entfernung, wie der Abstand zwischen Blitz
          und Donner. In der Zeit <em>t</em> legt eine Welle <em>d</em> = <em>v</em>·<em>t</em>{" "}
          zurück; in der Entfernung <em>d</em> beträgt die Differenz also <em>d</em>/
          <em>v</em><sub>S</sub> − <em>d</em>/<em>v</em><sub>P</sub>. Mit 6 und 3,5 km/s:
        </p>
        <div className="formula">
          d = Δt ÷ (1/3,5 − 1/6) ≈ 8,4 km × Δt (in Sekunden)
          <span className="note">10 Sekunden Differenz bedeuten: Das Beben war etwa 84 km entfernt</span>
        </div>
        <p>
          Eine Station liefert eine Entfernung, aber keine Richtung: Das Epizentrum liegt irgendwo
          auf einem Kreis um sie. Eine zweite Station engt es auf die zwei Punkte ein, an denen sich
          zwei Kreise schneiden; eine dritte wählt einen davon aus. Das ist die{" "}
          <strong>Triangulation</strong> — genau genommen Trilateration —, und Seismologen nutzen
          dieselbe Idee bis heute, mit viel mehr Stationen und Computern statt Zirkeln.
        </p>

        <h2>Magnitude und Intensität</h2>
        <p>
          Die <strong>Magnitude</strong> misst die Größe des Erdbebens selbst. Charles Richters
          ursprüngliche Skala von 1935 nutzte den Ausschlag eines Standard-Seismographen: Jede Stufe
          bedeutet den zehnfachen Ausschlag. Heute verwenden Seismologen die{" "}
          <em>Momenten-Magnitude</em>, die auf der Fläche der Verwerfung und dem Versatz beruht und
          für mittlere Beben mit Richters Wert übereinstimmt. Jede ganze Stufe setzt etwa 32-mal
          mehr Energie frei; zwei Stufen etwa 1.000-mal so viel. Das größte je gemessene Beben, 1960
          in Chile, hatte Magnitude 9,5.
        </p>
        <p>
          Die <strong>Intensität</strong> beschreibt, was die Erschütterung an einem Ort bewirkte —
          von „von wenigen verspürt“ bis „völlige Zerstörung“ — und wird auf Skalen wie der
          Europäischen Makroseismischen Skala eingestuft. Ein Erdbeben hat eine Magnitude, aber viele
          Intensitäten.
        </p>
        <div className="callout note">
          <span className="co-title">Erdbeben in unserer Nähe</span>
          <p>
            Deutschland liegt fern jeder Plattengrenze, ist aber nicht still. Spannungen aus der
            Alpenkollision reichen bis in den Oberrheingraben, die Schwäbische Alb und die
            Niederrheinische Bucht. Das Albstadt-Beben von 1978 (Magnitude 5,7) und das
            Roermond-Beben von 1992 (5,4, knapp hinter der niederländischen Grenze) beschädigten
            Tausende Gebäude. Erdbeben lassen sich nicht auf den Tag vorhersagen; Gefährdungskarten,
            Bauvorschriften und „Ducken, Schützen, Festhalten“ retten Leben — es sind einstürzende
            Gebäude, nicht der bebende Boden, die töten.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Finde das Epizentrum",
      intro: (
        <>
          <p>Irgendwo auf dieser 600-km-Karte hat es gebebt. Drei Stationen haben es aufgezeichnet; ihre Seismogramme zeigen die Ankunft von P und S. Berechne aus der S-P-Differenz die Entfernung jeder Station, stelle die Kreise ein und markiere, wo sie sich schneiden. (Eine flache Karte und gleichbleibende Wellengeschwindigkeiten — echte Ortungen berücksichtigen auch die Tiefe und die verschiedenen Gesteine, die die Wellen durchlaufen.)</p>
          <ul>
            <li>Lies die P- und S-Zeiten für Station A ab. Subtrahiere, multipliziere mit 8,4 und stelle den Kreis um A ein.</li>
            <li>Mach dasselbe für B und C. Wo schneiden sich alle drei Kreise? Klicke dorthin und decke dann das Epizentrum auf.</li>
            <li>Starte ein neues Erdbeben. Welche Station hört es zuerst — und ist das immer die nächste?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Eine Station registriert die S-Welle 25 Sekunden nach der P-Welle. Mit 8,4 km pro Sekunde Differenz: Wie weit entfernt war das Erdbeben, in Kilometern?",
        answer: 210,
        unit: "km",
        hint: "Entfernung ≈ 8,4 × S-P-Differenz in Sekunden.",
        explain: "8,4 × 25 = 210 km.",
      },
      {
        prompt: "Eine Station ist 420 km von einem Erdbeben entfernt. Welche S-P-Differenz sollte sie messen, in Sekunden?",
        answer: 50,
        unit: "s",
        hint: "Dreh die Regel um: Differenz = Entfernung ÷ 8,4.",
        explain: "420 ÷ 8,4 = 50 s.",
      },
      {
        prompt: "Jede ganze Magnitudenstufe setzt etwa 32-mal mehr Energie frei. Wie viel Mal mehr Energie setzt ein Beben der Magnitude 8 frei als eines der Magnitude 6?",
        answer: 1000,
        unit: "Mal",
        tolerancePct: 3,
        hint: "Zwei Stufen: zweimal mit 32 multiplizieren. (Genau ist jede Stufe 10^1,5.)",
        explain: "32 × 32 ≈ 1.000 (genau 10³). Zwei Magnitudenstufen sind das Tausendfache an Energie.",
      },
      {
        prompt:
          "In gleicher Entfernung ist der Ausschlag von Erdbeben X auf einem Standard-Seismographen 100-mal höher als der von Erdbeben Y. Um wie viele Magnitudenstufen unterscheiden sie sich?",
        answer: 2,
        unit: "Stufen",
        hint: "Jede Stufe der Richter-Magnitude bedeutet den zehnfachen Ausschlag.",
        explain: "100 = 10 × 10: zwei Magnitudenstufen.",
      },
    ],
    quiz: [
      {
        q: "Was ist elastische Rückfederung?",
        choices: [
          "Das Zurückspringen der Nadel eines Seismographen",
          "Geschmolzenes Gestein, das durch eine Verwerfung nach oben drückt",
          "Die Art, wie S-Wellen am Kern reflektiert werden",
          "Gestein neben einer verhakten Verwerfung verbiegt sich, während sich Spannung aufbaut; dann rutscht die Verwerfung plötzlich, und das Gestein schnellt zurück",
        ],
        answer: 3,
        explain:
          "Reids Idee von 1906: Energie wird langsam als Verbiegung gespeichert und in Sekunden als Versatz freigesetzt. Die freigesetzte Energie wandert als seismische Wellen davon.",
      },
      {
        q: "Warum können S-Wellen den äußeren Erdkern nicht durchqueren?",
        choices: [
          "Der äußere Kern ist zu heiß für jede Welle",
          "S-Wellen sind Scherwellen, und der flüssige äußere Kern lässt sich nicht scheren",
          "Der äußere Kern besteht aus Eisen, das alle Wellen schluckt",
          "S-Wellen sind zu langsam, um dorthin zu gelangen",
        ],
        answer: 1,
        explain:
          "Eine Flüssigkeit fließt, statt beim Scheren zurückzufedern, darum trägt sie keine S-Wellen. Der S-Wellen-Schatten verriet den flüssigen Kern.",
      },
      {
        q: "Warum kommt die P-Welle immer vor der S-Welle an?",
        choices: [
          "P-Wellen laufen schneller durch Gestein",
          "P-Wellen starten früher",
          "S-Wellen nehmen einen längeren Weg",
          "Der Seismograph erfasst P-Wellen absichtlich zuerst",
        ],
        answer: 0,
        explain:
          "Beide verlassen den Herd gleichzeitig. Die P-Welle gewinnt mit etwa 6 km/s gegen 3,5 km/s das Rennen — und der Vorsprung wächst mit der Entfernung.",
      },
      {
        q: "Eine Station misst eine S-P-Differenz von 10 s, eine andere von 40 s. Welche liegt näher am Epizentrum?",
        choices: [
          "Die mit 40 Sekunden Differenz",
          "Beide sind gleich weit entfernt",
          "Die mit 10 Sekunden Differenz",
          "Ohne eine dritte Station lässt sich das nicht sagen",
        ],
        answer: 2,
        explain:
          "Die Differenz wächst mit der Entfernung: 10 s sind etwa 84 km, 40 s etwa 336 km. Eine dritte Station braucht man für den Ort, nicht dafür.",
      },
      {
        q: "Wie viel mehr Energie setzt ein Beben der Magnitude 7 frei als eines der Magnitude 5?",
        choices: ["Etwa 1.000-mal so viel", "2-mal so viel", "20-mal so viel", "100-mal so viel"],
        answer: 0,
        explain: "Jede Stufe bedeutet etwa 32-mal so viel Energie; zwei Stufen etwa 32 × 32 ≈ 1.000.",
      },
    ],
  },

  /* ================================================================ */
  volcanoes: {
    Theory: () => (
      <>
        <h2>Wo Vulkane liegen</h2>
        <p>
          Vulkane sind nicht zufällig verstreut. Rund drei Viertel der aktiven Vulkane an Land
          säumen den Pazifik über Subduktionszonen — der <em>Pazifische Feuerring</em>. Der meiste
          Lava-Ausstoß der Erde geschieht jedoch ungesehen entlang der Mittelozeanischen Rücken. Die
          übrigen liegen an kontinentalen Gräben und über Hotspots wie Hawaiʻi und Island (das
          beides ist, Rücken und Hotspot).
        </p>

        <h2>Warum Magma aufsteigt — und was es mitbringt</h2>
        <p>
          Magma ist weniger dicht als das umgebende Gestein und steigt darum auf; es sammelt sich in
          Kammern wenige Kilometer unter der Oberfläche. Es enthält gelöste Gase — vor allem
          Wasserdampf, dazu Kohlendioxid und Schwefeldioxid. In der Tiefe, unter hohem Druck, bleiben
          die Gase gelöst. Steigt das Magma und sinkt der Druck, perlen sie als Blasen aus, genau
          wie das Sprudeln beim Öffnen einer Flasche Mineralwasser.
        </p>

        <h2>Die Viskosität entscheidet den Stil</h2>
        <p>
          <strong>Viskosität</strong> ist der Widerstand einer Flüssigkeit gegen das Fließen —
          Honig ist viskoser als Wasser. Die Viskosität von Magma hängt vor allem von der
          Kieselsäure ab: Siliciumtetraeder verknüpfen sich zu Ketten und Netzen, die die Schmelze
          steif machen. Kieselsäurereiches Magma ist zudem kühler, was es zusätzlich versteift.
        </p>
        <table>
          <thead>
            <tr>
              <th>Magma</th>
              <th>Kieselsäure</th>
              <th>Temperatur</th>
              <th>Viskosität</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>basaltisch</td>
              <td>≈ 50 %</td>
              <td>1.100–1.200 °C</td>
              <td>wie dicker Sirup bis Erdnussbutter</td>
            </tr>
            <tr>
              <td>andesitisch</td>
              <td>≈ 60 %</td>
              <td>≈ 1.000 °C</td>
              <td>tausend- bis millionenmal zäher</td>
            </tr>
            <tr>
              <td>rhyolithisch</td>
              <td>≈ 70–75 %</td>
              <td>750–850 °C</td>
              <td>noch zäher — fließt kaum</td>
            </tr>
          </tbody>
        </table>
        <p>
          In dünnflüssigem basaltischem Magma steigen Blasen auf und entweichen leicht: Das Gas geht
          sanft, und Lava fließt aus — ein <strong>effusiver</strong> Ausbruch. In zähem,
          kieselsäurereichem Magma können die Blasen nicht entweichen. Sie wachsen, während das Magma
          aufsteigt, bis der Schaum sich in Fetzen aus Glas und Bims zerreißt —{" "}
          <em>Fragmentierung</em> — und das Gas sie aus dem Schlot sprengt: ein{" "}
          <strong>explosiver</strong> Ausbruch. Mit wenig Gas quillt dasselbe zähe Magma einfach
          heraus und türmt sich zu einem <em>Lavadom</em>.
        </p>

        <h2>Formen und Stile</h2>
        <ul>
          <li><strong>Schildvulkane</strong> — breite, flache Kuppeln aus dünnflüssiger Basaltlava. Der Mauna Loa ragt 9 km über den Meeresboden, hat aber Hänge, die man mit dem Fahrrad hinauffahren könnte.</li>
          <li><strong>Schichtvulkane</strong> (Stratovulkane) — steile Kegel aus wechselnden Lava- und Ascheschichten: Fuji, Vesuv, Mount St. Helens.</li>
          <li><strong>Schlackenkegel</strong> und <strong>Maare</strong> — klein, oft aus einem einzigen Ausbruch; ein Maar ist der Krater, der entsteht, wenn aufsteigendes Magma auf Grundwasser trifft und explodiert.</li>
        </ul>
        <p>
          Ausbrüche sind nach berühmten Beispielen benannt: <em>hawaiianisch</em> (Fontänen und
          Ströme), <em>strombolianisch</em> (rhythmische Ausbrüche glühender Bomben),{" "}
          <em>vulkanianisch</em> (kurze, kanonenschussartige Explosionen) und <em>plinianisch</em>{" "}
          — nach Plinius dem Jüngeren, der die Aschesäule beschrieb, die 79 n. Chr. über dem Vesuv
          aufstieg. Der <strong>Vulkanexplosivitätsindex</strong> (VEI) reicht von 0 bis 8; jede
          Stufe bedeutet etwa zehnmal mehr ausgeworfenes Material.
        </p>
        <div className="callout note">
          <span className="co-title">Die wirklichen Gefahren</span>
          <p>
            Lavaströme töten selten — meist kann man ihnen davongehen. Weit tödlicher sind{" "}
            <strong>pyroklastische Ströme</strong>: Lawinen aus heißem Gas, Asche und Gestein, die mit
            über 100 km/h bergab rasen und 1902 Saint-Pierre auf Martinique zerstörten. Schlammströme,
            sogenannte <em>Lahare</em>, aus Asche und Schmelz- oder Regenwasser, begruben 1985 die
            Stadt Armero in Kolumbien. Auch Deutschland hat Vulkane: Der Laacher See in der Eifel
            brach vor etwa 13.000 Jahren mit einem VEI von 6 aus, und die Maare der Eifel sind ihre
            Krater.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Fließen oder explodieren",
      intro: (
        <>
          <p>Ein Vulkan, gespeist von einem Magma, dessen Kieselsäure und gelöstes Gas du einstellst. Die Viskosität folgt aus der Kieselsäure; der Ausbruchsstil aus Viskosität und Gas zusammen. (Ein vereinfachtes Modell: Echte Viskosität hängt auch von Temperatur, Kristallen und Wassergehalt ab, und echte Ausbrüche wechseln ihren Stil unterwegs.)</p>
          <ul>
            <li>Beginne mit Basalt und wenig Gas. Erhöhe das Gas. Explodiert der Vulkan, oder sprüht er nur Fontänen?</li>
            <li>Erhöhe nun die Kieselsäure bis Rhyolith, mit wenig Gas. Was macht die Lava, statt zu fließen?</li>
            <li>Gib dem Rhyolith reichlich Gas. Wie hoch steigt die Säule, und welchem berühmten Ausbruch ähnelt das?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum brechen manche Vulkane explosiv aus?",
        choices: [
          "Sie sind höher als andere Vulkane",
          "Zähes, kieselsäurereiches Magma hält das Gas fest, bis die Blasen das Magma zerreißen",
          "Ihr Magma ist heißer",
          "In jeden von ihnen sickert Meerwasser",
        ],
        answer: 1,
        explain:
          "Aus steifem Magma kann Gas nicht entweichen, darum baut sich Druck bis zur Fragmentierung auf. In dünnflüssigem Magma steigen die Blasen einfach auf und entweichen.",
      },
      {
        q: "Welches Magma ist am wenigsten viskos?",
        choices: ["Rhyolithisches", "Dazitisches", "Andesitisches", "Basaltisches"],
        answer: 3,
        explain: "Basaltisches Magma hat die wenigste Kieselsäure und die höchste Temperatur, darum fließt es am leichtesten.",
      },
      {
        q: "Warum sind die Vulkane Hawaiʻis breite Schilde statt steiler Kegel?",
        choices: [
          "Sie sind viel älter als andere Vulkane",
          "Sie bestehen aus Asche",
          "Dünnflüssige Basaltlava fließt weit, bevor sie erstarrt, und baut flache Hänge auf",
          "Sie bestehen aus Granit",
        ],
        answer: 2,
        explain:
          "Schicht um Schicht flüssiger Lava breitet sich weit vom Schlot aus. Zähe Lava türmt sich nahebei und baut steile Kegel und Dome.",
      },
      {
        q: "Welche Gefahr tötet nahe explosiven Vulkanen die meisten Menschen?",
        choices: [
          "Pyroklastische Ströme: Lawinen aus heißem Gas und Asche mit über 100 km/h",
          "Lavaströme",
          "Der Lärm des Ausbruchs",
          "Saurer Regen",
        ],
        answer: 0,
        explain:
          "Pyroklastischen Strömen kann man nicht davonlaufen, und sie sind heiß genug, um sofort zu töten. Lavaströme sind meist langsam genug, um ihnen davonzugehen.",
      },
      {
        q: "Warum perlt Gas aus dem Magma, wenn es aufsteigt?",
        choices: [
          "Das Magma erhitzt sich",
          "Das Magma reagiert mit Luft",
          "Der Druck sinkt, darum kommt gelöstes Gas aus der Lösung — wie beim Öffnen einer Sprudelflasche",
          "Regenwasser kocht im Schlot",
        ],
        answer: 2,
        explain:
          "Die Löslichkeit von Gas sinkt mit dem Druck. Blasen entstehen, während das Magma aufsteigt; was sie dann tun, hängt von der Viskosität ab.",
      },
    ],
  },

  /* ================================================================ */
  "rock-hunt": {
    Theory: () => (
      <>
        <h2>Wo du suchst</h2>
        <p>
          Du brauchst keine Berge. Die größte Vielfalt bietet eine Kiesbank am Fluss oder ein
          Kieselstrand: Das Wasser hat dir Gesteine aus dem ganzen Einzugsgebiet gebracht, schon
          herausgebrochen und gerundet. Feldränder, der Aushub einer Baustelle (mit Erlaubnis) und
          der Kies eines Parkwegs taugen ebenso. Jeder Kiesel stammt von irgendwo flussaufwärts aus
          dem Grundgestein — ein Stück Gesteinskreislauf, mitten im Transport erwischt.
        </p>

        <h2>Sicher und legal</h2>
        <ul>
          <li><strong>Erlaubnis.</strong> Sammle nur, wo es erlaubt ist: auf öffentlichem Grund ohne Verbot oder auf Privatgrund mit Erlaubnis des Eigentümers.</li>
          <li><strong>Geschützte Orte.</strong> Nimm nichts aus Naturschutzgebieten, Nationalparks, Geotopen oder Naturdenkmalen und anderen geschützten Stätten mit — in einem <em>Naturschutzgebiet</em> ist das Sammeln grundsätzlich verboten.</li>
          <li><strong>Abstand zur Gefahr.</strong> Halte dich von Klippen, instabilen Felswänden, steilen Uferböschungen und laufenden Steinbrüchen fern. Heb lose Stücke auf; schlag nie an einer Wand und kletter nie daran.</li>
          <li><strong>Begleitung.</strong> Geh mit jemandem, sag Bescheid, wohin du gehst, und meide schnelles oder hohes Wasser.</li>
        </ul>

        <h2>Deine Ausrüstung</h2>
        <ul>
          <li>ein Notizbuch und ein Bleistift (Bleistift übersteht Regen) und ein Handy für Fotos und den Kartenstandort;</li>
          <li>kleine Beutel und ein Stift, um jedes Gestein zu nummerieren;</li>
          <li>ein <strong>Stahlnagel</strong> (Härte ≈ 5,5) und eine <strong>Kupfermünze</strong> (≈ 3,5) — dein Fingernagel hat ≈ 2,5;</li>
          <li>eine <strong>Strichtafel</strong>: die unglasierte Rückseite einer Bad- oder Küchenfliese;</li>
          <li>etwas weißer <strong>Essig</strong> und eine Pipette oder ein Löffel;</li>
          <li>eine Lupe oder ein Vergrößerungsglas, falls vorhanden.</li>
        </ul>

        <h2>Die Tests</h2>
        <p>
          Gesteine sind Gemenge, darum sind Tests an einem Gestein gröber als an einem einzelnen
          Mineral — aber sie sortieren Gesteine trotzdem gut. Arbeite immer an einer{" "}
          <em>frischen</em> Fläche: Eine verwitterte Haut verbirgt die echte Farbe und ist weicher
          als das Gestein darunter.
        </p>
        <ul>
          <li><strong>Korngröße und Gefüge.</strong> Siehst du Kristalle? Sind sie verzahnt (magmatisch oder metamorph) oder verkittete Körner (sedimentär)? Gibt es Schichtung, Bänderung oder eine blattartige Spaltung?</li>
          <li><strong>Ritzen.</strong> Probiere Fingernagel, Münze, Nagel, in dieser Reihenfolge. Reib die Spur weg: Ein Kratzer bleibt, Metallabrieb lässt sich abwischen.</li>
          <li><strong>Strich.</strong> Reib kräftig über die Fliese. Die meisten Gesteine hinterlassen einen weißen oder grauen Strich; ein rotbrauner bedeutet Hämatit, ein schwarzer kann Magnetit bedeuten.</li>
          <li><strong>Essig.</strong> Essig ist eine schwache Säure, die Reaktion ist also sanft: Kratz mit dem Nagel etwas Pulver vom Gestein, gib ein paar Tropfen dazu und schau genau hin, am besten mit der Lupe. Stetige Bläschen bedeuten Calcit — Kalkstein, Kreide oder Marmor.</li>
        </ul>

        <h2>Das Feldbuch</h2>
        <p>
          Notiere zu jedem Fundstück: seine Nummer; Datum und Ort; eine Skizze etwa in
          Originalgröße mit Maßstabsbalken; Farbe, Korngröße und Gefüge; das Ergebnis jedes Tests; und
          dein Urteil — magmatisch, sedimentär oder metamorph — mit dem Hinweis, der entschieden hat.
          Das Labor unten ist ein <em>Bestimmungsschlüssel</em>, der dich mit Ja-Nein-Fragen durch
          diese Entscheidung führt. Übe zuerst an seinen Fundstücken. Das Notizbuch eines Geologen
          ist ein Beweisstück; schreib auf, was du gesehen hast, nicht was du sehen wolltest, und
          kennzeichne Vermutungen mit einem Fragezeichen.
        </p>
      </>
    ),
    lab: {
      title: "Der Bestimmungsschlüssel",
      intro: (
        <>
          <p>Ein dichotomer Schlüssel: Jede Ja-Nein-Frage teilt die Möglichkeiten, bis eine übrig bleibt. Übe an den dreizehn Fundstücken, bis der Schlüssel dir jedes Mal zustimmt, dann nimm ihn mit nach draußen und wende ihn auf deine eigenen Gesteine an. (Ein Schlüssel liefert eine wahrscheinliche Antwort, keine sichere: Verwitterung, sehr feine Körner und ungewöhnliche Gesteine können ihn täuschen. Fachleute bestätigen mit Mikroskop und Chemie.)</p>
          <ul>
            <li>Führe die Fundstücke A bis M durch den Schlüssel. Welche Frage hat jeweils entschieden?</li>
            <li>Finde zwei Fundstücke, die in Essig brausen. Was unterscheidet sie — und warum ist eines sedimentär und das andere metamorph?</li>
            <li>Wechsle zu „mein eigenes Gestein“ und bestimme jedes deiner fünf Gesteine. Schreib den entscheidenden Hinweis in dein Notizbuch.</li>
          </ul>
        </>
      ),
    },
    checklist: [
      {
        id: "permission",
        text: "Wähle einen Ort, an dem Sammeln erlaubt ist: öffentlicher Grund ohne Verbot oder Privatgrund mit Erlaubnis des Eigentümers — nie ein Naturschutzgebiet, einen Nationalpark oder eine andere geschützte Stätte.",
      },
      {
        id: "stay-safe",
        text: "Halte dich von Klippen, instabilen Wänden, steilen Böschungen und laufenden Steinbrüchen fern. Heb nur lose Stücke auf, geh mit jemandem und sag Bescheid, wohin du gehst.",
      },
      { id: "five-rocks", text: "Sammle fünf Gesteine, die verschieden aussehen, nicht größer als ein Ei, und nummeriere sie von 1 bis 5." },
      {
        id: "notebook",
        text: "Notiere zu jedem Gestein Datum und Ort und zeichne eine Skizze mit Maßstabsbalken und Angaben zu Farbe, Korngröße und Gefüge.",
      },
      {
        id: "tests",
        text: "Teste jedes Gestein an einer frischen Fläche: Ritze es mit Fingernagel, Kupfermünze und Stahlnagel; mach einen Strich auf einer unglasierten Fliese; und gib ein paar Tropfen Essig auf abgekratztes Pulver. Notiere jedes Ergebnis.",
      },
      {
        id: "sort",
        text: "Ordne jedes Gestein mit dem Bestimmungsschlüssel als magmatisch, sedimentär oder metamorph ein und schreib den entscheidenden Hinweis auf.",
      },
      { id: "tidy", text: "Wasch dir nach dem Essigtest die Hände, leg zurück, was du nicht behältst, und hinterlass keine Löcher und keinen Müll." },
    ],
  },
};

import type { LessonContentDe } from "../localize";

export const unit1De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "what-is-a-mineral": {
    Theory: () => (
      <>
        <h2>Die Definition, Stück für Stück</h2>
        <p>In der Geologie gilt eine strenge Definition. Ein <strong>Mineral</strong> ist</p>
        <ul>
          <li><strong>natürlich entstanden</strong> — von der Natur gebildet, nicht in einer Fabrik (synthetischer Rubin zählt nicht);</li>
          <li><strong>fest</strong> — flüssiges Wasser ist also kein Mineral, Eis im Gletscher aber schon;</li>
          <li><strong>von bestimmter chemischer Zusammensetzung</strong> oder einer Bandbreite, die sich als Formel schreiben lässt: Quarz ist immer SiO₂; Olivin reicht von Mg₂SiO₄ bis Fe₂SiO₄;</li>
          <li><strong>mit geordnetem inneren Aufbau</strong> — seine Atome sitzen in einem sich wiederholenden dreidimensionalen Muster, einem <em>Kristallgitter</em>;</li>
          <li>und klassischerweise <strong>anorganisch</strong> — wobei von einer Muschel gebauter Calcit zählt, weil dasselbe Mineral auch ohne Leben entsteht.</li>
        </ul>
        <p>
          Rund 6.000 Minerale sind bekannt, aber ein paar Dutzend bauen fast alle gewöhnlichen
          Gesteine auf. Vulkanisches Glas wie Obsidian fällt durch die Definition — seine Atome sind
          in Unordnung erstarrt —, darum nennt man es ein <em>Mineraloid</em>.
        </p>

        <h2>Mineral und Gestein sind nicht dasselbe</h2>
        <p>
          Ein <strong>Gestein</strong> ist ein Gemenge aus Mineralen (oder Mineraloiden, oder
          Fossilien). Granit ist ein Gestein: Schau genau hin, und du erkennst drei Minerale —
          glasig-grauen Quarz, rosa oder weißen Feldspat und schwarze Glimmerschüppchen. Minerale
          sind die Buchstaben, Gesteine die Wörter, die sie bilden. Ein Gestein hat keine Formel,
          ein Mineral schon.
        </p>

        <h2>Im Inneren des Gitters</h2>
        <p>
          Nimm Halit, das Steinsalz. Seine Natrium- und Chloridionen wechseln sich in drei
          rechtwinkligen Richtungen ab, wie ein dreidimensionales Schachbrett. Die kleinste
          Schachtel, die wiederholt den ganzen Kristall aufbaut, ist die{" "}
          <strong>Elementarzelle</strong>; bei Halit ein Würfel von 0,564 Nanometern Kantenlänge.
          Ein Salzkorn von einem Millimeter enthält fast zwei Millionen Elementarzellen entlang
          jeder Kante.
        </p>
        <p>
          Die Kruste besteht aus erstaunlich wenigen Elementen. Nach Masse machen Sauerstoff (46 %)
          und Silicium (28 %) drei Viertel davon aus; Aluminium, Eisen, Calcium, Natrium, Kalium und
          Magnesium liefern fast den ganzen Rest. Die meisten Minerale sind deshalb{" "}
          <strong>Silikate</strong>, gebaut aus einer Grundeinheit: einem Siliciumatom, umgeben von
          vier Sauerstoffatomen, dem <strong>SiO₄-Tetraeder</strong>. Wie die Tetraeder verknüpft
          sind, bestimmt den Charakter des Minerals:
        </p>
        <ul>
          <li><strong>einzelne</strong> Tetraeder, von Eisen und Magnesium gehalten — Olivin;</li>
          <li><strong>Einfachketten</strong> — Pyroxene; <strong>Doppelketten</strong> — Amphibole;</li>
          <li><strong>Schichten</strong> — Glimmer und Tonminerale, darum blättert Glimmer auf wie ein Buch;</li>
          <li><strong>dreidimensionale Gerüste</strong> — Quarz und die Feldspäte, hart und ohne schwache Richtung.</li>
        </ul>
        <p>
          Gleiche Atome, andere Stapelung, anderes Mineral: Kohlenstoff in einem starren 3D-Gerüst
          ist <strong>Diamant</strong>, der härteste natürliche Stoff; Kohlenstoff in locker
          gebundenen Schichten ist <strong>Graphit</strong>, weich genug zum Schreiben. Minerale mit
          gleicher Formel, aber unterschiedlichem Gitter heißen <em>Modifikationen</em>
          (Polymorphe).
        </p>

        <h2>Warum Kristalle ebene Flächen haben</h2>
        <p>
          Ein Kristall wächst, indem er Atome aus einer Schmelze, einer Lösung oder einem Dampf an
          seine Oberfläche anlagert. Ein Atom, das auf einer offenen, ebenen Fläche landet, berührt
          nur einen Nachbarn und löst sich leicht wieder. Ein Atom in einer Stufe oder Ecke einer
          unfertigen Reihe berührt zwei oder drei Nachbarn und wird festgehalten. So vollendet ein
          wachsender Kristall Reihe um Reihe und Ebene um Ebene, bevor er die nächste beginnt:{" "}
          <strong>Die Flächen sind Gitterebenen</strong>, und sie werden eben, weil das Gitter
          regelmäßig ist.
        </p>
        <div className="formula">
          die äußere Form folgt dem inneren Gitter
          <span className="note">ein kubisches Gitter wächst zu Würfeln (Halit, Pyrit, Bleiglanz); ein hexagonales zu sechsseitigen Prismen (Quarz, Apatit)</span>
        </div>
        <p>
          1669 bemerkte der dänische Naturforscher Nicolaus Steno, dass Quarzkristalle, ob gedrungen
          oder lang, sich zwischen entsprechenden Flächen immer unter denselben Winkeln treffen.
          Dieses <strong>Gesetz der Winkelkonstanz</strong> war der erste Hinweis auf das verborgene
          Gitter — Jahrhunderte, bevor Röntgenstrahlen es sichtbar machten.
        </p>
        <p>
          Flächen brauchen Platz und Geduld. Wächst ein Kristall zu schnell — eine stark übersättigte
          Lösung, ein plötzlicher Kälteschock —, rennen die Ecken, die frischen Nachschub zuerst
          erreichen, in Ästen voraus: So entsteht eine Schneeflocke. Wächst er im Gedränge, wie
          Kristalle in einem abkühlenden Magma, stoßen Nachbarn aneinander, lange bevor sich
          Flächen bilden können. Die meisten Mineralkörner in Gesteinen sind darum unregelmäßige,
          verzahnte, <em>xenomorphe</em> Körner; die perfekten, flächenreichen{" "}
          <em>idiomorphen</em> Kristalle im Museum wuchsen in offenen Hohlräumen.
        </p>

        <div className="callout note">
          <span className="co-title">Das Gitter entscheidet auch, wie er bricht</span>
          <p>
            Wo die Bindungen über eine Gitterebene hinweg schwach sind, spaltet das Mineral sauber
            entlang dieser Ebene — <em>Spaltbarkeit</em>. Die Schichten des Glimmers halten nur
            schwach zusammen, darum blättert er; Halit spaltet zu Würfeln. Das Gerüst des Quarzes hat
            keine schwache Ebene, darum bricht er entlang gekrümmter Flächen wie Glas. Die nächste
            Lektion macht daraus einen Test.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der Kristallzüchter",
      intro: (
        <>
          <p>Ein Keim in einer übersättigten Lösung. Atome treffen zufällig ein und bleiben mit einer Wahrscheinlichkeit haften, die mit der Zahl ihrer künftigen Bindungspartner steigt. Nichts in den Regeln erwähnt Flächen — sieh nach, ob sie trotzdem entstehen. (Ein zweidimensionaler Schnitt durch einen echten Kristall, stark vereinfacht.)</p>
          <ul>
            <li>Lass einen kubischen Kristall bei niedriger Übersättigung wachsen. Vermiss den Umriss. Dann dasselbe im hexagonalen Gitter.</li>
            <li>Dreh die Übersättigung auf hoch und lass ihn neu wachsen. Wohin geht das neue Material — auf die Flächen oder an die Ecken?</li>
            <li>Schalte auf sieben Keime im Gedränge. Bekommen die Körner Flächen? So sehen die Körner in einem Granit aus.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Welches davon ist ein Mineral?",
        choices: [
          "Eis in einem Gletscher",
          "Flüssiges Wasser in einem See",
          "Obsidian, ein vulkanisches Glas",
          "Ein im Labor hergestellter synthetischer Rubin",
        ],
        answer: 0,
        explain:
          "Eis ist natürlich, fest, H₂O und kristallin. Flüssiges Wasser ist nicht fest, Obsidian hat kein geordnetes Gitter, und ein im Labor gezüchteter Rubin ist nicht natürlich entstanden.",
      },
      {
        q: "Was unterscheidet ein Gestein von einem Mineral?",
        choices: [
          "Gesteine sind immer härter als Minerale",
          "Minerale gibt es nur unter der Erde",
          "Nichts — die Wörter bedeuten dasselbe",
          "Ein Gestein ist ein Gemenge aus Mineralen; ein Mineral ist ein einzelner kristalliner Stoff mit einer Formel",
        ],
        answer: 3,
        explain:
          "Granit ist ein Gestein aus den Mineralen Quarz, Feldspat und Glimmer. Minerale sind die Zutaten, Gesteine die Rezepte.",
      },
      {
        q: "Diamant und Graphit sind beide reiner Kohlenstoff. Warum sind sie verschiedene Minerale?",
        choices: [
          "Diamant enthält Spuren anderer Elemente",
          "Ihre Kohlenstoffatome sind in unterschiedlichen Gittern angeordnet",
          "Graphit ist organisch, Diamant nicht",
          "Diamant entstand aus Magma, Graphit nicht",
        ],
        answer: 1,
        explain:
          "Ein starres 3D-Gerüst ergibt Diamant, locker gestapelte Schichten ergeben Graphit. Gleiche Zusammensetzung, andere Struktur — Modifikationen.",
      },
      {
        q: "Warum haben langsam gewachsene Kristalle ebene Flächen?",
        choices: [
          "Wasser schleift sie nach dem Wachstum eben",
          "Der Druck des umgebenden Gesteins plättet sie",
          "Atome haften am besten dort, wo sie mehrere Bindungen gewinnen, darum werden Reihen und Ebenen des Gitters eine nach der anderen vollendet",
          "Bergleute schneiden die Kristalle eben",
        ],
        answer: 2,
        explain:
          "Ein Atom auf einer offenen Fläche hält schlecht; eines in einer Stufe oder Ecke halten mehrere Nachbarn. Das Wachstum vollendet Gitterebenen, und die Ebenen sind die Flächen.",
      },
      {
        q: "Die meisten Mineralkörner in einem Granit haben überhaupt keine Kristallflächen. Warum?",
        choices: [
          "Granitkristalle sind zu klein für Flächen",
          "Flächen bilden sich nur in Sedimentgesteinen",
          "Die Flächen lösten sich auf, als der Granit freigelegt wurde",
          "Viele Kristalle wuchsen gleichzeitig in einer dichten Schmelze und stießen aneinander, bevor sich Flächen bilden konnten",
        ],
        answer: 3,
        explain:
          "Flächen brauchen offenen Raum. In einem abkühlenden Magma konkurrieren benachbarte Kristalle um Platz und enden als verzahnte, xenomorphe Körner.",
      },
    ],
  },

  /* ================================================================ */
  "identifying-minerals": {
    Theory: () => (
      <>
        <h2>Warum die Farbe der schlechteste Hinweis ist</h2>
        <p>
          Die Farbe fällt als Erstes auf und ist am wenigsten verlässlich. Reiner Quarz ist
          farblos, aber eine Spur Eisen plus natürliche Strahlung ergibt violetten Amethyst; andere
          Spuren ergeben Rauch-, Rosen- oder Milchquarz. Umgekehrt können ganz verschiedene Minerale
          dieselbe Farbe teilen: Calcit, Halit, Gips und Quarz können alle weiß oder klar sein. Nimm
          die Farbe als Hinweis, nie als Beweis.
        </p>

        <h2>Strichfarbe: die Farbe des Pulvers</h2>
        <p>
          Reib ein Mineral über eine <strong>Strichtafel</strong> — die unglasierte Rückseite einer
          Porzellanfliese — und sieh dir die Pulverspur an. Die Pulverfarbe ist weit beständiger als
          die Farbe des ganzen Stücks. Hämatit kann silbrig-schwarz aussehen, hat aber immer einen{" "}
          <strong>rotbraunen</strong> Strich; Pyrit sieht golden aus, streicht aber{" "}
          <strong>grünlich-schwarz</strong>; echtes Gold streicht golden. Die Tafel hat eine Härte
          von etwa 6,5 bis 7, darum hinterlassen härtere Minerale (Quarz, Granat) keinen Strich —
          sie ritzen stattdessen die Tafel.
        </p>

        <h2>Glanz: wie das Licht abprallt</h2>
        <p>
          Die erste Unterscheidung ist <strong>Metallglanz</strong> (glänzt wie Metall: Bleiglanz,
          Pyrit) gegen <strong>nichtmetallischen Glanz</strong>. Die nichtmetallischen Glanzarten
          erklären sich selbst: <em>Glasglanz</em> (Quarz), <em>Perlmuttglanz</em> (Glimmer, Talk),{" "}
          <em>Seidenglanz</em> (faseriger Gips), <em>Fettglanz</em> und <em>matt</em> oder erdig
          (Ton).
        </p>

        <h2>Härte: die Mohs-Skala</h2>
        <p>
          1812 ordnete der deutsche Mineraloge Friedrich Mohs zehn häufige Minerale danach, welches
          welches ritzt. Jedes ritzt alle unter ihm:
        </p>
        <div className="formula">
          1 Talk · 2 Gips · 3 Calcit · 4 Fluorit · 5 Apatit · 6 Orthoklas · 7 Quarz · 8 Topas · 9 Korund · 10 Diamant
          <span className="note">„Tante Gerda Coacht Frösche An Ostern, Quakend Tanzen Kleine Drachen“ — oder erfinde deine eigene</span>
        </div>
        <p>
          Die Skala ist eine Rangfolge, kein Lineal: Der Schritt von Korund (9) zu Diamant (10) ist
          größer als alle anderen zusammen — Diamant ist rund viermal härter als Korund. Im Gelände
          prüft man mit Alltagsgegenständen bekannter Härte:
        </p>
        <ul>
          <li><strong>Fingernagel</strong> ≈ 2,5 — ritzt Talk und Gips;</li>
          <li><strong>Kupfermünze</strong> ≈ 3,5 — ritzt Calcit;</li>
          <li><strong>Stahlnagel oder Messer</strong> ≈ 5,5 — ritzt Fluorit und Apatit, aber keinen Feldspat;</li>
          <li><strong>Glas</strong> ≈ 5,5 — wird von Feldspat und Quarz geritzt.</li>
        </ul>
        <p>
          Drück fest, dann reib mit dem Finger über die Spur: Ein echter Ritz ist eine Rille; ein
          Pulverstrich vom weicheren Werkzeug lässt sich wegwischen.
        </p>

        <h2>Spaltbarkeit und Bruch</h2>
        <p>
          <strong>Spaltbarkeit</strong> ist die Neigung, entlang ebener Flächen zu zerbrechen, wo
          das Gitter am schwächsten ist. Zähl die Richtungen und die Winkel dazwischen:
        </p>
        <ul>
          <li>eine Richtung — Glimmer, der in Blättchen aufspaltet;</li>
          <li>zwei im rechten Winkel — Orthoklas („Ortho-klas“, gerader Bruch);</li>
          <li>drei im rechten Winkel — Halit und Bleiglanz, die in Würfel zerfallen;</li>
          <li>drei nicht im rechten Winkel — Calcit, der in schiefe Kästchen, Rhomboeder, zerfällt;</li>
          <li>vier — Fluorit, der in Oktaeder spaltet.</li>
        </ul>
        <p>
          Minerale ohne schwache Ebene zeigen stattdessen <strong>Bruch</strong>. Quarz bricht
          entlang glatter, gekrümmter Flächen wie dickes Glas — <em>muscheliger</em> Bruch.
        </p>

        <h2>Dichte: zweimal wiegen</h2>
        <p>
          Die meisten gesteinsbildenden Silikate haben Dichten zwischen 2,6 und 3,0 g/cm³. Erze sind
          viel schwerer: Magnetit 5,2, Bleiglanz 7,5, Gold 19,3. Heb ein Stück an, und oft spürst du
          es. Zum Messen nimm Archimedes: Wieg das Stück an der Luft, dann an einem Faden ganz unter
          Wasser. Unter Wasser scheint es genau um die Masse des verdrängten Wassers leichter — und
          weil 1 cm³ Wasser 1 g wiegt, ist diese Differenz sein Volumen.
        </p>
        <div className="formula">
          ρ = m_air ÷ (m_air − m_water)
          <span className="note">Dichte in g/cm³; die Klammer ist das Volumen in cm³ (m_air: an der Luft, m_water: unter Wasser)</span>
        </div>

        <h2>Besondere Tests</h2>
        <ul>
          <li><strong>Säure.</strong> Ein Tropfen kalte, verdünnte Salzsäure lässt Calcit brausen, weil CO₂ entweicht. Zu Hause geht es mit Essig langsamer.</li>
          <li><strong>Magnetismus.</strong> Magnetit zieht einen Kühlschrankmagneten an — als einziges häufiges Mineral.</li>
          <li><strong>Geschmack.</strong> Halit schmeckt salzig. Geologen machen das; bei unbekannten Stücken lass es.</li>
          <li><strong>Doppelbrechung.</strong> Klarer Calcit zeigt eine Linie, durch ihn betrachtet, doppelt.</li>
        </ul>

        <div className="callout note">
          <span className="co-title">Denk wie ein Detektiv</span>
          <p>
            Jeder Test streicht Verdächtige. Fang mit den billigen, entscheidenden an — Glanz,
            Strich, Härte — und heb dir den Rest für Gleichstände auf: Ein weißes, glasglänzendes
            Mineral, weicher als eine Münze, könnte Calcit, Halit oder Gips sein, und ein Tropfen
            Säure oder ein Fingernagel entscheidet es.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der Prüftisch",
      intro: (
        <>
          <p>Zwölf unbekannte Stücke, eines nach dem anderen. Deine Ausrüstung: Fingernagel, Kupfermünze, Stahlnagel, Glasplatte, Strichtafel, ein Tropfen verdünnte Säure, ein Magnet, eine Waage, die an der Luft und unter Wasser wiegt, und deine Augen. Die Härtewerte sind die üblichen Geländewerte; echte Stücke schwanken ein wenig.</p>
          <ul>
            <li>Bestimme jedes Stück mit so wenigen Tests wie möglich. Das Notizbuch zählt mit.</li>
            <li>Wenn zwei weiße, glasglänzende Stücke gleich aussehen, finde den einen Test, der sie trennt.</li>
            <li>Wieg ein metallisches Stück und rechne seine Dichte von Hand aus, bevor du die Rechnung aufdeckst.</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt:
          "Ein farbloses Stück wiegt an der Luft 79,5 g und unter Wasser hängend 49,5 g. Welche Dichte hat es, in g/cm³?",
        answer: 2.65,
        unit: "g/cm³",
        tolerancePct: 1,
        hint: "Der Gewichtsverlust unter Wasser in Gramm ist das Volumen in cm³.",
        explain: "Volumen = 79,5 − 49,5 = 30 cm³; ρ = 79,5 ÷ 30 = 2,65 g/cm³ — genau Quarz.",
      },
      {
        prompt:
          "Ein silbriges, würfelförmiges Stück wiegt an der Luft 150 g und unter Wasser 130 g. Welche Dichte hat es, in g/cm³?",
        answer: 7.5,
        unit: "g/cm³",
        tolerancePct: 1,
        hint: "ρ = Masse an Luft ÷ (Masse an Luft − Masse unter Wasser).",
        explain: "150 ÷ (150 − 130) = 150 ÷ 20 = 7,5 g/cm³. Silbrig, würfelig und so schwer: Bleiglanz, das Bleierz.",
      },
      {
        prompt:
          "Ein Halitwürfel misst 3 cm an jeder Kante. Halit hat eine Dichte von 2,17 g/cm³. Welche Masse hat der Würfel, in Gramm?",
        answer: 58.59,
        unit: "g",
        tolerancePct: 1,
        hint: "Volumen eines Würfels = Kante³.",
        explain: "3 × 3 × 3 = 27 cm³; 27 × 2,17 ≈ 58,6 g.",
      },
    ],
    quiz: [
      {
        q: "Warum ist die Farbe ein schlechtes Mittel, um ein Mineral zu bestimmen?",
        choices: [
          "Winzige Spuren von Fremdstoffen verändern die Farbe vieler Minerale, und verschiedene Minerale können dieselbe Farbe haben",
          "Minerale wechseln alle paar Jahre die Farbe",
          "Farbe ist nur unter dem Mikroskop sichtbar",
          "Nur metallische Minerale haben eine Farbe",
        ],
        answer: 0,
        explain:
          "Quarz kann klar, violett, rosa oder rauchig sein; Calcit, Halit und Gips können alle weiß sein. Strich und Härte sind weit verlässlicher.",
      },
      {
        q: "Ein goldenes, metallisch glänzendes Mineral hinterlässt einen grünlich-schwarzen Strich und ritzt Glas. Es ist am ehesten…",
        choices: ["Gold", "Bleiglanz", "Calcit", "Pyrit"],
        answer: 3,
        explain:
          "Gold streicht golden und ist weich (2,5–3). Pyrit — Katzengold — ist hart (6–6,5) und streicht grünlich-schwarz.",
      },
      {
        q: "Ein Mineral wird von einem Stahlnagel geritzt, aber nicht von einer Kupfermünze. Seine Mohshärte liegt zwischen…",
        choices: ["1 und 2,5", "2,5 und 3,5", "3,5 und 5,5", "5,5 und 7"],
        answer: 2,
        explain:
          "Die Münze (≈ 3,5) verliert, der Nagel (≈ 5,5) gewinnt: irgendwo dazwischen, wie Fluorit (4) oder Apatit (5).",
      },
      {
        q: "Ein klares Mineral spaltet in schiefe, kästchenförmige Rhomboeder und braust in verdünnter Säure. Was ist es?",
        choices: ["Halit", "Calcit", "Quarz", "Gips"],
        answer: 1,
        explain:
          "Drei Spaltrichtungen, nicht im rechten Winkel, plus Brausen in Säure: Calcit, CaCO₃. Halit spaltet in echte Würfel und braust nicht.",
      },
      {
        q: "Warum verrät das Wiegen unter Wasser das Volumen eines Stücks?",
        choices: [
          "Es verliert genau die Masse des verdrängten Wassers, und 1 cm³ Wasser hat eine Masse von 1 g",
          "Wasser löst einen bekannten Anteil des Stücks auf",
          "Das Wasser füllt die Poren des Stücks",
          "Schwerere Minerale sinken schneller",
        ],
        answer: 0,
        explain:
          "Archimedes: Die Auftriebskraft ist gleich dem Gewicht des verdrängten Wassers. Verlorene Masse in Gramm = verdrängtes Volumen in cm³.",
      },
    ],
  },
};

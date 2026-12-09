import type { LessonContentDe } from "../localize";

export const unit2De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "why-wind-blows": {
    Theory: () => (
      <>
        <h2>Ein Schub vom Hoch zum Tief</h2>
        <p>
          Öffne ein Fahrradventil, und die Luft schießt heraus: vom hohen zum niedrigen Druck. Die
          Atmosphäre tut dasselbe in jedem Maßstab. Wo immer sich der Druck von einem Ort zum nächsten
          unterscheidet, spürt die Luft einen Schub zum niedrigeren Druck hin, die
          <strong> Druckgradientkraft</strong>. Ihre Stärke hängt davon ab, wie steil sich der Druck über
          die Entfernung ändert:
        </p>
        <div className="formula">
          Schub pro kg Luft = (1 ÷ ρ) × Δp ÷ Δn
          <span className="note">Δp ist der Druckunterschied über eine Strecke Δn; steilerer Unterschied, stärkerer Schub</span>
        </div>
        <p>
          Wetterkarten zeigen das mit <strong>Isobaren</strong>, Linien, die Orte gleichen auf Meereshöhe
          reduzierten Luftdrucks verbinden, meist im Abstand von 4 oder 5 hPa. Wo sich die Isobaren
          drängen, ist das Gefälle steil und der Wind stark; wo sie weit auseinanderliegen, ist die Luft
          fast ruhig. Ein Unterschied von 4 hPa auf 100 km — ein enges Gefälle — schiebt jedes Kilogramm
          Luft mit etwa 0,003 N. Das klingt schwach, aber ungebremst würde es die Luft binnen einer Stunde
          auf 12 m/s beschleunigen. Irgendetwas verhindert, dass das ausufert, und Lektion 2.2 zeigt, was.
        </p>

        <h2>Woher Druckunterschiede kommen: ungleiche Erwärmung</h2>
        <p>
          Erwärme eine Luftsäule, und sie dehnt sich nach oben aus. Der Druck am Boden ändert sich zunächst
          nicht (es liegt noch dieselbe Luftmasse darüber), aber weiter oben liegt jetzt über einer
          gegebenen Höhe mehr Luft als über der kühleren Säule nebenan. In der Höhe beginnt Luft von der
          warmen zur kühlen Säule zu strömen. Das nimmt der warmen Säule Masse weg, also fällt ihr
          Bodendruck, während die kühle Säule Masse gewinnt und ihr Bodendruck steigt. Nun strömt die
          Bodenluft von kühl nach warm, steigt über dem warmen Boden auf, und der Kreislauf ist
          geschlossen: eine <strong>thermische Zirkulation</strong>.
        </p>
        <ul>
          <li>Warmer Boden: aufsteigende Luft, <strong>tiefer</strong> Bodendruck, unten einströmende Luft.</li>
          <li>Kühler Boden: absinkende Luft, <strong>hoher</strong> Bodendruck, unten ausströmende Luft.</li>
        </ul>

        <h2>Seewind und Landwind</h2>
        <p>
          Eine Küste an einem sonnigen Tag ist das Lehrbuchbeispiel. Am späten Vormittag ist das Land
          einige Grad wärmer als das Meer (Lektion 0.2), über dem Land bildet sich ein flaches Tief, und
          kühle Luft beginnt vom Meer hereinzuströmen: der <strong>Seewind</strong>. Er erreicht am
          Nachmittag typisch 10–20 km/h, kann 20–50 km landeinwärts vordringen, und seine Vorderkante, die
          Seewindfront, kann feuchte Luft so weit anheben, dass eine Schauerlinie entsteht. Strandbesucher
          kennen den Temperatursturz, wenn er ankommt.
        </p>
        <p>
          Nach Sonnenuntergang kühlt das Land schnell aus, während sich das Meer kaum ändert. In den frühen
          Morgenstunden ist das Land die kühlere Seite, und ein schwächerer <strong>Landwind</strong> weht
          aufs Meer hinaus. Gebirge durchlaufen denselben Kreislauf: Tagsüber strömt Luft Täler und Hänge
          hinauf (Talwind), nachts fließt kalte Luft hinab (Bergwind) und sammelt sich in Senken, wo sich
          zuerst Frost und Nebel bilden.
        </p>
        <div className="callout note">
          <span className="co-title">Winde heißen nach ihrer Herkunft</span>
          <p>
            Ein &bdquo;Westwind&ldquo; weht <em>aus</em> Westen; ein Seewind kommt vom Meer. Eine Windfahne
            zeigt in den Wind. Geschwindigkeiten werden in m/s oder km/h angegeben (1 m/s = 3,6 km/h);
            Seeleute und Piloten rechnen in Knoten (1 kn = 1,852 km/h). Die alte Beaufort-Skala reicht von
            0 (Windstille) über 6 (starker Wind, etwa 40–50 km/h, starke Äste in Bewegung) bis 12 (Orkan, ab
            118 km/h).
          </p>
        </div>

        <h2>Reibung am Boden</h2>
        <p>
          Im untersten Kilometer etwa reibt sich der Wind an Bäumen, Gebäuden und Wellen. Die Reibung
          bremst ihn; darum ist der Wind auf einem Hügel oder an einem hohen Mast stärker als in einer
          Straße, und darum flaut er nachts meist ab, wenn keine Thermik die bodennahe Luft mehr
          durchmischt. Standardmessungen erfolgen 10 m über freiem Gelände, damit Stationen vergleichbar
          sind.
        </p>
      </>
    ),
    lab: {
      title: "Ein Tag an der Küste",
      intro: (
        <>
          <p>
            Ein Schnitt durch eine Küste: links das Meer, rechts das Land. Lass den Tag laufen (oder zieh den
            Zeitregler) und beobachte, wie die Temperatur des Landes schwankt, während das Meer fast gleich
            bleibt. Der folgende Druckunterschied treibt die Zirkulation an, zu sehen an den wandernden
            Teilchen und dem Windpfeil am Strand. Das Modell behält nur das Wesentliche: eine Landoberfläche,
            die sich erwärmt und abkühlt, ein Meer, das sich kaum ändert, und eine Brise, die dem
            Temperaturunterschied mit etwa einer Stunde Verzögerung folgt.
          </p>
          <ul>
            <li>Wann setzt der Seewind ein, und wann ist er am stärksten?</li>
            <li>Wann dreht die Brise zum Landwind? Warum ist die Nachtbrise schwächer?</li>
            <li>Wechsle zu einem bedeckten Tag. Was passiert mit der Brise, und warum?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wo ist der Wind auf einer Wetterkarte am stärksten?",
        choices: [
          "Wo die Isobaren am dichtesten liegen",
          "Wo die Isobaren am weitesten auseinanderliegen",
          "Im Zentrum eines Hochs",
          "Wo immer der Druck am tiefsten ist",
        ],
        answer: 0,
        explain:
          "Dicht gedrängte Isobaren bedeuten, dass sich der Druck auf kurzer Strecke stark ändert, also ist die Druckgradientkraft — und der Wind — stark.",
      },
      {
        q: "An einem sonnigen Nachmittag an der Küste: In welche Richtung weht die Brise, und warum?",
        choices: [
          "Vom Meer aufs Land, weil das wärmere Land tieferen Bodendruck hat",
          "Vom Land aufs Meer, weil das Land höher liegt",
          "Entlang der Küste, wegen der Gezeiten",
          "Bei sonnigem Wetter gibt es keine Brise",
        ],
        answer: 0,
        explain:
          "Das Land erwärmt sich schneller als das Meer, darüber steigt Luft auf, der Bodendruck sinkt, und kühlere Meeresluft strömt nach: der Seewind.",
      },
      {
        q: "Ein „Südwestwind“…",
        choices: [
          "weht nach Südwesten",
          "weht aus Nordosten",
          "weht aus Südwesten",
          "dreht im Lauf des Tages von Süd auf West",
        ],
        answer: 2,
        explain:
          "Winde werden nach der Richtung benannt, aus der sie kommen. Ein Südwestwind kommt aus Südwesten und zieht nach Nordosten.",
      },
      {
        q: "Warum ist der nächtliche Landwind meist schwächer als der Seewind am Tag?",
        choices: [
          "Der Mond zieht gegen ihn",
          "Das Meer ist nachts wärmer als tagsüber",
          "Windmesser funktionieren nachts nicht",
          "Nachts ist der Temperaturunterschied zwischen Land und Meer kleiner, und die abgekühlte bodennahe Luft ist stabil und wenig durchmischt",
        ],
        answer: 3,
        explain:
          "Das Land kühlt nachts ab, aber meist nicht so weit unter die Meerestemperatur, wie es sich tagsüber darüber erwärmt hat, und die stabile Nachtluft am Boden widersetzt sich der Bewegung.",
      },
      {
        q: "Ein Wind von 10 m/s sind wie viele km/h?",
        choices: ["10 km/h", "100 km/h", "18,5 km/h", "36 km/h"],
        answer: 3,
        explain: "1 m/s = 3,6 km/h, also 10 m/s = 36 km/h — frische Brise, Beaufort 5.",
      },
    ],
  },

  /* ================================================================ */
  coriolis: {
    Theory: () => (
      <>
        <h2>Ein Ball auf dem Karussell</h2>
        <p>
          Setz dich auf ein drehendes Karussell und roll einem Freund gegenüber einen Ball zu. Von einem
          Baum neben dem Spielplatz aus gesehen rollt der Ball schnurgerade. Aber während er rollt, wurde
          dein Freund weitergedreht, und von euren Plätzen aus gesehen biegt der Ball ab. Nichts hat ihn
          seitwärts geschoben; ihr schaut aus einem Bezugssystem, das sich dreht. Die Erde ist so ein
          System, und jede Wetterkarte ist darauf gezeichnet.
        </p>
        <p>
          Für alles, was sich über die drehende Erde bewegt, folgt die scheinbare Ablenkung, der
          <strong> Coriolis-Effekt</strong>, einer einfachen Regel:
        </p>
        <ul>
          <li>Auf der <strong>Nordhalbkugel</strong> wird bewegte Luft nach <strong>rechts</strong> von ihrer Bewegungsrichtung abgelenkt.</li>
          <li>Auf der <strong>Südhalbkugel</strong> wird sie nach <strong>links</strong> abgelenkt.</li>
          <li>Am <strong>Äquator</strong> verschwindet die waagerechte Ablenkung.</li>
        </ul>
        <p>
          Sie wirkt auf Bewegung in jeder Richtung, nicht nur nach Nord oder Süd, und sie ändert nicht das
          Tempo, nur die Richtung.
        </p>

        <h2>Wie stark?</h2>
        <p>
          Entscheidend ist, wie stark sich dein Stück Boden um die örtliche Senkrechte dreht. Am Nordpol
          dreht sich der Boden einmal am Tag um dich, wie das Karussell; am Äquator dreht er sich überhaupt
          nicht um die Senkrechte, er überschlägt sich nur. Dazwischen skaliert die Rate mit dem Sinus der
          Breite. Die Coriolis-Beschleunigung ist
        </p>
        <div className="formula">
          a = f · v,  f = 2Ω sin φ
          <span className="note">Ω = 7,29 × 10⁻⁵ pro Sekunde ist die Drehrate der Erde; auf 50° Breite ist f ≈ 1,1 × 10⁻⁴ pro Sekunde</span>
        </div>
        <p>
          Für einen Wind von 10 m/s auf 50° sind das nur etwa 0,001 m/s² — viel zu wenig, um es in
          Sekunden zu bemerken, aber über Stunden dreht es einen Wind komplett um. Sich selbst überlassen,
          würde bewegte Luft einmal alle 12 h ÷ sin φ einen Kreis drehen (in Deutschland etwa 16 Stunden).
          Darum zählt der Coriolis-Effekt für Wettersysteme von Hunderten Kilometern Größe, die Tage leben,
          und überhaupt nicht für eine ablaufende Badewanne, deren Strudel davon kommt, wie sie gefüllt
          wurde und wie das Becken geformt ist.
        </p>

        <h2>Winde, die entlang der Isobaren wehen</h2>
        <p>
          Stell dir Luft vor, die vom hohen zum tiefen Druck loszuströmen beginnt. Während sie schneller
          wird, lenkt der Coriolis-Effekt sie ab — im Norden nach rechts. Sie dreht weiter, bis sie parallel
          zu den Isobaren weht, wo sich der Schub des Druckgefälles und die Coriolis-Ablenkung genau die
          Waage halten. Diese ausgeglichene Strömung ist der <strong>geostrophische Wind</strong>, und
          oberhalb der Reibungsschicht liegt der echte Wind nah an ihm:
        </p>
        <div className="formula">
          v = (1 ÷ ρ f) × Δp ÷ Δn
          <span className="note">engere Isobaren, stärkerer Wind; dasselbe Gefälle gibt näher am Äquator, wo f klein ist, stärkeren Wind</span>
        </div>
        <p>
          Daraus folgt eine Regel, die der niederländische Meteorologe Buys Ballot 1857 fand, das
          <strong> barische Windgesetz</strong>: Auf der Nordhalbkugel gilt: <strong>Stell dich mit dem
          Rücken zum Wind, dann liegt das Tief links</strong>. Auf der Südhalbkugel liegt es rechts. In
          Bodennähe bremst die Reibung den Wind, also wird die Coriolis-Ablenkung schwächer, und das
          Druckgefälle gewinnt ein wenig: Der Bodenwind kreuzt die Isobaren schräg, etwa 20–30° über dem
          Meer und 30–45° über Land, zum Tief hin geneigt.
        </p>

        <h2>Warum Tiefs sich in die eine und Hochs in die andere Richtung drehen</h2>
        <p>
          Luft, die von allen Seiten auf ein Tief zuströmt, wird im Norden nach rechts von ihrem Weg
          abgelenkt. Das Ergebnis ist eine Spirale gegen den Uhrzeigersinn in das Tief hinein und eine
          Spirale im Uhrzeigersinn aus einem Hoch heraus. Auf der Südhalbkugel kehrt sich jeder Drehsinn um:
          Tiefs drehen im Uhrzeigersinn, Hochs gegen ihn.
        </p>
        <table>
          <thead>
            <tr>
              <th></th>
              <th>Nordhalbkugel</th>
              <th>Südhalbkugel</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Ablenkung bewegter Luft</td><td>nach rechts</td><td>nach links</td></tr>
            <tr><td>Tief (Zyklone)</td><td>gegen den Uhrzeigersinn, hineinspiralend</td><td>im Uhrzeigersinn, hineinspiralend</td></tr>
            <tr><td>Hoch (Antizyklone)</td><td>im Uhrzeigersinn, herausspiralend</td><td>gegen den Uhrzeigersinn, herausspiralend</td></tr>
            <tr><td>Rücken zum Wind, das Tief liegt…</td><td>links</td><td>rechts</td></tr>
          </tbody>
        </table>
        <p>
          Weil f am Äquator null ist, kann sich direkt dort kein großer Wirbelsturm bilden; tropische
          Wirbelstürme entstehen mindestens 5° davon entfernt (Lektion 4.3).
        </p>
      </>
    ),
    lab: {
      title: "Die Erde als Drehscheibe",
      intro: (
        <>
          <p>
            Ein Luftpaket wird über eine Scheibe geschickt, die sich so dreht, wie sich der Boden deiner
            Breite um die Senkrechte dreht (stark beschleunigt, damit ein ganzer Kreis in wenige Sekunden
            passt). Die linke Ansicht ist aus dem All, wo nichts das Paket ablenkt und es geradeaus fliegt.
            Die rechte Ansicht ist vom Boden aus, der sich mit der Scheibe dreht, und dort ist die Bahn
            gekrümmt. Wähle Breite, Halbkugel und Richtung und starte. Im Modus „zu einem Tief“ laufen acht
            Pakete von allen Seiten auf ein Tief in der Mitte zu.
          </p>
          <ul>
            <li>Starte auf 50° N nach Osten und dann nach Norden. In welche Richtung biegt jedes ab?</li>
            <li>Wechsle auf die Südhalbkugel. Was ändert sich, was bleibt gleich?</li>
            <li>Geh zum Äquator. Was passiert mit der Kurve?</li>
            <li>Schick auf jeder Halbkugel Luft zu einem Tief. In welche Richtung dreht sich das Tief?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Auf der Nordhalbkugel wird Luft, die nach Süden strömt, abgelenkt…",
        choices: ["nach rechts, also nach Westen", "nach links, also nach Osten", "nach oben", "gar nicht, nur Ost-West-Bewegung wird abgelenkt"],
        answer: 0,
        explain:
          "Im Norden wird jedes bewegte Paket nach rechts von seinem Weg abgelenkt. Für Luft, die nach Süden zieht, liegt rechts im Westen.",
      },
      {
        q: "Warum entscheidet der Coriolis-Effekt nicht, in welche Richtung deine Badewanne abläuft?",
        choices: [
          "Er wirkt nur auf der Südhalbkugel",
          "Wasser ist zu schwer",
          "Er ist über die Sekunden und Meter einer Badewanne viel zu schwach; der Strudel kommt von der Bewegung, die das Wasser schon hatte",
          "Badewannen sind aus Metall",
        ],
        answer: 2,
        explain:
          "Die Coriolis-Beschleunigung beträgt etwa ein Zehntausendstel von g. Sie zählt für Systeme von Hunderten Kilometern, die Tage leben, nicht für ein Becken, das in einer Minute leerläuft.",
      },
      {
        q: "Du stehst in Deutschland mit dem Rücken zum Wind. Wo liegt das Tiefdruckzentrum?",
        choices: ["Geradeaus", "Hinter dir", "Rechts von dir", "Links von dir"],
        answer: 3,
        explain:
          "Barisches Windgesetz: Auf der Nordhalbkugel liegt das Tief links, wenn du den Wind im Rücken hast. In Australien läge es rechts.",
      },
      {
        q: "In welche Richtung zirkuliert die Luft um ein Tief auf der Südhalbkugel?",
        choices: [
          "Im Uhrzeigersinn",
          "Gegen den Uhrzeigersinn, wie im Norden",
          "Gar nicht; sie strömt geradewegs hinein",
          "Das hängt von der Jahreszeit ab",
        ],
        answer: 0,
        explain:
          "Im Süden wird nach links abgelenkt, also dreht Luft, die in ein Tief spiralt, im Uhrzeigersinn — das Spiegelbild des Nordens.",
      },
      {
        q: "Warum weht der Bodenwind schräg über die Isobaren zum Tief hin, statt an ihnen entlang?",
        choices: [
          "Die Reibung bremst den Wind am Boden, schwächt die Coriolis-Ablenkung, und der Druckschub gewinnt ein wenig",
          "Der Coriolis-Effekt ist am Boden stärker",
          "Isobaren werden am Boden falsch gezeichnet",
          "Warme Luft am Boden steigt auf",
        ],
        answer: 0,
        explain:
          "Die Coriolis-Ablenkung wächst mit dem Tempo. Die Reibung bremst die Luft, das Gleichgewicht kippt zum Druckgefälle hin, und der Wind neigt sich zum tiefen Druck.",
      },
    ],
  },

  /* ================================================================ */
  "global-circulation": {
    Theory: () => (
      <>
        <h2>Ein Seewind von Planetengröße</h2>
        <p>
          Lektion 0.2 hat gezeigt, dass die Tropen einen Energieüberschuss haben und die Pole ein Defizit.
          Sich selbst überlassen, würde der Äquator immer heißer und die Pole immer kälter. Das passiert
          nicht, weil Atmosphäre und Ozeane Wärme polwärts tragen — rund 5 × 10¹⁵ Watt über die mittleren
          Breiten hinweg, mehrere hundert Mal der gesamte Energieverbrauch der Menschheit. 1735 schlug
          George Hadley den naheliegenden Mechanismus vor: eine riesige Seewind-Schleife pro Halbkugel,
          aufsteigend am heißen Äquator, in der Höhe polwärts strömend, an den kalten Polen absinkend und
          am Boden zurückkehrend.
        </p>
        <p>
          Auf einem Planeten, der sich nicht dreht, wäre das ungefähr richtig. Auf der Erde lenkt der
          Coriolis-Effekt die in der Höhe polwärts strömende Luft zu einem starken Westwind um, lange
          bevor sie in die Nähe des Pols kommt, und die einzelne Schleife zerfällt in drei Zellen pro
          Halbkugel.
        </p>

        <h2>Die drei Zellen</h2>
        <ul>
          <li>
            <strong>Hadley-Zelle</strong> (Äquator bis etwa 30°). Luft steigt nahe dem Äquator in
            turmhohen Gewittern auf, in der <strong>Innertropischen Konvergenzzone</strong> (ITCZ) — dem
            ruhigen, regnerischen Gürtel, den Seeleute Kalmen nannten. Sie strömt in 12–16 km Höhe polwärts,
            sinkt um 30° Nord und Süd ab und kehrt am Boden zum Äquator zurück.
          </li>
          <li>
            <strong>Ferrel-Zelle</strong> (etwa 30° bis 60°). Nicht direkt von Erwärmung angetrieben,
            sondern zwischen ihren Nachbarn mitgeschleppt. Ihre Bodenluft strömt polwärts.
          </li>
          <li>
            <strong>Polarzelle</strong> (etwa 60° bis zum Pol). Kalte, dichte Luft sinkt über dem Pol ab und
            breitet sich am Boden äquatorwärts aus; nahe 60° steigt sie wieder auf, wo sie auf mildere Luft
            trifft.
          </li>
        </ul>

        <h2>Die Windgürtel am Boden</h2>
        <p>
          Lenk jede Bodenströmung nach der Coriolis-Regel ab — im Norden nach rechts, im Süden nach links —,
          und die Windgürtel der Welt erscheinen:
        </p>
        <table>
          <thead>
            <tr>
              <th>Gürtel</th>
              <th>Nordhalbkugel</th>
              <th>Südhalbkugel</th>
              <th>Wetter</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Passate (0–30°)</td><td>aus Nordosten</td><td>aus Südosten</td><td>beständig, Schönwetter-Cumuli über den Ozeanen</td></tr>
            <tr><td>Westwinde (30–60°)</td><td>aus Südwest bis West</td><td>aus Nordwest bis West</td><td>wechselhaft: Tiefs und Fronten folgen aufeinander</td></tr>
            <tr><td>Polare Ostwinde (60–90°)</td><td>aus Nordosten</td><td>aus Südosten</td><td>kalt, trocken</td></tr>
          </tbody>
        </table>
        <p>
          Wo Luft absinkt, um 30°, erwärmt sie sich durch Kompression und trocknet aus: der Gürtel der
          <strong> subtropischen Hochs</strong>, in dem die meisten großen Wüsten der Welt liegen — die
          Sahara, die Arabische Wüste, die Kalahari, das australische Landesinnere. Wo Luft aufsteigt, in
          der ITCZ und entlang der <strong>Polarfront</strong> nahe 60°, wo Westwinde auf Polarluft treffen,
          gibt es Wolken und Regen. Deutschland liegt in den Westwinden, darum kommt sein Wetter meist von
          Westen und wechselt alle paar Tage. Im Südpolarmeer, wo fast kein Land sie bremst, wehen die
          Westwinde so heftig, dass Seeleute die Breiten die Brüllenden Vierziger und Wilden Fünfziger
          tauften.
        </p>

        <h2>Strahlströme</h2>
        <p>
          In der Höhe wird die polwärts strömende Luft der Hadley-Zelle nach Osten gelenkt und wird zum
          <strong> Subtropenjet</strong>, bei etwa 30° in 12–13 km Höhe. Ein zweiter, oft stärkerer Jet
          folgt dem scharfen Temperaturgegensatz der Polarfront: der <strong>Polarfrontjet</strong>, bei
          etwa 40–60° in 9–11 km Höhe. Strahlströme wehen häufig mit 150–250 km/h und steuern die Tiefs der
          mittleren Breiten (Lektion 3.2). Weil der Temperaturgegensatz zwischen Äquator und Pol im Winter am
          größten ist, sind die Jets dann am stärksten.
        </p>

        <h2>Ein Muster, das mit der Sonne wandert</h2>
        <p>
          Das ganze Muster folgt im Jahreslauf der Sonne. Die ITCZ schwingt im Juli nach Norden und im
          Januar nach Süden, über den Ozeanen nur um wenige Grad, über Land deutlich weiter. Ihre Ankunft
          bringt Westafrika die Regenzeit und, zusammen mit dem Land-Meer-Gegensatz, Südasien den
          <strong> Monsun</strong>, bei dem der Sommerwind umdreht, vom warmen Ozean her weht und in vier
          Monaten den Großteil des Jahresregens bringt. Die Zirkulation ist ein Mittelwert: An einem
          einzelnen Tag ist sie in Wirbel, Hochs und Tiefs zerlegt. Aber der Mittelwert bestimmt die Klimate
          der Welt (Einheit 6).
        </p>
      </>
    ),
    lab: {
      title: "Von Pol zu Pol",
      intro: (
        <>
          <p>
            Ein Schnitt durch die Troposphäre vom Südpol (links) zum Nordpol (rechts), mit überhöhter Höhe.
            Teilchen reiten auf den Zirkulationszellen; der Streifen darunter benennt die Windgürtel am Boden
            und markiert aufsteigende (regnerische) und absinkende (trockene) Zonen. Ändere, wie stark der
            Äquator gegenüber den Polen geheizt wird, wie schnell sich der Planet dreht, und die Jahreszeit.
            Zahl und Breite der Zellen folgen einer vereinfachten Form einer Skalierung aus Drehtankversuchen
            und Modellen: schnellere Drehung, schmalere Zellen. Es ist eine Skizze der mittleren Strömung,
            kein Wettermodell.
          </p>
          <ul>
            <li>Finde mit den Erdeinstellungen die Passate, die Westwinde und die Wüsten.</li>
            <li>Bremse die Drehung ganz herunter. Was passiert mit den Zellen?</li>
            <li>Lass den Planeten doppelt so schnell drehen. Wie viele Zellen sind es jetzt?</li>
            <li>Geh in den Juli. Wohin wandert der Regengürtel der ITCZ?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum liegen viele der großen Wüsten der Welt nahe 30° Nord und Süd?",
        choices: [
          "Sie sind der Sonne am nächsten",
          "Dort sinkt Luft in den subtropischen Hochs ab, erwärmt sich dabei und trocknet aus",
          "Die Passate wehen den Sand dorthin",
          "Meeresströmungen tragen Wärme dorthin",
        ],
        answer: 1,
        explain:
          "Der absteigende Ast der Hadley-Zelle wird verdichtet und erwärmt, was Wolken auflöst. Hoher Druck und trockene, absinkende Luft machen Wüsten.",
      },
      {
        q: "Die Bodenluft der Hadley-Zelle strömt zum Äquator. Auf der Südhalbkugel ergibt das Passate aus…",
        choices: ["Nordosten", "Nordwesten", "Südwesten", "Südosten"],
        answer: 3,
        explain:
          "Luft, die im Süden nach Norden (zum Äquator) zieht, wird nach links abgelenkt, also nach Westen. Sie weht aus Südosten nach Nordwesten.",
      },
      {
        q: "Warum kommt das Wetter in Deutschland meist von Westen?",
        choices: [
          "Deutschland liegt im Gürtel der Westwinde zwischen etwa 30° und 60°",
          "Die Alpen halten Winde aus Süden ab",
          "Die Erde dreht sich nach Westen",
          "Weil der Atlantik wärmer ist als das Land",
        ],
        answer: 0,
        explain:
          "In der Ferrel-Zelle strömt die Bodenluft polwärts, und der Coriolis-Effekt lenkt sie zu einem Westwind um. Tiefs und Fronten reiten auf dieser Strömung vom Atlantik heran.",
      },
      {
        q: "Was ist die Innertropische Konvergenzzone?",
        choices: [
          "Der Gürtel absinkender Luft nahe 30°",
          "Die Grenze zwischen Polarzelle und Ferrel-Zelle",
          "Der Gürtel nahe dem Äquator, wo die Passate zusammentreffen und Luft in Gewittern aufsteigt",
          "Eine Zone starker Winde an der Tropopause",
        ],
        answer: 2,
        explain:
          "Die Passate beider Halbkugeln strömen nahe dem Äquator zusammen und zwingen Luft in mächtige Cumulonimben. Es ist regnerisch und am Boden oft windstill — die Kalmen.",
      },
      {
        q: "Warum sind die Strahlströme im Winter am stärksten?",
        choices: [
          "Die Sonne ist weiter entfernt",
          "Der Temperaturgegensatz zwischen Tropen und Pol ist im Winter am größten",
          "Über Schnee gibt es weniger Reibung",
          "Der Coriolis-Effekt ist im Winter stärker",
        ],
        answer: 1,
        explain:
          "Strahlströme liegen über scharfen waagerechten Temperaturgegensätzen. Im Winter sind die Polargebiete viel kälter, während sich die Tropen kaum ändern, also erreichen Gegensatz — und Jet — ihren Höhepunkt.",
      },
    ],
  },
};

import type { LessonContentDe } from "../localize";

export const unit6De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  exoplanets: {
    Theory: () => (
      <>
        <h2>Eine volle Galaxis</h2>
        <p>
          1995 fanden Michel Mayor und Didier Queloz den ersten Planeten um einen sonnenähnlichen
          Stern, 51 Pegasi b: einen Gasriesen, der seinen Stern alle 4,2 Tage umrundet, weit näher
          als Merkur der Sonne. Dafür erhielten sie 2019 den Nobelpreis für Physik. Heute sind mehr
          als 5.000 <strong>Exoplaneten</strong> bestätigt, und die Statistik der Durchmusterungen
          legt nahe, dass die meisten Sterne Planeten haben. Fotografiert wurden fast keine davon. Die
          meisten wurden mit zwei indirekten Methoden gefunden.
        </p>

        <h2>Die Transitmethode: ein winziger Schatten</h2>
        <p>
          Liegt die Bahn eines Planeten zufällig genau in unserer Blickrichtung, zieht der Planet bei
          jedem Umlauf vor seinem Stern vorbei und verdeckt ein wenig von dessen Licht. Der verdeckte
          Anteil ist die Scheibenfläche des Planeten geteilt durch die des Sterns:
        </p>
        <div className="formula">
          Tiefe = (R<sub>Planet</sub> ÷ R<sub>Stern</sub>)²
          <span className="note">Jupiter vor der Sonne: 1 %; die Erde vor der Sonne: 0,0084 %, also 84 Millionstel (ppm)</span>
        </div>
        <p>
          Miss die Delle, und du hast die <strong>Größe</strong> des Planeten; miss die Abstände der
          Dellen, und du hast seine <strong>Umlaufzeit</strong> und über Keplers drittes Gesetz seinen
          Abstand vom Stern. Das Weltraumteleskop Kepler (2009–2018) starrte auf 150.000 Sterne und
          fand auf diese Weise Tausende Planeten; sein Nachfolger TESS durchmustert fast den ganzen
          Himmel. Nur ein kleiner Teil der Bahnen liegt günstig genug für einen Transit, also steht
          jeder Transitplanet für viele weitere, die keinen zeigen. Kleine Sterne machen die Methode
          leichter: Ein erdgroßer Planet verdeckt bei einem Stern mit einem Fünftel des Sonnenradius
          25-mal mehr.
        </p>

        <h2>Die Radialgeschwindigkeitsmethode: ein winziges Taumeln</h2>
        <p>
          Ein Planet umkreist keinen feststehenden Stern. Beide kreisen um ihren gemeinsamen
          Schwerpunkt, also beschreibt auch der Stern eine kleine Schleife. Von der Seite gesehen
          bewegt sich der Stern abwechselnd auf uns zu und von uns weg, und seine Spektrallinien
          verschieben sich durch den Doppler-Effekt hin und her.
        </p>
        <div className="formula">
          K ≈ 28,4 m/s × (M<sub>Planet</sub> ÷ M<sub>Jupiter</sub>) × (P ÷ 1 Jahr)<sup>−1/3</sup> × (M<sub>Stern</sub> ÷ M☉)<sup>−2/3</sup>
          <span className="note">Jupiter lässt die Sonne mit 12,5 m/s taumeln; die Erde nur mit 9 cm/s, langsamer als ein gemütlicher Spaziergang</span>
        </div>
        <p>
          Die Größe des Taumelns liefert die <strong>Masse</strong> des Planeten — genau genommen eine
          Mindestmasse, weil wir die Neigung der Bahn meist nicht kennen. Kombiniert man einen
          Transit (Radius) mit der Radialgeschwindigkeit (Masse), erhält man die{" "}
          <strong>Dichte</strong> des Planeten: Gestein, Wasserwelt oder aufgeblähter Gasriese.
        </p>

        <h2>Ihre Luft lesen</h2>
        <p>
          Während eines Transits wird ein dünner Ring der Planetenatmosphäre vom Stern
          durchleuchtet. Moleküle darin absorbieren bei ihren eigenen Wellenlängen, also ist der
          Transit in diesen Farben ein wenig tiefer. Das James-Webb-Weltraumteleskop hat auf diese
          Weise Wasser, Kohlendioxid und andere Moleküle in den Atmosphären mehrerer Exoplaneten
          nachgewiesen.
        </p>
        <div className="callout note">
          <span className="co-title">Seltsame Nachbarn</span>
          <p>
            Viele der gefundenen Planeten gleichen nichts in unserem Sonnensystem: &bdquo;heiße
            Jupiter&ldquo; mit Umlaufzeiten von wenigen Tagen, &bdquo;Supererden&ldquo; und
            &bdquo;Mini-Neptune&ldquo; zwischen Erde und Neptun — die häufigste bekannte Art von
            Planet, die es in unserem eigenen System aber nicht gibt.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Transit und Taumeln",
      intro: (
        <>
          <p>
            Ein Planet zieht vor der Scheibe seines Sterns vorbei. Oben links der Stern, wie wir ihn
            sehen, mit der Bahn des Planeten; oben rechts die Helligkeit des Sterns während des
            Transits, berechnet aus der genauen Überlappung der beiden Scheiben (der Stern ist ohne
            Randverdunkelung gezeichnet). Darunter die Radialgeschwindigkeit des Sterns über einen
            ganzen Umlauf. Stell Größe, Masse und Umlaufzeit des Planeten sowie die Art des Sterns ein
            und lies ab, was jede Methode misst.
          </p>
          <ul>
            <li>Gib einem sonnenähnlichen Stern einen jupitergroßen Planeten. Beträgt die Delle 1 %?</li>
            <li>Schrumpf den Planeten auf Erdgröße. Könntest du 84 ppm im Diagramm erkennen? Wechsle dann zum Roten Zwerg.</li>
            <li>Verschieb die Bahn mit dem Stoßparameter aus der Mitte. Was ändert sich an der Form der Delle?</li>
            <li>Finde die Masse, bei der der Stern mit 1 m/s taumelt, ein Taumeln, das die besten heutigen Spektrografen messen können.</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Ein Planet hat ein Zehntel des Radius seines Sterns. Welchen Anteil des Sternlichts verdeckt er beim Transit, in Prozent?",
        answer: 1,
        unit: "%",
        tolerancePct: 1,
        hint: "Tiefe = (R_Planet ÷ R_Stern)².",
        explain: "0,1² = 0,01 = 1 %. Das entspricht etwa Jupiter vor der Sonne.",
      },
      {
        prompt: "Ein Transit vor einem sonnenähnlichen Stern ist 0,25 % tief. Der Sonnenradius beträgt 109,1 Erdradien. Wie groß ist der Planet in Erdradien?",
        answer: 5.46,
        unit: "R⊕",
        tolerancePct: 2,
        hint: "R_Planet ÷ R_Stern = √0,0025. Dann mit 109,1 multiplizieren.",
        explain: "√0,0025 = 0,05, und 0,05 × 109,1 = 5,46 Erdradien — in der Größe zwischen Neptun und Saturn.",
      },
      {
        prompt: "Wie tief ist der Transit der Erde vor der Sonne, in Millionstel (ppm)? (Erdradius 6.371 km, Sonnenradius 695.700 km.)",
        answer: 84,
        unit: "ppm",
        tolerancePct: 2,
        hint: "Quadriere das Verhältnis der Radien und multipliziere mit einer Million.",
        explain: "6.371 ÷ 695.700 = 0,00916, zum Quadrat 8,39 × 10⁻⁵ = 84 ppm. Ein außerirdischer Astronom bräuchte ein sehr ruhiges Teleskop, um uns zu finden.",
      },
    ],
    quiz: [
      {
        q: "Was verrät die Tiefe eines Transits?",
        choices: [
          "Die Größe des Planeten im Verhältnis zu seinem Stern",
          "Die Masse des Planeten",
          "Die Temperatur des Planeten",
          "Das Alter des Planeten",
        ],
        answer: 0,
        explain: "Tiefe = (R_Planet ÷ R_Stern)², bei bekanntem Stern ergibt sie also den Radius des Planeten.",
      },
      {
        q: "Warum zeigen uns die meisten Planetensysteme nie einen Transit?",
        choices: [
          "Ihre Sterne sind zu lichtschwach",
          "Ihre Planeten sind zu klein",
          "Ihre Bahnen liegen von uns aus gesehen nicht genau auf der Kante",
          "Transits gibt es nur bei Roten Zwergen",
        ],
        answer: 2,
        explain: "Ein Transit verlangt, dass die Bahn fast genau in unserer Sichtlinie liegt. Die meisten Bahnen sind zu stark geneigt.",
      },
      {
        q: "Wie weist die Radialgeschwindigkeitsmethode einen Planeten nach?",
        choices: [
          "Indem sie den Planeten direkt fotografiert",
          "Indem sie Helligkeitsänderungen des Sterns misst",
          "Indem sie das eigene Licht des Planeten misst",
          "Indem sie die hin- und hergehende Dopplerverschiebung der Spektrallinien des Sterns misst",
        ],
        answer: 3,
        explain: "Stern und Planet kreisen um ihren gemeinsamen Schwerpunkt, also verschieben sich die Linien des Sterns periodisch. Die Größe der Verschiebung liefert die Masse des Planeten.",
      },
      {
        q: "Ein Planet wird mit beiden Methoden gefunden. Was lässt sich nun berechnen, was keine Methode allein liefert?",
        choices: [
          "Seine Entfernung von der Erde",
          "Seine Dichte und damit, ob er felsig oder gasförmig ist",
          "Sein Alter",
          "Die Zahl seiner Monde",
        ],
        answer: 1,
        explain: "Transits liefern den Radius, die Radialgeschwindigkeit die Masse. Zusammen ergeben sie die Dichte.",
      },
      {
        q: "Warum ist ein erdgroßer Planet per Transit um einen kleinen Roten Zwerg leichter zu finden als um die Sonne?",
        choices: [
          "Rote Zwerge sind heller",
          "Rote Zwerge sind näher an der Sonne",
          "Planeten um Rote Zwerge sind größer",
          "Der Planet verdeckt einen größeren Teil der Scheibe eines kleineren Sterns",
        ],
        answer: 3,
        explain: "Die Tiefe geht mit (R_Planet ÷ R_Stern)². Ein Stern mit einem Fünftel des Sonnenradius ergibt einen 25-mal tieferen Transit.",
      },
    ],
  },

  /* ================================================================ */
  "habitable-zones": {
    Theory: () => (
      <>
        <h2>Warum Wasser</h2>
        <p>
          Jedes Lebewesen auf der Erde braucht flüssiges Wasser: Es löst und transportiert die
          Chemikalien des Lebens und lässt sie aufeinandertreffen und reagieren. Wasser gehört
          außerdem zu den häufigsten Molekülen im Universum. Darum fragen Astronomen bei einem
          Exoplaneten zuerst, ob Wasser auf seiner Oberfläche flüssig sein könnte — zwischen 0 °C und
          100 °C (273–373 K) beim Luftdruck der Erde.
        </p>

        <h2>Die Temperatur eines Planeten</h2>
        <p>
          Ein Planet erwärmt sich, bis er so viel Energie abstrahlt, wie er von seinem Stern
          aufnimmt. Zwei Dinge bestimmen den aufgenommenen Teil: wie viel Sternlicht ankommt (es nimmt
          mit dem Quadrat des Abstands ab) und wie viel gleich wieder zurückgeworfen wird, die{" "}
          <strong>Albedo</strong> <em>A</em>. Das Ergebnis, noch ohne Treibhauseffekt, ist die{" "}
          <strong>Gleichgewichtstemperatur</strong>:
        </p>
        <div className="formula">
          T<sub>gl</sub> = 278,6 K × (1 − A)<sup>1/4</sup> × L<sup>1/4</sup> ÷ √d
          <span className="note">L in Sonnenleuchtkräften, d in AE; Erde (A = 0,30): 255 K, also −18 °C</span>
        </div>
        <p>
          Der tatsächliche Mittelwert der Erde liegt bei etwa 288 K (15 °C). Der Unterschied von 33 K
          ist der <strong>Treibhauseffekt</strong>: Wasserdampf und Kohlendioxid lassen Sonnenlicht
          herein, halten aber einen Teil der Infrarotstrahlung zurück, die der Boden abgibt. Die Venus
          zeigt das Extrem. Ihre dichte Kohlendioxid-Atmosphäre heizt die Oberfläche auf etwa 740 K
          (465 °C) auf, heißer als Merkur, obwohl ihre hellen Wolken drei Viertel des Sonnenlichts
          zurückwerfen.
        </p>

        <h2>Die habitable Zone</h2>
        <p>
          Die <strong>habitable Zone</strong> ist der Abstandsbereich um einen Stern, in dem ein
          Planet wie die Erde mit geeigneter Atmosphäre flüssiges Wasser auf seiner Oberfläche halten
          könnte. Für die Sonne reicht sie nach einer verbreiteten Abschätzung von etwa 0,95 bis 1,7
          AE; die Venus liegt noch vor ihrem inneren Rand, zu nah an der Sonne, der Mars nahe ihrem äußeren Rand. Weil der
          Strahlungsfluss mit 1/d² abnimmt, wächst die Zone mit der Quadratwurzel der Leuchtkraft des
          Sterns:
        </p>
        <div className="formula">
          d<sub>HZ</sub> ≈ (0,95 … 1,67) AE × √(L ÷ L☉)
          <span className="note">bei einem Stern mit vierfacher Sonnenleuchtkraft liegt die Zone doppelt so weit draußen</span>
        </div>
        <p>
          Um einen lichtschwachen Roten Zwerg liegt die Zone sehr nah: bei Proxima Centauri in etwa
          0,04 AE, wo sein Planet Proxima b alle 11 Tage kreist. So nahe Planeten sind
          wahrscheinlich <strong>gebunden rotierend</strong>, sie zeigen ihrem Stern immer dieselbe
          Seite, und Rote Zwerge neigen zu heftigen Strahlungsausbrüchen, die Atmosphären abtragen
          können.
        </p>

        <h2>Bewohnbar heißt nicht bewohnt</h2>
        <p>
          &bdquo;In der habitablen Zone&ldquo; heißt nur &bdquo;in einem Abstand, bei dem flüssiges
          Wasser möglich ist&ldquo;. Der Mond liegt in der habitablen Zone der Sonne und ist
          knochentrocken, weil er zu klein ist, um eine Atmosphäre zu halten. Ob ein Planet wirklich
          Wasser, ein stabiles Klima und ein schützendes Magnetfeld hat — und ob dort etwas lebt —,
          sind eigene Fragen. Der nächste Schritt ist die Suche nach Gasen wie Sauerstoff und Methan
          zusammen in der Atmosphäre eines Exoplaneten, die auf der Erde vom Leben aus dem
          Gleichgewicht gehalten werden.
        </p>
        <div className="callout note">
          <span className="co-title">Wasser außerhalb der Zone</span>
          <p>
            Der Jupitermond Europa und der Saturnmond Enceladus liegen weit außerhalb der habitablen
            Zone und verbergen doch beide Ozeane aus flüssigem Wasser unter ihrem Eis, warm gehalten
            durch Gezeitenkneten. Bewohnbare Orte könnten vielfältiger sein, als die Zone vermuten
            lässt.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der Goldlöckchen-Abstand",
      intro: (
        <>
          <p>
            Ein Stern mit seiner habitablen Zone von oben, dazu ein Planet, den du platzierst. Wähle
            den Stern, den Abstand und die Albedo des Planeten und füge Treibhauserwärmung hinzu. Das
            Labor berechnet die Gleichgewichtstemperatur aus der Energiebilanz der Lektion, addiert
            die Treibhauserwärmung als einfachen Aufschlag und zeigt, ob Wasser an der Oberfläche Eis,
            flüssig oder Dampf wäre (beim Luftdruck der Erde). Echte Klimata sind komplizierter; dies
            ist die erste Abschätzung, die Astronomen machen.
          </p>
          <ul>
            <li>Lade die Erde. Nimm die Treibhauserwärmung weg: Würden die Ozeane gefrieren?</li>
            <li>Lade den Mars. Wie viel Treibhauserwärmung bräuchte er, um 273 K zu erreichen?</li>
            <li>Wechsle zum Roten Zwerg und finde heraus, wo seine habitable Zone liegt.</li>
            <li>Behalte den Abstand der Erde, aber erhöhe die Albedo auf 0,6. Was passiert, und warum?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was legt die habitable Zone eines Sterns fest?",
        choices: [
          "Den Bereich, in dem ein Planet wie die Erde flüssiges Wasser an seiner Oberfläche halten könnte",
          "Den Bereich, in dem Leben gefunden wurde",
          "Den Bereich, in dem Planeten entstehen können",
          "Den Bereich, in dem ein Planetenjahr etwa 365 Tage dauert",
        ],
        answer: 0,
        explain: "Es geht um die Temperatur: den Abstandsbereich, in dem Oberflächenwasser bei geeigneter Atmosphäre flüssig bleiben könnte.",
      },
      {
        q: "Die Gleichgewichtstemperatur der Erde beträgt etwa 255 K, ihre mittlere Oberflächentemperatur aber etwa 288 K. Warum?",
        choices: [
          "Der Erdkern heizt die Oberfläche",
          "Die Erde ist der Sonne näher als berechnet",
          "Der Treibhauseffekt von Wasserdampf und Kohlendioxid",
          "Der Mond wirft zusätzliches Licht auf die Erde",
        ],
        answer: 2,
        explain: "Treibhausgase lassen Sonnenlicht herein, halten aber einen Teil der abgehenden Infrarotstrahlung zurück und erwärmen die Oberfläche um etwa 33 K.",
      },
      {
        q: "Ein Stern ist 9-mal so leuchtkräftig wie die Sonne. Wo liegt seine habitable Zone im Vergleich zu der der Sonne?",
        choices: [
          "Im selben Abstand",
          "Etwa 3-mal weiter draußen",
          "Etwa 9-mal weiter draußen",
          "Etwa 81-mal weiter draußen",
        ],
        answer: 1,
        explain: "Die Zone wächst mit √L, und √9 = 3.",
      },
      {
        q: "Der Mond kreist in der habitablen Zone der Sonne. Warum hat er kein flüssiges Wasser?",
        choices: [
          "Er ist der Sonne zu nah",
          "Er besteht aus Eis",
          "Er ist zu kalt, weil er kein Sonnenlicht bekommt",
          "Er ist zu klein, um eine Atmosphäre zu halten, also kann Wasser nicht flüssig bleiben",
        ],
        answer: 3,
        explain: "Die Zone macht flüssiges Wasser nur möglich. Ohne Atmosphäre verdampft oder gefriert Wasser an der Oberfläche.",
      },
      {
        q: "Warum sind Planeten in den habitablen Zonen Roter Zwerge schwierigere Lebensorte?",
        choices: [
          "Die Zone liegt so nah, dass die Planeten wahrscheinlich gebunden rotieren und starken Strahlungsausbrüchen ausgesetzt sind",
          "Rote Zwerge sind zu heiß",
          "Rote Zwerge sterben innerhalb einer Million Jahre",
          "Rote Zwerge haben keine Planeten",
        ],
        answer: 0,
        explain: "Ihre Zonen liegen wenige Hundertstel AE draußen. Planeten dort zeigen ihrem Stern meist immer dieselbe Seite und müssen häufige Ausbrüche überstehen.",
      },
    ],
  },

  /* ================================================================ */
  "measure-the-sky": {
    Theory: () => (
      <>
        <div className="callout warn">
          <span className="co-title">Sicherheit bei der Sonne</span>
          <p>
            Schau niemals in die Sonne, weder direkt noch durch eine Linse, ein Fernglas, ein
            Teleskop, eine Kamera oder ein Handy. Die Lochkamera in diesem Projekt ist sicher, weil du
            nur auf das Bild auf dem Schirm schaust, mit dem Rücken zur Sonne.
          </p>
        </div>

        <h2>Teil 1: der Sterntag</h2>
        <p>
          Ein Sonnentag, von Mittag zu Mittag, dauert 24 Stunden. Doch während dieses Tages legt die
          Erde auch etwa 1/365 ihrer Bahn zurück, also muss sie sich etwas mehr als einmal drehen, um
          die Sonne wieder an dieselbe Stelle zu bringen. Gegen die fernen Sterne gemessen dauert eine
          Erddrehung weniger: der <strong>Sterntag</strong>.
        </p>
        <div className="formula">
          Sterntag = 23 h 56 min 4 s
          <span className="note">darum geht jeder Stern jede Nacht 3 min 56 s früher auf, kulminiert und geht unter</span>
        </div>
        <p>
          Das kannst du mit nichts als einer Uhr messen. Wähle eine feste Sichtlinie: Stell dich auf
          eine markierte Stelle und beobachte, wie ein heller Stern sich der Kante eines Schornsteins,
          eines Dachs oder eines hohen Masts nähert. Notiere sekundengenau, wann der Stern hinter der
          Kante verschwindet. Wiederhole das in den folgenden klaren Nächten von genau derselben
          Stelle aus. Der Stern verschwindet jede Nacht etwa 3 Minuten 56 Sekunden früher; nach einer
          Woche 27,5 Minuten früher. Teil die gesamte Verschiebung durch die Zahl der Nächte und zieh
          sie von 24 Stunden ab.
        </p>
        <p>
          Wähle einen Stern östlich oder westlich des Meridians, der sich sichtbar seitwärts bewegt,
          und halte dein Auge jede Nacht an genau derselben Stelle — eine Markierung am Boden oder ein
          Pfosten zum Anlehnen des Kopfes hilft. Benutze eine Uhr, die nach einem amtlichen
          Zeitsignal gestellt ist.
        </p>

        <h2>Teil 2: die Größe der Sonne</h2>
        <p>
          Ein kleines Loch in einer Karte wirft ein Bild der Sonne auf einen Schirm dahinter, auf dem
          Kopf stehend, genau wie eine Kamera. Bild und echte Sonne erscheinen vom Loch aus unter
          demselben Winkel, also gilt nach dem Strahlensatz:
        </p>
        <div className="formula">
          D<sub>Sonne</sub> ÷ 1 AE = d<sub>Bild</sub> ÷ L
          <span className="note">L = Abstand Loch–Schirm; bei L = 2 m ist das Bild etwa 18,6 mm groß</span>
        </div>
        <p>
          Stich ein sauberes Loch von 1–2 mm in Alufolie, die über ein Fenster in einer Karte geklebt
          ist. Lass in einem abgedunkelten Raum oder einem langen Karton das Sonnenlicht durch das Loch
          auf weißes Papier fallen, so weit entfernt, wie es geht — je länger L, desto größer das Bild
          und desto kleiner dein relativer Fehler. Markiere die Ränder des runden Bildes, miss seinen
          Durchmesser und den Abstand L. Die Sonne erscheint unter etwa 0,53°, das Bild ist also etwa
          1/107 von L. Mit 1 AE = 149,6 Millionen km liefert deine Messung den Durchmesser der Sonne,
          der 1,39 Millionen km beträgt.
        </p>

        <h2>Vergleich mit dem anerkannten Wert</h2>
        <div className="formula">
          Fehler = (dein Wert − anerkannter Wert) ÷ anerkannter Wert × 100 %
          <span className="note">ein paar Prozent sind ein gutes Ergebnis mit selbst gebauten Werkzeugen</span>
        </div>
        <p>
          Überleg, woher dein Fehler kommt: Die Größe des Lochs verwischt den Bildrand, der genaue
          Moment des Verschwindens ist schwer zu beurteilen, deine Uhr kann vor- oder nachgehen. Die
          eigenen Fehler zu benennen gehört genauso zur Messung wie die Zahl selbst.
        </p>
      </>
    ),
    lab: {
      title: "Übungstisch",
      intro: (
        <>
          <p>
            Probe beide Messungen, bevor du sie wirklich durchführst. In der Sterntag-Stoppuhr
            wandert ein Stern auf die Kante eines Schornsteins zu; stell die Uhr auf die Sekunde, in
            der er die Kante berührt, notiere sie und mach dasselbe in späteren Nächten. In der
            Lochkamera stellst du den Abstand zwischen Loch und Schirm ein, liest den Bilddurchmesser
            am Lineal ab und gibst deine Ablesung ein: Das Labor macht daraus den Durchmesser der
            Sonne. Die Himmelsbewegung und die Winkelgröße der Sonne sind echt; die Szene ist eine
            Skizze.
          </p>
          <ul>
            <li>Miss den Stern in Nacht 1 und 2, dann in Nacht 7. Welchen Sterntag erhältst du?</li>
            <li>Stell den Schirm 1 m hinter das Loch und miss das Bild. Dann rück ihn auf 3 m.</li>
            <li>Lies das Bild bei jedem Abstand um 1 mm falsch ab. Wo wird der Fehler im Sonnendurchmesser kleiner?</li>
          </ul>
        </>
      ),
    },
    checklist: [
      { id: "sightline", text: "Wähle eine feste Sichtlinie: eine markierte Stelle zum Stehen und eine scharfe Kante (Schornstein, Dach, Mast), hinter der ein heller Stern vorbeizieht." },
      { id: "timing-1", text: "Miss in der ersten klaren Nacht mit einer gestellten Uhr sekundengenau, wann der gewählte Stern hinter der Kante verschwindet." },
      { id: "timing-2", text: "Wiederhole die Messung von genau derselben Stelle in mindestens zwei späteren Nächten, wenn möglich eine Woche später." },
      { id: "sidereal", text: "Rechne aus, um wie viel früher der Stern jede Nacht verschwindet, und berechne den Sterntag; vergleiche ihn mit 23 h 56 min 4 s." },
      { id: "pinhole", text: "Bau eine Lochkamera und erzeuge ein scharfes, rundes Sonnenbild auf weißem Papier — ohne je in die Sonne selbst zu schauen." },
      { id: "measure-image", text: "Miss den Bilddurchmesser und den Abstand zwischen Loch und Schirm; wiederhole das bei einem zweiten Abstand." },
      { id: "sun-diameter", text: "Berechne aus deinen Messungen und 1 AE = 149,6 Millionen km den Durchmesser der Sonne; vergleiche ihn mit 1,39 Millionen km." },
      { id: "errors", text: "Gib den prozentualen Fehler beider Ergebnisse an und nenne jeweils die größte Fehlerquelle." },
    ],
  },
};

import type { LessonContentDe } from "../localize";

export const unit3De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "the-solar-telescope": {
    Theory: () => (
      <>
        <h2>Du stehst unter der Westkuppel</h2>
        <p>
          Die „Hall of the Sky“ (Halle des Himmels) hat ein großes Sonnenteleskop, und das Gerät, das es speist, sitzt
          darüber in der westlichen Kuppel des Gebäudes: ein <strong>Zölostat</strong> (auch Coelostat geschrieben) mit drei Strahlen. Wie die drei Strahlen im echten Instrument genutzt werden, steht nicht in
          unseren Quellen; das Labor unten folgt einem Strahl, in einem eigenen Modell.
        </p>
        <div className="callout warn">
          <span className="co-title">Schau nie in die Sonne</span>
          <p>
            Schau nie direkt in die Sonne und nie durch ein Fernglas oder Fernrohr: Die Linse sammelt
            genug Licht, um die Netzhaut in einem Augenblick zu zerstören, ohne Schmerz.
            Sonnenteleskope arbeiten mit <strong>Projektion</strong>. Sie werfen ein Bild der Sonne
            auf eine Fläche, und die Menschen schauen auf die Fläche.
          </p>
        </div>

        <h2>Ein Spiegel, der der Sonne folgt</h2>
        <p>
          Ein Sonnenteleskop ist lang, und seine Instrumente sind schwer. Es ist einfacher, es fest
          stehen zu lassen und das Sonnenlicht mit Planspiegeln zu ihm zu bringen. Die Sonne wandert
          mit 15° pro Stunde über den Himmel (360° in 24 Stunden), der erste Spiegel muss sich also
          bewegen. In einem Zölostaten (von lateinisch <em>caelum</em>, Himmel, und griechisch
          <em> statos</em>, stehend) dreht sich dieser Spiegel um eine Achse parallel zur Erdachse und
          schickt das Licht zu einem zweiten, festen Spiegel, der es zum Teleskop weiterleitet.
        </p>
        <p>
          Die Sache hat einen Haken. Dreht sich ein Spiegel um einen Winkel, schwenkt der reflektierte
          Strahl um das <strong>Doppelte</strong>, weil sich Einfallswinkel und Ausfallswinkel beide
          ändern. Um eine Sonne auszugleichen, die 15° pro Stunde wandert, muss sich der Spiegel mit 7,5° pro Stunde drehen: eine Umdrehung in 48 Stunden.
        </p>
        <div className="formula">
          Strahl schwenkt um 2 × (Drehwinkel des Spiegels)
          <span className="note">der Antrieb läuft also halb so schnell wie der Himmel</span>
        </div>
        <p>
          Ein Zölostat hat noch einen Vorzug, der ihm den Namen gibt: Das Bild, das er liefert,
          dreht sich im Lauf des Tages nicht, anders als bei einem Heliostaten mit nur einem Spiegel.
          Der Himmel steht still.
        </p>

        <h2>Was das Gesicht der Sonne zeigt</h2>
        <p>
          Auf der projizierten Scheibe erscheint der Rand dunkler als die Mitte, und an den meisten
          Tagen gibt es <strong>Sonnenflecken</strong>: Gebiete, in denen starke Magnetfelder den
          Wärmestrom von unten aufhalten. Ihre dunklen Kerne haben rund 3.000 bis 4.500&nbsp;K, die Oberfläche ringsum etwa 5.800&nbsp;K; dunkel sehen sie nur im Kontrast aus. Ihre Zahl steigt und fällt in
          einem Zyklus von etwa elf Jahren.
        </p>
        <p>
          Flecken wandern von Tag zu Tag über die Scheibe, und so wurde die Drehung der Sonne
          entdeckt. Die Sonne ist eine Gaskugel und dreht sich nicht als Ganzes. Nahe ihrem Äquator
          dauert eine Umdrehung etwa 25 Tage, auf 60° Breite etwa 30 Tage: <strong> differenzielle Rotation</strong>. Von der bewegten Erde aus scheint die Umdrehung
          etwa zwei Tage länger zu dauern.
        </p>
      </>
    ),
    lab: {
      title: "Die Sonne auf dem Tisch halten",
      intro: (
        <>
          <p>
            Sonnenlicht trifft auf einen drehbaren Spiegel, läuft zu einem festen und hinunter auf
            einen Tisch, wo das Sonnenbild in einem markierten Kreis bleiben soll. Die Winkel sind achtfach vergrößert gezeichnet. Du kannst den Knopf am ersten Spiegel ziehen oder die
            Schaltflächen und Pfeiltasten benutzen.
          </p>
          <ul>
            <li>Schalte den Antrieb aus und lass zehn Minuten vergehen. Wie weit ist das Bild gewandert, in Sonnendurchmessern?</li>
            <li>Hol es von Hand zurück. Um wie viel hast du den Spiegel gedreht, und um wie viel war die Sonne gewandert?</li>
            <li>Probier nun den Antrieb mit 15° pro Stunde, dem Tempo des Himmels. Was geht schief?</li>
            <li>Welcher Antrieb hält das Bild eine ganze Stunde in der Mitte?</li>
          </ul>
        </>
      ),
    },
    extraLab: {
      title: "Die Drehung der Sonne mit der Uhr messen",
      intro: (
        <>
          <p>
            Eine projizierte Sonne mit drei Flecken auf verschiedenen Breiten. Die Flecken sind
            erfunden; die Drehgeschwindigkeit auf jeder Breite folgt der gemessenen Regel für die echte Sonne.
          </p>
          <ul>
            <li>Markiere einen Tag, geh fünf Tage weiter und lies ab, wie viel Grad pro Tag ein Fleck gewandert ist.</li>
            <li>Folge jedem der drei Flecken. Welcher ist am schnellsten?</li>
            <li>Wie viele Tage braucht der Fleck nahe dem Äquator für eine Umdrehung, von der Erde aus gesehen?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wie beobachtet man die Sonne mit einem Fernrohr sicher?",
        choices: [
          "Nur ganz kurz und mit einer dunklen Sonnenbrille hindurchschauen",
          "Nur bei tief stehender Sonne hindurchschauen",
          "Das Bild der Sonne auf eine Fläche projizieren lassen",
          "Mit einem geschlossenen Auge hindurchschauen",
        ],
        answer: 2,
        explain: "Schau nie durch ein Instrument in die Sonne. Die Projektion legt das Bild auf einen Schirm, und man schaut auf den Schirm.",
      },
      {
        q: "Wie schnell wandert die Sonne über den Himmel?",
        choices: ["1° pro Stunde", "15° pro Stunde", "7,5° pro Stunde", "360° pro Stunde"],
        answer: 1,
        explain: "360° in 24 Stunden sind 15° pro Stunde.",
      },
      {
        q: "Warum dreht sich der Spiegel des Zölostaten nur halb so schnell wie der Himmel?",
        choices: [
          "Weil sonst der Motor überhitzen würde",
          "Weil die Sonne langsamer wandert als die Sterne",
          "Weil der Spiegel genau doppelt so groß ist wie das Sonnenbild, das er erzeugt",
          "Weil ein reflektierter Strahl um das Doppelte des Drehwinkels schwenkt",
        ],
        answer: 3,
        explain: "Dreht man den Spiegel um 7,5°, schwenkt der Strahl um 15°, genau so weit, wie die Sonne in einer Stunde wandert.",
      },
      {
        q: "Warum sehen Sonnenflecken dunkel aus?",
        choices: [
          "Sie sind kühler als die Oberfläche ringsum",
          "Sie sind Löcher, durch die man den dunklen Kern der Sonne sieht",
          "Sie sind Rußwolken über der Oberfläche",
          "Sie sind Schatten von Planeten",
        ],
        answer: 0,
        explain: "Der Kern eines Flecks hat 3.000 bis 4.500\u00a0K, die Oberfläche ringsum etwa 5.800\u00a0K. Für sich allein würde er immer noch hell leuchten.",
      },
      {
        q: "Was bedeutet „differenzielle Rotation“ der Sonne?",
        choices: [
          "Die ganze Sonne dreht sich alle elf Jahre in die entgegengesetzte Richtung",
          "Der Äquator der Sonne dreht sich schneller als ihre höheren Breiten",
          "Die Sonne dreht sich im Sommer schneller als im Winter",
          "Der Kern der Sonne dreht sich gar nicht",
        ],
        answer: 1,
        explain: "Etwa 25 Tage pro Umdrehung am Äquator, etwa 30 Tage auf 60° Breite. Eine Gaskugel muss sich nicht als Ganzes drehen.",
      },
    ],
  },

  /* ================================================================ */
  "elements-and-spectra": {
    Theory: () => (
      <>
        <h2>Du stehst vor dem Periodensystem</h2>
        <p>
          Zu den Exponaten der „Hall of the Sky“ (Halle des Himmels) gehört ein Periodensystem der Elemente. In eine
          Sternwarte gehört es aus einem Grund, der die Menschen vor zweihundert Jahren verblüfft
          hätte: Wir können sagen, woraus die Sonne und die Sterne bestehen, ohne je dort gewesen zu
          sein.
        </p>

        <h2>Ein Regenbogen mit Lücken</h2>
        <p>
          Ein Prisma oder ein feines Gitter fächert Licht in seine Farben auf, in ein
          <strong> Spektrum</strong>. Jede Farbe ist eine Wellenlänge, von etwa 400 Nanometern
          (Violett) bis 700 Nanometern (Rot). Fächert man Sonnenlicht weit genug auf, zeigt sich der
          Regenbogen von Hunderten schmaler dunkler Linien durchzogen. Joseph Fraunhofer hat sie 1814
          vermessen, und sie tragen bis heute seinen Namen.
        </p>

        <h2>Jedes Element hat einen Fingerabdruck</h2>
        <p>
          In einem Atom können die Elektronen nur bestimmte Energien haben. Ein Atom nimmt Licht nur in Portionen auf oder gibt es in Portionen ab, die zu einer Stufe zwischen zwei dieser Energien passen,
          und jede solche Portion hat eine ganz bestimmte Wellenlänge. Die Stufen sind bei jedem
          Element anders. Also:
        </p>
        <ul>
          <li>Ein dünnes, heißes Gas leuchtet in wenigen scharfen Farben: helle <strong>Emissionslinien</strong>. Natrium leuchtet gelb bei 589&nbsp;nm, Wasserstoff rot bei 656&nbsp;nm.</li>
          <li>Dasselbe Gas vor einer heißeren Quelle weißen Lichts nimmt genau diese Farben heraus: dunkle <strong>Absorptionslinien</strong>.</li>
        </ul>
        <p>
          Ein Stern ist eine heiße, dichte Kugel, die in allen Farben leuchtet, eingehüllt in eine
          dünnere, kühlere äußere Schicht. Die Atome dieser Schicht nehmen ihre Wellenlängen aus dem
          Licht. Vergleicht man die dunklen Linien mit den hellen Linien von Gasen im Labor, lässt sich ablesen, welche Elemente dort vorkommen. 1868 fand man im Spektrum der Sonne eine gelbe
          Linie, die zu keinem bekannten Element passte. Das neue Element wurde nach der Sonne,
          <em> helios</em>, benannt: Helium. Auf der Erde fand man es erst 1895.
        </p>

        <h2>Woraus die Sterne bestehen</h2>
        <p>
          Der Masse nach besteht die Sonne zu etwa 73&nbsp;% aus Wasserstoff und zu 25&nbsp;% aus Helium; alles
          andere zusammen macht weniger als 2&nbsp;% aus. Wasserstoff und das meiste Helium stammen aus
          den ersten Minuten des Universums. Fast alle schwereren Elemente wurden später im Inneren
          von Sternen aufgebaut und verstreut, als diese Sterne starben: der Kohlenstoff, der
          Sauerstoff und das Eisen im Periodensystem, und in uns.
        </p>
        <div className="callout note">
          <span className="co-title">Eine starke Linie heißt nicht, dass viel vom Element da ist</span>
          <p>
            Wie dunkel eine Linie ist, hängt von der Temperatur des Sterns ebenso ab wie von der
            Menge des Elements. Calcium erzeugt zwei der stärksten Linien im Sonnenlicht, obwohl es
            dort selten ist. Um Mengen zu bestimmen, braucht man Physik; um herauszufinden, was vorhanden ist, genügt ein Vergleich von Mustern.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Wessen Linien sind das?",
      intro: (
        <>
          <p>
            Der obere Streifen ist das Spektrum eines erfundenen Sterns mit dunklen Linien. Der
            untere zeigt die hellen Linien eines Gases deiner Wahl bei ihren echten Wellenlängen.
            Jede Szene mischt den Stern anders; Wasserstoff ist immer dabei.
          </p>
          <ul>
            <li>Geh die sechs Gase durch. Bei welchen treffen alle Linien auf eine dunkle Linie im Stern?</li>
            <li>Stell deine Liste zusammen und prüfe sie.</li>
            <li>Eine oder zwei Linien können zufällig passen. Wie unterscheidest du das von einem echten Fund?</li>
            <li>Probier einen anderen Stern.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was ist eine Absorptionslinie?",
        choices: [
          "Eine dunkle Lücke im Spektrum, wo ein Gas eine Wellenlänge herausgenommen hat",
          "Ein heller Strich, den ein Meteor beim Durchqueren des Feldes auf einem Foto hinterlässt",
          "Der Rand der Sonnenscheibe",
          "Ein Kratzer im Prisma",
        ],
        answer: 0,
        explain: "Atome vor einer heißeren Quelle nehmen genau die Wellenlängen heraus, die sie auch aussenden könnten.",
      },
      {
        q: "Warum kann man an Spektrallinien ein Element erkennen?",
        choices: [
          "Weil jedes Element seine eigene Temperatur hat",
          "Weil schwerere Elemente breitere Regenbögen machen",
          "Weil alle Elemente dieselben Linien haben, nur in anderer Reihenfolge",
          "Weil jedes Element seinen eigenen Satz von Wellenlängen hat",
        ],
        answer: 3,
        explain: "Die Energiestufen der Elektronen sind von Element zu Element verschieden, und damit auch die Wellenlängen.",
      },
      {
        q: "Welches Element wurde auf der Sonne gefunden, bevor man es auf der Erde fand?",
        choices: ["Wasserstoff", "Eisen", "Helium", "Natrium"],
        answer: 2,
        explain: "Eine unbekannte gelbe Linie von 1868 wurde nach helios, der Sonne, benannt. Auf der Erde wurde Helium 1895 nachgewiesen.",
      },
      {
        q: "Woraus besteht die Sonne hauptsächlich?",
        choices: ["Aus Eisen und Nickel", "Aus Wasserstoff und Helium", "Aus Kohlenstoff und Sauerstoff", "Aus brennendem Kohlegas"],
        answer: 1,
        explain: "Der Masse nach etwa 73\u00a0% Wasserstoff und 25\u00a0% Helium.",
      },
      {
        q: "Ein Stern zeigt sehr starke Calciumlinien. Was folgt daraus?",
        choices: [
          "Der Stern besteht hauptsächlich aus Calcium",
          "Der Stern ist kälter als jeder andere Stern, der je vermessen wurde",
          "Calcium ist vorhanden; wie viel, hängt auch von der Temperatur ab",
          "Der Stern hat keinen Wasserstoff",
        ],
        answer: 2,
        explain: "Die Linienstärke hängt von der Temperatur ebenso ab wie von der Menge. Das Vorhandensein ist sicher; die Menge muss man berechnen.",
      },
    ],
  },

  /* ================================================================ */
  "the-hr-diagram": {
    Theory: () => (
      <>
        <h2>Du stehst vor dem Hertzsprung-Russell-Diagramm</h2>
        <p>
          Die „Hall of the Sky“ (Halle des Himmels) zeigt außerdem ein Hertzsprung-Russell-Diagramm, kurz HRD. Zwischen 1911 und 1913 veröffentlichten Ejnar Hertzsprung und Henry Norris Russell unabhängig voneinander dieselbe Art von Darstellung, und seither ist sie das meistbenutzte Bild der Sternforschung.
        </p>

        <h2>Zwei Zahlen je Stern</h2>
        <ul>
          <li>Die <strong>Oberflächentemperatur</strong>, abgelesen an Farbe und Spektrum. Kühle Sterne mit 3.000&nbsp;K leuchten orangerot, die Sonne mit 5.800&nbsp;K gelblich weiß, Sterne über 10.000&nbsp;K bläulich. Nach altem Brauch stehen die heißen Sterne <em>links</em>.</li>
          <li>Die <strong>Leuchtkraft</strong>: die Leistung, die der Stern wirklich abgibt, in Einheiten der Sonne (Sonne = 1). Man berechnet sie aus der Helligkeit, die wir sehen, und der Entfernung. Die Skala reicht von einem Zehntausendstel bis zu einer Million Sonnen und wird deshalb in Zehnerpotenzen gezeichnet.</li>
        </ul>

        <h2>Drei Gruppen</h2>
        <p>
          Etwa neun von zehn Sternen liegen auf einem Band von links oben (heiß und hell) nach rechts
          unten (kühl und schwach): der <strong>Hauptreihe</strong>. Diese Sterne verwandeln in ihrem
          Kern Wasserstoff in Helium, wie die Sonne. Rechts über dem Band stehen die
          <strong> Riesen</strong>: kühl, aber sehr leuchtkräftig. Links darunter stehen die
          <strong> Weißen Zwerge</strong>: heiß, aber schwach.
        </p>
        <p>
          Das Diagramm verrät auch Größen. Was eine Oberfläche pro Quadratmeter abstrahlt, steigt
          steil mit der Temperatur, mit ihrer vierten Potenz. Ein kühler Stern kann nur leuchtkräftig
          sein, wenn er eine riesige Oberfläche hat, und ein heißer nur schwach, wenn er winzig ist.
        </p>
        <div className="formula">
          L = R² × T⁴
          <span className="note">mit L, R und T in Einheiten der Sonne (T der Sonne: 5.800&nbsp;K). Ein Stern mit der Temperatur der Sonne und der 100-fachen Leuchtkraft hat den 10-fachen Radius.</span>
        </div>

        <h2>Die Masse entscheidet</h2>
        <p>
          Wo ein Stern auf der Hauptreihe steht, hängt von seiner Masse ab. Mehr Masse bedeutet mehr
          Druck und Hitze im Kern und ein viel schnelleres Brennen: Bei Sternen wie der Sonne steigt
          die Leuchtkraft ungefähr mit der vierten Potenz der Masse. Ein Stern von zwei Sonnenmassen
          leuchtet etwa 16-mal so hell, mit nur doppelt so viel Brennstoff, hält also nur etwa ein Achtel so lange durch. Die Sonne verbringt etwa zehn Milliarden Jahre auf der Hauptreihe; die
          massereichsten Sterne nur wenige Millionen.
        </p>
        <p>
          Geht der Wasserstoff im Kern zur Neige, verlässt ein Stern das Band und bläht sich zum
          Riesen auf. Sterne wie die Sonne stoßen dann ihre äußeren Schichten ab und enden als Weiße
          Zwerge. Sterne über etwa acht Sonnenmassen explodieren als Supernova und hinterlassen einen
          Neutronenstern oder ein Schwarzes Loch.
        </p>
      </>
    ),
    lab: {
      title: "Ein eigener Stern",
      intro: (
        <>
          <p>
            Das Diagramm zeigt ein Dutzend bekannter Sterne mit gerundeten Werten, die Hauptreihe als
            Band und gestrichelte Linien mit jeweils gleichem Radius. Dein Modellstern ist eingekreist; neben dem
            Diagramm ist er neben der Sonne gezeichnet. Der Weg nach der Hauptreihe ist eine Skizze,
            drei Stationen und keine Rechnung.
          </p>
          <ul>
            <li>Geh die Massen durch. Wie ändern sich Temperatur, Farbe und Leuchtkraft entlang des Bands?</li>
            <li>Vergleiche die Lebensdauern von 0,5, 1 und 10 Sonnenmassen.</li>
            <li>Schick einen Stern von einer Sonnenmasse durch seine Stadien. Wie ändert sich sein Radius?</li>
            <li>Welche Massen enden anders als die Sonne?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Welche zwei Größen sind im Hertzsprung-Russell-Diagramm gegeneinander aufgetragen?",
        choices: [
          "Entfernung und Alter",
          "Masse und Geschwindigkeit",
          "Größe und Zahl der Planeten",
          "Oberflächentemperatur und Leuchtkraft",
        ],
        answer: 3,
        explain: "Die Temperatur waagerecht, heiß links; die Leuchtkraft nach oben.",
      },
      {
        q: "Was haben die Sterne der Hauptreihe gemeinsam?",
        choices: [
          "Sie haben alle dieselbe Masse",
          "Sie verschmelzen in ihrem Kern Wasserstoff zu Helium",
          "Sie sind alle gleich alt",
          "Sie sind alle kühler und leuchtschwächer als die Sonne",
        ],
        answer: 1,
        explain: "Die Hauptreihe ist das lange, stabile Stadium der Wasserstofffusion. Die Sonne steht darauf.",
      },
      {
        q: "Ein Stern ist kühl (3.500\u00a0K) und doch 100.000-mal so leuchtkräftig wie die Sonne. Was muss er sein?",
        choices: ["Sehr groß", "Sehr klein", "Uns sehr nah", "Sehr jung"],
        answer: 0,
        explain: "Eine kühle Oberfläche strahlt pro Quadratmeter wenig ab, es muss also eine riesige Oberfläche sein: ein Überriese.",
      },
      {
        q: "Welcher Stern lebt am längsten auf der Hauptreihe?",
        choices: [
          "Einer mit 20 Sonnenmassen",
          "Einer mit 2 Sonnenmassen",
          "Einer mit 0,5 Sonnenmassen",
          "Alle leben gleich lang",
        ],
        answer: 2,
        explain: "Massearme Sterne haben weniger Brennstoff, verbrauchen ihn aber weit langsamer.",
      },
      {
        q: "Wo im Diagramm stehen die Weißen Zwerge?",
        choices: [
          "Rechts oben: kühl und hell",
          "Links unten: heiß und schwach",
          "Mitten auf der Hauptreihe",
          "Links oben: heiß und hell",
        ],
        answer: 1,
        explain: "Sie sind heiß, aber nur etwa so groß wie die Erde und strahlen deshalb wenig Licht ab.",
      },
    ],
    problems: [
      {
        prompt: "Auf der Hauptreihe wächst die Leuchtkraft ungefähr mit der vierten Potenz der Masse. Das Wievielfache der Sonnenleuchtkraft hat ein Stern von 2 Sonnenmassen?",
        answer: 16,
        unit: "Sonnen",
        hint: "2 × 2 × 2 × 2.",
        explain: "2⁴ = 16.",
      },
      {
        prompt: "Ein Riese hat die Oberflächentemperatur der Sonne und die 100-fache Leuchtkraft. Wie viele Sonnenradien hat er? (L = R² × T⁴)",
        answer: 10,
        unit: "Sonnenradien",
        hint: "Mit T = 1 lautet die Formel L = R².",
        explain: "R = √100 = 10.",
      },
      {
        prompt: "Die Lebensdauer eines Sterns ist ungefähr Brennstoff durch Verbrauch, also Masse ÷ Leuchtkraft. Die Sonne hält 10 Milliarden Jahre. Wie lange hält der Stern mit 2 Sonnenmassen und 16 Sonnenleuchtkräften?",
        answer: 1.25,
        unit: "Milliarden Jahre",
        hint: "10 Milliarden Jahre × 2 ÷ 16.",
        explain: "10 × 2 / 16 = 1,25 Milliarden Jahre.",
      },
    ],
  },

  /* ================================================================ */
  "sun-shadow-project": {
    Theory: () => (
      <>
        <h2>Du stehst wieder draußen, im Sonnenlicht</h2>
        <p>
          Alles in der „Hall of the Sky“ (Halle des Himmels) lässt sich mit dem ältesten Instrument der Astronomie
          nachprüfen: einem senkrechten Stab, dem <strong>Gnomon</strong>. Dieses Projekt braucht
          einen sonnigen Tag, etwa eine Stunde um die Mittagszeit und keine Ausrüstung außer einem
          Stab, einem ebenen Stück Boden, Kreide oder Steinchen und einem Maßband.
        </p>
        <div className="callout warn">
          <span className="co-title">Schau auf den Schatten, nie in die Sonne</span>
          <p>
            Die ganze Messung findet auf dem Boden statt. Zu keinem Zeitpunkt musst du in Richtung
            Sonne schauen, und du solltest es nie tun.
          </p>
        </div>

        <h2>Die Idee</h2>
        <p>
          Die Sonne steht am höchsten, wenn sie die Nord-Süd-Linie überquert, am
          <strong> wahren Mittag</strong>. In diesem Moment ist der Schatten am kürzesten. Der wahre Mittag fällt meist nicht auf 12:00 Uhr nach der Uhr: Er hängt davon ab, wo du in deiner
          Zeitzone bist, und von der Sommerzeit, und kann mehr als eine Stunde danebenliegen. Deshalb
          markierst du die Schattenspitze alle paar Minuten und nimmst den kürzesten Schatten.
        </p>
        <div className="formula">
          tan(Sonnenhöhe) = Länge des Stabs ÷ Länge des Schattens
        </div>
        <p>
          Aus der Lektion über die Jahreszeiten: Mittagshöhe = 90° − Breite + Deklination. Nach der
          Breite aufgelöst:
        </p>
        <div className="formula">
          Breite = 90° − Mittagshöhe + Deklination
          <span className="note">für die Sonne mittags im Süden. Das Labor nennt die Deklination der Sonne für dein Datum.</span>
        </div>

        <h2>Wie gut kann es werden?</h2>
        <p>
          Die Sonne ist eine Scheibe von einem halben Grad Breite, die Spitze eines Schattens ist
          also unscharf. Ein Stab, der um ein Grad schief steht, verschiebt das Ergebnis um etwa ein
          Grad. Mit Sorgfalt kommst du bis auf ein Grad an deine wahre Breite heran, das sind etwa
          111&nbsp;km auf dem Boden. Auch die Richtung des kürzesten Schattens ist eine Markierung wert:
          Sie zeigt genau nach Norden (auf der Nordhalbkugel außerhalb der Tropen), genauer als ein
          Kompass.
        </p>
        <p>
          Um 240 v.&nbsp;Chr. nutzte Eratosthenes dieselbe Messung an zwei Orten zugleich, um die Größe
          der Erde zu bestimmen. Ein Grad Unterschied in der Mittagshöhe zwischen zwei Orten heißt,
          dass sie in Nord-Süd-Richtung 111&nbsp;km auseinanderliegen.
        </p>
      </>
    ),
    lab: {
      title: "Der Schattenrechner",
      intro: (
        <>
          <p>
            Gib den Tag ein, die Länge deines Stabs und die Länge des kürzesten Schattens. Das Labor
            liefert die Sonnenhöhe und die Breite, die daraus folgt. Stell auch deine wahre Breite
            ein, dann zeigt das Diagramm die erwartete Mittagshöhe im Jahreslauf und deine Messung als
            Linie.
          </p>
          <ul>
            <li>Vor dem Messen: Welchen Schatten sollte ein 1-m-Stab heute an deinem Wohnort werfen?</li>
            <li>Nach dem Messen: Wie weit liegt deine gemessene Breite von der wahren entfernt?</li>
            <li>Ändere die Schattenlänge um einen Zentimeter. Wie stark bewegt sich das Ergebnis?</li>
          </ul>
        </>
      ),
    },
    checklist: [
      { id: "ssp-predict", text: "Mit dem Labor die Länge des Mittagsschattens meines Stabs für heute und meine Breite vorhergesagt und aufgeschrieben." },
      { id: "ssp-setup", text: "Einen geraden Stab senkrecht auf ebenem Boden aufgestellt (mit Lot oder Geodreieck geprüft) und seine Höhe gemessen." },
      { id: "ssp-mark", text: "Etwa eine Stunde um die Mittagszeit alle fünf bis zehn Minuten die Schattenspitze markiert, mit der Uhrzeit neben jeder Marke." },
      { id: "ssp-safe", text: "Während der ganzen Messung nur auf den Boden und nie in Richtung Sonne geschaut." },
      { id: "ssp-shortest", text: "Den kürzesten Schatten gefunden, seine Länge gemessen und die Uhrzeit des wahren Mittags notiert." },
      { id: "ssp-height", text: "Aus Stab und Schatten die Sonnenhöhe berechnet, mit dem Taschenrechner oder dem Labor." },
      { id: "ssp-latitude", text: "Mit der heutigen Deklination der Sonne meine Breite berechnet und mit dem Wert aus einer Karte verglichen." },
      { id: "ssp-north", text: "Die Richtung des kürzesten Schattens als meine Nord-Süd-Linie markiert und mit Kompass oder Karte verglichen." },
      { id: "ssp-error", text: "Die zwei größten Fehlerquellen meiner Messung benannt und geschätzt, wie viel Grad jede ausmachen könnte." },
      { id: "ssp-report", text: "Eine halbe Seite geschrieben: Vorhersage, Skizze mit Maßen, Ergebnis und warum der wahre Mittag nicht um 12:00 Uhr war." },
    ],
  },
};

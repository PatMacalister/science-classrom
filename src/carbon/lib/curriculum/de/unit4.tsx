import type { LessonContentDe } from "../localize";
import Mol, { MolRow } from "@/carbon/components/Mol";

export const unit4De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  chirality: {
    Theory: () => (
      <>
        <h2>Hände und Moleküle</h2>
        <p>
          Deine linke und deine rechte Hand sind aus denselben Teilen in derselben Reihenfolge
          gebaut: Daumen, Zeigefinger und so weiter. Sie sind Spiegelbilder voneinander. Und doch
          kannst du die eine nicht so auf die andere legen, dass alles übereinstimmt. Ein linker
          Handschuh passt nicht auf die rechte Hand. Gegenstände mit dieser Eigenschaft heißen{" "}
          <strong>chiral</strong>, nach dem griechischen Wort für Hand. Ein Ball oder ein
          schlichter Becher ist nicht chiral: Sein Spiegelbild ist wieder derselbe Gegenstand.
        </p>
        <p>Moleküle sind dreidimensionale Gegenstände, und auch sie können chiral sein.</p>

        <h2>Der Kohlenstoff mit vier verschiedenen Nachbarn</h2>
        <p>
          Ein Kohlenstoff mit vier Einfachbindungen sitzt in der Mitte eines Tetraeders. Sind alle
          vier Nachbarn verschieden, gibt es genau zwei Möglichkeiten, sie im Raum anzuordnen, und
          die beiden Anordnungen sind Spiegelbilder, die sich durch Drehen nicht zur Deckung bringen lassen. Ein
          solcher Kohlenstoff ist ein <strong>Stereozentrum</strong>. Sind zwei der vier Nachbarn
          gleich, ist dieser Kohlenstoff kein Stereozentrum: Der Tausch der zwei gleichen Nachbarn
          ändert nichts, sein Spiegelbild ist also mit dem Original identisch.
        </p>
        <MolRow>
          <Mol smiles="CC(O)CC" highlight={[1]} label="Butan-2-ol: Der zweite Kohlenstoff trägt H, OH, eine Methylgruppe und eine Ethylgruppe" caption="Butan-2-ol: H, OH, CH₃, C₂H₅ an einem Kohlenstoff: chiral" />
          <Mol smiles="CC(O)C" highlight={[1]} label="Propan-2-ol: Der mittlere Kohlenstoff trägt H, OH und zwei Methylgruppen" caption="Propan-2-ol: zwei CH₃-Gruppen am Kohlenstoff: nicht chiral" />
        </MolRow>
        <p>
          Die zwei spiegelbildlichen Formen heißen <strong>Enantiomere</strong>. Sie sind Isomere
          besonderer Art, <strong>Stereoisomere</strong>: Dieselben Atome sind in derselben
          Reihenfolge verknüpft, und nur die Anordnung im Raum ist verschieden. Um sie im Namen zu
          unterscheiden, verwendet man die Buchstaben (<em>R</em>) und (<em>S</em>), die nach
          Prioritätsregeln vergeben werden. Ein 1:1-Gemisch beider ist ein{" "}
          <strong>Racemat</strong>.
        </p>

        <h2>Was gleich ist, was verschieden</h2>
        <p>
          Enantiomere haben denselben Schmelzpunkt, denselben Siedepunkt, dieselbe Dichte und
          Löslichkeit. Mit gewöhnlichen Reagenzien reagieren sie gleich. Gegenüber allem, was nicht
          selbst chiral ist, sind sie nicht zu unterscheiden. Zwei Dinge halten sie auseinander:
        </p>
        <ul>
          <li>
            <strong>Polarisiertes Licht.</strong> Die Lösung des einen Enantiomers dreht die Ebene
            polarisierten Lichts nach rechts, die des anderen um denselben Winkel nach links. Daher
            stammt der alte Name „optische Isomere“.
          </li>
          <li>
            <strong>Andere chirale Dinge.</strong> Eine rechte Hand spürt den Unterschied zwischen
            einem rechten und einem linken Handschuh. Genauso wechselwirkt ein chirales Molekül
            verschieden mit den zwei Enantiomeren eines anderen chiralen Moleküls.
          </li>
        </ul>

        <h2>Das Leben ist einhändig</h2>
        <p>
          Deshalb ist das weit mehr als eine Kuriosität. Proteine sind aus Aminosäuren aufgebaut,
          und von den zwanzig Standardaminosäuren sind neunzehn chiral. Lebewesen verwenden nur eine
          der zwei Formen, die L-Form. Auch Zucker sind chiral, und Lebewesen verwenden die D-Form.
          Jedes Enzym und jeder Rezeptor in deinem Körper ist also selbst chiral, ein Handschuh für
          eine Hand, und kann linkshändige von rechtshändigen Molekülen unterscheiden.
        </p>
        <p>
          Deine Nase beweist es. Das Molekül Carvon gibt es in zwei Enantiomeren. Das eine riecht
          nach Krauseminze, das andere nach Kümmel. Dieselben Atome, dieselben Bindungen, derselbe
          Siedepunkt und zwei verschiedene Gerüche, weil die Geruchsrezeptoren in deiner Nase chiral
          sind.
        </p>
        <div className="callout warn">
          <span className="co-title">Thalidomid (Contergan)</span>
          <p>
            1957 kam in Westdeutschland ein Beruhigungsmittel mit dem Wirkstoff Thalidomid auf den
            Markt, das auch Schwangere gegen Übelkeit nahmen. Es verursachte schwere Fehlbildungen
            bei ungeborenen Kindern. Mehr als 10.000 Kinder waren betroffen, bevor das Mittel 1961
            vom Markt genommen wurde. Thalidomid ist chiral, und seine zwei Enantiomere wirken
            verschieden. Oft heißt es, eines allein wäre sicher gewesen. Das stimmt nicht: Im Körper
            wandelt sich jede Form binnen Stunden in die andere um. Die Katastrophe führte zu der
            strengen Arzneimittelprüfung, die heute vorgeschrieben ist, einschließlich getrennter
            Prüfung der Enantiomere.
          </p>
        </div>

        <h2>Ein wenig Geschichte</h2>
        <p>
          1848 bemerkte der junge Louis Pasteur, dass ein Salz der Weinsäure zwei Arten von
          Kristallen bildete, Spiegelbilder voneinander. Er sortierte sie von Hand unter der Lupe.
          Gelöst drehte die eine Art polarisiertes Licht nach rechts, die andere nach links. Pasteur
          schloss, dass die Moleküle selbst Spiegelbilder sein müssen. Warum, konnte niemand sagen
          bis 1874, als Jacobus van&nbsp;’t&nbsp;Hoff und Joseph Le&nbsp;Bel unabhängig voneinander
          vorschlugen, dass die vier Bindungen des Kohlenstoffs in die Ecken eines Tetraeders
          zeigen.
        </p>
        <div className="callout note">
          <span className="co-title">So findest du ein Stereozentrum</span>
          <p>
            Geh die Kohlenstoffe einzeln durch. Überspring jeden Kohlenstoff mit Doppelbindung und
            jedes CH₂ und CH₃: Sie haben zwei gleiche Nachbarn. Vergleiche bei jedem, der übrig
            bleibt, die vier Gruppen als Ganzes, nicht nur das erste Atom. Im Butan-2-ol beginnen
            CH₃ und CH₂CH₃ beide mit Kohlenstoff, sind aber verschiedene Gruppen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Der Spiegeltest",
      intro: (
        <>
          <p>
            Das Labor zeigt ein Molekül und sein Spiegelbild als drehbare Modelle. Versuch, das
            Spiegelbild so zu drehen, dass es genau wie das Original aussieht. Lass dann das Labor
            das eine über das andere legen und zählen, wie viele Atome auf ihrem Zwilling landen.
          </p>
          <ul>
            <li>Beginne mit Bromchlormethan. Lässt sich das Spiegelbild durch Drehen mit dem Original zur Deckung bringen? Wie viele verschiedene Nachbarn hat der Kohlenstoff?</li>
            <li>Jetzt Bromchlorfluormethan. Dreh es, wie du willst. Welche Atome wollen nicht auf ihrem Zwilling landen?</li>
            <li>Sag für Butan-2-ol und 2-Chlorpropan vorher, bevor du nachsiehst: chiral oder nicht? Welcher Kohlenstoff entscheidet?</li>
            <li>Alanin ist eine Aminosäure. Welcher seiner Kohlenstoffe ist das Stereozentrum, und was sind seine vier Nachbarn?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wann ist ein Kohlenstoffatom ein Stereozentrum?",
        choices: [
          "Wenn es zu einer Doppelbindung gehört",
          "Wenn es mindestens ein Sauerstoffatom trägt",
          "Wenn es vier verschiedene Nachbarn hat",
          "Wenn es am Ende einer Kette sitzt",
        ],
        answer: 2,
        explain: "Vier verschiedene Gruppen an einem tetraedrischen Kohlenstoff lassen sich auf zwei Arten anordnen, die Spiegelbilder sind und sich durch Drehen nicht zur Deckung bringen lassen.",
      },
      {
        q: "Was sind Enantiomere?",
        choices: [
          "Zwei Moleküle, die Spiegelbilder voneinander sind und sich nicht zur Deckung bringen lassen",
          "Zwei Moleküle mit derselben Formel, aber anderer Reihenfolge der Atome",
          "Zwei Moleküle, die sich um eine CH₂-Gruppe unterscheiden",
          "Zwei verschiedene Zeichnungen desselben Moleküls",
        ],
        answer: 0,
        explain: "Enantiomere haben dieselben Atome in derselben Reihenfolge verknüpft. Nur die Anordnung im Raum ist verschieden, wie bei linker und rechter Hand.",
      },
      {
        q: "In welcher Eigenschaft unterscheiden sich zwei Enantiomere?",
        choices: [
          "Im Siedepunkt",
          "In der molaren Masse",
          "In der Wasserlöslichkeit",
          "In der Richtung, in die sie polarisiertes Licht drehen",
        ],
        answer: 3,
        explain: "Alle gewöhnlichen physikalischen Eigenschaften sind gleich. Das eine Enantiomer dreht polarisiertes Licht nach rechts, das andere um denselben Winkel nach links.",
      },
      {
        q: "Die zwei Enantiomere des Carvons riechen verschieden: eines nach Krauseminze, eines nach Kümmel. Warum kann die Nase sie unterscheiden?",
        choices: [
          "Die beiden haben verschiedene Siedepunkte, und die Nase spürt, wie schnell ein Stoff verdunstet",
          "Die Geruchsrezeptoren sind selbst chiral und passen zu den zwei Formen verschieden gut",
          "Eines von ihnen enthält mehr Sauerstoff",
          "Die Nase misst polarisiertes Licht",
        ],
        answer: 1,
        explain: "Rezeptoren sind Proteine aus einhändigen Aminosäuren. Ein chiraler Rezeptor begegnet den zwei Enantiomeren wie eine Hand einem linken und einem rechten Handschuh.",
      },
      {
        q: "Welches dieser Moleküle ist chiral?",
        choices: [
          "Butan-2-ol, CH₃–CH(OH)–CH₂–CH₃",
          "Propan-2-ol, CH₃–CH(OH)–CH₃",
          "Ethanol, CH₃–CH₂–OH",
          "Propan, CH₃–CH₂–CH₃",
        ],
        answer: 0,
        explain: "Nur im Butan-2-ol trägt ein Kohlenstoff vier verschiedene Gruppen: H, OH, CH₃ und C₂H₅. Im Propan-2-ol sind zwei davon gleich.",
      },
    ],
  },

  /* ================================================================ */
  "finding-the-structure": {
    Theory: () => (
      <>
        <h2>Das Problem</h2>
        <p>
          Eine Chemikerin isoliert aus einer Pflanze eine farblose Flüssigkeit. Was ist das? Jede
          Struktur in diesem Kurs, jedes Sechseck und jede Zickzacklinie, steht für etwas, das noch
          niemand direkt angesehen hat. Strukturen sind Schlüsse aus Belegen. Heute stammen die
          meisten dieser Belege aus drei Arten von Messungen, und jede beantwortet eine andere
          Frage.
        </p>

        <h2>Frage 1: Woraus besteht es? Massenspektrometrie</h2>
        <p>
          In einem Massenspektrometer werden die Moleküle elektrisch geladen, beschleunigt und nach
          ihrer Masse sortiert. Das schwerste wichtige Signal gehört meist zum ganzen Molekül und
          liefert seine molare Masse. Genaue Geräte messen die Masse auf vier Nachkommastellen, und
          das genügt, um die Summenformel festzulegen. Das Molekül zerbricht im Gerät außerdem in
          Stücke, und die Massen der Bruchstücke geben Hinweise auf seine Teile.
        </p>
        <p>
          Schon die Formel allein sagt etwas. Aus Lektion&nbsp;1.2 weißt du, wie man Ringe plus
          Doppelbindungen zählt:
        </p>
        <div className="formula">
          DBÄ = (2 · C + 2 + N − H − X) / 2
          <span className="note">Ringe plus Doppelbindungen aus der Formel; X zählt Halogene; Sauerstoff kommt nicht vor</span>
        </div>
        <p>
          C₃H₆O hat (6 + 2 − 6) / 2 = 1. Das Molekül enthält eine Doppelbindung oder einen Ring. Das
          schließt jeden gesättigten Alkohol und Ether mit offener Kette aus.
        </p>

        <h2>Frage 2: Welche Gruppen? Infrarotspektroskopie</h2>
        <p>
          Bindungen sind nicht starr. Sie dehnen und biegen sich wie Federn, jede Art mit ihrer
          eigenen Frequenz. Infrarotes Licht genau dieser Frequenz wird absorbiert. Ein
          Infrarotspektrum zeigt, wie viel Licht bei jeder Frequenz durch die Probe kommt, angegeben
          als <strong>Wellenzahl</strong> in cm⁻¹. Jede Senke gehört zu einer Art von Bindung.
        </p>
        <div className="cb-scroll">
          <table className="cb-table">
            <thead>
              <tr><th>Bindung</th><th>Typischer Bereich in cm⁻¹</th><th>Aussehen</th></tr>
            </thead>
            <tbody>
              <tr><td>O–H eines Alkohols</td><td>3200 bis 3550</td><td>breit und stark</td></tr>
              <tr><td>O–H einer Carbonsäure</td><td>2500 bis 3300</td><td>sehr breit</td></tr>
              <tr><td>C–H</td><td>2850 bis 3000</td><td>scharf, in fast jedem organischen Molekül</td></tr>
              <tr><td>C=O</td><td>1680 bis 1750</td><td>stark und scharf</td></tr>
              <tr><td>C–O</td><td>1000 bis 1300</td><td>stark</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          Ein Infrarotspektrum liest man wie eine Checkliste. Starke Senke bei 1700? Es gibt ein
          C=O. Breite Bande oberhalb von 3200? Es gibt ein O–H. Keines von beiden? Mit einem
          Sauerstoff in der Formel muss es ein Ether sein. Die O–H-Banden sind wegen der
          Wasserstoffbrücken breit: Jedes Molekül der Probe wird von seinen Nachbarn etwas anders
          gehalten.
        </p>

        <h2>Frage 3: Wie sind die Atome verknüpft? NMR-Spektroskopie</h2>
        <p>
          Die Kerne von Wasserstoffatomen verhalten sich wie winzige Magnete. In einem starken
          Magnetfeld absorbieren sie Radiowellen, und die genaue Frequenz hängt von der Umgebung
          jedes Wasserstoffs im Molekül ab. Das ist die <strong>Kernspinresonanz</strong>, kurz NMR.
          Es ist dieselbe Physik wie im MRT-Gerät im Krankenhaus. Ein ¹H-NMR-Spektrum verrät vier
          Dinge:
        </p>
        <ul>
          <li><strong>Die Zahl der Signale</strong> ist die Zahl der verschiedenen Arten von Wasserstoff. Wasserstoffe, die sich durch eine Symmetrie des Moleküls vertauschen lassen, ergeben zusammen ein Signal.</li>
          <li><strong>Die Größe jedes Signals</strong> sagt, wie viele Wasserstoffe dieser Art es gibt.</li>
          <li><strong>Die Lage</strong> eines Signals sagt, was in der Nähe ist: Ein Wasserstoff neben Sauerstoff erscheint an anderer Stelle als einer in einer schlichten CH₃-Gruppe.</li>
          <li><strong>Die Aufspaltung</strong> eines Signals in mehrere Linien sagt, wie viele Wasserstoffe am Nachbarkohlenstoff sitzen.</li>
        </ul>
        <MolRow>
          <Mol smiles="CCO" mode="full" bond={28} label="Ethanol mit allen Atomen gezeichnet" caption="Ethanol: 3 Arten von H, im Verhältnis 3 : 2 : 1" />
          <Mol smiles="COC" mode="full" bond={28} label="Dimethylether mit allen Atomen gezeichnet" caption="Dimethylether: 1 Art von H, alle sechs gleich" />
        </MolRow>
        <p>
          Ethanol und Dimethylether sind Isomere, C₂H₆O. Ethanol ergibt drei Signale im Verhältnis
          3&nbsp;:&nbsp;2&nbsp;:&nbsp;1, Dimethylether ein einziges. Ein Blick auf das Spektrum
          klärt die Frage. Kohlenstoff lässt sich genauso messen (¹³C-NMR). Dort ergibt jede Art von
          Kohlenstoff eine Linie.
        </p>

        <h2>Die Hinweise zusammensetzen</h2>
        <p>
          Keine Methode allein genügt. Die Kunst liegt im Kombinieren: Die Formel begrenzt, was
          möglich ist, das Infrarotspektrum nennt die Gruppen, die NMR-Spektren sagen, wie die
          Stücke verknüpft sind. Eine vorgeschlagene Struktur muss zu <em>jedem</em> Hinweis passen.
          Passt einer nicht, ist die Struktur falsch, so elegant sie aussieht. Für Kristalle gibt es
          eine vierte Methode, die Röntgenbeugung, die die Lage aller Atome im Raum direkt liefert
          und sogar Enantiomere unterscheiden kann.
        </p>
      </>
    ),
    lab: {
      title: "Strukturdetektiv",
      intro: (
        <>
          <p>
            Ein unbekannter Stoff und bis zu vier Hinweise: seine Masse und Formel, eine Skizze
            seines Infrarotspektrums, die Arten von Wasserstoff und die Arten von Kohlenstoff.
            Darunter stehen alle Strukturen, die zur Formel passen. Finde die richtige mit möglichst
            wenigen Hinweisen.
          </p>
          <ul>
            <li>Berechne aus der Formel die Ringe plus Doppelbindungen, bevor du einen Hinweis öffnest. Was schließt das aus?</li>
            <li>In Rätsel 4 haben beide Kandidaten zwei Arten von Wasserstoff im Verhältnis 3 : 1. Welcher Hinweis trennt sie?</li>
            <li>Welche Kandidaten streicht in Rätsel 5 das Infrarotspektrum und welche die Wasserstoffzählung?</li>
            <li>Wähle absichtlich einen falschen Kandidaten und lies, warum er scheitert. Hättest du das selbst sehen können?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was sagt dir ein Massenspektrum vor allem über eine unbekannte Verbindung?",
        choices: [
          "Ihren Siedepunkt",
          "Die Masse ihrer Moleküle und damit ihre Formel",
          "Ihre Farbe",
          "Ob sie chiral ist",
        ],
        answer: 1,
        explain: "Das Signal des ganzen Moleküls liefert die molare Masse. Genau genug gemessen, legt sie die Summenformel fest.",
      },
      {
        q: "Ein Infrarotspektrum zeigt eine starke, scharfe Senke bei 1715\u00a0cm⁻¹ und keine breite Bande oberhalb von 3200\u00a0cm⁻¹. Was enthält das Molekül?",
        choices: [
          "Eine O–H-Gruppe, aber kein C=O",
          "Weder ein C=O noch ein O–H",
          "Eine C=O-Gruppe, aber kein O–H",
          "Eine Carboxygruppe",
        ],
        answer: 2,
        explain: "Die Senke bei 1700 ist das C=O. Ohne breite O–H-Bande ist es keine Säure und kein Alkohol: ein Aldehyd, Keton oder Ester.",
      },
      {
        q: "Wie viele Signale zeigt das ¹H-NMR-Spektrum von Propanon, CH₃–CO–CH₃?",
        choices: ["Eines", "Zwei", "Drei", "Sechs"],
        answer: 0,
        explain: "Die zwei CH₃-Gruppen sind innerhalb des Moleküls Spiegelbilder voneinander. Alle sechs Wasserstoffe sind von einer Art und ergeben ein Signal.",
      },
      {
        q: "Warum ist die O–H-Bande eines Alkohols im Infrarotspektrum so breit?",
        choices: [
          "Weil Alkohole schwere Moleküle sind",
          "Weil die O–H-Bindung sehr lang ist",
          "Weil Sauerstoff alles Infrarotlicht absorbiert, ganz gleich, an welches Atom er im Molekül gebunden ist",
          "Weil Wasserstoffbrücken jedes Molekül etwas anders halten, sodass es über einen Bereich absorbiert",
        ],
        answer: 3,
        explain: "In der Flüssigkeit zerren die Nachbarn an jedem O–H unterschiedlich stark. Das verschmiert die Absorption über einen weiten Bereich.",
      },
      {
        q: "Eine Verbindung C₃H₈O zeigt eine breite O–H-Bande und drei Arten von Wasserstoff im Verhältnis 6 : 1 : 1. Welche ist es?",
        choices: ["Propan-1-ol", "Methoxyethan", "Propan-2-ol", "Propanal"],
        answer: 2,
        explain: "Die O–H-Bande schließt den Ether aus. Sechs gleiche Wasserstoffe sind die zwei CH₃-Gruppen des Propan-2-ols; Propan-1-ol gäbe 3 : 2 : 2 : 1.",
      },
    ],
    problems: [
      {
        prompt: "Wie viele Ringe plus Doppelbindungen hat eine Verbindung mit der Formel C₄H₈O₂?",
        answer: 1,
        unit: "",
        tolerancePct: 0,
        hint: "DBÄ = (2 · C + 2 − H) / 2. Sauerstoff zählt nicht.",
        explain: "(8 + 2 − 8) / 2 = 1: zum Beispiel das C=O einer Säure oder eines Esters.",
      },
      {
        prompt: "Wie groß ist die molare Masse von Propanon, C₃H₆O? Rechne mit C = 12,01, H = 1,008, O = 16,00\u00a0g/mol.",
        answer: 58.08,
        unit: "g/mol",
        tolerancePct: 0.5,
        hint: "Drei Kohlenstoffe, sechs Wasserstoffe, ein Sauerstoff.",
        explain: "3 · 12,01 + 6 · 1,008 + 16,00 = 36,03 + 6,05 + 16,00 = 58,08\u00a0g/mol.",
      },
      {
        prompt: "Wie viele Signale zeigt das ¹H-NMR-Spektrum von 2-Methylpropan-2-ol, (CH₃)₃C–OH?",
        answer: 2,
        unit: "Signale",
        tolerancePct: 0,
        hint: "Welche Wasserstoffe lassen sich durch Drehen des Moleküls vertauschen?",
        explain: "Die neun Wasserstoffe der drei CH₃-Gruppen sind alle von einer Art, der O–H-Wasserstoff ist eine andere: zwei Signale im Verhältnis 9 : 1.",
      },
    ],
  },

  /* ================================================================ */
  mechanisms: {
    Theory: () => (
      <>
        <h2>Eine Reaktionsgleichung verschweigt den Weg</h2>
        <p>
          Eine Gleichung sagt, was hineingeht und was herauskommt. Über den Weg dazwischen sagt sie
          nichts: welche Bindung zuerst bricht, ob in der Mitte etwas existiert und warum die eine
          Reaktion in einer Sekunde vorbei ist und die andere eine Woche dauert. Die Beschreibung
          dieses Wegs Schritt für Schritt ist der <strong>Mechanismus</strong>. Das klarste Bild
          davon ist ein <strong>Energieprofil</strong>: die Energie der reagierenden Teilchen,
          aufgetragen entlang des Wegs von den Ausgangsstoffen zu den Produkten.
        </p>

        <h2>Ein Energieprofil lesen</h2>
        <ul>
          <li>
            <strong>Anfangs- und Endniveau.</strong> Liegen die Produkte tiefer als die
            Ausgangsstoffe, wird die Differenz abgegeben, meist als Wärme: Die Reaktion ist
            exotherm, und ΔH ist negativ. Liegen sie höher, ist sie endotherm.
          </li>
          <li>
            <strong>Der Berg.</strong> Seine Höhe über dem Anfang ist die{" "}
            <strong>Aktivierungsenergie</strong>. Sie entscheidet, wie schnell die Reaktion läuft,
            und hat nichts damit zu tun, wie viel Energie am Ende frei wird.
          </li>
          <li>
            <strong>Der Gipfel</strong> ist der <strong>Übergangszustand</strong>: alte Bindungen
            halb gebrochen, neue halb gebildet. Er ist kein Stoff. Er besteht etwa so lange wie eine
            einzige Bindungsschwingung und lässt sich nicht isolieren.
          </li>
        </ul>
        <div className="formula">
          k = A · e^(−E_a / (R · T))
          <span className="note">Arrhenius-Gleichung: Die Geschwindigkeitskonstante k steigt steil mit der Temperatur T und fällt steil mit der Aktivierungsenergie</span>
        </div>
        <p>
          Die Arrhenius-Gleichung fasst das in Zahlen. Der Faktor e^(−E_a/RT) ist der Anteil der
          Stöße, die genug Energie mitbringen. Bei Raumtemperatur und einer Aktivierungsenergie von
          50&nbsp;kJ/mol sind das etwa zwei von einer Milliarde. Zehn Grad mehr verdoppeln ihn
          beinahe. Daher stammt die alte Faustregel, dass zehn Grad die Geschwindigkeit verdoppeln.
          Sie gilt nur ungefähr und nur für Aktivierungsenergien in diesem Bereich.
        </p>

        <h2>Ein Schritt oder zwei: zwei Wege der Substitution</h2>
        <p>
          In Lektion&nbsp;3.1 ersetzte Hydroxid das Brom des Bromethans. Dieselbe Art von Reaktion
          kann je nach Kohlenstoffgerüst zwei verschiedene Wege nehmen.
        </p>
        <MolRow>
          <Mol smiles="CCBr" label="Bromethan: Der Kohlenstoff mit dem Brom hat nur einen Kohlenstoffnachbarn" caption="Bromethan: von hinten frei, ein Schritt" />
          <Mol smiles="CC(C)(C)Br" label="2-Brom-2-methylpropan: Der Kohlenstoff mit dem Brom hat drei Kohlenstoffnachbarn" caption="2-Brom-2-methylpropan: verbaut, zwei Schritte" />
        </MolRow>
        <p>
          <strong>Ein Schritt.</strong> Beim Bromethan nähert sich das OH⁻ dem Kohlenstoff von der
          Seite, die dem Brom gegenüberliegt. Die neue Bindung entsteht, während die alte bricht,
          alles in einer Bewegung, und die drei anderen Gruppen am Kohlenstoff klappen um wie ein
          Regenschirm im Wind. Es gibt einen Berg und einen Übergangszustand. Weil beide Partner
          zusammentreffen müssen, hängt die Geschwindigkeit von den Konzentrationen beider ab.
        </p>
        <p>
          <strong>Zwei Schritte.</strong> Im 2-Brom-2-methylpropan versperren drei Methylgruppen den
          Weg zum Kohlenstoff. Hier geht zuerst das Brom, von allein, und nimmt das Bindungspaar
          mit. Zurück bleibt ein Kohlenstoff mit nur drei Bindungen und positiver Ladung, ein{" "}
          <strong>Carbokation</strong>. Es ist eben, äußerst reaktiv und lebt nur einen Augenblick,
          aber es ist ein echtes Teilchen in einem Tal des Energieprofils: eine{" "}
          <strong>Zwischenstufe</strong>. In einem zweiten, schnellen Schritt bindet das Nukleophil
          daran. Das Profil hat zwei Berge mit einem Tal dazwischen.
        </p>
        <p>
          Der erste Berg ist der höhere, und er allein bestimmt das Tempo: Er ist der{" "}
          <strong>geschwindigkeitsbestimmende Schritt</strong>. Eine Autobahn mit einer engen Brücke
          lässt nur so viele Autos durch, wie die Brücke erlaubt. Da das Nukleophil erst nach diesem
          Schritt mitwirkt, hat seine Konzentration keinen Einfluss auf die Geschwindigkeit. So
          werden Mechanismen in der Praxis aufgeklärt: indem man misst, wovon die Geschwindigkeit
          abhängt.
        </p>
        <p>
          Dasselbe Carbokation erklärt die Regel von Markownikow aus Lektion&nbsp;3.2.
          Kohlenstoffnachbarn stabilisieren einen positiven Kohlenstoff. Ein tertiäres Carbokation
          bildet sich leicht, ein primäres kaum.
        </p>

        <h2>Katalysatoren und Enzyme</h2>
        <p>
          Ein Katalysator bietet einen anderen Weg mit niedrigeren Bergen. Anfangs- und Endniveau
          bleiben genau, wo sie waren: Ein Katalysator ändert, wie schnell eine Reaktion läuft, nie
          wie weit und nie, wie viel Energie sie abgibt. Enzyme sind die Katalysatoren lebender
          Zellen. Sie halten ihre Moleküle in einer Tasche genau in der Lage und mit genau den
          Nachbarn, die den Übergangszustand stabilisieren. Einen Berg um 25&nbsp;kJ/mol zu senken
          klingt bescheiden. Bei Raumtemperatur macht es eine Reaktion etwa 24.000-mal schneller.
        </p>
        <div className="callout note">
          <span className="co-title">Übergangszustand oder Zwischenstufe?</span>
          <p>
            Ein Übergangszustand ist der Gipfel eines Bergs: Er lässt sich nicht einfangen. Eine
            Zwischenstufe ist ein Tal zwischen zwei Bergen: kurzlebig, aber ein echtes Teilchen, das
            sich manchmal nachweisen und hin und wieder sogar abfangen lässt.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Energieprofil",
      intro: (
        <>
          <p>
            Stell die Höhe des Bergs, den Energieunterschied zwischen Anfang und Produkten und die
            Temperatur ein. Das Labor zeichnet das Profil und berechnet mit dem Arrhenius-Modell,
            welcher Anteil der Stöße energiereich genug ist und wie sich die Geschwindigkeit zu den
            Ausgangseinstellungen verhält.
          </p>
          <ul>
            <li>Erhöhe die Temperatur von 25&nbsp;°C auf 35&nbsp;°C bei einer Aktivierungsenergie von 50&nbsp;kJ/mol. Um welchen Faktor ändert sich die Geschwindigkeit? Und bei 100&nbsp;kJ/mol?</li>
            <li>Ändere ΔH und lass den Berg in Ruhe. Was geschieht mit der Geschwindigkeit? Und was mit dem Berg für den Rückweg?</li>
            <li>Schalte den Katalysator ein. Welche Niveaus bewegen sich, welche bleiben?</li>
            <li>Wechsle auf zwei Schritte. Wo ist die Zwischenstufe, und welcher Berg bestimmt das Tempo?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Worüber entscheidet die Höhe des Bergs in einem Energieprofil?",
        choices: [
          "Wie viel Energie die Reaktion insgesamt abgibt",
          "Welche Produkte entstehen",
          "Ob die Reaktion exotherm ist",
          "Wie schnell die Reaktion läuft",
        ],
        answer: 3,
        explain: "Die Aktivierungsenergie entscheidet, welcher Anteil der Stöße erfolgreich ist. Die abgegebene Energie hängt nur von Anfangs- und Endniveau ab.",
      },
      {
        q: "Was ist der Unterschied zwischen einem Übergangszustand und einer Zwischenstufe?",
        choices: [
          "Es gibt keinen; es sind zwei Wörter für dasselbe",
          "Ein Übergangszustand ist der Gipfel eines Bergs; eine Zwischenstufe liegt in einem Tal und ist ein echtes, kurzlebiges Teilchen",
          "Eine Zwischenstufe hat mehr Energie als jeder Übergangszustand auf dem Weg, und deshalb reagiert sie auch immer sofort wieder weiter",
          "Ein Übergangszustand tritt nur mit Katalysator auf",
        ],
        answer: 1,
        explain: "Gipfel sind Übergangszustände, Täler sind Zwischenstufen. Ein Carbokation ist eine Zwischenstufe.",
      },
      {
        q: "Welcher Schritt bestimmt in einem zweistufigen Mechanismus die Geschwindigkeit der ganzen Reaktion?",
        choices: [
          "Immer der erste Schritt",
          "Immer der letzte Schritt",
          "Der Schritt mit dem höchsten Berg",
          "Der Schritt, der die meiste Energie abgibt",
        ],
        answer: 2,
        explain: "Der langsamste Schritt ist der Engpass. So schnell die anderen Schritte auch sind, die Reaktion kann nicht schneller sein als dieser.",
      },
      {
        q: "Was ändert ein Katalysator an einem Energieprofil?",
        choices: [
          "Die Höhe des Bergs, aber weder das Anfangs- noch das Endniveau",
          "Das Endniveau, sodass mehr Energie frei wird",
          "Das Anfangsniveau, sodass die Ausgangsstoffe weniger stabil sind und leichter reagieren",
          "Nichts; er erhöht nur die Temperatur",
        ],
        answer: 0,
        explain: "Ein Katalysator eröffnet einen Weg mit niedrigerer Aktivierungsenergie. Wo die Reaktion energetisch beginnt und endet, bleibt gleich.",
      },
      {
        q: "Warum reagiert 2-Brom-2-methylpropan in zwei Schritten über ein Carbokation, Bromethan aber in einem?",
        choices: [
          "Weil es mehr Brom enthält",
          "Weil seine C–Br-Bindung polar ist und die des Bromethans nicht, sodass nur bei ihm der Kohlenstoff überhaupt angegriffen werden kann",
          "Weil es ein Gas ist",
          "Weil drei Methylgruppen den Weg zum Kohlenstoff versperren und zugleich eine positive Ladung an ihm stabilisieren",
        ],
        answer: 3,
        explain: "Der verbaute Kohlenstoff lässt sich nicht von hinten angreifen, aber ein tertiäres Carbokation ist stabil genug, um sich zu bilden. Beim Bromethan ist es umgekehrt.",
      },
    ],
    problems: [
      {
        prompt: "Eine Reaktion hat eine Aktivierungsenergie von 80\u00a0kJ/mol und gibt 30\u00a0kJ/mol ab (ΔH = −30\u00a0kJ/mol). Wie groß ist die Aktivierungsenergie der Rückreaktion?",
        answer: 110,
        unit: "kJ/mol",
        tolerancePct: 1,
        hint: "Skizziere das Profil. Der Rückweg beginnt 30\u00a0kJ/mol tiefer und muss denselben Gipfel erreichen.",
        explain: "80 + 30 = 110\u00a0kJ/mol.",
      },
      {
        prompt: "Um welchen Faktor steigt die Geschwindigkeit, wenn die Temperatur von 298\u00a0K auf 308\u00a0K steigt, bei einer Aktivierungsenergie von 50\u00a0kJ/mol? Rechne mit R = 8,314\u00a0J/(mol·K).",
        answer: 1.93,
        unit: "",
        tolerancePct: 3,
        hint: "Faktor = e^(E_a / R · (1/T₁ − 1/T₂)). Setz E_a in J/mol ein.",
        explain: "50.000 / 8,314 · (1/298 − 1/308) = 0,655, und e^0,655 = 1,93.",
      },
      {
        prompt: "Ein Katalysator senkt die Aktivierungsenergie bei 298\u00a0K von 75 auf 50\u00a0kJ/mol. Um welchen Faktor steigt die Geschwindigkeit? Rechne mit R = 8,314\u00a0J/(mol·K).",
        answer: 24100,
        unit: "",
        tolerancePct: 5,
        hint: "Faktor = e^(ΔE_a / (R · T)) mit ΔE_a = 25.000\u00a0J/mol.",
        explain: "25.000 / (8,314 · 298) = 10,09, und e^10,09 ≈ 24.100.",
      },
    ],
  },
};

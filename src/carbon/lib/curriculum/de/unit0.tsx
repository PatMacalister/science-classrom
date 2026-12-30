import type { LessonContentDe } from "../localize";
import Mol, { MolRow } from "@/carbon/components/Mol";

export const unit0De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  "four-bonds": {
    Theory: () => (
      <>
        <h2>Ein Zweig der Chemie für ein einziges Element</h2>
        <p>
          Zucker, Benzin, eine Nylonjacke, die DNA in deinen Zellen und das Aspirin im Schrank haben
          eines gemeinsam: Ihre Moleküle sind auf einem Gerüst aus Kohlenstoffatomen aufgebaut. Die
          Verbindungen des Kohlenstoffs sind so zahlreich und einander im Aufbau so ähnlich, dass
          sie einen eigenen Zweig der Chemie bilden. Er heißt <strong>organische Chemie</strong>,
          weil man bis ins 19.&nbsp;Jahrhundert glaubte, solche Stoffe könnten nur lebende Organismen
          herstellen, mithilfe einer besonderen „Lebenskraft“.
        </p>
        <p>
          1828 erhitzte Friedrich Wöhler Ammoniumcyanat, ein Salz ohne jede Verbindung zu etwas
          Lebendigem, und erhielt Harnstoff, einen Stoff, den man bis dahin aus dem Urin kannte.
          Dieselben Atome hatten sich lediglich umgeordnet. Die Vorstellung von der Lebenskraft
          verschwand nicht über Nacht, aber von da an verlor sie mit jeder weiteren Verbindung aus
          dem Kolben an Boden. Der Name „organisch“ blieb. Heute bedeutet er nichts weiter als: die
          Chemie der Kohlenstoffverbindungen.
        </p>

        <h2>Vier Elektronen zum Teilen</h2>
        <p>
          Ein Kohlenstoffatom hat sechs Elektronen. Zwei sitzen nah am Kern und nehmen an der Chemie
          nicht teil. Die anderen vier befinden sich in der äußeren Schale, die Platz für acht hat.
          Die Schale ist also genau halb voll: zu weit von leer entfernt, um vier Elektronen abzugeben,
          zu weit von voll, um vier aufzunehmen. Also <strong>teilt</strong> er. Jedes gemeinsame
          Elektronenpaar ist eine kovalente Bindung, und vier gemeinsame Paare füllen die Schale.
        </p>
        <div className="formula">
          H: 1 Bindung &nbsp;&nbsp; O: 2 Bindungen &nbsp;&nbsp; N: 3 Bindungen &nbsp;&nbsp; C: 4 Bindungen &nbsp;&nbsp; F, Cl, Br: 1 Bindung
          <span className="note">so viele Bindungen geht ein ungeladenes Atom des jeweiligen Elements in organischen Molekülen ein</span>
        </div>
        <p>
          Diese fünf Zahlen sind die Grammatik des ganzen Kurses. Eine Zeichnung, in der ein
          Kohlenstoff fünf Bindungen hat oder ein Sauerstoff drei (ohne Ladung), zeigt kein seltenes
          Molekül. Sie ist ein Fehler. Die Labore in diesem Kurs lehnen es ab, so etwas zu zeichnen.
        </p>
        <MolRow>
          <Mol smiles="C" mode="full" label="Methan: ein Kohlenstoff mit vier Wasserstoffen" caption="Methan, CH₄" />
          <Mol smiles="CC" mode="full" label="Ethan: zwei Kohlenstoffe mit einer Einfachbindung, je drei Wasserstoffe" caption="Ethan, C₂H₆" />
          <Mol smiles="CO" mode="full" label="Methanol: ein Kohlenstoff mit drei Wasserstoffen und einer OH-Gruppe" caption="Methanol, CH₃OH" />
        </MolRow>

        <h2>Ketten, die halten</h2>
        <p>
          Auch andere Elemente gehen vier Bindungen ein. Silicium, das im Periodensystem direkt unter
          dem Kohlenstoff steht, tut es. Was Kohlenstoff auszeichnet, ist, wie gut er sich
          <em> mit sich selbst</em> verbindet. Eine C–C-Bindung ist fest, fast so fest wie eine
          C–H-Bindung, und wird bei Raumtemperatur weder von Wasser noch von Luft angegriffen.
          Kohlenstoffatome können sich deshalb zu Ketten beliebiger Länge aneinanderreihen, sich
          verzweigen und zu Ringen schließen, und das Ergebnis bleibt jahrelang intakt. Ketten aus
          Siliciumatomen sind viel schwächer und zerfallen an Luft und Wasser.
        </p>
        <p>
          Nimm zwei weitere Tatsachen hinzu, und die Zahl der möglichen Moleküle wächst ins Unermessliche.
          Kohlenstoff kann sich mit einem Nachbarn einfach, doppelt oder dreifach verbinden
          (Einfach-, Doppel- und Dreifachbindung). Und in jede Kette lassen sich Sauerstoff,
          Stickstoff, Schwefel oder ein Halogen einbauen. Bis heute sind viele Millionen
          Kohlenstoffverbindungen beschrieben, weit mehr als Verbindungen aller übrigen Elemente
          zusammen.
        </p>

        <h2>Die Gestalt um einen Kohlenstoff</h2>
        <p>
          Elektronenpaare stoßen einander ab, also zeigen die Bindungen an einem Atom so weit
          voneinander weg wie möglich. Bei einem Kohlenstoff hängt das Ergebnis nur davon ab, wie
          viele Nachbarn er hat.
        </p>
        <ul>
          <li>
            <strong>Vier Nachbarn</strong> (vier Einfachbindungen): Die Bindungen zeigen in die Ecken
            eines Tetraeders, 109,5° auseinander. Methan ist kein flaches Kreuz.
          </li>
          <li>
            <strong>Drei Nachbarn</strong> (eine Doppelbindung): Die Bindungen liegen in einer Ebene,
            120° auseinander. Die sechs Atome des Ethens sind flach wie eine Fliese.
          </li>
          <li>
            <strong>Zwei Nachbarn</strong> (eine Dreifachbindung oder zwei Doppelbindungen): eine
            Gerade, 180°. Die vier Atome des Ethins liegen auf einer Achse.
          </li>
        </ul>
        <p>
          Für diese drei Fälle wirst du die Kürzel <strong>sp³</strong>, <strong>sp²</strong> und{" "}
          <strong>sp</strong> antreffen. Sie stammen aus einer Beschreibung, wie sich die
          Elektronenwolken des Kohlenstoffs mischen (Hybridisierung). Für diesen Kurs genügt es, sie
          als Namen zu lesen: sp³ heißt tetraedrisch, sp² eben, sp gerade.
        </p>
        <div className="callout note">
          <span className="co-title">Kürzer heißt fester</span>
          <p>
            Eine typische C–C-Einfachbindung ist 154&nbsp;pm lang, eine Doppelbindung 134&nbsp;pm,
            eine Dreifachbindung 120&nbsp;pm (1&nbsp;pm ist ein Millionstel eines Millionstel
            Meters). Mehr gemeinsame Paare ziehen die beiden Atome näher zusammen und halten sie
            fester. Um eine Einfachbindung können sich die beiden Molekülhälften außerdem
            gegeneinander drehen. Um eine Doppelbindung nicht, und das wird in Einheit&nbsp;1 wichtig.
          </p>
        </div>

        <h2>Diamant und Graphit</h2>
        <p>
          Kohlenstoff zeigt beide Gestalten sogar für sich allein. Im Diamant hat jedes Atom vier
          Nachbarn in den Ecken eines Tetraeders, und das Netz zieht sich durch den ganzen Kristall:
          das härteste natürliche Material. Im Graphit hat jedes Atom drei Nachbarn in einer ebenen
          Schicht aus Sechsecken, und die Schichten gleiten übereinander: Bleistiftmine. Gleiches
          Element, anderes Bindungsmuster, entgegengesetzte Eigenschaften. Dieser Satz, mit „gleiche
          Atome“ statt „gleiches Element“, ist das Thema dieses Kurses.
        </p>
      </>
    ),
    lab: {
      title: "Kohlenstoff in drei Dimensionen",
      intro: (
        <>
          <p>
            Ein Kugel-Stab-Modell zum Drehen: Zieh es seitwärts, nimm die beiden Schieberegler oder
            klick das Modell an und benutze die Pfeiltasten. Die Anzeigen nennen die Gestalt an jedem
            Kohlenstoff und den Winkel zwischen zwei seiner Bindungen, gemessen im Modell.
          </p>
          <ul>
            <li>Dreh Methan so, dass ein Wasserstoff genau auf dich zeigt. Wie sehen die anderen drei von dort aus?</li>
            <li>Vergleiche Ethan, Ethen und Ethin. Wie ändern sich Winkel und C–C-Abstand mit der Zahl der Bindungen zwischen den Kohlenstoffen?</li>
            <li>Dreh Ethen, bis du entlang seiner Ebene blickst. Bekommst du alle sechs Atome auf eine Linie? Versuch dasselbe mit Ethan.</li>
            <li>Welche Kohlenstoffe im Propen sind eben, welcher ist tetraedrisch? Sag es vorher, bevor du die Anzeigen liest.</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Warum geht Kohlenstoff vier kovalente Bindungen ein?",
        choices: [
          "Sein Kern enthält vier Protonen",
          "Er hat vier Außenelektronen und teilt jedes davon, um seine Schale zu füllen",
          "Er nimmt seinen Nachbarn immer vier Elektronen weg",
          "Er gibt seine vier Außenelektronen ab und wird zu einem vierfach positiv geladenen Ion",
        ],
        answer: 1,
        explain:
          "Kohlenstoff hat sechs Elektronen, vier davon in der äußeren Schale, die acht fasst. Vier gemeinsame Paare füllen sie. Vier Elektronen abzugeben oder aufzunehmen würde viel zu viel Energie kosten.",
      },
      {
        q: "Was zeigte Wöhlers Versuch von 1828?",
        choices: [
          "Dass Kohlenstoff vier Bindungen eingeht",
          "Dass Harnstoff keinen Kohlenstoff enthält",
          "Dass Lebewesen eine besondere Lebenskraft enthalten, die kein Labor je ersetzen oder nachahmen kann",
          "Dass ein Stoff aus Lebewesen aus einem Salz unbelebter Herkunft entstehen kann",
        ],
        answer: 3,
        explain:
          "Beim Erhitzen von Ammoniumcyanat entstand Harnstoff. Eine Verbindung, für die man ein Lebewesen für nötig hielt, kam aus dem Kolben, und das untergrub die Idee der Lebenskraft.",
      },
      {
        q: "Ein Kohlenstoffatom hat drei Nachbarn und eine Doppelbindung. Welche Gestalt hat seine Umgebung?",
        choices: ["Eben, mit Winkeln von etwa 120°", "Tetraedrisch, mit Winkeln von 109,5°", "Eine Gerade, 180°", "Ein Quadrat, mit Winkeln von 90°"],
        answer: 0,
        explain: "Drei Nachbarn verteilen sich so weit wie möglich in einer Ebene: 120° auseinander. Das ist der sp²-Fall.",
      },
      {
        q: "Auch Silicium geht vier Bindungen ein. Warum gibt es keine vergleichbare „Siliciumchemie“ langer Ketten?",
        choices: [
          "Silicium ist auf der Erde zu selten",
          "Siliciumatome können sich gar nicht mit Wasserstoff verbinden, ein Gegenstück zum Methan kann es also nicht geben",
          "Bindungen zwischen Siliciumatomen sind viel schwächer und werden von Luft und Wasser angegriffen",
          "Silicium bildet nur Doppelbindungen",
        ],
        answer: 2,
        explain:
          "C–C-Bindungen sind fest und bei Raumtemperatur reaktionsträge. Si–Si-Ketten zerfallen leicht. (Silicium ist übrigens sehr häufig: Die meisten Gesteine bestehen aus seinen Verbindungen mit Sauerstoff.)",
      },
      {
        q: "Welche Aussage über C–C-Bindungen stimmt?",
        choices: [
          "Eine Dreifachbindung ist die längste der drei",
          "Eine Doppelbindung ist kürzer als eine Einfachbindung",
          "Alle drei Arten sind gleich lang",
          "Um eine Einfachbindung kann man nicht drehen, um eine Doppelbindung schon",
        ],
        answer: 1,
        explain:
          "Typische Längen sind 154\u00a0pm (einfach), 134\u00a0pm (doppelt) und 120\u00a0pm (dreifach): mehr gemeinsame Paare, kürzere Bindung. Und frei drehbar ist gerade die Einfachbindung.",
      },
    ],
  },

  /* ================================================================ */
  "drawing-molecules": {
    Theory: () => (
      <>
        <h2>Eine Formel, die zu wenig sagt</h2>
        <p>
          C₂H₆O. Zwei Kohlenstoffe, sechs Wasserstoffe, ein Sauerstoff. Das ist eine{" "}
          <strong>Summenformel</strong>: eine Liste von Atomen. Sie verrät die Masse des Moleküls und
          nichts darüber, wie die Atome verknüpft sind. Und es gibt zwei Möglichkeiten, diese neun
          Atome so zu verknüpfen, dass jedes seine richtige Zahl von Bindungen hat.
        </p>
        <MolRow>
          <Mol smiles="CCO" mode="full" label="Ethanol: zwei Kohlenstoffe hintereinander, der zweite trägt eine OH-Gruppe" caption="Ethanol: flüssig, siedet bei 78&nbsp;°C" />
          <Mol smiles="COC" mode="full" label="Dimethylether: ein Sauerstoff zwischen zwei Kohlenstoffen" caption="Dimethylether: Gas, siedet bei −24&nbsp;°C" />
        </MolRow>
        <p>
          Das eine ist der Alkohol im Wein. Das andere ist ein Gas, das als Treibmittel in Spraydosen
          dient. In der organischen Chemie reicht die Formel nie aus. Es kommt auf die{" "}
          <strong>Struktur</strong> an: welches Atom mit welchem verbunden ist.
        </p>

        <h2>Die ausführliche Strukturformel</h2>
        <p>
          Die Zeichnungen oben zeigen jedes Atom als Buchstaben und jede Bindung als Strich. Das ist
          die <strong>ausführliche Strukturformel</strong>. Sie verbirgt nichts und ist deshalb das
          richtige Werkzeug, um zu prüfen, ob jedes Atom seine Bindungen hat: vier an jedem C, zwei
          an jedem O, eine an jedem H. Sie ist aber auch mühsam zu zeichnen und schwer zu lesen,
          sobald ein Molekül mehr als eine Handvoll Atome hat. Beachte, dass sie eine flache Karte
          der Verknüpfungen ist. Das echte Molekül ist dreidimensional, wie das Labor der letzten
          Lektion gezeigt hat.
        </p>

        <h2>Die Halbstrukturformel</h2>
        <p>
          Zum Tippen schreibt man jeden Kohlenstoff zusammen mit seinen Wasserstoffen, in der
          Reihenfolge der Kette: CH₃CH₂OH für Ethanol, CH₃OCH₃ für Dimethylether. Das ist die{" "}
          <strong>Halbstrukturformel</strong>. Eine Seitengruppe steht in Klammern hinter dem
          Kohlenstoff, der sie trägt: CH₃CH(CH₃)CH₃ ist eine Kette aus drei Kohlenstoffen mit einer
          CH₃-Gruppe am mittleren.
        </p>
        <div className="formula">
          CH₃ – ein Kettenende &nbsp;&nbsp; CH₂ – ein Kettenglied &nbsp;&nbsp; CH – eine Verzweigung &nbsp;&nbsp; C – vier Kohlenstoffnachbarn
          <span className="note">so viele Wasserstoffe trägt ein Kohlenstoff mit nur Einfachbindungen, je nach Zahl seiner Kohlenstoffnachbarn</span>
        </div>

        <h2>Die Skelettformel</h2>
        <p>
          Die Zeichnung, die in der organischen Chemie tatsächlich benutzt wird, lässt fast alles
          weg, nach drei Regeln.
        </p>
        <ul>
          <li>Kohlenstoffatome werden nicht geschrieben. Jede <strong>Ecke</strong> und jedes <strong>freie Ende</strong> eines Strichs ist ein Kohlenstoff.</li>
          <li>Wasserstoffe am Kohlenstoff werden nicht gezeichnet. Jeder Kohlenstoff hat so viele, wie er für vier Bindungen braucht.</li>
          <li>Alle anderen Atome werden ausgeschrieben, samt den Wasserstoffen an ihnen: O, OH, N, NH₂, Cl.</li>
        </ul>
        <MolRow>
          <Mol smiles="CCCC" label="Skelettformel von Butan: ein Zickzack aus drei Strichen" caption="Butan, C₄H₁₀: vier Kohlenstoffe, kein einziger Buchstabe" />
          <Mol smiles="CC(C)C" label="Skelettformel von 2-Methylpropan: drei Striche, die sich in einem Punkt treffen" caption="2-Methylpropan, ebenfalls C₄H₁₀" />
          <Mol smiles="CCO" label="Skelettformel von Ethanol: ein Strich und ein Strich zum OH" caption="Ethanol: Das O und sein H stehen da" />
        </MolRow>
        <p>
          Die Kette wird als Zickzack gezeichnet, weil sie ungefähr so aussieht: Der Winkel an einem
          tetraedrischen Kohlenstoff beträgt 109,5°, nicht 180°. Eine Doppelbindung wird als zwei
          parallele Striche gezeichnet, eine Dreifachbindung als drei.
        </p>

        <h2>Die versteckten Wasserstoffe finden</h2>
        <p>
          Um eine Skelettformel zu lesen, zählst du die Striche, die sich an einem Kohlenstoff
          treffen; ein Doppelstrich zählt doppelt. Zieh die Zahl von vier ab. Was übrig bleibt, ist
          die Zahl der Wasserstoffe.
        </p>
        <div className="formula">
          Wasserstoffe an einem Kohlenstoff = 4 − Striche, die sich dort treffen
          <span className="note">ein freies Ende hat 3, eine Ecke in der Kette 2, ein Punkt mit drei Strichen 1, ein Punkt mit vier Strichen keinen</span>
        </div>
        <MolRow>
          <Mol smiles="CC(C)CC(C)(C)C" label="Skelettformel von 2,2,4-Trimethylpentan" caption="2,2,4-Trimethylpentan: fünf Enden, eine Ecke, eine Gabelung, eine Kreuzung" />
          <Mol smiles="CC(=O)C" label="Skelettformel von Propanon: drei Kohlenstoffe, der mittlere mit Doppelbindung zum O" caption="Propanon: Der mittlere Kohlenstoff hat 4 Striche und keinen Wasserstoff" />
        </MolRow>
        <p>
          Zähl beim ersten nach. Fünf Enden ergeben 5 × 3 = 15 Wasserstoffe, die Ecke 2, die Gabelung
          1, die Kreuzung 0: 18 Wasserstoffe an 8 Kohlenstoffen, C₈H₁₈. Mit etwas Übung zählst du
          nicht mehr, du siehst es einfach.
        </p>
        <div className="callout note">
          <span className="co-title">Eine Zeichnung darf gedreht, gespiegelt und gebogen werden</span>
          <p>
            Eine Skelettformel hält Verknüpfungen fest, keine Positionen. Dasselbe Molekül lässt sich
            mit der Kette nach links oder rechts zeichnen, mit dem Zickzack nach oben oder unten
            beginnend, mit einer Seitengruppe nach oben oder unten. Zwei Zeichnungen zeigen dasselbe
            Molekül, wenn du sie Atom für Atom mit denselben Nachbarn zur Deckung bringen kannst. Sie
            zeigen verschiedene Moleküle, wenn das nicht geht, so ähnlich sie auch aussehen.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Drei Schreibweisen für ein Molekül",
      intro: (
        <>
          <p>
            Wähle ein Molekül und sieh seine ausführliche Strukturformel, seine Skelettformel und
            seine Halbstrukturformel nebeneinander. Tippe in der Skelettformel ein Atom an, und das
            Labor zählt die Striche dort und nennt dir die Wasserstoffe, die es trägt.
          </p>
          <ul>
            <li>Nimm 2,2,4-Trimethylpentan. Sag die Wasserstoffe an jedem Kohlenstoff vorher, bevor du ihn antippst.</li>
            <li>Warum trägt im Propanon der mittlere Kohlenstoff gar keinen Wasserstoff?</li>
            <li>Benzol: An jeder Ecke treffen sich Bindungen im Wert von drei Strichen. Wie viele Wasserstoffe trägt der Ring insgesamt?</li>
            <li>Vergleiche die ausführliche Formel und die Skelettformel von Cyclohexan. Wie viele Atome lässt die Skelettformel weg?</li>
          </ul>
        </>
      ),
    },
    extraLab: {
      title: "Der Molekülzeichner",
      intro: (
        <>
          <p>
            Zeichne ein eigenes Molekül. Tippe ein Atom an, um es auszuwählen, und drück dann eine
            Elementtaste, um dort ein neues Atom anzuhängen. Wähle zwei Atome aus, um die Bindung
            zwischen ihnen zu ändern oder einen Ring zu schließen. Das Labor ergänzt die
            Wasserstoffe, zählt jedes Atom und lehnt eine Bindung ab, die gegen die Wertigkeit
            verstößt. Dieses Werkzeug brauchst du in späteren Lektionen wieder.
          </p>
          <ul>
            <li>Geh von Ethanol aus und mach daraus sein Isomer Dimethylether. Welche Anzeigen ändern sich, welche bleiben?</li>
            <li>Bau eine Kette aus fünf Kohlenstoffen und mach dann aus einer Einfachbindung eine Doppelbindung. Wie viele Wasserstoffe verschwinden?</li>
            <li>Wähle die beiden Enden einer Kette aus sechs Kohlenstoffen und verbinde sie. Was geschieht mit der Formel?</li>
            <li>Versuch, einem Sauerstoff drei Bindungen zu geben. Was sagt das Labor?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wofür steht eine Ecke in einer Skelettformel?",
        choices: ["Für ein Wasserstoffatom", "Für eine Doppelbindung", "Für ein Kohlenstoffatom mit so vielen Wasserstoffen, dass es vier Bindungen hat", "Für eine Stelle, an der sich die Kette um eine ihrer Einfachbindungen frei drehen kann"],
        answer: 2,
        explain: "Jede Ecke und jedes freie Strichende ist ein Kohlenstoff. Seine Wasserstoffe werden nicht gezeichnet: Es sind so viele, wie er für vier Bindungen braucht.",
      },
      {
        q: "Ein Kohlenstoff in einer Skelettformel sitzt an einem Punkt, an dem sich drei einfache Striche treffen. Wie viele Wasserstoffe trägt er?",
        choices: ["Einen", "Zwei", "Drei", "Keinen"],
        answer: 0,
        explain: "Vier minus drei Striche lässt einen Wasserstoff übrig. Das ist eine CH-Gruppe, eine Verzweigungsstelle.",
      },
      {
        q: "Ethanol und Dimethylether haben beide die Formel C₂H₆O. Was zeigt das?",
        choices: [
          "Dass sie ein und derselbe Stoff sind, der unter zwei verschiedenen Namen verkauft wird",
          "Dass eine der beiden Formeln falsch sein muss",
          "Dass Sauerstoff eine oder drei Bindungen eingehen kann",
          "Dass eine Summenformel nicht sagt, wie die Atome verknüpft sind",
        ],
        answer: 3,
        explain: "Gleiche Atome, andere Verknüpfung: C–C–O–H im Ethanol, C–O–C im Dimethylether. Es sind verschiedene Stoffe mit verschiedenen Eigenschaften.",
      },
      {
        q: "Welche Halbstrukturformel gehört zu einer Kette aus drei Kohlenstoffen mit einer CH₃-Gruppe am mittleren Kohlenstoff?",
        choices: ["CH₃CH₂CH₂CH₃", "CH₃CH(CH₃)CH₃", "CH₃CH₂CH₃", "CH₂(CH₃)CH₂CH₃"],
        answer: 1,
        explain: "Die Seitengruppe steht in Klammern hinter dem Kohlenstoff, der sie trägt. Diesem Kohlenstoff bleibt ein Wasserstoff: CH.",
      },
      {
        q: "Welche Atome werden in einer Skelettformel immer ausgeschrieben?",
        choices: [
          "Nur die Kohlenstoffe an den zwei Kettenenden, weil sonst nichts zeigt, wo die Kette aufhört",
          "Alle Wasserstoffe",
          "Alle Atome außer Kohlenstoff, samt den an sie gebundenen Wasserstoffen",
          "Keine: Eine Skelettformel hat keine Buchstaben",
        ],
        answer: 2,
        explain: "O, N, S und die Halogene erscheinen als Buchstaben, und ein Wasserstoff an ihnen wird mitgeschrieben (OH, NH₂). Nur Kohlenstoff und die Wasserstoffe am Kohlenstoff fallen weg.",
      },
    ],
  },

  /* ================================================================ */
  hydrocarbons: {
    Theory: () => (
      <>
        <h2>Die einfachsten organischen Moleküle</h2>
        <p>
          Ein <strong>Kohlenwasserstoff</strong> enthält Kohlenstoff und Wasserstoff und sonst
          nichts. Erdgas, Benzin, Kerzenwachs und Polyethylen sind Kohlenwasserstoffe. Sie sind die
          blanken Gerüste, an die ab Einheit&nbsp;2 die reaktionsfreudigeren Gruppen gehängt werden,
          deshalb lohnt es sich, sie zuerst zu kennen.
        </p>

        <h2>Alkane: nur Einfachbindungen</h2>
        <p>
          In einem <strong>Alkan</strong> ist jede Bindung eine Einfachbindung. Jeder Kohlenstoff
          trägt so viele Wasserstoffe, wie er überhaupt kann, und deshalb heißen Alkane{" "}
          <strong>gesättigt</strong>. Die ersten vier haben eigene Namen. Ab fünf Kohlenstoffen ist
          der Name ein griechisches Zahlwort mit der Endung <em>-an</em>.
        </p>
        <MolRow>
          <Mol smiles="C" mode="full" bond={26} label="Methan" caption="Methan CH₄" />
          <Mol smiles="CC" label="Ethan" caption="Ethan C₂H₆" />
          <Mol smiles="CCC" label="Propan" caption="Propan C₃H₈" />
          <Mol smiles="CCCC" label="Butan" caption="Butan C₄H₁₀" />
          <Mol smiles="CCCCC" label="Pentan" caption="Pentan C₅H₁₂" />
          <Mol smiles="CCCCCC" label="Hexan" caption="Hexan C₆H₁₄" />
        </MolRow>
        <p>
          Sieh dir die Formeln an. Jeder Schritt fügt einen Kohlenstoff und zwei Wasserstoffe hinzu,
          ein CH₂-Glied. Eine Kette aus n Kohlenstoffen hat zwei Wasserstoffe pro Kohlenstoff und
          dazu einen weiteren an jedem Ende.
        </p>
        <div className="formula">
          Alkane: CₙH₂ₙ₊₂
          <span className="note">n ist die Zahl der Kohlenstoffatome; das gilt auch für verzweigte Ketten, aber nicht für Ringe</span>
        </div>
        <p>
          Eine solche Familie, in der sich jedes Mitglied vom nächsten um ein CH₂ unterscheidet und
          alle dieselbe Art von Bindungen haben, ist eine <strong>homologe Reihe</strong>. Ihre
          Mitglieder verhalten sich chemisch ähnlich, und ihre physikalischen Eigenschaften ändern
          sich Schritt für Schritt.
        </p>

        <h2>Warum längere Ketten höher sieden</h2>
        <p>
          Methan siedet bei −162&nbsp;°C, Butan knapp unter 0&nbsp;°C, Octan bei 126&nbsp;°C. An den
          Bindungen in den Molekülen ändert sich dabei nichts. Was sich ändert, ist die Anziehung
          <em> zwischen</em> den Molekülen. Alkanmoleküle haben keine geladenen Enden. Sie ziehen
          einander nur über die schwachen, kurzlebigen Kräfte an, die überall entstehen, wo sich
          Elektronenwolken nahekommen (London-Kräfte). Jedes CH₂-Glied bietet diesen Kräften ein
          wenig mehr Oberfläche, und zum Sieden müssen sie alle gleichzeitig überwunden werden.
        </p>
        <p>
          Deshalb sind Alkane mit einem bis vier Kohlenstoffen bei Raumtemperatur Gase (Erdgas,
          Campinggas), die mit fünf bis etwa sechzehn Flüssigkeiten (Benzin, Diesel) und die ab etwa
          siebzehn wachsartige Feststoffe (Kerzenwachs). Ein verzweigtes Molekül ist kompakter als
          ein gestrecktes aus denselben Atomen, berührt seine Nachbarn auf weniger Fläche und siedet
          tiefer: Butan bei −0,5&nbsp;°C, sein verzweigtes Isomer 2-Methylpropan bei −12&nbsp;°C.
        </p>

        <h2>Alkene und Alkine: weniger Wasserstoff</h2>
        <p>
          Ein <strong>Alken</strong> hat eine C=C-Doppelbindung, ein <strong>Alkin</strong> eine
          Dreifachbindung. Die Namen behalten den Stamm und wechseln die Endung: Ethan, Eth
          <em>en</em>, Eth<em>in</em>. Jede zusätzliche Bindung zwischen zwei Kohlenstoffen kostet
          zwei Wasserstoffe, also lauten die allgemeinen Formeln:
        </p>
        <div className="formula">
          Alkene: CₙH₂ₙ &nbsp;&nbsp;&nbsp; Alkine: CₙH₂ₙ₋₂
          <span className="note">für eine Doppel- oder eine Dreifachbindung in einer offenen Kette</span>
        </div>
        <MolRow>
          <Mol smiles="C=C" mode="full" bond={28} label="Ethen: zwei Kohlenstoffe mit Doppelbindung, je zwei Wasserstoffe" caption="Ethen C₂H₄" />
          <Mol smiles="CC=C" label="Propen als Skelettformel" caption="Propen C₃H₆" />
          <Mol smiles="C#C" mode="full" bond={28} label="Ethin: zwei Kohlenstoffe mit Dreifachbindung, je ein Wasserstoff" caption="Ethin C₂H₂" />
        </MolRow>
        <p>
          Weil sie noch Wasserstoff aufnehmen könnten, heißen Alkene und Alkine{" "}
          <strong>ungesättigt</strong>. Das Wort auf dem Margarinebecher bedeutet genau das:
          Kohlenstoffketten mit Doppelbindungen. An der Doppelbindung spielt sich auch die Chemie ab.
          Alkane reagieren mit sehr wenig. Alkene reagieren mit sehr vielem, wie Einheit&nbsp;3
          zeigen wird.
        </p>

        <h2>Was alle Kohlenwasserstoffe gemeinsam haben</h2>
        <ul>
          <li>Sie mischen sich nicht mit Wasser. Wassermoleküle ziehen einander stark an, und ein Kohlenwasserstoff hat ihnen nichts zu bieten (ein flüssiges Alkan schwimmt obenauf, weil es eine geringere Dichte als Wasser hat).</li>
          <li>Sie mischen sich gut untereinander und mit Fetten und Ölen.</li>
          <li>Sie brennen. Mit genug Sauerstoff entstehen nur Kohlenstoffdioxid und Wasser.</li>
        </ul>
        <div className="formula">
          CH₄ + 2 O₂ → CO₂ + 2 H₂O
          <span className="note">die vollständige Verbrennung von Methan; jeder Kohlenstoff endet in CO₂, je zwei Wasserstoffe in einem H₂O</span>
        </div>
        <div className="callout note">
          <span className="co-title">Das Gas, das du riechst, ist nicht das Gas</span>
          <p>
            Methan, Propan und Butan sind geruchlos. Der „Gasgeruch“ stammt von einer Spur einer
            Schwefelverbindung, die absichtlich zugesetzt wird, damit ein Leck auffällt. Dieser
            Familie, den Thiolen, begegnest du auf der Gruppentafel.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Die Kette wächst",
      intro: (
        <>
          <p>
            Wähle eine Familie und stell die Zahl der Kohlenstoffatome ein. Das Labor zeichnet das
            Molekül, zählt seine Atome und markiert seinen gemessenen Siedepunkt im Diagramm. Die
            gestrichelte Linie ist die Raumtemperatur: Punkte darunter sind Gase, Punkte darüber
            Flüssigkeiten.
          </p>
          <ul>
            <li>Geh die Alkane von einem bis zehn Kohlenstoffen durch. Um wie viel steigt der Siedepunkt pro Kohlenstoff am Anfang, um wie viel am Ende?</li>
            <li>Welches ist das erste Alkan, das bei 20&nbsp;°C flüssig ist?</li>
            <li>Vergleiche Propan, Propen und Propin. Wie ändert sich die Formel, und ändert sich der Siedepunkt stark?</li>
            <li>Beobachte „Wasserstoffe pro Kohlenstoff“, während die Alkankette wächst. Welchem Wert nähert sich die Zahl, und warum kann sie ihn nie erreichen?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Wie viele Wasserstoffatome hat ein Alkan mit 12 Kohlenstoffatomen?",
        answer: 26,
        unit: "Atome",
        tolerancePct: 0,
        hint: "Nimm die allgemeine Formel CₙH₂ₙ₊₂ mit n = 12.",
        explain: "2 · 12 + 2 = 26. Das Alkan ist Dodecan, C₁₂H₂₆.",
      },
      {
        prompt: "Wie groß ist die molare Masse von Butan, C₄H₁₀? Rechne mit C = 12,01\u00a0g/mol und H = 1,008\u00a0g/mol.",
        answer: 58.12,
        unit: "g/mol",
        tolerancePct: 0.5,
        hint: "Vier Kohlenstoffe und zehn Wasserstoffe: Zähl ihre molaren Massen zusammen.",
        explain: "4 · 12,01 + 10 · 1,008 = 48,04 + 10,08 = 58,12\u00a0g/mol.",
      },
      {
        prompt: "Wie viele Moleküle O₂ braucht man, um ein Molekül Propan, C₃H₈, vollständig zu CO₂ und H₂O zu verbrennen?",
        answer: 5,
        unit: "Moleküle",
        tolerancePct: 0,
        hint: "Drei Kohlenstoffe ergeben 3 CO₂, acht Wasserstoffe 4 H₂O. Zähl die Sauerstoffatome auf der rechten Seite.",
        explain: "3 CO₂ enthalten 6 Sauerstoffatome, 4 H₂O enthalten 4: zusammen 10 Atome, also 5 O₂. C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O.",
      },
    ],
    quiz: [
      {
        q: "Wie lautet die allgemeine Formel der Alkane?",
        choices: ["CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙHₙ", "CₙH₂ₙ₊₂"],
        answer: 3,
        explain: "Zwei Wasserstoffe für jeden Kohlenstoff der Kette und dazu einer an jedem Ende.",
      },
      {
        q: "Warum siedet Octan bei viel höherer Temperatur als Methan?",
        choices: [
          "Seine Moleküle ziehen einander über eine größere Oberfläche an",
          "Seine C–C-Bindungen sind fester und müssen brechen, bevor die Flüssigkeit sieden kann",
          "Es enthält mehr Doppelbindungen",
          "Seine Moleküle tragen elektrische Ladungen",
        ],
        answer: 0,
        explain: "Beim Sieden werden ganze Moleküle voneinander getrennt. Die Bindungen in ihnen bleiben erhalten. Eine längere Kette bietet den schwachen Anziehungen zwischen den Molekülen mehr Oberfläche.",
      },
      {
        q: "Was bedeutet „ungesättigt“ bei einem Kohlenwasserstoff?",
        choices: [
          "Er löst sich in Wasser",
          "Er enthält mindestens eine Doppel- oder Dreifachbindung zwischen Kohlenstoffen",
          "Er hat eine verzweigte Kette mit mindestens einem Kohlenstoff, der drei weitere Kohlenstoffe trägt",
          "Er kann nicht brennen",
        ],
        answer: 1,
        explain: "Eine Doppel- oder Dreifachbindung bedeutet, dass das Molekül weniger Wasserstoffe trägt, als es könnte. Es kann noch welche aufnehmen, ist also nicht gesättigt.",
      },
      {
        q: "Butan und 2-Methylpropan sind beide C₄H₁₀. Welches siedet tiefer, und warum?",
        choices: [
          "Butan, weil es die längere Kette ist",
          "Butan, weil es mehr Wasserstoffe hat",
          "2-Methylpropan, weil das kompakte Molekül seine Nachbarn auf weniger Fläche berührt",
          "Keines: Zwei Verbindungen mit gleicher Summenformel haben immer genau gleiche Siedepunkte",
        ],
        answer: 2,
        explain: "Das verzweigte Molekül ist eher eine Kugel. Weniger Kontakt zwischen den Molekülen bedeutet schwächere Anziehung: −12\u00a0°C gegenüber −0,5\u00a0°C.",
      },
      {
        q: "Was entsteht, wenn ein Kohlenwasserstoff mit reichlich Sauerstoff verbrennt?",
        choices: ["Kohlenstoff und Wasserstoffgas", "Kohlenstoffdioxid und Wasser", "Kohlenstoffmonoxid und Wasserstoff", "Nur Wasser"],
        answer: 1,
        explain: "Die vollständige Verbrennung macht aus jedem Kohlenstoff CO₂ und aus den Wasserstoffen H₂O. Kohlenstoffmonoxid und Ruß entstehen nur bei Sauerstoffmangel.",
      },
    ],
  },
};

import type { LessonContentDe } from "../localize";
import Mol, { MolRow } from "@/carbon/components/Mol";

export const unit1De: Record<string, LessonContentDe> = {
  /* ================================================================ */
  naming: {
    Theory: () => (
      <>
        <h2>Warum es Regeln braucht</h2>
        <p>
          Früher benannte man Stoffe nach ihrer Herkunft: Ameisensäure nach den Ameisen (lateinisch
          <em> formica</em>), Essigsäure nach dem Essig (<em>acetum</em>). Solche{" "}
          <strong>Trivialnamen</strong> sind kurz und bis heute im Alltag üblich, aber sie sagen
          nichts über die Struktur, und Millionen davon kann niemand lernen. Die{" "}
          <strong>systematischen Namen</strong>, auf die sich die Internationale Union für reine und
          angewandte Chemie (IUPAC) geeinigt hat, gehen umgekehrt vor: Der Name wird nach Regeln aus
          der Struktur gebildet, sodass jeder, der die Regeln kennt, das Molekül aus seinem Namen
          zeichnen kann.
        </p>

        <h2>Der Stamm: die längste Kette zählen</h2>
        <p>
          Such die längste ununterbrochene Kette aus Kohlenstoffatomen. Ihre Länge ergibt den Stamm
          des Namens.
        </p>
        <div className="formula">
          1 Meth- &nbsp; 2 Eth- &nbsp; 3 Prop- &nbsp; 4 But- &nbsp; 5 Pent- &nbsp; 6 Hex- &nbsp; 7 Hept- &nbsp; 8 Oct- &nbsp; 9 Non- &nbsp; 10 Dec-
          <span className="note">die Stämme für Ketten aus einem bis zehn Kohlenstoffatomen</span>
        </div>
        <p>
          Die längste Kette ist nicht immer die, die geradeaus gezeichnet ist. Folge den
          Kohlenstoffen um die Ecken: Eine Kette kann durch etwas laufen, das wie eine Seitenkette
          aussieht.
        </p>

        <h2>Die Endung: welche Familie es ist</h2>
        <p>
          Die Endung sagt, zu welcher Familie das Molekül gehört. Drei kennst du schon:{" "}
          <em>-an</em> für nur Einfachbindungen, <em>-en</em> für eine Doppelbindung, <em>-in</em>{" "}
          für eine Dreifachbindung. Einheit&nbsp;2 bringt <em>-ol</em> für Alkohole, <em>-al</em>{" "}
          für Aldehyde, <em>-on</em> für Ketone, <em>-säure</em> für Carbonsäuren und{" "}
          <em>-amin</em> für Amine hinzu. Die Labore dieser Einheit verwenden sie schon, damit du
          das Muster siehst.
        </p>

        <h2>Die Zahlen: wo etwas sitzt</h2>
        <p>
          Nummeriere die Kohlenstoffe der Hauptkette von einem Ende her. Kann die Doppelbindung oder
          die Hauptgruppe an verschiedenen Stellen sitzen, sagt eine Zahl, wo. Nummeriere von dem
          Ende, das ihr die <strong>kleinste</strong> Zahl gibt.
        </p>
        <MolRow>
          <Mol smiles="CCC=C" label="But-1-en: vier Kohlenstoffe, Doppelbindung am Ende" caption="But-1-en: Die Doppelbindung beginnt an Kohlenstoff 1" />
          <Mol smiles="CC=CC" label="But-2-en: vier Kohlenstoffe, Doppelbindung in der Mitte" caption="But-2-en: Die Doppelbindung beginnt an Kohlenstoff 2" />
          <Mol smiles="CC(O)C" label="Propan-2-ol: drei Kohlenstoffe, OH am mittleren" caption="Propan-2-ol: Das OH sitzt an Kohlenstoff 2" />
        </MolRow>
        <p>
          Die Zahl steht direkt vor dem Teil, zu dem sie gehört: But-2-en, Propan-2-ol. Wo keine
          andere Stelle möglich ist, entfällt die Zahl: Ethen, Propen, Ethanol.
        </p>

        <h2>Seitengruppen</h2>
        <p>
          Eine Verzweigung heißt wie das Alkan mit derselben Zahl von Kohlenstoffen, mit der Endung{" "}
          <em>-yl</em>: CH₃ ist <strong>Methyl</strong>, CH₂CH₃ <strong>Ethyl</strong>. Auch Halogene
          werden als Seitengruppen benannt: Fluor, Chlor, Brom. Jede Seitengruppe bekommt die Nummer
          des Kohlenstoffs, der sie trägt, und steht vor dem Stamm.
        </p>
        <ul>
          <li>Nummeriere die Kette so, dass die Hauptgruppe und danach die Seitengruppen die kleinsten Zahlen bekommen.</li>
          <li>Zwei gleiche Seitengruppen werden zu <em>Di</em>, drei zu <em>Tri</em>, und jede braucht ihre eigene Zahl: 2,2-Dimethyl.</li>
          <li>Verschiedene Seitengruppen werden alphabetisch geordnet (Di und Tri zählen nicht mit): Ethyl vor Methyl.</li>
          <li>Kommas zwischen Zahlen, Bindestriche zwischen Zahlen und Buchstaben.</li>
        </ul>
        <MolRow>
          <Mol smiles="CC(C)CC" label="2-Methylbutan" caption="2-Methylbutan (nicht 3-Methylbutan)" />
          <Mol smiles="CC(C)CC(C)(C)C" label="2,2,4-Trimethylpentan" caption="2,2,4-Trimethylpentan" />
          <Mol smiles="CCC(CC)C(C)CC" label="3-Ethyl-4-methylhexan" caption="3-Ethyl-4-methylhexan" />
          <Mol smiles="CC(Cl)C" label="2-Chlorpropan" caption="2-Chlorpropan" />
        </MolRow>

        <h2>Einen Namen rückwärts lesen</h2>
        <p>
          Nimm <strong>3-Methylbutan-2-ol</strong>. Fang hinten an. <em>-ol</em>: ein Alkohol, er
          hat ein OH. <em>Butan</em>: vier Kohlenstoffe in der Kette, nur Einfachbindungen.{" "}
          <em>-2-</em> vor dem ol: Das OH sitzt an Kohlenstoff 2. <em>3-Methyl</em>: ein CH₃ an
          Kohlenstoff 3. Zeichne vier Kohlenstoffe im Zickzack, nummeriere sie, häng die beiden
          Gruppen an. Fertig.
        </p>
        <MolRow>
          <Mol smiles="CC(C)C(O)C" label="3-Methylbutan-2-ol" caption="3-Methylbutan-2-ol, C₅H₁₂O" />
        </MolRow>
        <div className="callout note">
          <span className="co-title">Alte Namen, die nicht verschwinden</span>
          <p>
            Manche Trivialnamen sind so verbreitet, dass du sie erkennen solltest: Essigsäure ist
            Ethansäure, Aceton ist Propanon, Isobutan ist 2-Methylpropan, Isooctan ist
            2,2,4-Trimethylpentan, Ethylen und Propylen sind Ethen und Propen, Acetylen ist Ethin.
            Dieser Kurs nennt zuerst den systematischen Namen und erwähnt den alten dort, wo er dir
            auf einem Etikett begegnen dürfte.
          </p>
        </div>
      </>
    ),
    lab: {
      title: "Benennen und bauen",
      intro: (
        <>
          <p>
            Das Labor gibt dir einen systematischen Namen. Bau das Molekül mit dem Zeichner. Unter
            der Zeichnung steht immer, wie dein Molekül gerade heißt, du kannst also zusehen, wie
            sich der Name mit jedem Atom ändert.
          </p>
          <ul>
            <li>Bau 2-Methylbutan und häng die Methylgruppe dann stattdessen an Kohlenstoff 3. Warum nennt das Labor es weiterhin 2-Methylbutan?</li>
            <li>Bau eine Kette aus vier Kohlenstoffen und häng eine Verzweigung aus zwei Kohlenstoffen an Kohlenstoff 2. Was sagt der Name über die längste Kette?</li>
            <li>Wähle für But-2-en zwei benachbarte Atome und stell die Bindung zwischen ihnen auf doppelt. Was geschieht mit dem Namen, wenn du die Doppelbindung ans Ende verlegst?</li>
            <li>Arbeite alle zwölf Aufgaben durch. Welchen Teil eines Namens triffst du am häufigsten nicht: Stamm, Zahl oder Endung?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Was bestimmt den Stamm eines systematischen Namens?",
        choices: [
          "Die Gesamtzahl der Kohlenstoffatome im Molekül",
          "Die Zahl der Seitengruppen",
          "Die Zahl der Kohlenstoffatome in der längsten Kette",
          "Die Zahl der Wasserstoffatome",
        ],
        answer: 2,
        explain: "Der Stamm zählt die längste ununterbrochene Kohlenstoffkette. Kohlenstoffe außerhalb werden als Seitengruppen benannt.",
      },
      {
        q: "Eine Kette aus fünf Kohlenstoffen trägt eine CH₃-Gruppe am zweiten Kohlenstoff von einem Ende. Wie heißt sie?",
        choices: ["2-Methylpentan", "4-Methylpentan", "2-Ethylbutan", "Hexan"],
        answer: 0,
        explain: "Nummeriert wird von dem Ende, das der Verzweigung näher liegt, damit sie die kleinste Zahl bekommt: 2, nicht 4. Die Kette hat fünf Kohlenstoffe: Pentan.",
      },
      {
        q: "Was sagt die „2“ in Propan-2-ol?",
        choices: [
          "Das Molekül hat zwei OH-Gruppen",
          "Das Molekül hat zwei Kohlenstoffatome",
          "Es ist das zweite der zwei Isomere, das entdeckt und beschrieben wurde",
          "Die OH-Gruppe sitzt am zweiten Kohlenstoff der Kette",
        ],
        answer: 3,
        explain: "Eine Zahl im Namen ist eine Position an der Hauptkette. Zwei OH-Gruppen ergäben ein Diol mit zwei Positionszahlen.",
      },
      {
        q: "Welcher Name ist richtig geschrieben für eine Pentankette mit zwei Methylgruppen an Kohlenstoff 2 und einer an Kohlenstoff 4?",
        choices: ["2-Trimethylpentan", "2,2,4-Trimethylpentan", "2,4-Trimethylpentan", "Trimethyl-2,2,4-pentan"],
        answer: 1,
        explain: "Jede Seitengruppe braucht ihre eigene Zahl, auch wenn zwei am selben Kohlenstoff sitzen. Zahlen werden durch Kommas getrennt und mit einem Bindestrich an die Buchstaben gehängt.",
      },
      {
        q: "Welcher systematische Name gehört zu Aceton, CH₃COCH₃?",
        choices: ["Propanal", "Ethanon", "Propanon", "Propan-2-ol"],
        answer: 2,
        explain: "Drei Kohlenstoffe (Propan-) und ein C=O mitten in der Kette, ein Keton (-on). Bei drei Kohlenstoffen ist die Mitte die einzig mögliche Stelle, also braucht es keine Zahl.",
      },
    ],
  },

  /* ================================================================ */
  isomers: {
    Theory: () => (
      <>
        <h2>Eine Formel, mehrere Stoffe</h2>
        <p>
          Verbindungen mit derselben Summenformel und verschiedenen Strukturen sind{" "}
          <strong>Isomere</strong> (griechisch: „gleiche Teile“). Zwei Paare kennst du schon: Butan
          und 2-Methylpropan, Ethanol und Dimethylether. Isomere sind verschiedene Stoffe. Sie haben
          eigene Siedepunkte, eigene Namen und oft eine ganz andere Chemie.
        </p>

        <h2>Drei Arten, sich in der Verknüpfung zu unterscheiden</h2>
        <p>
          <strong>Konstitutionsisomere</strong> unterscheiden sich darin, welches Atom mit welchem
          verbunden ist. Das kann auf drei Arten geschehen.
        </p>
        <ul>
          <li>
            <strong>Ein anderes Kohlenstoffgerüst.</strong> Eine gerade oder eine verzweigte Kette:
            Pentan, 2-Methylbutan und 2,2-Dimethylpropan sind alle C₅H₁₂.
          </li>
          <li>
            <strong>Eine andere Position.</strong> Dieselbe Gruppe an einem anderen Kohlenstoff:
            Propan-1-ol und Propan-2-ol, But-1-en und But-2-en.
          </li>
          <li>
            <strong>Eine andere funktionelle Gruppe.</strong> Dieselben Atome, zu einer ganz anderen
            Gruppe angeordnet: Ethanol (ein Alkohol) und Dimethylether (ein Ether).
          </li>
        </ul>
        <MolRow>
          <Mol smiles="CCCCC" label="Pentan" caption="Pentan, siedet bei 36&nbsp;°C" />
          <Mol smiles="CC(C)CC" label="2-Methylbutan" caption="2-Methylbutan, siedet bei 28&nbsp;°C" />
          <Mol smiles="CC(C)(C)C" label="2,2-Dimethylpropan" caption="2,2-Dimethylpropan, siedet bei 9,5&nbsp;°C" />
        </MolRow>
        <p>
          Die drei Pentane zeigen noch einmal die Regel aus Einheit&nbsp;0: Je kompakter das Molekül,
          desto tiefer der Siedepunkt.
        </p>

        <h2>Die Zahl explodiert</h2>
        <p>
          Methan, Ethan und Propan haben keine Isomere: Ihre Kohlenstoffe lassen sich nur auf eine
          Art verknüpfen. Danach wächst die Zahl schnell.
        </p>
        <div className="formula">
          C₄H₁₀: 2 &nbsp;&nbsp; C₅H₁₂: 3 &nbsp;&nbsp; C₆H₁₄: 5 &nbsp;&nbsp; C₇H₁₆: 9 &nbsp;&nbsp; C₈H₁₈: 18 &nbsp;&nbsp; C₁₀H₂₂: 75 &nbsp;&nbsp; C₂₀H₄₂: 366.319
          <span className="note">die Zahl der Konstitutionsisomere der Alkane</span>
        </div>
        <p>
          Niemand hat alle 366.319 Isomere von C₂₀H₄₂ hergestellt, aber jedes ist ein mögliches
          Molekül. Das ist der eigentliche Grund, warum es so viele organische Verbindungen gibt.
        </p>
        <div className="callout note">
          <span className="co-title">Wie man sucht, ohne sich zu wiederholen</span>
          <p>
            Beginne mit der längsten Kette. Kürze sie um einen Kohlenstoff und setz diesen als
            Methylgruppe an jede Stelle, die etwas Neues ergibt (nie an ein Ende: Das verlängert nur
            wieder die Kette). Kürze um zwei und setz zwei Methylgruppen oder eine Ethylgruppe.
            Benenne jeden Fund: Bekommen zwei Zeichnungen denselben Namen, sind sie dasselbe Molekül.
          </p>
        </div>

        <h2>Ringe und Doppelbindungen kosten zwei Wasserstoffe</h2>
        <p>
          Ein offenkettiges Alkan hat 2n + 2 Wasserstoffe. Jede Doppelbindung und jeder Ring nimmt
          zwei davon weg. Aus der Formel allein lässt sich deshalb ablesen, wie viele Ringe und
          Doppelbindungen ein Molekül zusammen hat, noch bevor du etwas zeichnest.
        </p>
        <div className="formula">
          DBÄ = (2 · C + 2 − H) / 2
          <span className="note">Doppelbindungsäquivalente: Ringe plus Doppelbindungen eines Kohlenwasserstoffs mit C Kohlenstoffen und H Wasserstoffen; eine Dreifachbindung zählt als zwei. Sauerstoff ändert die Zahl nicht; jedes Halogen zählt wie ein Wasserstoff</span>
        </div>
        <p>
          C₄H₈ ergibt (8 + 2 − 8) / 2 = 1: eine Doppelbindung oder ein Ring. Seine Isomere sind also
          Butene und kleine Ringe, nie eine schlichte Kette.
        </p>

        <h2>Gleiche Verknüpfung, andere Anordnung im Raum</h2>
        <p>
          Um eine Einfachbindung drehen sich die beiden Molekülhälften frei, bei Raumtemperatur
          Milliarden Mal pro Sekunde. Um eine Doppelbindung können sie das nicht. Trägt also jeder
          Kohlenstoff der Doppelbindung zwei verschiedene Gruppen, gibt es zwei Moleküle: eines mit
          den größeren Gruppen auf derselben Seite (<strong>cis</strong>) und eines mit ihnen auf
          gegenüberliegenden Seiten (<strong>trans</strong>).
        </p>
        <MolRow>
          <Mol smiles="C/C=C\C" label="cis-But-2-en: beide Methylgruppen auf derselben Seite der Doppelbindung" caption="cis-But-2-en, siedet bei 3,7&nbsp;°C" />
          <Mol smiles="C/C=C/C" label="trans-But-2-en: die Methylgruppen auf gegenüberliegenden Seiten" caption="trans-But-2-en, siedet bei 0,8&nbsp;°C" />
        </MolRow>
        <p>
          Beide sind But-2-en. In beiden hat jedes Atom dieselben Nachbarn. Trotzdem sind es
          verschiedene Stoffe, und man kann den einen nicht in den anderen überführen, ohne die
          Doppelbindung zu lösen. Isomere dieser Art, mit gleicher Verknüpfung und anderer Anordnung
          im Raum, heißen <strong>Stereoisomere</strong>. But-1-en hat keine cis- und trans-Form:
          Sein erster Kohlenstoff trägt zwei Wasserstoffe, und wer zwei gleiche Dinge vertauscht,
          ändert nichts.
        </p>
        <p>
          Am wichtigsten ist der Unterschied in langen Ketten. Eine cis-Doppelbindung setzt einen
          bleibenden Knick in eine Kohlenstoffkette, eine trans-Doppelbindung lässt sie fast gerade.
          Einheit&nbsp;6 zeigt, was das für Fette und Öle bedeutet.
        </p>
      </>
    ),
    lab: {
      title: "Die Isomerenjagd",
      intro: (
        <>
          <p>
            Wähle eine Formel und finde jedes Molekül, das sie hat. Zeichne eines mit dem Zeichner
            und füg es deiner Sammlung hinzu. Das Labor prüft die Formel und sagt dir, ob du ein
            neues Isomer gefunden oder ein altes neu gezeichnet hast. Jeder Fund wird mit seinem
            Namen gezeigt und, wo die Tabelle ihn hat, mit seinem gemessenen Siedepunkt.
          </p>
          <ul>
            <li>Finde alle drei Isomere von C₅H₁₂. Sag dann vorher, wie viele C₆H₁₄ hat, bevor du anfängst.</li>
            <li>Zeichne 2-Methylbutan, füg es hinzu und zeichne es dann „andersherum“. Nimmt das Labor es als neu an?</li>
            <li>C₃H₈O hat drei Isomere. Zwei sind Alkohole. Was ist das dritte?</li>
            <li>Ordne deine C₅H₁₂-Sammlung nach dem Siedepunkt. Was hat die Reihenfolge mit der Gestalt zu tun?</li>
          </ul>
        </>
      ),
    },
    problems: [
      {
        prompt: "Wie viele Ringe plus Doppelbindungen hat ein Kohlenwasserstoff mit der Formel C₆H₆?",
        answer: 4,
        unit: "",
        tolerancePct: 0,
        hint: "DBÄ = (2 · C + 2 − H) / 2.",
        explain: "(12 + 2 − 6) / 2 = 4. Benzol hat einen Ring und, auf dem Papier, drei Doppelbindungen.",
      },
      {
        prompt: "Ein Kohlenwasserstoff hat 10 Kohlenstoffatome, einen Ring und zwei Doppelbindungen. Wie viele Wasserstoffatome hat er?",
        answer: 16,
        unit: "Atome",
        tolerancePct: 0,
        hint: "Geh vom offenkettigen Alkan aus, 2n + 2, und zieh für jeden Ring und jede Doppelbindung zwei Wasserstoffe ab.",
        explain: "2 · 10 + 2 = 22; drei Ringe oder Doppelbindungen nehmen 6 weg: 16. (Limonen aus der Orangenschale ist ein solches Molekül: C₁₀H₁₆.)",
      },
      {
        prompt: "Wie viele Konstitutionsisomere hat C₆H₁₄?",
        answer: 5,
        unit: "Isomere",
        tolerancePct: 0,
        hint: "Eines mit einer Sechserkette, zwei mit einer Fünferkette, zwei mit einer Viererkette.",
        explain: "Hexan, 2-Methylpentan, 3-Methylpentan, 2,2-Dimethylbutan und 2,3-Dimethylbutan.",
      },
    ],
    quiz: [
      {
        q: "Was sind Konstitutionsisomere?",
        choices: [
          "Moleküle mit gleicher Struktur und verschiedenen Formeln",
          "Zwei Zeichnungen ein und desselben Moleküls, von verschiedenen Seiten gesehen oder auf dem Blatt gedreht",
          "Moleküle mit gleicher Formel, deren Atome in anderer Reihenfolge verknüpft sind",
          "Atome eines Elements mit verschiedenen Neutronenzahlen",
        ],
        answer: 2,
        explain: "Gleiche Atome, andere Verknüpfung. (Atome mit verschiedenen Neutronenzahlen sind Isotope, etwas anderes.)",
      },
      {
        q: "Wie viele Konstitutionsisomere hat C₅H₁₂?",
        choices: ["Zwei", "Drei", "Fünf", "Neun"],
        answer: 1,
        explain: "Pentan, 2-Methylbutan und 2,2-Dimethylpropan. „3-Methylbutan“ ist 2-Methylbutan, vom falschen Ende nummeriert.",
      },
      {
        q: "Warum gibt es But-2-en als cis- und als trans-Form?",
        choices: [
          "Die Doppelbindung ist nicht drehbar, und jeder ihrer Kohlenstoffe trägt zwei verschiedene Gruppen",
          "Seine Einfachbindungen sind ungewöhnlich steif, die zwei Kettenenden sind also für immer in ihrer Lage festgehalten",
          "Es enthält einen Ring",
          "Es hat zwei verschiedene Summenformeln",
        ],
        answer: 0,
        explain: "Eine Doppelbindung hält ihre zwei Kohlenstoffe und deren vier Nachbarn in einer Ebene. Mit einem CH₃ und einem H an jedem Kohlenstoff sind „gleiche Seite“ und „gegenüber“ zwei verschiedene Moleküle.",
      },
      {
        q: "Ein Kohlenwasserstoff hat die Formel C₅H₁₀. Was lässt sich sagen, ohne eine Struktur zu sehen?",
        choices: [
          "Er ist ein Alkan",
          "Er hat zwei Doppelbindungen oder eine Dreifachbindung in der Kette",
          "Er hat keine Isomere",
          "Er hat genau einen Ring oder eine Doppelbindung",
        ],
        answer: 3,
        explain: "Das Alkan wäre C₅H₁₂. Zwei Wasserstoffe fehlen, das bedeutet einen Ring oder eine Doppelbindung.",
      },
      {
        q: "Ethanol und Dimethylether sind Isomere welcher Art?",
        choices: [
          "cis-trans-Isomere",
          "Dieselbe funktionelle Gruppe an anderer Position",
          "Verschiedene funktionelle Gruppen aus denselben Atomen",
          "Gar keine Isomere",
        ],
        answer: 2,
        explain: "Beide sind C₂H₆O, aber das eine hat eine OH-Gruppe und das andere einen Sauerstoff zwischen zwei Kohlenstoffen: ein Alkohol und ein Ether.",
      },
    ],
  },

  /* ================================================================ */
  "rings-and-benzene": {
    Theory: () => (
      <>
        <h2>Ketten, die sich in den Schwanz beißen</h2>
        <p>
          Verbinde die beiden Enden einer Kohlenstoffkette, und du erhältst einen Ring. Das
          Schließen kostet zwei Wasserstoffe, ein <strong>Cycloalkan</strong> hat also die Formel
          CₙH₂ₙ, dieselbe wie ein Alken mit einer Doppelbindung. Cyclohexan, C₆H₁₂, ist ein Isomer
          der Hexene, hat aber nur Einfachbindungen und verhält sich wie ein Alkan.
        </p>
        <MolRow>
          <Mol smiles="C1CC1" label="Cyclopropan: ein Dreieck" caption="Cyclopropan" />
          <Mol smiles="C1CCCC1" label="Cyclopentan: ein Fünfeck" caption="Cyclopentan" />
          <Mol smiles="C1CCCCC1" label="Cyclohexan: ein Sechseck" caption="Cyclohexan, C₆H₁₂" />
        </MolRow>
        <p>
          In einer Skelettformel ist ein Ring ein Vieleck, jede Ecke ein CH₂. Die Zeichnung ist
          flach, das Molekül meist nicht. Ein Kohlenstoff mit vier Einfachbindungen will Winkel von
          109,5°. Ein ebenes Sechseck würde 120° erzwingen, also faltet sich Cyclohexan zu einer
          Zickzackform, dem <strong>Sessel</strong>, in der jeder Winkel nah am Ideal liegt.
          Cyclopropan hat keinen solchen Ausweg: Drei Atome liegen immer in einer Ebene, seine Winkel
          betragen 60°, und der gespannte Ring öffnet sich leicht. Fünf- und Sechsringe sind die
          bequemen Größen und in der Natur mit Abstand die häufigsten.
        </p>

        <h2>Das Rätsel des Benzols</h2>
        <p>
          Benzol ist eine Flüssigkeit mit der Formel C₆H₆, erstmals 1825 von Michael Faraday
          isoliert. Sechs Kohlenstoffe mit nur sechs Wasserstoffen: Nach der Rechnung der letzten
          Lektion bedeutet das vier Ringe oder Doppelbindungen. 1865 schlug August Kekulé die
          Struktur vor, die bis heute gezeichnet wird, einen Sechsring mit abwechselnden Einfach- und
          Doppelbindungen.
        </p>
        <MolRow>
          <Mol smiles="C1=CC=CC=C1" label="Benzol, gezeichnet mit Doppelbindungen an drei abwechselnden Seiten" caption="die eine Zeichnung" />
          <Mol smiles="C1C=CC=CC=1" label="Benzol, gezeichnet mit den Doppelbindungen an den anderen drei Seiten" caption="die andere" />
        </MolRow>
        <p>Die Formel passt. Drei Eigenschaften des echten Stoffs passen nicht.</p>
        <ul>
          <li>
            <strong>Seine Bindungen sind alle gleich.</strong> Eine Doppelbindung ist kürzer als eine
            Einfachbindung (134 gegenüber 154&nbsp;pm), der Ring müsste also drei kurze und drei
            lange Seiten haben. Die Messung findet sechs gleiche Seiten von 140&nbsp;pm, dazwischen.
          </li>
          <li>
            <strong>Es reagiert nicht wie ein Alken.</strong> Alkene addieren Brom sofort. Benzol
            nicht. Bringt man es zur Reaktion, wird ein Wasserstoff ersetzt, und der Ring bleibt
            erhalten.
          </li>
          <li>
            <strong>Es ist zu stabil.</strong> Lagert man Wasserstoff an die eine Doppelbindung des
            Cyclohexens an, werden etwa 120&nbsp;kJ pro Mol frei. Drei solche Bindungen müssten etwa
            360 liefern. Benzol liefert nur etwa 208.
          </li>
        </ul>

        <h2>Sechs Elektronen für den ganzen Ring</h2>
        <p>
          Die Antwort lautet: Keine der beiden Zeichnungen stimmt, und das Molekül klappt auch nicht
          zwischen ihnen hin und her. Jeder Kohlenstoff verwendet drei seiner vier Außenelektronen
          für die Bindungen zu seinen zwei Ringnachbarn und seinem Wasserstoff. Das vierte Elektron
          jedes Kohlenstoffs, zusammen sechs, ist nicht an ein Atompaar gebunden. Diese sechs
          Elektronen sind gleichmäßig über den ganzen Ring verteilt, ober- und unterhalb seiner
          Ebene. Sie sind <strong>delokalisiert</strong>.
        </p>
        <p>
          Elektronen mit mehr Platz haben weniger Energie, und dort sind die fehlenden 150&nbsp;kJ
          pro Mol geblieben: Benzol ist um so viel stabiler, als es ein Ring mit drei gewöhnlichen
          Doppelbindungen wäre. Das erklärt auch die Chemie. Eine Addition an eine der
          „Doppelbindungen“ würde den Ring gemeinsamer Elektronen aufbrechen und den Bonus
          verschenken. Der Austausch eines Wasserstoffs erhält ihn.
        </p>
        <p>
          Ein echtes Molekül durch mehrere Zeichnungen zu beschreiben, von denen keine allein
          richtig ist, heißt <strong>Mesomerie</strong>. Man zeichnet entweder eine der beiden
          Kekulé-Strukturen und merkt sich, was sie bedeutet, oder ein Sechseck mit einem Kreis
          darin. Dieser Kurs zeichnet die abwechselnden Striche, weil dann jeder Kohlenstoff sichtbar
          seine vier Bindungen hat.
        </p>
        <div className="callout note">
          <span className="co-title">Warum „aromatisch“?</span>
          <p>
            Verbindungen mit einem solchen Ring heißen <strong>aromatisch</strong>, weil die ersten
            bekannten aus duftenden Harzen und Ölen stammten. Das Wort bezieht sich heute auf den
            Ring delokalisierter Elektronen, nicht auf einen Geruch. Viele Aromaten riechen nach
            nichts, und vieles, was riecht, ist nicht aromatisch.
          </p>
        </div>

        <h2>Benzolringe überall</h2>
        <p>
          Der Benzolring ist eben, steif und stabil, und er taucht als Baustein in einer enormen
          Zahl von Molekülen auf: in der Aminosäure Phenylalanin, im Vanillin, in Aspirin und
          Paracetamol, im Polystyrol und im Kunststoff der Getränkeflaschen.
        </p>
        <MolRow>
          <Mol smiles="CC1=CC=CC=C1" label="Methylbenzol (Toluol): ein Benzolring mit einer Methylgruppe" caption="Methylbenzol (Toluol)" />
          <Mol smiles="OC1=CC=CC=C1" label="Phenol: ein Benzolring mit einer OH-Gruppe" caption="Phenol" />
          <Mol smiles="C1=CC=C2C=CC=CC2=C1" label="Naphthalin: zwei Benzolringe mit einer gemeinsamen Seite" caption="Naphthalin, C₁₀H₈" />
        </MolRow>
        <p>
          Benzol selbst ist eine andere Sache. Die reine Flüssigkeit ist giftig und krebserregend,
          sie wurde aus dem Schulunterricht entfernt und im Benzin begrenzt. Ein Ring, der Teil eines
          größeren Moleküls ist, trägt diese Eigenschaft nicht mit sich: Was ein Molekül tut, hängt
          vom ganzen Molekül ab.
        </p>
      </>
    ),
    lab: {
      title: "Zwei Zeichnungen, ein Molekül",
      intro: (
        <>
          <p>
            Wechsle zwischen den beiden Zeichnungen des Benzols und dem, was tatsächlich gemessen
            wird. Jede Ringseite ist mit der Länge beschriftet, die eine solche Bindung hätte.
            Darunter vergleichen die Balken die Wärme, die beim Anlagern von Wasserstoff frei wird.
          </p>
          <ul>
            <li>Welche Seiten wären in Zeichnung 1 kurz? Wechsle zu Zeichnung 2. Was ist aus ihnen geworden?</li>
            <li>Wo liegt der gemessene Wert von 140&nbsp;pm zwischen Einfach- und Doppelbindung?</li>
            <li>Lies die drei Balken ab. Um wie viel ist Benzol stabiler, als es drei getrennte Doppelbindungen wären?</li>
            <li>Der mittlere Balken ist keine Messung. Warum kann er keine sein?</li>
          </ul>
        </>
      ),
    },
    quiz: [
      {
        q: "Wie lautet die allgemeine Formel eines Cycloalkans mit einem Ring?",
        choices: ["CₙH₂ₙ₊₂", "CₙH₂ₙ", "CₙH₂ₙ₋₂", "CₙHₙ"],
        answer: 1,
        explain: "Der Ringschluss kostet gegenüber der offenen Kette zwei Wasserstoffe, genau wie eine Doppelbindung.",
      },
      {
        q: "Warum ist Cyclohexan kein ebenes Sechseck?",
        choices: [
          "Seine Doppelbindungen drücken die Atome aus der Ebene",
          "Es hat zu wenige Wasserstoffe",
          "Der Ring dreht sich zu schnell, als dass seine sechs Kohlenstoffe längere Zeit in einer Ebene blieben",
          "Ein ebener Ring würde Kohlenstoffen, die 109,5° bevorzugen, 120° aufzwingen",
        ],
        answer: 3,
        explain: "Cyclohexan hat nur Einfachbindungen, jeder Kohlenstoff ist also tetraedrisch. Die Faltung zum Sessel gibt ihm nahezu ideale Winkel.",
      },
      {
        q: "Was zeigen Messungen über die sechs C–C-Bindungen des Benzols?",
        choices: [
          "Sie sind alle gleich, mit einer Länge zwischen Einfach- und Doppelbindung",
          "Drei sind kurz und drei lang",
          "Sie sind alle so lang wie Einfachbindungen",
          "Sie wechseln ständig zwischen kurz und lang, so schnell, dass man nur einen Mittelwert messen kann",
        ],
        answer: 0,
        explain: "Alle sechs messen 140\u00a0pm. Die Zeichnung mit abwechselnden Bindungen ist ein Buchhaltungstrick und zeigt nicht, wo die Elektronen sind.",
      },
      {
        q: "Was bedeutet „delokalisiert“ bei den Elektronen des Benzols?",
        choices: [
          "Sie haben das Molekül verlassen",
          "Sie sitzen an den Wasserstoffatomen",
          "Sie gehören allen sechs Ringkohlenstoffen zugleich",
          "Sie springen zwischen zwei festen Plätzen hin und her",
        ],
        answer: 2,
        explain: "Sechs Elektronen sind über den ganzen Ring verteilt. Das Molekül ist die ganze Zeit ein und dasselbe, nicht zwei Strukturen im Wechsel.",
      },
      {
        q: "Wie reagiert Benzol üblicherweise, verglichen mit einem Alken?",
        choices: [
          "Es addiert Brom schneller als ein Alken",
          "Es behält seinen Ring und tauscht einen Wasserstoff gegen eine andere Gruppe",
          "Es reagiert mit gar nichts",
          "Es öffnet sich bei Raumtemperatur zur Kette und reagiert dann wie ein gewöhnliches Alken",
        ],
        answer: 1,
        explain: "Eine Addition würde den Ring delokalisierter Elektronen und die damit verbundene Stabilität zerstören. Die Substitution lässt den Ring unversehrt.",
      },
    ],
  },
};
